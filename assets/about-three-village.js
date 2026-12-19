var Bd=0,$h=1,zd=2;var Qh=1,Hd=2,mi=3,Zn=0,qt=1,vt=2,gi=0,Di=1,Qn=2,eu=3,tu=4,Vd=5,es=100,Gd=101,Wd=102,qd=103,Xd=104,jd=200,Kd=201,Yd=202,Jd=203,uc=204,fc=205,Zd=206,$d=207,Qd=208,ep=209,tp=210,np=211,ip=212,sp=213,rp=214,Fc=0,Uc=1,Nc=2,_s=3,Oc=4,kc=5,Bc=6,zc=7,nu=0,ap=1,op=2,Hi=0,cp=1,lp=2,hp=3,up=4,fp=5,Dr=6,dp=7,Oh="attached",pp="detached",iu=300,Fs=301,Us=302,Hc=303,Vc=304,to=306,Nn=1e3,Fn=1001,xr=1002,tn=1003,Gc=1004;var Ns=1005;var Ct=1006,Lr=1007;var an=1008;var ei=1009,su=1010,ru=1011,Fr=1012,Wc=1013,ss=1014,Bn=1015,Os=1016,qc=1017,Xc=1018,Ur=1020,au=35902,ou=35899,cu=1021,lu=1022,Pn=1023,br=1026,Nr=1027,jc=1028,Kc=1029,Or=1030,Yc=1031;var Jc=1033,no=33776,io=33777,so=33778,ro=33779,Zc=35840,$c=35841,Qc=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37808,rl=37809,al=37810,ol=37811,cl=37812,ll=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,bl=36492,yl=36494,_l=36495,vl=36283,Ml=36284,El=36285,Sl=36286;var vs=2300,Ms=2301,hc=2302,kh=2400,Bh=2401,zh=2402,mp=2500;var hu=0,ao=1,kr=2,gp=3200,xp=3201;var uu=0,bp=1,Vi="",Nt="srgb",nn="srgb-linear",xa="linear",_t="srgb";var ys=7680;var Hh=519,yp=512,_p=513,vp=514,fu=515,Mp=516,Ep=517,Sp=518,wp=519,dc=35044,Rt=35048;var du="300 es",Jn=2e3,ba=2001;function pu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tp(){let s=yr("canvas");return s.style.display="block",s}var Kf={},_r=null;function ya(...s){let e="THREE."+s.shift();_r?_r("log",e,...s):console.log(e,...s)}function We(...s){let e="THREE."+s.shift();_r?_r("warn",e,...s):console.warn(e,...s)}function st(...s){let e="THREE."+s.shift();_r?_r("error",e,...s):console.error(e,...s)}function vr(...s){let e=s.join(" ");e in Kf||(Kf[e]=!0,We(...s))}function Ap(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=1234567,da=Math.PI/180,Es=180/Math.PI;function Un(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function rt(s,e,t){return Math.max(e,Math.min(t,s))}function mu(s,e){return(s%e+e)%e}function dg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function pg(s,e,t){return s!==e?(t-s)/(e-s):0}function pa(s,e,t){return(1-t)*s+t*e}function mg(s,e,t,n){return pa(s,e,1-Math.exp(-t*n))}function gg(s,e=1){return e-Math.abs(mu(s,e*2)-e)}function xg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function bg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function yg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _g(s,e){return s+Math.random()*(e-s)}function vg(s){return s*(.5-Math.random())}function Mg(s){s!==void 0&&(Yf=s);let e=Yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eg(s){return s*da}function Sg(s){return s*Es}function wg(s){return(s&s-1)===0&&s!==0}function Tg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ag(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Rg(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var be={DEG2RAD:da,RAD2DEG:Es,generateUUID:Un,clamp:rt,euclideanModulo:mu,mapLinear:dg,inverseLerp:pg,lerp:pa,damp:mg,pingpong:gg,smoothstep:xg,smootherstep:bg,randInt:yg,randFloat:_g,randFloatSpread:vg,seededRandom:Mg,degToRad:Eg,radToDeg:Sg,isPowerOfTwo:wg,ceilPowerOfTwo:Tg,floorPowerOfTwo:Ag,setQuaternionFromProperEuler:Rg,normalize:yt,denormalize:Yn},ue=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);p=Math.sin(p*y)/b,o=Math.sin(o*y)/b,c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new F,Jf=new Pt,nt=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],b=i[4],_=i[7],S=i[2],M=i[5],A=i[8];return r[0]=a*x+o*y+c*S,r[3]=a*g+o*b+c*M,r[6]=a*p+o*_+c*A,r[1]=l*x+h*y+u*S,r[4]=l*g+h*b+u*M,r[7]=l*p+h*_+u*A,r[2]=f*x+d*y+m*S,r[5]=f*g+d*b+m*M,r[8]=f*p+d*_+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oh.makeScale(e,t)),this}rotate(e){return this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oh=new nt,Zf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?xa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:Zf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Zf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),s}var ht=Cg();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=yr("canvas")),$s.width=e.width,$s.height=e.height;let i=$s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ch(i[a].image)):r.push(ch(i[a]))}else r=ch(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ch(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Ig=0,lh=new F,$t=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=Ct,a=an,o=Pn,c=ei,l=s.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Un(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=iu;$t.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(d+1)/2,S=(p+1)/2,M=(h+f)/4,A=(u+x)/4,C=(m+g)/4;return b>_&&b>S?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=A/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=C/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new $t(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Uo.subVectors(this.max,ta),Qs.subVectors(e.a,ta),er.subVectors(e.b,ta),tr.subVectors(e.c,ta),Ki.subVectors(er,Qs),Yi.subVectors(tr,er),ms.subVectors(Qs,tr);let t=[0,-Ki.z,Ki.y,0,-Yi.z,Yi.y,0,-ms.z,ms.y,Ki.z,0,-Ki.x,Yi.z,0,-Yi.x,ms.z,0,-ms.x,-Ki.y,Ki.x,0,-Yi.y,Yi.x,0,-ms.y,ms.x,0];return!hh(t,Qs,er,tr,Uo)||(t=[1,0,0,0,1,0,0,0,1],!hh(t,Qs,er,tr,Uo))?!1:(No.crossVectors(Ki,Yi),t=[No.x,No.y,No.z],hh(t,Qs,er,tr,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new F,new F,new F,new F,new F,new F,new F,new F],Xn=new F,Fo=new mt,Qs=new F,er=new F,tr=new F,Ki=new F,Yi=new F,ms=new F,ta=new F,Uo=new F,No=new F,gs=new F;function hh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gs.fromArray(s,r);let o=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Dg=new mt,na=new F,uh=new F,sn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(na,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(uh)),this.expandByPoint(na.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new F,fh=new F,Oo=new F,Ji=new F,dh=new F,ko=new F,ph=new F,ts=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fh.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oo),o=Ji.dot(this.direction),c=-Ji.dot(Oo),l=Ji.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fh).addScaledVector(Oo,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){dh.subVectors(t,e),ko.subVectors(n,e),ph.crossVectors(dh,ko);let a=this.direction.dot(ph),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,e);let c=o*this.direction.dot(ko.crossVectors(Ji,ko));if(c<0)return null;let l=o*this.direction.dot(dh.cross(Ji));if(l<0||c+l>a)return null;let h=-o*Ji.dot(ph);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Fg)}lookAt(e,t,n){let i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Zi.crossVectors(n,Tn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Zi.crossVectors(n,Tn)),Zi.normalize(),Bo.crossVectors(Tn,Zi),i[0]=Zi.x,i[4]=Bo.x,i[8]=Tn.x,i[1]=Zi.y,i[5]=Bo.y,i[9]=Tn.y,i[2]=Zi.z,i[6]=Bo.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],b=n[7],_=n[11],S=n[15],M=i[0],A=i[4],C=i[8],E=i[12],v=i[1],w=i[5],P=i[9],R=i[13],T=i[2],I=i[6],N=i[10],O=i[14],L=i[3],z=i[7],V=i[11],W=i[15];return r[0]=a*M+o*v+c*T+l*L,r[4]=a*A+o*w+c*I+l*z,r[8]=a*C+o*P+c*N+l*V,r[12]=a*E+o*R+c*O+l*W,r[1]=h*M+u*v+f*T+d*L,r[5]=h*A+u*w+f*I+d*z,r[9]=h*C+u*P+f*N+d*V,r[13]=h*E+u*R+f*O+d*W,r[2]=m*M+x*v+g*T+p*L,r[6]=m*A+x*w+g*I+p*z,r[10]=m*C+x*P+g*N+p*V,r[14]=m*E+x*R+g*O+p*W,r[3]=y*M+b*v+_*T+S*L,r[7]=y*A+b*w+_*I+S*z,r[11]=y*C+b*P+_*N+S*V,r[15]=y*E+b*R+_*O+S*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,b=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,_=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,S=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,M=t*y+n*b+i*_+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=y*A,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*A,e[2]=(o*g*r-x*c*r+x*i*l-n*g*l-o*i*p+n*c*p)*A,e[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*A,e[4]=b*A,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*A,e[6]=(m*c*r-a*g*r-m*i*l+t*g*l+a*i*p-t*c*p)*A,e[7]=(a*f*r-h*c*r+h*i*l-t*f*l-a*i*d+t*c*d)*A,e[8]=_*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*A,e[12]=S*A,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*o*i-a*x*i-m*n*c+t*x*c+a*n*g-t*o*g)*A,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,y=c*l,b=c*h,_=c*u,S=n.x,M=n.y,A=n.z;return i[0]=(1-(x+p))*S,i[1]=(d+_)*S,i[2]=(m-b)*S,i[3]=0,i[4]=(d-_)*M,i[5]=(1-(f+p))*M,i[6]=(g+y)*M,i[7]=0,i[8]=(m+b)*A,i[9]=(g-y)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=nr.set(i[0],i[1],i[2]).length(),a=nr.set(i[4],i[5],i[6]).length(),o=nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],jn.copy(this);let l=1/r,h=1/a,u=1/o;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Jn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ba)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Jn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ba)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new F,jn=new Xe,Lg=new F(0,0,0),Fg=new F(1,1,1),Zi=new F,Bo=new F,Tn=new F,Qf=new Xe,ed=new Pt,mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,td=new F,ir=new Pt,Ti=new Xe,zo=new F,ia=new F,Ng=new F,Og=new Pt,nd=new F(1,0,0),id=new F(0,1,0),sd=new F(0,0,1),rd={type:"added"},kg={type:"removed"},sr={type:"childadded",child:null},mh={type:"childremoved",child:null},$e=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new mn,n=new Pt,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new nt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zo.copy(e):zo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ia,zo,this.up):Ti.lookAt(zo,ia,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(Ti),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),sr.child=e,this.dispatchEvent(sr),sr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),mh.child=e,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};$e.DEFAULT_UP=new F(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new F,Ai=new F,gh=new F,Ri=new F,rr=new F,ar=new F,ad=new F,xh=new F,bh=new F,yh=new F,_h=new pt,vh=new pt,Mh=new pt,Pi=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kn.subVectors(i,t),Ai.subVectors(n,t),gh.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(Ai),c=Kn.dot(gh),l=Ai.dot(Ai),h=Ai.dot(gh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return _h.setScalar(0),vh.setScalar(0),Mh.setScalar(0),_h.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),Ai.subVectors(e,t),Kn.cross(Ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Kn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;rr.subVectors(i,n),ar.subVectors(r,n),xh.subVectors(e,n);let c=rr.dot(xh),l=ar.dot(xh);if(c<=0&&l<=0)return t.copy(n);bh.subVectors(e,i);let h=rr.dot(bh),u=ar.dot(bh);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(rr,a);yh.subVectors(e,r);let d=rr.dot(yh),m=ar.dot(yh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ar,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ad.subVectors(r,i),o=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(ad,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Eh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=mu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Eh(a,r,e+1/3),this.g=Eh(a,r,e),this.b=Eh(a,r,e-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ht.workingToColorSpace(cn.copy(this),e),Math.round(rt(cn.r*255,0,255))*65536+Math.round(rt(cn.g*255,0,255))*256+Math.round(rt(cn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,r=cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Nt){ht.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,i=cn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ho);let n=pa($i.h,Ho.h,t),i=pa($i.s,Ho.s,t),r=pa($i.l,Ho.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Re;Re.NAMES=Rp;var Bg=0,gn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Di,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=fc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uc&&(n.blendSrc=this.blendSrc),this.blendDst!==fc&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qe=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new F,Vo=new ue,zg=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}};var va=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hg=0,Ln=new Xe,Sh=new $e,or=new F,An=new mt,sa=new mt,Zt=new F,gt=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)?Ma:va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(An.min,sa.min),An.expandByPoint(Zt),Zt.addVectors(An.max,sa.max),An.expandByPoint(Zt)):(An.expandByPoint(sa.min),An.expandByPoint(sa.max))}An.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Zt.fromBufferAttribute(o,l),c&&(or.fromBufferAttribute(e,l),Zt.add(or)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new F,c[C]=new F;let l=new F,h=new F,u=new F,f=new ue,d=new ue,m=new ue,x=new F,g=new F;function p(C,E,v){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),o[C].add(x),o[E].add(x),o[v].add(x),c[C].add(g),c[E].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let v=y[C],w=v.start,P=v.count;for(let R=w,T=w+P;R<T;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new F,_=new F,S=new F,M=new F;function A(C){S.fromBufferAttribute(i,C),M.copy(S);let E=o[C];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),_.crossVectors(M,E);let w=_.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,w)}for(let C=0,E=y.length;C<E;++C){let v=y[C],w=v.start,P=v.count;for(let R=w,T=w+P;R<T;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Tt(f,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new Xe,xs=new ts,Go=new sn,cd=new F,Wo=new F,qo=new F,Xo=new F,wh=new F,jo=new F,ld=new F,Ko=new F,Oe=class extends $e{constructor(e=new gt,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(wh.fromBufferAttribute(u,e),a?jo.addScaledVector(wh,h):jo.addScaledVector(wh.sub(t),h))}t.add(jo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Go.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Go,cd)===null||xs.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(od.copy(r).invert(),xs.copy(e.ray).applyMatrix4(od),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=o.getX(_),A=o.getX(_+1),C=o.getX(_+2);i=Yo(this,p,e,n,l,h,u,M,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);i=Yo(this,a,e,n,l,h,u,y,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=_,A=_+1,C=_+2;i=Yo(this,p,e,n,l,h,u,M,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,b=g+1,_=g+2;i=Yo(this,a,e,n,l,h,u,y,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Vg(s,e,t,n,i,r,a,o){let c;if(e.side===qt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Zn,o),c===null)return null;Ko.copy(o),Ko.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ko);return l<t.near||l>t.far?null:{distance:l,point:Ko.clone(),object:s}}function Yo(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Wo),s.getVertexPosition(c,qo),s.getVertexPosition(l,Xo);let h=Vg(s,e,t,n,Wo,qo,Xo,ld);if(h){let u=new F;Pi.getBarycoord(ld,Wo,qo,Xo,u),i&&(h.uv=Pi.getInterpolatedAttribute(i,o,c,l,u,new ue)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,o,c,l,u,new ue)),a&&(h.normal=Pi.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Pi.getNormal(Wo,qo,Xo,f.normal),h.face=f,h.barycoord=u}return h}var rn=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function m(x,g,p,y,b,_,S,M,A,C,E){let v=_/A,w=S/C,P=_/2,R=S/2,T=M/2,I=A+1,N=C+1,O=0,L=0,z=new F;for(let V=0;V<N;V++){let W=V*w-R;for(let Y=0;Y<I;Y++){let q=Y*v-P;z[x]=q*y,z[g]=W*b,z[p]=T,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(Y/A),u.push(1-V/C),O+=1}}for(let V=0;V<C;V++)for(let W=0;W<A;W++){let Y=f+W+I*V,q=f+W+I*(V+1),ie=f+(W+1)+I*(V+1),ye=f+(W+1)+I*V;c.push(Y,q,ye),c.push(q,ie,ye),L+=6}o.addGroup(d,L,E),d+=L,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(s){let e={};for(let t=0;t<s.length;t++){let n=ks(s[t]);for(let i in n)e[i]=n[i]}return e}function Gg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Cp={clone:ks,merge:ln},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ea=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new F,hd=new ue,ud=new ue,Ht=class extends Ea{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,hd,ud),t.subVectors(ud,hd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cr=-90,lr=1,xc=class extends $e{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(cr,lr,e,t);i.layers=this.layers,this.add(i);let r=new Ht(cr,lr,e,t);r.layers=this.layers,this.add(r);let a=new Ht(cr,lr,e,t);a.layers=this.layers,this.add(a);let o=new Ht(cr,lr,e,t);o.layers=this.layers,this.add(o);let c=new Ht(cr,lr,e,t);c.layers=this.layers,this.add(c);let l=new Ht(cr,lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sa=class extends $t{constructor(e=[],t=Fs,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bc=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rn(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:gi});r.uniforms.tEquirect.value=t;let a=new Oe(i,r),o=t.minFilter;return t.minFilter===an&&(t.minFilter=Ct),new xc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Pe=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var wa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},On=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new F,ns=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wr=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hr,ra=new F,ur=new F,fr=new F,dr=new ue,aa=new ue,Pp=new Xe,Jo=new F,oa=new F,Zo=new F,fd=new ue,Th=new ue,dd=new ue,Ta=class extends $e{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ss(t,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new ns(n,3,0,!1)),hr.setAttribute("uv",new ns(n,2,3,!1))}this.geometry=hr,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Pp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;$o(Jo.set(-.5,-.5,0),fr,a,ur,i,r),$o(oa.set(.5,-.5,0),fr,a,ur,i,r),$o(Zo.set(.5,.5,0),fr,a,ur,i,r),fd.set(0,0),Th.set(1,0),dd.set(1,1);let o=e.ray.intersectTriangle(Jo,oa,Zo,!1,ra);if(o===null&&($o(oa.set(-.5,.5,0),fr,a,ur,i,r),Th.set(0,1),o=e.ray.intersectTriangle(Jo,Zo,oa,!1,ra),o===null))return;let c=e.ray.origin.distanceTo(ra);c<e.near||c>e.far||t.push({distance:c,point:ra.clone(),uv:Pi.getInterpolation(ra,Jo,oa,Zo,fd,Th,dd,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $o(s,e,t,n,i,r){dr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(aa.x=r*dr.x-i*dr.y,aa.y=i*dr.x+r*dr.y):aa.copy(dr),s.copy(e),s.x+=aa.x,s.y+=aa.y,s.applyMatrix4(Pp)}var pd=new F,md=new pt,gd=new pt,jg=new F,xd=new Xe,Qo=new F,Ah=new sn,bd=new Xe,Rh=new ts,Aa=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(i),e.ray.intersectsSphere(Ah)!==!1&&(bd.copy(i).invert(),Rh.copy(e.ray).applyMatrix4(bd),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;md.fromBufferAttribute(i.attributes.skinIndex,e),gd.fromBufferAttribute(i.attributes.skinWeight,e),pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=gd.getComponent(r);if(a!==0){let o=md.getComponent(r);xd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(jg.copy(pd).applyMatrix4(xd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends $t{constructor(e=null,t=1,n=1,i,r,a,o,c,l=tn,h=tn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yd=new Xe,Kg=new Xe,Ra=class s{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Kg;yd.multiplyMatrices(o,t[r]),yd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _n(t,e,e,Pn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},$n=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new Xe,_d=new Xe,ec=[],vd=new mt,Yg=new Xe,ca=new Oe,la=new sn,ut=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),vd.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),la.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),_d.multiplyMatrices(n,pr),ca.matrixWorld=_d,ca.raycast(e,ec);for(let a=0,o=ec.length;a<o;a++){let c=ec[a];c.instanceId=r,c.object=this,t.push(c)}ec.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(i*this.count),i,this.count,jc,Bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ch=new F,Jg=new F,Zg=new nt,ai=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ch.subVectors(n,t).cross(Jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ch),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zg.getNormalMatrix(e),i=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new sn,$g=new ue(.5,.5),tc=new F,is=class{constructor(e=new ai,t=new ai,n=new ai,i=new ai,r=new ai,a=new ai){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-a,d-h,p-m,S-y).normalize(),i[1].setComponents(l+a,d+h,p+m,S+y).normalize(),i[2].setComponents(l+o,d+u,p+x,S+b).normalize(),i[3].setComponents(l-o,d-u,p-x,S-b).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,p-g,S-_).normalize();else if(i[4].setComponents(l-c,d-f,p-g,S-_).normalize(),t===Jn)i[5].setComponents(l+c,d+f,p+g,S+_).normalize();else if(t===ba)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=$g.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(tc.x=i.normal.x>0?e.max.x:e.min.x,tc.y=i.normal.y>0?e.max.y:e.min.y,tc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yc=new F,_c=new F,Md=new Xe,ha=new ts,nc=new sn,Ph=new F,Ed=new F,ws=class extends $e{constructor(e=new gt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)yc.fromBufferAttribute(t,i-1),_c.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yc.distanceTo(_c);e.setAttribute("lineDistance",new qe(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(i),nc.radius+=r,e.ray.intersectsSphere(nc)===!1)return;Md.copy(i).invert(),ha.copy(e.ray).applyMatrix4(Md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),b=ic(this,e,ha,c,p,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=ic(this,e,ha,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=ic(this,e,ha,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ic(this,e,ha,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ic(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(yc.fromBufferAttribute(o,i),_c.fromBufferAttribute(o,r),t.distanceSqToSegment(yc,_c,Ph,Ed)>n)return;Ph.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ph);if(!(l<e.near||l>e.far))return{distance:l,point:Ed.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Sd=new F,wd=new F,Ca=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Sd.fromBufferAttribute(t,i),wd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sd.distanceTo(wd);e.setAttribute("lineDistance",new qe(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pa=class extends ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new Xe,Vh=new ts,sc=new sn,rc=new F,Ia=class extends $e{constructor(e=new gt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(i),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;Td.copy(i).invert(),Vh.copy(e.ray).applyMatrix4(Td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);rc.fromBufferAttribute(u,g),Ad(rc,g,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)rc.fromBufferAttribute(u,m),Ad(rc,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ad(s,e,t,n,i,r,a){let o=Vh.distanceSqToPoint(s);if(o<t){let c=new F;Vh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends $t{constructor(e,t,n=ss,i,r,a,o=tn,c=tn,l,h=br,u=1){if(h!==br&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},La=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Rn=class s extends gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new F,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xt=class s extends gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function y(){let _=new F,S=new F,M=0,A=(t-e)/n;for(let C=0;C<=r;C++){let E=[],v=C/r,w=v*(t-e)+e;for(let P=0;P<=i;P++){let R=P/i,T=R*c+o,I=Math.sin(T),N=Math.cos(T);S.x=w*I,S.y=-v*n+g,S.z=w*N,u.push(S.x,S.y,S.z),_.set(I,A,N).normalize(),f.push(_.x,_.y,_.z),d.push(R,1-v),E.push(m++)}x.push(E)}for(let C=0;C<i;C++)for(let E=0;E<r;E++){let v=x[E][C],w=x[E+1][C],P=x[E+1][C+1],R=x[E][C+1];(e>0||E!==0)&&(h.push(v,w,R),M+=3),(t>0||E!==r-1)&&(h.push(w,P,R),M+=3)}l.addGroup(p,M,0),p+=M}function b(_){let S=m,M=new ue,A=new F,C=0,E=_===!0?e:t,v=_===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let w=m;for(let P=0;P<=i;P++){let T=P/i*c+o,I=Math.cos(T),N=Math.sin(T);A.x=E*N,A.y=g*v,A.z=E*I,u.push(A.x,A.y,A.z),f.push(0,v,0),M.x=I*.5+.5,M.y=N*.5*v+.5,d.push(M.x,M.y),m++}for(let P=0;P<i;P++){let R=S+P,T=w+P;_===!0?h.push(T,T+1,R):h.push(T+1,T,R),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class s extends xt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vc=class s extends gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new F,_=new F,S=new F;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],_),d(t[M+2],S),c(b,_,S,y)}function c(y,b,_,S){let M=S+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let E=y.clone().lerp(_,C/M),v=b.clone().lerp(_,C/M),w=M-C;for(let P=0;P<=w;P++)P===0&&C===M?A[C][P]=E:A[C][P]=E.clone().lerp(v,P/w)}for(let C=0;C<M;C++)for(let E=0;E<2*(M-C)-1;E++){let v=Math.floor(E/2);E%2===0?(f(A[C][v+1]),f(A[C+1][v]),f(A[C][v])):(f(A[C][v+1]),f(A[C+1][v+1]),f(A[C+1][v]))}}function l(y){let b=new F;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new F;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;a.push(_,1-S)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],S=a[y+4],M=Math.max(b,_,S),A=Math.min(b,_,S);M>.9&&A<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let y=new F,b=new F,_=new F,S=new F,M=new ue,A=new ue,C=new ue;for(let E=0,v=0;E<r.length;E+=9,v+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),M.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),C.set(a[v+4],a[v+5]),S.copy(y).add(b).add(_).divideScalar(3);let w=g(S);x(M,v+0,y,w),x(A,v+2,b,w),x(C,v+4,_,w)}}function x(y,b,_,S){S<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ue:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,c=new Xe;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(rt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends Cn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends Cr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var ac=new F,Ih=new xu,Dh=new xu,Lh=new xu,Ts=class extends Cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(ac.subVectors(i[0],i[1]).add(i[0]),l=ac);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ac.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ac),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ih.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Dh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Lh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Dh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Lh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ih.calc(c),Dh.calc(c),Lh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Qg(s,e){let t=1-s;return t*t*e}function ex(s,e){return 2*(1-s)*s*e}function tx(s,e){return s*s*e}function ma(s,e,t,n){return Qg(s,e)+ex(s,t)+tx(s,n)}function nx(s,e){let t=1-s;return t*t*t*e}function ix(s,e){let t=1-s;return 3*t*t*s*e}function sx(s,e){return 3*(1-s)*s*s*e}function rx(s,e){return s*s*s*e}function ga(s,e,t,n,i){return nx(s,e)+ix(s,t)+sx(s,n)+rx(s,i)}var Ua=class extends Cn{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,r.x,a.x,o.x),ga(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends Cn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,r.x,a.x,o.x),ga(e,i.y,r.y,a.y,o.y),ga(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends Cn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Cn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Cn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,i.x,r.x,a.x),ma(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},li=class extends Cn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,i.x,r.x,a.x),ma(e,i.y,r.y,a.y),ma(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Rd(o,c.x,l.x,h.x,u.x),Rd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ue().fromArray(i))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Ts,CubicBezierCurve:Ua,CubicBezierCurve3:Ec,EllipseCurve:Cr,LineCurve:Na,LineCurve3:Oa,QuadraticBezierCurve:ka,QuadraticBezierCurve3:li,SplineCurve:Ba}),za=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Sc[i.type]().fromJSON(i))}return this}},Ha=class extends za{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ka(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ua(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new Cr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class extends Ha{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ha().fromJSON(i))}return this}};function ax(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ip(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ux(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Va(r,a,t,o,c,l,0),a}function Ip(s,e,t,n,i){let r;if(i===Mx(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Cd(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Cd(a/n|0,s[a],s[a+1],r);return r&&Pr(r,r.next)&&(Wa(r),r=r.next),r}function As(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Va(s,e,t,n,i,r,a){if(!s)return;!a&&r&&gx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?cx(s,n,i,r):ox(s)){e.push(c.i,s.i,l.i),Wa(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=lx(As(s),e),Va(s,e,t,n,i,r,2)):a===2&&hx(s,e,t,n,i,r):Va(As(s),e,t,n,i,r,1);break}}}function ox(s){let e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&fa(i,o,r,c,a,l,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ot(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(h,u,f),x=Math.max(o,c,l),g=Math.max(h,u,f),p=Gh(d,m,e,t,n),y=Gh(x,g,e,t,n),b=s.prevZ,_=s.nextZ;for(;b&&b.z>=p&&_&&_.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&fa(o,h,c,u,l,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&fa(o,h,c,u,l,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&fa(o,h,c,u,l,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&fa(o,h,c,u,l,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function lx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Pr(n,i)&&Lp(n,t,t.next,i)&&Ga(n,i)&&Ga(i,n)&&(e.push(n.i,t.i,i.i),Wa(t),Wa(t.next),t=s=i),t=t.next}while(t!==s);return As(t)}function hx(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yx(a,o)){let c=Fp(a,o);a=As(a,a.next),c=As(c,c.next),Va(a,e,t,n,i,r,0),Va(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ux(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Ip(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(bx(l))}i.sort(fx);for(let r=0;r<i.length;r++)t=dx(i[r],t);return t}function fx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function dx(s,e){let t=px(s,e);if(!t)return e;let n=Fp(t,s);return As(n,n.next),As(t,t.next)}function px(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Pr(s,t))return t;do{if(Pr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Dp(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ga(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&mx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function mx(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function gx(s,e,t,n){let i=s;do i.z===0&&(i.z=Gh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xx(i)}function xx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Gh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function bx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Dp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function fa(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Dp(s,e,t,n,i,r,a,o)}function yx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_x(s,e)&&(Ga(s,e)&&Ga(e,s)&&vx(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||Pr(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Pr(s,e){return s.x===e.x&&s.y===e.y}function Lp(s,e,t,n){let i=cc(Ot(s,e,t)),r=cc(Ot(s,e,n)),a=cc(Ot(t,n,s)),o=cc(Ot(t,n,e));return!!(i!==r&&a!==o||i===0&&oc(s,t,e)||r===0&&oc(s,n,e)||a===0&&oc(t,s,n)||o===0&&oc(t,e,n))}function oc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function cc(s){return s>0?1:s<0?-1:0}function _x(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Lp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ga(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function vx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Fp(s,e){let t=Wh(s.i,s.x,s.y),n=Wh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cd(s,e,t,n){let i=Wh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Wa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mx(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var qh=class{static triangulate(e,t,n=2){return ax(e,t,n)}},oi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Pd(e),Id(n,e);let a=e.length;t.forEach(Pd);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Id(n,t[c]);let o=qh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Pd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Id(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Rs=class s extends gt{constructor(e=new Fi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new qe(i,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ex,b,_=!1,S,M,A,C;p&&(b=p.getSpacedPoints(h),_=!0,f=!1,S=p.computeFrenetFrames(h,!1),M=new F,A=new F,C=new F),f||(g=0,d=0,m=0,x=0);let E=o.extractPoints(l),v=E.shape,w=E.holes;if(!oi.isClockWise(v)){v=v.reverse();for(let se=0,U=w.length;se<U;se++){let j=w[se];oi.isClockWise(j)&&(w[se]=j.reverse())}}function R(se){let j=10000000000000001e-36,te=se[0];for(let K=1;K<=se.length;K++){let ee=K%se.length,ge=se[ee],fe=ge.x-te.x,pe=ge.y-te.y,k=fe*fe+pe*pe,D=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(te.x),Math.abs(te.y)),G=j*D*D;if(k<=G){se.splice(ee,1),K--;continue}te=ge}}R(v),w.forEach(R);let T=w.length,I=v;for(let se=0;se<T;se++){let U=w[se];v=v.concat(U)}function N(se,U,j){return U||st("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(U,j)}let O=v.length;function L(se,U,j){let te,K,ee,ge=se.x-U.x,fe=se.y-U.y,pe=j.x-se.x,k=j.y-se.y,D=ge*ge+fe*fe,G=ge*k-fe*pe;if(Math.abs(G)>Number.EPSILON){let ne=Math.sqrt(D),oe=Math.sqrt(pe*pe+k*k),$=U.x-fe/ne,Me=U.y+ge/ne,_e=j.x-k/oe,ke=j.y+pe/oe,Ne=((_e-$)*k-(ke-Me)*pe)/(ge*k-fe*pe);te=$+ge*Ne-se.x,K=Me+fe*Ne-se.y;let xe=te*te+K*K;if(xe<=2)return new ue(te,K);ee=Math.sqrt(xe/2)}else{let ne=!1;ge>Number.EPSILON?pe>Number.EPSILON&&(ne=!0):ge<-Number.EPSILON?pe<-Number.EPSILON&&(ne=!0):Math.sign(fe)===Math.sign(k)&&(ne=!0),ne?(te=-fe,K=ge,ee=Math.sqrt(D)):(te=ge,K=fe,ee=Math.sqrt(D/2))}return new ue(te/ee,K/ee)}let z=[];for(let se=0,U=I.length,j=U-1,te=se+1;se<U;se++,j++,te++)j===U&&(j=0),te===U&&(te=0),z[se]=L(I[se],I[j],I[te]);let V=[],W,Y=z.concat();for(let se=0,U=T;se<U;se++){let j=w[se];W=[];for(let te=0,K=j.length,ee=K-1,ge=te+1;te<K;te++,ee++,ge++)ee===K&&(ee=0),ge===K&&(ge=0),W[te]=L(j[te],j[ee],j[ge]);V.push(W),Y=Y.concat(W)}let q;if(g===0)q=oi.triangulateShape(I,w);else{let se=[],U=[];for(let j=0;j<g;j++){let te=j/g,K=d*Math.cos(te*Math.PI/2),ee=m*Math.sin(te*Math.PI/2)+x;for(let ge=0,fe=I.length;ge<fe;ge++){let pe=N(I[ge],z[ge],ee);de(pe.x,pe.y,-K),te===0&&se.push(pe)}for(let ge=0,fe=T;ge<fe;ge++){let pe=w[ge];W=V[ge];let k=[];for(let D=0,G=pe.length;D<G;D++){let ne=N(pe[D],W[D],ee);de(ne.x,ne.y,-K),te===0&&k.push(ne)}te===0&&U.push(k)}}q=oi.triangulateShape(se,U)}let ie=q.length,ye=m+x;for(let se=0;se<O;se++){let U=f?N(v[se],Y[se],ye):v[se];_?(A.copy(S.normals[0]).multiplyScalar(U.x),M.copy(S.binormals[0]).multiplyScalar(U.y),C.copy(b[0]).add(A).add(M),de(C.x,C.y,C.z)):de(U.x,U.y,0)}for(let se=1;se<=h;se++)for(let U=0;U<O;U++){let j=f?N(v[U],Y[U],ye):v[U];_?(A.copy(S.normals[se]).multiplyScalar(j.x),M.copy(S.binormals[se]).multiplyScalar(j.y),C.copy(b[se]).add(A).add(M),de(C.x,C.y,C.z)):de(j.x,j.y,u/h*se)}for(let se=g-1;se>=0;se--){let U=se/g,j=d*Math.cos(U*Math.PI/2),te=m*Math.sin(U*Math.PI/2)+x;for(let K=0,ee=I.length;K<ee;K++){let ge=N(I[K],z[K],te);de(ge.x,ge.y,u+j)}for(let K=0,ee=w.length;K<ee;K++){let ge=w[K];W=V[K];for(let fe=0,pe=ge.length;fe<pe;fe++){let k=N(ge[fe],W[fe],te);_?de(k.x,k.y+b[h-1].y,b[h-1].x+j):de(k.x,k.y,u+j)}}}X(),Q();function X(){let se=i.length/3;if(f){let U=0,j=O*U;for(let te=0;te<ie;te++){let K=q[te];he(K[2]+j,K[1]+j,K[0]+j)}U=h+g*2,j=O*U;for(let te=0;te<ie;te++){let K=q[te];he(K[0]+j,K[1]+j,K[2]+j)}}else{for(let U=0;U<ie;U++){let j=q[U];he(j[2],j[1],j[0])}for(let U=0;U<ie;U++){let j=q[U];he(j[0]+O*h,j[1]+O*h,j[2]+O*h)}}n.addGroup(se,i.length/3-se,0)}function Q(){let se=i.length/3,U=0;le(I,U),U+=I.length;for(let j=0,te=w.length;j<te;j++){let K=w[j];le(K,U),U+=K.length}n.addGroup(se,i.length/3-se,1)}function le(se,U){let j=se.length;for(;--j>=0;){let te=j,K=j-1;K<0&&(K=se.length-1);for(let ee=0,ge=h+g*2;ee<ge;ee++){let fe=O*ee,pe=O*(ee+1),k=U+te+fe,D=U+K+fe,G=U+K+pe,ne=U+te+pe;we(k,D,G,ne)}}}function de(se,U,j){c.push(se),c.push(U),c.push(j)}function he(se,U,j){Ue(se),Ue(U),Ue(j);let te=i.length/3,K=y.generateTopUV(n,i,te-3,te-2,te-1);ve(K[0]),ve(K[1]),ve(K[2])}function we(se,U,j,te){Ue(se),Ue(U),Ue(te),Ue(U),Ue(j),Ue(te);let K=i.length/3,ee=y.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);ve(ee[0]),ve(ee[1]),ve(ee[3]),ve(ee[1]),ve(ee[2]),ve(ee[3])}function Ue(se){i.push(c[se*3+0]),i.push(c[se*3+1]),i.push(c[se*3+2])}function ve(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Sc[i.type]().fromJSON(i)),new s(n,e.options)}},Ex={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ue(r,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-u),new ue(f,1-m),new ue(x,1-p)]:[new ue(o,1-c),new ue(h,1-u),new ue(d,1-m),new ue(g,1-p)]}};function Sx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kn=class s extends gt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=rt(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new F,f=new ue,d=new F,m=new F,x=new F,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let b=n+y*h*i,_=Math.sin(b),S=Math.cos(b);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),f.x=y/t,f.y=M/(e.length-1),o.push(f.x,f.y);let A=c[3*M+0]*_,C=c[3*M+1],E=c[3*M+0]*S;l.push(A,C,E)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,S=_,M=_+e.length,A=_+e.length+1,C=_+1;r.push(S,M,C),r.push(A,C,M)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},qa=class s extends vc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},kt=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-a;for(let b=0;b<l;b++){let _=b*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let b=y+l*p,_=y+l*(p+1),S=y+1+l*(p+1),M=y+1+l*p;d.push(b,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Xa=class s extends gt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new F,m=new ue;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,b=y,_=y+n+1,S=y+n+2,M=y+1;o.push(b,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ja=class s extends gt{constructor(e=new Fi([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new qe(i,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(a,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;oi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];oi.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=oi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],b=y[0]+u,_=y[1]+u,S=y[2]+u;n.push(b,_,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function wx(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ft=class s extends gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,f=new F,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],b=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(i+M*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+M*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+_,1-b),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],_=h[p][y],S=h[p+1][y],M=h[p+1][y+1];(p!==0||a>0)&&d.push(b,_,M),(p!==n-1||c<Math.PI)&&d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class s extends gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;a.push(x,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ui=class s extends gt{constructor(e=new li(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new ue,h=new F,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),y(),p()}function g(b){h=e.getPointAt(b/t,h);let _=a.normals[b],S=a.binormals[b];for(let M=0;M<=i;M++){let A=M/i*Math.PI*2,C=Math.sin(A),E=-Math.cos(A);c.x=E*_.x+C*S.x,c.y=E*_.y+C*S.y,c.z=E*_.z+C*S.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=i;_++){let S=(i+1)*(b-1)+(_-1),M=(i+1)*b+(_-1),A=(i+1)*b+_,C=(i+1)*(b-1)+_;m.push(S,M,C),m.push(M,A,C)}}function y(){for(let b=0;b<=t;b++)for(let _=0;_<=i;_++)l.x=b/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var at=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wc=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Tx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ax(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Dd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Up(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ni=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ac=class extends Ni{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,o=2*t-n;break;case zh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:a=e,c=2*n-t;break;case zh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+y*a[l+S]+b*a[c+S]+_*a[u+S];return r}},Rc=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Cc=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lc(t,this.TimeBufferType),this.values=lc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lc(e.times,Array),values:lc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case Ms:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){st("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Tx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ms;var Oi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=vs;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Ka.prototype.ValueTypeName="color";var ui=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};ui.prototype.ValueTypeName="number";var Pc=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pt.slerpFlat(r,0,a,l-o,a,l,c);return r}},fi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Mn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=vs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};di.prototype.ValueTypeName="vector";var Ya=class{constructor(e="",t=-1,n=[],i=mp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Cx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Ax(c);c=Dd(c,1,h),l=Dd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ui(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(We("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return st("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Up(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new ui(".morphTargetInfluence["+x+"]",g,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";n(di,d+".position",f,"pos",i),n(fi,d+".quaternion",f,"rot",i),n(di,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ui;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return Ka;case"quaternion":return fi;case"bool":case"boolean":return Oi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Cx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rx(s.type);if(s.times===void 0){let t=[],n=[];Up(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ic=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Ic,pi=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},Xh=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:i});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ci[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:b,value:_})=>{if(b)p.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let M=0,A=h.length;M<A;M++){let C=h[M];C.onProgress&&C.onProgress(S)}p.enqueue(_),y()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Xh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ci.add(`file:${e}`,l);let h=Ci[e];delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=new WeakMap,Dc=class extends pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=mr.get(a);u===void 0&&(u=[],mr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=yr("img");function c(){h(),t&&t(this);let u=mr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}mr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),ci.remove(`image:${e}`);let f=mr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ja=class extends pi{constructor(e){super(e)}load(e,t,n,i){let r=new $t,a=new Dc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Cs=class extends $e{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ps=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fh=new Xe,Ld=new F,Fd=new F,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ld),Fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fd),t.updateMatrixWorld(),Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jh=class extends Za{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$a=class extends Cs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ud=new Xe,ua=new F,Uh=new F,Kh=class extends Za{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ua.setFromMatrixPosition(e.matrixWorld),n.position.copy(ua),Uh.copy(n.position),Uh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uh),n.updateMatrixWorld(),i.makeTranslation(-ua.x,-ua.y,-ua.z),Ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud,n.coordinateSystem,n.reversedDepth)}},Is=class extends Cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends Ea{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Za{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nh=new WeakMap,Qa=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Nh.has(a)===!0)i&&i(Nh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ci.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Nh.set(c,l),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bu="\\[\\]\\.:\\/",Px=new RegExp("["+bu+"]","g"),yu="[^"+bu+"]",Ix="[^"+bu.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",yu),Lx=/(WCOD+)?/.source.replace("WCOD",Ix),Fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Nx=new RegExp("^"+Dx+Lx+Fx+Ux+"$"),Ox=["material","materials","bones","map"],Jh=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Jh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var Nd=new Xe,Ls=class{constructor(e,t,n=0,i=1/0){this.ray=new ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(e,t=!0,n=[]){return Zh(e,this,n,t),n.sort(Od),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Zh(e[i],this,n,t);return n.sort(Od),n}};function Od(s,e){return s.distance-e.distance}function Zh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Zh(r[a],e,t,!0)}}var kd=new ue,eo=class{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function _u(s,e,t,n){let i=kx(n);switch(t){case cu:return s*e;case jc:return s*e/i.components*i.byteLength;case Kc:return s*e/i.components*i.byteLength;case Or:return s*e*2/i.components*i.byteLength;case Yc:return s*e*2/i.components*i.byteLength;case lu:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case Jc:return s*e*4/i.components*i.byteLength;case no:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $c:case el:return Math.max(s,16)*Math.max(e,8)/4;case Zc:case Qc:return Math.max(s,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case bl:case yl:case _l:return Math.ceil(s/4)*Math.ceil(e/4)*16;case vl:case Ml:return Math.ceil(s/4)*Math.ceil(e/4)*8;case El:case Sl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kx(s){switch(s){case ei:case su:return{byteLength:1,components:1};case Fr:case ru:case Os:return{byteLength:2,components:1};case qc:case Xc:return{byteLength:2,components:4};case ss:case Wc:case Bn:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function r0(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zx(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eb=`#ifdef USE_IRIDESCENCE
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
#endif`,tb=`#ifdef USE_BUMPMAP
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
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ab=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hb=`#define PI 3.141592653589793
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
} // validated`,ub=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fb=`vec3 transformedNormal = objectNormal;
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
#endif`,db=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",bb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ab=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rb=`#ifdef USE_GRADIENTMAP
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
}`,Cb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Db=`uniform bool receiveShadow;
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
#endif`,Lb=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kb=`PhysicalMaterial material;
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
#endif`,Bb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,zb=`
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
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jb=`#if defined( USE_POINTS_UV )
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
#endif`,Zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,K1=`#define DISTANCE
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
}`,Y1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define MATCAP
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
}`,ry=`#define MATCAP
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
}`,ay=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,cy=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,hy=`#define STANDARD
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
}`,uy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,dy=`#define TOON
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
}`,py=`uniform float size;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,by=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Hx,alphahash_pars_fragment:Vx,alphamap_fragment:Gx,alphamap_pars_fragment:Wx,alphatest_fragment:qx,alphatest_pars_fragment:Xx,aomap_fragment:jx,aomap_pars_fragment:Kx,batching_pars_vertex:Yx,batching_vertex:Jx,begin_vertex:Zx,beginnormal_vertex:$x,bsdfs:Qx,iridescence_fragment:eb,bumpmap_pars_fragment:tb,clipping_planes_fragment:nb,clipping_planes_pars_fragment:ib,clipping_planes_pars_vertex:sb,clipping_planes_vertex:rb,color_fragment:ab,color_pars_fragment:ob,color_pars_vertex:cb,color_vertex:lb,common:hb,cube_uv_reflection_fragment:ub,defaultnormal_vertex:fb,displacementmap_pars_vertex:db,displacementmap_vertex:pb,emissivemap_fragment:mb,emissivemap_pars_fragment:gb,colorspace_fragment:xb,colorspace_pars_fragment:bb,envmap_fragment:yb,envmap_common_pars_fragment:_b,envmap_pars_fragment:vb,envmap_pars_vertex:Mb,envmap_physical_pars_fragment:Lb,envmap_vertex:Eb,fog_vertex:Sb,fog_pars_vertex:wb,fog_fragment:Tb,fog_pars_fragment:Ab,gradientmap_pars_fragment:Rb,lightmap_pars_fragment:Cb,lights_lambert_fragment:Pb,lights_lambert_pars_fragment:Ib,lights_pars_begin:Db,lights_toon_fragment:Fb,lights_toon_pars_fragment:Ub,lights_phong_fragment:Nb,lights_phong_pars_fragment:Ob,lights_physical_fragment:kb,lights_physical_pars_fragment:Bb,lights_fragment_begin:zb,lights_fragment_maps:Hb,lights_fragment_end:Vb,logdepthbuf_fragment:Gb,logdepthbuf_pars_fragment:Wb,logdepthbuf_pars_vertex:qb,logdepthbuf_vertex:Xb,map_fragment:jb,map_pars_fragment:Kb,map_particle_fragment:Yb,map_particle_pars_fragment:Jb,metalnessmap_fragment:Zb,metalnessmap_pars_fragment:$b,morphinstance_vertex:Qb,morphcolor_vertex:e1,morphnormal_vertex:t1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:a1,normal_pars_vertex:o1,normal_vertex:c1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:d1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:b1,dithering_pars_fragment:y1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:E1,shadowmap_vertex:S1,shadowmask_pars_fragment:w1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:R1,skinnormal_vertex:C1,specularmap_fragment:P1,specularmap_pars_fragment:I1,tonemapping_fragment:D1,tonemapping_pars_fragment:L1,transmission_fragment:F1,transmission_pars_fragment:U1,uv_pars_fragment:N1,uv_pars_vertex:O1,uv_vertex:k1,worldpos_vertex:B1,background_vert:z1,background_frag:H1,backgroundCube_vert:V1,backgroundCube_frag:G1,cube_vert:W1,cube_frag:q1,depth_vert:X1,depth_frag:j1,distanceRGBA_vert:K1,distanceRGBA_frag:Y1,equirect_vert:J1,equirect_frag:Z1,linedashed_vert:$1,linedashed_frag:Q1,meshbasic_vert:ey,meshbasic_frag:ty,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:sy,meshmatcap_frag:ry,meshnormal_vert:ay,meshnormal_frag:oy,meshphong_vert:cy,meshphong_frag:ly,meshphysical_vert:hy,meshphysical_frag:uy,meshtoon_vert:fy,meshtoon_frag:dy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:by,sprite_frag:yy},Le={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},xi={basic:{uniforms:ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Re(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ln([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ln([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Re(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ln([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ln([Le.points,Le.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ln([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ln([Le.common,Le.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ln([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ln([Le.sprite,Le.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:ln([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:ln([Le.lights,Le.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};xi.physical={uniforms:ln([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var wl={r:0,b:0,g:0},Bs=new mn,_y=new Xe;function vy(s,e,t,n,i,r,a){let o=new Re(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,S=m(b);S===null?p(o,c):S&&S.isColor&&(p(S,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===to)?(h===void 0&&(h=new Oe(new rn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:ks(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bs.copy(_.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Bs)),h.material.toneMapped=ht.getTransfer(S.colorSpace)!==_t,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Oe(new kt(2,2),new At({name:"BackgroundMaterial",uniforms:ks(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(wl,gu(s)),n.buffers.color.setClear(wl.r,wl.g,wl.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:g,dispose:y}}function My(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(v,w,P,R,T){let I=!1,N=u(R,P,w);r!==N&&(r=N,l(r.object)),I=d(v,R,P,T),I&&m(v,R,P,T),T!==null&&e.update(T,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,_(v,w,P,R),T!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,w,P){let R=P.wireframe===!0,T=n[v.id];T===void 0&&(T={},n[v.id]=T);let I=T[w.id];I===void 0&&(I={},T[w.id]=I);let N=I[R];return N===void 0&&(N=f(c()),I[R]=N),N}function f(v){let w=[],P=[],R=[];for(let T=0;T<t;T++)w[T]=0,P[T]=0,R[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:R,object:v,attributes:{},index:null}}function d(v,w,P,R){let T=r.attributes,I=w.attributes,N=0,O=P.getAttributes();for(let L in O)if(O[L].location>=0){let V=T[L],W=I[L];if(W===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function m(v,w,P,R){let T={},I=w.attributes,N=0,O=P.getAttributes();for(let L in O)if(O[L].location>=0){let V=I[L];V===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(V=v.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),T[L]=W,N++}r.attributes=T,r.attributesNum=N,r.index=R}function x(){let v=r.newAttributes;for(let w=0,P=v.length;w<P;w++)v[w]=0}function g(v){p(v,0)}function p(v,w){let P=r.newAttributes,R=r.enabledAttributes,T=r.attributeDivisors;P[v]=1,R[v]===0&&(s.enableVertexAttribArray(v),R[v]=1),T[v]!==w&&(s.vertexAttribDivisor(v,w),T[v]=w)}function y(){let v=r.newAttributes,w=r.enabledAttributes;for(let P=0,R=w.length;P<R;P++)w[P]!==v[P]&&(s.disableVertexAttribArray(P),w[P]=0)}function b(v,w,P,R,T,I,N){N===!0?s.vertexAttribIPointer(v,w,P,T,I):s.vertexAttribPointer(v,w,P,R,T,I)}function _(v,w,P,R){x();let T=R.attributes,I=P.getAttributes(),N=w.defaultAttributeValues;for(let O in I){let L=I[O];if(L.location>=0){let z=T[O];if(z===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(z=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(z=v.instanceColor)),z!==void 0){let V=z.normalized,W=z.itemSize,Y=e.get(z);if(Y===void 0)continue;let q=Y.buffer,ie=Y.type,ye=Y.bytesPerElement,X=ie===s.INT||ie===s.UNSIGNED_INT||z.gpuType===Wc;if(z.isInterleavedBufferAttribute){let Q=z.data,le=Q.stride,de=z.offset;if(Q.isInstancedInterleavedBuffer){for(let he=0;he<L.locationSize;he++)p(L.location+he,Q.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let he=0;he<L.locationSize;he++)g(L.location+he);s.bindBuffer(s.ARRAY_BUFFER,q);for(let he=0;he<L.locationSize;he++)b(L.location+he,W/L.locationSize,ie,V,le*ye,(de+W/L.locationSize*he)*ye,X)}else{if(z.isInstancedBufferAttribute){for(let Q=0;Q<L.locationSize;Q++)p(L.location+Q,z.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Q=0;Q<L.locationSize;Q++)g(L.location+Q);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Q=0;Q<L.locationSize;Q++)b(L.location+Q,W/L.locationSize,ie,V,W*ye,W/L.locationSize*Q*ye,X)}}else if(N!==void 0){let V=N[O];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(L.location,V);break;case 3:s.vertexAttrib3fv(L.location,V);break;case 4:s.vertexAttrib4fv(L.location,V);break;default:s.vertexAttrib1fv(L.location,V)}}}}y()}function S(){C();for(let v in n){let w=n[v];for(let P in w){let R=w[P];for(let T in R)h(R[T].object),delete R[T];delete w[P]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let P in w){let R=w[P];for(let T in R)h(R[T].object),delete R[T];delete w[P]}delete n[v.id]}function A(v){for(let w in n){let P=n[w];if(P[v.id]===void 0)continue;let R=P[v.id];for(let T in R)h(R[T].object),delete R[T];delete P[v.id]}}function C(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ey(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Sy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Pn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!C)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:S,maxSamples:M}}function wy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ai,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,b=y*4,_=p.clippingState||null;c.value=_,_=h(m,f,b,d);for(let S=0;S!==b;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=d;b!==x;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Ty(s){let e=new WeakMap;function t(a,o){return o===Hc?a.mapping=Fs:o===Vc&&(a.mapping=Us),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hc||o===Vc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new bc(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var rs=4,Op=[.125,.215,.35,.446,.526,.582],Hs=20,Ay=256,oo=new Ds,kp=new Re,vu=null,Mu=0,Eu=0,Su=!1,Ry=new F,as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Ry}=r;vu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(vu,Mu,Eu),this._renderer.xr.enabled=Su,e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:Os,format:Pn,colorSpace:nn,depthBuffer:!1},i=Bp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Cy(r)),this._blurMaterial=Iy(r,e,t),this._ggxMaterial=Py(r,e,t)}return i}_compileMaterial(e){let t=new Oe(new gt,e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,n,i,r){let c=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(kp),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oe(new rn,new Qe({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(kp),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let S=this._cubeSize;Br(i,_*S,b>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(x,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fs||e.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Br(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,oo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-rs?n-m+rs:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,Br(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(o,oo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Br(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(o,oo)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&st("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Hs;g>Hs&&We(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let p=[],y=0;for(let A=0;A<Hs;++A){let C=A/x,E=Math.exp(-C*C/2);p.push(E),A===0?y+=E:A<g&&(y+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;let _=this._sizeLods[i],S=3*_*(i>b-rs?i-b+rs:0),M=4*(this._cubeSize-_);Br(t,S,M,3*_,2*_),c.setRenderTarget(t),c.render(u,oo)}};function Cy(s){let e=[],t=[],n=[],i=s,r=s-rs+1+Op.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-rs?c=Op[a-s+rs-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),b=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,C=M>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(E,x*m*M),b.set(f,g*m*M);let v=[M,M,M,M,M,M];_.set(v,p*m*M)}let S=new gt;S.setAttribute("position",new Tt(y,x)),S.setAttribute("uv",new Tt(b,g)),S.setAttribute("faceIndex",new Tt(_,p)),n.push(new Oe(S,null)),i>rs&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bp(s,e,t){let n=new yn(s,e,t);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Py(s,e,t){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ay,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Al(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Iy(s,e,t){let n=new Float32Array(Hs),i=new F(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Al(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zp(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Hp(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function Dy(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Hc||c===Vc,h=c===Fs||c===Us;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new as(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new as(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ly(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vr("WebGLRenderer: "+n+" extension not supported."),i}}}function Fy(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let b=0,_=y.length;b<_;b+=3){let S=y[b+0],M=y[b+1],A=y[b+2];f.push(S,M,M,A,A,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let S=b+0,M=b+1,A=b+2;f.push(S,M,M,A,A,S)}}else return;let g=new(pu(f)?Ma:va)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Uy(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ny(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Oy(s,e,t){let n=new WeakMap,i=new pt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*S*4*u),A=new _a(M,_,S,u);A.type=Bn,A.needsUpdate=!0;let C=b*4;for(let v=0;v<u;v++){let w=g[v],P=p[v],R=y[v],T=_*S*4*v;for(let I=0;I<w.count;I++){let N=I*C;d===!0&&(i.fromBufferAttribute(w,I),M[T+N+0]=i.x,M[T+N+1]=i.y,M[T+N+2]=i.z,M[T+N+3]=0),m===!0&&(i.fromBufferAttribute(P,I),M[T+N+4]=i.x,M[T+N+5]=i.y,M[T+N+6]=i.z,M[T+N+7]=0),x===!0&&(i.fromBufferAttribute(R,I),M[T+N+8]=i.x,M[T+N+9]=i.y,M[T+N+10]=i.z,M[T+N+11]=R.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new ue(_,S)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ky(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var a0=new $t,Vp=new Da(1,1),o0=new _a,c0=new gc,l0=new Sa,Gp=[],Wp=[],qp=new Float32Array(16),Xp=new Float32Array(9),jp=new Float32Array(4);function Vr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Gp[i];if(r===void 0&&(r=new Float32Array(i),Gp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Rl(s,e){let t=Wp[e];t===void 0&&(t=new Int32Array(e),Wp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function By(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function Gy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;jp.set(n),s.uniformMatrix2fv(this.addr,!1,jp),Yt(t,n)}}function Wy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;Xp.set(n),s.uniformMatrix3fv(this.addr,!1,Xp),Yt(t,n)}}function qy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;qp.set(n),s.uniformMatrix4fv(this.addr,!1,qp),Yt(t,n)}}function Xy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function Ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function Yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function Jy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function e_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Vp.compareFunction=fu,r=Vp):r=a0,t.setTexture2D(e||r,i)}function t_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||c0,i)}function n_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||l0,i)}function i_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||o0,i)}function s_(s){switch(s){case 5126:return By;case 35664:return zy;case 35665:return Hy;case 35666:return Vy;case 35674:return Gy;case 35675:return Wy;case 35676:return qy;case 5124:case 35670:return Xy;case 35667:case 35671:return jy;case 35668:case 35672:return Ky;case 35669:case 35673:return Yy;case 5125:return Jy;case 36294:return Zy;case 36295:return $y;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(s,e){s.uniform1fv(this.addr,e)}function a_(s,e){let t=Vr(e,this.size,2);s.uniform2fv(this.addr,t)}function o_(s,e){let t=Vr(e,this.size,3);s.uniform3fv(this.addr,t)}function c_(s,e){let t=Vr(e,this.size,4);s.uniform4fv(this.addr,t)}function l_(s,e){let t=Vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function h_(s,e){let t=Vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function u_(s,e){let t=Vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function f_(s,e){s.uniform1iv(this.addr,e)}function d_(s,e){s.uniform2iv(this.addr,e)}function p_(s,e){s.uniform3iv(this.addr,e)}function m_(s,e){s.uniform4iv(this.addr,e)}function g_(s,e){s.uniform1uiv(this.addr,e)}function x_(s,e){s.uniform2uiv(this.addr,e)}function b_(s,e){s.uniform3uiv(this.addr,e)}function y_(s,e){s.uniform4uiv(this.addr,e)}function __(s,e,t){let n=this.cache,i=e.length,r=Rl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||a0,r[a])}function v_(s,e,t){let n=this.cache,i=e.length,r=Rl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||c0,r[a])}function M_(s,e,t){let n=this.cache,i=e.length,r=Rl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||l0,r[a])}function E_(s,e,t){let n=this.cache,i=e.length,r=Rl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||o0,r[a])}function S_(s){switch(s){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return b_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return E_}}var Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S_(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function Kp(s,e){s.seq.push(e),s.map[e.id]=e}function w_(s,e,t){let n=s.name,i=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),a=wu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Kp(t,l===void 0?new Tu(o,s,e):new Au(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Ru(o),Kp(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);w_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Yp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var T_=37297,A_=0;function R_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jp=new nt;function C_(s){ht._getMatrix(Jp,ht.workingColorSpace,s);let e=`mat3( ${Jp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case xa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R_(s.getShaderSource(e),o)}else return r}function P_(s,e){let t=C_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I_(s,e){let t;switch(e){case cp:t="Linear";break;case lp:t="Reinhard";break;case hp:t="Cineon";break;case up:t="ACESFilmic";break;case Dr:t="AgX";break;case dp:t="Neutral";break;case fp:t="Custom";break;default:We("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new F;function D_(){ht.getLuminanceCoefficients(Tl);let s=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function F_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function co(s){return s!==""}function $p(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(s){return s.replace(N_,k_)}var O_=new Map;function k_(s,e){let t=it[e];if(t===void 0){let n=O_.get(e);if(n!==void 0)t=it[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cu(t)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(s){return s.replace(B_,z_)}function z_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function t0(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function H_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function V_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case Us:e="ENVMAP_TYPE_CUBE";break;case to:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function W_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nu:e="ENVMAP_BLENDING_MULTIPLY";break;case ap:e="ENVMAP_BLENDING_MIX";break;case op:e="ENVMAP_BLENDING_ADD";break}return e}function q_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function X_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=H_(t),l=V_(t),h=G_(t),u=W_(t),f=q_(t),d=L_(t),m=F_(r),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),p.length>0&&(p+=`
`)):(g=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?it.tonemapping_pars_fragment:"",t.toneMapping!==Hi?I_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,P_("linearToOutputTexel",t.outputColorSpace),D_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=Cu(a),a=$p(a,t),a=Qp(a,t),o=Cu(o),o=$p(o,t),o=Qp(o,t),a=e0(a),o=e0(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+g+a,_=y+p+o,S=Yp(i,i.VERTEX_SHADER,b),M=Yp(i,i.FRAGMENT_SHADER,_);i.attachShader(x,S),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(w){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",R=i.getShaderInfoLog(S)||"",T=i.getShaderInfoLog(M)||"",I=P.trim(),N=R.trim(),O=T.trim(),L=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,M);else{let V=Zp(i,S,"vertex"),W=Zp(i,M,"fragment");st("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+V+`
`+W)}else I!==""?We("WebGLProgram: Program Info Log:",I):(N===""||O==="")&&(z=!1);z&&(w.diagnostics={runnable:L,programLog:I,vertexShader:{log:N,prefix:g},fragmentShader:{log:O,prefix:p}})}i.deleteShader(S),i.deleteShader(M),C=new zr(i,x),E=U_(i,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,T_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var j_=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=j_++,this.code=e,this.usedTimes=0}};function K_(s,e,t,n,i,r,a){let o=new Er,c=new Pu,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,v,w,P,R){let T=P.fog,I=R.geometry,N=E.isMeshStandardMaterial?P.environment:null,O=(E.isMeshStandardMaterial?t:e).get(E.envMap||N),L=O&&O.mapping===to?O.image.height:null,z=m[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&We("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=V!==void 0?V.length:0,Y=0;I.morphAttributes.position!==void 0&&(Y=1),I.morphAttributes.normal!==void 0&&(Y=2),I.morphAttributes.color!==void 0&&(Y=3);let q,ie,ye,X;if(z){let ct=xi[z];q=ct.vertexShader,ie=ct.fragmentShader}else q=E.vertexShader,ie=E.fragmentShader,c.update(E),ye=c.getVertexShaderID(E),X=c.getFragmentShaderID(E);let Q=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),de=R.isInstancedMesh===!0,he=R.isBatchedMesh===!0,we=!!E.map,Ue=!!E.matcap,ve=!!O,se=!!E.aoMap,U=!!E.lightMap,j=!!E.bumpMap,te=!!E.normalMap,K=!!E.displacementMap,ee=!!E.emissiveMap,ge=!!E.metalnessMap,fe=!!E.roughnessMap,pe=E.anisotropy>0,k=E.clearcoat>0,D=E.dispersion>0,G=E.iridescence>0,ne=E.sheen>0,oe=E.transmission>0,$=pe&&!!E.anisotropyMap,Me=k&&!!E.clearcoatMap,_e=k&&!!E.clearcoatNormalMap,ke=k&&!!E.clearcoatRoughnessMap,Ne=G&&!!E.iridescenceMap,xe=G&&!!E.iridescenceThicknessMap,Ae=ne&&!!E.sheenColorMap,Be=ne&&!!E.sheenRoughnessMap,He=!!E.specularMap,Ie=!!E.specularColorMap,Ge=!!E.specularIntensityMap,H=oe&&!!E.transmissionMap,Se=oe&&!!E.thicknessMap,Ee=!!E.gradientMap,Te=!!E.alphaMap,me=E.alphaTest>0,ce=!!E.alphaHash,De=!!E.extensions,Ke=Hi;E.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ke=s.toneMapping);let bt={shaderID:z,shaderType:E.type,shaderName:E.name,vertexShader:q,fragmentShader:ie,defines:E.defines,customVertexShaderID:ye,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:he,batchingColor:he&&R._colorsTexture!==null,instancing:de,instancingColor:de&&R.instanceColor!==null,instancingMorph:de&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:nn,alphaToCoverage:!!E.alphaToCoverage,map:we,matcap:Ue,envMap:ve,envMapMode:ve&&O.mapping,envMapCubeUVHeight:L,aoMap:se,lightMap:U,bumpMap:j,normalMap:te,displacementMap:f&&K,emissiveMap:ee,normalMapObjectSpace:te&&E.normalMapType===bp,normalMapTangentSpace:te&&E.normalMapType===uu,metalnessMap:ge,roughnessMap:fe,anisotropy:pe,anisotropyMap:$,clearcoat:k,clearcoatMap:Me,clearcoatNormalMap:_e,clearcoatRoughnessMap:ke,dispersion:D,iridescence:G,iridescenceMap:Ne,iridescenceThicknessMap:xe,sheen:ne,sheenColorMap:Ae,sheenRoughnessMap:Be,specularMap:He,specularColorMap:Ie,specularIntensityMap:Ge,transmission:oe,transmissionMap:H,thicknessMap:Se,gradientMap:Ee,opaque:E.transparent===!1&&E.blending===Di&&E.alphaToCoverage===!1,alphaMap:Te,alphaTest:me,alphaHash:ce,combine:E.combine,mapUv:we&&x(E.map.channel),aoMapUv:se&&x(E.aoMap.channel),lightMapUv:U&&x(E.lightMap.channel),bumpMapUv:j&&x(E.bumpMap.channel),normalMapUv:te&&x(E.normalMap.channel),displacementMapUv:K&&x(E.displacementMap.channel),emissiveMapUv:ee&&x(E.emissiveMap.channel),metalnessMapUv:ge&&x(E.metalnessMap.channel),roughnessMapUv:fe&&x(E.roughnessMap.channel),anisotropyMapUv:$&&x(E.anisotropyMap.channel),clearcoatMapUv:Me&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(E.sheenRoughnessMap.channel),specularMapUv:He&&x(E.specularMap.channel),specularColorMapUv:Ie&&x(E.specularColorMap.channel),specularIntensityMapUv:Ge&&x(E.specularIntensityMap.channel),transmissionMapUv:H&&x(E.transmissionMap.channel),thicknessMapUv:Se&&x(E.thicknessMap.channel),alphaMapUv:Te&&x(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(te||pe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(we||Te),fog:!!T,useFog:E.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Y,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:we&&E.map.isVideoTexture===!0&&ht.getTransfer(E.map.colorSpace)===_t,decodeVideoTextureEmissive:ee&&E.emissiveMap.isVideoTexture===!0&&ht.getTransfer(E.emissiveMap.colorSpace)===_t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===vt,flipSided:E.side===qt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:De&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&E.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let w in E.defines)v.push(w),v.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(y(v,E),b(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function y(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function b(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){let v=m[E.type],w;if(v){let P=xi[v];w=Cp.clone(P.uniforms)}else w=E.uniforms;return w}function S(E,v){let w;for(let P=0,R=h.length;P<R;P++){let T=h[P];if(T.cacheKey===v){w=T,++w.usedTimes;break}}return w===void 0&&(w=new X_(s,v,E,r),h.push(w)),w}function M(E){if(--E.usedTimes===0){let v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function A(E){c.remove(E)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:C}}function Y_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function J_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function n0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function i0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||J_),n.length>1&&n.sort(f||n0),i.length>1&&i.sort(f||n0)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Z_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new i0,s.set(n,[a])):i>=r.length?(a=new i0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function $_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Re};break;case"SpotLight":t={position:new F,direction:new F,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function Q_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ev=0;function tv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function nv(s){let e=new $_,t=Q_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new Xe,a=new Xe;function o(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,b=0,_=0,S=0,M=0,A=0;l.sort(tv);for(let E=0,v=l.length;E<v;E++){let w=l[E],P=w.color,R=w.intensity,T=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=P.r*R,u+=P.g*R,f+=P.b*R;else if(w.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(w.sh.coefficients[N],R);A++}else if(w.isDirectionalLight){let N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,L=t.get(w);L.shadowIntensity=O.intensity,L.shadowBias=O.bias,L.shadowNormalBias=O.normalBias,L.shadowRadius=O.radius,L.shadowMapSize=O.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=N,d++}else if(w.isSpotLight){let N=e.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(P).multiplyScalar(R),N.distance=T,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,n.spot[x]=N;let O=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,O.updateMatrices(w),w.castShadow&&M++),n.spotLightMatrix[x]=O.matrix,w.castShadow){let L=t.get(w);L.shadowIntensity=O.intensity,L.shadowBias=O.bias,L.shadowNormalBias=O.normalBias,L.shadowRadius=O.radius,L.shadowMapSize=O.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=I,_++}x++}else if(w.isRectAreaLight){let N=e.get(w);N.color.copy(P).multiplyScalar(R),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=N,g++}else if(w.isPointLight){let N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){let O=w.shadow,L=t.get(w);L.shadowIntensity=O.intensity,L.shadowBias=O.bias,L.shadowNormalBias=O.normalBias,L.shadowRadius=O.radius,L.shadowMapSize=O.mapSize,L.shadowCameraNear=O.camera.near,L.shadowCameraFar=O.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=w.shadow.matrix,b++}n.point[m]=N,m++}else if(w.isHemisphereLight){let N=e.get(w);N.skyColor.copy(w.color).multiplyScalar(R),N.groundColor.copy(w.groundColor).multiplyScalar(R),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=A,n.version=ev++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function s0(s){let e=new nv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function iv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new s0(s),e.set(i,[o])):r>=a.length?(o=new s0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`;function av(s,e,t){let n=new is,i=new ue,r=new ue,a=new pt,o=new wc({depthPacking:xp}),c=new Tc,l={},h=t.maxTextureSize,u={[Zn]:qt,[qt]:Zn,[vt]:vt},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new gt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let p=this.type;this.render=function(M,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let E=s.getRenderTarget(),v=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),P=s.state;P.setBlending(gi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=p!==mi&&this.type===mi,T=p===mi&&this.type!==mi;for(let I=0,N=M.length;I<N;I++){let O=M[I],L=O.shadow;if(L===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let z=L.getFrameExtents();if(i.multiply(z),r.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,L.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,L.mapSize.y=r.y)),L.map===null||R===!0||T===!0){let W=this.type!==mi?{minFilter:tn,magFilter:tn}:{};L.map!==null&&L.map.dispose(),L.map=new yn(i.x,i.y,W),L.map.texture.name=O.name+".shadowMap",L.camera.updateProjectionMatrix()}s.setRenderTarget(L.map),s.clear();let V=L.getViewportCount();for(let W=0;W<V;W++){let Y=L.getViewport(W);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(a),L.updateMatrices(O,W),n=L.getFrustum(),_(A,C,L.camera,O,this.type)}L.isPointLightShadow!==!0&&this.type===mi&&y(L,C),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,v,w)};function y(M,A){let C=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new yn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(A,null,C,d,x,null)}function b(M,A,C,E){let v=null,w=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)v=w;else if(v=C.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=v.uuid,R=A.uuid,T=l[P];T===void 0&&(T={},l[P]=T);let I=T[R];I===void 0&&(I=v.clone(),T[R]=I,A.addEventListener("dispose",S)),v=I}if(v.visible=A.visible,v.wireframe=A.wireframe,E===mi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=s.properties.get(v);P.light=C}return v}function _(M,A,C,E,v){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===mi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let R=e.update(M),T=M.material;if(Array.isArray(T)){let I=R.groups;for(let N=0,O=I.length;N<O;N++){let L=I[N],z=T[L.materialIndex];if(z&&z.visible){let V=b(M,z,E,v);M.onBeforeShadow(s,M,A,C,R,V,L),s.renderBufferDirect(C,null,R,V,M,L),M.onAfterShadow(s,M,A,C,R,V,L)}}}else if(T.visible){let I=b(M,T,E,v);M.onBeforeShadow(s,M,A,C,R,I,null),s.renderBufferDirect(C,null,R,I,M,null),M.onAfterShadow(s,M,A,C,R,I,null)}}let P=M.children;for(let R=0,T=P.length;R<T;R++)_(P[R],A,C,E,v)}function S(M){M.target.removeEventListener("dispose",S);for(let C in l){let E=l[C],v=M.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var ov={[Fc]:Uc,[Nc]:Bc,[Oc]:zc,[_s]:kc,[Uc]:Fc,[Bc]:Nc,[zc]:Oc,[kc]:_s};function cv(s,e){function t(){let H=!1,Se=new pt,Ee=null,Te=new pt(0,0,0,0);return{setMask:function(me){Ee!==me&&!H&&(s.colorMask(me,me,me,me),Ee=me)},setLocked:function(me){H=me},setClear:function(me,ce,De,Ke,bt){bt===!0&&(me*=Ke,ce*=Ke,De*=Ke),Se.set(me,ce,De,Ke),Te.equals(Se)===!1&&(s.clearColor(me,ce,De,Ke),Te.copy(Se))},reset:function(){H=!1,Ee=null,Te.set(-1,0,0,0)}}}function n(){let H=!1,Se=!1,Ee=null,Te=null,me=null;return{setReversed:function(ce){if(Se!==ce){let De=e.get("EXT_clip_control");ce?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Se=ce;let Ke=me;me=null,this.setClear(Ke)}},getReversed:function(){return Se},setTest:function(ce){ce?Q(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(ce){Ee!==ce&&!H&&(s.depthMask(ce),Ee=ce)},setFunc:function(ce){if(Se&&(ce=ov[ce]),Te!==ce){switch(ce){case Fc:s.depthFunc(s.NEVER);break;case Uc:s.depthFunc(s.ALWAYS);break;case Nc:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case Oc:s.depthFunc(s.EQUAL);break;case kc:s.depthFunc(s.GEQUAL);break;case Bc:s.depthFunc(s.GREATER);break;case zc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=ce}},setLocked:function(ce){H=ce},setClear:function(ce){me!==ce&&(Se&&(ce=1-ce),s.clearDepth(ce),me=ce)},reset:function(){H=!1,Ee=null,Te=null,me=null,Se=!1}}}function i(){let H=!1,Se=null,Ee=null,Te=null,me=null,ce=null,De=null,Ke=null,bt=null;return{setTest:function(ct){H||(ct?Q(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(ct){Se!==ct&&!H&&(s.stencilMask(ct),Se=ct)},setFunc:function(ct,en,tt){(Ee!==ct||Te!==en||me!==tt)&&(s.stencilFunc(ct,en,tt),Ee=ct,Te=en,me=tt)},setOp:function(ct,en,tt){(ce!==ct||De!==en||Ke!==tt)&&(s.stencilOp(ct,en,tt),ce=ct,De=en,Ke=tt)},setLocked:function(ct){H=ct},setClear:function(ct){bt!==ct&&(s.clearStencil(ct),bt=ct)},reset:function(){H=!1,Se=null,Ee=null,Te=null,me=null,ce=null,De=null,Ke=null,bt=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,S=null,M=null,A=new Re(0,0,0),C=0,E=!1,v=null,w=null,P=null,R=null,T=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=O>=1):L.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=O>=2);let z=null,V={},W=s.getParameter(s.SCISSOR_BOX),Y=s.getParameter(s.VIEWPORT),q=new pt().fromArray(W),ie=new pt().fromArray(Y);function ye(H,Se,Ee,Te){let me=new Uint8Array(4),ce=s.createTexture();s.bindTexture(H,ce),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<Ee;De++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(Se+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return ce}let X={};X[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(s.DEPTH_TEST),a.setFunc(_s),j(!1),te($h),Q(s.CULL_FACE),se(gi);function Q(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function le(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function de(H,Se){return u[H]!==Se?(s.bindFramebuffer(H,Se),u[H]=Se,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Se),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function he(H,Se){let Ee=d,Te=!1;if(H){Ee=f.get(Se),Ee===void 0&&(Ee=[],f.set(Se,Ee));let me=H.textures;if(Ee.length!==me.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,De=me.length;ce<De;ce++)Ee[ce]=s.COLOR_ATTACHMENT0+ce;Ee.length=me.length,Te=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Te=!0);Te&&s.drawBuffers(Ee)}function we(H){return m!==H?(s.useProgram(H),m=H,!0):!1}let Ue={[es]:s.FUNC_ADD,[Gd]:s.FUNC_SUBTRACT,[Wd]:s.FUNC_REVERSE_SUBTRACT};Ue[qd]=s.MIN,Ue[Xd]=s.MAX;let ve={[jd]:s.ZERO,[Kd]:s.ONE,[Yd]:s.SRC_COLOR,[uc]:s.SRC_ALPHA,[tp]:s.SRC_ALPHA_SATURATE,[Qd]:s.DST_COLOR,[Zd]:s.DST_ALPHA,[Jd]:s.ONE_MINUS_SRC_COLOR,[fc]:s.ONE_MINUS_SRC_ALPHA,[ep]:s.ONE_MINUS_DST_COLOR,[$d]:s.ONE_MINUS_DST_ALPHA,[np]:s.CONSTANT_COLOR,[ip]:s.ONE_MINUS_CONSTANT_COLOR,[sp]:s.CONSTANT_ALPHA,[rp]:s.ONE_MINUS_CONSTANT_ALPHA};function se(H,Se,Ee,Te,me,ce,De,Ke,bt,ct){if(H===gi){x===!0&&(le(s.BLEND),x=!1);return}if(x===!1&&(Q(s.BLEND),x=!0),H!==Vd){if(H!==g||ct!==E){if((p!==es||_!==es)&&(s.blendEquation(s.FUNC_ADD),p=es,_=es),ct)switch(H){case Di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qn:s.blendFunc(s.ONE,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:st("WebGLState: Invalid blending: ",H);break}else switch(H){case Di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case eu:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",H);break}y=null,b=null,S=null,M=null,A.set(0,0,0),C=0,g=H,E=ct}return}me=me||Se,ce=ce||Ee,De=De||Te,(Se!==p||me!==_)&&(s.blendEquationSeparate(Ue[Se],Ue[me]),p=Se,_=me),(Ee!==y||Te!==b||ce!==S||De!==M)&&(s.blendFuncSeparate(ve[Ee],ve[Te],ve[ce],ve[De]),y=Ee,b=Te,S=ce,M=De),(Ke.equals(A)===!1||bt!==C)&&(s.blendColor(Ke.r,Ke.g,Ke.b,bt),A.copy(Ke),C=bt),g=H,E=!1}function U(H,Se){H.side===vt?le(s.CULL_FACE):Q(s.CULL_FACE);let Ee=H.side===qt;Se&&(Ee=!Ee),j(Ee),H.blending===Di&&H.transparent===!1?se(gi):se(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Te=H.stencilWrite;o.setTest(Te),Te&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ee(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function te(H){H!==Bd?(Q(s.CULL_FACE),H!==w&&(H===$h?s.cullFace(s.BACK):H===zd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),w=H}function K(H){H!==P&&(N&&s.lineWidth(H),P=H)}function ee(H,Se,Ee){H?(Q(s.POLYGON_OFFSET_FILL),(R!==Se||T!==Ee)&&(s.polygonOffset(Se,Ee),R=Se,T=Ee)):le(s.POLYGON_OFFSET_FILL)}function ge(H){H?Q(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function fe(H){H===void 0&&(H=s.TEXTURE0+I-1),z!==H&&(s.activeTexture(H),z=H)}function pe(H,Se,Ee){Ee===void 0&&(z===null?Ee=s.TEXTURE0+I-1:Ee=z);let Te=V[Ee];Te===void 0&&(Te={type:void 0,texture:void 0},V[Ee]=Te),(Te.type!==H||Te.texture!==Se)&&(z!==Ee&&(s.activeTexture(Ee),z=Ee),s.bindTexture(H,Se||X[H]),Te.type=H,Te.texture=Se)}function k(){let H=V[z];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function D(){try{s.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ne(){try{s.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function oe(){try{s.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function _e(){try{s.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function ke(){try{s.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Ne(){try{s.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function xe(){try{s.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Ae(H){q.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),q.copy(H))}function Be(H){ie.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),ie.copy(H))}function He(H,Se){let Ee=l.get(Se);Ee===void 0&&(Ee=new WeakMap,l.set(Se,Ee));let Te=Ee.get(H);Te===void 0&&(Te=s.getUniformBlockIndex(Se,H.name),Ee.set(H,Te))}function Ie(H,Se){let Te=l.get(Se).get(H);c.get(Se)!==Te&&(s.uniformBlockBinding(Se,Te,H.__bindingPointIndex),c.set(Se,Te))}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},z=null,V={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,S=null,M=null,A=new Re(0,0,0),C=0,E=!1,v=null,w=null,P=null,R=null,T=null,q.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:le,bindFramebuffer:de,drawBuffers:he,useProgram:we,setBlending:se,setMaterial:U,setFlipSided:j,setCullFace:te,setLineWidth:K,setPolygonOffset:ee,setScissorTest:ge,activeTexture:fe,bindTexture:pe,unbindTexture:k,compressedTexImage2D:D,compressedTexImage3D:G,texImage2D:Ne,texImage3D:xe,updateUBOMapping:He,uniformBlockBinding:Ie,texStorage2D:_e,texStorage3D:ke,texSubImage2D:ne,texSubImage3D:oe,compressedTexSubImage2D:$,compressedTexSubImage3D:Me,scissor:Ae,viewport:Be,reset:Ge}}function lv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,D){return d?new OffscreenCanvas(k,D):yr("canvas")}function x(k,D,G){let ne=1,oe=pe(k);if((oe.width>G||oe.height>G)&&(ne=G/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let $=Math.floor(ne*oe.width),Me=Math.floor(ne*oe.height);u===void 0&&(u=m($,Me));let _e=D?m($,Me):u;return _e.width=$,_e.height=Me,_e.getContext("2d").drawImage(k,0,0,$,Me),We("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+$+"x"+Me+")."),_e}else return"data"in k&&We("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){s.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(k,D,G,ne,oe=!1){if(k!==null){if(s[k]!==void 0)return s[k];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let $=D;if(D===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8)),D===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),D===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8)),D===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),D===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),D===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),D===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),D===s.RGBA){let Me=oe?xa:ht.getTransfer(ne);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=Me===_t?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(k,D){let G;return k?D===null||D===ss||D===Ur?G=s.DEPTH24_STENCIL8:D===Bn?G=s.DEPTH32F_STENCIL8:D===Fr&&(G=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ss||D===Ur?G=s.DEPTH_COMPONENT24:D===Bn?G=s.DEPTH_COMPONENT32F:D===Fr&&(G=s.DEPTH_COMPONENT16),G}function S(k,D){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==tn&&k.minFilter!==Ct?Math.log2(Math.max(D.width,D.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?D.mipmaps.length:1}function M(k){let D=k.target;D.removeEventListener("dispose",M),C(D),D.isVideoTexture&&h.delete(D)}function A(k){let D=k.target;D.removeEventListener("dispose",A),v(D)}function C(k){let D=n.get(k);if(D.__webglInit===void 0)return;let G=k.source,ne=f.get(G);if(ne){let oe=ne[D.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&E(k),Object.keys(ne).length===0&&f.delete(G)}n.remove(k)}function E(k){let D=n.get(k);s.deleteTexture(D.__webglTexture);let G=k.source,ne=f.get(G);delete ne[D.__cacheKey],a.memory.textures--}function v(k){let D=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(D.__webglFramebuffer[ne]))for(let oe=0;oe<D.__webglFramebuffer[ne].length;oe++)s.deleteFramebuffer(D.__webglFramebuffer[ne][oe]);else s.deleteFramebuffer(D.__webglFramebuffer[ne]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[ne])}else{if(Array.isArray(D.__webglFramebuffer))for(let ne=0;ne<D.__webglFramebuffer.length;ne++)s.deleteFramebuffer(D.__webglFramebuffer[ne]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ne=0;ne<D.__webglColorRenderbuffer.length;ne++)D.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[ne]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let G=k.textures;for(let ne=0,oe=G.length;ne<oe;ne++){let $=n.get(G[ne]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(G[ne])}n.remove(k)}let w=0;function P(){w=0}function R(){let k=w;return k>=i.maxTextures&&We("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures),w+=1,k}function T(k){let D=[];return D.push(k.wrapS),D.push(k.wrapT),D.push(k.wrapR||0),D.push(k.magFilter),D.push(k.minFilter),D.push(k.anisotropy),D.push(k.internalFormat),D.push(k.format),D.push(k.type),D.push(k.generateMipmaps),D.push(k.premultiplyAlpha),D.push(k.flipY),D.push(k.unpackAlignment),D.push(k.colorSpace),D.join()}function I(k,D){let G=n.get(k);if(k.isVideoTexture&&ge(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&G.__version!==k.version){let ne=k.image;if(ne===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,k,D);return}}else k.isExternalTexture&&(G.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+D)}function N(k,D){let G=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&G.__version!==k.version){X(G,k,D);return}else k.isExternalTexture&&(G.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+D)}function O(k,D){let G=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&G.__version!==k.version){X(G,k,D);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+D)}function L(k,D){let G=n.get(k);if(k.version>0&&G.__version!==k.version){Q(G,k,D);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+D)}let z={[Nn]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[xr]:s.MIRRORED_REPEAT},V={[tn]:s.NEAREST,[Gc]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[Lr]:s.LINEAR_MIPMAP_NEAREST,[an]:s.LINEAR_MIPMAP_LINEAR},W={[yp]:s.NEVER,[wp]:s.ALWAYS,[_p]:s.LESS,[fu]:s.LEQUAL,[vp]:s.EQUAL,[Sp]:s.GEQUAL,[Mp]:s.GREATER,[Ep]:s.NOTEQUAL};function Y(k,D){if(D.type===Bn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===Ct||D.magFilter===Lr||D.magFilter===Ns||D.magFilter===an||D.minFilter===Ct||D.minFilter===Lr||D.minFilter===Ns||D.minFilter===an)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,z[D.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,z[D.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,z[D.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,V[D.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,W[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===tn||D.minFilter!==Ns&&D.minFilter!==an||D.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(k,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function q(k,D){let G=!1;k.__webglInit===void 0&&(k.__webglInit=!0,D.addEventListener("dispose",M));let ne=D.source,oe=f.get(ne);oe===void 0&&(oe={},f.set(ne,oe));let $=T(D);if($!==k.__cacheKey){oe[$]===void 0&&(oe[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),oe[$].usedTimes++;let Me=oe[k.__cacheKey];Me!==void 0&&(oe[k.__cacheKey].usedTimes--,Me.usedTimes===0&&E(D)),k.__cacheKey=$,k.__webglTexture=oe[$].texture}return G}function ie(k,D,G){return Math.floor(Math.floor(k/G)/D)}function ye(k,D,G,ne){let $=k.updateRanges;if($.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,D.width,D.height,G,ne,D.data);else{$.sort((xe,Ae)=>xe.start-Ae.start);let Me=0;for(let xe=1;xe<$.length;xe++){let Ae=$[Me],Be=$[xe],He=Ae.start+Ae.count,Ie=ie(Be.start,D.width,4),Ge=ie(Ae.start,D.width,4);Be.start<=He+1&&Ie===Ge&&ie(Be.start+Be.count-1,D.width,4)===Ie?Ae.count=Math.max(Ae.count,Be.start+Be.count-Ae.start):(++Me,$[Me]=Be)}$.length=Me+1;let _e=s.getParameter(s.UNPACK_ROW_LENGTH),ke=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,D.width);for(let xe=0,Ae=$.length;xe<Ae;xe++){let Be=$[xe],He=Math.floor(Be.start/4),Ie=Math.ceil(Be.count/4),Ge=He%D.width,H=Math.floor(He/D.width),Se=Ie,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,Ge,H,Se,Ee,G,ne,D.data)}k.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,_e),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function X(k,D,G){let ne=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ne=s.TEXTURE_3D);let oe=q(k,D),$=D.source;t.bindTexture(ne,k.__webglTexture,s.TEXTURE0+G);let Me=n.get($);if($.version!==Me.__version||oe===!0){t.activeTexture(s.TEXTURE0+G);let _e=ht.getPrimaries(ht.workingColorSpace),ke=D.colorSpace===Vi?null:ht.getPrimaries(D.colorSpace),Ne=D.colorSpace===Vi||_e===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let xe=x(D.image,!1,i.maxTextureSize);xe=fe(D,xe);let Ae=r.convert(D.format,D.colorSpace),Be=r.convert(D.type),He=b(D.internalFormat,Ae,Be,D.colorSpace,D.isVideoTexture);Y(ne,D);let Ie,Ge=D.mipmaps,H=D.isVideoTexture!==!0,Se=Me.__version===void 0||oe===!0,Ee=$.dataReady,Te=S(D,xe);if(D.isDepthTexture)He=_(D.format===Nr,D.type),Se&&(H?t.texStorage2D(s.TEXTURE_2D,1,He,xe.width,xe.height):t.texImage2D(s.TEXTURE_2D,0,He,xe.width,xe.height,0,Ae,Be,null));else if(D.isDataTexture)if(Ge.length>0){H&&Se&&t.texStorage2D(s.TEXTURE_2D,Te,He,Ge[0].width,Ge[0].height);for(let me=0,ce=Ge.length;me<ce;me++)Ie=Ge[me],H?Ee&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ie.width,Ie.height,Ae,Be,Ie.data):t.texImage2D(s.TEXTURE_2D,me,He,Ie.width,Ie.height,0,Ae,Be,Ie.data);D.generateMipmaps=!1}else H?(Se&&t.texStorage2D(s.TEXTURE_2D,Te,He,xe.width,xe.height),Ee&&ye(D,xe,Ae,Be)):t.texImage2D(s.TEXTURE_2D,0,He,xe.width,xe.height,0,Ae,Be,xe.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){H&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,He,Ge[0].width,Ge[0].height,xe.depth);for(let me=0,ce=Ge.length;me<ce;me++)if(Ie=Ge[me],D.format!==Pn)if(Ae!==null)if(H){if(Ee)if(D.layerUpdates.size>0){let De=_u(Ie.width,Ie.height,D.format,D.type);for(let Ke of D.layerUpdates){let bt=Ie.data.subarray(Ke*De/Ie.data.BYTES_PER_ELEMENT,(Ke+1)*De/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Ke,Ie.width,Ie.height,1,Ae,bt)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Ie.width,Ie.height,xe.depth,Ae,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,He,Ie.width,Ie.height,xe.depth,0,Ie.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Ie.width,Ie.height,xe.depth,Ae,Be,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,He,Ie.width,Ie.height,xe.depth,0,Ae,Be,Ie.data)}else{H&&Se&&t.texStorage2D(s.TEXTURE_2D,Te,He,Ge[0].width,Ge[0].height);for(let me=0,ce=Ge.length;me<ce;me++)Ie=Ge[me],D.format!==Pn?Ae!==null?H?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,Ie.width,Ie.height,Ae,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,me,He,Ie.width,Ie.height,0,Ie.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Ee&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ie.width,Ie.height,Ae,Be,Ie.data):t.texImage2D(s.TEXTURE_2D,me,He,Ie.width,Ie.height,0,Ae,Be,Ie.data)}else if(D.isDataArrayTexture)if(H){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,He,xe.width,xe.height,xe.depth),Ee)if(D.layerUpdates.size>0){let me=_u(xe.width,xe.height,D.format,D.type);for(let ce of D.layerUpdates){let De=xe.data.subarray(ce*me/xe.data.BYTES_PER_ELEMENT,(ce+1)*me/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,xe.width,xe.height,1,Ae,Be,De)}D.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ae,Be,xe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,xe.width,xe.height,xe.depth,0,Ae,Be,xe.data);else if(D.isData3DTexture)H?(Se&&t.texStorage3D(s.TEXTURE_3D,Te,He,xe.width,xe.height,xe.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ae,Be,xe.data)):t.texImage3D(s.TEXTURE_3D,0,He,xe.width,xe.height,xe.depth,0,Ae,Be,xe.data);else if(D.isFramebufferTexture){if(Se)if(H)t.texStorage2D(s.TEXTURE_2D,Te,He,xe.width,xe.height);else{let me=xe.width,ce=xe.height;for(let De=0;De<Te;De++)t.texImage2D(s.TEXTURE_2D,De,He,me,ce,0,Ae,Be,null),me>>=1,ce>>=1}}else if(Ge.length>0){if(H&&Se){let me=pe(Ge[0]);t.texStorage2D(s.TEXTURE_2D,Te,He,me.width,me.height)}for(let me=0,ce=Ge.length;me<ce;me++)Ie=Ge[me],H?Ee&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae,Be,Ie):t.texImage2D(s.TEXTURE_2D,me,He,Ae,Be,Ie);D.generateMipmaps=!1}else if(H){if(Se){let me=pe(xe);t.texStorage2D(s.TEXTURE_2D,Te,He,me.width,me.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,Be,xe)}else t.texImage2D(s.TEXTURE_2D,0,He,Ae,Be,xe);g(D)&&p(ne),Me.__version=$.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function Q(k,D,G){if(D.image.length!==6)return;let ne=q(k,D),oe=D.source;t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+G);let $=n.get(oe);if(oe.version!==$.__version||ne===!0){t.activeTexture(s.TEXTURE0+G);let Me=ht.getPrimaries(ht.workingColorSpace),_e=D.colorSpace===Vi?null:ht.getPrimaries(D.colorSpace),ke=D.colorSpace===Vi||Me===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ne=D.isCompressedTexture||D.image[0].isCompressedTexture,xe=D.image[0]&&D.image[0].isDataTexture,Ae=[];for(let ce=0;ce<6;ce++)!Ne&&!xe?Ae[ce]=x(D.image[ce],!0,i.maxCubemapSize):Ae[ce]=xe?D.image[ce].image:D.image[ce],Ae[ce]=fe(D,Ae[ce]);let Be=Ae[0],He=r.convert(D.format,D.colorSpace),Ie=r.convert(D.type),Ge=b(D.internalFormat,He,Ie,D.colorSpace),H=D.isVideoTexture!==!0,Se=$.__version===void 0||ne===!0,Ee=oe.dataReady,Te=S(D,Be);Y(s.TEXTURE_CUBE_MAP,D);let me;if(Ne){H&&Se&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Ge,Be.width,Be.height);for(let ce=0;ce<6;ce++){me=Ae[ce].mipmaps;for(let De=0;De<me.length;De++){let Ke=me[De];D.format!==Pn?He!==null?H?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,0,0,Ke.width,Ke.height,He,Ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,Ge,Ke.width,Ke.height,0,Ke.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,0,0,Ke.width,Ke.height,He,Ie,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,Ge,Ke.width,Ke.height,0,He,Ie,Ke.data)}}}else{if(me=D.mipmaps,H&&Se){me.length>0&&Te++;let ce=pe(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Ge,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(xe){H?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ae[ce].width,Ae[ce].height,He,Ie,Ae[ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ge,Ae[ce].width,Ae[ce].height,0,He,Ie,Ae[ce].data);for(let De=0;De<me.length;De++){let bt=me[De].image[ce].image;H?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,0,0,bt.width,bt.height,He,Ie,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,Ge,bt.width,bt.height,0,He,Ie,bt.data)}}else{H?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,He,Ie,Ae[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ge,He,Ie,Ae[ce]);for(let De=0;De<me.length;De++){let Ke=me[De];H?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,0,0,He,Ie,Ke.image[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,Ge,He,Ie,Ke.image[ce])}}}g(D)&&p(s.TEXTURE_CUBE_MAP),$.__version=oe.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function le(k,D,G,ne,oe,$){let Me=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),ke=b(G.internalFormat,Me,_e,G.colorSpace),Ne=n.get(D),xe=n.get(G);if(xe.__renderTarget=D,!Ne.__hasExternalTextures){let Ae=Math.max(1,D.width>>$),Be=Math.max(1,D.height>>$);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,$,ke,Ae,Be,D.depth,0,Me,_e,null):t.texImage2D(oe,$,ke,Ae,Be,0,Me,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,k),ee(D)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,oe,xe.__webglTexture,0,K(D)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,oe,xe.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(k,D,G){if(s.bindRenderbuffer(s.RENDERBUFFER,k),D.depthBuffer){let ne=D.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,$=_(D.stencilBuffer,oe),Me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=K(D);ee(D)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,$,D.width,D.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,$,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,$,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,k)}else{let ne=D.textures;for(let oe=0;oe<ne.length;oe++){let $=ne[oe],Me=r.convert($.format,$.colorSpace),_e=r.convert($.type),ke=b($.internalFormat,Me,_e,$.colorSpace),Ne=K(D);G&&ee(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,ke,D.width,D.height):ee(D)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,ke,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,ke,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(k,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,k),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(D.depthTexture);ne.__renderTarget=D,(!ne.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let oe=ne.__webglTexture,$=K(D);if(D.depthTexture.format===br)ee(D)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(D.depthTexture.format===Nr)ee(D)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function we(k){let D=n.get(k),G=k.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==k.depthTexture){let ne=k.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ne){let oe=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),D.__depthDisposeCallback=oe}D.__boundDepthTexture=ne}if(k.depthTexture&&!D.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ne=k.texture.mipmaps;ne&&ne.length>0?he(D.__webglFramebuffer[0],k):he(D.__webglFramebuffer,k)}else if(G){D.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[ne]),D.__webglDepthbuffer[ne]===void 0)D.__webglDepthbuffer[ne]=s.createRenderbuffer(),de(D.__webglDepthbuffer[ne],k,!1);else{let oe=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=D.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,$)}}else{let ne=k.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),de(D.__webglDepthbuffer,k,!1);else{let oe=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,$)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(k,D,G){let ne=n.get(k);D!==void 0&&le(ne.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&we(k)}function ve(k){let D=k.texture,G=n.get(k),ne=n.get(D);k.addEventListener("dispose",A);let oe=k.textures,$=k.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=D.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let ke=0;ke<D.mipmaps.length;ke++)G.__webglFramebuffer[_e][ke]=s.createFramebuffer()}else G.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<D.mipmaps.length;_e++)G.__webglFramebuffer[_e]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Me)for(let _e=0,ke=oe.length;_e<ke;_e++){let Ne=n.get(oe[_e]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&ee(k)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<oe.length;_e++){let ke=oe[_e];G.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);let Ne=r.convert(ke.format,ke.colorSpace),xe=r.convert(ke.type),Ae=b(ke.internalFormat,Ne,xe,ke.colorSpace,k.isXRRenderTarget===!0),Be=K(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Ae,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),de(G.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),Y(s.TEXTURE_CUBE_MAP,D);for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0)for(let ke=0;ke<D.mipmaps.length;ke++)le(G.__webglFramebuffer[_e][ke],k,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke);else le(G.__webglFramebuffer[_e],k,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(D)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let _e=0,ke=oe.length;_e<ke;_e++){let Ne=oe[_e],xe=n.get(Ne),Ae=s.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Ae=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,xe.__webglTexture),Y(Ae,Ne),le(G.__webglFramebuffer,k,Ne,s.COLOR_ATTACHMENT0+_e,Ae,0),g(Ne)&&p(Ae)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(_e=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,ne.__webglTexture),Y(_e,D),D.mipmaps&&D.mipmaps.length>0)for(let ke=0;ke<D.mipmaps.length;ke++)le(G.__webglFramebuffer[ke],k,D,s.COLOR_ATTACHMENT0,_e,ke);else le(G.__webglFramebuffer,k,D,s.COLOR_ATTACHMENT0,_e,0);g(D)&&p(_e),t.unbindTexture()}k.depthBuffer&&we(k)}function se(k){let D=k.textures;for(let G=0,ne=D.length;G<ne;G++){let oe=D[G];if(g(oe)){let $=y(k),Me=n.get(oe).__webglTexture;t.bindTexture($,Me),p($),t.unbindTexture()}}}let U=[],j=[];function te(k){if(k.samples>0){if(ee(k)===!1){let D=k.textures,G=k.width,ne=k.height,oe=s.COLOR_BUFFER_BIT,$=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(k),_e=D.length>1;if(_e)for(let Ne=0;Ne<D.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let ke=k.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ne=0;Ne<D.length;Ne++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[Ne]);let xe=n.get(D[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xe,0)}s.blitFramebuffer(0,0,G,ne,0,0,G,ne,oe,s.NEAREST),c===!0&&(U.length=0,j.length=0,U.push(s.COLOR_ATTACHMENT0+Ne),k.depthBuffer&&k.resolveDepthBuffer===!1&&(U.push($),j.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let Ne=0;Ne<D.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Me.__webglColorRenderbuffer[Ne]);let xe=n.get(D[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let D=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function K(k){return Math.min(i.maxSamples,k.samples)}function ee(k){let D=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ge(k){let D=a.render.frame;h.get(k)!==D&&(h.set(k,D),k.update())}function fe(k,D){let G=k.colorSpace,ne=k.format,oe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||G!==nn&&G!==Vi&&(ht.getTransfer(G)===_t?(ne!==Pn||oe!==ei)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",G)),D}function pe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=P,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=L,this.rebindTextures=Ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ee}function hv(s,e){function t(n,i=Vi){let r,a=ht.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===qc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===au)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return s.BYTE;if(n===ru)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===Wc)return s.INT;if(n===ss)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===Os)return s.HALF_FLOAT;if(n===cu)return s.ALPHA;if(n===lu)return s.RGB;if(n===Pn)return s.RGBA;if(n===br)return s.DEPTH_COMPONENT;if(n===Nr)return s.DEPTH_STENCIL;if(n===jc)return s.RED;if(n===Kc)return s.RED_INTEGER;if(n===Or)return s.RG;if(n===Yc)return s.RG_INTEGER;if(n===Jc)return s.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===$c||n===Qc||n===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===nl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===yl||n===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===El||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:uv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Li{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Du,p={},y=t.getContextAttributes(),b=null,_=null,S=[],M=[],A=new ue,C=null,E=new Ht;E.viewport=new pt;let v=new Ht;v.viewport=new pt;let w=[E,v],P=new Lc,R=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=S[X];return Q===void 0&&(Q=new Sr,S[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=S[X];return Q===void 0&&(Q=new Sr,S[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=S[X];return Q===void 0&&(Q=new Sr,S[X]=Q),Q.getHandSpace()};function I(X){let Q=M.indexOf(X.inputSource);if(Q===-1)return;let le=S[Q];le!==void 0&&(le.update(X.inputSource,X.frame,l||a),le.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",O);for(let X=0;X<S.length;X++){let Q=M[X];Q!==null&&(M[X]=null,S[X].disconnect(Q))}R=null,T=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(b),d=null,f=null,u=null,i=null,_=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",N),i.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,de=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?Nr:br,de=y.stencil?Ur:ss);let we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(we),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new yn(f.textureWidth,f.textureHeight,{format:Pn,type:ei,depthTexture:new Da(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new yn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ye.setContext(i),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(X){for(let Q=0;Q<X.removed.length;Q++){let le=X.removed[Q],de=M.indexOf(le);de>=0&&(M[de]=null,S[de].disconnect(le))}for(let Q=0;Q<X.added.length;Q++){let le=X.added[Q],de=M.indexOf(le);if(de===-1){for(let we=0;we<S.length;we++)if(we>=M.length){M.push(le),de=we;break}else if(M[we]===null){M[we]=le,de=we;break}if(de===-1)break}let he=S[de];he&&he.connect(le)}}let L=new F,z=new F;function V(X,Q,le){L.setFromMatrixPosition(Q.matrixWorld),z.setFromMatrixPosition(le.matrixWorld);let de=L.distanceTo(z),he=Q.projectionMatrix.elements,we=le.projectionMatrix.elements,Ue=he[14]/(he[10]-1),ve=he[14]/(he[10]+1),se=(he[9]+1)/he[5],U=(he[9]-1)/he[5],j=(he[8]-1)/he[0],te=(we[8]+1)/we[0],K=Ue*j,ee=Ue*te,ge=de/(-j+te),fe=ge*-j;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(fe),X.translateZ(ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),he[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let pe=Ue+ge,k=ve+ge,D=K-fe,G=ee+(de-fe),ne=se*ve/k*pe,oe=U*ve/k*pe;X.projectionMatrix.makePerspective(D,G,ne,oe,pe,k),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function W(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Q=X.near,le=X.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(le=g.depthFar)),P.near=v.near=E.near=Q,P.far=v.far=E.far=le,(R!==P.near||T!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,T=P.far),P.layers.mask=X.layers.mask|6,E.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let de=X.parent,he=P.cameras;W(P,de);for(let we=0;we<he.length;we++)W(he[we],de);he.length===2?V(P,E,v):P.projectionMatrix.copy(E.projectionMatrix),Y(X,P,de)};function Y(X,Q,le){le===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(le.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Es*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(X){return p[X]};let q=null;function ie(X,Q){if(h=Q.getViewerPose(l||a),m=Q,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let de=!1;le.length!==P.cameras.length&&(P.cameras.length=0,de=!0);for(let ve=0;ve<le.length;ve++){let se=le[ve],U=null;if(d!==null)U=d.getViewport(se);else{let te=u.getViewSubImage(f,se);U=te.viewport,ve===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let j=w[ve];j===void 0&&(j=new Ht,j.layers.enable(ve),j.viewport=new pt,w[ve]=j),j.matrix.fromArray(se.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(se.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(U.x,U.y,U.width,U.height),ve===0&&(P.matrix.copy(j.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),de===!0&&P.cameras.push(j)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ve=u.getDepthInformation(le[0]);ve&&ve.isValid&&ve.texture&&g.init(ve,i.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ve=0;ve<le.length;ve++){let se=le[ve].camera;if(se){let U=p[se];U||(U=new La,p[se]=U);let j=u.getCameraImage(se);U.sourceTexture=j}}}}for(let le=0;le<S.length;le++){let de=M[le],he=S[le];de!==null&&he!==void 0&&he.update(de,Q,l||a)}q&&q(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let ye=new r0;ye.setAnimationLoop(ie),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}},zs=new mn,dv=new Xe;function pv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,gu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,zs.copy(_),zs.x*=-1,zs.y*=-1,zs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(zs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mv(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let _=b.program;n.uniformBlockBinding(y,_)}function l(y,b){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let b=u();y.__bindingPointIndex=b;let _=s.createBuffer(),S=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=i[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,A=_.length;M<A;M++){let C=Array.isArray(_[M])?_[M]:[_[M]];for(let E=0,v=C.length;E<v;E++){let w=C[E];if(d(w,M,E,S)===!0){let P=w.__offset,R=Array.isArray(w.value)?w.value:[w.value],T=0;for(let I=0;I<R.length;I++){let N=R[I],O=x(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,P+T,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,b,_,S){let M=y.value,A=b+"_"+_;if(S[A]===void 0)return typeof M=="number"||typeof M=="boolean"?S[A]=M:S[A]=M.clone(),!0;{let C=S[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return S[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function m(y){let b=y.uniforms,_=0,S=16;for(let A=0,C=b.length;A<C;A++){let E=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,w=E.length;v<w;v++){let P=E[v],R=Array.isArray(P.value)?P.value:[P.value];for(let T=0,I=R.length;T<I;T++){let N=R[T],O=x(N),L=_%S,z=L%O.boundary,V=L+z;_+=z,V!==0&&S-V<O.storage&&(_+=S-V),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=O.storage}}}let M=_%S;return M>0&&(_+=S-M),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var gv=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Gi=null;function xv(){return Gi===null&&(Gi=new _n(gv,32,32,Or,Os),Gi.minFilter=Ct,Gi.magFilter=Ct,Gi.wrapS=Fn,Gi.wrapT=Fn,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Hr=class{constructor(e={}){let{canvas:t=Tp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([Jc,Yc,Kc]),x=new Set([ei,ss,Fr,Ur,qc,Xc]),g=new Uint32Array(4),p=new Int32Array(4),y=null,b=null,_=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=Nt;let C=0,E=0,v=null,w=-1,P=null,R=new pt,T=new pt,I=null,N=new Re(0),O=0,L=t.width,z=t.height,V=1,W=null,Y=null,q=new pt(0,0,L,z),ie=new pt(0,0,L,z),ye=!1,X=new is,Q=!1,le=!1,de=new Xe,he=new F,we=new pt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function se(){return v===null?V:1}let U=n;function j(B,J){return t.getContext(B,J)}try{let B={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",De,!1),U===null){let J="webgl2";if(U=j(J,B),U===null)throw j(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw B("WebGLRenderer: "+B.message),B}let te,K,ee,ge,fe,pe,k,D,G,ne,oe,$,Me,_e,ke,Ne,xe,Ae,Be,He,Ie,Ge,H,Se;function Ee(){te=new Ly(U),te.init(),Ge=new hv(U,te),K=new Sy(U,te,e,Ge),ee=new cv(U,te),K.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),ge=new Ny(U),fe=new Y_,pe=new lv(U,te,ee,fe,K,Ge,ge),k=new Ty(M),D=new Dy(M),G=new zx(U),H=new My(U,G),ne=new Fy(U,G,ge,H),oe=new ky(U,ne,G,ge),Be=new Oy(U,K,pe),Ne=new wy(fe),$=new K_(M,k,D,te,K,H,Ne),Me=new pv(M,fe),_e=new Z_,ke=new iv(te),Ae=new vy(M,k,D,ee,oe,d,c),xe=new av(M,oe,K),Se=new mv(U,ge,K,ee),He=new Ey(U,te,ge),Ie=new Uy(U,te,ge),ge.programs=$.programs,M.capabilities=K,M.extensions=te,M.properties=fe,M.renderLists=_e,M.shadowMap=xe,M.state=ee,M.info=ge}Ee();let Te=new Lu(M,U);this.xr=Te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let B=te.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=te.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(B){B!==void 0&&(V=B,this.setSize(L,z,!1))},this.getSize=function(B){return B.set(L,z)},this.setSize=function(B,J,re=!0){if(Te.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}L=B,z=J,t.width=Math.floor(B*V),t.height=Math.floor(J*V),re===!0&&(t.style.width=B+"px",t.style.height=J+"px"),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(L*V,z*V).floor()},this.setDrawingBufferSize=function(B,J,re){L=B,z=J,V=re,t.width=Math.floor(B*re),t.height=Math.floor(J*re),this.setViewport(0,0,B,J)},this.getCurrentViewport=function(B){return B.copy(R)},this.getViewport=function(B){return B.copy(q)},this.setViewport=function(B,J,re,ae){B.isVector4?q.set(B.x,B.y,B.z,B.w):q.set(B,J,re,ae),ee.viewport(R.copy(q).multiplyScalar(V).round())},this.getScissor=function(B){return B.copy(ie)},this.setScissor=function(B,J,re,ae){B.isVector4?ie.set(B.x,B.y,B.z,B.w):ie.set(B,J,re,ae),ee.scissor(T.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(B){ee.setScissorTest(ye=B)},this.setOpaqueSort=function(B){W=B},this.setTransparentSort=function(B){Y=B},this.getClearColor=function(B){return B.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,re=!0){let ae=0;if(B){let Z=!1;if(v!==null){let Ce=v.texture.format;Z=m.has(Ce)}if(Z){let Ce=v.texture.type,Fe=x.has(Ce),Ve=Ae.getClearColor(),ze=Ae.getClearAlpha(),Je=Ve.r,Ze=Ve.g,je=Ve.b;Fe?(g[0]=Je,g[1]=Ze,g[2]=je,g[3]=ze,U.clearBufferuiv(U.COLOR,0,g)):(p[0]=Je,p[1]=Ze,p[2]=je,p[3]=ze,U.clearBufferiv(U.COLOR,0,p))}else ae|=U.COLOR_BUFFER_BIT}J&&(ae|=U.DEPTH_BUFFER_BIT),re&&(ae|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Ae.dispose(),_e.dispose(),ke.dispose(),fe.dispose(),k.dispose(),D.dispose(),oe.dispose(),H.dispose(),Se.dispose(),$.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Dt),Te.removeEventListener("sessionend",Js),Ei.stop()};function me(B){B.preventDefault(),ya("WebGLRenderer: Context Lost."),A=!0}function ce(){ya("WebGLRenderer: Context Restored."),A=!1;let B=ge.autoReset,J=xe.enabled,re=xe.autoUpdate,ae=xe.needsUpdate,Z=xe.type;Ee(),ge.autoReset=B,xe.enabled=J,xe.autoUpdate=re,xe.needsUpdate=ae,xe.type=Z}function De(B){st("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ke(B){let J=B.target;J.removeEventListener("dispose",Ke),bt(J)}function bt(B){ct(B),fe.remove(B)}function ct(B){let J=fe.get(B).programs;J!==void 0&&(J.forEach(function(re){$.releaseProgram(re)}),B.isShaderMaterial&&$.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,re,ae,Z,Ce){J===null&&(J=Ue);let Fe=Z.isMesh&&Z.matrixWorld.determinant()<0,Ve=og(B,J,re,ae,Z);ee.setMaterial(ae,Fe);let ze=re.index,Je=1;if(ae.wireframe===!0){if(ze=ne.getWireframeAttribute(re),ze===void 0)return;Je=2}let Ze=re.drawRange,je=re.attributes.position,lt=Ze.start*Je,Mt=(Ze.start+Ze.count)*Je;Ce!==null&&(lt=Math.max(lt,Ce.start*Je),Mt=Math.min(Mt,(Ce.start+Ce.count)*Je)),ze!==null?(lt=Math.max(lt,0),Mt=Math.min(Mt,ze.count)):je!=null&&(lt=Math.max(lt,0),Mt=Math.min(Mt,je.count));let Bt=Mt-lt;if(Bt<0||Bt===1/0)return;H.setup(Z,ae,Ve,re,ze);let zt,St=He;if(ze!==null&&(zt=G.get(ze),St=Ie,St.setIndex(zt)),Z.isMesh)ae.wireframe===!0?(ee.setLineWidth(ae.wireframeLinewidth*se()),St.setMode(U.LINES)):St.setMode(U.TRIANGLES);else if(Z.isLine){let Ye=ae.linewidth;Ye===void 0&&(Ye=1),ee.setLineWidth(Ye*se()),Z.isLineSegments?St.setMode(U.LINES):Z.isLineLoop?St.setMode(U.LINE_LOOP):St.setMode(U.LINE_STRIP)}else Z.isPoints?St.setMode(U.POINTS):Z.isSprite&&St.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)vr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))St.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ye=Z._multiDrawStarts,Ft=Z._multiDrawCounts,dt=Z._multiDrawCount,Sn=ze?G.get(ze).bytesPerElement:1,Zs=fe.get(ae).currentProgram.getUniforms();for(let wn=0;wn<dt;wn++)Zs.setValue(U,"_gl_DrawID",wn),St.render(Ye[wn]/Sn,Ft[wn])}else if(Z.isInstancedMesh)St.renderInstances(lt,Bt,Z.count);else if(re.isInstancedBufferGeometry){let Ye=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ft=Math.min(re.instanceCount,Ye);St.renderInstances(lt,Bt,Ft)}else St.render(lt,Bt)};function en(B,J,re){B.transparent===!0&&B.side===vt&&B.forceSinglePass===!1?(B.side=qt,B.needsUpdate=!0,Lo(B,J,re),B.side=Zn,B.needsUpdate=!0,Lo(B,J,re),B.side=vt):Lo(B,J,re)}this.compile=function(B,J,re=null){re===null&&(re=B),b=ke.get(re),b.init(J),S.push(b),re.traverseVisible(function(Z){Z.isLight&&Z.layers.test(J.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),B!==re&&B.traverseVisible(function(Z){Z.isLight&&Z.layers.test(J.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights();let ae=new Set;return B.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ce=Z.material;if(Ce)if(Array.isArray(Ce))for(let Fe=0;Fe<Ce.length;Fe++){let Ve=Ce[Fe];en(Ve,re,Z),ae.add(Ve)}else en(Ce,re,Z),ae.add(Ce)}),b=S.pop(),ae},this.compileAsync=function(B,J,re=null){let ae=this.compile(B,J,re);return new Promise(Z=>{function Ce(){if(ae.forEach(function(Fe){fe.get(Fe).currentProgram.isReady()&&ae.delete(Fe)}),ae.size===0){Z(B);return}setTimeout(Ce,10)}te.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let tt=null;function Lt(B){tt&&tt(B)}function Dt(){Ei.stop()}function Js(){Ei.start()}let Ei=new r0;Ei.setAnimationLoop(Lt),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(B){tt=B,Te.setAnimationLoop(B),B===null?Ei.stop():Ei.start()},Te.addEventListener("sessionstart",Dt),Te.addEventListener("sessionend",Js),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(J),J=Te.getCamera()),B.isScene===!0&&B.onBeforeRender(M,B,J,v),b=ke.get(B,S.length),b.init(J),S.push(b),de.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X.setFromProjectionMatrix(de,Jn,J.reversedDepth),le=this.localClippingEnabled,Q=Ne.init(this.clippingPlanes,le),y=_e.get(B,_.length),y.init(),_.push(y),Te.enabled===!0&&Te.isPresenting===!0){let Ce=M.xr.getDepthSensingMesh();Ce!==null&&sh(Ce,J,-1/0,M.sortObjects)}sh(B,J,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(W,Y),ve=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ve&&Ae.addToRenderList(y,B),this.info.render.frame++,Q===!0&&Ne.beginShadows();let re=b.state.shadowsArray;xe.render(re,B,J),Q===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=y.opaque,Z=y.transmissive;if(b.setupLights(),J.isArrayCamera){let Ce=J.cameras;if(Z.length>0)for(let Fe=0,Ve=Ce.length;Fe<Ve;Fe++){let ze=Ce[Fe];Wf(ae,Z,B,ze)}ve&&Ae.render(B);for(let Fe=0,Ve=Ce.length;Fe<Ve;Fe++){let ze=Ce[Fe];Gf(y,B,ze,ze.viewport)}}else Z.length>0&&Wf(ae,Z,B,J),ve&&Ae.render(B),Gf(y,B,J);v!==null&&E===0&&(pe.updateMultisampleRenderTarget(v),pe.updateRenderTargetMipmap(v)),B.isScene===!0&&B.onAfterRender(M,B,J),H.resetDefaultState(),w=-1,P=null,S.pop(),S.length>0?(b=S[S.length-1],Q===!0&&Ne.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?y=_[_.length-1]:y=null};function sh(B,J,re,ae){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)re=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLight)b.pushLight(B),B.castShadow&&b.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||X.intersectsSprite(B)){ae&&we.setFromMatrixPosition(B.matrixWorld).applyMatrix4(de);let Fe=oe.update(B),Ve=B.material;Ve.visible&&y.push(B,Fe,Ve,re,we.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||X.intersectsObject(B))){let Fe=oe.update(B),Ve=B.material;if(ae&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),we.copy(B.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),we.copy(Fe.boundingSphere.center)),we.applyMatrix4(B.matrixWorld).applyMatrix4(de)),Array.isArray(Ve)){let ze=Fe.groups;for(let Je=0,Ze=ze.length;Je<Ze;Je++){let je=ze[Je],lt=Ve[je.materialIndex];lt&&lt.visible&&y.push(B,Fe,lt,re,we.z,je)}}else Ve.visible&&y.push(B,Fe,Ve,re,we.z,null)}}let Ce=B.children;for(let Fe=0,Ve=Ce.length;Fe<Ve;Fe++)sh(Ce[Fe],J,re,ae)}function Gf(B,J,re,ae){let{opaque:Z,transmissive:Ce,transparent:Fe}=B;b.setupLightsView(re),Q===!0&&Ne.setGlobalState(M.clippingPlanes,re),ae&&ee.viewport(R.copy(ae)),Z.length>0&&Do(Z,J,re),Ce.length>0&&Do(Ce,J,re),Fe.length>0&&Do(Fe,J,re),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Wf(B,J,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[ae.id]===void 0&&(b.state.transmissionRenderTarget[ae.id]=new yn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Os:ei,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Ce=b.state.transmissionRenderTarget[ae.id],Fe=ae.viewport||R;Ce.setSize(Fe.z*M.transmissionResolutionScale,Fe.w*M.transmissionResolutionScale);let Ve=M.getRenderTarget(),ze=M.getActiveCubeFace(),Je=M.getActiveMipmapLevel();M.setRenderTarget(Ce),M.getClearColor(N),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),ve&&Ae.render(re);let Ze=M.toneMapping;M.toneMapping=Hi;let je=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),b.setupLightsView(ae),Q===!0&&Ne.setGlobalState(M.clippingPlanes,ae),Do(B,re,ae),pe.updateMultisampleRenderTarget(Ce),pe.updateRenderTargetMipmap(Ce),te.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Mt=0,Bt=J.length;Mt<Bt;Mt++){let zt=J[Mt],{object:St,geometry:Ye,material:Ft,group:dt}=zt;if(Ft.side===vt&&St.layers.test(ae.layers)){let Sn=Ft.side;Ft.side=qt,Ft.needsUpdate=!0,qf(St,re,ae,Ye,Ft,dt),Ft.side=Sn,Ft.needsUpdate=!0,lt=!0}}lt===!0&&(pe.updateMultisampleRenderTarget(Ce),pe.updateRenderTargetMipmap(Ce))}M.setRenderTarget(Ve,ze,Je),M.setClearColor(N,O),je!==void 0&&(ae.viewport=je),M.toneMapping=Ze}function Do(B,J,re){let ae=J.isScene===!0?J.overrideMaterial:null;for(let Z=0,Ce=B.length;Z<Ce;Z++){let Fe=B[Z],{object:Ve,geometry:ze,group:Je}=Fe,Ze=Fe.material;Ze.allowOverride===!0&&ae!==null&&(Ze=ae),Ve.layers.test(re.layers)&&qf(Ve,J,re,ze,Ze,Je)}}function qf(B,J,re,ae,Z,Ce){B.onBeforeRender(M,J,re,ae,Z,Ce),B.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),Z.onBeforeRender(M,J,re,ae,B,Ce),Z.transparent===!0&&Z.side===vt&&Z.forceSinglePass===!1?(Z.side=qt,Z.needsUpdate=!0,M.renderBufferDirect(re,J,ae,Z,B,Ce),Z.side=Zn,Z.needsUpdate=!0,M.renderBufferDirect(re,J,ae,Z,B,Ce),Z.side=vt):M.renderBufferDirect(re,J,ae,Z,B,Ce),B.onAfterRender(M,J,re,ae,Z,Ce)}function Lo(B,J,re){J.isScene!==!0&&(J=Ue);let ae=fe.get(B),Z=b.state.lights,Ce=b.state.shadowsArray,Fe=Z.state.version,Ve=$.getParameters(B,Z.state,Ce,J,re),ze=$.getProgramCacheKey(Ve),Je=ae.programs;ae.environment=B.isMeshStandardMaterial?J.environment:null,ae.fog=J.fog,ae.envMap=(B.isMeshStandardMaterial?D:k).get(B.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Je===void 0&&(B.addEventListener("dispose",Ke),Je=new Map,ae.programs=Je);let Ze=Je.get(ze);if(Ze!==void 0){if(ae.currentProgram===Ze&&ae.lightsStateVersion===Fe)return jf(B,Ve),Ze}else Ve.uniforms=$.getUniforms(B),B.onBeforeCompile(Ve,M),Ze=$.acquireProgram(Ve,ze),Je.set(ze,Ze),ae.uniforms=Ve.uniforms;let je=ae.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(je.clippingPlanes=Ne.uniform),jf(B,Ve),ae.needsLights=lg(B),ae.lightsStateVersion=Fe,ae.needsLights&&(je.ambientLightColor.value=Z.state.ambient,je.lightProbe.value=Z.state.probe,je.directionalLights.value=Z.state.directional,je.directionalLightShadows.value=Z.state.directionalShadow,je.spotLights.value=Z.state.spot,je.spotLightShadows.value=Z.state.spotShadow,je.rectAreaLights.value=Z.state.rectArea,je.ltc_1.value=Z.state.rectAreaLTC1,je.ltc_2.value=Z.state.rectAreaLTC2,je.pointLights.value=Z.state.point,je.pointLightShadows.value=Z.state.pointShadow,je.hemisphereLights.value=Z.state.hemi,je.directionalShadowMap.value=Z.state.directionalShadowMap,je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,je.spotShadowMap.value=Z.state.spotShadowMap,je.spotLightMatrix.value=Z.state.spotLightMatrix,je.spotLightMap.value=Z.state.spotLightMap,je.pointShadowMap.value=Z.state.pointShadowMap,je.pointShadowMatrix.value=Z.state.pointShadowMatrix),ae.currentProgram=Ze,ae.uniformsList=null,Ze}function Xf(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=zr.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function jf(B,J){let re=fe.get(B);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function og(B,J,re,ae,Z){J.isScene!==!0&&(J=Ue),pe.resetTextureUnits();let Ce=J.fog,Fe=ae.isMeshStandardMaterial?J.environment:null,Ve=v===null?M.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:nn,ze=(ae.isMeshStandardMaterial?D:k).get(ae.envMap||Fe),Je=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ze=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),je=!!re.morphAttributes.position,lt=!!re.morphAttributes.normal,Mt=!!re.morphAttributes.color,Bt=Hi;ae.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Bt=M.toneMapping);let zt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,St=zt!==void 0?zt.length:0,Ye=fe.get(ae),Ft=b.state.lights;if(Q===!0&&(le===!0||B!==P)){let dn=B===P&&ae.id===w;Ne.setState(ae,B,dn)}let dt=!1;ae.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ft.state.version||Ye.outputColorSpace!==Ve||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==ze||ae.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ne.numPlanes||Ye.numIntersection!==Ne.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==Ze||Ye.morphTargets!==je||Ye.morphNormals!==lt||Ye.morphColors!==Mt||Ye.toneMapping!==Bt||Ye.morphTargetsCount!==St)&&(dt=!0):(dt=!0,Ye.__version=ae.version);let Sn=Ye.currentProgram;dt===!0&&(Sn=Lo(ae,J,Z));let Zs=!1,wn=!1,ea=!1,Ut=Sn.getUniforms(),xn=Ye.uniforms;if(ee.useProgram(Sn.program)&&(Zs=!0,wn=!0,ea=!0),ae.id!==w&&(w=ae.id,wn=!0),Zs||P!==B){ee.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Ut.setValue(U,"projectionMatrix",B.projectionMatrix),Ut.setValue(U,"viewMatrix",B.matrixWorldInverse);let bn=Ut.map.cameraPosition;bn!==void 0&&bn.setValue(U,he.setFromMatrixPosition(B.matrixWorld)),K.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",B.isOrthographicCamera===!0),P!==B&&(P=B,wn=!0,ea=!0)}if(Z.isSkinnedMesh){Ut.setOptional(U,Z,"bindMatrix"),Ut.setOptional(U,Z,"bindMatrixInverse");let dn=Z.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ut.setValue(U,"boneTexture",dn.boneTexture,pe))}Z.isBatchedMesh&&(Ut.setOptional(U,Z,"batchingTexture"),Ut.setValue(U,"batchingTexture",Z._matricesTexture,pe),Ut.setOptional(U,Z,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",Z._indirectTexture,pe),Ut.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",Z._colorsTexture,pe));let Dn=re.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Be.update(Z,re,Sn),(wn||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,Ut.setValue(U,"receiveShadow",Z.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(xn.envMap.value=ze,xn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&J.environment!==null&&(xn.envMapIntensity.value=J.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=xv()),wn&&(Ut.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&cg(xn,ea),Ce&&ae.fog===!0&&Me.refreshFogUniforms(xn,Ce),Me.refreshMaterialUniforms(xn,ae,V,z,b.state.transmissionRenderTarget[B.id]),zr.upload(U,Xf(Ye),xn,pe)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(zr.upload(U,Xf(Ye),xn,pe),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ut.setValue(U,"center",Z.center),Ut.setValue(U,"modelViewMatrix",Z.modelViewMatrix),Ut.setValue(U,"normalMatrix",Z.normalMatrix),Ut.setValue(U,"modelMatrix",Z.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let dn=ae.uniformsGroups;for(let bn=0,rh=dn.length;bn<rh;bn++){let ps=dn[bn];Se.update(ps,Sn),Se.bind(ps,Sn)}}return Sn}function cg(B,J){B.ambientLightColor.needsUpdate=J,B.lightProbe.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function lg(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(B,J,re){let ae=fe.get(B);ae.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),fe.get(B.texture).__webglTexture=J,fe.get(B.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let re=fe.get(B);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0};let hg=U.createFramebuffer();this.setRenderTarget=function(B,J=0,re=0){v=B,C=J,E=re;let ae=!0,Z=null,Ce=!1,Fe=!1;if(B){let ze=fe.get(B);if(ze.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(U.FRAMEBUFFER,null),ae=!1;else if(ze.__webglFramebuffer===void 0)pe.setupRenderTarget(B);else if(ze.__hasExternalTextures)pe.rebindTextures(B,fe.get(B.texture).__webglTexture,fe.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let je=B.depthTexture;if(ze.__boundDepthTexture!==je){if(je!==null&&fe.has(je)&&(B.width!==je.image.width||B.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(B)}}let Je=B.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Fe=!0);let Ze=fe.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ze[J])?Z=Ze[J][re]:Z=Ze[J],Ce=!0):B.samples>0&&pe.useMultisampledRTT(B)===!1?Z=fe.get(B).__webglMultisampledFramebuffer:Array.isArray(Ze)?Z=Ze[re]:Z=Ze,R.copy(B.viewport),T.copy(B.scissor),I=B.scissorTest}else R.copy(q).multiplyScalar(V).floor(),T.copy(ie).multiplyScalar(V).floor(),I=ye;if(re!==0&&(Z=hg),ee.bindFramebuffer(U.FRAMEBUFFER,Z)&&ae&&ee.drawBuffers(B,Z),ee.viewport(R),ee.scissor(T),ee.setScissorTest(I),Ce){let ze=fe.get(B.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+J,ze.__webglTexture,re)}else if(Fe){let ze=J;for(let Je=0;Je<B.textures.length;Je++){let Ze=fe.get(B.textures[Je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Je,Ze.__webglTexture,re,ze)}}else if(B!==null&&re!==0){let ze=fe.get(B.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,re)}w=-1},this.readRenderTargetPixels=function(B,J,re,ae,Z,Ce,Fe,Ve=0){if(!(B&&B.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=fe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){ee.bindFramebuffer(U.FRAMEBUFFER,ze);try{let Je=B.textures[Ve],Ze=Je.format,je=Je.type;if(!K.textureFormatReadable(Ze)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(je)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-ae&&re>=0&&re<=B.height-Z&&(B.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(J,re,ae,Z,Ge.convert(Ze),Ge.convert(je),Ce))}finally{let Je=v!==null?fe.get(v).__webglFramebuffer:null;ee.bindFramebuffer(U.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(B,J,re,ae,Z,Ce,Fe,Ve=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=fe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze)if(J>=0&&J<=B.width-ae&&re>=0&&re<=B.height-Z){ee.bindFramebuffer(U.FRAMEBUFFER,ze);let Je=B.textures[Ve],Ze=Je.format,je=Je.type;if(!K.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.bufferData(U.PIXEL_PACK_BUFFER,Ce.byteLength,U.STREAM_READ),B.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(J,re,ae,Z,Ge.convert(Ze),Ge.convert(je),0);let Mt=v!==null?fe.get(v).__webglFramebuffer:null;ee.bindFramebuffer(U.FRAMEBUFFER,Mt);let Bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ap(U,Bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ce),U.deleteBuffer(lt),U.deleteSync(Bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,re=0){let ae=Math.pow(2,-re),Z=Math.floor(B.image.width*ae),Ce=Math.floor(B.image.height*ae),Fe=J!==null?J.x:0,Ve=J!==null?J.y:0;pe.setTexture2D(B,0),U.copyTexSubImage2D(U.TEXTURE_2D,re,0,0,Fe,Ve,Z,Ce),ee.unbindTexture()};let ug=U.createFramebuffer(),fg=U.createFramebuffer();this.copyTextureToTexture=function(B,J,re=null,ae=null,Z=0,Ce=null){Ce===null&&(Z!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=Z,Z=0):Ce=0);let Fe,Ve,ze,Je,Ze,je,lt,Mt,Bt,zt=B.isCompressedTexture?B.mipmaps[Ce]:B.image;if(re!==null)Fe=re.max.x-re.min.x,Ve=re.max.y-re.min.y,ze=re.isBox3?re.max.z-re.min.z:1,Je=re.min.x,Ze=re.min.y,je=re.isBox3?re.min.z:0;else{let Dn=Math.pow(2,-Z);Fe=Math.floor(zt.width*Dn),Ve=Math.floor(zt.height*Dn),B.isDataArrayTexture?ze=zt.depth:B.isData3DTexture?ze=Math.floor(zt.depth*Dn):ze=1,Je=0,Ze=0,je=0}ae!==null?(lt=ae.x,Mt=ae.y,Bt=ae.z):(lt=0,Mt=0,Bt=0);let St=Ge.convert(J.format),Ye=Ge.convert(J.type),Ft;J.isData3DTexture?(pe.setTexture3D(J,0),Ft=U.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(pe.setTexture2DArray(J,0),Ft=U.TEXTURE_2D_ARRAY):(pe.setTexture2D(J,0),Ft=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,J.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,J.unpackAlignment);let dt=U.getParameter(U.UNPACK_ROW_LENGTH),Sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Zs=U.getParameter(U.UNPACK_SKIP_PIXELS),wn=U.getParameter(U.UNPACK_SKIP_ROWS),ea=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,zt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,je);let Ut=B.isDataArrayTexture||B.isData3DTexture,xn=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let Dn=fe.get(B),dn=fe.get(J),bn=fe.get(Dn.__renderTarget),rh=fe.get(dn.__renderTarget);ee.bindFramebuffer(U.READ_FRAMEBUFFER,bn.__webglFramebuffer),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,rh.__webglFramebuffer);for(let ps=0;ps<ze;ps++)Ut&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fe.get(B).__webglTexture,Z,je+ps),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fe.get(J).__webglTexture,Ce,Bt+ps)),U.blitFramebuffer(Je,Ze,Fe,Ve,lt,Mt,Fe,Ve,U.DEPTH_BUFFER_BIT,U.NEAREST);ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||B.isRenderTargetTexture||fe.has(B)){let Dn=fe.get(B),dn=fe.get(J);ee.bindFramebuffer(U.READ_FRAMEBUFFER,ug),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,fg);for(let bn=0;bn<ze;bn++)Ut?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dn.__webglTexture,Z,je+bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dn.__webglTexture,Z),xn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dn.__webglTexture,Ce,Bt+bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dn.__webglTexture,Ce),Z!==0?U.blitFramebuffer(Je,Ze,Fe,Ve,lt,Mt,Fe,Ve,U.COLOR_BUFFER_BIT,U.NEAREST):xn?U.copyTexSubImage3D(Ft,Ce,lt,Mt,Bt+bn,Je,Ze,Fe,Ve):U.copyTexSubImage2D(Ft,Ce,lt,Mt,Je,Ze,Fe,Ve);ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xn?B.isDataTexture||B.isData3DTexture?U.texSubImage3D(Ft,Ce,lt,Mt,Bt,Fe,Ve,ze,St,Ye,zt.data):J.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,Ce,lt,Mt,Bt,Fe,Ve,ze,St,zt.data):U.texSubImage3D(Ft,Ce,lt,Mt,Bt,Fe,Ve,ze,St,Ye,zt):B.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ce,lt,Mt,Fe,Ve,St,Ye,zt.data):B.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ce,lt,Mt,zt.width,zt.height,St,zt.data):U.texSubImage2D(U.TEXTURE_2D,Ce,lt,Mt,Fe,Ve,St,Ye,zt);U.pixelStorei(U.UNPACK_ROW_LENGTH,dt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zs),U.pixelStorei(U.UNPACK_SKIP_ROWS,wn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ea),Ce===0&&J.generateMipmaps&&U.generateMipmap(Ft),ee.unbindTexture()},this.initRenderTarget=function(B){fe.get(B).__webglFramebuffer===void 0&&pe.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?pe.setTextureCube(B,0):B.isData3DTexture?pe.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?pe.setTexture2DArray(B,0):pe.setTexture2D(B,0),ee.unbindTexture()},this.resetState=function(){C=0,E=0,v=null,ee.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function u0(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new gt,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=h0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=h0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function h0(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Tt(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Fu(s,e){if(e===hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===kr||e===ao){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===kr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Gs=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=zi.extractUrlBase(e);a=zi.resolveURL(l,this.path)}else a=zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ir(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===g0){try{a[ot.KHR_BINARY_GLTF]=new nf(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:a[u]=new Bu;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[u]=new sf(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[u]=new rf;break;case ot.KHR_MESH_QUANTIZATION:a[u]=new af;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function bv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ku=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Is(h),l.distance=u;break;case"spot":l=new $a(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Bu=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Qe}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(i)}},zu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(o,o)}return Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Nt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Nt)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},$u=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Qu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ef=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},tf=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Xe,g=new F,p=new Pt,y=new F(1,1,1),b=new ut(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,x.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];b.instanceColor=new $n(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);$e.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},g0="glTF",lo=12,f0={JSON:1313821514,BIN:5130562},nf=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==g0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-lo,r=new DataView(e,lo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===f0.JSON){let l=new Uint8Array(e,lo+a,o);this.content=n.decode(l)}else if(c===f0.BIN){let l=lo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=cf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=cf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Gr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},o,l,nn,f)})})}},rf=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},af=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Cl=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,b=p-f+u;for(let _=0;_!==o;_++){let S=a[x+_+o],M=a[x+_+c]*h,A=a[m+_+o],C=a[m+_]*h;r[_]=y*S+b*M+g*A+p*C}return r}},yv=new Pt,of=class extends Cl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return yv.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},d0={9728:tn,9729:Ct,9984:Gc,9985:Lr,9986:Ns,9987:an},p0={33071:Fn,33648:xr,10497:Nn},Uu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_v={CUBICSPLINE:void 0,LINEAR:Ms,STEP:vs},Nu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),s.DefaultMaterial}function Vs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Mv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Ev(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sv(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=s.indices+":"+Ou(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ou(s.targets[n]);return e}function Ou(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function lf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Tv=new Xe,hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Ja(this.options.manager):this.textureLoader=new Qa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Vs(r,o,i),bi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(zi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Uu[i.type],o=Gr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Tt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Uu[i.type],l=Gr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(y);b||(x=new l(o,p*d,i.count*d/h),b=new Ss(x,d/h),t.cache.add(y,b)),g=new ns(b,c,f%d/h,m)}else o===null?x=new l(i.count*c):x=new l(o,f,i.count*c),g=new Tt(x,c,m);if(i.sparse!==void 0){let p=Uu.SCALAR,y=Gr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new y(a[1],b,i.sparse.count*p),M=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=S.length;A<C;A++){let E=S[A];if(g.setX(E,M[A*c]),c>=2&&g.setY(E,M[A*c+1]),c>=3&&g.setZ(E,M[A*c+2]),c>=4&&g.setW(E,M[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=d0[f.magFilter]||Ct,h.minFilter=d0[f.minFilter]||an,h.wrapS=p0[f.wrapS]||Nn,h.wrapT=p0[f.wrapT]||Nn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new $t(x);g.needsUpdate=!0,f(g)}),t.load(zi.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),bi(u,a),u.userData.mimeType=a.mimeType||wv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Rr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ar,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return at}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let u=i[ot.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],nn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=vt);let h=r.alphaMode||Nu.OPAQUE;if(h===Nu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Nu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qe&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Qe&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qe){let u=r.emissiveFactor;o.emissive=new Re().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&a!==Qe&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Vs(i,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return m0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Sv(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=m0(new gt,l,t),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?vv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=a[d],p,y=l[d];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Aa(x,y):new Oe(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===zn.TRIANGLE_STRIP?p.geometry=Fu(p.geometry,ao):g.mode===zn.TRIANGLE_FAN&&(p.geometry=Fu(p.geometry,kr));else if(g.mode===zn.LINES)p=new Ca(x,y);else if(g.mode===zn.LINE_STRIP)p=new ws(x,y);else if(g.mode===zn.LINE_LOOP)p=new Pa(x,y);else if(g.mode===zn.POINTS)p=new Ia(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ev(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),bi(p,r),g.extensions&&Vs(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Vs(i,u[0],r),u[0];let f=new Pe;r.extensions&&Vs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(be.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ra(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,_=f.length;b<_;b++){let S=f[b],M=d[b],A=m[b],C=x[b],E=g[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let v=n._createAnimationTracks(S,M,A,C,E);if(v)for(let w=0;w<v.length;w++)p.push(v[w])}let y=new Ya(r,void 0,p);return bi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Tv)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Tr:l.length>1?h=new Pe:l.length===1?h=l[0]:h=new $e,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),bi(h,r),r.extensions&&Vs(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Pe;n.name&&(r.name=i.createUniqueName(n.name)),bi(r,n),n.extensions&&Vs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof gn||f instanceof $t)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];os[r.path]===os.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(os[r.path]){case os.weights:l=ui;break;case os.rotation:l=fi;break;case os.translation:case os.scale:l=di;break;default:switch(n.itemSize){case 1:l=ui;break;case 2:case 3:default:l=di;break}break}let h=i.interpolation!==void 0?_v[i.interpolation]:Ms,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+os[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof fi?of:Cl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Av(s,e,t){let n=e.attributes,i=new mt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=lf(Gr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=lf(Gr[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new sn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function m0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=cf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ht.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),bi(s,e),Av(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Mv(s,e.targets,t):s})}var ho=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;BZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq;Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk;Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83ibawaDp5baxpEd:T:j83ibaocwfamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83ibaoarp5baxpEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgxpklbaiaxpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83iKaiaDp5baxpEd:T:j83izaiamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83iwaiarp5baxpEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),b=0;b<p.length;++b){var _=p.charCodeAt(b);y[b]=_>96?_-97:_>64?_-39:_+4}for(var S=0,b=0;b<p.length;++b)y[S++]=y[b]<60?n[y[b]]:(y[b]-60)*64+y[++b];return y.buffer.slice(0,S)}function c(p,y,b,_,S,M,A){var C=p.exports.sbrk,E=_+3&-4,v=C(E*S),w=C(M.length),P=new Uint8Array(p.exports.memory.buffer);P.set(M,w);var R=y(v,_,S,w,M.length);if(R==0&&A&&A(v,E,S),b.set(P.subarray(v,v+_*S)),C(v-C(0)),R!=0)throw new Error("Malformed buffer data: "+R)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(b){var _=b.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function m(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(b),S=u.length;S<p;++S)u[S]=d(_);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function x(p,y,b,_,S){for(var M=u[0],A=1;A<u.length;++A)u[A].pending<M.pending&&(M=u[A]);return new Promise(function(C,E){var v=new Uint8Array(b),w=++f;M.pending+=p,M.requests[w]={resolve:C,reject:E},M.object.postMessage({id:w,count:p,size:y,source:v,mode:_,filter:S},[v.buffer])})}function g(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(b){try{var _=new Uint8Array(y.count*y.size);c(b,b.exports[y.mode],_,y.count,y.size,y.source,b.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,b,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,b,_,r.exports[l[S]])},decodeIndexBuffer:function(p,y,b,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,b,_)},decodeIndexSequence:function(p,y,b,_){c(r,r.exports.meshopt_decodeIndexSequence,p,y,b,_)},decodeGltfBuffer:function(p,y,b,_,S,M){c(r,r.exports[h[S]],p,y,b,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,y,b,_,S){return u.length>0?x(p,y,b,h[_],l[S]):a.then(function(){var M=new Uint8Array(p*y);return c(r,r.exports[h[_]],M,p,y,b,r.exports[l[S]]),M})}}})();function Rv(s){let e=new On;e.background=new Re(.24,.23,.21);let t=new kt;function n(r,a,o,c,l,h){let u=new Qe({color:new Re(h,h*.98,h*.96)}),f=new Oe(t,u);f.position.set(r,a,o),f.scale.set(c,l,1),f.lookAt(0,a,0),e.add(f)}n(-2,-.25,1.1,1.55,6,3.1),n(.7,0,2.1,.5,5,.075),n(1.6,0,.9,.58,5,2.3),n(1.5,.1,-1.9,2.2,5,1.3),n(-1.9,0,-1.4,.55,4,2.7);let i=new as(s);try{return i.fromScene(e,.05,.1,20,{size:64})}finally{i.dispose(),t.dispose();for(let r of e.children)r.material.dispose()}}function x0(s){let e;return{apply(t){let n=t.userData.village_coffee_shelf_reflection;typeof n=="number"&&(e??=Rv(s),t.envMap=e.texture,t.envMapIntensity=n)},dispose(){e?.dispose(),e=null}}}var b0=it.transmission_pars_fragment,y0=/vec4 getTransmissionSample\( const in vec2 fragCoord, const in float roughness, const in float ior \) \{[\s\S]*?\n\t\}/;if(!y0.test(b0))throw new Error("Three.js clear-glass transmission shader changed; review the sampling override.");var Cv=b0.replace(y0,`vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
    return textureLod( transmissionSamplerMap, fragCoord, 0.0 );
  }`);function Pl(s){if(s.userData.village_clear_glass||s.name.startsWith("Village clear cottage glazing")){if(!s.isMeshPhysicalMaterial||s.transmission!==1||s.roughness!==0)throw new Error(`Invalid clear-glass material: ${s.name}`);s.fog=!1,s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <transmission_pars_fragment>",Cv)},s.customProgramCacheKey=()=>"noms-clear-transmission-level-zero-v2",s.userData.clearTransmissionSampling="level-zero",s.needsUpdate=!0}}function _0(s,e){let t=s.ready,n=0;return{supported:s.supported,decodeGltfBufferAsync(...i){let r=t.then(async()=>(e.throwIfAborted(),performance.now()>=n&&(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(a=>setTimeout(a,0)),e.throwIfAborted(),n=performance.now()+4),s.decodeGltfBufferAsync(...i)));return t=r.catch(()=>{}),r}}}function v0(s){let e=s.getContext(),t=new yn(1,1),n=[],i=new Map,r=null,a=null,o=!1,c=!1,l=!1,h=0,u=!1,f=!1,d=0;function m(){!c&&!o&&n.length&&r===null&&(r=requestAnimationFrame(x))}function x(){r=null;let p=performance.now(),y=!u&&p<h;if(y&&(!f||p<d)){m();return}if(a){if(e.clientWaitSync(a,0,0)===e.TIMEOUT_EXPIRED){m();return}e.deleteSync(a),a=null}let b=n.findIndex(_=>!_.program||_.program.isReady());if(b!==-1){let[_]=n.splice(b,1);try{_.work&&(_.work(),a=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),y&&(d=performance.now()+180)),_.resolve()}catch(S){_.reject(S)}}m()}function g(p,y){return new Promise((b,_)=>{if(c)throw new DOMException("Tour closed","AbortError");n.push({work:p,program:y,resolve:b,reject:_}),m()})}return{async prepare(p,y,b,_,S){S&&await g(S);let M=new Set,A=[],C=!1;for(let w of _){for(let P of Object.values(w))P?.isTexture&&!P.isRenderTargetTexture&&M.add(P);w.transmission>0&&(C=!0,w.side===vt&&A.push(w))}let E;await g(()=>{let w=new Set(s.info.programs),P=s.getRenderTarget();try{if(s.setRenderTarget(t),C&&!l&&(s.compile(b,y),l=!0),s.compile(p,y,b),A.length&&!s.extensions.has("WEBGL_multisampled_render_to_texture")){for(let R of A)R.side=qt;s.compile(p,y,b)}}finally{for(let R of A)R.side=vt;s.setRenderTarget(P)}s.compile(p,y,b);for(let R of s.info.programs){if(w.has(R))continue;let T=g(()=>R.getUniforms(),R).finally(()=>i.delete(R));i.set(R,T)}E=[...i.values()]});async function v(){for(let w of M)await g(()=>s.initTexture(w))}await Promise.all([...E,v()]),await g()},pause(){o=!0,r!==null&&cancelAnimationFrame(r),r=null},update(p,y,b=!1){p&&(h=performance.now()+150),u=y,f=b,o=!1,m()},dispose(){c=!0,r!==null&&cancelAnimationFrame(r),a&&e.deleteSync(a),t.dispose();for(let p of n.splice(0))p.reject(new DOMException("Tour closed","AbortError"))}}}function M0(s,e,t,n,{detailedRooms:i=new Set([e]),previews:r=new Set}={}){let a=s.map((m,x)=>({state:i.has(x)?"ready":r.has(x)?"preview":"waiting",attempts:0})),o=s.map((m,x)=>x),c=e,l=!1,h=0,u=i.size;function f(m){let x=a[m];x.state="loading",x.attempts++,h++,t(m).then(()=>{x.state="ready",u++},()=>{x.state="failed"}).finally(()=>{h--,n(),d()})}function d(){if(!l)return;let m=a[c];if(h<2&&(m.state==="waiting"||m.state==="preview"||m.state==="failed"&&m.attempts<2)&&f(c),h===0){let x=o.find(g=>a[g].state==="waiting");x!==void 0&&f(x)}}return{update(m,x,g){if(l=!0,u===a.length)return null;if(g){let p=({box:{min:y,max:b}})=>Math.max(y[0]-g.x,0,g.x-b[0])**2+Math.max(y[2]-g.z,0,g.z-b[2])**2;o.sort((y,b)=>p(s[y])-p(s[b]))}else o.sort((p,y)=>Math.abs(p-m)-Math.abs(y-m)||(x?p-y:y-p));return c!==o[0]&&(c=o[0],a[c].state==="failed"&&(a[c].attempts=1)),d(),a[c].state==="ready"?null:{index:c,state:a[c].state}},pause(){l=!1}}}function uf(s,e){let t=be.clamp(e,0,s.stops.length-1),n=Math.floor(t);if(n===s.stops.length-1)return s.stops[n].pose;let i=s.routes[n],r=(t-n)*(i.length-1),a=i[Math.floor(r)],o=i[Math.min(i.length-1,Math.floor(r)+1)],c=r%1;return{eye:a.eye.map((l,h)=>be.lerp(l,o.eye[h],c)),target:a.target.map((l,h)=>be.lerp(l,o.target[h],c))}}function E0(s,e,t,n){let{min:i,max:r}=s.framing,a=Math.min(n[2]*.9/(r[0]-i[0]),n[3]*.9/(r[1]-i[1]));return{focal:a,x:n[0]+n[2]/2-a*(i[0]+r[0])/2,y:n[1]+n[3]/2+a*(i[1]+r[1])/2}}function Pv(s,e,t){let n=uf(s,e+Math.max(0,t-.07)).eye,i=uf(s,e+Math.min(1,t+.07)).eye;return Math.atan2(i[0]-n[0],i[2]-n[2])}var Il=.36,S0=s=>Math.atan2(Math.sin(s),Math.cos(s));function ff(s,e,t,n){let i=t<.5?0:1,r=s.stops[e+i].pose,[a,o,c]=r.target.map((f,d)=>f-r.eye[d]),l=be.smootherstep(Math.min(t,1-t),0,Il),h=be.clamp(t,Il,1-Il),u=Pv(s,e,h)+(n?Math.PI:0);return{yaw:u+(1-l)*S0(Math.atan2(a,c)-u),pitch:(1-l)*Math.atan2(o,Math.hypot(a,c)),travel:l}}function w0(){let s=null,e=!1,t=0,n=0,i=0,r=0;return(a,o)=>{if(s!==null&&o!==s){let c=o<s;if(c!==e&&!Number.isInteger(s)){let l=Math.floor(s),h=s-l,u=ff(a,l,h,e).yaw+t,f=ff(a,l,h,c).yaw;r=S0(u-f),n=s,i=Math.min(Il,c?h:1-h)}else Number.isInteger(s)&&(i=0);e=c,t=i>0?r*(1-be.smootherstep(Math.abs(o-n),0,i)):0}return s=o,{backwards:e,offset:t}}}function Dl(s,e,t,n,i,r,a=!1,o=0,c=[0,0,0],l=0){let h=be.clamp(t,0,e.stops.length-1),u=Math.floor(h),f=Math.min(u+1,e.stops.length-1),d=h-u,m=E0(e.stops[u],n,i,r),x=E0(e.stops[f],n,i,r),g=be.lerp(m.focal,x.focal,d),p=be.lerp(m.x,x.x,d),y=be.lerp(m.y,x.y,d),b=uf(e,h);s.position.fromArray(b.eye);let _=0;if(d===0){let E=new F(...b.target);h===0&&o>0&&s.position.sub(E).multiplyScalar(1+1.6*o).add(E),s.lookAt(E)}else{let E=ff(e,u,d,a);_=E.travel;let v=E.yaw+l,w=E.pitch;s.lookAt(s.position.clone().add(new F(Math.sin(v)*Math.cos(w),Math.sin(w),Math.cos(v)*Math.cos(w))))}s.aspect=n/i,s.fov=be.radToDeg(2*Math.atan(i/(2*g)));let[S,M,A]=c;if(A>0){s.rotation.reorder("YXZ"),s.rotation.y+=S;let E=be.degToRad(80);s.rotation.x=be.lerp(s.rotation.x,Math.sign(M)*E,Math.abs(M))}let C=_+(1-_)*A;return s.setViewOffset(n,i,(n/2-p)*(1-C),(i/2-y)*(1-C),n,i),s.updateMatrixWorld(!0),{pose:b,focal:g,principal:[be.lerp(p,n/2,C),be.lerp(y,i/2,C)]}}function uo(s,e,t){let i=.18-t*.014+Math.sin(e*.045)*Math.cos(t*.035)*.3;for(let r of s.stops){let a=Math.hypot(e-r.position[0],t-r.position[2]),o=r.width*.76,c=1-be.smoothstep(a,o,o+7);i=be.lerp(i,r.position[1]-.15,c)}return i}var Iv=.2;function Ll(s){let e=new eo().setFromPoints(s.map(([r,a])=>new ue(r,a))),{min:t,max:n}=e;return{corners:[[t.x,t.y],[n.x,t.y],[n.x,n.y],[t.x,n.y]],constrain(r,a,o){let c=Iv/2+o;return[be.clamp(r,t.x+c,n.x-c),be.clamp(a,t.y+c,n.y-c)]}}}function R0(s){let e=T0(s);if(!s.details?.length)return e;let t=s.details.map(n=>({minX:n.minX,minZ:n.minZ,maxX:n.minX+n.width*n.cell,maxZ:n.minZ+n.depth*n.cell,map:T0(n)}));return{gap(n,i,r,a,o){return(t.find(l=>n-o>=l.minX&&i-o>=l.minZ&&n+o<=l.maxX&&i+o<=l.maxZ)?.map??e).gap(n,i,r,a,o)}}}function T0({minX:s,minZ:e,cell:t,unit:n,width:i,depth:r,rows:a,profiles:o}){let c=o.length<=65536?Uint16Array:Uint32Array,l=new c(i*r);for(let[u,f]of a.entries())for(let d=0;d<f.length;d+=2)l.fill(f[d+1],u*i+f[d],u*i+(f[d+2]??i));function h(u,f,d,m,x){let g=1/0,p=(u-s)/t,y=(f-e)/t,b=x/t;for(let _=Math.max(0,Math.floor(y-b));_<=Math.min(r-1,Math.floor(y+b));_++){let S=Math.max(_-y,0,y-_-1);for(let M=Math.max(0,Math.floor(p-b));M<=Math.min(i-1,Math.floor(p+b));M++){let A=Math.max(M-p,0,p-M-1);if(A*A+S*S>=b*b)continue;let C=o[l[_*i+M]];for(let E=0;E<C.length;E+=2){let v=C[E]*n,w=C[E+1]*n;if(v>m){g=Math.min(g,v);break}if(w>m)return null;d=Math.max(d,w)}}}return{bottom:d,top:g}}return{gap:h}}var cs=.3,fo=.14,A0=.32;function C0(s,e,t=[]){let n=0,i=0;function r(o,c){function l(u,f){let[d,m]=s.constrain(u,f),{floor:x,eyeHeight:g}=s.sample(d,m),p=g+fo,y=e.gap(d,m,x,x+p/2,cs);return!y||y.bottom>x+A0||y.top-y.bottom<p?null:{x:d,z:m,feet:y.bottom,height:p}}i=0;let h=l(o,c);for(let u=1;!h&&u<=32;u++)for(let f=-u;f<=u&&!h;f++){let d=u*cs,m=f*cs;h=l(o+m,c-d)||l(o+m,c+d)||l(o-d,c+m)||l(o+d,c+m)}for(let[u,,f]of t){if(h)break;h=l(u,f)}return h}function a(o,c,l,h,u){let f=s.sample(o.x,o.z),d=f.eyeHeight+fo-u,m=e.gap(o.x,o.z,f.floor,o.feet+o.height/2,cs);i===0&&(n=m.bottom-f.floor),i=h,o.height=Math.min(d,m.top-m.bottom),o.feet=h>0?Math.max(m.bottom,Math.min(f.floor+n+h,m.top-o.height)):m.bottom;let x=f.floor;function g(M,A){let{floor:C,eyeHeight:E}=s.sample(M,A),v=E+fo-u,w=e.gap(M,A,C,o.feet+o.height/2,cs);if(!w||w.bottom>o.feet+(h>0?0:A0))return!1;let P=h>0?Math.max(w.bottom,o.feet+C-x):w.bottom;return P+Math.min(v,o.height)>w.top?!1:(o.x=M,o.z=A,o.feet=P,o.height=Math.min(v,w.top-P),x=C,!0)}let[p,y]=s.constrain(c,l),b=p-o.x,_=y-o.z,S=Math.ceil(Math.hypot(b,_)/(cs/2));for(let M=0;M<S;M++){let A=o.x+b/S,C=o.z+_/S;g(A,C)||(g(A,o.z),g(o.x,C))}return o}return{spawn:r,move:a}}function P0(s,e,t){let n=s.closest("#about-tour"),i=n.querySelector("#village-look-surface"),r=n.querySelector("#explore-prompt"),a=r?.querySelector(".explore-action"),o=new Set,c=new Ls,l=new ue,h=new ue,u={signal:e,capture:!0},f,d,m,x=!1,g=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,p=()=>document.pointerLockElement===i;function y(v){let w=s.getBoundingClientRect();return h.set(2*(v.clientX-w.left)/w.width-1,1-2*(v.clientY-w.top)/w.height)}function b(v){if(!(e.aborted||document.hidden||n.dataset.walking===void 0))for(let w of o){c.far=1/0;let P=w.hitTest(c,v);if(P)return{source:w,target:P}}}function _(v,w){let P=f?.target!==v?.target;f=v,r&&P&&(r.hidden=!v,v&&(a.textContent=v.target.action)),P&&w&&!e.aborted&&t()}function S(v=!0){e.aborted||((!x||p())&&l.set(0,0),i.toggleAttribute?.("data-centered",!x||p()),r?.toggleAttribute("data-touch",g),_(b(l),v))}function M(v){v&&(v.source.play(v.target),S())}function A(){let v=b(l);v&&v.target===f?.target?M(v):S()}function C(){x=!1,S()}function E(){d=null}return i.addEventListener("pointerdown",v=>{if(!v.isPrimary||v.button!==0)return;g=v.pointerType==="touch";let w=p();x=!g&&!w;let P=b(w?h.set(0,0):y(v));x&&l.copy(h),d=P?{id:v.pointerId,x:v.clientX,y:v.clientY,captured:w,hit:P}:null,d&&!w&&v.pointerType==="mouse"&&v.stopImmediatePropagation(),g&&S()},u),i.addEventListener("pointermove",v=>{d?.id===v.pointerId&&!d.captured&&Math.hypot(v.clientX-d.x,v.clientY-d.y)>8&&E(),!(v.pointerType!=="mouse"||p()||v.buttons)&&(g=!1,x=!0,l.copy(y(v)),m||(m=requestAnimationFrame(()=>{m=null,S()})))},u),i.addEventListener("pointerup",v=>{if(d?.id!==v.pointerId)return;let{captured:w,hit:P}=d;E(),b(w?h.set(0,0):y(v))?.target===P.target&&M(P)},u),i.addEventListener("pointercancel",E,u),i.addEventListener("pointerleave",v=>{!p()&&v.pointerType==="mouse"&&v.relatedTarget!==r&&C()},u),document.addEventListener("pointerlockchange",C,{signal:e}),document.addEventListener("visibilitychange",()=>{E(),C()},{signal:e}),document.addEventListener("keydown",v=>{n.dataset.walking===void 0||v.defaultPrevented||v.isComposing||v.altKey||v.ctrlKey||v.metaKey||v.target?.closest?.('input, textarea, select, [contenteditable], [role="dialog"], nav, noms-tour-soundtrack')||(x&&v.key.startsWith("Arrow")&&C(),!(v.repeat||v.key.toLowerCase()!=="f"||!f)&&(v.preventDefault(),A()))},{signal:e}),r?.addEventListener("click",A,{signal:e}),e.addEventListener("abort",()=>{m&&cancelAnimationFrame(m),E(),_(void 0,!1),o.clear()},{once:!0}),{tour:n,surface:i,refresh:S,cancel:E,get focus(){return f?.target},register(v,w){o.add({hitTest:v,play:w})}}}function I0(s,e,t){let n=new On;n.background=new Re(0);let i=new ue,r=new yn(1,1),a=new ue,o=[],c=[],l=new At({side:vt,uniforms:{lower:{value:o},upper:{value:c},count:{value:0}},vertexShader:`
      varying vec3 world;
      #include <skinning_pars_vertex>
      void main() {
        vec3 transformed = position;
        #include <skinbase_vertex>
        #include <skinning_vertex>
        #ifdef USE_INSTANCING
          transformed = (instanceMatrix * vec4(transformed, 1.)).xyz;
        #endif
        world = (modelMatrix * vec4(transformed, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
      }`,fragmentShader:`
      varying vec3 world;
      uniform int count;
      uniform vec3 lower[3], upper[3];
      void main() {
        bool inside = count == 0;
        for (int i = 0; i < 3; i++) {
          if (i < count && all(greaterThanEqual(world, lower[i])) &&
              all(lessThanEqual(world, upper[i]))) inside = true;
        }
        if (!inside) discard;
        gl_FragColor = vec4(1.);
      }`}),h=new At({side:vt,vertexShader:l.vertexShader,fragmentShader:"void main() { gl_FragColor = vec4(0., 0., 0., 1.); }"});function u(){for(let x of n.children)x.isInstancedMesh&&x.dispose();n.clear()}let f=new Oe(new kt(2,2),new At({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{mask:{value:r.texture},pixel:{value:a}},vertexShader:`
      varying vec2 coord;
      void main() { coord = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D mask;
      uniform vec2 pixel;
      void main() {
        float body = texture2D(mask, coord).r;
        float edge = 0., glow = 0.;
        vec2 d = pixel;
        for (int i = 0; i < 8; i++) {
          float angle = float(i) * 0.785398;
          vec2 offset = vec2(cos(angle), sin(angle)) * d;
          edge = max(edge, texture2D(mask, coord + 2. * offset).r);
          glow += texture2D(mask, coord + 5. * offset).r / 8.;
        }
        vec3 coral = vec3(1., .38, .26);
        vec3 color = mix(coral, vec3(1., .95, .72), edge);
        gl_FragColor = vec4(color, mix(max(edge, glow * .95), .10, body));
      }`}));f.frustumCulled=!1,t.addEventListener("abort",()=>{u(),h.dispose(),r.dispose(),l.dispose(),f.material.dispose(),f.geometry.dispose()},{once:!0});let d,m;return x=>{if(x!==d){u(),m=x.meshes.concat(x.occluders??[]);for(let[y,b]of m.entries()){let _=b.clone(!1);_.material=y<x.meshes.length?l:h,_.matrixAutoUpdate=!1,n.add(_)}let p=x.regions??[];l.uniforms.count.value=p.length;for(let y=0;y<3;y++)o[y]=p[y]?.min??new F,c[y]=p[y]?.max??new F;d=x}for(let p=0;p<m.length;p++){let y=m[p],b=n.children[p];b.matrix.copy(y.matrixWorld),b.visible=!0;for(let _=y;_;_=_.parent)if(!_.visible){b.visible=!1;break}}s.getSize(i);let g=Math.min(1,1440/Math.max(i.x,i.y));r.setSize(Math.round(i.x*g),Math.round(i.y*g)),a.set(1/i.x,1/i.y),s.setRenderTarget(r),s.render(n,e),s.setRenderTarget(null),s.autoClear=!1,s.render(f,e),s.autoClear=!0}}function yi(s,e,t,n,i,r){let a=Math.cos(t),o=Math.sin(t);return{gap(c,l,h,u,f){let d=c-e.x,m=l-e.z,x=d*a-m*o,g=d*o+m*a;return Math.abs(x)<n+f&&g>i-f&&g<r+f?null:s.gap(c,l,h,u,f)}}}function _i(s,e=Math.random){let t=Object.keys(s).filter(l=>l!=="wave"),n=[],i,r,a=0,o,c=!1;return{tap(){r!=="wave"&&(c=!0)},sample(l){if(r&&l-a>=s[r]&&(r=void 0,o=void 0),!r){if(c)r="wave",c=!1;else{if(o??=l+3+3*e(),l<o)return{action:void 0,elapsed:0};n.length||(n=[...t]);let h=n.filter(u=>u!==i);r=h[Math.floor(e()*h.length)],n.splice(n.indexOf(r),1),i=r}a=l}return{action:r,elapsed:l-a}},reset(){n=[],i=r=o=void 0,c=!1}}}function D0(s){let e=new Set,t=null;function n(i){if(t=null,!document.hidden){let r=!1;for(let a of e)a(i)&&(r=!0);r&&s()}e.size&&(t=requestAnimationFrame(n))}return{start(i){e.add(i),t===null&&(t=requestAnimationFrame(n))},stop(i){e.delete(i),!e.size&&t!==null&&(cancelAnimationFrame(t),t=null)}}}function vi({name:s,group:e,model:t,pose:n,reactions:i,height:r,water:a=-1/0},o,c,l,h,u){let f={action:"wave to "+s,meshes:[],occluders:[]};for(let v of e.children)v.traverse(w=>{w.isMesh&&(v===t?f.meshes.push(w):w.material.transparent||f.occluders.push(w))});let d=new sn(new F,.69),m=new is,x=new Xe,g=new sn(e.position.clone(),3.5),p=new F,y=0,b=0,_=0;e.visible=!1;let S=new F;function M(v,w){let P=v.intersectSphere(w,S).distanceTo(v.origin);for(let R=.1;R<P;R+=.12)if(v.at(R,S),!u.gap(S.x,S.z,-1/0,S.y,.025))return!1;return!0}c.register((v,w)=>!e.visible||(d.center.copy(t.position),d.center.y+=r,e.localToWorld(d.center),d.center.y<e.position.y+a||o.position.distanceTo(d.center)>7)?!1:(v.setFromCamera(w,o),v.ray.intersectsSphere(d)&&M(v.ray,d)&&f),()=>i.tap());function A(v){let w=Math.min(.1,(v-y)/1e3);y=v,b+=w;let{action:P,elapsed:R}=i.sample(b);P==="wave"&&R===0&&(c.tour.dispatchEvent?.(new CustomEvent("noms:discovery",{bubbles:!0,detail:"village.wave."+s.toLowerCase()})),e.worldToLocal(p.copy(o.position)),_=Math.atan2(p.x,p.z)),n(b,P,R,_)}function C(v){return v-y<30?!1:(A(v),!0)}function E(){h.stop(C),e.visible=!1}return l.addEventListener("abort",E,{once:!0}),{group:e,update(v){let w=v?.[0]>=.999&&o.position.distanceTo(e.position)<26;if(w||i.reset(),!w||!m.setFromProjectionMatrix(x.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)).intersectsSphere(g)){e.visible&&E();return}e.visible=!0,A(performance.now()),h.start(C)}}}var Wi=.626,po=.369;function L0(s,e){let t=new rn,n=new xt(1,1,1,24),i=new ft(1,16,10),r=new Map,a=16773073,o=5583432,c=1533793,l=12137781,h=16757553,u=9783073;function f(L,z,V=0,W=0,Y=0){let q=new Pe;return q.name=z,q.position.set(V,W,Y),L.add(q),q}function d(L,z,V,W,Y,q,ie=1,ye=1,X=1){r.has(V)||r.set(V,new at({color:V,toneMapped:!1,roughness:.72}));let Q=new Oe(z,r.get(V));return Q.position.set(W,Y,q),Q.scale.set(ie,ye,X),L.add(Q),Q}let m=(L,...z)=>d(L,t,...z),x=(L,...z)=>d(L,i,...z),g=(L,z,V,W,Y,q,ie)=>d(L,n,z,V,W,Y,q,ie,q),p=f(s,"Library desk");for(let L of[-.89,.89]){for(let z of[.48,1.031])m(p,c,L,.291,z,.107,.617,.107);m(p,1263685,L,.362,.74,.085,.07,.658)}m(p,u,0,.109,.753,1.86,.064,.68),m(p,c,0,.48,.751,1.8,.159,.652),m(p,3310973,0,.48,1.084,1.45,.135,.034);for(let L of[-.48,.48])x(p,h,L,.48,1.117,.043,.039,.031);m(p,13863243,0,Wi-.04,.767,2.054,.08,.828);function y(L,z,V,W){for(let Y=0;Y<W;Y++){let q=f(p,"Cookbook",L,z+.056+Y*.113,V);q.rotation.y=.16*Math.sin(Y*4+1);let ie=[l,3556968,c,h][Y];m(q,a,0,0,0,.386,.084,.298);for(let ye of[-1,1])m(q,ie,0,ye*.048,0,.412,.016,.316),m(q,h,ye*.15,0,.162,.014,.106,.006);m(q,ie,0,0,.145,.412,.11,.032)}}y(-.52,.141,.86,2),y(.33,.141,.84,2),y(.78,Wi,.989,3);let b=f(s,"Open recipe book",0,Wi+.076,.722);b.rotation.x=-.137,m(b,l,0,-.029,0,.81,.036,.58),m(b,a,0,.013,0,.763,.052,.541),m(b,13938820,0,.039,0,.009,.003,.536),m(b,l,-.089,.02,.326,.045,.008,.133);let _=f(b,"Turning page",0,.044),S=f(_,"Page edge",-po/2);for(let L of[_,S])m(L,16774360,-po/4,0,0,po/2,.005,.53);for(let[L,z,V]of[[b,.19,.042],[b,-.19,.042],[S,-.093,.005],[_,-.093,.005]]){let W=L===b?.268:.135;for(let Y=0;Y<5;Y++)m(L,10185292,z,V,.043-Y*.054,W*(Y===4?.64:1),.002,.011);x(L,l,z,V,.145,.054,.004,.056),x(L,c,z+.028,V+.002,.095,.036,.003,.015).rotation.y=-.45}let M=f(b,"Pencil marks");for(let L=0;L<4;L++)m(M,o,.12+L*.048,.044,-.209,.03,.003,.011);let A=f(s,"Tea cup");g(p,3247770,-.64,Wi+.013,.587,.204,.026),g(A,1476246,0,0,0,.134,.211),g(A,a,0,.097,0,.135,.025),g(A,8009242,0,.11,0,.118,.003),d(A,new hi(.075,.021,8,18),1476246,-.14,0,0);for(let L=0;L<8;L++){let z=L*Math.PI/4;x(A,h,.129*Math.sin(z),0,.129*Math.cos(z),.024,.024,.024)}let C=f(s,"Recipe pencil");d(C,new Fa(.026,.075,10),14855277,0,.037,0).rotation.z=Math.PI,x(C,o,0,.006,0,.008,.012,.008),g(C,h,0,.242,0,.026,.341),g(C,o,0,.415,0,.027,.042),g(C,15557472,0,.461,0,.026,.053),g(p,c,.546,Wi+.068,.483,.08,.136),g(p,h,.546,Wi+.132,.483,.082,.02);let E=f(e,"Round spectacles"),v=new hi(.292,.027,8,32);for(let L of[-1,1])d(E,v,o,.389*L,0,0),x(E,h,.685*L,0,0,.044,.044,.044),m(E,o,.743*L,0,-.106,.047,.04,.264).rotation.y=-L*.46;m(E,o,0,0,0,.193,.046,.047);let w=f(s,"Blue butterfly");x(w,o,0,0,0,.022,.021,.092);let P=[-1,1].map(L=>{let z=f(w,"Butterfly wing");return x(z,2122935,.093*L,.002,-.041,.106,.017,.082),x(z,1623257,.079*L,0,.062,.072,.014,.067),x(z,a,.139*L,.012,-.044,.029,.009,.033),z}),R=f(s,"Bright idea");x(R,16764442,0,0,0,.135,.149,.135),g(R,h,0,-.128,0,.077,.089),g(R,o,0,-.191,0,.065,.063);for(let L=-2;L<=2;L++){let z=L*.794;m(R,h,.246*Math.sin(z),.246*Math.cos(z),0,.032,.097,.032).rotation.z=-z}let T=[];p.traverse(L=>{L.geometry===t&&T.push(L)});let I=new ut(t,new at({toneMapped:!1,roughness:.72}),T.length);p.updateWorldMatrix(!0,!0);let N=p.matrixWorld.clone().invert();for(let[L,z]of T.entries())I.setMatrixAt(L,z.matrixWorld.premultiply(N)),I.setColorAt(L,z.material.color),z.removeFromParent();p.add(I);let O=new Oe(new Rn(1,32),new Qe({color:3286301,transparent:!0,opacity:.3,depthWrite:!1}));return O.rotation.x=-Math.PI/2,O.scale.set(1.18,.91,1),O.position.set(0,.006,.458),s.add(O),{page:_,edge:S,mug:A,pencil:C,notes:M,glasses:E,butterfly:w,wings:P,idea:R}}var Fl=new F(-39,.199,8.34),N0=-.34,Dv=Object.freeze({wave:3.55,page:3.65,notes:4.45,tea:4.65,doze:5.2,gust:3.75,idea:3.85,butterfly:5.6,glasses:3.4,flutter:3.65}),{smoothstep:mo,clamp:mf}=be,{PI:F0,sin:Vt,cos:df}=Math,pf=(s,e,t,n,i)=>mo(s,e,t)-mo(s,n,i),Ws=s=>4*s*(1-s);function O0(s){return yi(s,Fl,N0,1.03,-.51,1.18)}function Lv(s){let e=new Pe,t=s.getObjectByName("Winking_eye");s.add(e),e.position.copy(s.getObjectByName("Open_eye").position),e.attach(s.getObjectByName("Open_eye")),e.attach(s.getObjectByName("Open_eye_\u2022_glint"));let n=e.clone(),i=t.clone();for(let r of[n,i])r.position.x*=-1,r.scale.x*=-1,s.add(r);return(r,a,o,c,l)=>{e.visible=!a,n.visible=!a&&!o,i.visible=a,t.visible=!n.visible,e.scale.y=n.scale.y=1-.96*r+.23*l,e.position.x=-.389+.143*c,n.position.x=-e.position.x,e.position.y=n.position.y=.182-.085*c,e.position.z=n.position.z=.69+.038*c}}function U0(s,e,t){let n=e.position.clone(),i=new F,r=t.length();return t.normalize(),a=>{s.localToWorld(i.copy(a)),e.parent.worldToLocal(i).sub(n);let o=i.length(),c=mf(o/r,.92,1.13);i.normalize(),e.position.copy(n).addScaledVector(i,mf(o-r*c,0,.164)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,i)}}function Fv(s){let e=new Pe;e.name="Owlfredo at the village library",e.position.copy(Fl),e.rotation.y=N0;let t=P=>s.getObjectByName(P),n=t("Owlfredo"),i=t("Head_\u2022_rotate_here"),r=t("Chef_hat_\u2022_tilt"),a=r.rotation.z,o=Lv(i),c=U0(e,t("Wing_\u2022_waving_shoulder"),new F(-.82,.273,.104)),l=U0(e,t("Wing_\u2022_far_shoulder"),new F(.683,-.138,.12)),h=[-1,1].map(P=>t("Soft_forked_talons_"+P));for(let P of h)s.attach(P);let u=h[0].position.clone();t("Whisk_\u2022_held_in_wing").visible=!1,s.traverse(P=>{P.isMesh&&(P.material.toneMapped=!1)}),s.scale.setScalar(.612),e.add(s);let{page:f,edge:d,mug:m,pencil:x,notes:g,glasses:p,butterfly:y,wings:b,idea:_}=L0(e,i),S=new F,M=new F,A=new F,C=new F,E=new F;function v(P,R,T,I,N){return e.worldToLocal(P.localToWorld(R.set(T,I,N)))}function w(P,R,T=0,I=0){let N=(oe,...$)=>R===oe?pf(T,...$):0,O=Vt(P*2.78),L=N("wave",.11,.92,2.56,3.48),z=N("wave",.72,1.1,2.35,2.77),V=Ws(L),W=N("page",0,.72,2.75,3.57),Y=R==="page"?mo(T,.8,2.21):0,q=N("gust",.12,.94,2.39,3.64),ie=R==="gust"?5*mo(T,.41,2.83)%1:0,ye=N("notes",.57,1.38,3.43,4.04),X=N("notes",1.36,1.52,3.16,3.42),Q=mo(T,1.49,3.22),le=N("tea",.62,1.63,3.1,4.07),de=N("tea",1.68,2.2,2.73,3.12),he=N("doze",0,2.3,3.26,3.59),we=he*(.68+.32*Vt(5*T)),Ue=N("doze",3.26,3.57,3.81,4.43),ve=N("glasses",.05,.79,1.36,1.98),se=N("glasses",1.12,1.69,1.88,2.57),U=N("idea",0,.73,1.3,1.78),j=N("idea",1.34,1.85,2.75,3.78),te=N("butterfly",.12,.53,4.9,5.46),K=N("butterfly",1.28,2.34,3.53,4.16),ee=te*(1-K),ge=N("flutter",.26,.74,2.63,3.42),fe=(oe,$,Me)=>R===oe?Ws(mf((T-$)/Me,0,1)):0,pe=fe("flutter",.52,.75)+fe("flutter",1.42,1.13)+fe("idea",1.53,.56)+fe("doze",3.35,.45),k=Math.max(ge,j,N("tea",2.11,2.43,2.95,3.38),N("butterfly",3.62,3.84,4.12,4.42),N("notes",3.76,4.04,4.14,4.45));s.position.set(.06*ye-.069*le,.003+.203*pe+.044*V,-.196*L-.094*V-.077*q),s.rotation.y=.81*I*L,n.position.y=.014*O-.115*we-.092*U-.081*N("flutter",0,.38,.4,.63),n.rotation.set(.072*ye-.078*W-.098*q+.105*we-.091*Ue,-.075*le-.131*ye,.061*L+.056*U+.048*ge*Vt(8*T),"YXZ");for(let[oe,$]of h.entries()){let Me=(2*oe-1)*V*Vt(3*F0*L);$.position.y=u.y+.123*Math.max(0,Me),$.position.z=u.z+.114*Me+.089*pe}let D=R==="wave"?I*pf(T,0,.76,2.45,3.31):0;i.rotation.set(.213+.022*O-.274*L-.16*W+.055*ye-.194*le-.144*de+.48*we-.464*Ue+.201*ve-.349*j-.305*ge-.279*q-.3*te+.219*K,D-s.rotation.y+.036*(1-L)*Vt(P*1.81)+W*(.46*Y-.23)+.236*ye-.089*le+.54*ee*Vt(2*T-2.6)-.32*U+.12*q*Vt(12*T),-.052-.136*L+.035*X*Vt(22*T)+.212*U-.128*ve+.115*te+.188*we+.107*q*Vt(16*T),"YXZ"),r.rotation.z=a+.132*q*Vt(15*T)+.122*pe+.078*z*Vt(12*T),o(Math.max(pf(P%4.18,3.77,3.88,3.91,4.03),he,.58*ve),k>.72||he>.78,z>.63,K,Math.max(Ue,q,K)),p.position.set(0,.179-.139*ve-.079*we,.776+.017*ve),p.rotation.z=.056*q*Vt(16*T)-.074*ve;let G=ge*Vt(16*T);S.set(-.819-.107*z+.156*z*Vt(14*T),.662+.596*z+.135*z*df(14*T)+.281*q+.353*Ue+.28*ge+.286*G+.394*j,.128+.036*O),M.set(.788,.674+.256*q+.364*Ue+.254*ge+.262*G+.405*j,.153-.016*O);for(let oe of[S,M])oe.applyQuaternion(s.quaternion).add(s.position);let ne=Y||ie;f.rotation.z=ne<1?-F0*ne:0,d.rotation.z=.42*Ws(ne),S.lerp(v(d,A,-po/2,0,-.206),N("page",0,.8,1.29,1.79)),q&&(S.lerp(A.set(-.362,.761,.476),q),M.lerp(A.set(.379,.786,.478),q)),x.position.set(.546,Wi+.019,.483),x.position.lerp(v(f.parent,A,.12+.144*Q,.044,-.209+.015*X*Vt(30*T)),ye),x.position.y+=.154*Ws(ye),x.position.z+=.071*Ws(ye),x.rotation.set(.345*ye,0,-.074-.628*ye+.073*X*Vt(19*T)),M.lerp(v(x,A,0,.232,0),N("notes",0,.57,4.04,4.45)),g.visible=R==="notes"&&T>=1.49&&T<4.23;for(let[oe,$]of g.children.entries())$.visible=oe<=3*Q;v(i,C,0,-.226,.774),m.rotation.x=-.55*de,m.position.set(-.64,Wi+.132,.587),C.sub(A.set(0,.109,-.123).applyQuaternion(m.quaternion)),m.position.lerp(C,le),m.position.y+=.076*Ws(le),S.lerp(v(m,A,-.166,0,0),N("tea",0,.62,4.07,4.65)),M.lerp(v(p,A,.669,0,0),se),y.visible=te>0,y.scale.setScalar(te),v(i,E,0,-.065,.814),y.position.set(1.07*Vt(2*T-2.6),1.77+.276*df(4*T),.908+.242*Vt(3*T)).lerp(E,K),y.rotation.y=.52*df(2*T-2.6)*ee;for(let[oe,$]of b.entries())$.rotation.z=(2*oe-1)*(.5+.57*Vt(26*T)*(1-K)+.27*K*Vt(6*T));_.visible=j>0,_.scale.setScalar(j+.219*Ws(j)),_.position.set(.826,1.782+.335*j+.049*Vt(6*T),.125),_.rotation.z=-.2+.081*Vt(8*T),c(S),l(M)}return w(0),{group:e,pose:w}}function k0(s,e,t,n,i,r,a){return vi({name:"Owlfredo",...Fv(s),model:s,height:1.21,reactions:_i(Dv,a)},e,t,n,i,r)}var Ul=.75;function B0(s){let e=new Pe,t=new ft(1,16,10),n=new xt(1,1,1,20),i=new rn,r=10398899,a=2698289,o=13906212,c=11887921,l=16761676,h=new Map;function u(T,I,N,O,L,z,V,W,Y){h.has(N)||h.set(N,new at({color:N,roughness:N===r?.31:.68,toneMapped:!1}));let q=new Oe(I,h.get(N));return q.position.set(O,L,z),q.scale.set(V,W,Y),T.add(q),q}let f=(T,...I)=>u(T,t,...I),d=(T,...I)=>u(T,i,...I);function m(T,I,N,O,L,z,V){return u(T,n,I,N,O,L,z,V,z)}function x(T){let I=new Pe;return I.name=T,s.add(I),I}let g=new ft(1,36,16,0,Math.PI*2,Math.PI/2,Math.PI/2);u(s,g,o,0,.719,1.06,.533,.422,.533),m(e,a,0,.701,1.06,.527,.048),m(e,r,0,.723,1.06,.542,.029),m(e,a,0,.736,1.06,.516,.005),m(e,r,0,.225,.758,.031,.511).rotation.x=.55,m(e,a,0,.029,.632,.052,.054),m(e,r,0,.126,1.293,.023,.94).rotation.z=Math.PI/2;for(let T of[-1,1]){m(e,r,T*.31,.309,1.295,.033,.423).rotation.z=T*.46,m(e,a,T*.46,.128,1.295,.132,.085).rotation.z=Math.PI/2,m(e,r,T*.46,.128,1.295,.075,.092).rotation.z=Math.PI/2,m(e,o,T*.46,.128,1.295,.034,.097).rotation.z=Math.PI/2;for(let I=T>0?-1:0;I<3;I++)d(e,I%2?15379810:13799242,T*.767,.684,.792+.21*I,.496,.058,.203);d(e,a,T*.683,.625,1.03,.525,.066,.087)}let p=m(e,l,0,.55,1.552,.101,.027);p.rotation.x=1.1;for(let T of[-1,0,1])f(e,a,T*.046,.56,1.568,.014,.022,.014);for(let T=0;T<31;T++){let I=.464*Math.sqrt(T/31);f(e,T%3?14959630:16751656,I*Math.sin(2.4*T),.737,1.06+I*Math.cos(2.4*T),.057,.005,.044)}for(let T=-8;T<=8;T++){let I=T*.059;m(e,r,I,Ul-.009,1.06,.009,2*Math.sqrt(.519**2-I*I)).rotation.x=Math.PI/2}for(let[T,I,N]of[[-.8,.333,16774100],[-.938,.023,1411723],[-.666,.023,1411723]]){let O=N===1411723?.002:0;d(e,N,T,.718+O,1.102,I,.01,.49),d(e,N,T,.611,1.338+O,I,.227,.011)}m(e,1276802,-.792,.741,1.117,.202,.034),f(e,15174180,-.792,.78,1.117,.165,.048,.165),f(e,16030777,-.792,.864,1.117,.167,.085,.167);for(let T=0;T<13;T++){let I=.126*Math.sqrt(T/13);f(e,16772029,-.792+I*Math.sin(2.4*T),.95-I*I*1.83,1.117+I*Math.cos(2.4*T),.009,.006,.016).rotation.y=T}for(let T=0;T<3;T++)m(e,7641893,-.86+.068*T,.735+T*.019,.811,.074,.028);for(let T of[i,t,n]){let I=e.children.filter(O=>O.geometry===T),N=new ut(T,new at({toneMapped:!1}),I.length);for(let[O,L]of I.entries())L.updateMatrix(),N.setMatrixAt(O,L.matrix),N.setColorAt(O,L.material.color);s.add(N)}let y=x("Slotted turner");d(y,r,0,0,0,.246,.017,.269);for(let T=-1;T<=1;T++)d(y,a,T*.054,.009,.01,.016,.003,.144);d(y,r,0,0,-.242,.039,.019,.249),d(y,c,0,0,-.507,.076,.054,.353);for(let T of[-.369,-.62])f(y,l,0,.028,T,.011,.005,.011);let b=x("Grilled patty");m(b,8926228,0,0,0,.158,.071);for(let T of[-1,1]){f(b,10767395,0,T*.034,0,.157,.018,.157);for(let I=-2;I<=2;I++)d(b,5382935,I*.054,T*(.052-.002*I*I),0,.014,.006,.252-.021*I*I)}let _=x("Vegetable skewer");m(_,c,0,0,-.084,.013,.86).rotation.x=Math.PI/2;for(let T=0;T<6;T++){let I=(T-2.5)*.094;T%3===0?f(_,15546390,0,0,I,.088,.088,.064):T%3===1?d(_,16756248,0,0,I,.132,.133,.073).rotation.z=.41:m(_,5609261,0,0,I,.094,.073).rotation.x=Math.PI/2}let S=x("Sausage");f(S,12866338,0,0,0,.172,.049,.052);for(let T of[-1,0,1])f(S,7877653,T*.058,.04,0,.009,.011,.038).rotation.y=.37;let M=x("Seasoning shaker");m(M,16775135,0,0,0,.071,.169),m(M,2653309,0,.088,0,.075,.046);for(let T=-1;T<=1;T++)f(M,a,.036*T,.112,0,.009,.004,.009);let A=x("Barbecue sauce");m(A,o,0,0,0,.082,.262),f(A,o,0,.121,0,.082,.065,.082),m(A,16771511,0,0,0,.083,.091),m(A,l,0,.17,0,.049,.04),u(A,new xt(.013,.033,.094,12),l,0,.236,0,1,1,1);let C=m(s,12267542,0,0,0,.012,1),E=Array.from({length:20},()=>f(s,11215889,0,0,0,.022,.012,.024)),v=new ut(t,new Qe({color:16775142,transparent:!0,depthWrite:!1}),12);v.name="Grill smoke";let w=new ut(i,new Qe({color:16773050}),24);w.name="Seasoning",s.add(v,w);let P=new $e;function R(T,I,N,O){v.material.opacity=.095+.31*I;for(let L=0;L<v.count;L++){let z=(T*.67+L/12)%1;P.position.set(.359*Math.sin(L*7)+.094*Math.sin(z*5+L),.82+z*(.67+.58*I),1.12-.48*z*I),P.scale.setScalar((.061+.139*I)*Math.sin(Math.PI*z)),P.updateMatrix(),v.setMatrixAt(L,P.matrix)}if(v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),w.visible=N>.05,!!w.visible){for(let L=0;L<w.count;L++){let z=(T*2.8+.37*L)%1;P.position.copy(O),P.position.x+=.12*z*Math.sin(L*7),P.position.y=be.lerp(O.y,.849,z*z),P.position.z+=z*(.132+.082*Math.cos(L)),P.scale.setScalar(.019*N),P.updateMatrix(),w.setMatrixAt(L,P.matrix)}w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere()}}return{spatula:y,patty:b,kebab:_,sausage:S,shaker:M,sauce:A,stream:C,glaze:E,particles:R}}var Ol=new F(-13.8,1.513,-82.65),V0=.32,Uv=Object.freeze({wave:3.45,flip:3.4,toss:4.5,skewer:3.95,season:4.1,sniff:3.55,smoke:4.45,snack:4.85,sauce:4.9,dance:3.8}),{smoothstep:go,lerp:XE,clamp:Nl}=be,{sin:Qt,cos:z0,PI:Wr}=Math,qr=s=>4*s*(1-s),ti=(s,e,t,n,i)=>go(s,e,t)-go(s,n,i);function G0(s){return yi(s,Ol,V0,1.03,-.46,1.61)}function Nv(s){let e=c=>s.getObjectByName(c),t=new Pe,n=e("Eye_\u2022_smiling_wink");s.add(t),t.position.set(.305,.815,.59),t.attach(e("Eye_\u2022_dark_amber")),t.attach(e("Eye_\u2022_catchlight"));let i=t.clone();i.position.x*=-1,i.scale.x=-1;let r=n.clone();r.position.x*=-1,r.scale.x*=-1,s.add(i,r);let a=["Left","Right"].map((c,l)=>{let h=new Pe;return h.position.set(l?.795:-.795,1.187,.08),s.add(h),h.attach(e(c+"_ear_\u2022_drooping_flap")),h}),o=new Pe;return o.position.set(0,.267,.78),s.add(o),o.attach(e("Smile_\u2022_tongue")),o.attach(e("Tongue_\u2022_center_crease")),(c,l,h,u,f,d)=>{t.visible=!l,i.visible=!l&&!d,n.visible=!i.visible,r.visible=!t.visible,t.scale.y=i.scale.y=1-.95*c+.19*h,o.scale.y=1+.45*f,a[0].rotation.z=-u,a[1].rotation.z=u}}function H0(s,e,t){let n=e.position.clone(),i=t.length();t.normalize();let r=new F;return a=>{s.localToWorld(r.copy(a)),e.parent.worldToLocal(r).sub(n);let o=r.length(),c=Nl(o/i,.88,1.13);r.normalize(),e.position.copy(n).addScaledVector(r,Nl(o-i*c,0,.225)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,r)}}function Ov(s){let e=new Pe;e.name="Terrimisu at the garden cookout",e.position.copy(Ol),e.rotation.y=V0;let t=R=>s.getObjectByName(R),n=t("Terrimisu"),i=t("Head_\u2022_rotate_here"),r=t("Tail_\u2022_wag_pivot"),a=t("Chef_hat_\u2022_tilt"),o=a.rotation.z,c=Nv(i),l=H0(e,t("Shoulder_\u2022_apron_paw"),new F(-.127,-.274,.501)),h=H0(e,t("Shoulder_\u2022_crumb_shake"),new F(.54,.128,.32)),u=["L","R"].map(R=>t("Standing_paw_"+R));for(let R of u)s.attach(R);for(let R=1;R<=3;R++)t("Breadcrumb_"+R).visible=!1;s.traverse(R=>{R.isMesh&&(R.material.toneMapped=!1)}),s.scale.setScalar(.55),e.add(s);let f=new Oe(new Rn(1,28),new Qe({color:3680532,transparent:!0,opacity:.31,depthWrite:!1}));f.rotation.x=-Wr/2,f.scale.set(.944,.865,1),f.position.set(0,.006,.75),e.add(f);let{spatula:d,patty:m,kebab:x,sausage:g,shaker:p,sauce:y,stream:b,glaze:_,particles:S}=B0(e),M=new F,A=new F,C=new F,E=new F,v=u[0].position.y;function w(R,T,I=0,N=0){let O=(me,ce,De,Ke,bt)=>T===me?ti(I,ce,De,Ke,bt):0,L=Qt(2.83*R),z=O("wave",.095,.88,2.44,3.33),V=O("wave",.71,1.09,2.29,2.65),W=T==="flip"||T==="toss",Y=T==="toss",q=1.03,ie=Y?2.4:1.84,ye=W?Nl((I-q)/(ie-q),0,1):0,X=qr(ye),Q=W?ti(I,.09,.71,.74,1.01):0,le=W?ti(I,.72,q,ie,ie+.53):0,de=W?ti(I,ie-.05,ie+.18,ie+.23,ie+.63):0,he=O("toss",1.48,2.34,2.55,3.26),we=Y?qr(Nl((I-1.92)/.71,0,1)):0,Ue=O("skewer",.61,1.24,2.64,3.37),ve=T==="skewer"?go(I,1.12,2.81):0,se=O("season",.58,1.44,2.69,3.51),U=O("season",1.35,1.55,2.53,2.76),j=O("sauce",.64,1.46,3.46,4.27),te=O("sauce",1.42,1.64,3.22,3.48),K=O("sniff",0,.82,2.14,3.05),ee=K*(.5+.5*Qt(13*I)),ge=O("sniff",1.94,2.45,2.84,3.54),fe=O("smoke",.12,1.37,2.04,3.5),pe=O("smoke",1.09,1.35,2.07,2.54),k=O("smoke",1.84,2.27,3.51,4.36),D=O("snack",0,.3,.88,1.39),G=O("snack",1.39,2.11,3.55,4.24),ne=O("snack",2.02,2.22,2.38,2.63),oe=O("snack",2.42,2.67,3.25,3.73),$=O("dance",0,.55,3.13,3.8),Me=$*Qt(8*I),_e=$*Me*Me,ke=Math.max(ge,$,oe,O("flip",2.33,2.66,2.97,3.36),O("toss",3.1,3.47,4,4.48)),Ne=O("toss",2.86,3.21,3.59,4.33),xe=qr(z),Ae=N*z,Be=.075*pe*Qt(15*I),He=O("season",0,.58,3.51,4.1)*(1-se)+O("sauce",0,.64,4.27,4.9)*(1-j),Ie=O("snack",.83,1.39,4.24,4.85)*(1-G),Ge=.144*se+.109*He+.121*Ie+.173*K+.055*ee+.088*Q+.111*de+.068*Ue+.171*j,H=Qt(R*5.4)*.14+.41*(V+ke)*Qt(I*16);s.rotation.y=.84*Ae,s.position.set(-.186*he+.11*Me,.003+.145*we+.076*_e+.038*xe,-.245*z-.104*xe-.104*fe),n.rotation.set(Ge-.126*fe-.069*ge+Be,-.115*se-.106*j-.105*K,.105*he+.12*Me-.074*V-.149*He,"YXZ"),n.position.y=.013*L-.088*Q-.091*de-.082*K-.045*Ne;for(let me=0;me<2;me++){let ce=(me?1:-1)*(xe*Qt(3*Wr*z)+Me);u[me].position.y=v+.132*Math.max(0,ce),u[me].position.z=-.041+.119*ce}r.rotation.set(.22*H,.11+H,.13*Qt(R*3.7)+.24*V+.165*ke);let Se=T==="wave"?N*ti(I,0,.74,2.36,3.18):0;i.rotation.set(.157+.015*L-.232*z-(Y?1.06:.663)*X+.14*ee-.343*ge-.217*fe+Be+.12*de-.185*G+.073*oe*Qt(18*I)-.135*$,Se-s.rotation.y-.205*le+.175*Ue+.168*j+.46*D*Qt(5*I)-.19*fe,.056-.151*V-.127*ge+.127*Me+.12*he+.076*G,"YXZ"),a.rotation.z=o+.079*de+.064*we+.043*Me+Be,c(Math.max(ti(R%3.83,3.43,3.52,3.56,3.68),pe,K*.91),ke>.7,Y?X:0,.045*L+.29*we-.19*de+.093*V*Qt(14*I)+Be,.42*L+.37*$,V>.6);let Ee=Ul+.023+.241*le-.15*X+.066*we+.063*_e;d.position.set(-.188-.238*he,Ee,1.043-.106*le-.058*he),d.rotation.set(.096+.11*Q+.153*X,.453-.291*he,0,"YXZ"),m.position.copy(d.position),m.position.y+=.059+(Y?1.784:.907)*X,m.position.z+=.079*X,m.rotation.set(Wr*(Y?4:2)*ye,.453-.291*he,.255*X),M.set(0,0,-.634).applyQuaternion(d.quaternion).add(d.position),M.lerp(C.set(-.464,.727,.191),Math.max(fe,ge)),A.set(.492,.647+.017*L,.207),Y&&A.lerp(C.set(.618,1.108,.232),X),x.position.set(.202,Ul+.097+.156*Ue,1.036-.057*Ue),x.rotation.z=ve<1?2*Wr*ve:0,T==="skewer"&&A.lerp(C.copy(x.position).setZ(x.position.z-.439),ti(I,0,.61,3.37,3.95)),p.position.set(.84-.656*se,.803+.308*se+.046*U*Qt(I*23)+.185*qr(se),.561+.032*se+.09*qr(se)),p.rotation.set(2.32*se+.17*U*Qt(I*23),-.34*se,.156*se),T==="season"&&A.lerp(C.copy(p.position).setZ(p.position.z-.074),ti(I,0,.61,3.51,4.1)),E.set(0,.113,0).applyQuaternion(p.quaternion).add(p.position),S(R,fe,U,E);let Te=go(I,1.59,3.27);y.position.set(.643-.389*j+.063*te*Qt(6*Wr*Te),.845+.314*j+.147*qr(j),.567+j*(.015+.153*Te)),y.rotation.set(2.184*j,0,.185*j),y.scale.x=1-.128*te*(.58+.42*Qt(I*12)),T==="sauce"&&A.lerp(C.copy(y.position).setZ(y.position.z-.083),ti(I,0,.62,4.27,4.9)),E.set(0,.282,0).applyQuaternion(y.quaternion).add(y.position),b.visible=te>.28,b.scale.y=Math.max(.001,E.y-.929),b.position.copy(E).y-=b.scale.y*.5;for(let[me,ce]of _.entries()){let De=me/(_.length-1);ce.visible=T==="sauce"&&I>=1.59&&De<=Te&&I<4.49,ce.position.set(.203+.063*Qt(6*Wr*De),.936,.81+.153*De),ce.scale.y=.012*(1-go(I,3.55,4.49))}if(g.position.set(-.01+.153*G,.807+.275*G+.063*ne,.65-.125*G),g.rotation.set(0,-.21+.303*G,-.23*G),g.scale.x=1-.399*O("snack",2.28,2.5,4.38,4.85),T==="snack"&&A.lerp(C.copy(g.position).add(P),ti(I,.83,1.39,4.24,4.85)),(k||pe)&&A.lerp(C.set(.326+.203*k*Qt(I*14),1.015+.12*z0(I*14),.474),Math.max(k,pe)),$&&A.lerp(C.set(.579,.982+.18*Me,.221),$),T==="wave"){let me=ti(I,0,.33,3.05,3.45);M.lerp(C.set(-.468,.648,.193).applyQuaternion(s.quaternion).add(s.position),me),A.lerp(C.set(.483+.215*V+.109*V*z0(I*14),.633+V*(.545+.128*Qt(I*14)),.196).applyQuaternion(s.quaternion).add(s.position),me)}l(M),h(A)}let P=new F(.105,.009,-.055);return w(0),{group:e,pose:w}}function W0(s,e,t,n,i,r,a){return vi({name:"Terrimisu",...Ov(s),model:s,height:1.1,reactions:_i(Uv,a)},e,t,n,i,r)}var kl=.65;function q0(s){let e=new ft(1,16,10),t=new rn,n=new xt(1,1,1,20),i=new xt(1,.77,1,18),r=new Map,a=new Pe;function o(P,R,T,I,N,O,L,z,V){r.has(T)||r.set(T,new at({color:T,roughness:.76,toneMapped:!1}));let W=new Oe(R,r.get(T));return W.position.set(I,N,O),W.scale.set(L,z,V),P.add(W),W}function c(P){let R=new Pe;return R.name=P,s.add(R),R}let l=(P,...R)=>o(P,e,...R),h=(...P)=>o(a,t,...P),u=1336158,f=13930576,d=12276768,m=16771002,x=12856381;for(let P of[-1.09,1.09]){for(let R of[.56,1.09])h(8930082,P,.284,R,.125,.6,.125);h(7223323,P,.36,.8,.08,.09,.77);for(let R of[.21,.47])l(a,16763744,P,R,1.156,.021,.021,.012)}h(10375725,0,.46,.57,2.16,.17,.091),h(8929826,0,.16,.81,2.21,.074,.66);for(let P=0;P<4;P++)h(P%2?f:15115876,0,.572,.589+P*.181,2.54,.104,.179);h(15845516,0,.637,.835,1.05,.026,.64);for(let[P,R,T]of[[-.935,.45,16774102],[-1.105,.04,x],[-.77,.04,x],[-.82,.013,x]])h(T,P,.627+(T===x?.003:0),.935,R,.01,.59),h(T,P,.49,1.222+(T===x?.003:0),R,.286,.013);for(let[P,R,T,I]of[[-1.018,.746,.995,.174],[-1.023,.739,.723,.16],[-.56,.32,.86,.25],[-.01,.32,.86,.25]]){l(a,14778663,P,R,T,I,.113,I*.72);for(let N of[-1,0,1])l(a,m,P+N*I*.45,R+.109-.012*Math.abs(N),T,.017,.01,I*.29).rotation.y=.46}function g(P,R,T,I){l(a,14857337,P,R+.25*I,T,.224*I,.297*I,.2*I),o(a,i,15781264,P,R+.54*I,T,.123*I,.156*I,.114*I),o(a,n,u,P,R+.485*I,T,.117*I,.04*I,.113*I),l(a,u,P,R+.258*I,T+.19*I,.102*I,.134*I,.016*I);for(let N=0;N<3;N++)for(let O of[-1,1])l(a,m,P+O*.027*I,R+(.213+.045*N)*I,T+.205*I,.013*I,.033*I,.008*I).rotation.z=O*-.65}g(1.43,.04,.78,1.27),g(.67,.23,.85,.62);for(let P of[.823,1.081])l(a,13071392,P,.704,.989,.121,.083,.12),l(a,m,P,.782,.989,.024,.009,.085).rotation.y=.6;o(a,i,u,.855,.735,.596,.138,.23,.138),o(a,n,16760132,.855,.845,.596,.147,.029,.147),o(a,n,3417639,.855,.861,.596,.118,.005,.118);for(let P=0;P<52;P++)l(a,16773601,.46*Math.sin(P*4.3),kl+.001,.833+.29*Math.cos(P*2.7),.007+.011*(P%3),.002,.012);for(let P of[t,e,n,i]){let R=a.children.filter(I=>I.geometry===P),T=new ut(P,new at({toneMapped:!1}),R.length);R.forEach((I,N)=>{I.updateMatrix(),T.setMatrixAt(N,I.matrix),T.setColorAt(N,I.material.color)}),s.add(T)}let p=l(s,16767629,0,0,0,1,1,1);p.name="Brioche dough";let y=c("Rolling pin");o(y,n,16758880,0,0,0,.063,.456,.063).rotation.z=Math.PI/2;for(let P of[-1,1])l(y,8468245,P*.303,0,0,.106,.041,.041),o(y,n,14447399,P*.206,0,0,.064,.021,.064).rotation.z=Math.PI/2;let b=c("Cupcake");o(b,i,825232,0,.064,0,.117,.128,.117),l(b,14647595,0,.131,0,.122,.063,.122);let _=c("Piping bag");o(_,new xt(.116,.018,.32,16),16772554,0,.205,0,1,1,1),o(_,i,6715772,0,.032,0,.026,.064,.026),o(_,n,x,0,.36,0,.099,.036,.099),l(_,16755639,0,.403,0,.083,.055,.083);let S=[];for(let P=0;P<=48;P++){let R=P/48,T=.088*(1-R);S.push(new F(T*Math.cos(15*R),.197+.132*R,T*Math.sin(15*R)))}let M=o(b,new Ui(new Ts(S),64,.041,8),16739214,0,0,0,1,1,1),A=c("Chocolate chip cookie"),C=new Pe;A.add(C);for(let[P,R,T]of[[C,-.54,1.08],[A,.54,2*Math.PI-1.08]])o(P,new xt(.116,.116,.038,24,1,!1,R,T),14123570,0,0,0,1,1,1);for(let P=0;P<8;P++)l(P===0?C:A,5579544,.076*Math.sin(P*.785),.02,.076*Math.cos(P*.785),.014,.009,.014);l(A,5579544,.013,.02,-.008,.014,.01,.014);let E=new ut(e,new Qe({color:16774874,transparent:!0,opacity:.7,depthWrite:!1}),36);E.name="Flour puff",s.add(E);let v=new $e;function w(P,R,T){if(E.visible=R>0&&R<1,!E.visible)return;E.material.opacity=.8*(1-R*R);let I=T*R*(2-R);for(let N=0;N<E.count;N++){let O=2.4*N,L=(N%9+1)/9;v.position.copy(P),v.position.x+=I*L*Math.sin(O),v.position.y+=I*(.48+L*Math.cos(O))-.23*R*R,v.position.z+=I*(.42+.37*Math.sin(N*7)),v.scale.setScalar(T*(.018+.024*(N%4))*(1+.6*R)),v.updateMatrix(),E.setMatrixAt(N,v.matrix)}E.instanceMatrix.needsUpdate=!0,E.computeBoundingSphere()}return{dough:p,pin:y,cake:b,bag:_,spiral:S,frosting:M,cookie:A,wedge:C,puff:w}}var zl=new F(-14.45,.112,16.47),j0=.51,kv=Object.freeze({wave:3.45,knead:4.35,roll:4.9,toss:3.55,hat:5.55,sneeze:3.6,decorate:5.4,snack:4.4,rise:4.6,nap:6.1}),{smoothstep:xo,lerp:ZE,clamp:Bl}=be,{sin:In,cos:X0,PI:gf}=Math,ni=s=>4*s*(1-s),Hn=(s,e,t,n,i)=>xo(s,e,t)-xo(s,n,i);function K0(s){return yi(s,zl,j0,1.52,-.4,1.23)}function Bv(s,e){let t=s.getObjectByName("Paw_\u2022_waving_shoulder");s.getObjectByName("Paw_\u2022_far_shoulder").visible=!1;let n=[t,t.clone()];return n[1].name="Baking shoulder",e.add(n[1]),n.map((i,r)=>{let a=r===0?-1:1,o=new F(a*.66,1.41,.04),c=new F(a*.744,.24,0),l=c.length();c.normalize();let h=new F,u=new Oe(new ft(1,12,8),new at({color:16773074,toneMapped:!1}));return u.position.set(-.814,.327,.108),i.add(u),(f,d=0)=>{h.copy(f).applyMatrix4(s.parent.matrixWorld),e.worldToLocal(h).sub(o);let m=h.length(),x=Bl(m/l,.78,1.12);h.normalize(),i.position.copy(o).addScaledVector(h,Bl(m-l*x,0,.22)),i.quaternion.setFromUnitVectors(c,h),i.scale.set(-a*x,x,x),u.visible=d>0,u.scale.set(.153*d,.114*d,.097*d)}})}function zv(s,e){let t=[-1,1].map(i=>{let r=["warm_sclera","espresso","glint"].map(l=>s.getObjectByName("Eye_\u2022_"+l+"_"+i)),a=new Pe;e.add(a),a.position.set(.38*i,.154,.697);for(let l of r)a.attach(l);let o=new li(new F(-.1,0,.031*i),new F(0,.126,.022),new F(.1,0,-.031*i)),c=new Oe(new Ui(o,12,.024,6),new Qe({color:16772820}));return c.position.copy(a.position),c.position.z+=.034,e.add(c),{lid:a,happy:c}}),n=new Oe(new ft(1,14,10),new Qe({color:5709861}));return n.position.set(0,-.304,.733),e.add(n),(i,r,a,o)=>{for(let{lid:c,happy:l}of t)c.visible=r<.72,c.scale.y=1-.96*i+.15*a,l.visible=!c.visible;n.visible=o>.015,n.scale.set(.076*o,.097*o,.037*o)}}function Hv(s){let e=new Pe;e.name="Pandacotta at the bakery",e.position.copy(zl),e.rotation.y=j0;let t=s.getObjectByName("Pandacotta"),n=s.getObjectByName("Head_\u2022_rotate_here"),i=s.getObjectByName("Chef_hat_\u2022_tilt"),r=i.rotation.z,a=[-1,1].map(w=>s.getObjectByName("Slipper_paw_"+w));for(let w of a)s.attach(w);let[o,c]=Bv(s,t),l=zv(s,n);s.traverse(w=>{w.isMesh&&(w.material.toneMapped=!1)}),s.scale.setScalar(.57),e.add(s);let{dough:h,pin:u,cake:f,bag:d,spiral:m,frosting:x,cookie:g,wedge:p,puff:y}=q0(e),b=new F,_=new F,S=new F,M=new F,A=new F,C=new Oe(new Rn(1,28),new Qe({color:3744277,transparent:!0,opacity:.31,depthWrite:!1}));C.rotation.x=-gf/2,C.scale.set(1.34,.57,1),C.position.set(0,.009,.66),e.add(C);function E(w,P,R=0,T=0){let I=(H,Se,Ee,Te,me)=>P===H?Hn(R,Se,Ee,Te,me):0,N=In(2.9*w),O=I("wave",.16,.91,2.45,3.32),L=I("wave",.64,1.1,2.23,2.72),z=ni(O),V=I("knead",0,.55,3.74,4.35),W=V*(.5-.5*X0(8*R)),Y=I("roll",.56,1.28,3.61,4.38),q=Y*In((R-1.28)*5.4),ie=P==="toss"||P==="hat",ye=P==="hat",X=1.14,Q=ye?4.35:2.28,le=ie?Hn(R,0,.62,Q+.54,Q+1.16):0,de=ie?Hn(R,.25,.77,.79,1.12):0,he=ie?Hn(R,.79,X,Q,Q+.34):0,we=ie?Hn(R,1.11,1.42,ye?1.49:1.84,ye?2.04:2.28):0,Ue=ie?Hn(R,Q-.06,Q+.2,Q+.22,Q+.67):0,ve=I("hat",2.05,2.22,2.25,2.61),se=I("hat",2.06,2.27,3.52,3.86),U=I("hat",3.1,3.6,3.65,4.2),j=I("sneeze",.04,1.19,1.34,1.64),te=I("sneeze",1.36,1.61,1.66,2.21),K=I("decorate",.56,1.37,3.98,4.92),ee=I("decorate",1.37,1.67,3.69,4.03),ge=I("snack",.54,1.32,3.12,3.85),fe=I("snack",1.21,1.52,1.61,1.94),pe=I("snack",1.61,1.88,2.92,3.26),k=I("rise",.36,2.57,3.12,3.81),D=I("rise",3.16,3.54,3.57,4.24),G=I("nap",.23,1.55,4.67,5.55),ne=I("nap",4.87,5.4,5.59,6.1),oe=Math.max(se,D,k*.93,ne,ve),$=Math.max(L,pe,I("toss",2.59,2.87,3.05,3.51),I("decorate",3.8,4.12,4.5,4.95)),Me=I("nap",.04,.42,.68,1.19),_e=O*T,ke=.006*N-.036*W-.038*de-.061*Ue-.055*ve-.043*te-.093*G;s.position.set(0,.01+.045*z+.04*we+.087*ni(D),-.205*O-.099*z-.091*k),s.rotation.y=.83*_e;for(let H=0;H<2;H++){let Se=z*In(3*gf*O)*(H?1:-1);a[H].position.y=.16+.14*Math.max(0,Se),a[H].position.z=.17+.095*Se}t.position.set(.058*K-.053*V*In(4*R),ke,.036*W+.063*G+.047*q);let Ne=.055*V+.05*Y+.08*de+.087*te+.127*G-.081*j-.075*k;t.rotation.set(Ne,.1*K-.08*ge,.044*V*In(4*R)-.047*L,"YXZ");let xe=P==="wave"?T*Hn(R,0,.74,2.36,3.2):0;n.rotation.set(.105+.018*N+.058*W+.046*q-.79*we+.39*U-.21*O-.35*j+.46*te+.135*G-.27*ne-.23*ge+.04*pe*In(17*R)-.14*k,xe-s.rotation.y+.21*K-.22*ge+.15*se*In(7*R),.047-.166*L+.216*G+.09*pe-.083*se+.038*j*In(18*R),"YXZ"),i.rotation.z=r+.076*ve+.08*te+.034*W+.045*z,l(Math.max(Hn(w%3.86,3.5,3.58,3.62,3.73),G,te,ve),$,oe,Math.max(oe,te,Me,fe,.5*pe*(.5+.5*In(17*R))));let Ae=.29*W+.56*Y+.19*de+.23*Ue,Be=.199*(1+.52*Ae)+.212*k,He=.119*(1-Ae)+.246*k;if(h.scale.set(Be,He,Be*.88),h.position.set(.028*V*In(4*R),kl+He,.755-.085*V-.123*le+.111*G),h.rotation.set(0,0,0),b.set(-.326,.817+.012*N,.433),_.set(.326,.817-.012*N,.433),V)for(let[H,Se]of[[b,-1],[_,1]]){let Ee=.5+.5*In(4*R)*Se;H.lerp(S.set(.149*Se,.947-.095*Ee,.543+.088*Ee),V)}if(u.position.set(-.706*(1-Y),.707+.085*Y+.151*ni(Y),.815-.12*Y+.086*q),u.rotation.set(0,-1.57*(1-Y),0),u.rotateX(-1.81*q),P==="roll"&&(b.lerp(S.set(-.299,0,0).applyQuaternion(u.quaternion).add(u.position).setY(u.position.y+.054),Hn(R,0,.57,4.38,4.9)),_.lerp(S.set(.299,0,0).applyQuaternion(u.quaternion).add(u.position).setY(u.position.y+.054),Hn(R,.77,1.3,3.6,4.1))),ie){let H=Bl((R-X)/((ye?2.08:Q)-X),0,1),Se=ye?Bl((R-3.61)/(Q-3.61),0,1):0,Ee=he*(1-se),Te=.548+.044*Ee-.024*de;for(let[me,ce]of[[b,-1],[_,1]])me.lerp(S.set(ce*(.178+.16*we+.24*se),.822+.204*Ee+.054*we-.038*Ue,Te),le);if(h.position.y+=.268*he,h.position.z+=.029*he,ye&&R>=X&&R<Q){A.set(-.047,1.051,.018),i.localToWorld(A),e.worldToLocal(A),R<2.04&&A.lerp(S.set(-.128,2.25,.128),1-xo(R,1.92,2.04));let me=H*(1-Se);h.position.lerp(A,me),h.position.y+=1.025*ni(H)+.224*ni(Se),h.position.z+=.255*ni(H)+.245*ni(Se),h.scale.set(.199+.236*se,.119-.029*se,.18+.193*se),h.rotation.x=.34*U}else h.position.y+=1.006*ni(H),h.position.z+=.096*ni(H);h.rotation.z=.37*In(2*gf*H)*ni(H)}if(k||D||te)for(let[H,Se]of[[b,-1],[_,1]])H.lerp(S.set(Se*.681,1.013,.19),Math.max(k,D,te));let Ie=P==="decorate"?xo(R,1.64,3.73):0;f.position.set(.567,kl,.625);let Ge=Ie*(m.length-1);d.position.copy(m[Math.floor(Ge)]).lerp(m[Math.ceil(Ge)],Ge%1).add(f.position),d.position.y+=.08*(1-ee),d.position.lerp(S.set(.855,.722,.596),1-K),d.position.y+=.148*ni(K),d.rotation.z=.52-.42*K,x.visible=Ie>0&&R<5.33,x.scale.setScalar(1-xo(R,4.89,5.33)),x.geometry.setDrawRange(0,Math.round(Ie*64)*8*6),P==="decorate"&&(_.lerp(S.set(0,.18,0).applyQuaternion(d.quaternion).add(d.position),Hn(R,0,.64,4.83,5.4)),b.lerp(S.set(.157,.814,.489),K)),g.position.set(-.514+.424*ge,.676+.258*ge+.052*fe,.614-.128*ge),g.rotation.x=1.07*ge,p.visible=P!=="snack"||R<1.55||R>3.79,P==="snack"&&b.lerp(S.copy(g.position).add(v),Hn(R,0,.53,3.84,4.4)),P==="nap"&&(b.lerp(S.set(-.254,.793,.54),G),_.lerp(S.set(.254,.793,.54),G)),P==="wave"&&(b.lerp(S.set(-.785+.087*X0(14*R),1.144+.124*In(14*R),.17),L),_.lerp(S.set(.507,.63,.127),O)),e.updateWorldMatrix(!0,!1),O&&(b.applyQuaternion(s.quaternion).add(s.position),_.applyQuaternion(s.quaternion).add(s.position)),o(b,I("wave",.1,.48,1.24,1.51)),c(_),L?(M.set(-.79,1.026,.17).applyQuaternion(s.quaternion).add(s.position),y(M,(R-1.23)/1.04,.48)):(M.set(0,.849,.692),y(M,P==="sneeze"?(R-1.52)/1.36:P==="rise"?(R-3.4)/.91:0,.753))}let v=new F(-.06,.085,-.049);return E(0),{group:e,pose:E}}function Y0(s,e,t,n,i,r,a){return vi({name:"Pandacotta",...Hv(s),model:s,height:1.12,reactions:_i(kv,a)},e,t,n,i,r)}function J0(s){let e=new ft(1,14,10),t=new rn,n=new xt(1,.78,1,16),i=new xt(1,1,1,16),r=new Map;function a(v,w,P,R,T,I,N,O,L){r.has(P)||r.set(P,new at({color:P,roughness:.72,toneMapped:!1}));let z=new Oe(w,r.get(P));return z.position.set(R,T,I),z.scale.set(N,O,L),v.add(z),z}let o=(v,...w)=>a(v,e,...w);function c(v){let w=new Pe;return w.name=v,s.add(w),w}let l=new Pe;function h(v,w,P,R,T,I=6){for(let N=0;N<I;N++){let O=N*2.4;o(v,[5342512,9617202,3240773][N%3],w+.42*T*Math.sin(O),P+T*(.36+.12*(N%3)),R+.42*T*Math.cos(O),.27*T,.8*T,.13*T).rotation.set(1.1-N%3*.28,O,0,"YXZ")}}function u(v,w,P,R,T){o(v,16201492,w,P,R,T,T*.92,T);for(let I=0;I<3;I++)o(v,4484129,w,P+T*.87,R,T*.16,T*.11,T*.64).rotation.y=I*1.05}a(l,t,5781286,0,.115,.86,2.44,.25,.55);for(let v of[-1,1]){for(let w of[.058,.188]){let P=w<.1?10048298:12876351;a(l,t,P,0,w,.86+v*.29,2.54,.124,.055),a(l,t,P,v*1.242,w,.86,.055,.124,.57)}for(let w of[.56,1.16]){a(l,t,14654805,v*1.22,.14,w,.1,.32,.085);for(let P of[.06,.19])o(l,6636338,v*1.22,P,w+.043,.013,.013,.006)}for(let w=0;w<3;w++){let P=v*(.55+w*.25);h(l,P,.25,.82+.06*(w%2),.17+.04*w,8),o(l,w===1?13642580:16347930,P,.248,.82+.06*(w%2),.095,.073,.09)}}for(let v=0;v<38;v++)o(l,v%2?7948842:4597787,Math.sin(v*13)*1.12,.24,.85+.235*Math.cos(v*3.7),.043,.015,.035);for(let v of[-1,1]){let w=v*1.03;if(a(l,n,11883819,w,.175,0,.24,.37,.24),a(l,i,14185541,w,.334,0,.26,.083,.26),a(l,i,5516321,w,.375,0,.23,.012,.23),h(l,w,.39,0,.26,9),v>0){a(l,i,10844222,w,.83,0,.025,.93,.025);for(let P=0;P<3;P++)h(l,w,.57+P*.21,0,.23),u(l,w+(P%2?.17:-.12),.59+P*.19,.13,.104);a(l,i,5603894,.85,.646,.232,.023,.46,.023).rotation.z=.82}else for(let P=-1;P<=1;P++){let R=.97-.18*Math.abs(P)+.065*P;a(l,i,4751664,w+P*.14,(R+.4)/2,0,.016,R-.4,.016);for(let T=0;T<8;T++)o(l,P?16747782:16762130,w+P*.14+.067*Math.cos(T*.785),R+.067*Math.sin(T*.785),0,.045,.046,.028);o(l,8860689,w+P*.14,R,.017,.05,.05,.035)}}for(let v of[e,t,n,i]){let w=l.children.filter(R=>R.geometry===v),P=new ut(v,new at({toneMapped:!1}),w.length);w.forEach((R,T)=>{R.updateMatrix(),P.setMatrixAt(T,R.matrix),P.setColorAt(T,R.material.color)}),s.add(P)}let f=c("Watering can"),d=1478023,m=16758850;a(f,i,d,0,-.316,0,.174,.28,.174);for(let v of[-.44,-.18])a(f,i,m,0,v,0,.179,.024,.179);a(f,i,1264973,0,-.165,0,.147,.014,.147),a(f,new hi(.17,.026,8,18,Math.PI),d,0,-.17,0,1,1,1),a(f,n,d,0,-.213,.286,.046,.43,.071).rotation.x=.92,a(f,n,m,0,-.082,.466,.093,.102,.093).rotation.x=1.16;let x=Array.from({length:18},()=>o(s,4706047,0,0,0,.014,.032,.014)),g=c("Giant carrot"),p=a(g,new xt(.145,.016,.56,18),16013317,0,-.33,0,1,1,1);p.rotation.z=-.06,o(g,16737800,0,-.053,0,.146,.088,.146);for(let v=0;v<3;v++)o(g,13128211,(v%2-.5)*.054,-.14-v*.116,.12-.027*v,.052,.009,.009);h(g,0,0,0,.19);let y=c("Stubborn turnip");o(y,16773076,0,-.146,0,.179,.174,.175),o(y,12729995,0,-.069,0,.173,.097,.169),a(y,new xt(.05,.006,.15,12),16773076,0,-.34,0,1,1,1),h(y,0,0,0,.185);let b=c("Ripe tomato");u(b,0,0,0,.134);let _=c("Garden butterfly");o(_,4533059,0,0,0,.018,.079,.019);let S=[-1,1].map(v=>{let w=new Pe;return _.add(w),o(w,7160258,v*.069,.041,0,.081,.061,.014).rotation.z=.68*v,o(w,14779391,v*.061,-.039,0,.052,.044,.012),o(w,16770453,v*.092,.056,.012,.021,.021,.006),w}),M=c("Worm");M.position.set(.03,.24,.93);let A=Array.from({length:9},(v,w)=>o(M,16087159,0,.026*w,0,.034,.035,.034)),C=A.at(-1);for(let v of[-1,1])o(C,4268850,.57*v,.3,.72,.145,.18,.16);let E=Array.from({length:10},()=>o(s,7619112,0,0,0,.027,.022,.018));return{can:f,drops:x,carrot:g,turnip:y,fruit:b,butterfly:_,wings:S,worm:M,segments:A,dirt:E}}var Wl=new F(7,.164,11.8),Vv=Object.freeze({wave:3.3,water:4.7,carrot:4.8,butterfly:4.9,tomato:4.4,turnip:5.2,shake:2.9,stretch:3.8,worm:3.7,nap:6.6}),{smoothstep:bf,lerp:Q0,clamp:Gl}=be,{sin:It,cos:Hl,PI:xf}=Math,em=.27;function tm(s){return yi(s,Wl,em,1.29,-.43,1.2)}var Z0=(s,e,t,n,i)=>bf(s,e,t)-bf(s,n,i),Vl=s=>4*s*(1-s);function Xr(s,e,t,n,...i){let r=new Pe;s.add(r),r.position.set(e,t,n);for(let a of i)r.attach(a);return r}function $0(s,e,t){let n=new F(.34*e,-.52,.25),i=n.length();n.normalize();let r=new F,a=new Pt,o=s.position.clone();return(c,l,h,u)=>{if(s.rotation.set(-l,0,e*c,"ZXY"),s.position.copy(o),s.scale.setScalar(1),!u)return;r.copy(h),t.localToWorld(r),s.parent.worldToLocal(r).sub(s.position),s.scale.setScalar(Q0(1,Gl(r.length()/i,.92,1.12),u));let f=Gl(r.length()-i*s.scale.x,0,.18);s.position.addScaledVector(r.normalize(),f*u),a.setFromUnitVectors(n,r),s.quaternion.slerp(a,u)}}function Gv(s){let e=new Pe;e.name="Cattatouille at the farmers\u2019 market",e.position.copy(Wl),e.rotation.y=em;let t=R=>s.getObjectByName(R),n=t("Head_\u2022_rotate_here"),i=t("Chef_hat_\u2022_tilt"),r=i.rotation.z,a=Xr(t("Body_and_clothing"),.32,.56,-.36,t("Tail_\u2022_curled_and_ringed")),o=[Xr(s,-.41,.22,.15,t("Hind_paw_-1"),t("Toe_seam"),t("Toe_seam001")),Xr(s,.41,.22,.15,t("Hind_paw_1"),t("Toe_seam002"),t("Toe_seam003"))],c=Xr(s,0,.64,0,t("Cattatouille")),l=[Xr(n,-.66,.48,0,t("Ear_\u2022_left")),Xr(n,.66,.48,0,t("Ear_\u2022_right"))],h=[-1,1].map(R=>{let T=t("Eye_"+R),I=t("Eye_\u2022_catchlight"+(R===1?"001":"")),N=new li(new F(-.088,0,R*.027),new F(0,.118,.018),new F(.088,0,-R*.027)),O=new Oe(new Ui(N,10,.018,6),new Qe({color:3548451}));return O.position.copy(T.position),O.position.z+=.025,n.add(O),{eye:T,light:I,happy:O,scale:T.scale.clone()}}),u=new Oe(new ft(1,14,10),new Qe({color:7023656}));u.position.set(0,-.224,.754),n.add(u);let f=$0(t("Foreleg_pivot_L"),-1,e),d=$0(t("Foreleg_pivot_R"),1,e);s.traverse(R=>{R.isMesh&&(R.material.toneMapped=!1)}),s.scale.setScalar(.5),e.add(s);let m=new Oe(new Rn(1,32),new Qe({color:3481868,transparent:!0,opacity:.4,depthWrite:!1}));m.rotation.x=-xf/2,m.position.y=.006,e.add(m);let{can:x,drops:g,carrot:p,turnip:y,fruit:b,butterfly:_,wings:S,worm:M,segments:A,dirt:C}=J0(e),E=new F,v=new F,w=new F;function P(R,T,I=0,N=0){let O=I,L=(tt,Lt,Dt,Js,Ei)=>T===tt?Z0(O,Lt,Dt,Js,Ei):0,z=It(R*2.7),V=L("wave",.12,.91,2.34,3.19),W=L("wave",.69,1.12,2.15,2.57),Y=V*N,q=Vl(V),ie=L("water",.55,1.38,3.42,4.2),ye=L("water",1.36,1.94,2.91,3.44),X=L("water",0,.54,4.21,4.7),Q=L("carrot",1,1.58,3.12,4.17),le=L("turnip",.7,1.1,1.94,2.23),de=L("turnip",1.98,2.54,3.45,4.74),he=L("carrot",0,.67,4.17,4.8)+L("turnip",0,.64,2.11,2.38),we=L("tomato",.54,1.4,2.98,3.84),Ue=L("tomato",1.35,1.7,2.28,2.54),ve=Ue*(.5+.5*It(17*O)),se=L("tomato",2.37,2.61,2.83,3.23)*It((O-2.45)*12),U=L("butterfly",0,.63,3.79,4.9),j=L("butterfly",.73,1.21,2.83,3.72),te=L("butterfly",1,1.38,1.63,2.1)+L("butterfly",2.15,2.54,2.72,3.11),K=L("shake",.2,.65,2.14,2.81),ee=L("stretch",.45,1.39,2.33,3.49),ge=L("stretch",1.12,1.71,2.08,2.86),fe=L("worm",.27,.94,1.27,1.68)+L("worm",2.45,2.93,3.21,3.68)*.51,pe=L("worm",1.28,1.56,1.95,2.64),k=L("nap",.25,1.46,5.24,6.31),D=L("nap",.71,1.21,5.19,5.64),G=L("nap",5.32,5.76,5.84,6.6),ne=T==="worm"?Vl(Gl((O-1.43)/.71,0,1)):0,oe=T==="butterfly"?Vl(Gl((O-2.23)/.63,0,1)):0,$=.35*ne+.18*oe,Me=L("worm",1.22,1.42,1.43,1.55)+L("worm",2.05,2.19,2.23,2.48)+L("stretch",0,.34,.45,.97)+L("butterfly",1.86,2.17,2.22,2.41),_e=le*It(O*19),ke=he*(1-Q)+.74*fe,Ne=j*It(3*O-2.25),xe=L("carrot",1.65,2,2.81,3.18),Ae=.56*ke+.24*X*(1-ie)-.18*ee-.05*Q-.15*pe-.99*de+.18*k+.15*Me-.15*le+.038*_e;s.position.set(.29*Ne,$+.042*q,-.17*pe-.18*de),s.rotation.y=.84*Y;let Be=k+de;c.position.y=.64-Math.min(.18,.17*ke+.17*Me)-.155*Be+.07*ee+.018*z,c.position.z=.34*ke+.1*we+.16*ie+.13*Q,c.rotation.set(Ae,.14*we-.13*X,.066*W-.1*Ne+.05*K*It(13*O)+.14*k,"YXZ");for(let tt=0;tt<2;tt++){let Lt=2*tt-1,Dt=q*It(V*xf*3)*Lt;o[tt].position.set(Lt*.41,.22+.14*Math.max(0,Dt)+.086*Be,.15+.45*Be+.08*Dt),o[tt].rotation.x=-.85*Be-.26*ne,l[tt].rotation.z=Lt*(.085+.06*It(R*2.2+tt)-.29*V+.27*k+.19*le-.2*pe)}a.position.y=.56+.18*de,a.rotation.set(.16*It(3*R),.29*It(R*2.4)*(1-de)+.28*W*It(13*O),.09*It(R*2.7)+.18*de+.25*W*It(11*O)-.14*k+.18*pe),m.position.x=s.position.x,m.position.z=s.position.z-.2*Be,m.scale.set(.48-$*.28,.31+.22*Be,1),m.material.opacity=.43-$*.66;let He=T==="wave"?N*L("wave",0,.74,2.3,3.05):0,Ie=U*It(3*O-2.25),Ge=.13+.025*z+.16*fe-.29*V-.31*ee-.17*pe+.37*de+.22*k-.28*G-.31*U-.18*we+.088*ve+.14*se+.22*Q;n.rotation.set(Ge,He-s.rotation.y+.42*Ie-.17*Q+.12*we,-.15*W+.17*xe+.13*fe+.21*k+.078*K*It(13*O),"YXZ"),i.rotation.z=r+.055*It(R*3)*(.3+K)+.13*de-.12*ne;let H=Math.max(W,xe,ee,Ue),Se=Math.max(Z0(R%3.54,3.21,3.3,3.34,3.45),D,.86*le);for(let{eye:tt,light:Lt,happy:Dt,scale:Js}of h)Dt.visible=H>.74,tt.visible=!Dt.visible,Lt.visible=tt.visible&&Se<.35,tt.scale.copy(Js),tt.scale.y*=1-.92*Se+.22*(pe+G);let Ee=Math.max(ge,pe,L("carrot",1.32,1.52,1.74,2.03),de*.69);u.visible=Ee>.03,u.scale.set(.083*Ee,.113*Ee,.044*Ee),x.position.set(-.59+.027*ie,.46+.47*ie,.25+.15*ie),x.rotation.set(.67*ye,.22*ye*It(4*O),-.09*ie),v.set(0,-.065,.51).applyQuaternion(x.quaternion).add(x.position),g.forEach((tt,Lt)=>{let Dt=(O*2.7+Lt*.29)%1;tt.visible=T==="water"&&O-Dt/2.7>1.72&&O-Dt/2.7<3.09,tt.position.copy(v),tt.position.x+=(Lt%3-1)*(.02+.07*Dt),tt.position.y=Q0(v.y,.28,Dt*Dt),tt.position.z+=.22*Dt}),p.position.set(-.22-.21*Q,.31+.79*Q,.76-.05*Q),p.rotation.z=-.53*Q+.063*L("carrot",.55,.81,1.05,1.29)*It(O*21);let Te=L("turnip",1.98,2.32,2.35,3.04);y.position.set(.21+.09*Te,.33+.86*Te+.03*le,.77+.1*Te);let me=T==="turnip"&&O>1.98&&O<3.04?bf(O,1.98,3.04):0;y.rotation.z=.065*_e+2*xf*me;let ce=T==="carrot"?Q:Te;C.forEach((tt,Lt)=>{let Dt=(O-(T==="turnip"?2.08:T==="carrot"?1.17:.57)-Lt*.022)/.62;tt.visible=(ce>0||K>0)&&Dt>=0&&Dt<1,tt.position.set((K?Lt%2?-.48:.48:T==="turnip"?.21:-.22)+.36*Dt*Hl(Lt*4),.25+(K?.56*(1-Dt):0)+Vl(Dt)*(.14+.12*(Lt%3)),.73+.27*Dt*It(Lt*4))}),b.position.set(.69-.56*we,.53+.495*we+.021*ve,.3+.175*we),_.visible=U>0,_.scale.setScalar(U),_.position.set(1.17*It(O*3-2.25),1.59+.29*Hl(O*5),.66+.22*Hl(O*3)),_.rotation.z=.42*Hl(3*O),S.forEach((tt,Lt)=>tt.rotation.y=(Lt?1:-1)*(.72+.68*It(32*O)));let De=L("worm",.17,1.15,2.57,3.26);M.visible=De>0,M.scale.setScalar(De),A.forEach((tt,Lt)=>tt.position.x=.011*Lt*It(O*7-Lt*.22));let Ke=X+he+L("tomato",.89,1.39,2.96,3.53),bt=he*(1-Q)+L("tomato",0,.54,3.85,4.39);X?E.copy(x.position):he?E.copy(T==="carrot"?p.position:y.position).y+=.084:E.copy(b.position).y-=.061;let ct=.14*z+.75*de+.83*pe+.32*K+1.95*ee,en=.07+k*.68+.64*K+.46*pe+.37*de;f(ct+te*1.3+.42*K*It(23*O),en+.48*te,w.copy(E).setX(E.x-.08*he*(1-Q)-.117*we),Ke),d(ct+W*(1.88+.36*It(14*O))+.76*xe+te*1.5-.42*K*It(23*O),en+.58*te+.2*W,w.copy(E).setX(E.x+.08*he+.117*we),bt)}return P(0,void 0,0),{group:e,pose:P}}function nm(s,e,t,n,i,r,a){return vi({name:"Cattatouille",...Gv(s),model:s,height:1,reactions:_i(Vv,a)},e,t,n,i,r)}var _f=new F(60.44,.924,-29.08),Kr=-.074,ql=Object.freeze({wave:3,catch:3.4,quiet:2.45,plunge:6.9,boot:3.9,sneeze:2.8,dance:3.1,whistle:3.45,butterfly:4.6,kiss:2.65}),{smoothstep:qs,clamp:jr,lerp:yf}=be,qi=s=>4*s*(1-s),Et=(s,e,t,n,i)=>qs(s,e,t)-qs(s,n,i),Wv=new F(0,0,1);function ii(s,e,t){let n=new Oe(e,new at({color:t,roughness:.68}));return s.add(n),n}function Gt(s,e,t,n,i,r,a,o){let c=ii(s,new ft(1,16,10),e);return c.position.set(t,n,i),c.scale.set(r,a,o),c}function im(s,e){let t=new Pe;s.add(t),Gt(t,e,0,0,0,.27,.15,.11),Gt(t,16770989,0,-.061,0,.229,.093,.098);for(let n of[-1,1])Gt(t,e,-.29,.053*n,0,.127,.054,.034).rotation.z=-n*.55,Gt(t,16752697,-.04,-.02,.104*n,.09,.043,.016).rotation.z=.45,Gt(t,16774877,.154,.042,.087*n,.05,.05,.026),Gt(t,2564147,.168,.044,.11*n,.026,.029,.014);return t}function qv(s){let e=new Pe;s.add(e);for(let[h,u,f,d,m]of[[-.23,.15,.037,.032,8864297],[.15,1.38,.022,.009,15111486],[-.24,-.2,.041,.041,3420995],[.13,.17,.036,.036,16762729],[.66,.7,.023,.023,4794427],[1.34,1.39,.016,.016,4794427]]){let x=ii(e,new xt(d,f,u-h,12),m);x.rotation.x=Math.PI/2,x.position.z=(h+u)/2}Gt(e,3487053,0,-.066,.045,.042,.075,.075),Gt(e,15903813,.035,-.066,.045,.018,.056,.056);let t=ii(s,new xt(.004,.004,1,6),15657160),n=new Pe;s.add(n),Gt(n,15287341,0,.024,0,.055,.061,.055),Gt(n,16774603,0,-.014,0,.054,.047,.054),Gt(n,5323062,0,.086,0,.01,.046,.01);let i=new F(-.4,.61,.27);ii(s,new xt(.023,.029,.68,8),9589814).position.set(-.42,.3,.5);for(let h of[-1,1]){let u=ii(s,new xt(.014,.018,.155,8),5587002);u.position.set(-.42+h*.045,.685,.5),u.rotation.z=-h*.68}let a=new F,o=new F,c=new F(0,1,0);function l(h,u,f){e.position.lerpVectors(h,i,f),o.subVectors(n.position,e.position);let d=Math.atan2(o.x,Math.max(.25,o.z));e.rotation.set(-yf(u,.32,f),d,0,"YXZ"),a.copy(Wv).applyQuaternion(e.quaternion).multiplyScalar(1.39).add(e.position),o.subVectors(n.position,a),t.position.lerpVectors(a,n.position,.5),t.scale.y=o.length(),t.quaternion.setFromUnitVectors(c,o.normalize())}return{rod:e,line:t,float:n,aim:l}}function Xv(s,e){let t=new Pe;s.add(t),ii(t,new xt(.098,.083,.25,18),14060328).position.y=-.16,ii(t,new xt(.11,.11,.045,18),3694950).position.y=-.05,Gt(t,16100914,0,-.27,.078,.101,.09,.186),Gt(t,3688017,0,-.326,.078,.109,.038,.199);let n=new Pe;s.add(n);let i=new F;n.rotation.x=-.77,Gt(n,4334390,0,0,0,.035,.039,.146);let r=[-1,1].map(l=>{let h=new Pe;return n.add(h),Gt(h,10180315,l*.13,0,-.062,.167,.026,.144),Gt(h,15106524,l*.1,0,.095,.108,.02,.091),Gt(h,16765286,l*.19,.023,-.08,.047,.012,.05),h}),a=[16757292,3724738,15948662].map(l=>{let h=new Pe;return s.add(h),Gt(h,l,0,0,0,.116,.083,.05).rotation.z=.32,ii(h,new xt(.022,.022,.33,8),l).position.set(.09,.17,0),Gt(h,l,.155,.296,0,.104,.044,.035).rotation.z=-.58,h}),o=new Fi;o.moveTo(0,-.29),o.bezierCurveTo(-.59,.12,-.17,.44,0,.15),o.bezierCurveTo(.17,.44,.59,.12,0,-.29);let c=ii(s,new Rs(o,{depth:.07,bevelSize:.039,bevelThickness:.03,bevelSegments:3}),16728681);return{butterfly:n,update(l,h,u,f,d){if(t.visible=f>.03,t.visible&&(t.position.copy(u.position),t.rotation.x=.2*Math.sin(7*h)+.48*d,t.rotation.z=.11*Math.cos(6*h)),n.visible=l==="butterfly"&&h>0&&h<ql.butterfly,n.visible){let m=1-qs(h,0,1.58),x=qs(h,3,4.6),g=m+x;n.position.set(.88*m-.95*x,.97+g*(.49+.1*Math.sin(6*h)),.36+g*(.68+.11*Math.cos(5*h))),n.scale.setScalar(.45*Et(h,0,.39,4.12,4.6));let p=.58+.39*Math.sin(14*h+18*x);r[0].rotation.z=-p,r[1].rotation.z=p}if(a.forEach((m,x)=>{let g=(h-.35-x*.66)/1.52;m.visible=l==="whistle"&&g>0&&g<1,m.visible&&(m.position.set((x-1)*.56*g,1+.88*g+.04*Math.sin(9*g),.38+.85*g),m.rotation.set(0,.96*Math.sin(5*g+x),.27*Math.sin(7*g)),m.scale.setScalar(.49*Et(g,0,.19,.71,1)))}),c.visible=l==="kiss"&&h>.83&&h<2.55,c.visible){let m=(h-.83)/1.72;c.position.set(.38*m+.04*Math.sin(6*m),.92+.92*m,.38+1.17*m),c.rotation.y=.76*Math.sin(6*m),c.scale.setScalar(Et(m,0,.29,.78,1)*(.46+.06*Math.sin(16*m)))}},landOnBeak(l){l&&(i.set(0,.035,.85),s.worldToLocal(e.localToWorld(i)),n.position.lerp(i,l))}}}function jv(s){let e=new ut(new ft(1,8,6),new Qe({color:10349542}),22);s.add(e);let t=new $e,n=[0,1,2].map(()=>{let i=ii(s,new Xa(.95,1,48),12779514);return i.rotation.x=-Math.PI/2,i.material.transparent=!0,i.material.depthWrite=!1,i});return(i,r,a)=>{let o=a>=0&&a<1.05,c=!r.visible;if(e.visible=o,o){for(let l=0;l<e.count;l++){let h=Math.min(1,a/(.64+.06*(l%7))),u=.19+h*(.52+.12*(l%4)),f=l*2.4;t.position.set(u*Math.sin(f),Kr+qi(h)*(.36+.19*(l%5)),2.1+u*Math.cos(f)),t.scale.set(.039,.088,.039).multiplyScalar(1-h*h),t.rotation.z=Math.sin(f)*(.5-h),t.updateMatrix(),e.setMatrixAt(l,t.matrix)}e.instanceMatrix.needsUpdate=!0}n.forEach((l,h)=>{let u=o?jr(a-h*.09,0,1):(i*.68+h/3)%1;l.visible=o||c||r.position.y<Kr+.075,l.position.set(c?0:r.position.x,Kr+.018,c?2.1:r.position.z),l.scale.setScalar(o?.2+u:c?.25+.42*u:.055+.37*u),l.material.opacity=(1-u)*(o?.95:.58)})}}function sm(s,e){let t=s.getObjectByName("Flipper"+e),n=s.getObjectByName("Shoulder"+e),i=t.quaternion.clone(),r=new Pt,a=new Pt,o=new mn,c=t.position.z;return(l,h,u=0)=>(t.position.z=c+u,n.position.z=c+u*.5,a.setFromEuler(o.set(0,l,h,"YXZ")),t.quaternion.copy(a).multiply(i),n.quaternion.slerpQuaternions(r,a,.5).multiply(i),a)}function Kv(s){let e=new Pe;e.name="Penguini at Bluebell",e.position.copy(_f),e.rotation.y=1.67,e.add(s),s.traverse(E=>{E.isMesh&&(E.material.toneMapped=!1)});let t=s.getObjectByName("Head_\u2022_rotate_here"),n=E=>s.getObjectByName("Expression_\u2022_"+E),i=n("lower_beak_hinge"),r=n("open_smile"),a=["L","R"].map(E=>[n("open_eye_"+E),n("happy_eye_"+E)]),o=sm(s,"L"),c=sm(s,"R"),l=new F,h=new F(-.66,1.62,-.025),u=Gt(e,5718575,0,.005,0,.48,.019,.32);u.material.transparent=!0;let{rod:f,line:d,float:m,aim:x}=qv(e),g=im(e,16220203),p=im(e,1745311),y=jv(e),b=Xv(e,t),_=s.getObjectByName("Chef_hat_\u2022_tilt"),S=_.position.y,M=_.rotation.z,A=new Pe;t.add(A),A.position.set(-.26,1.76,.02),A.rotation.set(.3,0,.1),ii(A,new xt(.68,.66,.095,24,0,5.85),6592327);for(let E=0;E<5;E++){let v=E*2*Math.PI/5;Gt(A,16749479,.14*Math.sin(v),.1,.14*Math.cos(v),.11,.09,.16).rotation.y=v}Gt(A,16763479,0,.17,0,.1,.08,.1);function C(E,v,w=0,P=0){let R=v==="wave"?w:-1,T=Et(R,0,.24,2.76,3),I=Et(R,.26,.91,2.09,2.74),N=Et(R,.68,1.05,1.99,2.33),O=v==="wave"?P:0,L=qi(I)*qs(Math.abs(O),.15,1.45),z=v==="catch"?Et(w,.3,1.08,2.48,3.35):0,V=v==="quiet"?Et(w,.1,.67,1.85,2.4):0,W=v==="plunge"?w:-1,Y=v==="boot"?Et(w,.22,1.22,2.88,3.77):0,q=z+Y,ie=Y*Math.sin(14*w)*Et(w,1.6,1.86,2.4,2.75),ye=v==="dance"?Et(w,0,.37,2.55,3.04):0,X=ye*Math.sin(w*8),Q=Math.max(0,X),le=v==="whistle"?Et(w,.12,.53,2.47,3.2):0,de=le*Math.sin(w*10),he=v==="butterfly"?Et(w,0,.5,4,4.6):0,we=he*Et(w,1.08,1.58,3,3.5),Ue=v==="kiss"?Et(w,.06,.67,1.33,2.32):0,ve=Ue*qs(w,.76,1.2),se=v==="sneeze"?Et(w,.1,.97,1.11,1.34):0,U=v==="sneeze"?Et(w,1.08,1.31,1.39,1.86):0,j=v==="sneeze"?qi(jr((w-1.23)/.85,0,1)):0;_.position.y=S+j*1.02,_.rotation.z=M-.49*j+.12*X;let te=Et(W,.18,.77,1.05,1.32),K=jr((W-1.04)/.78,0,1),ee=jr((W-4.55)/.97,0,1),ge=Et(W,1.46,1.88,4.55,5.36),fe=Et(W,2.17,2.77,4.55,5.36),pe=Et(W,.07,.32,1.32,1.59)+fe,k=v?Et(w,0,.4,ql[v]-.5,ql[v]):0,D=(1-k)*Et(E%14,8.7,10.6,12.4,12.9),G=(1-k)*Math.pow(Math.max(0,Math.sin(E*1.41)),12),ne=Math.sin(E*2.3),oe=Et(W,0,.5,1.2,1.6),$=Et(W,1.1,1.6,5.05,5.92);m.position.set(-.56+.045*Math.sin(E*2)+.13*q*Math.sin(w*7),Kr+.015*Math.sin(E*4)-.069*G+q*(1.12+.06*Math.sin(E*6))+.1*ie-.16*oe,2.08+.11*Math.sin(E*1.5)-.84*q+.7*oe+.4*$),b.update(v,w,m,Y,ie);let Me=O*.82*I,_e=O*I+.28*Math.sin(O)*qi(I),ke=v==="wave"?k:0,Ne=.11*te+.14*Et(W,4.12,4.46,4.56,4.77)+.17*Et(W,5.36,5.55,5.58,5.87),xe=.48*qi(K)+.98*qi(ee)+.29*Q+.095*L,Ae=Ne+.13*Math.max(0,-X)+.17*U-.055*se,Be=K-ee;s.position.set(.09*Q*Math.sin(4*w),xe-2*ge+(1.24+.045*Math.sin(E*5))*fe,2.1*Be-.32*I),s.scale.set(.4+Ae*.13,.4*(1+.012*ne-Ae),.4),s.rotation.set(-.28*te+.77*qi(K)-.26*qi(ee)+.24*U-.12*se,Me,.065*N+.16*X-.08*Y+.055*de,"YXZ"),u.position.z=-.32*I,u.visible=Be<.2,u.material.opacity=.44*(1-jr(xe,0,1));let He=he?b.butterfly.position:m.position,Ie=q+V+he,Ge=Math.atan2(He.x,He.z),H=Math.atan2(t.position.y*s.scale.y-He.y+.16*q,Math.hypot(He.x,He.z)),Se=yf(-.17*(1-k),Ge,Ie),Ee=yf(.19*(1-k),H,Ie),Te=.48*U-.31*se+.09*X-.3*le+.05*de-.16*ve;t.rotation.set(Ee+.045*ne+.39*D-.23*ke-.32*pe+.1*G+Te,_e-Me+Se+.11*ie,.13*N-.15*z+.13*V*Math.sin(w*7)+.18*fe+.28*Y-.27*we-.15*X+.13*de,"YXZ"),b.landOnBeak(we);let me=Math.max(N,z,ye,ve),ce=Math.max(D,U,Et(E%3.7,3.4,3.49,3.52,3.65));for(let[en,tt]of a)en.visible=me<.8,en.scale.y=1-.94*ce,tt.visible=!en.visible,tt.scale.setScalar(1),tt.position.z=.615;let De=.61*me+.88*pe+.26*Y+.46*se+.81*U+.38*le+.15*de+.2*we;i.rotation.x=.87*De,r.visible=De>.06,r.position.z=.725,r.scale.set(Math.sqrt(De),De,1);let Ke=V+Ue-ve;c(-.3-1.94*Ke-.21*V-.38*N-.48*ve,.05+.045*ne+N*(1.53+.35*Math.sin(w*12))+1.17*Ke-.4*V+.83*pe+.92*ve+.82*ye+.53*X+.57*U+.32*le+.15*de,.275*Ke);let bt=o(1.02-.66*I,.37+.36*I+.055*ne-.5*q+.24*G-.42*te+.18*ie+.18*U-.23*X);l.set(-.74,.245,.07).applyQuaternion(bt).add(h).multiply(s.scale).applyQuaternion(s.quaternion).add(s.position),A.visible=W>2.1&&W<6.54,A.scale.setScalar(1-qs(W,6.08,6.54)),f.visible=W<1.77||W>2.45,d.visible=f.visible&&!$,m.visible=!$,x(l,.32+.044*ne-.15*G+.65*q-.18*ie+.11*X-.21*U+.44*te-.3*oe+.61*fe,T),g.visible=z>.1,g.position.copy(m.position),g.position.y-=.17,g.scale.setScalar(.52),g.rotation.set(0,.34*Math.sin(E*14),1.22+.21*Math.sin(E*12)),p.visible=W>.83&&W<1.83;let ct=jr(W-.83,0,1);p.scale.setScalar(2.35),p.position.set(-.36+.77*ct,Kr-.47+1.29*qi(ct),1.8+1.84*ct),p.rotation.y=-1.18,p.rotation.z=1.2-2.4*ct,y(E,m,W<4.5?W-1.55:W-4.57)}return{group:e,pose:C}}function Yv(s){return _i(ql,s)}function rm(s,e,t,n,i,r,a){return vi({name:"Penguini",...Kv(s),model:s,height:.85,water:Kr,reactions:Yv(a)},e,t,n,i,r)}var bo=new F;function Vn(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;bo.copy(e),bo[n]=0,bo.normalize();let l=.5*a/(a+o),h=1-bo.angleTo(s)/c;return Math.sign(bo[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Xl=class s extends rn{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new F,g=.5/a;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=Vn(x,l,"z","y",r,n),d[y+1]=1-Vn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Vn(x,l,"z","y",r,n),d[y+1]=1-Vn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-Vn(x,l,"x","z",r,e),d[y+1]=Vn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Vn(x,l,"x","z",r,e),d[y+1]=1-Vn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Vn(x,l,"x","y",r,e),d[y+1]=1-Vn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=Vn(x,l,"x","y",r,e),d[y+1]=1-Vn(x,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var jl=new F(-5.35,1.055,16.45),am=.88,Mf=1.68,yo=1.14,vf=.18;function om(s){return yi(s,jl,am,Mf/2,-yo/2,yo/2)}function cm(s){let e=new Pe;e.name="Falling bread",e.position.copy(jl),e.rotation.y=am,e.translateZ(-vf);let t=[];function n(h,u,f,d,m,x,g,p,y=0){let b=new Xl(m,x,g,2,p);b.rotateZ(y).translate(u,f,d+vf);let _=b.attributes.position.count,S=new Tt(new Float32Array(_*3),3),M=new Re(h);for(let A=0;A<_;A++)S.setXYZ(A,M.r,M.g,M.b);b.setAttribute("color",S),t.push(b)}let i=2126701,r=16102728;for(let[h,u]of[14259282,15312480,15114332,15576681,14785109].entries())n(u,0,-.048,(h-2)*yo/5,Mf,.092,yo/5,.012);n(9982246,0,-.104,0,Mf-.04,.037,yo-.04,.015),n(i,0,-.19,0,1.45,.16,.94,.022),n(r,0,-.244,0,1.456,.018,.946,.005);for(let h of[-1,1]){n(i,h*.685,-.73,0,.082,.098,.81,.018);for(let u of[-1,1])n(i,h*.674,-.65,u*.39,.116,.94,.116,.017,h*.084),n(r,h*.695,-.883,u*.39,.121,.048,.121,.009,h*.084),n(r,h*.637,-.176,u*.471,.045,.045,.02,.01)}let a=new Oe(u0(t),new at({vertexColors:!0,roughness:.82,toneMapped:!1}));a.name="Maple table",e.add(a);let o=new kt(2.55,1.95,8,8).rotateX(-Math.PI/2);o.translate(.08,0,vf-.09);let c=o.attributes.position,l=new F;e.updateMatrixWorld();for(let h=0;h<c.count;h++)l.fromBufferAttribute(c,h).applyMatrix4(e.matrixWorld),c.setY(h,uo(s,l.x,l.z)+.016-e.position.y);return e.add(new Oe(o,Ef(.48))),e}function Ef(s){return new At({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:s}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 p;
      void main() {
        p = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform float opacity;
      varying vec2 p;
      void main() {
        #include <logdepthbuf_fragment>
        gl_FragColor = vec4(.13,.046,.01,opacity * (1. - smoothstep(.21, 1., length(p*p))));
      }`})}var Kl=Math.PI/2,_o=4.3,hm=.36,lm=.36,{smoothstep:Yl}=be;function Jv(s){if(s<2.2)return .115*Math.sin(Math.PI*s/2.2)**2*(1+.75*Math.sin(6*s));if(s<3.32)return .19*Yl(s,2.2,3.16);if(s<_o)return .19+(Kl-.19)*((s-3.32)/(_o-3.32))**2.35;let e=Math.min(1,(s-_o)/hm);return Kl-.061*4*e*(1-e)}function Zv(){let e=new Uint8Array(262144),t=183,n=()=>(t=Math.imul(t,16807)>>>0)/4294967296;for(let r=0;r<e.length;r+=4){let a=n()*13;e[r]=255-a,e[r+1]=228-a,e[r+2]=170-a,e[r+3]=255}for(let r=0;r<950;r++){let a=6+n()*244,o=6+n()*244,c=.55+4.5*n()**5;for(let l=Math.floor(o-c);l<=o+c;l++)for(let h=Math.floor(a-c);h<=a+c;h++){let u=1-.32*Math.max(0,1-Math.hypot(h-a,l-o)/c);for(let f=0;f<3;f++)e[4*(l*256+h)+f]*=u}}let i=new _n(e,256,256);return i.colorSpace=Nt,i.magFilter=Ct,i.minFilter=an,i.generateMipmaps=!0,i.needsUpdate=!0,i}function $v(){let s=new Fi;s.moveTo(-.135,.008),s.lineTo(.135,.008),s.quadraticCurveTo(.17,.008,.17,.05),s.lineTo(.17,.29),s.bezierCurveTo(.266,.36,.153,.47,.005,.46),s.bezierCurveTo(-.16,.475,-.246,.35,-.17,.29),s.lineTo(-.17,.05),s.quadraticCurveTo(-.17,.008,-.135,.008);let e=new Rs(s,{depth:.064,bevelThickness:.008,bevelSize:.008,bevelSegments:3}).translate(0,0,-.072),t=new Oe(e,new at({color:12609831,emissive:6301190,roughness:.91,toneMapped:!1}));t.name="Bread slice";let n=new ja(s),{position:i,uv:r}=n.attributes;for(let c=0;c<r.count;c++)r.setXY(c,.5+i.getX(c)*2.2,i.getY(c)*2);let a=Zv(),o=new at({map:a,emissive:16772816,emissiveIntensity:.31,emissiveMap:a,roughness:1,toneMapped:!1});for(let c of[1,-1]){let l=new Oe(n,o);l.scale.set(.93,.945,1),l.position.set(0,.013,-.04+c*.041),c<0&&(l.rotation.y=Math.PI),t.add(l)}return t}function Qv(s){let e=s.sampleRate,t=s.createBuffer(1,Math.floor(e*.115),e),n=t.getChannelData(0),i=1-Math.exp(-2*Math.PI*40/e),r=0,a=0;for(let c=0;c<n.length;c++){let l=c/e,h=(d,m)=>Math.sin(2*Math.PI*d*l)*Math.exp(-m*l),u=.31*h(68,24)+.22*h(94,26),f=Yl(l,0,.003)*(u+.09*h(136,98));r+=i*(f-r),a+=i*(f-r-a),n[c]=1.22*(f-r-a)*(1-Yl(l,.084,.115))}let o=s.createBufferSource();return o.buffer=t,o.connect(s.destination),o.start(),o}function um(s,e,t,n,i,r){let a=cm(s),o=$v(),c=new mt().setFromObject(o);c.max.z=c.max.y,a.updateMatrixWorld(),c.applyMatrix4(a.matrixWorld);let l=new Oe(new kt,Ef(.36));l.rotation.x=-Kl,a.add(o,l),a.visible=!1;let h={action:"nudge the bread",meshes:[o,...o.children]},u={action:"put the bread back up",meshes:h.meshes},f=!1,d=!1,m=!1,x,g,p;function y(A){o.rotation.x=A;let C=.46*Math.sin(A);l.position.set(0,0,(C-.08*Math.cos(A))/2),l.scale.set(.51,.215+C,1)}y(0);let b=new F;function _(A,C){if(!a.visible||d||e.position.distanceTo(a.position)>3.25)return;a.updateMatrixWorld(!0),A.setFromCamera(C,e);let E=f?A.ray.intersectBox(c,b):A.intersectObject(o)[0]?.point;if(!E||e.position.y<a.position.y)return;let v=E.distanceTo(A.ray.origin);for(let w=.08;w<v-.05;w+=.08)if(A.ray.at(w,b),!r.gap(b.x,b.z,-1/0,b.y,.02))return;return f?u:h}function S(A){let C=Math.max(0,(A-x)/1e3);return y(f?Kl*(1-Yl(C,0,lm)):Jv(C)),!f&&!m&&C>=_o&&(m=!0,g?.state==="running"&&(p=Qv(g))),C>=(f?lm:_o+hm)&&(d=!1,f=!f,i.stop(S)),!0}t.register(_,()=>{if(!f&&globalThis.AudioContext)try{g??=new AudioContext,g.resume().catch(()=>{})}catch{}d=!0,m=!1,x=performance.now(),globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(x=-1/0),i.start(S)});function M(){i.stop(S),p?.stop(),p=null,g?.close(),g=null,d=f=!1,y(0)}return document.addEventListener("visibilitychange",()=>{document.hidden&&M()},{signal:n}),n.addEventListener("abort",M,{once:!0}),{group:a,update(A){let C=A?.[0]>=.999&&e.position.distanceTo(a.position)<32;!C&&a.visible&&M(),a.visible=C}}}var si=be.smootherstep,Sf=(s,e)=>1-si(Math.abs(s),0,e);function fm(s){let e=s.geometry,{position:t,_part:n}=e.attributes,i=[],r=new F,a=Math.cos(.09),o=Math.sin(.09);for(let h=0;h<t.count;h++){r.fromBufferAttribute(t,h);let u=r.x,f=r.y*a-r.z*o,d=r.z*a+r.y*o,m=n.getX(h),x=m===4?0:m?1:si(f+.53*d,.43,.585),g=m?0:si(u,.01,.087)*si(d,.02,.085)*(1-si(f,.205,.34)),p=m===4?1:(1-si(d,-.26,.14))*si(f,0,.28);i.push({x:u,y:f,z:d,part:m,neck:x,paw:g,hip:p})}let c=new qe(new Float32Array(t.count*3),3);e.computeBoundingSphere(),e.boundingSphere.radius+=.2,e.setAttribute("position",c.setUsage(Rt)),e.setAttribute("normal",new qe(new Float32Array(t.count*3),3).setUsage(Rt));let l="";return function({yaw:u=0,pitch:f=0,blink:d=0,ear:m=0,swish:x=0,sit:g=0,wash:p=0,tuck:y=0}={}){let b=[u,f,d,m,x,g,p,y].join(",");if(b===l)return;l=b;let _=Math.cos(u),S=Math.sin(u),M=Math.cos(f),A=Math.sin(f),C=Math.max(y,g),E=.42*x+.12*C,v=.45*C+.19*x,w=1.81*C-.16*g,P=Math.cos(w),R=Math.sin(w),T=Math.cos(E),I=Math.sin(E),N=Math.cos(v),O=Math.sin(v);for(let L=0;L<i.length;L++){let z=i[L],{x:V,y:W,z:Y}=z;if(z.part===2){let q=W-.563;W-=d*q*.94,Y+=d*(q*.14+2.7*q*q)}if(z.part===1){let q=(W-.618)*m*(V<.064?1:.28);V+=Math.sign(V-.064)*q*.44,Y-=q*.6,W-=q*.28}if(z.part===4){let q=V+.082,ie=W-.386,ye=Y+.353,X=q*N-ie*O,Q=q*O+ie*N,le=Q*R+ye*P;V=-.082+X*T+le*I,W=.386+Q*P-ye*R,Y=-.353+le*T-X*I}if(z.neck){let q=V-.055,ie=W-.48,ye=Y-.18,X=ye*M+ie*A;V+=z.neck*(q*(_-1)+X*S),W+=z.neck*(ie*(M-1)-ye*A),Y+=z.neck*(X*_-q*S-ye)}if(W-=z.hip*g*.175,Y+=z.hip*g*.08,z.paw&&p){let q=-1.96*p,ie=W-.244,ye=Y-.137;V-=z.paw*.028*p,W+=z.paw*(ie*(Math.cos(q)-1)-ye*Math.sin(q)),Y+=z.paw*(ye*(Math.cos(q)-1)+ie*Math.sin(q))}c.setXYZ(L,V,W*a+Y*o,Y*a-W*o)}c.needsUpdate=!0,e.computeVertexNormals()}}function dm(s,e,t){let n=si(t,.12,.78)*(1-si(t,3.8,4.5)),i=si(t,.76,1.2)*(1-si(t,3.05,3.53)),r=i?.5-.5*Math.cos(2*Math.PI*(t-1.2)/.6):0,a=s%4.7;return{yaw:(1-i)*be.clamp(Math.atan2(e.x,e.z),-.78,.78)+i*.2,pitch:(1-i)*be.clamp(-e.y*.6,-.36,.2)+i*(.28+.38*r),blink:Math.max(Sf(s%3.6-1.15,.16),i*(.6+r*.4)),ear:Sf(a-.55,.16)+.65*Sf(a-.84,.13),swish:.55*Math.sin(s*2.7)+.26*Math.sin(s*4.3),sit:n,wash:i}}var Yr=Math.PI*2,Gn=be.smootherstep;function vo(s){return(s-3.535)/.4}function wf(s){let e=vo(s);return e>29.5&&e<32?29.5:e}function Mo(s,e){let t=be.euclideanModulo(s,2);if(t>=1.5)return 0;let n=t/1.5;return(Math.floor(s/2)%2?-1:1)*e*(Yr*n-.25*Math.sin(Yr*n))}var Eo=-1.48;function So(s,e,t,n){let i=wf(t),r=be.euclideanModulo(i,1),a=Math.sin(Math.PI*r)**2,o=Gn(n-t,.45,1.7),c=Gn(t,0,.4)*o,l=Gn(i,16,24)*o,h=Gn(i,-1,0),u=i<0?2:i<16?3:i<40?4:5,f=i>=-8&&i<64?Mo(i,u):0,d=(i-24)*Yr/16,m=Gn(i,24,28)*(1-Gn(i,32,35)),x=Gn(i,54,56)*(1-Gn(i,60,62)),g=Math.max(m,Gn(i,47,50)),p=i>=40&&i<48?Yr*Gn(i,41,44):0,y=1+2.35*x,b=2.05+.52*Math.cos(d*2)*(1-g)+.82*m-1.1*x;s.position.set(e.x+l*(1.45+1.25*Math.sin(d)*(1-g)),e.y+c*a*(.09+.16*h)+l*b,e.z+l*1.15*Math.sin(2*d)*(1-g)),s.rotation.set(c*(.16*Math.sin(Yr*r)+l*.18*Math.cos(d)),Eo+f,c*(.12*Math.sin(Math.PI*i)+l*.24*Math.sin(d))+p);let _=i<0?.22*Gn(i,-1,-.5)*(1-Gn(i,-.5,0)):0,S=c*(.09+.07*h)*Math.cos(Yr*r)+_;return s.scale.set(1+S*.55,1-S,1+S*.55).multiplyScalar(y),(1-l)*(1-.35*c*a)}var Jr=Math.PI*2,Wn=be.smootherstep,pm=[{beat:0,depth:.45,height:.24,width:.92},{beat:16,depth:1.1,height:.76,width:1.72}],Tf=8;function mm(s,e,t,n=e.geometry){let i=Array.from({length:6},(x,g)=>({cue:24+8*Math.floor(g/2),heading:(g+Math.random()*.65)*Jr/6,crossesPerch:g%3===2,speed:(.83+Math.random()*.72)*(g%2?-1:1),weave:.7+Math.random()*.6,phase:Math.random()*Jr,height:1.4+Math.random()*1.6})),r=new ut(n,e.material,pm.length*2+Tf+i.length);r.name="Dancing tabbies",r.position.copy(t),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Rt),s.add(r);let a=new $e,o=new F,c=new F,l=new F(0,1,0),h,u,f,d;function m(){let x=r.count;if(u&&x<14){let g=x<5?0:x<9?1:x<12?2:3,p=x-[0,5,9,12][g];c.set(1.65,.04+g*.69,(p-2+g/2)*1.02),a.position.lerp(c,u),a.rotation.set(0,-1.48+(1-u)*Mo(h,1),0)}if(f){let g=Wn(h,53,56),p=x*Math.PI+Math.floor(x/2)*Jr/9+h*Jr/8,y=1.85+.8*g,b=be.lerp(.1+.19*x,1.8+1.38*Math.cos(p+.5),g);c.set(1.45+y*Math.cos(p),b,y*Math.sin(p)),a.position.lerp(c,f)}a.scale.clampScalar(0,.78),d&&(c.copy(o),c.y+=.35,a.position.sub(c).applyAxisAngle(l,d*Jr).multiplyScalar(1-d).add(c),a.scale.multiplyScalar(1-d)),a.updateMatrix(),r.setMatrixAt(r.count++,a.matrix)}return{mesh:r,update(x,g){h=wf(x);let p=Wn(g-x,.8,1.15);u=Wn(h,24,28)*(1-Wn(h,32,35)),f=Math.max(Wn(h,16,20)*(1-Wn(h,21,24)),Wn(h,48,52)),d=1-Wn(g-x,.8,2.8),o.subVectors(e.position,t),r.count=0;for(let{beat:y,depth:b,height:_,width:S}of pm){let M=Wn(h-y,0,1.5)*p;if(M!==0)for(let A of[-1,1]){let C=Math.sin(h*Math.PI/4+S+A*.5);a.position.set(b+.18*C,_+.15*C,A*S).multiplyScalar(M).add(o),a.rotation.copy(e.rotation),a.rotation.z+=A*M*.16,a.scale.copy(e.scale).multiplyScalar(.82*M),m()}}for(let y=0;y<Tf;y++){let b=y%2?16:8,_=Wn(h-b,0,2)*p;if(!_)continue;let S=(y+.5)*Jr/Tf,M=h+y*.25,A=be.euclideanModulo(h-y*.5,4),C=A<1.6?Math.sin(Math.PI*A/1.6)**2:0,E=Math.sin(Math.PI*M)**2+3.6*C;a.position.set(2.15*Math.cos(S),-.08+.22*E,2.15*Math.sin(S)),a.rotation.set(0,-Math.PI/2-S+Mo(M,1),.12*Math.sin(Math.PI*M)),a.scale.setScalar(.77*_),m()}for(let y of i){let b=h-y.cue,_=Wn(b,0,2)*p;if(!_)continue;let S=b*y.speed/4,M=y.heading+S,A=2.45+.85*Math.sin(S*y.weave+y.phase),C=Wn(b,0,4)*p;if(a.position.set(A*Math.cos(M),.1+C*(y.height+.75*Math.sin(1.7*S+y.phase)),A*Math.sin(M)),y.crossesPerch){let E=3.1*Math.cos(S),v=1.65*Math.sin(2*S);a.position.x=E*Math.cos(y.heading)-v*Math.sin(y.heading),a.position.z=E*Math.sin(y.heading)+v*Math.cos(y.heading)}a.rotation.set(.3*Math.sin(S),-M+Mo(b+y.phase,2),.45*Math.cos(S+y.phase)),a.scale.setScalar(.84*_),m()}r.instanceMatrix.needsUpdate=!0},dispose(){r.removeFromParent(),r.dispose()}}}function gm(s,e){let t={beat:{value:0},focus:{value:new F},radius:{value:0}},n=new $n(new Float32Array(e*4),4),i=new $n(new Float32Array(e*2),2);n.setUsage(Rt),i.setUsage(Rt);function r(g,p,y,b,_){p.setAttribute("tint",n),p.setAttribute("cone",i);let S=new At({uniforms:t,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute vec4 tint;
        attribute vec2 cone;
        varying vec4 colorPower;
        varying vec3 eye, base, axis;
        varying vec2 coord, shape;
        void main() {
          mat4 lamp = modelViewMatrix * instanceMatrix;
          base = lamp[3].xyz;
          axis = lamp[1].xyz;
          coord = uv;
          shape = cone;
          colorPower = tint;
          ${y}
          gl_Position = projectionMatrix * vec4(eye, 1.);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec4 colorPower;
        varying vec3 eye, base, axis;
        varying vec2 coord, shape;
        uniform vec3 focus;
        uniform float beat, radius;
        void main() {
          #include <logdepthbuf_fragment>
          vec3 tint = colorPower.rgb;
          float strength = colorPower.a;
          ${b}
          #include <colorspace_fragment>
        }`,..._}),M=new ut(p,S,e);return M.name=g,M.frustumCulled=!1,M.instanceMatrix.setUsage(Rt),s.add(M),M}let a={transparent:!0,depthWrite:!1,blending:Qn},o=r("Spotlight cones",new xt(1,1,1,16),`
    float h = position.y + .5;
    vec3 p = position;
    p.y = h * cone.x;
    p.xz *= .094 + h * cone.y;
    eye = (lamp * vec4(p, 1.)).xyz;
  `,`
    vec3 ray = normalize(eye);
    float facing = dot(axis, ray);
    float dotBase = dot(base, ray);
    float along = (facing * dotBase - dot(base, axis)) / max(.0001, 1. - facing * facing);
    along = clamp(along, 0., shape.x);
    vec3 center = base + axis * along;
    float h = along / shape.x;
    float r = length(center - ray * dot(center, ray)) / (.094 + h * shape.y);
    float haze = exp(-4. * r*r) * (1. - smoothstep(.6, 1., r));
    float core = exp(-42. * r*r);
    float shaft = 1. - smoothstep(.18, .39, r);
    float scatter = .86 + .08 * sin(7. * along + beat * 1.9 + base.x)
                        + .06 * sin(12. * along - beat * 2.2);
    float fade = (1. - smoothstep(.42, 1., h)) / (1. + 1.35 * h);
    float d = length(focus - ray * dot(focus, ray));
    fade *= mix(.04, 1., smoothstep(radius * .7, radius * 1.7, d));
    fade *= smoothstep(.05, .6, length(eye));
    float intensity = (.22 * haze + .38 * shaft + .52 * core) * scatter * fade;
    gl_FragColor = vec4(mix(tint, vec3(1.), .38 * core * (1.-h)), strength * intensity);
  `,{...a,side:qt}),c=[[0,-.205],[.086,-.205],[.109,-.165],[.109,-.08],[.124,-.055],[.124,-.016],[.11,0],[.091,0],[.084,-.012],[0,-.012]],l=[[0,-.39],[.165,-.39],[.165,-.3],[.13,-.265],[.058,-.265],[.058,-.065],[0,-.065]],h=r("Moving spotlight heads",new kn([...l,...c].map(([g,p])=>new ue(g,p)),20),`
    float row = uv.y * ${l.length+c.length-1}.;
    if (row < ${l.length-.5}) {
      eye = base + mat3(modelViewMatrix) * position;
      coord.y = .25;
    } else {
      eye = (lamp * vec4(position, 1.)).xyz;
      coord.y = (row - ${l.length}.) / ${c.length-1}.;
    }
  `,`
    float edge = smoothstep(.52,.64,coord.y) * (1. - smoothstep(.7,.78,coord.y));
    float metal = .018 + .028 * pow(.5 + .5*cos(coord.x*19.), 6.) + .12 * edge;
    vec3 casing = vec3(.58,.68,1.) * metal + tint * strength * (.06 + edge * .3);
    vec3 lens = mix(tint,vec3(1.),.68) * (1. + strength);
    gl_FragColor = vec4(mix(casing, lens, smoothstep(.8,.9,coord.y)), 1.);
  `,{side:vt}),u=new gt;u.setAttribute("position",new qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),u.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let f=r("Spotlight lens and spill",u,`
    coord = position.xy;
    if (position.z > .5) {
      vec3 ground = instanceMatrix[3].xyz;
      ground.y = -.48;
      ground.xz += position.xy * .83 + instanceMatrix[1].xz * .23;
      eye = (modelViewMatrix * vec4(ground, 1.)).xyz;
      shape.x = -1.;
    } else {
      eye = base + vec3(position.xy * .53, .045);
    }
  `,`
    float r = length(coord);
    float facing = max(0., dot(axis, -normalize(base)));
    float bloom = .58 * exp(-5.5*r*r) + 1.5 * exp(-42.*r*r);
    float flare = exp(-abs(coord.y)*64. - abs(coord.x)*3.);
    float pool = .5 * exp(-4.*r*r) + .25 * exp(-18.*r*r);
    float amount = shape.x < 0. ? pool : bloom * (.52 + facing) + flare * (.44 + facing);
    vec3 hue = mix(tint, vec3(1.), .8 * exp(-56.*r*r));
    gl_FragColor = vec4(hue, amount * strength * (1.-smoothstep(.72,1.,r)));
  `,{...a,side:vt,forceSinglePass:!0});h.instanceMatrix=f.instanceMatrix=o.instanceMatrix;let d=new Pt,m=new F(0,1,0),x=new Xe;return{set(g,p,y,b,_,S,M){d.setFromUnitVectors(m,y),x.makeRotationFromQuaternion(d).setPosition(p),o.setMatrixAt(g,x),n.setXYZW(g,b.r,b.g,b.b,_),i.setXY(g,S,M)},update(g,p,y,b){t.beat.value=g,t.focus.value.copy(y),t.radius.value=b,o.instanceMatrix.needsUpdate=n.needsUpdate=i.needsUpdate=!0,o.visible=h.visible=f.visible=p>.001},dispose(){for(let g of[o,h,f])g.removeFromParent(),g.geometry.dispose(),g.material.dispose(),g.dispose()}}}function eM(){let e=new Uint8Array(32768),t=73;for(let i=0;i<e.length;i++)t=Math.imul(1664525,t)+1013904223>>>0,e[i]=t>>>24;let n=new _n(e,128,128,Or);return n.wrapS=n.wrapT=Nn,n.magFilter=Ct,n.minFilter=an,n.generateMipmaps=!0,n.needsUpdate=!0,n}function xm(){let s=eM(),e=()=>[new F,new F],t=new At({uniforms:{beat:{value:0},density:{value:0},noiseMap:{value:s},lamps:{value:e()},axes:{value:e()},colors:{value:e()},focus:{value:new F},radius:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float beat, density;
      uniform vec3 lamps[2], axes[2], colors[2];
      varying vec2 puffUV;
      varying vec3 eye, light;
      varying float age, seed, opacity, plume;
      void main() {
        int jet = gl_InstanceID % 2;
        float side = float(jet) * 2. - 1.;
        float puff = float(gl_InstanceID / 2);
        plume = step(12., puff);
        vec3 center;
        vec2 size;
        if (plume < .5) {
          // Three overlapping waves per side. They roll inward along the
          // ground, then drift upstage and spread as they lose momentum.
          float launch = 4. * floor(puff / 4.) + mod(puff, 4.) * .4 + 2. * float(jet);
          float cycle = floor((beat - launch) / 12.);
          age = clamp((beat - launch - cycle * 12.) / 10., 0., 1.);
          seed = fract(sin(puff * 17.31 + cycle * 37.2 + side) * 4375.2);
          float drift = age * (2. - age);
          center = vec3(0.48 + age * (1.15 + seed),
            -.30 + age * (.41 + .40 * seed) + .08 * sin(6. * age + seed * 8.),
            side * (3. - drift * (2.65 + seed) + .21 * sin(7. * age + seed * 4.)));
          size = vec2(.62 + drift * 4.3, .45 + age * 1.95);
          opacity = smoothstep(0., .11, age) * (1. - smoothstep(.48, 1., age));
        } else {
          // Stagger emissions within each bar. The leading cloud rises fast
          // and billows outward while the trailing column breaks up below it.
          float delay = mod(puff, 12.) / 11.;
          float bank = floor(puff / 12.) - 1.;
          float bar = 2. * floor((beat - delay * 1.4 - bank * 4.) / 8.) + bank;
          float t = beat - bar * 4. - delay * 1.4;
          age = clamp(t / (5.8 - delay * 2.5), 0., 1.);
          seed = fract(sin(puff * 13.4 + bar * 23.5 + side) * 748.3);
          // Double the accents for the pyramid and finale.
          float accent = (bank == 0. || bar == 7. || bar == 15.) ? 1. : .52;
          float lift = (1. - exp(-5.2 * age)) * (1. - .65 * delay);
          float height = lift * accent * (3.82 + .72 * seed);
          center = vec3(2.72 + age * (1.25 + .74 * seed), -.38 + height,
            side * (3.08 + .27 * height + age * (1.28 * sin(seed * 12. + age * 4.) - .25)));
          size = vec2(.43 + lift * 1.15 + 1.75 * age, .94 + lift * .87 + 1.15 * age);
          opacity = smoothstep(0., .032, age) * (1. - smoothstep(.27, 1., age));
          opacity *= step(0., bar) * (1. - step(16., bar)) * (.87 + .42 * accent);
        }
        // Approximate the light scattered by each puff using its distance
        // from the nearest outer spotlight's moving axis.
        vec3 offset = center - lamps[jet];
        float along = max(0., dot(offset, axes[jet]));
        vec3 radial = offset - axes[jet] * along;
        float hit = exp(-dot(radial, radial) / (.32 + .22 * along * along));
        light = colors[jet] * (.48 + 1.06 * hit);
        eye = (modelViewMatrix * vec4(center, 1.)).xyz;
        // Keep the low mist below the dancers as the jets intensify.
        opacity *= mix(min(density, .53), density, plume) * smoothstep(.55, 2.1, -eye.z);
        eye.xy += position.xy * size;
        puffUV = uv * 2. - 1.;
        gl_Position = projectionMatrix * vec4(eye, 1.);
        if (opacity < .001) gl_Position = vec4(2., 2., 2., 1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D noiseMap;
      uniform vec3 focus;
      uniform float radius;
      varying vec2 puffUV;
      varying vec3 eye, light;
      varying float age, seed, opacity, plume;
      vec2 field(vec2 p) { return texture2D(noiseMap, p / 128.).rg; }
      void main() {
        #include <logdepthbuf_fragment>
        vec2 q = puffUV * 2.15 + vec2(seed * 97., -age * 1.8);
        vec2 curl = field(.72 * q + age) - .5;
        q += 1.6 * vec2(curl.y, -curl.x);
        vec2 coarse = field(q);
        vec2 fine = field(q * 2.15 + coarse + vec2(0., age));
        float billow = .5 * coarse.x + .32 * fine.x + .18 * field(q * 5.2 + fine).x;
        float r = length(puffUV + .24 * curl);
        float edge = 1. - smoothstep(.48, 1., length(puffUV));
        float body = smoothstep(.17, .65, billow + .38 - .86 * r);
        float rim = 4. * body * (1. - body);
        vec3 color = vec3(.045,.05,.09) + light * (.42 + .6 * rim)
                   + vec3(1.,1.,1.04) * smoothstep(.3, .93, billow) * (.55 + .45 * plume);
        // Protect the lead even if the player walks behind the smoke.
        vec3 ray = normalize(eye);
        float d = length(focus - ray * dot(focus, ray));
        float clear = smoothstep(.66 * radius, 1.72 * radius, d);
        gl_FragColor = vec4(color, opacity * body * edge * clear);
        #include <colorspace_fragment>
      }`}),n=new ut(new kt,t,72);return n.name="Perch smoke jets",n.frustumCulled=!1,n.addEventListener("dispose",()=>s.dispose()),n}var bm=be.smootherstep;function ym(s){let e=new Pe;s.add(e);let t={value:0},n={value:0};function i(v,w=!1){return new At({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 v;
        void main() {
          v = uv;
          vec4 p = vec4(position, 1.);
          #ifdef USE_INSTANCING
            p = instanceMatrix * p;
          #endif
          gl_Position = projectionMatrix * modelViewMatrix * p;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec2 v;
        uniform float beat, power;
        void main() {
          #include <logdepthbuf_fragment>
          ${v}
          #include <colorspace_fragment>
        }`,blending:w?Di:Qn})}let r=new Oe(new ft(.5,48,32),i(`
    vec2 tile = v * vec2(36., 18.);
    vec2 cell = floor(tile);
    vec2 edge = abs(fract(tile) - 0.5);
    float glass = 1. - smoothstep(0.405,0.5,max(edge.x,edge.y));
    float phase = dot(cell, vec2(19.17,37.1));
    float glint = pow(max(0.,sin(phase + beat * 2.)), 18.);
    vec3 tint = 0.5 + 0.46*cos(cell.y*0.24+cell.x*0.48+beat*.37+vec3(0.,2.,4.));
    gl_FragColor = vec4(vec3(0.012,0.016,0.055) + glass*(tint*(0.18+0.44*cos(phase)*cos(phase))+glint), 1.);
  `,!0));r.name="Mirror ball",r.material.transparent=!1,r.material.depthWrite=!0;let a=new Oe(new xt(.009,.009,16,5),new Qe({color:6444408}));a.position.y=8,r.add(a),e.add(r);let o=new Oe(new kt(13,13).rotateX(-Math.PI/2),i(`
    vec2 p = (v - 0.5) * 13.;
    float radius = length(p);
    float a = atan(p.y, p.x) + beat*0.21;
    float fan = pow(abs(cos(8.*a + 0.67*sin(radius*1.8-beat))), 84.);
    float spin = pow(abs(sin(5.*a - .9*beat)), 160.);
    float wave = radius - mod(beat, 4.) * 2.9;
    float ring = exp(-abs(wave)*8.) + .38*exp(-abs(wave+.26)*16.);
    float fade = smoothstep(0., 2., beat) * (1.-smoothstep(4.2,6.3,radius));
    vec3 light = mix(vec3(.12,.94,1.),vec3(1.,.05,.62),.5+.5*sin(4.*a));
    gl_FragColor = vec4(light * (fan + .55*spin) + vec3(.75,.84,1.)*ring, power*fade*.84);
  `));o.name="Sweeping lasers and bass rings",o.position.y=-.49;let c=new ut(new kt(1,1).rotateX(-Math.PI/2),i(`
    float d = length(v - 0.5) * 2.;
    gl_FragColor = vec4(.02,.012,.056, power*.68*(1.-smoothstep(.05,1.,d)));
  `,!0),19);c.name="Flying cat shadows",c.frustumCulled=!1,c.instanceMatrix.setUsage(Rt),e.add(o,c);let l=new Xe,h=new F,u=new F,f=new Xe;function d(v,w,P){let R=P*(1+.18*w.y);f.makeScale(1.35*R,1,R),f.setPosition(w.x,-.5,w.z),c.setMatrixAt(v,f)}let m=new ut(new kt,new At({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,blending:Qn,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 coord;
      varying float id;
      void main() {
        id = float(gl_InstanceID);
        coord = uv * 2. - 1.;
        vec4 eye = modelViewMatrix * instanceMatrix[3];
        eye.xy += position.xy * instanceMatrix[0].x;
        gl_Position = projectionMatrix * eye;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 coord;
      varying float id;
      uniform float beat, power;
      void main() {
        #include <logdepthbuf_fragment>
        float r = length(coord);
        vec3 cyan = vec3(.04, .86, 1.);
        vec3 rose = vec3(1., .045, .44);
        vec3 gold = vec3(1., .68, .15);
        if (id < 0.5) {
          float angle = atan(coord.y, coord.x) - beat * 0.43;
          float rays = pow(abs(cos(6. * angle + 0.38 * sin(3. * angle))), 9.);
          vec3 hue = mix(cyan, rose, .5 + .5 * cos(angle));
          float glow = exp(-5. * r * r) + .36 * rays * (1. - smoothstep(.15, .94, r));
          gl_FragColor = vec4(hue, power * glow * (1. - smoothstep(.85, 1., r)) * .74);
        } else {
          vec2 d = abs(coord);
          float star = exp(-36. * min(d.x, d.y) - 3. * r);
          float core = exp(-80. * r * r);
          vec3 hue = mod(id, 3.) < 1. ? gold : mix(cyan, rose, mod(id, 2.));
          gl_FragColor = vec4(mix(hue, vec3(1.), .8 * core),
            power * (core + 2.6 * star + .24 * exp(-7. * r * r)) * (1. - smoothstep(.62, 1., r)));
        }
        #include <colorspace_fragment>
      }`}),49);m.name="Tabby flight glow",m.instanceMatrix.setUsage(Rt),m.frustumCulled=!1,m.renderOrder=1,e.add(m);let x=new $e,g=new F;function p(v,w,P){l.makeScale(P,P,P).setPosition(w),m.setMatrixAt(v,l)}function y(v,w,P,R,T){if(m.visible=R>0,!m.visible)return;let I=t.value,N=.5+.5*Math.cos(I*Math.PI*2);p(0,P,R*(2.25+.35*N)*T);for(let O=1;O<m.count;O++){let L=be.euclideanModulo(v+O*.619,.94),z=v-L;So(x,g,z,w);let V=O*2.4+z*1.8,W=(.36+L*.8)*x.scale.x;h.set(0,.37*x.scale.y,0).applyQuaternion(x.quaternion).add(x.position),h.x+=Math.cos(V)*W,h.z+=Math.sin(V)*W,h.y+=Math.sin(O*8.3)*W*.72-L*L*.9;let Y=.17+.21*Math.sin(I*3+O)**4;p(O,h,Y*R*Math.sin(Math.PI*L/.94)*Math.sqrt(x.scale.x))}m.instanceMatrix.needsUpdate=!0}let b=24,_=new gt,S=new qe(new Float32Array(4*b*3),3),M=new qe(new Float32Array(4*b*4),4),A=[];for(let v=0;v<2;v++)for(let w=0;w<b-1;w++){let P=(v*b+w)*2;A.push(P,P+1,P+2,P+1,P+3,P+2)}_.setAttribute("position",S.setUsage(Rt)),_.setAttribute("color",M.setUsage(Rt)),_.setIndex(A);let C=new Oe(_,new Qe({vertexColors:!0,side:vt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:Qn,toneMapped:!1}));C.name="Spin trails",C.frustumCulled=!1,e.add(C);let E=new F;return{update(v,w,P,R,T,I,N,O){let L=vo(v);n.value=P,t.value=L,y(v,w,I,N,O),r.visible=L>-5&&L<64,r.position.set(2.2,4.38+1.05*N+7*(1-bm(L,-5,2)+bm(L,60,64)),0),r.rotation.y=L*.34,h.copy(R.position).sub(s.position),d(0,h,R.scale.x);for(let z=0;z<b;z++){let V=z/(b-1),W=(1-V)**1.4;So(x,g,Math.max(0,v-.11*V),w),x.updateMatrix();for(let Y=0;Y<2;Y++)for(let q=0;q<2;q++){let ie=(Y*b+z)*2+q;E.set(0,.36+(q-.5)*.068*W,Y?.49:-.49).applyMatrix4(x.matrix),S.setXYZ(ie,E.x,E.y,E.z),M.setXYZW(ie,Y?1:.05,Y?.08:.85,1,W*P*.74)}}S.needsUpdate=M.needsUpdate=!0,c.count=T.count+1;for(let z=0;z<T.count;z++)T.getMatrixAt(z,l),h.setFromMatrixPosition(l),u.setFromMatrixScale(l),d(z+1,h,u.x);c.instanceMatrix.needsUpdate=!0},dispose(){m.dispose(),c.dispose(),e.traverse(v=>{v.geometry?.dispose(),v.material?.dispose()}),e.removeFromParent()}}}function _m(s,e,t,n){let i=new Pe;i.name="Cat party lights",i.position.copy(t);let r=[["#ff3196","#26dbff"],["#8450ff","#23ffd2"],["#ff7833","#ff3eb9"],["#268fff","#cd53ff"]].map(R=>R.map(T=>new Re(T))),a=new Re,o=[new Re,new Re],c=[{x:.65,z:-2},{x:.65,z:2},{x:3.6,z:-3.5},{x:3.6,z:3.5},...Array.from({length:6},(R,T)=>({x:6.8-.3*Math.abs(T-2.5),z:(T-2.5)*1.75,bank:"fan"})),...Array.from({length:8},(R,T)=>({x:.4+1.65*Math.floor(T/2),z:(T%2?1:-1)*(3.5+.32*Math.floor(T/2)),bank:"wings"})),...Array.from({length:10},(R,T)=>{let I=(T+.25)*2*Math.PI/10;return{x:3.2*Math.cos(I),z:3.2*Math.sin(I),angle:I,bank:"ring"}})],l=new F,h=new F,u=gm(i,c.length),f=new Is(r[0][0],0,7);f.name="Tabby key light";let d=new Re("#fff0d9"),m=xm(),x=m.material.uniforms;i.add(f,m),s.add(i);let g=ym(i),p=s.fog,y=p.clone();s.fog=y;let b=e.material.uniforms.top.value,_=e.material.uniforms.bottom.value,S=b.clone(),M=_.clone(),A=new Re("#181b4c"),C=new Re("#584479"),E=new F,v=new F,w=new F,P=new F;return{update(R,T,I,N){let O=vo(R),L=be.smootherstep,z=L(R,0,1.6)*(1-L(R,T-2,T)),V=.5+.5*Math.cos(O*Math.PI*2),W=O*Math.PI/8,Y=L(O,15,20)*L(T-R,.5,1.85);I.updateMatrix(),l.set(0,.37,0).applyMatrix4(I.matrix).sub(t);let q=(I.scale.x*2+I.scale.y)/3;h.copy(l).add(t).applyMatrix4(n.matrixWorldInverse),g.update(R,T,z,I,N,l,Y,q),x.beat.value=O,x.density.value=z*(.48+.24*Y),x.focus.value.copy(h),x.radius.value=.54*q,b.copy(S).lerp(A,z),_.copy(M).lerp(C,z),y.color.copy(p.color).lerp(C,z),y.near=be.lerp(p.near,.75,z),y.far=be.lerp(p.far,22,z);let ie=Math.max(0,O)/8+Math.max(0,O-40)/8,ye=Math.floor(ie)%r.length;for(let de=0;de<2;de++)o[de].lerpColors(r[ye][de],r[(ye+1)%r.length][de],L(ie%1,.72,1));let X=L(O,28,29.5)*(1-L(O,32,33)),le=-.6+L(z,0,.42)*.44;c.forEach(({x:de,z:he,bank:we,angle:Ue},ve)=>{let se=Math.sign(he);P.set(de,le,he),a.copy(o[he<0?0:1]);let U,j,te;if(we==="fan"){let K=.09+.1*Y+.07*Math.sin(W),ee=.5+.5*Math.cos(O*Math.PI/2-Math.abs(he)*1.15);E.set(-.12,1,he*K+.38*Math.sin(W+.3*he)*(1-X)),a.lerp(o[he<0?1:0],.26*ee),U=(.38+.52*Y+.34*ee)*(1-.5*X),j=9.5,te=1.6+.5*V}else if(we==="ring"){let K=.5+.5*Math.cos(Ue*2-W*4),ee=Ue+.65*Math.sin(W+Ue);E.set(.67*Math.cos(ee),1,.67*Math.sin(ee)),U=(.19+.58*K)*(1-.64*X),j=2.35+2.1*K,te=.64}else if(we==="wings"){let K=Math.floor((ve-10)/2),ee=Math.cos(W*2-K*Math.PI/3);E.set(.13+.24*Math.sin(W-K),1,-se*(.79+.67*ee-.54*X)),U=(.3+.52*Y+.18*V)*(1-.58*X),j=8.6,te=1.02+.13*ee}else{let K=ve<2;E.set(K?.33:-.19,1,-se*(.29+.56*Math.sin(W+(K?0:Math.PI)))),U=.88+.25*V,j=7.45,te=K?1.47:1.86,K&&(v.subVectors(l,P),j=be.lerp(j,v.length()*1.52,Y),te=be.lerp(te,.6+q*.18,Y),E.normalize().lerp(v.normalize(),Y),a.lerp(r[0][ve],Y),U+=.56*Y)}if(E.normalize(),u.set(ve,P,E,a,z*U,j,te),ve===2||ve===3){let K=ve-2;x.lamps.value[K].copy(P),x.axes.value[K].copy(E),x.colors.value[K].set(a.r,a.g,a.b).multiplyScalar(U)}}),u.update(O,z,h,.54*q),w.copy(n.position).sub(t).sub(l).normalize(),f.position.copy(l).addScaledVector(w,1.15*q),f.position.y+=.65*q,f.distance=4.5*q,f.color.lerpColors(o[0],o[1],.5+.5*Math.sin(W)).lerp(d,.34+.5*Y),f.intensity=z*q*q*(6+1.3*V+1.5*Y)},dispose(){b.copy(S),_.copy(M),s.fog=p,g.dispose(),i.removeFromParent(),u.dispose(),m.dispose(),m.geometry.dispose(),m.material.dispose(),f.dispose()}}}function tM(){let s=new kt(.96,.72,40,32),e=s.getAttribute("position"),t=[];for(let i=0;i<e.count;i++){let r=e.getX(i),a=-e.getY(i),o=Math.min(.254+.067*r-.065*a,.244-.186*r-.071*a);e.setXYZ(i,r,o+.005,a);let c=Math.max(0,1-(r/.48)**2-(a/.36)**2),l=0;for(let[h,u]of[[-.16,.13],[-.2,-.05],[.25,.03],[.3,-.18]])l=Math.max(l,Math.exp(-(((r-h)/.071)**2+((a-u)/.059)**2)));t.push(.035,.027,.022,Math.min(.78,.29*c**1.5+.5*l))}s.setAttribute("color",new qe(t,4));let n=new Oe(s,new Qe({vertexColors:!0,transparent:!0,depthWrite:!1}));return n.position.set(-15.1,0,42.51),n}function vm(s,e,t,n,i,r,a,o){a.position.set(-15.1,.208,42.51),a.rotation.y=Eo;let c=tM();a.visible=c.visible=!1,s.add(a,c);let{tour:l}=t,h=new Audio;h.preload="auto",h.src=l.dataset.catPetUrl;let u=a.position.clone(),f=0,d=null,m=new F,x=new AbortController,g=!1,p=0,y=null,b=fm(a);b();let _,S=-1/0,M=new F,A=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function C(){if(_=null,g||!a.visible||document.hidden||A())return;let I=performance.now()/1e3;M.copy(u).project(e),!(Math.abs(M.x)>1.3||Math.abs(M.y)>1.3||M.z>1||e.position.distanceToSquared(u)>64)&&(M.copy(e.position),a.worldToLocal(M),M.y-=.55,b(dm(I,M.normalize(),I-S)),i(),_=setTimeout(C,I-S<4.5?40:80))}function E(){!g&&!_&&a.visible&&!A()&&(_=setTimeout(C,70))}let v={action:"pet the cat",meshes:[a]};function w(I,N){if(g||!a.visible||e.position.distanceTo(a.position)>5.5)return!1;I.setFromCamera(N,e),a.updateMatrixWorld(!0);let O=I.intersectObject(a,!1)[0];if(!O)return!1;for(let L=.1;L<O.distance;L+=.12)if(I.ray.at(L,m),!n.gap(m.x,m.z,-1/0,m.y,.025))return!1;return v}function P(){clearTimeout(_),_=null,cancelAnimationFrame(p),p=0,g=!1,y?.(),y=null,b(),a.position.copy(u),a.rotation.set(0,Eo,0),a.scale.setScalar(1),c.material.opacity=1,t.refresh(!1)}function R(){let I=new Audio;d=I;let N=l.querySelector("noms-tour-soundtrack audio"),O=A(),L=null,z=null,V=!1;function W(q){d===I&&(q&&(f=2),P(),!q&&!O&&(S=performance.now()/1e3),E(),i())}function Y(){let q=I.currentTime,ie=Number.isFinite(I.duration)?I.duration:30;b({tuck:be.smootherstep(Math.min(q,ie-q),0,.33)}),c.material.opacity=So(a,u,q,ie),z.update(q,ie),L.update(q,ie,a,z.mesh),i(),p=requestAnimationFrame(Y)}I.onplaying=()=>{N&&!N.muted&&(N.muted=!0,V=!0),!O&&!p&&(z=mm(s,a,u,o),L=_m(s,r,u,e),Y())},I.onended=()=>W(!1),I.onerror=()=>W(!0),y=()=>{d=null,L?.dispose(),z?.dispose(),I.onplaying=I.onended=I.onerror=null,I.pause(),I.removeAttribute("src"),I.load(),V&&(N.muted=!1)},I.src=l.dataset.catSongUrl,I.play().catch(()=>W(!0))}function T(){if(g||!a.visible)return;if(clearTimeout(_),_=null,S=-1/0,b(),g=!0,f++,f===3){f=0,R();return}let I=f===2,N=A(),O=h,L,z=2.014;function V(){y!==X||L!==void 0||(clearTimeout(le),Number.isFinite(O.duration)&&O.duration>0&&(z=O.duration),L=performance.now()-O.currentTime*1e3,p=requestAnimationFrame(Q))}function W(){y!==X||L!==void 0||(O.pause(),V())}let Y=r.material.uniforms.top.value,q=r.material.uniforms.bottom.value,ie=[Y.clone(),q.clone(),s.fog.color.clone()],ye=new Re("#583d96");function X(){clearTimeout(le),O.onplaying=O.onerror=null,O.pause(),O.currentTime=0,Y.copy(ie[0]),q.copy(ie[1]),s.fog.color.copy(ie[2])}function Q(de){let he=Math.max(0,(de-L)/1e3);if(he>=z)P(),E();else{if(!N){let we=8*he/z,Ue=be.smootherstep,ve=Math.sin(Math.min(1,we)*Math.PI)**2;b({tuck:Ue(Math.min(we,8-we),0,1.2)});let se=Ue(we,.72,7.5),U=I?Math.max(0,1-((we-4)/2.2)**2):0;if(a.rotation.y=Eo+Math.PI*2*(I?-8:3)*se,a.scale.set(1+.09*ve,1-.23*ve,1+.09*ve),a.position.y=u.y+U*.55,c.material.opacity=1-.65*U,I){let j=.6*(1-Ue(Math.abs(we-4),0,.96));Y.copy(ie[0]).lerp(ye,j),q.copy(ie[1]).lerp(ye,j),s.fog.color.copy(ie[2]).lerp(ye,j)}}p=requestAnimationFrame(Q)}i()}y=X;let le=setTimeout(W,3e3);O.onplaying=V,O.onerror=W,O.error&&O.load(),O.play().catch(W)}return t.register(w,T),document.addEventListener("visibilitychange",()=>{document.hidden?(t.cancel(),P()):a.visible&&(E(),i())},{signal:x.signal,capture:!0}),{update(I){a.visible=c.visible=(I?.[0]??0)>=.999,a.visible?E():(clearTimeout(_),_=null,S=-1/0,t.cancel(),g&&P())},dispose(){x.abort(),o?.dispose(),P(),h.removeAttribute("src"),h.load(),a.material.map.source.data?.close?.(),a.material.map.dispose();for(let I of[a,c])I.removeFromParent(),I.geometry.dispose(),I.material.dispose()}}}var Mm=3.5;function Zr(s,e,t,n,{prefix:i,directory:r,props:a,bonus:o}){let{tour:c,surface:l}=t,h=c?.querySelector("#explore-reaction-status"),u=c?.dataset[r];if(!l||!u)return;let f=o.trigger?[...a,o.trigger]:a,d=new mt;for(let N of f)for(let O of N.regions)d.union(O);let m=[];for(let N of s)N.traverse(O=>{O.isMesh&&O.userData.name?.startsWith(i)&&m.push(O)});let x=f.flatMap(N=>{let O={...N,trigger:N===o.trigger,action:N.action??"inspect the "+N.label.toLowerCase(),meshes:m.filter(L=>L.userData.name.startsWith(i+N.batch))};return N.separate?N.regions.map(L=>({...O,regions:[L]})):[O]}),g=new Set,p=!1,y=null,b=!1,_=!1,S,M,A=()=>g.size===a.length&&!b;function C(){o.reveal&&(p&&A()&&!n.aborted&&!document.hidden?M??=o.reveal(m):M&&(M(),M=null))}function E(N,O){if(!p||document.hidden||d.distanceToPoint(e.position)>Mm||(N.setFromCamera(O,e),!x.some(z=>z.regions.some(V=>N.ray.intersectsBox(V)))))return;N.far=Mm;let L=N.intersectObjects(m,!1)[0];if(L)return x.find(z=>(!z.trigger||A())&&z.meshes.includes(L.object)&&z.regions.some(V=>V.containsPoint(L.point)))}let v=new Ls,w=new F;function P(){return o.focus?(w.copy(o.focus).project(e),Math.abs(w.x)<.85&&Math.abs(w.y)<.85&&Math.abs(w.z)<1&&E(v,w)?.id===o.subject):!0}function R(){if(t.cancel(),!y)return;let N=y;y=null,_=!1,h&&(h.textContent=""),S?.(),S=null,o.trigger&&(b=!1),C(),N.onplaying=N.onended=N.onerror=null,N.pause(),N.removeAttribute("src"),N.load(),t.refresh()}function T(N){_=!1;let O=y,L=()=>{y===O&&R()};O.onerror=L,O.onplaying=()=>{if(N===o){if(b)return;b=!0,C(),S=o.animate?.(m,O),h&&(h.textContent=N.label)}else g.add(N.id),C(),h&&(h.textContent=o.trigger&&A()?o.hint:`${N.label} \xB7 ${g.size}/${a.length} found`)},O.onended=()=>{if(o.trigger&&N===o&&g.clear(),o.trigger||!A())return R();if(P())return T(o);_=!0,h&&(h.textContent=o.hint)},O.src=u+"/"+N.id+".mp3",O.play().catch(L)}function I(N){y&&!_||(y??=new Audio,y.volume=.35,T(N.trigger||A()&&N.id===o.subject?o:N))}return t.register((N,O)=>!y&&E(N,O),I),document.addEventListener("visibilitychange",()=>{document.hidden&&R(),C()},{signal:n}),n.addEventListener("abort",()=>{R(),C()},{once:!0}),{update(N){let O=(N?.[0]??0)>=.999;p=O,y&&(!O||o.trigger&&d.distanceToPoint(e.position)>6)&&R(),C(),_&&(d.distanceToPoint(e.position)>6?R():P()&&T(o))}}}var Xs=(s,e)=>new mt(new F(...s),new F(...e)),Af="Sandwich and kimchi",Rf=Xs([-21.06,.88,27.68],[-20.86,.99,28.14]),nM=[{id:"sandwich",label:"Grilled cheese",batch:Af,regions:[Rf]},{id:"kimchi",label:"Kimchi bowl",batch:Af,regions:[Xs([-20.95,.82,27.41],[-20.71,1.02,27.65])]},{id:"cheese",label:"Romano & Asiago",action:"inspect the cheese",batch:"Prep island",separate:!0,regions:[Xs([-21.31,.825,27.29],[-21,.92,27.56]),Xs([-20.859,.871,28.038],[-20.725,.895,28.233])]},{id:"pan",label:"Cast-iron skillet",batch:"Fireplace",regions:[Xs([-17.69,.33,29.84],[-17.29,.39,30.24]),Xs([-17.82,.35,29.69],[-17.59,.43,29.94])]},{id:"fireplace",label:"Open fire",action:"inspect the fireplace",batch:"Fireplace",regions:[Xs([-18.29,-.08,29.69],[-16.31,2.67,30.75])]}];function iM(s,e,t){if(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let n=Rf.getCenter(new F),i=new F,r=[];for(let c of s){if(!c.userData.name.startsWith("Unmelted \xB7 "+Af))continue;let l=c.geometry.attributes.position,h=[];for(let u=0;u<l.count;u++)Rf.containsPoint(i.fromBufferAttribute(l,u))&&h.push(u);r.push({position:l,indices:h,rest:l.array.slice()})}let a;function o(){let c=Math.min(1,e.currentTime/e.duration),l=be.smootherstep(Math.min(c,1-c),0,.23),h=2*Math.PI*be.smootherstep(c,.08,.92),u=l*(.42+.025*Math.sin(6*Math.PI*c)),f=Math.cos(h),d=Math.sin(h);for(let{position:m,indices:x,rest:g}of r){for(let p of x){let y=g[3*p]-n.x,b=g[3*p+2]-n.z;m.setXYZ(p,n.x+y*f+b*d,g[3*p+1]+u,n.z+b*f-y*d)}m.needsUpdate=!0}t(),a=requestAnimationFrame(o)}return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a);for(let{position:c,rest:l}of r)c.copyArray(l),c.needsUpdate=!0;t()}}function Em(s,e,t,n,i){return Zr(s,e,t,n,{prefix:"Unmelted \xB7 ",directory:"unmeltedReactions",props:nM,bonus:{id:"bonus",label:"Bonus \xB7 Still unmelted",hint:"5/5 found \xB7 Look at the sandwich",subject:"sandwich",focus:new F(-20.97,.94,28.035),animate:(r,a)=>iM(r,a,i)}})}var Sm=(s,e,t)=>new F(31.31+e,.165+t,23.24+s),qn=(s,e)=>new mt(Sm(...s),Sm(...e)),sM=[{id:"pan",batch:"Chilli jam and prep",label:"Frying pan",regions:[qn([-.16,-.46,.975],[.3,0,1.1]),qn([-.3,-.11,1.02],[-.04,.22,1.18])]},{id:"oil",batch:"Chilli jam and prep",label:"Olive oil",regions:[qn([.635,.03,.9],[.8,.21,1.26])]},{id:"onions",batch:"Chilli jam and prep",label:"Spring onions",regions:[qn([-1.02,-.39,.958],[-.74,-.23,1]),qn([-1.09,-.23,.958],[-.8,-.13,.98])]},{id:"packet",batch:"Chilli jam and prep",label:"Packet rice",regions:[qn([-.765,-.04,.9],[-.53,.11,1.2])]},{id:"jam",batch:"Chilli jam and prep",label:"Chilli jam",regions:[qn([.7,-.51,.9],[.94,-.29,1.27]),qn([.89,-.52,.9],[1.03,-.36,.95])]},{id:"carton",batch:"Chilli jam and prep",label:"Tofu carton",regions:[qn([1.02,-.7,.9],[1.22,-.54,1.12])]},{id:"tofu",batch:"Chilli jam and prep",label:"Broken tofu",regions:[qn([-1.26,-.39,.958],[-1.03,-.23,1.06])]},{id:"rice",batch:"Bowl flip",label:"Fried rice",regions:[qn([-1.23,-.85,.9],[-.82,-.45,1.05])]},{id:"mug",batch:"Counter ceramics",label:"Haiyaa mug",action:"inspect the Haiyaa mug",regions:[qn([-1.25,1.61,.9],[-.99,1.83,1.09])]}],rM={id:"bonus",label:"Bonus \xB7 A free wok"};function wm(s,e,t,n){return Zr(s,e,t,n,{prefix:"Chilli Jam \xB7 ",directory:"chilliJamReactions",props:sM,bonus:rM})}var Xi=be.smootherstep,Jl=Math.PI*2;function Tm(s,e){let n=new Uint8Array(65536);for(let a=0;a<16384;a++){let o=(a%128+.5)/128*2-1,c=(Math.floor(a/128)+.5)/128*2-1,l=Math.hypot(o,c),h=Math.cos(10*Math.atan2(c,o))**8,u=(1-Xi(l,.03,1))*(.34+.48*h)+.48*Math.exp(-l*11);n.set([255,165,38,Math.min(255,u*255)],a*4)}let i=new _n(n,128,128);i.magFilter=i.minFilter=Ct,i.needsUpdate=!0;let r=new Ta(new wr({map:i,blending:Qn,depthWrite:!1,toneMapped:!1}));return r.position.copy(e),r.scale.setScalar(1.25),s.add(r),{sprite:r,dispose(){r.removeFromParent(),r.material.dispose(),i.dispose()}}}function Am(s,e,t,n){let i,r;return{reveal(a){let o=Tm(s,e.getCenter(new F));n(),i??=aM(a);let c;function l(){r=i.next().value,r||(c=setTimeout(l,0))}return r||(c=setTimeout(l,0)),()=>{clearTimeout(c),o.dispose(),n()}},animate(a,o){for(;!r;)r=i.next().value;return lM(s,a,e,t,o,n,r)}}}var wo=.223,Rm=.088,Cm=4.31;function*aM(s){let a=new Float32Array(105600),o=d=>Math.floor((d-89)*40),c=d=>Math.floor((d- -44)*40),l=new F,h=new F,u=new F,f=0;for(let{geometry:d}of s){let{index:m,attributes:{position:x}}=d;for(let g=0;g<m.count;g+=3){if(++f%4096===0&&(yield),l.fromBufferAttribute(x,m.getX(g)),h.fromBufferAttribute(x,m.getX(g+1)),u.fromBufferAttribute(x,m.getX(g+2)),Math.min(l.y,h.y,u.y)>Cm)continue;let p=Math.max(l.y,h.y,u.y),y=Math.max(0,o(Math.min(l.x,h.x,u.x))),b=Math.min(239,o(Math.max(l.x,h.x,u.x))),_=Math.max(0,c(Math.min(l.z,h.z,u.z))),S=Math.min(439,c(Math.max(l.z,h.z,u.z)));for(let M=_;M<=S;M++)for(let A=M*240+y;A<=M*240+b;A++)p>a[A]&&(a[A]=p)}}return(d,m,x)=>{let g=o(d-x),p=o(d+x),y=c(m-x),b=c(m+x),_=1/0,S=0;for(let M=y;M<=b;M++)for(let A=M*240+g;A<=M*240+p;A++)_=Math.min(_,a[A]),S=Math.max(S,a[A]);if(S-_<.004&&_>=1.24&&S<2.4)return S}}function oM(s,e){let t=[];function n(i,r,a,o,c,l,h,u=!1){for(let f=0;f<c;f++)t.push({x:i,base:r+f*2*Rm*o,z:a,scale:o,pop:u,start:l+f*h,yaw:Math.random()*Jl,spin:(Math.random()<.5?-1:1)*Jl})}for(let i=0;i<6;i++){let r=Jl*i/6;n(e.x+.13*Math.cos(r),2.51,e.z+.13*Math.sin(r),.28,1,1.45+i*.16,0,!0)}for(let i=91.42;i<93.58;i+=.29)for(let r=-36.24;r<-34.35;r+=.29){if(Math.hypot(i-e.x,r-e.z)<wo*(1.68+.63))continue;let a=s(i,r,wo*.63);a!==void 0&&n(i,a,r,.63,4+Math.floor(Math.random()*5),2.4+Math.random()*1.5,.72)}for(let i=89.86;i<93.5;i+=.29)for(let r=-43.3;r<-37;r+=.29){let a=s(i,r,wo*.63);a<1.3&&n(i,a,r,.63,3,3+Math.random()*4,.95)}for(let i=91.1;i<92.04;i+=.184)for(let r=-41.98;r<-38.99;r+=.184){let a=s(i,r,wo*.4);a>=2.16&&n(i,a,r,.4,4,1.35+Math.random()*1.5,.72,!0)}return t.sort((i,r)=>i.start-r.start)}function cM(s,e,t,n){let{position:i}=s.geometry.attributes,r=new F,a=new Set;for(let f=0;f<i.count;f++)e.containsPoint(r.fromBufferAttribute(i,f))&&a.add(f);if(!a.size)return;let o=s.geometry.clone(),c=[],l=o.index;for(let f=0;f<l.count;f+=3){let d=l.getX(f),m=l.getX(f+1),x=l.getX(f+2);a.has(d)&&a.has(m)&&a.has(x)&&c.push(d,m,x)}o.setIndex(c),o.translate(-t.x,-t.y,-t.z);let h=new ut(o,s.material,n.length);if(h.frustumCulled=!1,h.instanceMatrix.setUsage(Rt),o.attributes.color){let f=[16737860,16773835,6549418,16755554].map(d=>new Re(d));n.forEach((d,m)=>h.setColorAt(m,f[m%f.length]))}let u=i.array.slice();return{batch:h,moveOriginal(f){for(let d of a)r.fromArray(u,d*3).sub(t).applyMatrix4(f),i.setXYZ(d,r.x,r.y,r.z);i.needsUpdate=!0},dispose(){i.copyArray(u),i.needsUpdate=!0,h.removeFromParent(),h.dispose(),o.dispose()}}}function lM(s,e,t,n,i,r,a){let o=t.getCenter(new F),c=Tm(s,o),l=oM(a,o),h=e.filter(x=>x.userData.name.startsWith("Stock Pot \xB7 Stockroom")).map(x=>cM(x,t,o,l)).filter(Boolean);for(let x of h)s.add(x.batch);let u=new $e,f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,d;function m(){let x=f?9.9:i.currentTime,g=f?.75:Xi(x,0,1.45)*(1-Xi(x,9.8,11.65));u.position.copy(o),u.position.y+=g*(.35+.035*Math.sin(x*4)),u.rotation.set(0,f?0:Jl*3*Xi(x,0,11.65),0),u.scale.setScalar(1+.68*g),u.updateMatrix();for(let y of h)y.moveOriginal(u.matrix);c.sprite.position.copy(u.position),c.sprite.material.rotation=x*.38,c.sprite.scale.setScalar(1.25+.65*g);let p=0;for(let y of l){let b=x-y.start;if(b<0)break;let _=y.base>=2.5,S=_&&!f?1-Xi(x,9,9.8):1-Xi(x,10,11.9),M=y.base+Rm*y.scale,A=Cm-wo*y.scale-M,C=y.pop?.54:Math.sqrt(2*A/9.81),E=Math.min(1,b/C),v=be.clamp((b-C)/.16,0,1),w=y.pop?(_?.09:.31)*4*E*(1-E):A*(1-E*E);u.position.set(y.x,M+w+.06*4*v*(1-v),y.z);let P=y.pop?0:y.spin*(1-Xi(E,0,.84));u.rotation.set(P,y.yaw+E*y.spin,0);let R=Xi(u.position.distanceToSquared(n.position),.09,.4);u.scale.setScalar(y.scale*Xi(b,0,.12)*S*R),u.updateMatrix();for(let T of h)T.batch.setMatrixAt(p,u.matrix);p++}for(let{batch:y}of h)y.count=p,y.instanceMatrix.needsUpdate=!0;r(),f||(d=requestAnimationFrame(m))}return m(),()=>{d&&cancelAnimationFrame(d);for(let x of h)x.dispose();c.dispose(),r()}}var Pm=(s,e,t)=>new F(88.25+e,1.25+t,s-44.5),js=(s,e)=>new mt(Pm(...s),Pm(...e)),hM=[{id:"pot",label:"Beef stock pot",action:"add a stock pot",batch:"Island",separate:!0,regions:[js([4.13,2.95,.921],[4.4,3.23,1.125]),js([3.98,3.45,.921],[4.32,3.57,1.13])]},{id:"salt",label:"Salt mill",action:"season with salt",batch:"Studio",regions:[js([3.9,5.59,.921],[4.06,5.75,1.3])]},{id:"pan",label:"Peppercorn sauce",action:"taste the sauce",batch:"Island",regions:[js([4.46,2.94,1.014],[4.88,3.36,1.13]),js([4.82,3.21,1.07],[5.27,3.49,1.2])]},{id:"stockroom",label:"Emergency supplies",action:"check the inventory",batch:"Stockroom",regions:[js([8.6,5.44,.22],[10.2,5.92,2.45])]}],Im=js([9.28,3.62,1.252],[9.64,3.9,1.44]);function Dm(s,e,t,n,i){let r=s[1],a=Im.clone();return a.min.y+=.009,Zr(s,e,t,n,{prefix:"Stock Pot \xB7 ",directory:"stockPotReactions",props:hM,bonus:{id:"bonus",label:"Stock Pot Apocalypse",hint:"4/4 found \xB7 Find the golden pot in the stockroom",trigger:{action:"add one more stock pot",batch:"Stockroom",regions:[a]},...Am(r,Im,e,i)}})}function Fm(s){let e=new Pe;e.position.set(16,2.32625,-84.3),e.rotation.y=-Math.PI/2,s.add(e);let t=new Pe;t.userData.name="Ham & Cheese \xB7 Sleeve",t.position.set(.56,0,-.415),t.rotation.y=.28;let n=fM();n.name="Knit",n.position.y=.0606,n.rotation.z=-Math.PI/2,t.add(n),e.add(t);let i=Lm(.25,.085);i.name="Sleeve shadow",i.position.copy(t.position),i.rotation.y=t.rotation.y,e.add(i);let r=new Pe;r.userData.name="Ham & Cheese \xB7 Hole",r.position.set(.149,0,.118);let a=pM();a.name="Sausage",a.position.y=.113,r.add(dM(),a),e.add(r);let o=Lm(.164,.164);o.position.copy(r.position),e.add(o),e.updateWorldMatrix(!0,!0)}function Lm(s,e){let t=new Rn(1,32);t.rotateX(-Math.PI/2),t.scale(s,1,e),t.translate(0,.001,0);let n=new Float32Array(t.attributes.position.count*4);n[3]=.62,t.setAttribute("color",new Tt(n,4));let i=new Oe(t,new Qe({transparent:!0,vertexColors:!0,depthWrite:!1,toneMapped:!1}));return i.raycast=()=>{},i}function Cf(s,e,t,n=null){let i=new kn(s.map(([l,h])=>new ue(h,l)),e),{position:r,normal:a,uv:o}=i.attributes,c=[];for(let l=0;l<r.count;l++){let h=l%s.length,u=o.getX(l)*Math.PI*2,f=.77+.2*a.getY(l)+.17*Math.cos(u+.65),d=t(h,u,r,o,l);c.push(d.r*f,d.g*f,d.b*f)}return i.setAttribute("color",new qe(c,3)),i.computeBoundingSphere(),new Oe(i,new Qe({vertexColors:!0,toneMapped:!1,map:n}))}function uM(){let t=new Uint8Array(262144),n=new Re(1480029),i=new Re(16774103),r=new Re(15350085);for(let o=0;o<256;o++)for(let c=0;c<256;c++){let l=Math.floor(o/8),h=Math.floor(c/8),u=Math.abs((c%8+.5)/8-.5),f=(o%8+.5)/8,d=l<5?u*2:(f-u*1.45+1)%1,m=.57+.43*Math.sin(Math.PI*d),x=l<11?n:l<21?i:r;(l===6||l===25)&&(x=i);let g=Math.abs(l-16)+Math.abs(h%8-4);(g===3||g===0)&&(x=h%16<8?r:n);let p=(o*256+c)*4;t[p]=x.r*m*255,t[p+1]=x.g*m*255,t[p+2]=x.b*m*255,t[p+3]=255}let a=new _n(t,256,256);return a.generateMipmaps=!0,a.minFilter=an,a.magFilter=Ct,a.wrapS=Nn,a.needsUpdate=!0,a}function fM(){return Cf([[-.105,0],[-.106,.043],[-.174,.045],[-.18,.05],[-.18,.059],[-.173,.064],[-.129,.064],[-.123,.06],[-.122,.054],[-.09,.056],[-.025,.053],[.025,.054],[.08,.053],[.12,.051],[.147,.045],[.165,.032],[.174,.018],[.177,0]],48,(e,t,n,i,r)=>{let a=n.getY(r);i.setY(r,(a+.18)/.358);let o=.002*Math.cos(94*a+Math.cos(t)*1.5);return n.setX(r,n.getX(r)+o*Math.sin(t)+.008*Math.sin(a*13)),new Re().setScalar(e<3?.2:.98+46*o)},uM())}function dM(){let s=[[0,.119,6960414],[.008,.128,9850918],[.018,.13,12480561],[.022,.13,7615511],[.025,.13,14719302],[.087,.13,13007937],[.09,.13,7943957],[.094,.13,16104305],[.102,.126,15112014],[.105,.12,16039801],[.105,.071,13993278],[.101,.066,9258012],[.087,.064,6170902],[.024,.064,2494219],[.006,.057,1247494],[.006,0,1050117]];return Cf(s,64,(e,t)=>new Re(s[e][2]).multiplyScalar(.94+.09*Math.sin(23*t+.4*Math.sin(e))))}function pM(){let s=[[-.106,0],[-.103,.008],[-.098,.005],[-.094,.016],[-.087,.028],[-.078,.035]];for(let e=-16;e<=16;e++)s.push([e*.0045,.038]);for(let e=5;e>=0;e--)s.push([-s[e][0],s[e][1]]);return Cf(s,32,(e,t,n,i,r)=>{let a=n.getY(r),o=.023*(1-(a/.105)**2)-.011;n.setX(r,n.getX(r)+o);let c=Math.cos(175*a+2*Math.sin(t)),l=new Re(Math.abs(a)>.095?9779238:15562808);Math.abs(a)<.072&&c>.45&&l.lerp(new Re(6365971),(c-.45)*1.65);let h=Math.max(0,Math.cos(t+.46))**54;return l.multiplyScalar(.95+.08*Math.cos(e*6+t*8)).addScalar(.15*h)})}var Nm={prefix:"Ham & Cheese \xB7 ",install:Fm,props:[{name:"Ham",movingPart:"Diced ham",action:"add ham to the pasta",audio:"grandmotherWheelsUrl",label:"If my grandmother had wheels\u2026",animate:gM},{name:"Sleeve",action:"inspect the knitted sleeve",label:"The Naked Chef \xB7 National Television Awards, 2011",audio:"knittedSleeveUrl",animate:xM},{name:"Hole",action:"pop the sausage out",label:"Sausage in the hole!",audio:"sausageInAHoleUrl",animate:bM}]},ls=be.smootherstep,mM=new F(15.98,2.376,-83.78),Um=.55;function gM({pivot:s,origin:e,movingMeshes:t}){if(!s)return;let n=t.map(a=>{let o=a.geometry.attributes.position,c=new Float32Array(o.count),l=new Float32Array(o.count);for(let h=0;h<o.count;h++){c[h]=o.getY(h);let u=o.getX(h)-e.x,f=o.getZ(h)-e.z;l[h]=3.2*Um*(u*u+f*f)}return{vertices:o,heights:c,drop:l}}),i=0;function r(a){if(i!==a){i=a;for(let{vertices:o,heights:c,drop:l}of n){for(let h=0;h<o.count;h++)o.setY(h,c[h]-a*l[h]);o.needsUpdate=!0}}}return{draw(a,o){let c=Math.min(1,o/.85);return s.position.lerpVectors(e,mM,c),s.position.y+=1.2*c*(1-c),s.scale.setScalar(be.lerp(1,Um,ls(c,0,1))),r(ls(c,.78,1)),s.rotation.y=.55*Math.sin(Math.PI*c),c===1},finish(){r(0),s.position.copy(e),s.scale.setScalar(1),s.rotation.y=0}}}function xM({node:s}){let e=s.getObjectByName("Knit"),t=e.position.y,n=e.rotation.z,i=s.parent.getObjectByName("Sleeve shadow");return{draw(r){let a=ls(r,.03,.26)-ls(r,.84,1),o=ls(r,.61,.76)-ls(r,.8,.9);e.position.y=t+.2*a+.05*Math.sin(Math.PI*a)-.044*o,i.material.opacity=1-.8*a,e.rotation.x=.52*o,e.rotation.y=2*Math.PI*ls(r,.25,.55),e.rotation.z=n*(1-a)+.18*Math.sin(5*Math.PI*r)*a},finish(){e.position.y=t,e.rotation.set(0,0,n),i.material.opacity=1}}}function bM({node:s}){let e=s.getObjectByName("Sausage"),t=e.position.y;return{draw(n,i){let r=Number.isFinite(i)?i:2.59,a=be.clamp((r-1.68)/.76,0,1),o=(c,l)=>Math.max(0,1-((r-c)/l)**2);e.position.y=t+1.56*a*(1-a)+.052*o(2.59,.15)+.075*o(4.07,.18)+.095*o(5.17,.2)+.14*o(6.58,.24),e.rotation.x=2*Math.PI*ls(a,.16,.84)},finish(){e.position.y=t,e.rotation.x=0}}}var Om={prefix:"French Alliums \xB7 ",props:[{name:"Onion",movingPart:"Onion",action:"pronounce onion",audio:"onyoUrl",label:"ONYO!",animate:_M}]},Pf=be.smootherstep,yM=[1.29,1.84,3.61,4.07,4.78,6.05,7.12,7.78,9.42,10.27,10.99,12.95,15.01,16.02,16.74,17.8,19,19.71,20.55,21.29,22,22.65,23.07,23.81,24.21,24.75];function _M({pivot:s,origin:e},t){let n=new Pe;return n.position.copy(e),n.rotation.y=be.degToRad(104),t.add(n),[7,6,5,4,3,1].forEach((r,a)=>{for(let o=0;o<r;o++){let c=s.clone(),l=(o-(r-1)/2)*.089;c.position.set(l,a*.074+(r===1?.016:0),.152),c.rotation.y=n.children.length*2.4,n.add(c)}}),{draw(r,a){n.children.forEach((o,c)=>{let l=a-yM[c];if(o.visible=l>=0,!o.visible)return;let h=Pf(l,0,.135),u=Pf(l,.135,.29);o.scale.setScalar(.43*(1.18*h-.18*u)),o.rotation.z=(c%2?1:-1)*.4*(1-u)}),n.scale.setScalar(1-Pf(r,.978,1))},finish(){n.removeFromParent()}}}var Jt=be.smootherstep,vM=3.351,km=[0,0,0,0,0,0,1,1,2,7,9,7,6,9,7,2,7,7,5,6,4,3,3,1,1,1,0,1,2,2,5,7,6,8,9,8,9,9,7,6,5,3,2,2,1,1,1,1];function Bm(s,e,t){let n=new Pe;s.getCenter(n.position),n.position.add(new F(-.051,.064,-.099));let i=t.position.distanceTo(n.position);n.scale.setScalar(t.aspect<1?Math.min(.87,.36*i):.87),n.rotation.y=Math.atan2(t.position.x-n.position.x,t.position.z-n.position.z),e.add(n);let r=new ft(1,16,12),a=r.attributes.normal,o=[];for(let C=0;C<a.count;C++){let E=.68+.28*a.getY(C)-.14*a.getX(C)+.1*a.getZ(C);o.push(E,E,E)}r.setAttribute("color",new qe(o,3));let c=new Map;function l(C,E,v,w,P,R,T,I,N=0){c.has(E)||c.set(E,new Qe({color:E,vertexColors:!0}));let O=new Oe(r,c.get(E));return O.position.set(v,w,P),O.scale.set(R,T,I),O.rotation.z=N,C.add(O),O}function h(C,E,v,w){let P=new Pe;return P.position.set(E,v,w),C.add(P),P}let u=16760713,f=3744042,d=16776173,m=14233399,x=h(n,0,0,0),g=h(x,0,.03,0),p=h(x,0,.16,0);p.name="Waist";let y=h(p,0,.3,0);l(p,1205327,0,.083,0,.099,.13,.08),l(p,d,0,.153,.055,.045,.064,.024),l(y,u,0,0,0,.13,.135,.117),l(y,f,0,.06,-.034,.142,.113,.115),l(y,f,-.043,.13,.058,.115,.055,.074,.27),l(y,f,.083,.113,.054,.067,.042,.052,-.6),l(y,16160360,0,-.014,.112,.027,.02,.025);let b=h(y,0,-.069,.102);b.name="Mouth",b.rotation.x=.53,l(b,4200234,0,0,0,.041,.035,.011),l(b,16742528,0,-.018,.007,.023,.012,.005),l(b,d,0,.019,.007,.029,.008,.005);let _=[];for(let C of[-1,1]){l(g,2502729,C*.036,.075,0,.034,.092,.04),l(x,f,C*.026,.027,.006,.041,.028,.062),l(p,m,C*.032,.154,.087,.031,.024,.014,C*.3),l(y,u,C*.129,0,0,.026,.036,.02);let E=h(y,C*.051,.021,.1);l(E,d,0,0,0,.035,.044,.023);let v=h(E,0,.003,.02);l(v,f,0,0,0,.018,.025,.009),l(v,d,-.005,.009,.009,.006,.007,.003);let w=l(y,f,C*.054,.075,.105,.038,.009,.009);l(y,f,C*.03,-.035,.118,.037,.014,.012,C*.18);let P=h(p,C*.077,.127,0);l(P,d,0,-.041,0,.034,.065,.035);let R=h(P,0,-.089,0);l(R,d,0,-.033,0,.029,.057,.031),l(R,d,0,-.071,0,.034,.014,.036),l(R,u,0,-.101,0,.031,.039,.028),l(R,u,-C*.014,-.092,.022,.016,.023,.016),_.push({side:C,eye:E,pupil:v,brow:w,shoulder:P,elbow:R})}l(p,m,0,.154,.1,.016,.017,.014);for(let C=0;C<3;C++)l(p,16763740,0,.1-.035*C,.08,.008,.008,.005);let S=16774108,M=Array.from({length:20},()=>l(n,S,0,0,0,1,1,1)),A=c.get(S);return A.transparent=!0,A.depthWrite=!1,{draw(C){let E=Jt(C,0,.12),v=Jt(C,.865,.98);x.scale.setScalar(E-v);let w=C*vM,P=Jt(w,.27,.73),R=Jt(w,1.18,1.52)-Jt(w,1.52,1.8),T=Jt(w,1.49,1.82),I=Jt(w,1.83,2.28),N=Jt(w,2.47,2.88),O=T-.34*I-.54*N,L=.54*(1-P)+.32*R-.13*(T-I);g.scale.y=1-L,p.position.y=.16-.13*L,p.rotation.set(.52*L-.24*O,-.32*P+.57*T,.13*P-.3*T+.12*I,"YXZ");let z=Jt(w,.66,.88)-Jt(w,.88,1.14),V=Jt(w,1.32,1.5),W=Jt(w,1.43,1.77),Y=Jt(w,1.21,1.29)-Jt(w,1.29,1.37);y.rotation.set(-.13-.29*L+.15*R+.1*z+.075*O,.13*P+.26*W-.16*I-.2*N,-.17*P+.33*W-.23*I,"YXZ");for(let{side:de,eye:he,pupil:we,brow:Ue,shoulder:ve,elbow:se}of _)ve.rotation.set(.22+.61*O,0,de*(.26+.37*R+.14*O)),se.rotation.set(-.68+.32*O,0,-de*(.34+.36*R)),he.scale.y=(.76+.21*O-.13*R)*(1-.93*Y),we.position.x=-.006*de-.005+.016*V-.009*N,Ue.position.y=.065+.004*O-.008*R-de*.008*(1-W),Ue.rotation.z=de*(.29-.14*O-.36*N);let q=w/.06,ie=Math.floor(q),ye=be.lerp(km[ie]??0,km[ie+1]??0,q-ie)/9,X=Jt(w,1.93,2.09)-Jt(w,2.55,2.78);b.scale.set(.93+.16*R-.39*X,.12+ye*(.76+.31*X),1),b.rotation.z=.13*(P-W);let Q=C>=.815,le=Q?(C-.815)/.185:C/.205;A.opacity=.96*(1-Jt(le,.46,1)),M.forEach((de,he)=>{if(de.visible=le<1,!de.visible)return;let we=he*2.4+le*.7,Ue=le*(.32+.07*(he%4));de.position.set(Math.cos(we)*Ue,(Q?.17:.1)+le*(.26+.28*Math.sin(we)),.14+.09*Math.sin(he)),de.scale.setScalar((.09+.02*(he%4))*Jt(le,0,.32)*(1-Jt(le,.55,1)))})},finish(){n.removeFromParent(),r.dispose();for(let C of c.values())C.dispose()}}}var zm={prefix:"Nino\u2019s \xB7 ",props:[{name:"Bell",action:"ring the bell",audio:"myNameIsNinoUrl",label:"My name\u2019s NINOOO!",animate:({bounds:s},e,t)=>Bm(s,e,t)},{name:"Photos",movingPart:"Photos",action:"inspect the cleaning photos",label:"8:00\u20138:02 AM \xB7 An entire cleaning shift.",durationMs:3200,animate:MM}]};function MM({pivot:s,origin:e}){return{draw(t){let n=be.smootherstep(Math.min(t,1-t),0,.16);s.position.y=e.y+.145*n,s.rotation.y=.12*Math.sin(t*4*Math.PI)*n},finish(){s.position.copy(e),s.rotation.y=0}}}function Ks(s,e,t,n,i){let r=new gt,a=new Tt(new Float32Array(3*n*i),3);a.setUsage(Rt),r.setAttribute("position",a);let o=[];for(let h=0;h<i-1;h++)for(let u=0;u<n;u++){let f=h*n+u,d=h*n+(u+1)%n;o.push(f,d,f+n,d,d+n,f+n)}r.setIndex(o);let c=new at({color:t,roughness:.17,side:vt}),l=new Oe(r,c);return l.name=e,l.frustumCulled=!1,s.add(l),{mesh:l,set(h,u,f,d,m){a.setXYZ(u*n+h,f,d,m)},update(){a.needsUpdate=!0,r.computeVertexNormals()}}}var{smootherstep:un,lerp:If,clamp:EM}=be,{sin:hn,cos:us,PI:SM}=Math,To=2*SM,Hm=new F(0,1,0),ji=(s,e,t)=>new F(s,e,t),Zl=[12261130,16104192],hs=.27,Df=[[2.5,0,1.28,-1.613,-1.28,-.01,1.978,.199],[3.22,1,1.23,-1.613,1.99,.21,2.099,.142],[4.54,0,1.21,-1.162,-2.174,-1.536,1.48,.364],[5.05,1,1.19,-1.613,-1.309,.063,1.84,.131],[6.48,0,1.48,-1.613,.247,2.02,2.04,.174],[7.05,1,1.37,-1.162,-1.57,-2.141,1.32,.293],[8.48,0,1.11,.902,-.64,.097,.591,.061],[8.99,1,1.29,.902,.505,.053,.265,.144],[10.04,0,1.35,-1.613,1.893,-.888,2.174,.106],[10.46,1,1.18,-1.613,-1.194,1.95,1.959,.104]];function Ao(s,e){let[t,,,n,i,r,a,o]=s,c=e-.48*hn(To*e)/To,l=If(i,r,c),h=a+o*(.77*hn(e*To*(1.36+.37*us(t))+t)+.19*hn(e*23+t*2));return n>0?ji(l,n,h):ji(l,h,n)}function Vm(s,e){let t=s?1:-1,n=un(e,1.65+.63*s,2.43+.63*s),i=ji(-.195+.132*s,1.009,-.045),r=un(e,11.69,12.34),a=i.clone().lerp(ji(t*(.83+.47*Math.sin(e*2.12+s)),1.576+.287*Math.cos(3.24*e+s),-.12+.232*Math.cos(e*3.1)),n*(1-r)),o=Hm.clone(),c=0;for(let u of Df){let[f,d,m]=u;if(s!==d)continue;let x=un(e,f-.34,f)-un(e,f+m,f+m+.32);if(!x)continue;let g=Ao(u,EM((e-f)/m,0,1)).sub(a);g.y+=4.9*hs**2,o.lerp(g.normalize(),x).normalize(),c=x*Lf(e,s)}let l=1+n*(1-r)*.94,h=l*(1+.045*c);return{position:a,direction:o,length:h,pulse:c,width:l*(1-.055*c),nozzle:a.clone().addScaledVector(o,.185*h)}}function Lf(s,e){return .5+.5*hn(s*(e?14:16)+e+.46*hn(6*s))}function wM(s,e){let t=s.children.slice(0,4).map(({geometry:n})=>{let i=n.attributes.position;return i.setUsage(Rt),{geometry:n,positions:i,rest:i.array.slice()}});return n=>{let{position:i,direction:r,length:a,width:o,pulse:c}=Vm(e,n);s.position.copy(i),s.quaternion.setFromUnitVectors(Hm,r),s.scale.set(o,a,o);for(let{geometry:l,positions:h,rest:u}of t){for(let f=0;f<h.count;f++){let d=c*(1-un(Math.abs(u[3*f+1]+.015),0,.092));h.setX(f,u[3*f]*(1-.25*d)),h.setZ(f,u[3*f+2]*(1-.18*d))}h.needsUpdate=!0,l.computeVertexNormals()}}}var $r=10,Ys=48;function TM(s,e,t){let[n,i,r]=e,a=Zl[i],o=Ks(s,"Sauce jet",a,$r,Ys+1),c=Array.from({length:Ys+1},()=>ji()),l=ji(),h=ji(),u=ji(),f=new Float32Array(Ys+1);function d(m,x,g){let p=x-g,y=Vm(i,n+p).nozzle;m.lerpVectors(y,Ao(e,p/r),g/hs),m.y+=4.905*g*(hs-g)}return m=>{let x=m-n;if(o.mesh.visible=x>0&&x<r+hs,!o.mesh.visible)return;let g=Math.max(0,x-r),p=Math.min(x,hs);for(let b=0;b<=Ys;b++){let _=If(g,p,b/Ys);d(c[b],x,_);let S=Lf(m-_,i),M=_/hs,A=Math.min(x-_,r-x+_),C=1-un(M,.22,.8)*(1-un(S,.014,.18)),E=If(.011,.008+.012*S,un(M,0,.2));f[b]=E*C*un(A,0,.013)*(1+.43*(1-un(A,.01,.035)))}h.set(1,0,0);for(let b=0;b<=Ys;b++){l.subVectors(c[Math.min(b+1,Ys)],c[Math.max(b-1,0)]).normalize(),Math.abs(h.dot(l))>.999&&h.set(0,1,0),u.crossVectors(l,h).normalize(),h.crossVectors(u,l);let _=c[b];for(let S=0;S<$r;S++){let M=To*S/$r,A=f[b]*us(M),C=f[b]*hn(M);o.set(S,b,_.x+A*h.x+C*u.x,_.y+A*h.y+C*u.y,_.z+A*h.z+C*u.z)}}o.update();let y=ji();for(let b=Math.ceil((x-p)/.039);b*.039<=x-g;b++){let _=x-b*.039;d(y,x,_);let S=(.006+.003*hn(b*4))*un(_,0,.09);t(a,y.x+.21*_*hn(b*7),y.y-_*_*(.8+.61*us(b)),y.z+.17*_*us(b*4),S,S*1.36,S)}}}function AM(s,e,t){let[n,i,r,a]=e,o=Zl[i],c=a<0,l=96,h=Ks(s,"Sauce trail",o,$r,l+1),u=Array.from({length:l+1},(d,m)=>{let x=m/l,g=Ao(e,x),p=Ao(e,x+.001).sub(Ao(e,x-.001)),y=p.length()/(.002*r);p.normalize();let _=(.017+.016*Lf(n+x*r,i))/Math.sqrt(.4+y*.48);return{p:g,dx:c?-p.y:-p.z,dy:p.x,width:_,arrival:n+x*r+hs}}),f=a>-1.3?.76:1.8;return(d,m)=>{let x=d-n-hs;if(h.mesh.visible=x>0&&m>0,!!h.mesh.visible){for(let[g,{p,dx:y,dy:b,width:_,arrival:S}]of u.entries()){let M=d-S,A=un(M,0,.53),C=_*m*un(M,0,.024),E=c?.48*C*un(M,0,1.28):0;for(let P=0;P<$r;P++){let R=To*P/$r,T=C*us(R)*(1+A*(c?.2:.59)+.085*hn(g*1.55+R)),I=C*hn(R)*(.59-.25*A)+(c?.006*m:0);h.set(P,g,p.x+T*y,p.y-E+(c?T*b:I),p.z+(c?I:T*b))}if(M<=0||g%6)continue;let v=g*2.11+n*5,w=C*(1.13+.38*us(v));if(c){let R=Math.min(Math.max(0,p.y-f),(.038+.154*hn(v)**2)*Math.sqrt(w/.028))*un(M,0,1.25+.7*hn(v)),T=w*(1-.62*A);t(o,p.x,p.y-E,p.z,w,w*.89,C*.44),t(o,p.x,p.y-R*.5,p.z+.002*m,T,R*.5+T,T*.69),t(o,p.x,p.y-R,p.z,T*1.27,T*1.69,T*.84)}else t(o,p.x,p.y,p.z,w*(1+.88*A),w*(.59-.38*A),w*(1+.44*A));for(let P=0;P<4;P++){let R=v+P*2.4,T=.09+.115*hn(3*R)**2,I=Math.min(M,T),N=(.027+.057*us(7*R)**2)*I/T,O=4.905*I*(T-I),L=un(M,T,T+.105),z=(.004+.007*hn(R*4)**2)*m,V=z*(1-.6*L),W=z*(1+.49*L);t(o,p.x+N*us(R),p.y+(c?N*hn(R)-E:O),p.z+(c?O:N*hn(R)),W,c?W:V,c?V:W)}}h.update()}}}function Gm(s,e,t){let n=[...e.map(wM),...Df.map(i=>TM(s,i,t)),...Df.map(i=>AM(s,i,t))];return(i,r)=>{for(let a of n)a(i,r)}}var{smootherstep:Wt,lerp:RM}=be,{sin:Xt,cos:fn,PI:Wm}=Math,Ff=2*Wm,Qr=9.81,Uf=.929,$l=.9,Ro=-1.32;function qm(s,e,t,n){let{x:i,z:r,radius:a,soup:o,pop:c}=e,l=r<-1.7,h=l?.492:i,u=new Pe;u.name="Boil-over",s.add(u);let f=72,d=Ks(u,"Rolling boil",o,f,21),m=Ks(u,"Hob spill",o,24,28),x=[-1,0,1].map(()=>Ks(u,"Cascade",o,12,31)),g=l?16775398:16759907,p=l?1.15:.65,y=Math.sqrt(2*$l/Qr),b=l?0:2.57;function _(C){let E=Wt(C,7.2,9.2)*(1-Wt(C,12.1,13.9)),v=.75+.16*fn(8*C+b)+.09*Xt(13*C);return Wt(C-c,0,.37)*(.43+.57*E)*v*(1-Wt(C,12.7,14.27))}function S(C,E){let v=_(C),w=t-.014+.021*Wt(v,0,.21);function P(R,T){let I=Xt(4*R+8*C+b+3*T)+.55*fn(9*R-13*C+T);return w+v*(.012*T*I+(1-T*T)*(.061+.018*Xt(13*C)))}for(let R=0;R<f;R++){let T=Ff*R/f,I=Xt(T),N=fn(T),O=(q,ie,ye)=>d.set(R,q,i+ie*I,ye,r+ie*N);for(let q=0;q<=8;q++){let ie=q/8;O(q,a*ie,P(T,ie))}let L=P(T,1),z=Wt(.58*fn(T*4+b)+.46*Xt(T*7+.7*Xt(4*C))+.28*Xt(13*T+2*C)+.13*fn(21*T-6*C),-.45,.68),V=_(C-.13),W=(L-Uf)*Wt(V*z,0,.17),Y=(.008+.019*z)*Wt(v,0,.33);O(9,a+Y*.73,L-.002),O(10,a+Y,L-.011);for(let q=1;q<=10;q++){let ie=q/10,ye=.21*Xt(17*C-8*ie+T*9)+.09*Xt(26*C-17*ie+5*T),X=Y*(.77-.39*ie+ye*ie+.68*ie**7)-.008*Wt(ie,.89,1);O(10+q,a+X,L-.011-(W-.011)*ie)}}d.update();for(let R=0;R<44;R++){let T=R*2.4+b,I=Math.sqrt(R*.618%1),N=(C*(1.64+.59*Xt(R))+R*.381)%1,O=(.011+.011*I)*Math.sin(Wm*N)**.48*Math.sqrt(v)*E,L=a*I*(.86+.16*N);n(R%3?o:g,i+L*Xt(T),P(T,I),r+L*fn(T),O,O*.84,O)}for(let R=0;R<40;R++){let T=.65+.19*fn(R),I=(C+R*.39)%T,N=_(C-I),O=R*2.4+b,L=(.9+1.79*N)*(.84+.16*Xt(R*5)),z=.036+I*(.18+.76*N)*(.71+.29*fn(R*3)),V=t+.024+I*(L-.5*Qr*I);if(!N||V<(z<a?t:Uf))continue;let W=(.007+.006*N)*(.8+.2*fn(R*7))*E*Wt(N,0,.23);n(R%4?o:g,i+Xt(O)*z,V,r+fn(O)*z,W,W*(1+.49*Math.abs(L-Qr*I)),W)}}function M(C,E){let v=C-c,w=Wt(v,.25,p);if(m.mesh.visible=w>0,!!w){for(let P=0;P<28;P++){let R=P/27*w,T=_(C-.23-R*(p-.23)),I=l?i+.185*Wt(R,0,.54)-.043*Wt(R,.74,1):i,N=RM(r,Ro+.015,R),O=Uf-.029*Wt(N,-1.401,-1.37),L=l?1-.76*Wt(R,.26,.47)*(1-Wt(R,.77,.98)):1,z=(.118+.012*T+.011*Xt(13*R-C*2))*L*E*Wt(v,.25,.51);for(let V=0;V<24;V++){let W=Ff*V/24,Y=.009+.019*T+.003*Xt(7*W-18*R+C*6);m.set(V,P,I+z*Xt(W),O+.002+fn(W)*Y*E,N)}}m.update()}}function A(C,E){let v=C-c-p;for(let[w,P]of x.entries()){let R=w-1,T=.081*w,I=v-T;if(P.mesh.visible=I>0,I<=0)continue;let N=h+R*.067,O=Wt(I,0,.09)*E;n(o,N,$l+.002,Ro+.004,.055*O,.014*O,.031*O);for(let q=0;q<=30;q++){let ie=Math.min(y,I)*q/30,ye=C-ie,X=_(ye-p-T),Q=ie*Qr,le=Xt(10*ye+w*4)+.46*Xt(26*ye+w)+.21*fn(47*ye+N*314),de=(.024+.031*X+.016*(1-Math.abs(R)))/Math.sqrt(1+Q*3.3)*(1+.39*le)*E*Wt(X,0,w===1?.32:.53),he=N+ie*(.065*R+.054*le),we=Ro+.009+ie*(.48+.22*X+.068*le),Ue=$l+.008+X*.008-.5*Qr*ie*ie;for(let ve=0;ve<12;ve++){let se=Ff*ve/12;P.set(ve,q,he+de*Xt(se),Ue,we+de*(.34+.16*ie)*fn(se))}}P.update();for(let q=0;q<14;q++){let ie=(C+q*.231+w*.142)%y;if(ie>I)continue;let ye=_(C-ie-p-T),X=q%2?1:-1,Q=(.003+.004*ye)*(.79+.21*fn(q))*E*Wt(ye,0,.18),le=$l-.5*Qr*ie*ie;n(o,N+X*(.024+.094*ie*fn(q*4)),le,Ro+.015+ie*(.68+.12*Xt(q*3)),Q,Q*(1+ie*2.6),Q)}let L=I-y;if(L<=0)continue;let z=_(C-p-T-y),V=(.055+.094*Wt(L,0,2.6))*E*Wt(L,0,.21),W=N+R*.034,Y=Ro+.26;n(o,W,.003,Y,V,.009*E,V*1.24);for(let q=0;q<9;q++){let ie=(L*4+q*.618)%1,ye=.014*z*E*(1-ie);n(o,W+.16*Xt(q*2.4)*ie,.009+.36*(1-ie)*ie,Y+.15*fn(q*2.4)*ie,ye)}}}return(C,E)=>{if(u.visible=C>c&&E>0,!u.visible){m.mesh.visible=!1;for(let v of x)v.mesh.visible=!1;return}S(C,E),M(C,E),A(C,E)}}var eh=2*Math.PI,{smootherstep:ds,clamp:jm}=be,Ql=(s,e,t)=>new F(s,e,t),fs=16773076,Nf=484708,CM=[{x:.35,z:-1.816,radius:.103,color:2133393,soup:16769965,pop:3.74},{x:.702,z:-1.54,radius:.14,color:12858148,soup:15486227,pop:5.98}],PM=[[3.18,!1,[-.793,1.887,-1.474],3],[4.65,!0,[.058,1.898,-.527],2],[4.65,!1,[.216,1.916,-.527],2],[6.31,!0,[1.314,1.978,-1.506],1],[7.83,!1,[-1.781,1.784,-1.023],1],[10.93,!0,[-.255,1.689,-.213],0],[10.93,!1,[-.084,1.723,-.213],0]];function ri(s,e,t,n=0,i=eh,r=32){let a=new kn(t.map(([l,h])=>new ue(l,h)),r,n,i),o=new at({color:e,roughness:.28,side:vt}),c=new Oe(a,o);return s.add(c),c}function IM(s){let e=new ut(new ft(1,9,6),new at({roughness:.24}),2400);e.name="Sauce, foam and spray",e.frustumCulled=!1,e.instanceMatrix.setUsage(Rt),e.count=0,s.add(e);let t=new $e,n=new Re;function i(a){t.updateMatrix(),e.setColorAt(e.count,n.setHex(a)),e.setMatrixAt(e.count++,t.matrix)}function r(a,o,c,l,h,u=h,f=h){t.position.set(o,c,l),t.quaternion.identity(),t.scale.set(h,u,f),i(a)}return{dot:r,mesh:e}}function Xm(s,e){let t=new Pe;s.add(t);let n=Zl[e];t.name=e?"Mustard squeeze bottle":"Ketchup squeeze bottle";let i=[-.067,-.059,-.052,-.043,-.033,-.023,-.013,-.003,.007,.018,.025,.034];ri(t,n,[[0,-.109],[.047,-.109],[.054,-.102],[.055,-.074],...i.map(r=>[.055,r]),[.055,.046],[.053,.062],[.042,.081],[.024,.096],[.022,.107]]),ri(t,fs,i.map(r=>[.056,r]));for(let r of[-.059,.018])ri(t,n,[[.0567,r],[.0567,r+.007]]);return ri(t,fs,[[.026,.095],[.027,.116],[.014,.12],[.005,.184]]),ri(t,n,[[.006,.177],[.006,.185],[0,.185]]),t}function DM(s,e,{dot:t}){let{x:n,z:i,radius:r,color:a,pop:o}=e,c=new Pe,l=new Pe;c.position.set(n,.976,i),c.name="Stockpot",l.name="Pot lid",s.add(c,l);let h=1.169;ri(c,a,[[0,0],[r-.018,0],[r,.022],[r,.19],[r-.008,.19],[r-.008,.03],[0,.03]]),ri(c,fs,[[r,.163],[r+.004,.177],[r,.19],[r-.01,.194]]);for(let f of[-1,1]){let d=new Oe(new hi(.033,.009,6,16),new at({color:2564642}));d.position.set(f*(r+.023),.134,0),d.rotation.x=Math.PI/2,c.add(d)}ri(l,a,[[0,.008],[r,.001],[r+.002,.009],[r*.85,.026],[r*.4,.04],[0,.041]]),ri(l,2696228,[[.015,.038],[.023,.049],[.022,.062],[0,.066]]);let u=qm(s,e,h,t);return(f,d)=>{let m=f-o,x=ds(m,-1.6,0)*(1-ds(m,0,.12)),g=jm(m/.88,0,1);l.position.set(n+.23*g,h+.02*x*Math.abs(Math.sin(38*f))+1.6*g-2.73*g**2,i+1.11*g),l.rotation.set(g*eh*2+.09*x*Math.sin(34*f),0,.28*g),m>.88?(l.rotation.set(0,0,0),l.position.set(n,h,i),l.scale.setScalar(ds(f,18.73,19.32))):l.scale.setScalar(1-ds(g,.91,1)),l.visible=l.scale.x>0,u(f,d)}}function LM(s,[e,t,n,i],r,{dot:a}){let o=t?Ql(-1.058,1.237+i*.038,-1.65):Ql(1.817,.902+i*.02,.331),c=Ql(...n),l=[Nf,14571043,fs,3579035,fs,16163636,Nf][r],h=t?.117:.142,u=t?[[0,0],[.053,0],[.085,.03],[.109,.071],[h,.102],[h-.008,.102],[.1,.075],[.071,.03],[0,.014]]:[[0,0],[.076,0],[.127,.019],[h,.03],[h,.037],[.123,.025],[.08,.012],[0,.011]],f=new Pe;f.name=t?"Soup bowl":"Dinner plate",s.add(f);let d=[0,.114,.178,.305,.394,.529,.624,.698,.81,.912,1],m=d.slice(1).map((x,g)=>{let p=d[g],y=(p+x)*Math.PI,b=new Pe;f.add(b);let _=[p*eh,(x-p)*eh,5];ri(b,l,u,..._),ri(b,l===fs?Nf:fs,t?[[h+5e-4,.102],[h+5e-4,.096],[h-.002,.089]]:[[h,.0375],[h-.008,.033]],..._);let S=Ql(Math.sin(y)*.071,t?.051:.017,Math.cos(y)*.071);for(let M of b.children)M.position.sub(S);return{piece:b,pivot:S,mid:y}});return x=>{let g=x-e,p=t?1:-1,y=jm(1+g/.96,0,1),b=o.clone();if(t&&(b.z+=.566),f.position.lerpVectors(o,b,ds(g,-1.32,-.96)),f.position.lerp(c,y),f.position.y+=2.91*y*(1-y),f.rotation.set(y*(t?6.78:7.72),y*2.09,y*p*4.6),f.scale.setScalar((1+.31*Math.sin(y*Math.PI))*(g>0?ds(x,18.72,19.32):1)),f.visible=g<=.95||f.scale.x>0,g>.95&&(f.position.copy(o),f.rotation.set(0,0,0)),g>=0&&g<=.95){f.scale.setScalar(1),f.rotation.set(0,0,0);let _=new Pt().setFromEuler(new mn(t?6.78:7.72,2.09,p*4.6)),S=c.z<-1;for(let[M,{piece:A,pivot:C,mid:E}]of m.entries()){let v=1.15+.47*Math.cos(M*9+r),w=E+r,P=v*Math.cos(w),R=1.58*Math.sin(w)+.5,T=S?1.36+.5*Math.sin(M):.06+.81*Math.sin(M*4);A.position.copy(C).applyQuaternion(_),A.position.x+=P*g,A.position.y+=g*(R-4.905*g),A.position.z+=T*g,A.quaternion.copy(_),A.rotateZ((M%2?1:-1)*g*11),A.rotateX(g*(6+M));let I=c.y+A.position.y,N=c.z+A.position.z,O=N<-1.12?1.41:N>-.26?1.02:.105,L=(1-ds(g,.39,.79))*ds(I,O,O+.19);if(A.scale.setScalar(L),g<.345){let z=.021*(1-g/.345);a(fs,c.x+P*g*1.46,c.y+g*(R*1.4-4.905*g),c.z+T*g,z)}}}else for(let{piece:_,pivot:S}of m)_.position.copy(S),_.rotation.set(0,0,0),_.scale.setScalar(1)}}function Km(s){let e=new Pe;e.name="Kitchen chaos",s.add(e);let t=IM(e),n=[Gm(e,[Xm(e,0),Xm(e,1)],t.dot),...CM.map(r=>DM(e,r,t)),...PM.map((r,a)=>LM(e,r,a,t))];function i(r,a=1){t.mesh.count=0;for(let o of n)o(r,a);t.mesh.instanceMatrix.needsUpdate=!0,t.mesh.instanceColor&&(t.mesh.instanceColor.needsUpdate=!0)}return i(0),{draw:i,dispose(){e.removeFromParent(),e.traverse(r=>{r.isInstancedMesh&&r.dispose(),r.isMesh&&(r.material.dispose(),r.geometry.dispose())})}}}var kf=19.6,Of=Math.PI*2,Mi=be.smootherstep,En=(s,e,t)=>new F(s,e,t),Co=En(0,1,0),Po=En(0,0,1);function FM(s){if(!s)return[.35,.991,-1.53,.098,!1];let e=s-1,t=Math.floor(e/10),n=Math.sin(s*5.31),i=Math.cos(s*3.727),r=.106+.024*Math.sin(s*22.7);switch(e%10){case 0:case 3:case 6:case 8:case 9:{let a=(t*3+[0,3,6,8,9].indexOf(e%10)*3)%8,o=[-1.22,-.81,-.45,-.04,.34,.82,1.3,1.92][a],c=a===4||a===5?1.93:1.73;return[o+n*.085,c+(.5+.49*i)*(2.22-c),-1.615,r,!0]}case 1:case 7:return[-1.92+.205*n,(e%10===1?1.14:1.71)+.197*i,-1.165,r,!0];case 2:return t%2?[-1.1+.101*i,1.071+n*.04,-1.466,.067,!0]:[-1.81+.19*n,1.4+.12*i,-1.165,.089,!0];case 4:return t%2?[1.132+.071*i,.901,-1.42-.051*t,.066,!1]:[.078+.658*i,.001,-.64+.21*n,r,!1];case 5:return t%2?[-.607+.45*(n+.32),.901,.598+i*.023,.071,!1]:[.497,.901,.3+.18*i,.067,!1]}}function UM(){let s=[];function e(c,l,h,u,f,d,m){s.push({area:c,target:l,origin:h,start:u-f,end:u,size:d,wall:m!==void 0,edge:m})}let t=[-1.21,-.83,-.44,-.05,.36,.8,1.33,1.95],n=[-1.28,-1.02,-.77,-.48,-.23,.025,1.17,1.51];for(let c=0;c<16;c++){let l=c*5%8,h=c<8,u=l===4||l===5,f=t[l]+.075*Math.sin(c*4),d=(h?2.25:u?1.94:1.72)+.027*Math.sin(3.8*c),m=7.24+c*.265+.045*Math.sin(c*7);e("upper",En(f,d,-1.615),En(c%2?-1.83:1.69,1.42+.19*Math.cos(c),1.85),m,.56+.043*Math.sin(c),.088,u?1.79:1.57);let x=n[(l+2)%8]+.048*Math.sin(c*9.1);e("lower",En(x,(h?.58:.32)+.085*Math.cos(c*5),-1.35),En(x+.55*Math.sin(c),1.16,-.36),m+.13,.405,.086+.012*Math.sin(c*5),.13)}let i=[[1.85,-.2],[2.08,-.59],[1.95,-.31],[1.86,-.52],[2.06,-.23],[1.91,-.635],[1.85,-.37],[2.077,-.355],[2.04,-.649],[1.94,-.425]],r=[[1.85,-.85],[2.076,-1.09],[1.919,-1.135],[2.056,-.81],[1.81,-1.021],[1.972,-.966],[1.928,-.826],[2.133,-.93]];for(let c=0;c<18;c++){let l=c%2===0||c===17,h=Math.floor(c/2),[u,f]=l?i[c===17?9:h]:r[h],d=13.93+c*.078+.022*Math.sin(5*c);e(l?"basin":"drainboard",En(u,l?.706:.905,f),En(1.36+.33*Math.sin(c*2),2.56,f+.14*Math.cos(c*5)),d,l?.546:.515,(l?.061:.07)+.008*Math.sin(3.67*c))}let a=[[-1.045,.939,.39],[.485,.9,.425],[-.3,.9,.598],[.095,.9,.114],[-.585,.938,.236],[.308,.9,.304],[-.825,.945,.43],[-.14,.938,.38],[.445,.9,.047],[-.55,.9,.59],[.084,.9,.375],[-.383,.94,.291],[-1.035,.939,.5],[.443,.9,.589],[-.149,.938,.164],[.214,.9,.032],[-.588,.938,.411],[-.018,.9,.577]];for(let[c,l]of a.entries()){let h=En(...l);e("worktop",h,En(h.x+.45*Math.sin(c*5),2.57,h.z+.34*Math.cos(c*4)),16.02+c*.064,.526,.065+.008*Math.cos(c))}let o=[[-.872,.627],[-.171,.362],[.369,.565],[-.583,.44],[-1.035,.408],[-.038,.635],[.21,.302],[-.446,.575],[-.892,.337],[-.146,.561],[-.477,.239],[.439,.357]];for(let[c,[l,h]]of o.entries())e("island",En(l,h,.682),En(l+.45*Math.sin(c),.66,2.03),17.04+c*.09+.022*Math.sin(c*5),.32,.08+.014*Math.cos(c*1.52),.135);return s}function NM(){return Array.from({length:80},(s,e)=>{let[t,n,i,r,a]=FM(e),o=Math.floor((e-8)/24),c=(e-8)%24,l=e===0?.34:1.56+(e-1)*.125;e>=8&&(l=[2.55,4.65,6.32][o]+c*[.067,.047,.031][o]);let h=e===0?.95:.68+.075*Math.sin(e*3.76);return a&&(h-=.11),n<.1&&(h=.91),{index:e===0?7:e<8?e-1:56-o*24+c*7%24,start:l,end:l+h,target:En(t,n,i),size:r,wall:a}}).concat(UM())}function OM(s){let e=[],t=[[],[],[]],n=[];if(s.traverse(i=>{if(!i.isMesh)return;let r=i.userData.name??i.name,[a,o]=r.split(".");a==="Egg"?e[Number(o||0)]=i:/^(Carton (cup|peak|lip)|Tray label|FARM FRESH +\/ +24)$/.test(a)?t[Math.round((i.position.y-.916)/.067)].push(i):(a==="Plate"||a==="Glazed rim")&&n.push(i)}),e.filter(Boolean).length!==80||t.some(i=>i.length!==45))throw new Error("Build the Basic kitchen GLB with all 80 individual eggs and three trays.");return{eggs:e,trays:t,focus:n.concat(e,...t)}}function kM(){let s=new ft(1,48,8,0,Of,0,Math.PI/2),e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getZ(t),r=Math.atan2(n,i),a=1+(.125*Math.cos(5*r)+.086*Math.sin(8*r)+.07*Math.cos(11*r))*(n*n+i*i);e.setXYZ(t,n*a,e.getY(t),i*a)}return s.computeVertexNormals(),s}function Ym(s,e=OM(s)){let{eggs:t,trays:n,focus:i}=e,r=new Pe;r.name="Egg storm",s.add(r);let a=Km(s),o=NM(),c=[...t,...n.flat()].map(T=>({mesh:T,position:T.position.clone(),rotation:T.quaternion.clone(),scale:T.scale.clone()})),l=n.map(T=>T.map(I=>c.find(N=>N.mesh===I))),h=[],u=new $e;function f(T,I,N){let O=new at({color:I,roughness:.32,side:vt}),L=new ut(T,O,N);return L.frustumCulled=!1,L.instanceMatrix.setUsage(Rt),L.count=0,r.add(L),h.push(L),(z,V,W,Y=W,q=W)=>{u.position.copy(z),u.quaternion.copy(V),u.scale.set(W,Y,q),u.updateMatrix(),L.setMatrixAt(L.count++,u.matrix)}}let d=new ft(1,16,10),m=f(kM(),16774871,o.length),x=f(d,16752640,o.length),g=f(d,16757010,o.length*2),p=f(new ft(1,7,5),16773052,o.length*6),y=f(new ft(1,8,5),16755968,o.length*6),b=f(new qa(1),13600343,o.length*6),_=f((e.shell??t[0].geometry).clone().center(),15380855,o.length-t.length),S=new Pt,M=new Pt,A=new Pt,C=new F,E=En(0,.029,0),v=c.slice(0,80).map(T=>E.clone().applyQuaternion(T.rotation).add(T.position));function w(T,I,N){let{index:O,start:L,end:z,target:V,wall:W}=I,Y=(N-L)/(z-L);if(I.origin){let X=(1.69+.22*Math.sin(T*11))*Mi(Y,0,.12);C.lerpVectors(I.origin,V,Y),C.y+=4.905*(z-L)**2*Y*(1-Y),C.addScaledVector(W?Po:Co,.026*X*Y),A.setFromAxisAngle(Po,T*2.4+Y*Of*1.31),_(C,A,X);return}let{mesh:q,rotation:ie}=c[O];C.copy(v[O]).lerp(V,Y*Mi(Y,0,.19)),C.y+=4.9*(z-L)**2*Y*(1-Y);let ye=1+(T?.82:.48)*Mi(Y,.09,.35);C.addScaledVector(W?Po:Co,.026*ye*Y),q.quaternion.copy(ie),q.rotateZ(Y*(T%2?-1:1)*Of*1.6),q.rotateX(Y*5),q.scale.setScalar(ye),q.position.copy(C).sub(u.position.copy(E).multiplyScalar(ye).applyQuaternion(q.quaternion))}function P(T,I,N,O){let{target:L,size:z,wall:V}=I,W=V?Po:Co,Y=z*(Mi(N,0,.1)*1.16-.16*Mi(N,.1,.25))*O;if(Y<=0)return;let q=.001+T*26e-6,ie=(de,he,we)=>V?C.set(L.x+de,L.y+we,L.z+q+he):C.set(L.x+de,L.y+q+he,L.z+we);M.setFromUnitVectors(Co,W).multiply(A.setFromAxisAngle(Co,T*2.4)),m(ie(0,0,0),M,Y,Y*.076,Y*.87);let ye=I.edge??(L.z<-1.8?.91:L.z<-1.6?L.x>.14&&L.x<1.02?1.79:1.57:L.z<-1.3?.97:.75),X=V?Math.min(L.y-ye,.24+.16*Math.sin(T))*Mi(N,.12,1.55)*O:0;V&&X>0&&(g(ie(0,.003,-X/2),S,Y*.105,X/2,Y*.056),g(ie(0,.003,-X),S,Y*.123,Y*.16,Y*.092));let Q=Math.sin(32*N)*Math.exp(-N*6)*.2,le=Y*.416;x(ie(0,le*.19,-X*.18),M,le,le*(.59+Q),le);for(let de=0;de<6;de++){let he=T*2.4+de*2.399,we=Y*(1.02+.49*Math.sin(he*7)**2),Ue=we*Math.cos(he),ve=we*Math.sin(he),se=Y*(.055+.093*Math.sin(4*he)**2);ie(Ue,0,ve),p(C,S,se);let U=N/(.4*(.8+.2*Math.sin(he)));if(U>=1)continue;let j=(1-U*U)*Y,te=4*U*(1-U),K=U*2.42;y(ie(Ue*K,Y*te*2.55,ve*K),S,j*.112,j*.15,j*.112),A.setFromAxisAngle(Po,he+U*8),b(ie(ve*K,Y*te*2.06,Ue*K),A,j*.153,j*.093,j*.063)}}function R(){for(let{mesh:T,position:I,rotation:N,scale:O}of c)T.visible=!0,T.position.copy(I),T.quaternion.copy(N),T.scale.copy(O);r.visible=!1}return R(),{focus:i,shots:o,draw(T){if(R(),T<=0||T>=kf)return a.draw(0);r.visible=!0;let I=1-Mi(T,18.23,19.02);a.draw(T,I);for(let N of h)N.count=0;for(let[N,O]of o.entries())if(!(T<O.start))if(T<O.end)w(N,O,T);else{if(!O.origin){let L=t[O.index];L.visible=T>18.83,L.scale.setScalar(Mi(T,18.83,19.48))}P(N,O,T-O.end,I)}for(let N=0;N<3;N++){let O=T-[4.19,5.9,7.23][N];if(O<0)continue;let L=Mi(O,0,.38),z=Math.min(1,Math.max(0,(O-.23)/.423)**2);for(let{mesh:V,position:W}of l[2-N]){if(T>18.82){V.scale.setScalar(Mi(T,18.82,19.18));continue}V.position.set(W.x+.75*L,W.y+.088*Math.sin(L*Math.PI)-(.9+(2-N)*.067)*z,W.z+(N-1)*.32*L),V.scale.setScalar(I)}}for(let N of h)N.instanceMatrix.needsUpdate=!0},reset(){R(),a.draw(0)},dispose(){R(),r.removeFromParent(),a.dispose();for(let T of h)T.dispose(),T.material.dispose();for(let T of new Set(h.map(I=>I.geometry)))T.dispose()}}}var Io="Apricot Villa \xB7 ",Bf=80,th=10,Jm={prefix:Io,install:BM,props:[{name:"Egg station",action:"crack an egg",label:"Eggs fly, dishes shatter and both pots boil over.",audio:"eggStormUrl",animate:zM}]};function BM(s){let e=new Map;s.traverse(h=>e.set(h.userData.name,h));let t=e.get(Io+"Eggs"),n=e.get(Io+"Plate"),i=[0,1,2].map(h=>e.get(Io+"Tray "+h));if(!n||i.some(h=>!h)||t?.userData.kitchenPose?.length!==4||t.userData.eggPoses?.length!==Bf*th)return;let[r,a,o,c]=t.userData.kitchenPose,l=new Pe;l.userData.name=Io+"Egg station",l.position.set(r,a,o),l.rotation.y=c,s.add(l),l.attach(t),l.attach(n);for(let h of i){let u=new Pe;l.add(u),new mt().setFromObject(h).getCenter(u.position),l.worldToLocal(u.position),u.attach(h)}}function zM({node:s}){let[e,,...t]=s.children,n=e.userData.eggPoses,i=[[0,0],[.003,0],[.012,.003],[.021,.012],[.023,.023],[.021,.036],[.016,.048],[.01,.056],[.003,.059],[0,.059]],r=new kn(i.map(([u,f])=>new ue(u,f)),12),a=new ut(r,new at({roughness:.55}),Bf);a.frustumCulled=!1,a.instanceMatrix.setUsage(Rt);let o=Array.from({length:Bf},(u,f)=>{let d=new $e;return d.position.fromArray(n,th*f),d.quaternion.fromArray(n,th*f+3),d}),c=o.map((u,f)=>new Re().fromArray(n,th*f+7)),l=new Pe;s.add(l),l.add(a),e.visible=!1;let h=Ym(l,{eggs:o,trays:t.map(u=>[u]),shell:r});return{draw(u,f){h.draw(Number.isFinite(f)?f:u*kf),a.count=0,o.forEach((d,m)=>{d.visible&&(d.updateMatrix(),a.setMatrixAt(a.count,d.matrix),a.setColorAt(a.count++,c[m]))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},finish(){h.dispose(),e.visible=!0,l.removeFromParent(),a.dispose(),r.dispose(),a.material.dispose()}}}var HM={"ham-cheese":Nm,"french-alliums":Om,ninos:zm,"apricot-villa":Jm},Zm=3.5;function $m(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function nh(s){let e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function VM(s,e,t){let n=new Pe;return n.position.copy(t),s.add(n),n.attach(e),n}function Qm(s,[e,t],n,i,r,a){let o=HM[s];if(!o||!i.surface)return;let{prefix:c,props:l}=o,{tour:h}=i,u=h.querySelector("#explore-reaction-status");o.install?.(t);let f=nh(t);e.traverse(b=>{b.userData.name?.startsWith(c)&&f.push(...nh(b))});let d=[];for(let b of l){let _=$m(t,c+b.name);if(!_||b.audio&&!h.dataset[b.audio])continue;let S=new mt().setFromObject(_),M={...b,node:_,bounds:S,meshes:nh(_)};if(b.movingPart){let A=b.movingPart===b.name?_:$m(t,c+b.movingPart);if(A){let C=A===_?S:new mt().setFromObject(A);M.origin=C.getCenter(new F),M.origin.y=C.min.y,M.pivot=VM(t,A,M.origin),M.movingMeshes=A===_?M.meshes:nh(A),A!==_&&(M.meshes.push(...M.movingMeshes),M.bounds.union(C))}}d.push(M)}if(!d.length)return;let m=!1,x;function g(b,_){if(x||!m||document.hidden||!t.visible||!d.some(M=>M.bounds.distanceToPoint(n.position)<=Zm)||(b.setFromCamera(_,n),!d.some(M=>b.ray.intersectsBox(M.bounds))))return;b.far=Zm;let S=b.intersectObjects(f,!1)[0];if(S)return d.find(M=>M.meshes.includes(S.object))}function p(){if(!x)return;let{animation:b,audio:_,frame:S,timer:M}=x;x=null,S!=null&&cancelAnimationFrame(S),M!=null&&clearTimeout(M),_&&(_.onerror=_.onended=_.onplaying=null,_.pause(),_.removeAttribute("src"),_.load()),u&&(u.textContent=""),b?.finish(),t.updateMatrixWorld(),i.cancel(),i.refresh(!1),a()}function y(b){if(x)return;let _={};x=_;let S=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){if(x!==_||_.started)return;_.started=!0,u&&(u.textContent=b.label);let C=b.animate(b,t,n);if(_.animation=C,!C)return;if(S){C.draw(.65,1/0),a();return}let E=performance.now();function v(){if(_!==x)return;let{audio:w}=_,P=w?w.currentTime/(w.duration||1):(performance.now()-E)/b.durationMs,R=C.draw(Math.min(P,1),w?.currentTime);a(),_.frame=R?null:requestAnimationFrame(v)}v()}if(!b.audio){_.timer=setTimeout(p,b.durationMs),M();return}let A=new Audio;_.audio=A,A.volume=.35,A.onplaying=M,A.onended=p,A.onerror=()=>{x===_&&p()},A.src=h.dataset[b.audio],A.play().catch(A.onerror)}return i.register(g,y),document.addEventListener("visibilitychange",()=>{document.hidden&&p()},{signal:r}),r.addEventListener("abort",p,{once:!0}),{update(b){let _=(b?.[0]??0)>=.999&&d.some(S=>S.bounds.distanceToPoint(n.position)<=6);_!==m&&(m=_,_||p())}}}var zf=3.5,Hf=.13,Vf=new mt(new F(19.22,.69,75.86),new F(20.55,.97,76.44));function GM(s,e){let{index:t,attributes:{position:n}}=s.geometry,i=Array.from({length:n.count},(c,l)=>l);function r(c){for(;i[c]!==c;)c=i[c];return c}for(let c=0;c<t.count;c+=3){let l=r(t.getX(c));i[r(t.getX(c+1))]=l,i[r(t.getX(c+2))]=l}let a=new Map,o=new F;for(let c=0;c<n.count;c++){let l=r(c);a.has(l)||a.set(l,new mt),a.get(l).expandByPoint(o.fromBufferAttribute(n,c).applyMatrix4(s.matrixWorld))}return Array.from(a.values(),c=>{let l=c.getCenter(new F),h=c.max.y-c.min.y,u=c.clone().expandByScalar(.002);return u.min.y-=h*.35,u.max.y+=h*.94,{center:l,action:"find the lamb sauce",meshes:e,regions:[u]}})}function eg(s,e,t,n){let{tour:i,surface:r}=t,a=i?.dataset.lambSauceUrl;if(!r||!a)return;let o=[],c=[],l={action:"check the order",meshes:[],regions:[Vf]},h;for(let S of s)S.traverse(M=>{let A=M.userData.name;!M.isMesh||!A?.startsWith("The Sauce \xB7 ")||(A==="The Sauce \xB7 Printed labels"&&(h=M),(A==="The Sauce \xB7 Printed labels"||A==="The Sauce \xB7 House sauce")&&c.push(M),A==="The Sauce \xB7 Service plates"&&l.meshes.push(M),M.userData.walkable&&o.push(M))});if(!h)return;let u=new F,f=new mt().setFromObject(h).union(Vf),d=GM(h,c),m,x=!1,g=null,p=0;function y(S,M){if(!x||g||performance.now()<p||document.hidden||f.distanceToPoint(e.position)>zf)return!1;S.setFromCamera(M,e);let A=S.ray,C=A.intersectBox(Vf,u)?u.distanceTo(e.position):1/0,E=l,v=1/0;for(let w of d){let P=w.center.distanceTo(e.position);if(P>zf||P>C+Hf)continue;let R=A.distanceSqToPoint(w.center);R>Hf**2||Math.abs(P-C)<Hf&&R>=v||(C=P,v=R,E=w)}if(C>zf)return!1;if(S.far=C-.05,!S.intersectObjects(o,!1).length)return E}function b(){if(t.cancel(),!g)return;let S=g;g=null,S.onended=S.onerror=null,S.pause(),S.removeAttribute("src"),S.load(),t.refresh(),x&&!n.aborted&&p>performance.now()&&(m=setTimeout(()=>t.refresh(),p-performance.now()+1))}function _(){if(g||performance.now()<p)return;clearTimeout(m);let S=new Audio;g=S,S.volume=.35,S.onended=b;let M=()=>{g===S&&b()};S.onerror=M,S.src=a,S.play().then(()=>{g===S&&(p=performance.now()+3e3)},M)}return t.register(y,_),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},{signal:n}),n.addEventListener("abort",()=>{clearTimeout(m),b()},{once:!0}),{update(S){let M=(S?.[0]??0)>=.999;!M&&x&&clearTimeout(m),x=M,!M&&g&&b()}}}function WM(s,e,t){let{position:[n,,i],yaw:r,halfSize:[a,o]}=s.walk.stops[e],{id:c}=s.stops[e],{door:l,entry:h}=t.userData,u=Math.sign(l),f=Math.cos(r),d=Math.sin(r),m=t.getObjectByName(c+"-walls"),x=t.getObjectByName(c+"-roof");for(let g of t.children)g.material.toneMapped=!1;return{root:t,update(g,p,y){let b={library:.34,bedroom:.32,bakery:.24,"corporate-office":.065}[c]??.12,_=e===0&&p>0?p/.58:Math.abs(g-e)/b,S=be.smoothstep(_,.13,.64),M=be.smoothstep(_,.56,.98);m.scale.y=be.lerp(S,1,y),m.visible=m.scale.y>0,x.scale.setScalar(be.lerp(M,1,y)),x.visible=x.scale.x>0},blocks(g,p,y){let b=(g-n)*f-(p-i)*d,_=(g-n)*d+(p-i)*f,S=y+.16;return Math.abs(b-u*a)<S&&Math.abs(_)<o+S||Math.abs(_-o)<S&&Math.abs(b-l)>h-S&&Math.abs(b)<a+S}}}function tg(s,e,t){let n=t.children.map(i=>{let r=s.stops.findIndex(a=>a.id===i.name);return WM(s,r,i)});return{root:t,update(i,r,a){for(let o of n)o.update(i,r,a)},gap(i,r,a,o,c){return n.some(l=>l.blocks(i,r,c))?null:e.gap(i,r,a,o,c)}}}var qM={id:"stock-pot",minX:85.75,maxX:94.375,minZ:-45.5,maxZ:-33,foundation:1.095},ih=[{id:"unmelted",minX:-25.25,maxX:-12,minZ:25,maxZ:33.25},{id:"chilli-jam",minX:25.75,maxX:34.25,minZ:19.5,maxZ:29},qM,{id:"sauce",minX:11.75,maxX:28.25,minZ:60,maxZ:90,floors:[{minX:18.25,maxX:21.75,minZ:61.5,maxZ:63.75,level:-.62},{minX:17.36,maxX:22.64,minZ:63.75,maxZ:66.4,level:-.38},{minX:13,maxX:27,minZ:66.4,maxZ:87.2,level:-.365}]},{id:"ham-cheese",minX:10.75,maxX:20,minZ:-89.25,maxZ:-79.5},{id:"french-alliums",minX:38.75,maxX:48.75,minZ:-8.75,maxZ:.25},{id:"ninos",minX:34.75,maxX:46.75,minZ:49.75,maxZ:62},{id:"apricot-villa",minX:-34,maxX:-19,minZ:62,maxZ:76}];function ng(s,e,t){let n=ih.filter(l=>s?.[l.id]).map(l=>({bounds:l,root:null,loading:!1,retryAt:0,distance:1/0})),i=!1,r=!1,a=null;function o(){i&&a===null&&n.some(l=>!l.root&&!l.loading&&!l.retryAt)&&(a=setTimeout(()=>{a=null,c()},300))}function c(){if(!i)return;let l=n.filter(m=>m.loading).length,h=n[0],u=r&&h?.distance<25&&!h.root&&!h.loading;if(l>=(u?2:1))return;let f=n.find(m=>!m.root&&!m.loading&&!m.retryAt);if(!f||l&&f!==h)return;let{id:d}=f.bounds;f.loading=!0,e(s[d],!u,d).then(m=>{f.root=m,m.visible=f.distance<50,i&&m.visible&&t()},m=>{m.name==="AbortError"&&!i||(f.retryAt=performance.now()+15e3,console.warn("Could not load interior",d,m))}).finally(()=>{f.loading=!1,o()})}return{update({x:l,z:h},u){r=u;for(let f of n){let{minX:d,maxX:m,minZ:x,maxZ:g}=f.bounds;f.distance=Math.hypot(Math.max(d-l,l-m,0),Math.max(x-h,h-g,0)),f.root&&(f.root.visible=f.distance<50),r&&f.distance<50&&f.retryAt&&performance.now()>=f.retryAt&&(f.retryAt=0)}return n.sort((f,d)=>f.distance-d.distance),i||(i=!0,o()),r&&n[0]?.distance<50&&c(),n.some(f=>f.loading&&f.distance<50)},pause(){i=!1,clearTimeout(a),a=null}}}var sg=1.65,ig=([s,,e])=>new ue(s,e);function XM(s,e=Ll(s.walk.outline)){let t=s.walk.entrances.map(({threshold:i,end:r,width:a,depth:o},c)=>{let l=ig(r),h=l.clone().sub(ig(i)).normalize(),u=new ue(h.y,-h.x),f=l.clone().addScaledVector(h,.1-o/2),{position:d,yaw:m,halfSize:x,scale:g,width:p}=s.walk.stops[c];return{center:f,normal:h,tangent:u,width:a,depth:o,level:r[1]-.015,position:d,cos:Math.cos(m),sin:Math.sin(m),halfSize:x,scale:g,roomWidth:p,roomLevel:i[1]}});function n(i,r){let a=uo(s.walk,i,r),o=a+.19;for(let{center:f,tangent:d,normal:m,width:x,depth:g,level:p}of t){let y=i-f.x,b=r-f.y,_=Math.abs(y*d.x+b*d.y)-x/2,S=Math.abs(y*m.x+b*m.y)-g/2,M=Math.hypot(Math.max(0,_),Math.max(0,S));o=be.lerp(p,o,be.smoothstep(M,0,2))}let c=1;for(let{position:f,cos:d,sin:m,halfSize:x,roomLevel:g,scale:p,roomWidth:y}of t){let b=i-f[0],_=r-f[2],S=Math.max(0,Math.abs(d*b-m*_)-x[0]),M=Math.max(0,Math.abs(m*b+d*_)-x[1]),A=Math.hypot(S,M),C=1-be.smoothstep(A,0,y);c=Math.max(c,1+(p-1)*C),A<1.5&&(o=be.lerp(g,o,be.smoothstep(A,0,1.5)))}let l=1/0,h=a;for(let{minX:f,maxX:d,minZ:m,maxZ:x,foundation:g,floors:p}of ih){let y=Math.hypot(Math.max(f-i,i-d,0),Math.max(m-r,r-x,0));if(l=Math.min(l,y),!y&&g!=null&&(h=Math.max(h,g)),!y&&p)for(let b of p)i>=b.minX&&i<=b.maxX&&r>=b.minZ&&r<=b.maxZ&&(h=Math.max(h,b.level))}return c=be.lerp(1,c,be.smoothstep(l,0,4)),{floor:be.lerp(h,o,be.smoothstep(l,0,1)),eyeHeight:sg*c}}return{constrain:(i,r)=>e.constrain(i,r,cs),sample:n}}function rg(s,e,t){let n=XM(s,e),i=C0(n,t,s.stops.map(c=>c.pose.eye)),r=null,a=0,o=0;return(c,l)=>{if(!l?.length){r=null,o=0;return}if(c.rotation.reorder("YXZ"),!r){if(r=i.spawn(c.position.x,c.position.z),!r)return;a=c.rotation.y}let[h,u,f,d,m,x=0,g=0,p=0,y=0]=l,b=a+u,_=Math.sin(b),S=Math.cos(b),{x:M,z:A}=r,{x:C,z:E,feet:v,height:w}=i.move(r,M+d*S-m*_,A-d*_-m*S,x,y);if(p===0)o=0;else if(g>0){let T=Math.hypot(C-M,E-A);o=(o+T/g)%1}let{eyeHeight:P}=n.sample(C,E),R=Math.sin(2*Math.PI*o)*p*(P/sg);c.position.lerp(new F(C,v+w-fo+R,E),h),c.rotation.y+=h*Math.atan2(Math.sin(b-c.rotation.y),Math.cos(b-c.rotation.y)),c.rotation.x=be.lerp(c.rotation.x,f,h),c.fov=be.lerp(c.fov,65,h),c.view.offsetX*=1-h,c.view.offsetY*=1-h,c.updateProjectionMatrix(),c.updateMatrixWorld(!0)}}function ag(s){let e=new Set,t=new Set,n=new Set,i=new Set;s.traverse(r=>{if(r.isMesh){e.add(r.geometry),r.skeleton&&i.add(r.skeleton);for(let a of Array.isArray(r.material)?r.material:[r.material])t.add(a),Object.values(a).forEach(o=>{o?.isTexture&&n.add(o)})}}),i.forEach(r=>r.dispose()),n.forEach(r=>{r.dispose(),r.source?.data?.close?.()}),t.forEach(r=>r.dispose()),e.forEach(r=>r.dispose())}function jM(s,e,t){let n=new Gs().setMeshoptDecoder(ho),i=new Ht(60,1,.08,650),r=new On,a=new Set,o,c,l=!1;async function h(m){let x=await fetch(m,{signal:AbortSignal.any([t,AbortSignal.timeout(6e4)])});if(!x.ok)throw Error("Chapter asset unavailable");return x}async function u(m){let x=Number(m.closest("article").dataset.panel),g=e[x],p=await(await h(g)).arrayBuffer();if(t.aborted)return;let{scene:y}=await n.parseAsync(p,new URL(".",new URL(g,document.baseURI)).href);try{if(t.aborted)return;y.traverse(M=>{if(M.isMesh)for(let A of[].concat(M.material))(A.isMeshBasicMaterial||A.transmission>0)&&(A.toneMapped=!1),Pl(A)}),r.add(y);let b=Math.min(960,Math.ceil(m.clientWidth*(devicePixelRatio||1))),_=Math.round(b*945/1080);o.setSize(b,_,!1),Dl(i,c,x,b,_,[0,0,b,_]),o.render(r,i);let S=document.createElement("canvas");S.width=b,S.height=_,S.setAttribute("aria-hidden","true"),S.getContext("2d").drawImage(o.domElement,0,0),m.append(S)}finally{r.remove(y),ag(y)}}async function f(){if(!(l||document.hidden||!a.size||t.aborted)){l=!0;try{if(!o){if(c=await(await h(s.dataset.villageLayoutUrl)).json(),t.aborted)return;o=new Hr({alpha:!0,antialias:!0,logarithmicDepthBuffer:!0}),o.toneMapping=Dr;let m=c.lighting;o.toneMappingExposure=2**m.exposure,r.add(new Ps(new Re(...m.sky_color),"#869956",m.sky_strength));let x=new Bi(new Re(...m.sun_color),m.sun_energy);x.position.fromArray(m.sun_direction_y_up),r.add(x)}for(;a.size&&!document.hidden&&!t.aborted;){let[m]=a;a.delete(m),d.unobserve(m);try{await u(m)}catch(x){t.aborted||console.warn("Using chapter poster",x)}}}catch(m){d.disconnect(),t.aborted||console.warn("Using About chapter posters",m)}finally{l=!1}}}let d=new IntersectionObserver(m=>{for(let{target:x,isIntersecting:g}of m)g?a.add(x):a.delete(x);f()},{rootMargin:"100px"});s.querySelectorAll(".story-panel figure").forEach(m=>d.observe(m)),document.addEventListener("visibilitychange",f,{signal:t}),t.addEventListener("abort",()=>{d.disconnect(),a.clear(),o?.dispose(),o?.forceContextLoss(),s.querySelectorAll(".story-panel figure canvas").forEach(m=>m.remove())},{once:!0})}function rT(s,e){let t=new Hr({canvas:s,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});t.outputColorSpace=Nt,t.toneMapping=Dr,t.shadowMap.enabled=!1,t.transmissionResolutionScale=1,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=new Ht(60,1,.08,650),i=new On;i.background=new Re("#c6e0ed"),i.fog=new wa("#c6e0ed",100,300);let r=new Oe(new ft(480,24,12),new At({side:qt,depthWrite:!1,toneMapped:!1,uniforms:{top:{value:new Re("#70b6e1")},bottom:{value:new Re("#e4edcf")}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 bottom;void main(){float h=smoothstep(-.05,.65,normalize(v).y);gl_FragColor=vec4(mix(bottom,top,h),1.);
#include <colorspace_fragment>
}`}));i.add(r);let a=!1,o=null,c=null,l=x0(t),h=new Set,u=new Set,f=new Map,d=new Set,m=()=>{s.dataset.loadedModels=String(f.size),s.dataset.previewModels=String(d.size),s.dispatchEvent(new Event("villageassetready"))};async function x(U,j=!1,te="auto"){if(a)throw new DOMException("Disposed","AbortError");let K=new AbortController;h.add(K);let ee=setTimeout(()=>K.abort(),6e4);try{let ge=await fetch(U,{signal:K.signal,priority:te});if(!ge.ok)throw Error("Village asset unavailable");return await(j?ge.json():ge.arrayBuffer())}finally{clearTimeout(ee),h.delete(K)}}let g=new Gs().setMeshoptDecoder(ho);function p(U){let j=new Set,te=new Set,K=new Set;U.traverse(ee=>{ee.isInstancedMesh&&ee.dispose(),ee.geometry&&j.add(ee.geometry);for(let ge of ee.material?Array.isArray(ee.material)?ee.material:[ee.material]:[]){te.add(ge);for(let fe of Object.values(ge))fe?.isTexture&&!fe.isRenderTargetTexture&&K.add(fe)}}),j.forEach(ee=>ee.dispose()),K.forEach(ee=>{ee.source?.data?.close?.(),ee.dispose()}),te.forEach(ee=>ee.dispose())}let y,b,_,S,M,A,C,E,v,w,P,R=e.initialStop??0,T=v0(t),I=new AbortController,N=P0(s,I.signal,L),O=I0(t,n,I.signal);function L(){if(a)return;t.render(i,n);let U=t.info.render.calls;return N.focus&&O(N.focus),U}let z=new Gs().setMeshoptDecoder(_0(ho,I.signal));async function V(U,j,{preview:te=!1,streamed:K=!1,background:ee=!1}={}){let ge=await x(j,!1,ee?"low":"auto");if(a)throw new DOMException("Disposed","AbortError");let fe=K?z:g,{scene:pe}=await fe.parseAsync(ge,new URL(".",new URL(j,document.baseURI)).href);if(a)throw p(pe),new DOMException("Disposed","AbortError");u.add(pe);try{let D=new Set;pe.traverse(ne=>{if(ne.isMesh)for(let oe of[].concat(ne.material))D.add(oe)});let G=()=>{for(let ne of D)(ne.isMeshBasicMaterial||ne.transmission>0)&&(ne.toneMapped=!1),te||(Pl(ne),l.apply(ne))};if(K?await T.prepare(pe,n,i,D,G):G(),a)throw new DOMException("Disposed","AbortError")}catch(D){throw u.delete(pe)&&p(pe),D}if(U==="exteriors"||U==="mascot")return pe;if(U===null)return pe.visible=!1,i.add(pe),pe;let k=f.get(U);i.add(pe),f.set(U,pe),te?d.add(U):d.delete(U),k&&(i.remove(k),u.delete(k),p(k)),s.dataset.residentModels=String(f.size-Number(f.has("world")))}async function W(U,j){if(j)try{await V(U,j,{preview:!0});return}catch(te){if(a)throw te}await V(U,U==="world"?e.world:e.models[U])}let Y=[],q=ng(e.interiors,async(U,j,te)=>{let K=await V(null,U,{streamed:!0,background:j});if(te==="sauce"&&!a)M=eg([f.get("world"),K],n,N,I.signal),M?.update(w);else if(te==="chilli-jam"&&!a)A=wm([f.get("world"),K],n,N,I.signal),A?.update(w);else if(te==="stock-pot"&&!a)E=Dm([f.get("world"),K],n,N,I.signal,L),E?.update(w);else if(te==="unmelted"&&!a)C=Em([f.get("world"),K],n,N,I.signal,L),C?.update(w);else if(!a){let ee=Qm(te,[f.get("world"),K],n,N,I.signal,L);ee&&(Y.push(ee),ee.update(w))}return K.updateMatrixWorld(),K},()=>{N.refresh(!1),L()}),ie=!1,ye=!1;async function X(){ie=!0;try{let U=await x(e.tabby),j=await g.parseAsync(U,new URL(".",new URL(e.tabby,document.baseURI)).href),te=j.scene.getObjectByName("Tabby"),K=j.scenes.find(ee=>ee.name==="Chorus")?.getObjectByName("Dancer");if(a||!te?.isMesh||!te.geometry.hasAttribute("_part")){if(K?.geometry.dispose(),p(j.scene),a)return;throw Error("Missing tabby mesh or pose data")}S=vm(i,n,N,v,L,r,te,K?.geometry),S.update(w),N.refresh(!1),te.visible&&L()}catch(U){a||(ye=!0,console.warn("Village cat could not load",U))}finally{ie=!1}}function Q(U){w=U;for(let j of we)j(U);!_&&U?.length&&n.position.distanceTo(jl)<32&&(_=um(o.walk,n,N,I.signal,de,v),u.add(_.group),i.add(_.group)),_?.update(U),S?.update(U),M?.update(U),A?.update(U),C?.update(U),E?.update(U);for(let j of Y)j.update(U);N.refresh(!1)}function le(){N.refresh(!1),L()}let de=D0(le);function he(U,j,te){let K,ee=!1,ge=null;I.signal.addEventListener("abort",()=>clearTimeout(ge),{once:!0});async function fe(){ee=!0;try{let k=await V("mascot",e[U],{background:!0});if(a)return;K=te(k,n,N,I.signal,de,v),u.delete(k),u.add(K.group),i.add(K.group),K.update(w),K.group.visible&&le()}catch(k){if(a)return;console.warn(U+" could not load",k),K||(ge=setTimeout(()=>{ge=null,pe(w)},15e3))}finally{ee=!1}}function pe(k){e[U]&&k?.length&&!K&&!ee&&n.position.distanceTo(j)<32&&ge===null&&fe(),K?.update(k)}return pe}let we=[he("penguini",_f,rm),he("cattatouille",Wl,nm),he("pandacotta",zl,Y0),he("terrimisu",Ol,W0),he("owlfredo",Fl,k0)],Ue=w0(),ve=new Xe,se={ready:null,draw(U,j,te,K,ee=0,ge,fe){if(a||!P)return!1;(t.domElement.clientWidth!==j||t.domElement.clientHeight!==te||s.dataset.cssSize!==`${j},${te}`)&&(t.setSize(j,te,!1),s.dataset.cssSize=`${j},${te}`);let{backwards:pe,offset:k}=Ue(o,U);Dl(n,o,U,j,te,K,pe,ee,ge,k),b(n,fe),y.update(U,ee,fe?.[0]??0);let D=q.update(n.position,!!fe?.length);fe?.length?e.tabby&&!S&&!ie&&!ye&&X():ye=!1,Q(fe);let G=L(),ne=P.update(U,pe,fe?.length?n.position:null),oe=ne&&!f.has(ne.index)?ne:null;T.update(!ve.equals(n.matrixWorld),!!oe,d.has(ne?.index)||D),ve.copy(n.matrixWorld),s.dataset.waitingRoom=oe?String(oe.index):"",s.dataset.roomFailed=String(oe?.state==="failed"),s.dataset.progress=String(U),s.dataset.renderer="three-village",s.dataset.ready="true",s.dataset.calls=String(G),s.dataset.cameraEye=JSON.stringify(n.position.toArray()),s.dataset.projection=JSON.stringify(n.projectionMatrix.elements);let $=Math.round(U),Me=[];for(let _e of o.stops[$].framing.extrema){let ke=new F(..._e).project(n);Me.push([(ke.x+1)*j/2,(1-ke.y)*te/2])}return s.dataset.modelBounds=JSON.stringify([Math.min(...Me.map(_e=>_e[0])),Math.min(...Me.map(_e=>_e[1])),Math.max(...Me.map(_e=>_e[0])),Math.max(...Me.map(_e=>_e[1]))]),!0},pauseStreaming(){N.cancel(),Q(null),P?.pause(),q.pause(),T.pause()},dispose(){a||(a=!0,P?.pause(),q.pause(),I.abort(),T.dispose(),S?.dispose(),h.forEach(U=>U.abort()),u.forEach(p),u.clear(),f.clear(),d.clear(),p(r),c?.dispose(),l.dispose(),t.dispose(),s.dataset.ready="false")}};return s.dataset.renderer="three-village",s.dataset.animations="0",s.dataset.residentModels="0",s.dataset.loadedModels="0",s.dataset.previewModels="0",s.dataset.bakedShadows="true",s.dataset.totalModels=String(e.models.length+1),s.dataset.ready="false",se.ready=(async()=>{try{let[U,j,te]=await Promise.all([x(e.layout,!0),x(e.collision,!0),V("exteriors",e.exteriors)]);if(o=U,a)throw new DOMException("Disposed","AbortError");if(o.stops.length!==e.models.length)throw Error("Village/story mismatch");let K=Ll(o.walk.outline);y=tg(o,R0(j),te),i.add(y.root),v=y;let ee=om(v);e.cattatouille&&(ee=tm(ee)),e.pandacotta&&(ee=K0(ee)),e.owlfredo&&(ee=O0(ee)),e.terrimisu&&(ee=G0(ee)),b=rg(o,K,ee);let ge=o.lighting;t.toneMappingExposure=2**ge.exposure,i.add(new Ps(new Re(...ge.sky_color),"#869956",ge.sky_strength));let fe=new Bi(new Re(...ge.sun_color),ge.sun_energy);fe.position.fromArray(ge.sun_direction_y_up),i.add(fe);let pe=new On;pe.background=new Re(...ge.sky_color).multiplyScalar(ge.sky_strength);let k=new Oe(new kt(400,400),new Qe({color:"#56842e"}));k.rotation.x=-Math.PI/2,k.position.y=-15,pe.add(k);let D=new as(t);c=D.fromScene(pe,.04),i.environment=c.texture,D.dispose(),p(k);let G=new Map([["world",null],[0,null],[R,null]]);o.stops.forEach(({id:Me},_e)=>{G.has(_e)||G.set(_e,e.previews?.[Me])}),s.dataset.openingModels=String(G.size),m();let ne=G.entries();async function oe(){for(let[Me,_e]of ne)await W(Me,_e),m()}if(await Promise.all(Array.from({length:Math.min(3,G.size)},oe)),a)throw new DOMException("Disposed","AbortError");let $=new Set(o.stops.map((Me,_e)=>_e).filter(Me=>!d.has(Me)));return P=M0(o.stops,R,Me=>V(Me,e.models[Me],{streamed:!0}),()=>{a||m()},{detailedRooms:$,previews:d}),!0}catch(U){throw se.dispose(),U}})(),se.ready.catch(()=>{}),se}export{rT as createVillage,jM as mountReader};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
