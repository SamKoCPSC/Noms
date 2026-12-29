var Wd=0,nu=1,qd=2;var iu=1,Xd=2,pi=3,Qn=0,Gt=1,bt=2,mi=0,Ii=1,En=2,su=3,ru=4,jd=5,Zi=100,Kd=101,Yd=102,Jd=103,Zd=104,$d=200,Qd=201,ep=202,tp=203,xc=204,bc=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,cp=212,lp=213,hp=214,Bc=0,zc=1,Hc=2,bs=3,Vc=4,Gc=5,Wc=6,qc=7,au=0,up=1,fp=2,Bi=0,dp=1,pp=2,mp=3,gp=4,xp=5,Lr=6,bp=7,Hh="attached",yp="detached",ou=300,Fs=301,Us=302,Xc=303,jc=304,oo=306,Nn=1e3,Fn=1001,xr=1002,tn=1003,Kc=1004;var Ns=1005;var Nt=1006,Fr=1007;var gn=1008;var ti=1009,cu=1010,lu=1011,Ur=1012,Yc=1013,ts=1014,zn=1015,Os=1016,Jc=1017,Zc=1018,Nr=1020,hu=35902,uu=35899,fu=1021,du=1022,Pn=1023,br=1026,Or=1027,$c=1028,Qc=1029,kr=1030,el=1031;var tl=1033,co=33776,lo=33777,ho=33778,uo=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,cl=37496,ll=37808,hl=37809,ul=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,xl=37816,bl=37817,yl=37818,_l=37819,vl=37820,Ml=37821,El=36492,Sl=36494,wl=36495,Tl=36283,Al=36284,Rl=36285,Cl=36286;var ys=2300,_s=2301,gc=2302,Vh=2400,Gh=2401,Wh=2402,_p=2500;var pu=0,fo=1,Br=2,vp=3200,Mp=3201;var mu=0,Ep=1,zi="",Vt="srgb",nn="srgb-linear",Ea="linear",vt="srgb";var gs=7680;var qh=519,Sp=512,wp=513,Tp=514,gu=515,Ap=516,Rp=517,Cp=518,Pp=519,yc=35044,xt=35048;var xu="300 es",$n=2e3,Sa=2001;function bu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ip(){let s=yr("canvas");return s.style.display="block",s}var Qf={},_r=null;function wa(...s){let e="THREE."+s.shift();_r?_r("log",e,...s):console.log(e,...s)}function qe(...s){let e="THREE."+s.shift();_r?_r("warn",e,...s):console.warn(e,...s)}function it(...s){let e="THREE."+s.shift();_r?_r("error",e,...s):console.error(e,...s)}function vr(...s){let e=s.join(" ");e in Qf||(Qf[e]=!0,qe(...s))}function Dp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,ya=Math.PI/180,vs=180/Math.PI;function Un(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function yu(s,e){return(s%e+e)%e}function Ug(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ng(s,e,t){return s!==e?(t-s)/(e-s):0}function _a(s,e,t){return(1-t)*s+t*e}function Og(s,e,t,n){return _a(s,e,1-Math.exp(-t*n))}function kg(s,e=1){return e-Math.abs(yu(s,e*2)-e)}function Bg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vg(s,e){return s+Math.random()*(e-s)}function Gg(s){return s*(.5-Math.random())}function Wg(s){s!==void 0&&(ed=s);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qg(s){return s*ya}function Xg(s){return s*vs}function jg(s){return(s&s-1)===0&&s!==0}function Kg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jg(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var de={DEG2RAD:ya,RAD2DEG:vs,generateUUID:Un,clamp:st,euclideanModulo:yu,mapLinear:Ug,inverseLerp:Ng,lerp:_a,damp:Og,pingpong:kg,smoothstep:Bg,smootherstep:zg,randInt:Hg,randFloat:Vg,randFloatSpread:Gg,seededRandom:Wg,degToRad:qg,radToDeg:Xg,isPowerOfTwo:jg,ceilPowerOfTwo:Kg,floorPowerOfTwo:Yg,setQuaternionFromProperEuler:Jg,normalize:_t,denormalize:Zn},ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);p=Math.sin(p*y)/b,o=Math.sin(o*y)/b,c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hh.copy(this).projectOnVector(e),this.sub(hh)}reflect(e){return this.sub(hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new C,td=new Tt,tt=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],b=i[4],_=i[7],S=i[2],M=i[5],w=i[8];return r[0]=a*x+o*y+c*S,r[3]=a*g+o*b+c*M,r[6]=a*p+o*_+c*w,r[1]=l*x+h*y+u*S,r[4]=l*g+h*b+u*M,r[7]=l*p+h*_+u*w,r[2]=f*x+d*y+m*S,r[5]=f*g+d*b+m*M,r[8]=f*p+d*_+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uh.makeScale(e,t)),this}rotate(e){return this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uh=new tt,nd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?Ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}var lt=Zg();function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,_c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=yr("canvas")),$s.width=e.width,$s.height=e.height;let i=$s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(fh(i[a].image)):r.push(fh(i[a]))}else r=fh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function fh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_c.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Qg=0,dh=new C,Qt=class s extends Di{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=Nt,a=gn,o=Pn,c=ti,l=s.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Un(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=ou;Qt.DEFAULT_ANISOTROPY=1;var ht=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(d+1)/2,S=(p+1)/2,M=(h+f)/4,w=(u+x)/4,T=(m+g)/4;return b>_&&b>S?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=w/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=w/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Qt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ta=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),Ho.subVectors(this.max,oa),Qs.subVectors(e.a,oa),er.subVectors(e.b,oa),tr.subVectors(e.c,oa),qi.subVectors(er,Qs),Xi.subVectors(tr,er),fs.subVectors(Qs,tr);let t=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-fs.z,fs.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-fs.y,fs.x,0];return!ph(t,Qs,er,tr,Ho)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,Qs,er,tr,Ho))?!1:(Vo.crossVectors(qi,Xi),t=[Vo.x,Vo.y,Vo.z],ph(t,Qs,er,tr,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new C,new C,new C,new C,new C,new C,new C,new C],Kn=new C,zo=new rt,Qs=new C,er=new C,tr=new C,qi=new C,Xi=new C,fs=new C,oa=new C,Ho=new C,Vo=new C,ds=new C;function ph(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ds.fromArray(s,r);let o=i.x*Math.abs(ds.x)+i.y*Math.abs(ds.y)+i.z*Math.abs(ds.z),c=e.dot(ds),l=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ex=new rt,ca=new C,mh=new C,Xt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ex.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ca,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(mh)),this.expandByPoint(ca.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=new C,gh=new C,Go=new C,ji=new C,xh=new C,Wo=new C,bh=new C,$i=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gh.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Go),o=ji.dot(this.direction),c=-ji.dot(Go),l=ji.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gh).addScaledVector(Go,f),d}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),i=Si.dot(Si)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,i,r){xh.subVectors(t,e),Wo.subVectors(n,e),bh.crossVectors(xh,Wo);let a=this.direction.dot(bh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ji.subVectors(this.origin,e);let c=o*this.direction.dot(Wo.crossVectors(ji,Wo));if(c<0)return null;let l=o*this.direction.dot(xh.cross(ji));if(l<0||c+l>a)return null;let h=-o*ji.dot(bh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tx,e,nx)}lookAt(e,t,n){let i=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ki.crossVectors(n,An),Ki.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ki.crossVectors(n,An)),Ki.normalize(),qo.crossVectors(An,Ki),i[0]=Ki.x,i[4]=qo.x,i[8]=An.x,i[1]=Ki.y,i[5]=qo.y,i[9]=An.y,i[2]=Ki.z,i[6]=qo.z,i[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],b=n[7],_=n[11],S=n[15],M=i[0],w=i[4],T=i[8],E=i[12],v=i[1],A=i[5],U=i[9],O=i[13],I=i[2],F=i[6],N=i[10],L=i[14],P=i[3],z=i[7],q=i[11],V=i[15];return r[0]=a*M+o*v+c*I+l*P,r[4]=a*w+o*A+c*F+l*z,r[8]=a*T+o*U+c*N+l*q,r[12]=a*E+o*O+c*L+l*V,r[1]=h*M+u*v+f*I+d*P,r[5]=h*w+u*A+f*F+d*z,r[9]=h*T+u*U+f*N+d*q,r[13]=h*E+u*O+f*L+d*V,r[2]=m*M+x*v+g*I+p*P,r[6]=m*w+x*A+g*F+p*z,r[10]=m*T+x*U+g*N+p*q,r[14]=m*E+x*O+g*L+p*V,r[3]=y*M+b*v+_*I+S*P,r[7]=y*w+b*A+_*F+S*z,r[11]=y*T+b*U+_*N+S*q,r[15]=y*E+b*O+_*L+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,b=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,_=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,S=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,M=t*y+n*b+i*_+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=y*w,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*w,e[2]=(o*g*r-x*c*r+x*i*l-n*g*l-o*i*p+n*c*p)*w,e[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*w,e[4]=b*w,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*w,e[6]=(m*c*r-a*g*r-m*i*l+t*g*l+a*i*p-t*c*p)*w,e[7]=(a*f*r-h*c*r+h*i*l-t*f*l-a*i*d+t*c*d)*w,e[8]=_*w,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*w,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*p+t*o*p)*w,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*w,e[12]=S*w,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*w,e[14]=(m*o*i-a*x*i-m*n*c+t*x*c+a*n*g-t*o*g)*w,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*f+t*o*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,y=c*l,b=c*h,_=c*u,S=n.x,M=n.y,w=n.z;return i[0]=(1-(x+p))*S,i[1]=(d+_)*S,i[2]=(m-b)*S,i[3]=0,i[4]=(d-_)*M,i[5]=(1-(f+p))*M,i[6]=(g+y)*M,i[7]=0,i[8]=(m+b)*w,i[9]=(g-y)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=nr.set(i[0],i[1],i[2]).length(),a=nr.set(i[4],i[5],i[6]).length(),o=nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Yn.copy(this);let l=1/r,h=1/a,u=1/o;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=$n,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===$n)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Sa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=$n,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===$n)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Sa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new C,Yn=new Xe,tx=new C(0,0,0),nx=new C(1,1,1),Ki=new C,qo=new C,An=new C,sd=new Xe,rd=new Tt,dn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ix=0,ad=new C,ir=new Tt,wi=new Xe,Xo=new C,la=new C,sx=new C,rx=new Tt,od=new C(1,0,0),cd=new C(0,1,0),ld=new C(0,0,1),hd={type:"added"},ax={type:"removed"},sr={type:"childadded",child:null},yh={type:"childremoved",child:null},Ze=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new dn,n=new Tt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new tt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xo.copy(e):Xo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(la,Xo,this.up):wi.lookAt(Xo,la,this.up),this.quaternion.setFromRotationMatrix(wi),i&&(wi.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(wi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),sr.child=e,this.dispatchEvent(sr),sr.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ze.DEFAULT_UP=new C(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new C,Ti=new C,_h=new C,Ai=new C,rr=new C,ar=new C,ud=new C,vh=new C,Mh=new C,Eh=new C,Sh=new ht,wh=new ht,Th=new ht,Ci=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Jn.subVectors(i,t),Ti.subVectors(n,t),_h.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Ti),c=Jn.dot(_h),l=Ti.dot(Ti),h=Ti.dot(_h),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Sh.setScalar(0),wh.setScalar(0),Th.setScalar(0),Sh.fromBufferAttribute(e,t),wh.fromBufferAttribute(e,n),Th.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Sh,r.x),a.addScaledVector(wh,r.y),a.addScaledVector(Th,r.z),a}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),Ti.subVectors(e,t),Jn.cross(Ti).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Jn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;rr.subVectors(i,n),ar.subVectors(r,n),vh.subVectors(e,n);let c=rr.dot(vh),l=ar.dot(vh);if(c<=0&&l<=0)return t.copy(n);Mh.subVectors(e,i);let h=rr.dot(Mh),u=ar.dot(Mh);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(rr,a);Eh.subVectors(e,r);let d=rr.dot(Eh),m=ar.dot(Eh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ar,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ud.subVectors(r,i),o=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(ud,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Ah(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=yu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ah(a,r,e+1/3),this.g=Ah(a,r,e),this.b=Ah(a,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return lt.workingToColorSpace(an.copy(this),e),Math.round(st(an.r*255,0,255))*65536+Math.round(st(an.g*255,0,255))*256+Math.round(st(an.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Vt){lt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(jo);let n=_a(Yi.h,jo.h,t),i=_a(Yi.s,jo.s,t),r=_a(Yi.l,jo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ae;Ae.NAMES=Lp;var ox=0,pn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Ii,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=bc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==bc&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},je=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new C,Ko=new ge,cx=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yc&&(e.usage=this.usage),e}};var Aa=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ra=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},lx=0,Ln=new Xe,Rh=new Ze,or=new C,Rn=new rt,ha=new rt,$t=new C,mt=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bu(e)?Ra:Aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Rh.lookAt(e),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(Rn.min,ha.min),Rn.expandByPoint($t),$t.addVectors(Rn.max,ha.max),Rn.expandByPoint($t)):(Rn.expandByPoint(ha.min),Rn.expandByPoint(ha.max))}Rn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$t.fromBufferAttribute(o,l),c&&(or.fromBufferAttribute(e,l),$t.add(or)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new C,c[T]=new C;let l=new C,h=new C,u=new C,f=new ge,d=new ge,m=new ge,x=new C,g=new C;function p(T,E,v){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),o[T].add(x),o[E].add(x),o[v].add(x),c[T].add(g),c[E].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,E=y.length;T<E;++T){let v=y[T],A=v.start,U=v.count;for(let O=A,I=A+U;O<I;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new C,_=new C,S=new C,M=new C;function w(T){S.fromBufferAttribute(i,T),M.copy(S);let E=o[T];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),_.crossVectors(M,E);let A=_.dot(c[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,A)}for(let T=0,E=y.length;T<E;++T){let v=y[T],A=v.start,U=v.count;for(let O=A,I=A+U;O<I;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new At(f,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fd=new Xe,ps=new $i,Yo=new Xt,dd=new C,Jo=new C,Zo=new C,$o=new C,Ch=new C,Qo=new C,pd=new C,ec=new C,Oe=class extends Ze{constructor(e=new mt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ch.fromBufferAttribute(u,e),a?Qo.addScaledVector(Ch,h):Qo.addScaledVector(Ch.sub(t),h))}t.add(Qo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(Yo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Yo,dd)===null||ps.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(fd.copy(r).invert(),ps.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=o.getX(_),w=o.getX(_+1),T=o.getX(_+2);i=tc(this,p,e,n,l,h,u,M,w,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);i=tc(this,a,e,n,l,h,u,y,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=_,w=_+1,T=_+2;i=tc(this,p,e,n,l,h,u,M,w,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,b=g+1,_=g+2;i=tc(this,a,e,n,l,h,u,y,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function hx(s,e,t,n,i,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Qn,o),c===null)return null;ec.copy(o),ec.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:s}}function tc(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Jo),s.getVertexPosition(c,Zo),s.getVertexPosition(l,$o);let h=hx(s,e,t,n,Jo,Zo,$o,pd);if(h){let u=new C;Ci.getBarycoord(pd,Jo,Zo,$o,u),i&&(h.uv=Ci.getInterpolatedAttribute(i,o,c,l,u,new ge)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,c,l,u,new ge)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new C,materialIndex:0};Ci.getNormal(Jo,Zo,$o,f.normal),h.face=f,h.barycoord=u}return h}var Li=class s extends mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function m(x,g,p,y,b,_,S,M,w,T,E){let v=_/w,A=S/T,U=_/2,O=S/2,I=M/2,F=w+1,N=T+1,L=0,P=0,z=new C;for(let q=0;q<N;q++){let V=q*A-O;for(let H=0;H<F;H++){let G=H*v-U;z[x]=G*y,z[g]=V*b,z[p]=I,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(H/w),u.push(1-q/T),L+=1}}for(let q=0;q<T;q++)for(let V=0;V<w;V++){let H=f+V+F*q,G=f+V+F*(q+1),ee=f+(V+1)+F*(q+1),oe=f+(V+1)+F*q;c.push(H,G,oe),c.push(G,ee,oe),P+=6}o.addGroup(d,P,E),d+=P,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function on(s){let e={};for(let t=0;t<s.length;t++){let n=ks(s[t]);for(let i in n)e[i]=n[i]}return e}function ux(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _u(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Fp={clone:ks,merge:on},fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ca=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new C,md=new ge,gd=new ge,Bt=class extends Ca{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cr=-90,lr=1,Ec=class extends Ze{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(cr,lr,e,t);i.layers=this.layers,this.add(i);let r=new Bt(cr,lr,e,t);r.layers=this.layers,this.add(r);let a=new Bt(cr,lr,e,t);a.layers=this.layers,this.add(a);let o=new Bt(cr,lr,e,t);o.layers=this.layers,this.add(o);let c=new Bt(cr,lr,e,t);c.layers=this.layers,this.add(c);let l=new Bt(cr,lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Pa=class extends Qt{constructor(e=[],t=Fs,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sc=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Li(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:mi});r.uniforms.tEquirect.value=t;let a=new Oe(i,r),o=t.minFilter;return t.minFilter===gn&&(t.minFilter=Nt),new Ec(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Le=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(px)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ia=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},On=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new C,Qi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wr=class extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hr,ua=new C,ur=new C,fr=new C,dr=new ge,fa=new ge,Up=new Xe,nc=new C,da=new C,ic=new C,xd=new ge,Ph=new ge,bd=new ge,Da=class extends Ze{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ms(t,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Qi(n,3,0,!1)),hr.setAttribute("uv",new Qi(n,2,3,!1))}this.geometry=hr,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Up.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;sc(nc.set(-.5,-.5,0),fr,a,ur,i,r),sc(da.set(.5,-.5,0),fr,a,ur,i,r),sc(ic.set(.5,.5,0),fr,a,ur,i,r),xd.set(0,0),Ph.set(1,0),bd.set(1,1);let o=e.ray.intersectTriangle(nc,da,ic,!1,ua);if(o===null&&(sc(da.set(-.5,.5,0),fr,a,ur,i,r),Ph.set(0,1),o=e.ray.intersectTriangle(nc,ic,da,!1,ua),o===null))return;let c=e.ray.origin.distanceTo(ua);c<e.near||c>e.far||t.push({distance:c,point:ua.clone(),uv:Ci.getInterpolation(ua,nc,da,ic,xd,Ph,bd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function sc(s,e,t,n,i,r){dr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(fa.x=r*dr.x-i*dr.y,fa.y=i*dr.x+r*dr.y):fa.copy(dr),s.copy(e),s.x+=fa.x,s.y+=fa.y,s.applyMatrix4(Up)}var yd=new C,_d=new ht,vd=new ht,mx=new C,Md=new Xe,rc=new C,Ih=new Xt,Ed=new Xe,Dh=new $i,La=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingBox.expandByPoint(rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingSphere.expandByPoint(rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ih.copy(this.boundingSphere),Ih.applyMatrix4(i),e.ray.intersectsSphere(Ih)!==!1&&(Ed.copy(i).invert(),Dh.copy(e.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;_d.fromBufferAttribute(i.attributes.skinIndex,e),vd.fromBufferAttribute(i.attributes.skinWeight,e),yd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=vd.getComponent(r);if(a!==0){let o=_d.getComponent(r);Md.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(mx.copy(yd).applyMatrix4(Md),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends Qt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=tn,h=tn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sd=new Xe,gx=new Xe,Fa=class s{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:gx;Sd.multiplyMatrices(o,t[r]),Sd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kn(t,e,e,Pn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ei=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new Xe,wd=new Xe,ac=[],Td=new rt,xx=new Xe,pa=new Oe,ma=new Xt,at=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Td.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),ma.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),wd.multiplyMatrices(n,pr),pa.matrixWorld=wd,pa.raycast(e,ac);for(let a=0,o=ac.length;a<o;a++){let c=ac[a];c.instanceId=r,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(i*this.count),i,this.count,$c,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lh=new C,bx=new C,yx=new tt,oi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Lh.subVectors(n,t).cross(bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Lh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yx.getNormalMatrix(e),i=this.coplanarPoint(Lh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Xt,_x=new ge(.5,.5),oc=new C,es=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-a,d-h,p-m,S-y).normalize(),i[1].setComponents(l+a,d+h,p+m,S+y).normalize(),i[2].setComponents(l+o,d+u,p+x,S+b).normalize(),i[3].setComponents(l-o,d-u,p-x,S-b).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,p-g,S-_).normalize();else if(i[4].setComponents(l-c,d-f,p-g,S-_).normalize(),t===$n)i[5].setComponents(l+c,d+f,p+g,S+_).normalize();else if(t===Sa)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=_x.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oc.x=i.normal.x>0?e.max.x:e.min.x,oc.y=i.normal.y>0?e.max.y:e.min.y,oc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new C,Tc=new C,Ad=new Xe,ga=new $i,cc=new Xt,Fh=new C,Rd=new C,Es=class extends Ze{constructor(e=new mt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)wc.fromBufferAttribute(t,i-1),Tc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=wc.distanceTo(Tc);e.setAttribute("lineDistance",new Ye(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(i),cc.radius+=r,e.ray.intersectsSphere(cc)===!1)return;Ad.copy(i).invert(),ga.copy(e.ray).applyMatrix4(Ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),b=lc(this,e,ga,c,p,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=lc(this,e,ga,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=lc(this,e,ga,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=lc(this,e,ga,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(wc.fromBufferAttribute(o,i),Tc.fromBufferAttribute(o,r),t.distanceSqToSegment(wc,Tc,Fh,Rd)>n)return;Fh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Fh);if(!(l<e.near||l>e.far))return{distance:l,point:Rd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Cd=new C,Pd=new C,Ua=class extends Es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cd.fromBufferAttribute(t,i),Pd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cd.distanceTo(Pd);e.setAttribute("lineDistance",new Ye(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends Es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Id=new Xe,Xh=new $i,hc=new Xt,uc=new C,Ss=class extends Ze{constructor(e=new mt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(i),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;Id.copy(i).invert(),Xh.copy(e.ray).applyMatrix4(Id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);uc.fromBufferAttribute(u,g),Dd(uc,g,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)uc.fromBufferAttribute(u,m),Dd(uc,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dd(s,e,t,n,i,r,a){let o=Xh.distanceSqToPoint(s);if(o<t){let c=new C;Xh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends Qt{constructor(e,t,n=ts,i,r,a,o=tn,c=tn,l,h=br,u=1){if(h!==br&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ka=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var sn=class s extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,h=new ge;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mn=class s extends mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function y(){let _=new C,S=new C,M=0,w=(t-e)/n;for(let T=0;T<=r;T++){let E=[],v=T/r,A=v*(t-e)+e;for(let U=0;U<=i;U++){let O=U/i,I=O*c+o,F=Math.sin(I),N=Math.cos(I);S.x=A*F,S.y=-v*n+g,S.z=A*N,u.push(S.x,S.y,S.z),_.set(F,w,N).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-v),E.push(m++)}x.push(E)}for(let T=0;T<i;T++)for(let E=0;E<r;E++){let v=x[E][T],A=x[E+1][T],U=x[E+1][T+1],O=x[E][T+1];(e>0||E!==0)&&(h.push(v,A,O),M+=3),(t>0||E!==r-1)&&(h.push(A,U,O),M+=3)}l.addGroup(p,M,0),p+=M}function b(_){let S=m,M=new ge,w=new C,T=0,E=_===!0?e:t,v=_===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let A=m;for(let U=0;U<=i;U++){let I=U/i*c+o,F=Math.cos(I),N=Math.sin(I);w.x=E*N,w.y=g*v,w.z=E*F,u.push(w.x,w.y,w.z),f.push(0,v,0),M.x=F*.5+.5,M.y=N*.5*v+.5,d.push(M.x,M.y),m++}for(let U=0;U<i;U++){let O=S+U,I=A+U;_===!0?h.push(I,I+1,O):h.push(I+1,I,O),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ba=class s extends mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new C,_=new C,S=new C;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],_),d(t[M+2],S),c(b,_,S,y)}function c(y,b,_,S){let M=S+1,w=[];for(let T=0;T<=M;T++){w[T]=[];let E=y.clone().lerp(_,T/M),v=b.clone().lerp(_,T/M),A=M-T;for(let U=0;U<=A;U++)U===0&&T===M?w[T][U]=E:w[T][U]=E.clone().lerp(v,U/A)}for(let T=0;T<M;T++)for(let E=0;E<2*(M-T)-1;E++){let v=Math.floor(E/2);E%2===0?(f(w[T][v+1]),f(w[T+1][v]),f(w[T][v])):(f(w[T][v+1]),f(w[T+1][v+1]),f(w[T+1][v]))}}function l(y){let b=new C;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new C;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;a.push(_,1-S)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],S=a[y+4],M=Math.max(b,_,S),w=Math.min(b,_,S);M>.9&&w<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let y=new C,b=new C,_=new C,S=new C,M=new ge,w=new ge,T=new ge;for(let E=0,v=0;E<r.length;E+=9,v+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),M.set(a[v+0],a[v+1]),w.set(a[v+2],a[v+3]),T.set(a[v+4],a[v+5]),S.copy(y).add(b).add(_).divideScalar(3);let A=g(S);x(M,v+0,y,A),x(w,v+2,b,A),x(T,v+4,_,A)}}function x(y,b,_,S){S<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ge:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],a=[],o=new C,c=new Xe;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(st(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends Cn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ge){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ac=class extends Cr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var fc=new C,Uh=new vu,Nh=new vu,Oh=new vu,za=class extends Cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(fc.subVectors(i[0],i[1]).add(i[0]),l=fc);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(fc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=fc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Uh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Nh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Oh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Nh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Oh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Uh.calc(c),Nh.calc(c),Oh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ld(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function vx(s,e){let t=1-s;return t*t*e}function Mx(s,e){return 2*(1-s)*s*e}function Ex(s,e){return s*s*e}function va(s,e,t,n){return vx(s,e)+Mx(s,t)+Ex(s,n)}function Sx(s,e){let t=1-s;return t*t*t*e}function wx(s,e){let t=1-s;return 3*t*t*s*e}function Tx(s,e){return 3*(1-s)*s*s*e}function Ax(s,e){return s*s*s*e}function Ma(s,e,t,n,i){return Sx(s,e)+wx(s,t)+Tx(s,n)+Ax(s,i)}var Ha=class extends Cn{constructor(e=new ge,t=new ge,n=new ge,i=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ge){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(e,i.x,r.x,a.x,o.x),Ma(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rc=class extends Cn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(e,i.x,r.x,a.x,o.x),Ma(e,i.y,r.y,a.y,o.y),Ma(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Cn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Cn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Cn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(va(e,i.x,r.x,a.x),va(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},li=class extends Cn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(va(e,i.x,r.x,a.x),va(e,i.y,r.y,a.y),va(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ld(o,c.x,l.x,h.x,u.x),Ld(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ge().fromArray(i))}return this}},Cc=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:za,CubicBezierCurve:Ha,CubicBezierCurve3:Rc,EllipseCurve:Cr,LineCurve:Va,LineCurve3:Ga,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:li,SplineCurve:qa}),Xa=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Cc[i.type]().fromJSON(i))}return this}},ja=class extends Xa{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Wa(this.currentPoint.clone(),new ge(e,t),new ge(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ha(this.currentPoint.clone(),new ge(e,t),new ge(n,i),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new Cr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class extends ja{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ja().fromJSON(i))}return this}};function Rx(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Np(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Lx(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ka(r,a,t,o,c,l,0),a}function Np(s,e,t,n,i){let r;if(i===Wx(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fd(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fd(a/n|0,s[a],s[a+1],r);return r&&Ir(r,r.next)&&(Ja(r),r=r.next),r}function ws(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Ja(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ka(s,e,t,n,i,r,a){if(!s)return;!a&&r&&kx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Px(s,n,i,r):Cx(s)){e.push(c.i,s.i,l.i),Ja(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Ix(ws(s),e),Ka(s,e,t,n,i,r,2)):a===2&&Dx(s,e,t,n,i,r):Ka(ws(s),e,t,n,i,r,1);break}}}function Cx(s){let e=s.prev,t=s,n=s.next;if(Ut(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ba(i,o,r,c,a,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Px(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ut(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(h,u,f),x=Math.max(o,c,l),g=Math.max(h,u,f),p=jh(d,m,e,t,n),y=jh(x,g,e,t,n),b=s.prevZ,_=s.nextZ;for(;b&&b.z>=p&&_&&_.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&ba(o,h,c,u,l,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&ba(o,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&ba(o,h,c,u,l,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&ba(o,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ix(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ir(n,i)&&kp(n,t,t.next,i)&&Ya(n,i)&&Ya(i,n)&&(e.push(n.i,t.i,i.i),Ja(t),Ja(t.next),t=s=i),t=t.next}while(t!==s);return ws(t)}function Dx(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hx(a,o)){let c=Bp(a,o);a=ws(a,a.next),c=ws(c,c.next),Ka(a,e,t,n,i,r,0),Ka(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Lx(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Np(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(zx(l))}i.sort(Fx);for(let r=0;r<i.length;r++)t=Ux(i[r],t);return t}function Fx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Ux(s,e){let t=Nx(s,e);if(!t)return e;let n=Bp(t,s);return ws(n,n.next),ws(t,t.next)}function Nx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ir(s,t))return t;do{if(Ir(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Op(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ya(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ox(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Ox(s,e){return Ut(s.prev,s,e.prev)<0&&Ut(e.next,s,s.next)<0}function kx(s,e,t,n){let i=s;do i.z===0&&(i.z=jh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Bx(i)}function Bx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function jh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function zx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Op(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ba(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Op(s,e,t,n,i,r,a,o)}function Hx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Vx(s,e)&&(Ya(s,e)&&Ya(e,s)&&Gx(s,e)&&(Ut(s.prev,s,e.prev)||Ut(s,e.prev,e))||Ir(s,e)&&Ut(s.prev,s,s.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ir(s,e){return s.x===e.x&&s.y===e.y}function kp(s,e,t,n){let i=pc(Ut(s,e,t)),r=pc(Ut(s,e,n)),a=pc(Ut(t,n,s)),o=pc(Ut(t,n,e));return!!(i!==r&&a!==o||i===0&&dc(s,t,e)||r===0&&dc(s,n,e)||a===0&&dc(t,s,n)||o===0&&dc(t,e,n))}function dc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function pc(s){return s>0?1:s<0?-1:0}function Vx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&kp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ya(s,e){return Ut(s.prev,s,s.next)<0?Ut(s,e,s.next)>=0&&Ut(s,s.prev,e)>=0:Ut(s,e,s.prev)<0||Ut(s,s.next,e)<0}function Gx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Bp(s,e){let t=Kh(s.i,s.x,s.y),n=Kh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fd(s,e,t,n){let i=Kh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ja(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Kh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wx(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Yh=class{static triangulate(e,t,n=2){return Rx(e,t,n)}},xs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ud(e),Nd(n,e);let a=e.length;t.forEach(Ud);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Nd(n,t[c]);let o=Yh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ud(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Nd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Za=class s extends mt{constructor(e=new Pr([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ye(i,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:qx,b,_=!1,S,M,w,T;p&&(b=p.getSpacedPoints(h),_=!0,f=!1,S=p.computeFrenetFrames(h,!1),M=new C,w=new C,T=new C),f||(g=0,d=0,m=0,x=0);let E=o.extractPoints(l),v=E.shape,A=E.holes;if(!xs.isClockWise(v)){v=v.reverse();for(let X=0,D=A.length;X<D;X++){let J=A[X];xs.isClockWise(J)&&(A[X]=J.reverse())}}function O(X){let J=10000000000000001e-36,se=X[0];for(let Z=1;Z<=X.length;Z++){let te=Z%X.length,ye=X[te],xe=ye.x-se.x,me=ye.y-se.y,B=xe*xe+me*me,R=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(se.x),Math.abs(se.y)),j=J*R*R;if(B<=j){X.splice(te,1),Z--;continue}se=ye}}O(v),A.forEach(O);let I=A.length,F=v;for(let X=0;X<I;X++){let D=A[X];v=v.concat(D)}function N(X,D,J){return D||it("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(D,J)}let L=v.length;function P(X,D,J){let se,Z,te,ye=X.x-D.x,xe=X.y-D.y,me=J.x-X.x,B=J.y-X.y,R=ye*ye+xe*xe,j=ye*B-xe*me;if(Math.abs(j)>Number.EPSILON){let re=Math.sqrt(R),ue=Math.sqrt(me*me+B*B),ne=D.x-xe/re,Ee=D.y+ye/re,Me=J.x-B/ue,ke=J.y+me/ue,Ue=((Me-ne)*B-(ke-Ee)*me)/(ye*B-xe*me);se=ne+ye*Ue-X.x,Z=Ee+xe*Ue-X.y;let ve=se*se+Z*Z;if(ve<=2)return new ge(se,Z);te=Math.sqrt(ve/2)}else{let re=!1;ye>Number.EPSILON?me>Number.EPSILON&&(re=!0):ye<-Number.EPSILON?me<-Number.EPSILON&&(re=!0):Math.sign(xe)===Math.sign(B)&&(re=!0),re?(se=-xe,Z=ye,te=Math.sqrt(R)):(se=ye,Z=xe,te=Math.sqrt(R/2))}return new ge(se/te,Z/te)}let z=[];for(let X=0,D=F.length,J=D-1,se=X+1;X<D;X++,J++,se++)J===D&&(J=0),se===D&&(se=0),z[X]=P(F[X],F[J],F[se]);let q=[],V,H=z.concat();for(let X=0,D=I;X<D;X++){let J=A[X];V=[];for(let se=0,Z=J.length,te=Z-1,ye=se+1;se<Z;se++,te++,ye++)te===Z&&(te=0),ye===Z&&(ye=0),V[se]=P(J[se],J[te],J[ye]);q.push(V),H=H.concat(V)}let G;if(g===0)G=xs.triangulateShape(F,A);else{let X=[],D=[];for(let J=0;J<g;J++){let se=J/g,Z=d*Math.cos(se*Math.PI/2),te=m*Math.sin(se*Math.PI/2)+x;for(let ye=0,xe=F.length;ye<xe;ye++){let me=N(F[ye],z[ye],te);ie(me.x,me.y,-Z),se===0&&X.push(me)}for(let ye=0,xe=I;ye<xe;ye++){let me=A[ye];V=q[ye];let B=[];for(let R=0,j=me.length;R<j;R++){let re=N(me[R],V[R],te);ie(re.x,re.y,-Z),se===0&&B.push(re)}se===0&&D.push(B)}}G=xs.triangulateShape(X,D)}let ee=G.length,oe=m+x;for(let X=0;X<L;X++){let D=f?N(v[X],H[X],oe):v[X];_?(w.copy(S.normals[0]).multiplyScalar(D.x),M.copy(S.binormals[0]).multiplyScalar(D.y),T.copy(b[0]).add(w).add(M),ie(T.x,T.y,T.z)):ie(D.x,D.y,0)}for(let X=1;X<=h;X++)for(let D=0;D<L;D++){let J=f?N(v[D],H[D],oe):v[D];_?(w.copy(S.normals[X]).multiplyScalar(J.x),M.copy(S.binormals[X]).multiplyScalar(J.y),T.copy(b[X]).add(w).add(M),ie(T.x,T.y,T.z)):ie(J.x,J.y,u/h*X)}for(let X=g-1;X>=0;X--){let D=X/g,J=d*Math.cos(D*Math.PI/2),se=m*Math.sin(D*Math.PI/2)+x;for(let Z=0,te=F.length;Z<te;Z++){let ye=N(F[Z],z[Z],se);ie(ye.x,ye.y,u+J)}for(let Z=0,te=A.length;Z<te;Z++){let ye=A[Z];V=q[Z];for(let xe=0,me=ye.length;xe<me;xe++){let B=N(ye[xe],V[xe],se);_?ie(B.x,B.y+b[h-1].y,b[h-1].x+J):ie(B.x,B.y,u+J)}}}K(),Y();function K(){let X=i.length/3;if(f){let D=0,J=L*D;for(let se=0;se<ee;se++){let Z=G[se];ae(Z[2]+J,Z[1]+J,Z[0]+J)}D=h+g*2,J=L*D;for(let se=0;se<ee;se++){let Z=G[se];ae(Z[0]+J,Z[1]+J,Z[2]+J)}}else{for(let D=0;D<ee;D++){let J=G[D];ae(J[2],J[1],J[0])}for(let D=0;D<ee;D++){let J=G[D];ae(J[0]+L*h,J[1]+L*h,J[2]+L*h)}}n.addGroup(X,i.length/3-X,0)}function Y(){let X=i.length/3,D=0;le(F,D),D+=F.length;for(let J=0,se=A.length;J<se;J++){let Z=A[J];le(Z,D),D+=Z.length}n.addGroup(X,i.length/3-X,1)}function le(X,D){let J=X.length;for(;--J>=0;){let se=J,Z=J-1;Z<0&&(Z=X.length-1);for(let te=0,ye=h+g*2;te<ye;te++){let xe=L*te,me=L*(te+1),B=D+se+xe,R=D+Z+xe,j=D+Z+me,re=D+se+me;pe(B,R,j,re)}}}function ie(X,D,J){c.push(X),c.push(D),c.push(J)}function ae(X,D,J){Re(X),Re(D),Re(J);let se=i.length/3,Z=y.generateTopUV(n,i,se-3,se-2,se-1);be(Z[0]),be(Z[1]),be(Z[2])}function pe(X,D,J,se){Re(X),Re(D),Re(se),Re(D),Re(J),Re(se);let Z=i.length/3,te=y.generateSideWallUV(n,i,Z-6,Z-3,Z-2,Z-1);be(te[0]),be(te[1]),be(te[3]),be(te[1]),be(te[2]),be(te[3])}function Re(X){i.push(c[X*3+0]),i.push(c[X*3+1]),i.push(c[X*3+2])}function be(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Cc[i.type]().fromJSON(i)),new s(n,e.options)}},qx={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ge(r,a),new ge(o,c),new ge(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ge(a,1-c),new ge(l,1-u),new ge(f,1-m),new ge(x,1-p)]:[new ge(o,1-c),new ge(h,1-u),new ge(d,1-m),new ge(g,1-p)]}};function Xx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ts=class s extends Ba{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Bn=class s extends mt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,f=new ge,d=new C,m=new C,x=new C,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let b=n+y*h*i,_=Math.sin(b),S=Math.cos(b);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),f.x=y/t,f.y=M/(e.length-1),o.push(f.x,f.y);let w=c[3*M+0]*_,T=c[3*M+1],E=c[3*M+0]*S;l.push(w,T,E)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,S=_,M=_+e.length,w=_+e.length+1,T=_+1;r.push(S,M,T),r.push(w,T,M)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class s extends Ba{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ct=class s extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-a;for(let b=0;b<l;b++){let _=b*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let b=y+l*p,_=y+l*(p+1),S=y+1+l*(p+1),M=y+1+l*p;d.push(b,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},As=class s extends mt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new C,m=new ge;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,b=y,_=y+n+1,S=y+n+2,M=y+1;o.push(b,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var yt=class s extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,f=new C,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],b=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(i+M*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+M*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+_,1-b),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],_=h[p][y],S=h[p+1][y],M=h[p+1][y+1];(p!==0||a>0)&&d.push(b,_,M),(p!==n-1||c<Math.PI)&&d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qa=class s extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;a.push(x,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rs=class s extends mt{constructor(e=new li(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new ge,h=new C,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),y(),p()}function g(b){h=e.getPointAt(b/t,h);let _=a.normals[b],S=a.binormals[b];for(let M=0;M<=i;M++){let w=M/i*Math.PI*2,T=Math.sin(w),E=-Math.cos(w);c.x=E*_.x+T*S.x,c.y=E*_.y+T*S.y,c.z=E*_.z+T*S.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=i;_++){let S=(i+1)*(b-1)+(_-1),M=(i+1)*b+(_-1),w=(i+1)*b+_,T=(i+1)*(b-1)+_;m.push(S,M,T),m.push(M,w,T)}}function y(){for(let b=0;b<=t;b++)for(let _=0;_<=i;_++)l.x=b/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Cc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rt=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pc=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function jx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Od(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function zp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=e,o=2*t-n;break;case Wh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gh:a=e,c=2*n-t;break;case Wh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+y*a[l+S]+b*a[c+S]+_*a[u+S];return r}},Lc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Fc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mc(t,this.TimeBufferType),this.values=mc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mc(e.times,Array),values:mc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){it("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&jx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=_s;var Ui=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ys;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};eo.prototype.ValueTypeName="color";var hi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};hi.prototype.ValueTypeName="number";var Uc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Tt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ui=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ys;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="vector";var to=class{constructor(e="",t=-1,n=[],i=_p){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Kx(c);c=Od(c,1,h),l=Od(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new hi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(qe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return it("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];zp(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new hi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";n(fi,d+".position",f,"pos",i),n(ui,d+".quaternion",f,"rot",i),n(fi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return fi;case"color":return eo;case"quaternion":return ui;case"bool":case"boolean":return Ui;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yx(s.type);if(s.times===void 0){let t=[],n=[];zp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Nc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Nc,di=class{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Jh=class extends Error{constructor(e,t){super(e),this.response=t}},Dr=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:i});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ri[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:b,value:_})=>{if(b)p.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let M=0,w=h.length;M<w;M++){let T=h[M];T.onProgress&&T.onProgress(S)}p.enqueue(_),y()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Jh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ci.add(`file:${e}`,l);let h=Ri[e];delete Ri[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=new WeakMap,Oc=class extends di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=mr.get(a);u===void 0&&(u=[],mr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=yr("img");function c(){h(),t&&t(this);let u=mr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}mr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),ci.remove(`image:${e}`);let f=mr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var no=class extends di{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,a=new Oc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Cs=class extends Ze{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ps=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kh=new Xe,kd=new C,Bd=new C,io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zh=class extends io{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},so=class extends Cs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zd=new Xe,xa=new C,Bh=new C,$h=class extends io{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xa.setFromMatrixPosition(e.matrixWorld),n.position.copy(xa),Bh.copy(n.position),Bh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bh),n.updateMatrixWorld(),i.makeTranslation(-xa.x,-xa.y,-xa.z),zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd,n.coordinateSystem,n.reversedDepth)}},Is=class extends Cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends Ca{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qh=class extends io{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zh=new WeakMap,ro=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(zh.has(a)===!0)i&&i(zh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ci.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),zh.set(c,l),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Mu="\\[\\]\\.:\\/",Zx=new RegExp("["+Mu+"]","g"),Eu="[^"+Mu+"]",$x="[^"+Mu.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",Eu),eb=/(WCOD+)?/.source.replace("WCOD",$x),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),ib=new RegExp("^"+Qx+eb+tb+nb+"$"),sb=["material","materials","bones","map"],eu=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(e){let t=ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=eu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VE=new Float32Array(1);var Hd=new Xe,Ls=class{constructor(e,t,n=0,i=1/0){this.ray=new $i(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(e,t=!0,n=[]){return tu(e,this,n,t),n.sort(Vd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)tu(e[i],this,n,t);return n.sort(Vd),n}};function Vd(s,e){return s.distance-e.distance}function tu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)tu(r[a],e,t,!0)}}var Gd=new ge,ao=class{constructor(e=new ge(1/0,1/0),t=new ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function Su(s,e,t,n){let i=rb(n);switch(t){case fu:return s*e;case $c:return s*e/i.components*i.byteLength;case Qc:return s*e/i.components*i.byteLength;case kr:return s*e*2/i.components*i.byteLength;case el:return s*e*2/i.components*i.byteLength;case du:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case tl:return s*e*4/i.components*i.byteLength;case co:case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(s,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(s,8)*Math.max(e,8)/2;case al:case ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case El:case Sl:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tl:case Al:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rb(s){switch(s){case ti:case cu:return{byteLength:1,components:1};case Ur:case lu:case Os:return{byteLength:2,components:1};case Jc:case Zc:return{byteLength:2,components:4};case ts:case Yc:case zn:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function hm(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ob(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var cb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lb=`#ifdef USE_ALPHAHASH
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
#endif`,hb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ub=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,db=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pb=`#ifdef USE_AOMAP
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
#endif`,mb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gb=`#ifdef USE_BATCHING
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
#endif`,xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_b=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vb=`#ifdef USE_IRIDESCENCE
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
#endif`,Mb=`#ifdef USE_BUMPMAP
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ab=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ib=`#define PI 3.141592653589793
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
} // validated`,Db=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lb=`vec3 transformedNormal = objectNormal;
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
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ob=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zb=`#ifdef USE_ENVMAP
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
#endif`,Hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yb=`#ifdef USE_GRADIENTMAP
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
}`,Jb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qb=`uniform bool receiveShadow;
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
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,a1=`uniform sampler2D dfgLUT;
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
}`,o1=`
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,py=`#if DEPTH_PACKING == 3200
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
}`,my=`#define DISTANCE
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
}`,gy=`#define DISTANCE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Py=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Fy=`#define TOON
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
}`,Uy=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:cb,alphahash_pars_fragment:lb,alphamap_fragment:hb,alphamap_pars_fragment:ub,alphatest_fragment:fb,alphatest_pars_fragment:db,aomap_fragment:pb,aomap_pars_fragment:mb,batching_pars_vertex:gb,batching_vertex:xb,begin_vertex:bb,beginnormal_vertex:yb,bsdfs:_b,iridescence_fragment:vb,bumpmap_pars_fragment:Mb,clipping_planes_fragment:Eb,clipping_planes_pars_fragment:Sb,clipping_planes_pars_vertex:wb,clipping_planes_vertex:Tb,color_fragment:Ab,color_pars_fragment:Rb,color_pars_vertex:Cb,color_vertex:Pb,common:Ib,cube_uv_reflection_fragment:Db,defaultnormal_vertex:Lb,displacementmap_pars_vertex:Fb,displacementmap_vertex:Ub,emissivemap_fragment:Nb,emissivemap_pars_fragment:Ob,colorspace_fragment:kb,colorspace_pars_fragment:Bb,envmap_fragment:zb,envmap_common_pars_fragment:Hb,envmap_pars_fragment:Vb,envmap_pars_vertex:Gb,envmap_physical_pars_fragment:e1,envmap_vertex:Wb,fog_vertex:qb,fog_pars_vertex:Xb,fog_fragment:jb,fog_pars_fragment:Kb,gradientmap_pars_fragment:Yb,lightmap_pars_fragment:Jb,lights_lambert_fragment:Zb,lights_lambert_pars_fragment:$b,lights_pars_begin:Qb,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:a1,lights_fragment_begin:o1,lights_fragment_maps:c1,lights_fragment_end:l1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:x1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:y1,morphinstance_vertex:_1,morphcolor_vertex:v1,morphnormal_vertex:M1,morphtarget_pars_vertex:E1,morphtarget_vertex:S1,normal_fragment_begin:w1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:R1,normal_vertex:C1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:F1,opaque_fragment:U1,packing:N1,premultiplied_alpha_fragment:O1,project_vertex:k1,dithering_fragment:B1,dithering_pars_fragment:z1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:W1,shadowmap_vertex:q1,shadowmask_pars_fragment:X1,skinbase_vertex:j1,skinning_pars_vertex:K1,skinning_vertex:Y1,skinnormal_vertex:J1,specularmap_fragment:Z1,specularmap_pars_fragment:$1,tonemapping_fragment:Q1,tonemapping_pars_fragment:ey,transmission_fragment:ty,transmission_pars_fragment:ny,uv_pars_fragment:iy,uv_pars_vertex:sy,uv_vertex:ry,worldpos_vertex:ay,background_vert:oy,background_frag:cy,backgroundCube_vert:ly,backgroundCube_frag:hy,cube_vert:uy,cube_frag:fy,depth_vert:dy,depth_frag:py,distanceRGBA_vert:my,distanceRGBA_frag:gy,equirect_vert:xy,equirect_frag:by,linedashed_vert:yy,linedashed_frag:_y,meshbasic_vert:vy,meshbasic_frag:My,meshlambert_vert:Ey,meshlambert_frag:Sy,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Ay,meshnormal_frag:Ry,meshphong_vert:Cy,meshphong_frag:Py,meshphysical_vert:Iy,meshphysical_frag:Dy,meshtoon_vert:Ly,meshtoon_frag:Fy,points_vert:Uy,points_frag:Ny,shadow_vert:Oy,shadow_frag:ky,sprite_vert:By,sprite_frag:zy},Fe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},gi={basic:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([Fe.points,Fe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([Fe.common,Fe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([Fe.sprite,Fe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:on([Fe.common,Fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:on([Fe.lights,Fe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};gi.physical={uniforms:on([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Pl={r:0,b:0,g:0},Bs=new dn,Hy=new Xe;function Vy(s,e,t,n,i,r,a){let o=new Ae(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,S=m(b);S===null?p(o,c):S&&S.isColor&&(p(S,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===oo)?(h===void 0&&(h=new Oe(new Li(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ks(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bs.copy(_.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Bs)),h.material.toneMapped=lt.getTransfer(S.colorSpace)!==vt,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Oe(new Ct(2,2),new gt({name:"BackgroundMaterial",uniforms:ks(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(Pl,_u(s)),n.buffers.color.setClear(Pl.r,Pl.g,Pl.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:g,dispose:y}}function Gy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(v,A,U,O,I){let F=!1,N=u(O,U,A);r!==N&&(r=N,l(r.object)),F=d(v,O,U,I),F&&m(v,O,U,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,_(v,A,U,O),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,A,U){let O=U.wireframe===!0,I=n[v.id];I===void 0&&(I={},n[v.id]=I);let F=I[A.id];F===void 0&&(F={},I[A.id]=F);let N=F[O];return N===void 0&&(N=f(c()),F[O]=N),N}function f(v){let A=[],U=[],O=[];for(let I=0;I<t;I++)A[I]=0,U[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:O,object:v,attributes:{},index:null}}function d(v,A,U,O){let I=r.attributes,F=A.attributes,N=0,L=U.getAttributes();for(let P in L)if(L[P].location>=0){let q=I[P],V=F[P];if(V===void 0&&(P==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),P==="instanceColor"&&v.instanceColor&&(V=v.instanceColor)),q===void 0||q.attribute!==V||V&&q.data!==V.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function m(v,A,U,O){let I={},F=A.attributes,N=0,L=U.getAttributes();for(let P in L)if(L[P].location>=0){let q=F[P];q===void 0&&(P==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),P==="instanceColor"&&v.instanceColor&&(q=v.instanceColor));let V={};V.attribute=q,q&&q.data&&(V.data=q.data),I[P]=V,N++}r.attributes=I,r.attributesNum=N,r.index=O}function x(){let v=r.newAttributes;for(let A=0,U=v.length;A<U;A++)v[A]=0}function g(v){p(v,0)}function p(v,A){let U=r.newAttributes,O=r.enabledAttributes,I=r.attributeDivisors;U[v]=1,O[v]===0&&(s.enableVertexAttribArray(v),O[v]=1),I[v]!==A&&(s.vertexAttribDivisor(v,A),I[v]=A)}function y(){let v=r.newAttributes,A=r.enabledAttributes;for(let U=0,O=A.length;U<O;U++)A[U]!==v[U]&&(s.disableVertexAttribArray(U),A[U]=0)}function b(v,A,U,O,I,F,N){N===!0?s.vertexAttribIPointer(v,A,U,I,F):s.vertexAttribPointer(v,A,U,O,I,F)}function _(v,A,U,O){x();let I=O.attributes,F=U.getAttributes(),N=A.defaultAttributeValues;for(let L in F){let P=F[L];if(P.location>=0){let z=I[L];if(z===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(z=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(z=v.instanceColor)),z!==void 0){let q=z.normalized,V=z.itemSize,H=e.get(z);if(H===void 0)continue;let G=H.buffer,ee=H.type,oe=H.bytesPerElement,K=ee===s.INT||ee===s.UNSIGNED_INT||z.gpuType===Yc;if(z.isInterleavedBufferAttribute){let Y=z.data,le=Y.stride,ie=z.offset;if(Y.isInstancedInterleavedBuffer){for(let ae=0;ae<P.locationSize;ae++)p(P.location+ae,Y.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ae=0;ae<P.locationSize;ae++)g(P.location+ae);s.bindBuffer(s.ARRAY_BUFFER,G);for(let ae=0;ae<P.locationSize;ae++)b(P.location+ae,V/P.locationSize,ee,q,le*oe,(ie+V/P.locationSize*ae)*oe,K)}else{if(z.isInstancedBufferAttribute){for(let Y=0;Y<P.locationSize;Y++)p(P.location+Y,z.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Y=0;Y<P.locationSize;Y++)g(P.location+Y);s.bindBuffer(s.ARRAY_BUFFER,G);for(let Y=0;Y<P.locationSize;Y++)b(P.location+Y,V/P.locationSize,ee,q,V*oe,V/P.locationSize*Y*oe,K)}}else if(N!==void 0){let q=N[L];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(P.location,q);break;case 3:s.vertexAttrib3fv(P.location,q);break;case 4:s.vertexAttrib4fv(P.location,q);break;default:s.vertexAttrib1fv(P.location,q)}}}}y()}function S(){T();for(let v in n){let A=n[v];for(let U in A){let O=A[U];for(let I in O)h(O[I].object),delete O[I];delete A[U]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let U in A){let O=A[U];for(let I in O)h(O[I].object),delete O[I];delete A[U]}delete n[v.id]}function w(v){for(let A in n){let U=n[A];if(U[v.id]===void 0)continue;let O=U[v.id];for(let I in O)h(O[I].object),delete O[I];delete U[v.id]}}function T(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Wy(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function qy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==Pn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===Os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ti&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!T)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:S,maxSamples:M}}function Xy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new oi,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,b=y*4,_=p.clippingState||null;c.value=_,_=h(m,f,b,d);for(let S=0;S!==b;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=d;b!==x;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function jy(s){let e=new WeakMap;function t(a,o){return o===Xc?a.mapping=Fs:o===jc&&(a.mapping=Us),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xc||o===jc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Sc(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ns=4,Vp=[.125,.215,.35,.446,.526,.582],Hs=20,Ky=256,po=new Ds,Gp=new Ae,wu=null,Tu=0,Au=0,Ru=!1,Yy=new C,is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Yy}=r;wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Tu,Au),this._renderer.xr.enabled=Ru,e.scissorTest=!1,zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Os,format:Pn,colorSpace:nn,depthBuffer:!1},i=Wp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jy(r)),this._blurMaterial=$y(r,e,t),this._ggxMaterial=Zy(r,e,t)}return i}_compileMaterial(e){let t=new Oe(new mt,e);this._renderer.compile(t,po)}_sceneToCubeUV(e,t,n,i,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Gp),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oe(new Li,new je({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(Gp),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let S=this._cubeSize;zr(i,_*S,b>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(x,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fs||e.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;zr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,po)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-ns?n-m+ns:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,zr(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(o,po),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,zr(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(o,po)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Hs;g>Hs&&qe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let p=[],y=0;for(let w=0;w<Hs;++w){let T=w/x,E=Math.exp(-T*T/2);p.push(E),w===0?y+=E:w<g&&(y+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;let _=this._sizeLods[i],S=3*_*(i>b-ns?i-b+ns:0),M=4*(this._cubeSize-_);zr(t,S,M,3*_,2*_),c.setRenderTarget(t),c.render(u,po)}};function Jy(s){let e=[],t=[],n=[],i=s,r=s-ns+1+Vp.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-ns?c=Vp[a-s+ns-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),b=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let M=0;M<d;M++){let w=M%3*2/3-1,T=M>2?0:-1,E=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];y.set(E,x*m*M),b.set(f,g*m*M);let v=[M,M,M,M,M,M];_.set(v,p*m*M)}let S=new mt;S.setAttribute("position",new At(y,x)),S.setAttribute("uv",new At(b,g)),S.setAttribute("faceIndex",new At(_,p)),n.push(new Oe(S,null)),i>ns&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Wp(s,e,t){let n=new _n(s,e,t);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Zy(s,e,t){return new gt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ky,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function $y(s,e,t){let n=new Float32Array(Hs),i=new C(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function qp(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Xp(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function Qy(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Xc||c===jc,h=c===Fs||c===Us;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new is(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new is(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function e_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vr("WebGLRenderer: "+n+" extension not supported."),i}}}function t_(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let b=0,_=y.length;b<_;b+=3){let S=y[b+0],M=y[b+1],w=y[b+2];f.push(S,M,M,w,w,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let S=b+0,M=b+1,w=b+2;f.push(S,M,M,w,w,S)}}else return;let g=new(bu(f)?Ra:Aa)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function n_(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function s_(s,e,t){let n=new WeakMap,i=new ht;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*S*4*u),w=new Ta(M,_,S,u);w.type=zn,w.needsUpdate=!0;let T=b*4;for(let v=0;v<u;v++){let A=g[v],U=p[v],O=y[v],I=_*S*4*v;for(let F=0;F<A.count;F++){let N=F*T;d===!0&&(i.fromBufferAttribute(A,F),M[I+N+0]=i.x,M[I+N+1]=i.y,M[I+N+2]=i.z,M[I+N+3]=0),m===!0&&(i.fromBufferAttribute(U,F),M[I+N+4]=i.x,M[I+N+5]=i.y,M[I+N+6]=i.z,M[I+N+7]=0),x===!0&&(i.fromBufferAttribute(O,F),M[I+N+8]=i.x,M[I+N+9]=i.y,M[I+N+10]=i.z,M[I+N+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new ge(_,S)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function r_(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var um=new Qt,jp=new Oa(1,1),fm=new Ta,dm=new Mc,pm=new Pa,Kp=[],Yp=[],Jp=new Float32Array(16),Zp=new Float32Array(9),$p=new Float32Array(4);function Gr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Kp[i];if(r===void 0&&(r=new Float32Array(i),Kp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ll(s,e){let t=Yp[e];t===void 0&&(t=new Int32Array(e),Yp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function a_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function o_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Kt(t,e)}}function c_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Kt(t,e)}}function l_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Kt(t,e)}}function h_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;$p.set(n),s.uniformMatrix2fv(this.addr,!1,$p),Kt(t,n)}}function u_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;Zp.set(n),s.uniformMatrix3fv(this.addr,!1,Zp),Kt(t,n)}}function f_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;Jp.set(n),s.uniformMatrix4fv(this.addr,!1,Jp),Kt(t,n)}}function d_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function p_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Kt(t,e)}}function m_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Kt(t,e)}}function g_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Kt(t,e)}}function x_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Kt(t,e)}}function y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Kt(t,e)}}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Kt(t,e)}}function v_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(jp.compareFunction=gu,r=jp):r=um,t.setTexture2D(e||r,i)}function M_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||dm,i)}function E_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||pm,i)}function S_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fm,i)}function w_(s){switch(s){case 5126:return a_;case 35664:return o_;case 35665:return c_;case 35666:return l_;case 35674:return h_;case 35675:return u_;case 35676:return f_;case 5124:case 35670:return d_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return b_;case 36295:return y_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return S_}}function T_(s,e){s.uniform1fv(this.addr,e)}function A_(s,e){let t=Gr(e,this.size,2);s.uniform2fv(this.addr,t)}function R_(s,e){let t=Gr(e,this.size,3);s.uniform3fv(this.addr,t)}function C_(s,e){let t=Gr(e,this.size,4);s.uniform4fv(this.addr,t)}function P_(s,e){let t=Gr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I_(s,e){let t=Gr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function D_(s,e){let t=Gr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function L_(s,e){s.uniform1iv(this.addr,e)}function F_(s,e){s.uniform2iv(this.addr,e)}function U_(s,e){s.uniform3iv(this.addr,e)}function N_(s,e){s.uniform4iv(this.addr,e)}function O_(s,e){s.uniform1uiv(this.addr,e)}function k_(s,e){s.uniform2uiv(this.addr,e)}function B_(s,e){s.uniform3uiv(this.addr,e)}function z_(s,e){s.uniform4uiv(this.addr,e)}function H_(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||um,r[a])}function V_(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||dm,r[a])}function G_(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||pm,r[a])}function W_(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||fm,r[a])}function q_(s){switch(s){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return I_;case 35676:return D_;case 5124:case 35670:return L_;case 35667:case 35671:return F_;case 35668:case 35672:return U_;case 35669:case 35673:return N_;case 5125:return O_;case 36294:return k_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q_(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function Qp(s,e){s.seq.push(e),s.map[e.id]=e}function X_(s,e,t){let n=s.name,i=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Qp(t,l===void 0?new Pu(o,s,e):new Iu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Du(o),Qp(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);X_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function em(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var j_=37297,K_=0;function Y_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tm=new tt;function J_(s){lt._getMatrix(tm,lt.workingColorSpace,s);let e=`mat3( ${tm.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Ea:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function nm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Y_(s.getShaderSource(e),o)}else return r}function Z_(s,e){let t=J_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $_(s,e){let t;switch(e){case dp:t="Linear";break;case pp:t="Reinhard";break;case mp:t="Cineon";break;case gp:t="ACESFilmic";break;case Lr:t="AgX";break;case bp:t="Neutral";break;case xp:t="Custom";break;default:qe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new C;function Q_(){lt.getLuminanceCoefficients(Il);let s=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function tv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function mo(s){return s!==""}function im(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(s){return s.replace(iv,rv)}var sv=new Map;function rv(s,e){let t=nt[e];if(t===void 0){let n=sv.get(e);if(n!==void 0)t=nt[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lu(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(s){return s.replace(av,ov)}function ov(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function am(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function cv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function lv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case Us:e="ENVMAP_TYPE_CUBE";break;case oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function uv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case au:e="ENVMAP_BLENDING_MULTIPLY";break;case up:e="ENVMAP_BLENDING_MIX";break;case fp:e="ENVMAP_BLENDING_ADD";break}return e}function fv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cv(t),l=lv(t),h=hv(t),u=uv(t),f=fv(t),d=ev(t),m=tv(r),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(g=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?$_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Z_("linearToOutputTexel",t.outputColorSpace),Q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=Lu(a),a=im(a,t),a=sm(a,t),o=Lu(o),o=im(o,t),o=sm(o,t),a=rm(a),o=rm(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+g+a,_=y+p+o,S=em(i,i.VERTEX_SHADER,b),M=em(i,i.FRAGMENT_SHADER,_);i.attachShader(x,S),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(A){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(S)||"",I=i.getShaderInfoLog(M)||"",F=U.trim(),N=O.trim(),L=I.trim(),P=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,M);else{let q=nm(i,S,"vertex"),V=nm(i,M,"fragment");it("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+q+`
`+V)}else F!==""?qe("WebGLProgram: Program Info Log:",F):(N===""||L==="")&&(z=!1);z&&(A.diagnostics={runnable:P,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:L,prefix:p}})}i.deleteShader(S),i.deleteShader(M),T=new Hr(i,x),E=nv(i,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,j_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var pv=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uu(e),t.set(e,n)),n}},Uu=class{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}};function mv(s,e,t,n,i,r,a){let o=new Er,c=new Fu,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,v,A,U,O){let I=U.fog,F=O.geometry,N=E.isMeshStandardMaterial?U.environment:null,L=(E.isMeshStandardMaterial?t:e).get(E.envMap||N),P=L&&L.mapping===oo?L.image.height:null,z=m[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&qe("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=q!==void 0?q.length:0,H=0;F.morphAttributes.position!==void 0&&(H=1),F.morphAttributes.normal!==void 0&&(H=2),F.morphAttributes.color!==void 0&&(H=3);let G,ee,oe,K;if(z){let ut=gi[z];G=ut.vertexShader,ee=ut.fragmentShader}else G=E.vertexShader,ee=E.fragmentShader,c.update(E),oe=c.getVertexShaderID(E),K=c.getFragmentShaderID(E);let Y=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),ie=O.isInstancedMesh===!0,ae=O.isBatchedMesh===!0,pe=!!E.map,Re=!!E.matcap,be=!!L,X=!!E.aoMap,D=!!E.lightMap,J=!!E.bumpMap,se=!!E.normalMap,Z=!!E.displacementMap,te=!!E.emissiveMap,ye=!!E.metalnessMap,xe=!!E.roughnessMap,me=E.anisotropy>0,B=E.clearcoat>0,R=E.dispersion>0,j=E.iridescence>0,re=E.sheen>0,ue=E.transmission>0,ne=me&&!!E.anisotropyMap,Ee=B&&!!E.clearcoatMap,Me=B&&!!E.clearcoatNormalMap,ke=B&&!!E.clearcoatRoughnessMap,Ue=j&&!!E.iridescenceMap,ve=j&&!!E.iridescenceThicknessMap,Te=re&&!!E.sheenColorMap,Ge=re&&!!E.sheenRoughnessMap,Be=!!E.specularMap,Ie=!!E.specularColorMap,We=!!E.specularIntensityMap,W=ue&&!!E.transmissionMap,Ce=ue&&!!E.thicknessMap,Se=!!E.gradientMap,we=!!E.alphaMap,_e=E.alphaTest>0,fe=!!E.alphaHash,De=!!E.extensions,Ve=Bi;E.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ve=s.toneMapping);let ft={shaderID:z,shaderType:E.type,shaderName:E.name,vertexShader:G,fragmentShader:ee,defines:E.defines,customVertexShaderID:oe,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ae,batchingColor:ae&&O._colorsTexture!==null,instancing:ie,instancingColor:ie&&O.instanceColor!==null,instancingMorph:ie&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nn,alphaToCoverage:!!E.alphaToCoverage,map:pe,matcap:Re,envMap:be,envMapMode:be&&L.mapping,envMapCubeUVHeight:P,aoMap:X,lightMap:D,bumpMap:J,normalMap:se,displacementMap:f&&Z,emissiveMap:te,normalMapObjectSpace:se&&E.normalMapType===Ep,normalMapTangentSpace:se&&E.normalMapType===mu,metalnessMap:ye,roughnessMap:xe,anisotropy:me,anisotropyMap:ne,clearcoat:B,clearcoatMap:Ee,clearcoatNormalMap:Me,clearcoatRoughnessMap:ke,dispersion:R,iridescence:j,iridescenceMap:Ue,iridescenceThicknessMap:ve,sheen:re,sheenColorMap:Te,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:Ie,specularIntensityMap:We,transmission:ue,transmissionMap:W,thicknessMap:Ce,gradientMap:Se,opaque:E.transparent===!1&&E.blending===Ii&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:_e,alphaHash:fe,combine:E.combine,mapUv:pe&&x(E.map.channel),aoMapUv:X&&x(E.aoMap.channel),lightMapUv:D&&x(E.lightMap.channel),bumpMapUv:J&&x(E.bumpMap.channel),normalMapUv:se&&x(E.normalMap.channel),displacementMapUv:Z&&x(E.displacementMap.channel),emissiveMapUv:te&&x(E.emissiveMap.channel),metalnessMapUv:ye&&x(E.metalnessMap.channel),roughnessMapUv:xe&&x(E.roughnessMap.channel),anisotropyMapUv:ne&&x(E.anisotropyMap.channel),clearcoatMapUv:Ee&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(E.sheenRoughnessMap.channel),specularMapUv:Be&&x(E.specularMap.channel),specularColorMapUv:Ie&&x(E.specularColorMap.channel),specularIntensityMapUv:We&&x(E.specularIntensityMap.channel),transmissionMapUv:W&&x(E.transmissionMap.channel),thicknessMapUv:Ce&&x(E.thicknessMap.channel),alphaMapUv:we&&x(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(se||me),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(pe||we),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:H,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ve,decodeVideoTexture:pe&&E.map.isVideoTexture===!0&&lt.getTransfer(E.map.colorSpace)===vt,decodeVideoTextureEmissive:te&&E.emissiveMap.isVideoTexture===!0&&lt.getTransfer(E.emissiveMap.colorSpace)===vt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bt,flipSided:E.side===Gt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:De&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&E.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)v.push(A),v.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(y(v,E),b(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function y(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function b(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){let v=m[E.type],A;if(v){let U=gi[v];A=Fp.clone(U.uniforms)}else A=E.uniforms;return A}function S(E,v){let A;for(let U=0,O=h.length;U<O;U++){let I=h[U];if(I.cacheKey===v){A=I,++A.usedTimes;break}}return A===void 0&&(A=new dv(s,v,E,r),h.push(A)),A}function M(E){if(--E.usedTimes===0){let v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function w(E){c.remove(E)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:T}}function gv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function xv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function om(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function cm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||xv),n.length>1&&n.sort(f||om),i.length>1&&i.sort(f||om)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function bv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new cm,s.set(n,[a])):i>=r.length?(a=new cm,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function yv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function _v(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var vv=0;function Mv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ev(s){let e=new yv,t=_v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,r=new Xe,a=new Xe;function o(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,b=0,_=0,S=0,M=0,w=0;l.sort(Mv);for(let E=0,v=l.length;E<v;E++){let A=l[E],U=A.color,O=A.intensity,I=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(A.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(A.sh.coefficients[N],O);w++}else if(A.isDirectionalLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,P=t.get(A);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=N,d++}else if(A.isSpotLight){let N=e.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(U).multiplyScalar(O),N.distance=I,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[x]=N;let L=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,L.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[x]=L.matrix,A.castShadow){let P=t.get(A);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=F,_++}x++}else if(A.isRectAreaLight){let N=e.get(A);N.color.copy(U).multiplyScalar(O),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=N,g++}else if(A.isPointLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let L=A.shadow,P=t.get(A);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,P.shadowCameraNear=L.camera.near,P.shadowCameraFar=L.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=A.shadow.matrix,b++}n.point[m]=N,m++}else if(A.isHemisphereLight){let N=e.get(A);N.skyColor.copy(A.color).multiplyScalar(O),N.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==S||T.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,T.directionalLength=d,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=S,T.numLightProbes=w,n.version=vv++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function lm(s){let e=new Ev(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Sv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new lm(s),e.set(i,[o])):r>=a.length?(o=new lm(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Av(s,e,t){let n=new es,i=new ge,r=new ge,a=new ht,o=new Pc({depthPacking:Mp}),c=new Ic,l={},h=t.maxTextureSize,u={[Qn]:Gt,[Gt]:Qn,[bt]:bt},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let p=this.type;this.render=function(M,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let E=s.getRenderTarget(),v=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),U=s.state;U.setBlending(mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==pi&&this.type===pi,I=p===pi&&this.type!==pi;for(let F=0,N=M.length;F<N;F++){let L=M[F],P=L.shadow;if(P===void 0){qe("WebGLShadowMap:",L,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let z=P.getFrameExtents();if(i.multiply(z),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,P.mapSize.y=r.y)),P.map===null||O===!0||I===!0){let V=this.type!==pi?{minFilter:tn,magFilter:tn}:{};P.map!==null&&P.map.dispose(),P.map=new _n(i.x,i.y,V),P.map.texture.name=L.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();let q=P.getViewportCount();for(let V=0;V<q;V++){let H=P.getViewport(V);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),U.viewport(a),P.updateMatrices(L,V),n=P.getFrustum(),_(w,T,P.camera,L,this.type)}P.isPointLightShadow!==!0&&this.type===pi&&y(P,T),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,v,A)};function y(M,w){let T=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new _n(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,T,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,T,d,x,null)}function b(M,w,T,E){let v=null,A=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)v=A;else if(v=T.isPointLight===!0?c:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=v.uuid,O=w.uuid,I=l[U];I===void 0&&(I={},l[U]=I);let F=I[O];F===void 0&&(F=v.clone(),I[O]=F,w.addEventListener("dispose",S)),v=F}if(v.visible=w.visible,v.wireframe=w.wireframe,E===pi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=s.properties.get(v);U.light=T}return v}function _(M,w,T,E,v){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===pi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let O=e.update(M),I=M.material;if(Array.isArray(I)){let F=O.groups;for(let N=0,L=F.length;N<L;N++){let P=F[N],z=I[P.materialIndex];if(z&&z.visible){let q=b(M,z,E,v);M.onBeforeShadow(s,M,w,T,O,q,P),s.renderBufferDirect(T,null,O,q,M,P),M.onAfterShadow(s,M,w,T,O,q,P)}}}else if(I.visible){let F=b(M,I,E,v);M.onBeforeShadow(s,M,w,T,O,F,null),s.renderBufferDirect(T,null,O,F,M,null),M.onAfterShadow(s,M,w,T,O,F,null)}}let U=M.children;for(let O=0,I=U.length;O<I;O++)_(U[O],w,T,E,v)}function S(M){M.target.removeEventListener("dispose",S);for(let T in l){let E=l[T],v=M.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var Rv={[Bc]:zc,[Hc]:Wc,[Vc]:qc,[bs]:Gc,[zc]:Bc,[Wc]:Hc,[qc]:Vc,[Gc]:bs};function Cv(s,e){function t(){let W=!1,Ce=new ht,Se=null,we=new ht(0,0,0,0);return{setMask:function(_e){Se!==_e&&!W&&(s.colorMask(_e,_e,_e,_e),Se=_e)},setLocked:function(_e){W=_e},setClear:function(_e,fe,De,Ve,ft){ft===!0&&(_e*=Ve,fe*=Ve,De*=Ve),Ce.set(_e,fe,De,Ve),we.equals(Ce)===!1&&(s.clearColor(_e,fe,De,Ve),we.copy(Ce))},reset:function(){W=!1,Se=null,we.set(-1,0,0,0)}}}function n(){let W=!1,Ce=!1,Se=null,we=null,_e=null;return{setReversed:function(fe){if(Ce!==fe){let De=e.get("EXT_clip_control");fe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Ce=fe;let Ve=_e;_e=null,this.setClear(Ve)}},getReversed:function(){return Ce},setTest:function(fe){fe?Y(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(fe){Se!==fe&&!W&&(s.depthMask(fe),Se=fe)},setFunc:function(fe){if(Ce&&(fe=Rv[fe]),we!==fe){switch(fe){case Bc:s.depthFunc(s.NEVER);break;case zc:s.depthFunc(s.ALWAYS);break;case Hc:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case Vc:s.depthFunc(s.EQUAL);break;case Gc:s.depthFunc(s.GEQUAL);break;case Wc:s.depthFunc(s.GREATER);break;case qc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=fe}},setLocked:function(fe){W=fe},setClear:function(fe){_e!==fe&&(Ce&&(fe=1-fe),s.clearDepth(fe),_e=fe)},reset:function(){W=!1,Se=null,we=null,_e=null,Ce=!1}}}function i(){let W=!1,Ce=null,Se=null,we=null,_e=null,fe=null,De=null,Ve=null,ft=null;return{setTest:function(ut){W||(ut?Y(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(ut){Ce!==ut&&!W&&(s.stencilMask(ut),Ce=ut)},setFunc:function(ut,Jt,Zt){(Se!==ut||we!==Jt||_e!==Zt)&&(s.stencilFunc(ut,Jt,Zt),Se=ut,we=Jt,_e=Zt)},setOp:function(ut,Jt,Zt){(fe!==ut||De!==Jt||Ve!==Zt)&&(s.stencilOp(ut,Jt,Zt),fe=ut,De=Jt,Ve=Zt)},setLocked:function(ut){W=ut},setClear:function(ut){ft!==ut&&(s.clearStencil(ut),ft=ut)},reset:function(){W=!1,Ce=null,Se=null,we=null,_e=null,fe=null,De=null,Ve=null,ft=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,S=null,M=null,w=new Ae(0,0,0),T=0,E=!1,v=null,A=null,U=null,O=null,I=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,L=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=L>=1):P.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=L>=2);let z=null,q={},V=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),G=new ht().fromArray(V),ee=new ht().fromArray(H);function oe(W,Ce,Se,we){let _e=new Uint8Array(4),fe=s.createTexture();s.bindTexture(W,fe),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<Se;De++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(Ce+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return fe}let K={};K[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(s.DEPTH_TEST),a.setFunc(bs),J(!1),se(nu),Y(s.CULL_FACE),X(mi);function Y(W){h[W]!==!0&&(s.enable(W),h[W]=!0)}function le(W){h[W]!==!1&&(s.disable(W),h[W]=!1)}function ie(W,Ce){return u[W]!==Ce?(s.bindFramebuffer(W,Ce),u[W]=Ce,W===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ce),W===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function ae(W,Ce){let Se=d,we=!1;if(W){Se=f.get(Ce),Se===void 0&&(Se=[],f.set(Ce,Se));let _e=W.textures;if(Se.length!==_e.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,De=_e.length;fe<De;fe++)Se[fe]=s.COLOR_ATTACHMENT0+fe;Se.length=_e.length,we=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,we=!0);we&&s.drawBuffers(Se)}function pe(W){return m!==W?(s.useProgram(W),m=W,!0):!1}let Re={[Zi]:s.FUNC_ADD,[Kd]:s.FUNC_SUBTRACT,[Yd]:s.FUNC_REVERSE_SUBTRACT};Re[Jd]=s.MIN,Re[Zd]=s.MAX;let be={[$d]:s.ZERO,[Qd]:s.ONE,[ep]:s.SRC_COLOR,[xc]:s.SRC_ALPHA,[ap]:s.SRC_ALPHA_SATURATE,[sp]:s.DST_COLOR,[np]:s.DST_ALPHA,[tp]:s.ONE_MINUS_SRC_COLOR,[bc]:s.ONE_MINUS_SRC_ALPHA,[rp]:s.ONE_MINUS_DST_COLOR,[ip]:s.ONE_MINUS_DST_ALPHA,[op]:s.CONSTANT_COLOR,[cp]:s.ONE_MINUS_CONSTANT_COLOR,[lp]:s.CONSTANT_ALPHA,[hp]:s.ONE_MINUS_CONSTANT_ALPHA};function X(W,Ce,Se,we,_e,fe,De,Ve,ft,ut){if(W===mi){x===!0&&(le(s.BLEND),x=!1);return}if(x===!1&&(Y(s.BLEND),x=!0),W!==jd){if(W!==g||ut!==E){if((p!==Zi||_!==Zi)&&(s.blendEquation(s.FUNC_ADD),p=Zi,_=Zi),ut)switch(W){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case En:s.blendFunc(s.ONE,s.ONE);break;case su:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ru:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:it("WebGLState: Invalid blending: ",W);break}else switch(W){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case En:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case su:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",W);break}y=null,b=null,S=null,M=null,w.set(0,0,0),T=0,g=W,E=ut}return}_e=_e||Ce,fe=fe||Se,De=De||we,(Ce!==p||_e!==_)&&(s.blendEquationSeparate(Re[Ce],Re[_e]),p=Ce,_=_e),(Se!==y||we!==b||fe!==S||De!==M)&&(s.blendFuncSeparate(be[Se],be[we],be[fe],be[De]),y=Se,b=we,S=fe,M=De),(Ve.equals(w)===!1||ft!==T)&&(s.blendColor(Ve.r,Ve.g,Ve.b,ft),w.copy(Ve),T=ft),g=W,E=!1}function D(W,Ce){W.side===bt?le(s.CULL_FACE):Y(s.CULL_FACE);let Se=W.side===Gt;Ce&&(Se=!Se),J(Se),W.blending===Ii&&W.transparent===!1?X(mi):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let we=W.stencilWrite;o.setTest(we),we&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),te(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Y(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(W){v!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),v=W)}function se(W){W!==Wd?(Y(s.CULL_FACE),W!==A&&(W===nu?s.cullFace(s.BACK):W===qd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),A=W}function Z(W){W!==U&&(N&&s.lineWidth(W),U=W)}function te(W,Ce,Se){W?(Y(s.POLYGON_OFFSET_FILL),(O!==Ce||I!==Se)&&(s.polygonOffset(Ce,Se),O=Ce,I=Se)):le(s.POLYGON_OFFSET_FILL)}function ye(W){W?Y(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function xe(W){W===void 0&&(W=s.TEXTURE0+F-1),z!==W&&(s.activeTexture(W),z=W)}function me(W,Ce,Se){Se===void 0&&(z===null?Se=s.TEXTURE0+F-1:Se=z);let we=q[Se];we===void 0&&(we={type:void 0,texture:void 0},q[Se]=we),(we.type!==W||we.texture!==Ce)&&(z!==Se&&(s.activeTexture(Se),z=Se),s.bindTexture(W,Ce||K[W]),we.type=W,we.texture=Ce)}function B(){let W=q[z];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(W){W("WebGLState:",W)}}function j(){try{s.compressedTexImage3D(...arguments)}catch(W){W("WebGLState:",W)}}function re(){try{s.texSubImage2D(...arguments)}catch(W){W("WebGLState:",W)}}function ue(){try{s.texSubImage3D(...arguments)}catch(W){W("WebGLState:",W)}}function ne(){try{s.compressedTexSubImage2D(...arguments)}catch(W){W("WebGLState:",W)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(W){W("WebGLState:",W)}}function Me(){try{s.texStorage2D(...arguments)}catch(W){W("WebGLState:",W)}}function ke(){try{s.texStorage3D(...arguments)}catch(W){W("WebGLState:",W)}}function Ue(){try{s.texImage2D(...arguments)}catch(W){W("WebGLState:",W)}}function ve(){try{s.texImage3D(...arguments)}catch(W){W("WebGLState:",W)}}function Te(W){G.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),G.copy(W))}function Ge(W){ee.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),ee.copy(W))}function Be(W,Ce){let Se=l.get(Ce);Se===void 0&&(Se=new WeakMap,l.set(Ce,Se));let we=Se.get(W);we===void 0&&(we=s.getUniformBlockIndex(Ce,W.name),Se.set(W,we))}function Ie(W,Ce){let we=l.get(Ce).get(W);c.get(Ce)!==we&&(s.uniformBlockBinding(Ce,we,W.__bindingPointIndex),c.set(Ce,we))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},z=null,q={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,S=null,M=null,w=new Ae(0,0,0),T=0,E=!1,v=null,A=null,U=null,O=null,I=null,G.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:le,bindFramebuffer:ie,drawBuffers:ae,useProgram:pe,setBlending:X,setMaterial:D,setFlipSided:J,setCullFace:se,setLineWidth:Z,setPolygonOffset:te,setScissorTest:ye,activeTexture:xe,bindTexture:me,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:j,texImage2D:Ue,texImage3D:ve,updateUBOMapping:Be,uniformBlockBinding:Ie,texStorage2D:Me,texStorage3D:ke,texSubImage2D:re,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ee,scissor:Te,viewport:Ge,reset:We}}function Pv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,R){return d?new OffscreenCanvas(B,R):yr("canvas")}function x(B,R,j){let re=1,ue=me(B);if((ue.width>j||ue.height>j)&&(re=j/Math.max(ue.width,ue.height)),re<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ne=Math.floor(re*ue.width),Ee=Math.floor(re*ue.height);u===void 0&&(u=m(ne,Ee));let Me=R?m(ne,Ee):u;return Me.width=ne,Me.height=Ee,Me.getContext("2d").drawImage(B,0,0,ne,Ee),qe("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+Ee+")."),Me}else return"data"in B&&qe("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){s.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(B,R,j,re,ue=!1){if(B!==null){if(s[B]!==void 0)return s[B];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ne=R;if(R===s.RED&&(j===s.FLOAT&&(ne=s.R32F),j===s.HALF_FLOAT&&(ne=s.R16F),j===s.UNSIGNED_BYTE&&(ne=s.R8)),R===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ne=s.R8UI),j===s.UNSIGNED_SHORT&&(ne=s.R16UI),j===s.UNSIGNED_INT&&(ne=s.R32UI),j===s.BYTE&&(ne=s.R8I),j===s.SHORT&&(ne=s.R16I),j===s.INT&&(ne=s.R32I)),R===s.RG&&(j===s.FLOAT&&(ne=s.RG32F),j===s.HALF_FLOAT&&(ne=s.RG16F),j===s.UNSIGNED_BYTE&&(ne=s.RG8)),R===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ne=s.RG8UI),j===s.UNSIGNED_SHORT&&(ne=s.RG16UI),j===s.UNSIGNED_INT&&(ne=s.RG32UI),j===s.BYTE&&(ne=s.RG8I),j===s.SHORT&&(ne=s.RG16I),j===s.INT&&(ne=s.RG32I)),R===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),j===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),j===s.UNSIGNED_INT&&(ne=s.RGB32UI),j===s.BYTE&&(ne=s.RGB8I),j===s.SHORT&&(ne=s.RGB16I),j===s.INT&&(ne=s.RGB32I)),R===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),j===s.UNSIGNED_INT&&(ne=s.RGBA32UI),j===s.BYTE&&(ne=s.RGBA8I),j===s.SHORT&&(ne=s.RGBA16I),j===s.INT&&(ne=s.RGBA32I)),R===s.RGB&&(j===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),R===s.RGBA){let Ee=ue?Ea:lt.getTransfer(re);j===s.FLOAT&&(ne=s.RGBA32F),j===s.HALF_FLOAT&&(ne=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ne=Ee===vt?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(B,R){let j;return B?R===null||R===ts||R===Nr?j=s.DEPTH24_STENCIL8:R===zn?j=s.DEPTH32F_STENCIL8:R===Ur&&(j=s.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ts||R===Nr?j=s.DEPTH_COMPONENT24:R===zn?j=s.DEPTH_COMPONENT32F:R===Ur&&(j=s.DEPTH_COMPONENT16),j}function S(B,R){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==tn&&B.minFilter!==Nt?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function M(B){let R=B.target;R.removeEventListener("dispose",M),T(R),R.isVideoTexture&&h.delete(R)}function w(B){let R=B.target;R.removeEventListener("dispose",w),v(R)}function T(B){let R=n.get(B);if(R.__webglInit===void 0)return;let j=B.source,re=f.get(j);if(re){let ue=re[R.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&E(B),Object.keys(re).length===0&&f.delete(j)}n.remove(B)}function E(B){let R=n.get(B);s.deleteTexture(R.__webglTexture);let j=B.source,re=f.get(j);delete re[R.__cacheKey],a.memory.textures--}function v(B){let R=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let ue=0;ue<R.__webglFramebuffer[re].length;ue++)s.deleteFramebuffer(R.__webglFramebuffer[re][ue]);else s.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)s.deleteFramebuffer(R.__webglFramebuffer[re]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=B.textures;for(let re=0,ue=j.length;re<ue;re++){let ne=n.get(j[re]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(j[re])}n.remove(B)}let A=0;function U(){A=0}function O(){let B=A;return B>=i.maxTextures&&qe("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),A+=1,B}function I(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function F(B,R){let j=n.get(B);if(B.isVideoTexture&&ye(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&j.__version!==B.version){let re=B.image;if(re===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{K(j,B,R);return}}else B.isExternalTexture&&(j.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+R)}function N(B,R){let j=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){K(j,B,R);return}else B.isExternalTexture&&(j.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+R)}function L(B,R){let j=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){K(j,B,R);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+R)}function P(B,R){let j=n.get(B);if(B.version>0&&j.__version!==B.version){Y(j,B,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+R)}let z={[Nn]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[xr]:s.MIRRORED_REPEAT},q={[tn]:s.NEAREST,[Kc]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[Fr]:s.LINEAR_MIPMAP_NEAREST,[gn]:s.LINEAR_MIPMAP_LINEAR},V={[Sp]:s.NEVER,[Pp]:s.ALWAYS,[wp]:s.LESS,[gu]:s.LEQUAL,[Tp]:s.EQUAL,[Cp]:s.GEQUAL,[Ap]:s.GREATER,[Rp]:s.NOTEQUAL};function H(B,R){if(R.type===zn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Nt||R.magFilter===Fr||R.magFilter===Ns||R.magFilter===gn||R.minFilter===Nt||R.minFilter===Fr||R.minFilter===Ns||R.minFilter===gn)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,z[R.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,z[R.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,z[R.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,q[R.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,q[R.minFilter]),R.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,V[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===tn||R.minFilter!==Ns&&R.minFilter!==gn||R.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function G(B,R){let j=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",M));let re=R.source,ue=f.get(re);ue===void 0&&(ue={},f.set(re,ue));let ne=I(R);if(ne!==B.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ue[ne].usedTimes++;let Ee=ue[B.__cacheKey];Ee!==void 0&&(ue[B.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(R)),B.__cacheKey=ne,B.__webglTexture=ue[ne].texture}return j}function ee(B,R,j){return Math.floor(Math.floor(B/j)/R)}function oe(B,R,j,re){let ne=B.updateRanges;if(ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,j,re,R.data);else{ne.sort((ve,Te)=>ve.start-Te.start);let Ee=0;for(let ve=1;ve<ne.length;ve++){let Te=ne[Ee],Ge=ne[ve],Be=Te.start+Te.count,Ie=ee(Ge.start,R.width,4),We=ee(Te.start,R.width,4);Ge.start<=Be+1&&Ie===We&&ee(Ge.start+Ge.count-1,R.width,4)===Ie?Te.count=Math.max(Te.count,Ge.start+Ge.count-Te.start):(++Ee,ne[Ee]=Ge)}ne.length=Ee+1;let Me=s.getParameter(s.UNPACK_ROW_LENGTH),ke=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let ve=0,Te=ne.length;ve<Te;ve++){let Ge=ne[ve],Be=Math.floor(Ge.start/4),Ie=Math.ceil(Ge.count/4),We=Be%R.width,W=Math.floor(Be/R.width),Ce=Ie,Se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,W),t.texSubImage2D(s.TEXTURE_2D,0,We,W,Ce,Se,j,re,R.data)}B.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function K(B,R,j){let re=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=s.TEXTURE_3D);let ue=G(B,R),ne=R.source;t.bindTexture(re,B.__webglTexture,s.TEXTURE0+j);let Ee=n.get(ne);if(ne.version!==Ee.__version||ue===!0){t.activeTexture(s.TEXTURE0+j);let Me=lt.getPrimaries(lt.workingColorSpace),ke=R.colorSpace===zi?null:lt.getPrimaries(R.colorSpace),Ue=R.colorSpace===zi||Me===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ve=x(R.image,!1,i.maxTextureSize);ve=xe(R,ve);let Te=r.convert(R.format,R.colorSpace),Ge=r.convert(R.type),Be=b(R.internalFormat,Te,Ge,R.colorSpace,R.isVideoTexture);H(re,R);let Ie,We=R.mipmaps,W=R.isVideoTexture!==!0,Ce=Ee.__version===void 0||ue===!0,Se=ne.dataReady,we=S(R,ve);if(R.isDepthTexture)Be=_(R.format===Or,R.type),Ce&&(W?t.texStorage2D(s.TEXTURE_2D,1,Be,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,Be,ve.width,ve.height,0,Te,Ge,null));else if(R.isDataTexture)if(We.length>0){W&&Ce&&t.texStorage2D(s.TEXTURE_2D,we,Be,We[0].width,We[0].height);for(let _e=0,fe=We.length;_e<fe;_e++)Ie=We[_e],W?Se&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,Ge,Ie.data):t.texImage2D(s.TEXTURE_2D,_e,Be,Ie.width,Ie.height,0,Te,Ge,Ie.data);R.generateMipmaps=!1}else W?(Ce&&t.texStorage2D(s.TEXTURE_2D,we,Be,ve.width,ve.height),Se&&oe(R,ve,Te,Ge)):t.texImage2D(s.TEXTURE_2D,0,Be,ve.width,ve.height,0,Te,Ge,ve.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){W&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,we,Be,We[0].width,We[0].height,ve.depth);for(let _e=0,fe=We.length;_e<fe;_e++)if(Ie=We[_e],R.format!==Pn)if(Te!==null)if(W){if(Se)if(R.layerUpdates.size>0){let De=Su(Ie.width,Ie.height,R.format,R.type);for(let Ve of R.layerUpdates){let ft=Ie.data.subarray(Ve*De/Ie.data.BYTES_PER_ELEMENT,(Ve+1)*De/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,Ve,Ie.width,Ie.height,1,Te,ft)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,ve.depth,Te,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Be,Ie.width,Ie.height,ve.depth,0,Ie.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,ve.depth,Te,Ge,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Be,Ie.width,Ie.height,ve.depth,0,Te,Ge,Ie.data)}else{W&&Ce&&t.texStorage2D(s.TEXTURE_2D,we,Be,We[0].width,We[0].height);for(let _e=0,fe=We.length;_e<fe;_e++)Ie=We[_e],R.format!==Pn?Te!==null?W?Se&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Be,Ie.width,Ie.height,0,Ie.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Se&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,Ge,Ie.data):t.texImage2D(s.TEXTURE_2D,_e,Be,Ie.width,Ie.height,0,Te,Ge,Ie.data)}else if(R.isDataArrayTexture)if(W){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,we,Be,ve.width,ve.height,ve.depth),Se)if(R.layerUpdates.size>0){let _e=Su(ve.width,ve.height,R.format,R.type);for(let fe of R.layerUpdates){let De=ve.data.subarray(fe*_e/ve.data.BYTES_PER_ELEMENT,(fe+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,ve.width,ve.height,1,Te,Ge,De)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Te,Ge,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Be,ve.width,ve.height,ve.depth,0,Te,Ge,ve.data);else if(R.isData3DTexture)W?(Ce&&t.texStorage3D(s.TEXTURE_3D,we,Be,ve.width,ve.height,ve.depth),Se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Te,Ge,ve.data)):t.texImage3D(s.TEXTURE_3D,0,Be,ve.width,ve.height,ve.depth,0,Te,Ge,ve.data);else if(R.isFramebufferTexture){if(Ce)if(W)t.texStorage2D(s.TEXTURE_2D,we,Be,ve.width,ve.height);else{let _e=ve.width,fe=ve.height;for(let De=0;De<we;De++)t.texImage2D(s.TEXTURE_2D,De,Be,_e,fe,0,Te,Ge,null),_e>>=1,fe>>=1}}else if(We.length>0){if(W&&Ce){let _e=me(We[0]);t.texStorage2D(s.TEXTURE_2D,we,Be,_e.width,_e.height)}for(let _e=0,fe=We.length;_e<fe;_e++)Ie=We[_e],W?Se&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Te,Ge,Ie):t.texImage2D(s.TEXTURE_2D,_e,Be,Te,Ge,Ie);R.generateMipmaps=!1}else if(W){if(Ce){let _e=me(ve);t.texStorage2D(s.TEXTURE_2D,we,Be,_e.width,_e.height)}Se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Ge,ve)}else t.texImage2D(s.TEXTURE_2D,0,Be,Te,Ge,ve);g(R)&&p(re),Ee.__version=ne.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Y(B,R,j){if(R.image.length!==6)return;let re=G(B,R),ue=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+j);let ne=n.get(ue);if(ue.version!==ne.__version||re===!0){t.activeTexture(s.TEXTURE0+j);let Ee=lt.getPrimaries(lt.workingColorSpace),Me=R.colorSpace===zi?null:lt.getPrimaries(R.colorSpace),ke=R.colorSpace===zi||Ee===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ue=R.isCompressedTexture||R.image[0].isCompressedTexture,ve=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let fe=0;fe<6;fe++)!Ue&&!ve?Te[fe]=x(R.image[fe],!0,i.maxCubemapSize):Te[fe]=ve?R.image[fe].image:R.image[fe],Te[fe]=xe(R,Te[fe]);let Ge=Te[0],Be=r.convert(R.format,R.colorSpace),Ie=r.convert(R.type),We=b(R.internalFormat,Be,Ie,R.colorSpace),W=R.isVideoTexture!==!0,Ce=ne.__version===void 0||re===!0,Se=ue.dataReady,we=S(R,Ge);H(s.TEXTURE_CUBE_MAP,R);let _e;if(Ue){W&&Ce&&t.texStorage2D(s.TEXTURE_CUBE_MAP,we,We,Ge.width,Ge.height);for(let fe=0;fe<6;fe++){_e=Te[fe].mipmaps;for(let De=0;De<_e.length;De++){let Ve=_e[De];R.format!==Pn?Be!==null?W?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,Ve.width,Ve.height,Be,Ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,We,Ve.width,Ve.height,0,Ve.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,Ve.width,Ve.height,Be,Ie,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,We,Ve.width,Ve.height,0,Be,Ie,Ve.data)}}}else{if(_e=R.mipmaps,W&&Ce){_e.length>0&&we++;let fe=me(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,we,We,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ve){W?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Te[fe].width,Te[fe].height,Be,Ie,Te[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,Te[fe].width,Te[fe].height,0,Be,Ie,Te[fe].data);for(let De=0;De<_e.length;De++){let ft=_e[De].image[fe].image;W?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,ft.width,ft.height,Be,Ie,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,We,ft.width,ft.height,0,Be,Ie,ft.data)}}else{W?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Be,Ie,Te[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,Be,Ie,Te[fe]);for(let De=0;De<_e.length;De++){let Ve=_e[De];W?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Be,Ie,Ve.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,We,Be,Ie,Ve.image[fe])}}}g(R)&&p(s.TEXTURE_CUBE_MAP),ne.__version=ue.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function le(B,R,j,re,ue,ne){let Ee=r.convert(j.format,j.colorSpace),Me=r.convert(j.type),ke=b(j.internalFormat,Ee,Me,j.colorSpace),Ue=n.get(R),ve=n.get(j);if(ve.__renderTarget=R,!Ue.__hasExternalTextures){let Te=Math.max(1,R.width>>ne),Ge=Math.max(1,R.height>>ne);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,ke,Te,Ge,R.depth,0,Ee,Me,null):t.texImage2D(ue,ne,ke,Te,Ge,0,Ee,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),te(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ue,ve.__webglTexture,0,Z(R)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ue,ve.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(B,R,j){if(s.bindRenderbuffer(s.RENDERBUFFER,B),R.depthBuffer){let re=R.depthTexture,ue=re&&re.isDepthTexture?re.type:null,ne=_(R.stencilBuffer,ue),Ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=Z(R);te(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,ne,R.width,R.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,ne,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ne,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,B)}else{let re=R.textures;for(let ue=0;ue<re.length;ue++){let ne=re[ue],Ee=r.convert(ne.format,ne.colorSpace),Me=r.convert(ne.type),ke=b(ne.internalFormat,Ee,Me,ne.colorSpace),Ue=Z(R);j&&te(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,ke,R.width,R.height):te(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,ke,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ke,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ae(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(R.depthTexture);re.__renderTarget=R,(!re.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let ue=re.__webglTexture,ne=Z(R);if(R.depthTexture.format===br)te(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0);else if(R.depthTexture.format===Or)te(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function pe(B){let R=n.get(B),j=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let re=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let ue=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",ue)};re.addEventListener("dispose",ue),R.__depthDisposeCallback=ue}R.__boundDepthTexture=re}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let re=B.texture.mipmaps;re&&re.length>0?ae(R.__webglFramebuffer[0],B):ae(R.__webglFramebuffer,B)}else if(j){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=s.createRenderbuffer(),ie(R.__webglDepthbuffer[re],B,!1);else{let ue=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,ne)}}else{let re=B.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ie(R.__webglDepthbuffer,B,!1);else{let ue=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,ne)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(B,R,j){let re=n.get(B);R!==void 0&&le(re.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&pe(B)}function be(B){let R=B.texture,j=n.get(B),re=n.get(R);B.addEventListener("dispose",w);let ue=B.textures,ne=B.isWebGLCubeRenderTarget===!0,Ee=ue.length>1;if(Ee||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=R.version,a.memory.textures++),ne){j.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[Me]=[];for(let ke=0;ke<R.mipmaps.length;ke++)j.__webglFramebuffer[Me][ke]=s.createFramebuffer()}else j.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let Me=0;Me<R.mipmaps.length;Me++)j.__webglFramebuffer[Me]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let Me=0,ke=ue.length;Me<ke;Me++){let Ue=n.get(ue[Me]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(B.samples>0&&te(B)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Me=0;Me<ue.length;Me++){let ke=ue[Me];j.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[Me]);let Ue=r.convert(ke.format,ke.colorSpace),ve=r.convert(ke.type),Te=b(ke.internalFormat,Ue,ve,ke.colorSpace,B.isXRRenderTarget===!0),Ge=Z(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Te,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,j.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(j.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),H(s.TEXTURE_CUBE_MAP,R);for(let Me=0;Me<6;Me++)if(R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)le(j.__webglFramebuffer[Me][ke],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke);else le(j.__webglFramebuffer[Me],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let Me=0,ke=ue.length;Me<ke;Me++){let Ue=ue[Me],ve=n.get(Ue),Te=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Te=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,ve.__webglTexture),H(Te,Ue),le(j.__webglFramebuffer,B,Ue,s.COLOR_ATTACHMENT0+Me,Te,0),g(Ue)&&p(Te)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Me=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,re.__webglTexture),H(Me,R),R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)le(j.__webglFramebuffer[ke],B,R,s.COLOR_ATTACHMENT0,Me,ke);else le(j.__webglFramebuffer,B,R,s.COLOR_ATTACHMENT0,Me,0);g(R)&&p(Me),t.unbindTexture()}B.depthBuffer&&pe(B)}function X(B){let R=B.textures;for(let j=0,re=R.length;j<re;j++){let ue=R[j];if(g(ue)){let ne=y(B),Ee=n.get(ue).__webglTexture;t.bindTexture(ne,Ee),p(ne),t.unbindTexture()}}}let D=[],J=[];function se(B){if(B.samples>0){if(te(B)===!1){let R=B.textures,j=B.width,re=B.height,ue=s.COLOR_BUFFER_BIT,ne=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(B),Me=R.length>1;if(Me)for(let Ue=0;Ue<R.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let ke=B.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ue=0;Ue<R.length;Ue++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ue]);let ve=n.get(R[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,j,re,0,0,j,re,ue,s.NEAREST),c===!0&&(D.length=0,J.length=0,D.push(s.COLOR_ATTACHMENT0+Ue),B.depthBuffer&&B.resolveDepthBuffer===!1&&(D.push(ne),J.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,D))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let Ue=0;Ue<R.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ue]);let ve=n.get(R[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let R=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Z(B){return Math.min(i.maxSamples,B.samples)}function te(B){let R=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ye(B){let R=a.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function xe(B,R){let j=B.colorSpace,re=B.format,ue=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||j!==nn&&j!==zi&&(lt.getTransfer(j)===vt?(re!==Pn||ue!==ti)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",j)),R}function me(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=L,this.setTextureCube=P,this.rebindTextures=Re,this.setupRenderTarget=be,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=te}function Iv(s,e){function t(n,i=zi){let r,a=lt.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===Jc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return s.BYTE;if(n===lu)return s.SHORT;if(n===Ur)return s.UNSIGNED_SHORT;if(n===Yc)return s.INT;if(n===ts)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===Os)return s.HALF_FLOAT;if(n===fu)return s.ALPHA;if(n===du)return s.RGB;if(n===Pn)return s.RGBA;if(n===br)return s.DEPTH_COMPONENT;if(n===Or)return s.DEPTH_STENCIL;if(n===$c)return s.RED;if(n===Qc)return s.RED_INTEGER;if(n===kr)return s.RG;if(n===el)return s.RG_INTEGER;if(n===tl)return s.RGBA_INTEGER;if(n===co||n===lo||n===ho||n===uo)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===bl||n===yl||n===_l||n===vl||n===Ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Sl||n===wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:Dv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Di{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Nu,p={},y=t.getContextAttributes(),b=null,_=null,S=[],M=[],w=new ge,T=null,E=new Bt;E.viewport=new ht;let v=new Bt;v.viewport=new ht;let A=[E,v],U=new kc,O=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=S[K];return Y===void 0&&(Y=new Sr,S[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=S[K];return Y===void 0&&(Y=new Sr,S[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=S[K];return Y===void 0&&(Y=new Sr,S[K]=Y),Y.getHandSpace()};function F(K){let Y=M.indexOf(K.inputSource);if(Y===-1)return;let le=S[Y];le!==void 0&&(le.update(K.inputSource,K.frame,l||a),le.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",L);for(let K=0;K<S.length;K++){let Y=M[K];Y!==null&&(M[K]=null,S[K].disconnect(Y))}O=null,I=null,g.reset();for(let K in p)delete p[K];e.setRenderTarget(b),d=null,f=null,u=null,i=null,_=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",N),i.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ie=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?Or:br,ie=y.stencil?Nr:ts);let pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new _n(f.textureWidth,f.textureHeight,{format:Pn,type:ti,depthTexture:new Oa(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new _n(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(K){for(let Y=0;Y<K.removed.length;Y++){let le=K.removed[Y],ie=M.indexOf(le);ie>=0&&(M[ie]=null,S[ie].disconnect(le))}for(let Y=0;Y<K.added.length;Y++){let le=K.added[Y],ie=M.indexOf(le);if(ie===-1){for(let pe=0;pe<S.length;pe++)if(pe>=M.length){M.push(le),ie=pe;break}else if(M[pe]===null){M[pe]=le,ie=pe;break}if(ie===-1)break}let ae=S[ie];ae&&ae.connect(le)}}let P=new C,z=new C;function q(K,Y,le){P.setFromMatrixPosition(Y.matrixWorld),z.setFromMatrixPosition(le.matrixWorld);let ie=P.distanceTo(z),ae=Y.projectionMatrix.elements,pe=le.projectionMatrix.elements,Re=ae[14]/(ae[10]-1),be=ae[14]/(ae[10]+1),X=(ae[9]+1)/ae[5],D=(ae[9]-1)/ae[5],J=(ae[8]-1)/ae[0],se=(pe[8]+1)/pe[0],Z=Re*J,te=Re*se,ye=ie/(-J+se),xe=ye*-J;if(Y.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(xe),K.translateZ(ye),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ae[10]===-1)K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let me=Re+ye,B=be+ye,R=Z-xe,j=te+(ie-xe),re=X*be/B*me,ue=D*be/B*me;K.projectionMatrix.makePerspective(R,j,re,ue,me,B),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function V(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Y=K.near,le=K.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(le=g.depthFar)),U.near=v.near=E.near=Y,U.far=v.far=E.far=le,(O!==U.near||I!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,I=U.far),U.layers.mask=K.layers.mask|6,E.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let ie=K.parent,ae=U.cameras;V(U,ie);for(let pe=0;pe<ae.length;pe++)V(ae[pe],ie);ae.length===2?q(U,E,v):U.projectionMatrix.copy(E.projectionMatrix),H(K,U,ie)};function H(K,Y,le){le===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(le.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(K){return p[K]};let G=null;function ee(K,Y){if(h=Y.getViewerPose(l||a),m=Y,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ie=!1;le.length!==U.cameras.length&&(U.cameras.length=0,ie=!0);for(let be=0;be<le.length;be++){let X=le[be],D=null;if(d!==null)D=d.getViewport(X);else{let se=u.getViewSubImage(f,X);D=se.viewport,be===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let J=A[be];J===void 0&&(J=new Bt,J.layers.enable(be),J.viewport=new ht,A[be]=J),J.matrix.fromArray(X.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(X.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(D.x,D.y,D.width,D.height),be===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ie===!0&&U.cameras.push(J)}let ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let be=u.getDepthInformation(le[0]);be&&be.isValid&&be.texture&&g.init(be,i.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let be=0;be<le.length;be++){let X=le[be].camera;if(X){let D=p[X];D||(D=new ka,p[X]=D);let J=u.getCameraImage(X);D.sourceTexture=J}}}}for(let le=0;le<S.length;le++){let ie=M[le],ae=S[le];ie!==null&&ae!==void 0&&ae.update(ie,Y,l||a)}G&&G(K,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let oe=new hm;oe.setAnimationLoop(ee),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}},zs=new dn,Fv=new Xe;function Uv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_u(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,zs.copy(_),zs.x*=-1,zs.y*=-1,zs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(zs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nv(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let _=b.program;n.uniformBlockBinding(y,_)}function l(y,b){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let b=u();y.__bindingPointIndex=b;let _=s.createBuffer(),S=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=i[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,w=_.length;M<w;M++){let T=Array.isArray(_[M])?_[M]:[_[M]];for(let E=0,v=T.length;E<v;E++){let A=T[E];if(d(A,M,E,S)===!0){let U=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],I=0;for(let F=0;F<O.length;F++){let N=O[F],L=x(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,U+I,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,I),I+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,b,_,S){let M=y.value,w=b+"_"+_;if(S[w]===void 0)return typeof M=="number"||typeof M=="boolean"?S[w]=M:S[w]=M.clone(),!0;{let T=S[w];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return S[w]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function m(y){let b=y.uniforms,_=0,S=16;for(let w=0,T=b.length;w<T;w++){let E=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,A=E.length;v<A;v++){let U=E[v],O=Array.isArray(U.value)?U.value:[U.value];for(let I=0,F=O.length;I<F;I++){let N=O[I],L=x(N),P=_%S,z=P%L.boundary,q=P+z;_+=z,q!==0&&S-q<L.storage&&(_+=S-q),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=L.storage}}}let M=_%S;return M>0&&(_+=S-M),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qe("WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ov=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Hi=null;function kv(){return Hi===null&&(Hi=new kn(Ov,32,32,kr,Os),Hi.minFilter=Nt,Hi.magFilter=Nt,Hi.wrapS=Fn,Hi.wrapT=Fn,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Vr=class{constructor(e={}){let{canvas:t=Ip(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([tl,el,Qc]),x=new Set([ti,ts,Ur,Nr,Jc,Zc]),g=new Uint32Array(4),p=new Int32Array(4),y=null,b=null,_=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=Vt;let T=0,E=0,v=null,A=-1,U=null,O=new ht,I=new ht,F=null,N=new Ae(0),L=0,P=t.width,z=t.height,q=1,V=null,H=null,G=new ht(0,0,P,z),ee=new ht(0,0,P,z),oe=!1,K=new es,Y=!1,le=!1,ie=new Xe,ae=new C,pe=new ht,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function X(){return v===null?q:1}let D=n;function J(k,$){return t.getContext(k,$)}try{let k={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",De,!1),D===null){let $="webgl2";if(D=J($,k),D===null)throw J($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw k("WebGLRenderer: "+k.message),k}let se,Z,te,ye,xe,me,B,R,j,re,ue,ne,Ee,Me,ke,Ue,ve,Te,Ge,Be,Ie,We,W,Ce;function Se(){se=new e_(D),se.init(),We=new Iv(D,se),Z=new qy(D,se,e,We),te=new Cv(D,se),Z.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),ye=new i_(D),xe=new gv,me=new Pv(D,se,te,xe,Z,We,ye),B=new jy(M),R=new Qy(M),j=new ob(D),W=new Gy(D,j),re=new t_(D,j,ye,W),ue=new r_(D,re,j,ye),Ge=new s_(D,Z,me),Ue=new Xy(xe),ne=new mv(M,B,R,se,Z,W,Ue),Ee=new Uv(M,xe),Me=new bv,ke=new Sv(se),Te=new Vy(M,B,R,te,ue,d,c),ve=new Av(M,ue,Z),Ce=new Nv(D,ye,Z,te),Be=new Wy(D,se,ye),Ie=new n_(D,se,ye),ye.programs=ne.programs,M.capabilities=Z,M.extensions=se,M.properties=xe,M.renderLists=Me,M.shadowMap=ve,M.state=te,M.info=ye}Se();let we=new Ou(M,D);this.xr=we,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let k=se.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=se.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(k){k!==void 0&&(q=k,this.setSize(P,z,!1))},this.getSize=function(k){return k.set(P,z)},this.setSize=function(k,$,ce=!0){if(we.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}P=k,z=$,t.width=Math.floor(k*q),t.height=Math.floor($*q),ce===!0&&(t.style.width=k+"px",t.style.height=$+"px"),this.setViewport(0,0,k,$)},this.getDrawingBufferSize=function(k){return k.set(P*q,z*q).floor()},this.setDrawingBufferSize=function(k,$,ce){P=k,z=$,q=ce,t.width=Math.floor(k*ce),t.height=Math.floor($*ce),this.setViewport(0,0,k,$)},this.getCurrentViewport=function(k){return k.copy(O)},this.getViewport=function(k){return k.copy(G)},this.setViewport=function(k,$,ce,he){k.isVector4?G.set(k.x,k.y,k.z,k.w):G.set(k,$,ce,he),te.viewport(O.copy(G).multiplyScalar(q).round())},this.getScissor=function(k){return k.copy(ee)},this.setScissor=function(k,$,ce,he){k.isVector4?ee.set(k.x,k.y,k.z,k.w):ee.set(k,$,ce,he),te.scissor(I.copy(ee).multiplyScalar(q).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(k){te.setScissorTest(oe=k)},this.setOpaqueSort=function(k){V=k},this.setTransparentSort=function(k){H=k},this.getClearColor=function(k){return k.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(k=!0,$=!0,ce=!0){let he=0;if(k){let Q=!1;if(v!==null){let Pe=v.texture.format;Q=m.has(Pe)}if(Q){let Pe=v.texture.type,Ne=x.has(Pe),He=Te.getClearColor(),ze=Te.getClearAlpha(),$e=He.r,Qe=He.g,Ke=He.b;Ne?(g[0]=$e,g[1]=Qe,g[2]=Ke,g[3]=ze,D.clearBufferuiv(D.COLOR,0,g)):(p[0]=$e,p[1]=Qe,p[2]=Ke,p[3]=ze,D.clearBufferiv(D.COLOR,0,p))}else he|=D.COLOR_BUFFER_BIT}$&&(he|=D.DEPTH_BUFFER_BIT),ce&&(he|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Te.dispose(),Me.dispose(),ke.dispose(),xe.dispose(),B.dispose(),R.dispose(),ue.dispose(),W.dispose(),Ce.dispose(),ne.dispose(),we.dispose(),we.removeEventListener("sessionstart",It),we.removeEventListener("sessionend",Dt),jn.stop()};function _e(k){k.preventDefault(),wa("WebGLRenderer: Context Lost."),w=!0}function fe(){wa("WebGLRenderer: Context Restored."),w=!1;let k=ye.autoReset,$=ve.enabled,ce=ve.autoUpdate,he=ve.needsUpdate,Q=ve.type;Se(),ye.autoReset=k,ve.enabled=$,ve.autoUpdate=ce,ve.needsUpdate=he,ve.type=Q}function De(k){it("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Ve(k){let $=k.target;$.removeEventListener("dispose",Ve),ft($)}function ft(k){ut(k),xe.remove(k)}function ut(k){let $=xe.get(k).programs;$!==void 0&&($.forEach(function(ce){ne.releaseProgram(ce)}),k.isShaderMaterial&&ne.releaseShaderCache(k))}this.renderBufferDirect=function(k,$,ce,he,Q,Pe){$===null&&($=Re);let Ne=Q.isMesh&&Q.matrixWorld.determinant()<0,He=Cg(k,$,ce,he,Q);te.setMaterial(he,Ne);let ze=ce.index,$e=1;if(he.wireframe===!0){if(ze=re.getWireframeAttribute(ce),ze===void 0)return;$e=2}let Qe=ce.drawRange,Ke=ce.attributes.position,ct=Qe.start*$e,Mt=(Qe.start+Qe.count)*$e;Pe!==null&&(ct=Math.max(ct,Pe.start*$e),Mt=Math.min(Mt,(Pe.start+Pe.count)*$e)),ze!==null?(ct=Math.max(ct,0),Mt=Math.min(Mt,ze.count)):Ke!=null&&(ct=Math.max(ct,0),Mt=Math.min(Mt,Ke.count));let Ot=Mt-ct;if(Ot<0||Ot===1/0)return;W.setup(Q,he,He,ce,ze);let kt,St=Be;if(ze!==null&&(kt=j.get(ze),St=Ie,St.setIndex(kt)),Q.isMesh)he.wireframe===!0?(te.setLineWidth(he.wireframeLinewidth*X()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(Q.isLine){let Je=he.linewidth;Je===void 0&&(Je=1),te.setLineWidth(Je*X()),Q.isLineSegments?St.setMode(D.LINES):Q.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else Q.isPoints?St.setMode(D.POINTS):Q.isSprite&&St.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)vr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))St.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Je=Q._multiDrawStarts,Lt=Q._multiDrawCounts,pt=Q._multiDrawCount,wn=ze?j.get(ze).bytesPerElement:1,Zs=xe.get(he).currentProgram.getUniforms();for(let Tn=0;Tn<pt;Tn++)Zs.setValue(D,"_gl_DrawID",Tn),St.render(Je[Tn]/wn,Lt[Tn])}else if(Q.isInstancedMesh)St.renderInstances(ct,Ot,Q.count);else if(ce.isInstancedBufferGeometry){let Je=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Lt=Math.min(ce.instanceCount,Je);St.renderInstances(ct,Ot,Lt)}else St.render(ct,Ot)};function Jt(k,$,ce){k.transparent===!0&&k.side===bt&&k.forceSinglePass===!1?(k.side=Gt,k.needsUpdate=!0,Bo(k,$,ce),k.side=Qn,k.needsUpdate=!0,Bo(k,$,ce),k.side=bt):Bo(k,$,ce)}this.compile=function(k,$,ce=null){ce===null&&(ce=k),b=ke.get(ce),b.init($),S.push(b),ce.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),k!==ce&&k.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights();let he=new Set;return k.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let Ne=0;Ne<Pe.length;Ne++){let He=Pe[Ne];Jt(He,ce,Q),he.add(He)}else Jt(Pe,ce,Q),he.add(Pe)}),b=S.pop(),he},this.compileAsync=function(k,$,ce=null){let he=this.compile(k,$,ce);return new Promise(Q=>{function Pe(){if(he.forEach(function(Ne){xe.get(Ne).currentProgram.isReady()&&he.delete(Ne)}),he.size===0){Q(k);return}setTimeout(Pe,10)}se.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Zt=null;function dt(k){Zt&&Zt(k)}function It(){jn.stop()}function Dt(){jn.start()}let jn=new hm;jn.setAnimationLoop(dt),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(k){Zt=k,we.setAnimationLoop(k),k===null?jn.stop():jn.start()},we.addEventListener("sessionstart",It),we.addEventListener("sessionend",Dt),this.render=function(k,$){if($!==void 0&&$.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera($),$=we.getCamera()),k.isScene===!0&&k.onBeforeRender(M,k,$,v),b=ke.get(k,S.length),b.init($),S.push(b),ie.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(ie,$n,$.reversedDepth),le=this.localClippingEnabled,Y=Ue.init(this.clippingPlanes,le),y=Me.get(k,_.length),y.init(),_.push(y),we.enabled===!0&&we.isPresenting===!0){let Pe=M.xr.getDepthSensingMesh();Pe!==null&&ra(Pe,$,-1/0,M.sortObjects)}ra(k,$,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(V,H),be=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,be&&Te.addToRenderList(y,k),this.info.render.frame++,Y===!0&&Ue.beginShadows();let ce=b.state.shadowsArray;ve.render(ce,k,$),Y===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=y.opaque,Q=y.transmissive;if(b.setupLights(),$.isArrayCamera){let Pe=$.cameras;if(Q.length>0)for(let Ne=0,He=Pe.length;Ne<He;Ne++){let ze=Pe[Ne];Yf(he,Q,k,ze)}be&&Te.render(k);for(let Ne=0,He=Pe.length;Ne<He;Ne++){let ze=Pe[Ne];Kf(y,k,ze,ze.viewport)}}else Q.length>0&&Yf(he,Q,k,$),be&&Te.render(k),Kf(y,k,$);v!==null&&E===0&&(me.updateMultisampleRenderTarget(v),me.updateRenderTargetMipmap(v)),k.isScene===!0&&k.onAfterRender(M,k,$),W.resetDefaultState(),A=-1,U=null,S.pop(),S.length>0?(b=S[S.length-1],Y===!0&&Ue.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?y=_[_.length-1]:y=null};function ra(k,$,ce,he){if(k.visible===!1)return;if(k.layers.test($.layers)){if(k.isGroup)ce=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update($);else if(k.isLight)b.pushLight(k),k.castShadow&&b.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||K.intersectsSprite(k)){he&&pe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ie);let Ne=ue.update(k),He=k.material;He.visible&&y.push(k,Ne,He,ce,pe.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||K.intersectsObject(k))){let Ne=ue.update(k),He=k.material;if(he&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),pe.copy(k.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),pe.copy(Ne.boundingSphere.center)),pe.applyMatrix4(k.matrixWorld).applyMatrix4(ie)),Array.isArray(He)){let ze=Ne.groups;for(let $e=0,Qe=ze.length;$e<Qe;$e++){let Ke=ze[$e],ct=He[Ke.materialIndex];ct&&ct.visible&&y.push(k,Ne,ct,ce,pe.z,Ke)}}else He.visible&&y.push(k,Ne,He,ce,pe.z,null)}}let Pe=k.children;for(let Ne=0,He=Pe.length;Ne<He;Ne++)ra(Pe[Ne],$,ce,he)}function Kf(k,$,ce,he){let{opaque:Q,transmissive:Pe,transparent:Ne}=k;b.setupLightsView(ce),Y===!0&&Ue.setGlobalState(M.clippingPlanes,ce),he&&te.viewport(O.copy(he)),Q.length>0&&ko(Q,$,ce),Pe.length>0&&ko(Pe,$,ce),Ne.length>0&&ko(Ne,$,ce),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Yf(k,$,ce,he){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[he.id]===void 0&&(b.state.transmissionRenderTarget[he.id]=new _n(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Os:ti,minFilter:gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Pe=b.state.transmissionRenderTarget[he.id],Ne=he.viewport||O;Pe.setSize(Ne.z*M.transmissionResolutionScale,Ne.w*M.transmissionResolutionScale);let He=M.getRenderTarget(),ze=M.getActiveCubeFace(),$e=M.getActiveMipmapLevel();M.setRenderTarget(Pe),M.getClearColor(N),L=M.getClearAlpha(),L<1&&M.setClearColor(16777215,.5),M.clear(),be&&Te.render(ce);let Qe=M.toneMapping;M.toneMapping=Bi;let Ke=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),b.setupLightsView(he),Y===!0&&Ue.setGlobalState(M.clippingPlanes,he),ko(k,ce,he),me.updateMultisampleRenderTarget(Pe),me.updateRenderTargetMipmap(Pe),se.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Mt=0,Ot=$.length;Mt<Ot;Mt++){let kt=$[Mt],{object:St,geometry:Je,material:Lt,group:pt}=kt;if(Lt.side===bt&&St.layers.test(he.layers)){let wn=Lt.side;Lt.side=Gt,Lt.needsUpdate=!0,Jf(St,ce,he,Je,Lt,pt),Lt.side=wn,Lt.needsUpdate=!0,ct=!0}}ct===!0&&(me.updateMultisampleRenderTarget(Pe),me.updateRenderTargetMipmap(Pe))}M.setRenderTarget(He,ze,$e),M.setClearColor(N,L),Ke!==void 0&&(he.viewport=Ke),M.toneMapping=Qe}function ko(k,$,ce){let he=$.isScene===!0?$.overrideMaterial:null;for(let Q=0,Pe=k.length;Q<Pe;Q++){let Ne=k[Q],{object:He,geometry:ze,group:$e}=Ne,Qe=Ne.material;Qe.allowOverride===!0&&he!==null&&(Qe=he),He.layers.test(ce.layers)&&Jf(He,$,ce,ze,Qe,$e)}}function Jf(k,$,ce,he,Q,Pe){k.onBeforeRender(M,$,ce,he,Q,Pe),k.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Q.onBeforeRender(M,$,ce,he,k,Pe),Q.transparent===!0&&Q.side===bt&&Q.forceSinglePass===!1?(Q.side=Gt,Q.needsUpdate=!0,M.renderBufferDirect(ce,$,he,Q,k,Pe),Q.side=Qn,Q.needsUpdate=!0,M.renderBufferDirect(ce,$,he,Q,k,Pe),Q.side=bt):M.renderBufferDirect(ce,$,he,Q,k,Pe),k.onAfterRender(M,$,ce,he,Q,Pe)}function Bo(k,$,ce){$.isScene!==!0&&($=Re);let he=xe.get(k),Q=b.state.lights,Pe=b.state.shadowsArray,Ne=Q.state.version,He=ne.getParameters(k,Q.state,Pe,$,ce),ze=ne.getProgramCacheKey(He),$e=he.programs;he.environment=k.isMeshStandardMaterial?$.environment:null,he.fog=$.fog,he.envMap=(k.isMeshStandardMaterial?R:B).get(k.envMap||he.environment),he.envMapRotation=he.environment!==null&&k.envMap===null?$.environmentRotation:k.envMapRotation,$e===void 0&&(k.addEventListener("dispose",Ve),$e=new Map,he.programs=$e);let Qe=$e.get(ze);if(Qe!==void 0){if(he.currentProgram===Qe&&he.lightsStateVersion===Ne)return $f(k,He),Qe}else He.uniforms=ne.getUniforms(k),k.onBeforeCompile(He,M),Qe=ne.acquireProgram(He,ze),$e.set(ze,Qe),he.uniforms=He.uniforms;let Ke=he.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ke.clippingPlanes=Ue.uniform),$f(k,He),he.needsLights=Ig(k),he.lightsStateVersion=Ne,he.needsLights&&(Ke.ambientLightColor.value=Q.state.ambient,Ke.lightProbe.value=Q.state.probe,Ke.directionalLights.value=Q.state.directional,Ke.directionalLightShadows.value=Q.state.directionalShadow,Ke.spotLights.value=Q.state.spot,Ke.spotLightShadows.value=Q.state.spotShadow,Ke.rectAreaLights.value=Q.state.rectArea,Ke.ltc_1.value=Q.state.rectAreaLTC1,Ke.ltc_2.value=Q.state.rectAreaLTC2,Ke.pointLights.value=Q.state.point,Ke.pointLightShadows.value=Q.state.pointShadow,Ke.hemisphereLights.value=Q.state.hemi,Ke.directionalShadowMap.value=Q.state.directionalShadowMap,Ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ke.spotShadowMap.value=Q.state.spotShadowMap,Ke.spotLightMatrix.value=Q.state.spotLightMatrix,Ke.spotLightMap.value=Q.state.spotLightMap,Ke.pointShadowMap.value=Q.state.pointShadowMap,Ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),he.currentProgram=Qe,he.uniformsList=null,Qe}function Zf(k){if(k.uniformsList===null){let $=k.currentProgram.getUniforms();k.uniformsList=Hr.seqWithValue($.seq,k.uniforms)}return k.uniformsList}function $f(k,$){let ce=xe.get(k);ce.outputColorSpace=$.outputColorSpace,ce.batching=$.batching,ce.batchingColor=$.batchingColor,ce.instancing=$.instancing,ce.instancingColor=$.instancingColor,ce.instancingMorph=$.instancingMorph,ce.skinning=$.skinning,ce.morphTargets=$.morphTargets,ce.morphNormals=$.morphNormals,ce.morphColors=$.morphColors,ce.morphTargetsCount=$.morphTargetsCount,ce.numClippingPlanes=$.numClippingPlanes,ce.numIntersection=$.numClipIntersection,ce.vertexAlphas=$.vertexAlphas,ce.vertexTangents=$.vertexTangents,ce.toneMapping=$.toneMapping}function Cg(k,$,ce,he,Q){$.isScene!==!0&&($=Re),me.resetTextureUnits();let Pe=$.fog,Ne=he.isMeshStandardMaterial?$.environment:null,He=v===null?M.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:nn,ze=(he.isMeshStandardMaterial?R:B).get(he.envMap||Ne),$e=he.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Qe=!!ce.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ke=!!ce.morphAttributes.position,ct=!!ce.morphAttributes.normal,Mt=!!ce.morphAttributes.color,Ot=Bi;he.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Ot=M.toneMapping);let kt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,St=kt!==void 0?kt.length:0,Je=xe.get(he),Lt=b.state.lights;if(Y===!0&&(le===!0||k!==U)){let un=k===U&&he.id===A;Ue.setState(he,k,un)}let pt=!1;he.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Lt.state.version||Je.outputColorSpace!==He||Q.isBatchedMesh&&Je.batching===!1||!Q.isBatchedMesh&&Je.batching===!0||Q.isBatchedMesh&&Je.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Je.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Je.instancing===!1||!Q.isInstancedMesh&&Je.instancing===!0||Q.isSkinnedMesh&&Je.skinning===!1||!Q.isSkinnedMesh&&Je.skinning===!0||Q.isInstancedMesh&&Je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Je.instancingMorph===!1&&Q.morphTexture!==null||Je.envMap!==ze||he.fog===!0&&Je.fog!==Pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ue.numPlanes||Je.numIntersection!==Ue.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==Qe||Je.morphTargets!==Ke||Je.morphNormals!==ct||Je.morphColors!==Mt||Je.toneMapping!==Ot||Je.morphTargetsCount!==St)&&(pt=!0):(pt=!0,Je.__version=he.version);let wn=Je.currentProgram;pt===!0&&(wn=Bo(he,$,Q));let Zs=!1,Tn=!1,aa=!1,Ft=wn.getUniforms(),bn=Je.uniforms;if(te.useProgram(wn.program)&&(Zs=!0,Tn=!0,aa=!0),he.id!==A&&(A=he.id,Tn=!0),Zs||U!==k){te.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ft.setValue(D,"projectionMatrix",k.projectionMatrix),Ft.setValue(D,"viewMatrix",k.matrixWorldInverse);let yn=Ft.map.cameraPosition;yn!==void 0&&yn.setValue(D,ae.setFromMatrixPosition(k.matrixWorld)),Z.logarithmicDepthBuffer&&Ft.setValue(D,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Ft.setValue(D,"isOrthographic",k.isOrthographicCamera===!0),U!==k&&(U=k,Tn=!0,aa=!0)}if(Q.isSkinnedMesh){Ft.setOptional(D,Q,"bindMatrix"),Ft.setOptional(D,Q,"bindMatrixInverse");let un=Q.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ft.setValue(D,"boneTexture",un.boneTexture,me))}Q.isBatchedMesh&&(Ft.setOptional(D,Q,"batchingTexture"),Ft.setValue(D,"batchingTexture",Q._matricesTexture,me),Ft.setOptional(D,Q,"batchingIdTexture"),Ft.setValue(D,"batchingIdTexture",Q._indirectTexture,me),Ft.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ft.setValue(D,"batchingColorTexture",Q._colorsTexture,me));let Dn=ce.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Ge.update(Q,ce,wn),(Tn||Je.receiveShadow!==Q.receiveShadow)&&(Je.receiveShadow=Q.receiveShadow,Ft.setValue(D,"receiveShadow",Q.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(bn.envMap.value=ze,bn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&$.environment!==null&&(bn.envMapIntensity.value=$.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=kv()),Tn&&(Ft.setValue(D,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&Pg(bn,aa),Pe&&he.fog===!0&&Ee.refreshFogUniforms(bn,Pe),Ee.refreshMaterialUniforms(bn,he,q,z,b.state.transmissionRenderTarget[k.id]),Hr.upload(D,Zf(Je),bn,me)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Hr.upload(D,Zf(Je),bn,me),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Ft.setValue(D,"center",Q.center),Ft.setValue(D,"modelViewMatrix",Q.modelViewMatrix),Ft.setValue(D,"normalMatrix",Q.normalMatrix),Ft.setValue(D,"modelMatrix",Q.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let un=he.uniformsGroups;for(let yn=0,lh=un.length;yn<lh;yn++){let us=un[yn];Ce.update(us,wn),Ce.bind(us,wn)}}return wn}function Pg(k,$){k.ambientLightColor.needsUpdate=$,k.lightProbe.needsUpdate=$,k.directionalLights.needsUpdate=$,k.directionalLightShadows.needsUpdate=$,k.pointLights.needsUpdate=$,k.pointLightShadows.needsUpdate=$,k.spotLights.needsUpdate=$,k.spotLightShadows.needsUpdate=$,k.rectAreaLights.needsUpdate=$,k.hemisphereLights.needsUpdate=$}function Ig(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(k,$,ce){let he=xe.get(k);he.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),xe.get(k.texture).__webglTexture=$,xe.get(k.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:ce,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,$){let ce=xe.get(k);ce.__webglFramebuffer=$,ce.__useDefaultFramebuffer=$===void 0};let Dg=D.createFramebuffer();this.setRenderTarget=function(k,$=0,ce=0){v=k,T=$,E=ce;let he=!0,Q=null,Pe=!1,Ne=!1;if(k){let ze=xe.get(k);if(ze.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(D.FRAMEBUFFER,null),he=!1;else if(ze.__webglFramebuffer===void 0)me.setupRenderTarget(k);else if(ze.__hasExternalTextures)me.rebindTextures(k,xe.get(k.texture).__webglTexture,xe.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ke=k.depthTexture;if(ze.__boundDepthTexture!==Ke){if(Ke!==null&&xe.has(Ke)&&(k.width!==Ke.image.width||k.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(k)}}let $e=k.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ne=!0);let Qe=xe.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?Q=Qe[$][ce]:Q=Qe[$],Pe=!0):k.samples>0&&me.useMultisampledRTT(k)===!1?Q=xe.get(k).__webglMultisampledFramebuffer:Array.isArray(Qe)?Q=Qe[ce]:Q=Qe,O.copy(k.viewport),I.copy(k.scissor),F=k.scissorTest}else O.copy(G).multiplyScalar(q).floor(),I.copy(ee).multiplyScalar(q).floor(),F=oe;if(ce!==0&&(Q=Dg),te.bindFramebuffer(D.FRAMEBUFFER,Q)&&he&&te.drawBuffers(k,Q),te.viewport(O),te.scissor(I),te.setScissorTest(F),Pe){let ze=xe.get(k.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,ce)}else if(Ne){let ze=$;for(let $e=0;$e<k.textures.length;$e++){let Qe=xe.get(k.textures[$e]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+$e,Qe.__webglTexture,ce,ze)}}else if(k!==null&&ce!==0){let ze=xe.get(k.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ze.__webglTexture,ce)}A=-1},this.readRenderTargetPixels=function(k,$,ce,he,Q,Pe,Ne,He=0){if(!(k&&k.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=xe.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze){te.bindFramebuffer(D.FRAMEBUFFER,ze);try{let $e=k.textures[He],Qe=$e.format,Ke=$e.type;if(!Z.textureFormatReadable(Qe)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Ke)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=k.width-he&&ce>=0&&ce<=k.height-Q&&(k.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels($,ce,he,Q,We.convert(Qe),We.convert(Ke),Pe))}finally{let $e=v!==null?xe.get(v).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(k,$,ce,he,Q,Pe,Ne,He=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=xe.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze)if($>=0&&$<=k.width-he&&ce>=0&&ce<=k.height-Q){te.bindFramebuffer(D.FRAMEBUFFER,ze);let $e=k.textures[He],Qe=$e.format,Ke=$e.type;if(!Z.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.bufferData(D.PIXEL_PACK_BUFFER,Pe.byteLength,D.STREAM_READ),k.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels($,ce,he,Q,We.convert(Qe),We.convert(Ke),0);let Mt=v!==null?xe.get(v).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,Mt);let Ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dp(D,Ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pe),D.deleteBuffer(ct),D.deleteSync(Ot),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,$=null,ce=0){let he=Math.pow(2,-ce),Q=Math.floor(k.image.width*he),Pe=Math.floor(k.image.height*he),Ne=$!==null?$.x:0,He=$!==null?$.y:0;me.setTexture2D(k,0),D.copyTexSubImage2D(D.TEXTURE_2D,ce,0,0,Ne,He,Q,Pe),te.unbindTexture()};let Lg=D.createFramebuffer(),Fg=D.createFramebuffer();this.copyTextureToTexture=function(k,$,ce=null,he=null,Q=0,Pe=null){Pe===null&&(Q!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=Q,Q=0):Pe=0);let Ne,He,ze,$e,Qe,Ke,ct,Mt,Ot,kt=k.isCompressedTexture?k.mipmaps[Pe]:k.image;if(ce!==null)Ne=ce.max.x-ce.min.x,He=ce.max.y-ce.min.y,ze=ce.isBox3?ce.max.z-ce.min.z:1,$e=ce.min.x,Qe=ce.min.y,Ke=ce.isBox3?ce.min.z:0;else{let Dn=Math.pow(2,-Q);Ne=Math.floor(kt.width*Dn),He=Math.floor(kt.height*Dn),k.isDataArrayTexture?ze=kt.depth:k.isData3DTexture?ze=Math.floor(kt.depth*Dn):ze=1,$e=0,Qe=0,Ke=0}he!==null?(ct=he.x,Mt=he.y,Ot=he.z):(ct=0,Mt=0,Ot=0);let St=We.convert($.format),Je=We.convert($.type),Lt;$.isData3DTexture?(me.setTexture3D($,0),Lt=D.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(me.setTexture2DArray($,0),Lt=D.TEXTURE_2D_ARRAY):(me.setTexture2D($,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,$.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,$.unpackAlignment);let pt=D.getParameter(D.UNPACK_ROW_LENGTH),wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zs=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),aa=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,kt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ke);let Ft=k.isDataArrayTexture||k.isData3DTexture,bn=$.isDataArrayTexture||$.isData3DTexture;if(k.isDepthTexture){let Dn=xe.get(k),un=xe.get($),yn=xe.get(Dn.__renderTarget),lh=xe.get(un.__renderTarget);te.bindFramebuffer(D.READ_FRAMEBUFFER,yn.__webglFramebuffer),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,lh.__webglFramebuffer);for(let us=0;us<ze;us++)Ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(k).__webglTexture,Q,Ke+us),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get($).__webglTexture,Pe,Ot+us)),D.blitFramebuffer($e,Qe,Ne,He,ct,Mt,Ne,He,D.DEPTH_BUFFER_BIT,D.NEAREST);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Q!==0||k.isRenderTargetTexture||xe.has(k)){let Dn=xe.get(k),un=xe.get($);te.bindFramebuffer(D.READ_FRAMEBUFFER,Lg),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fg);for(let yn=0;yn<ze;yn++)Ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dn.__webglTexture,Q,Ke+yn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dn.__webglTexture,Q),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,Pe,Ot+yn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,Pe),Q!==0?D.blitFramebuffer($e,Qe,Ne,He,ct,Mt,Ne,He,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(Lt,Pe,ct,Mt,Ot+yn,$e,Qe,Ne,He):D.copyTexSubImage2D(Lt,Pe,ct,Mt,$e,Qe,Ne,He);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?k.isDataTexture||k.isData3DTexture?D.texSubImage3D(Lt,Pe,ct,Mt,Ot,Ne,He,ze,St,Je,kt.data):$.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,Pe,ct,Mt,Ot,Ne,He,ze,St,kt.data):D.texSubImage3D(Lt,Pe,ct,Mt,Ot,Ne,He,ze,St,Je,kt):k.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pe,ct,Mt,Ne,He,St,Je,kt.data):k.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pe,ct,Mt,kt.width,kt.height,St,kt.data):D.texSubImage2D(D.TEXTURE_2D,Pe,ct,Mt,Ne,He,St,Je,kt);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,aa),Pe===0&&$.generateMipmaps&&D.generateMipmap(Lt),te.unbindTexture()},this.initRenderTarget=function(k){xe.get(k).__webglFramebuffer===void 0&&me.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?me.setTextureCube(k,0):k.isData3DTexture?me.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?me.setTexture2DArray(k,0):me.setTexture2D(k,0),te.unbindTexture()},this.resetState=function(){T=0,E=0,v=null,te.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function ku(s,e){if(e===pu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Br||e===fo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Br)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Gs=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ki.extractUrlBase(e);a=ki.resolveURL(l,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Dr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ym){try{a[ot.KHR_BINARY_GLTF]=new of(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new pf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:a[u]=new Gu;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[u]=new cf(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[u]=new lf;break;case ot.KHR_MESH_QUANTIZATION:a[u]=new hf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Bv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vu=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Oi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Is(h),l.distance=u;break;case"spot":l=new so(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Gu=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(i)}},Wu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},qu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(o,o)}return Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Vt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Vt)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ef=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},tf=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},nf=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},sf=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},rf=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},af=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Xe,g=new C,p=new Tt,y=new C(1,1,1),b=new at(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,x.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];b.instanceColor=new ei(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Ze.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ym="glTF",go=12,mm={JSON:1313821514,BIN:5130562},of=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,go),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-go,r=new DataView(e,go),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===mm.JSON){let l=new Uint8Array(e,go+a,o);this.content=n.decode(l)}else if(c===mm.BIN){let l=go+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=ff[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ff[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Wr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},o,l,nn,f)})})}},lf=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},hf=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Fl=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,b=p-f+u;for(let _=0;_!==o;_++){let S=a[x+_+o],M=a[x+_+c]*h,w=a[m+_+o],T=a[m+_]*h;r[_]=y*S+b*M+g*w+p*T}return r}},zv=new Tt,uf=class extends Fl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return zv.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gm={9728:tn,9729:Nt,9984:Kc,9985:Fr,9986:Ns,9987:gn},xm={33071:Fn,33648:xr,10497:Nn},Bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ff={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hv={CUBICSPLINE:void 0,LINEAR:_s,STEP:ys},zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),s.DefaultMaterial}function Vs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Wv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qv(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hu(t.attributes):e=s.indices+":"+Hu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Hu(s.targets[n]);return e}function Hu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function df(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jv=new Xe,pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new no(this.options.manager):this.textureLoader=new ro(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Vs(r,o,i),xi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ki.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Bu[i.type],o=Wr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new At(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Bu[i.type],l=Wr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(y);b||(x=new l(o,p*d,i.count*d/h),b=new Ms(x,d/h),t.cache.add(y,b)),g=new Qi(b,c,f%d/h,m)}else o===null?x=new l(i.count*c):x=new l(o,f,i.count*c),g=new At(x,c,m);if(i.sparse!==void 0){let p=Bu.SCALAR,y=Wr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new y(a[1],b,i.sparse.count*p),M=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,T=S.length;w<T;w++){let E=S[w];if(g.setX(E,M[w*c]),c>=2&&g.setY(E,M[w*c+1]),c>=3&&g.setZ(E,M[w*c+2]),c>=4&&g.setW(E,M[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=gm[f.magFilter]||Nt,h.minFilter=gm[f.minFilter]||gn,h.wrapS=xm[f.wrapS]||Nn,h.wrapT=xm[f.wrapT]||Nn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==Nt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Qt(x);g.needsUpdate=!0,f(g)}),t.load(ki.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),xi(u,a),u.userData.mimeType=a.mimeType||Xv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Rr,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ar,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let u=i[ot.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],nn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bt);let h=r.alphaMode||zu.OPAQUE;if(h===zu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==je&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==je&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==je){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&a!==je&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Vs(i,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return bm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=qv(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=bm(new mt,l,t),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Vv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=a[d],p,y=l[d];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new La(x,y):new Oe(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Hn.TRIANGLE_STRIP?p.geometry=ku(p.geometry,fo):g.mode===Hn.TRIANGLE_FAN&&(p.geometry=ku(p.geometry,Br));else if(g.mode===Hn.LINES)p=new Ua(x,y);else if(g.mode===Hn.LINE_STRIP)p=new Es(x,y);else if(g.mode===Hn.LINE_LOOP)p=new Na(x,y);else if(g.mode===Hn.POINTS)p=new Ss(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Wv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),xi(p,r),g.extensions&&Vs(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Vs(i,u[0],r),u[0];let f=new Le;r.extensions&&Vs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(de.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Fa(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,_=f.length;b<_;b++){let S=f[b],M=d[b],w=m[b],T=x[b],E=g[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let v=n._createAnimationTracks(S,M,w,T,E);if(v)for(let A=0;A<v.length;A++)p.push(v[A])}let y=new to(r,void 0,p);return xi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jv)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Tr:l.length>1?h=new Le:l.length===1?h=l[0]:h=new Ze,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),xi(h,r),r.extensions&&Vs(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Le;n.name&&(r.name=i.createUniqueName(n.name)),xi(r,n),n.extensions&&Vs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof pn||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];ss[r.path]===ss.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(ss[r.path]){case ss.weights:l=hi;break;case ss.rotation:l=ui;break;case ss.translation:case ss.scale:l=fi;break;default:switch(n.itemSize){case 1:l=hi;break;case 2:case 3:default:l=fi;break}break}let h=i.interpolation!==void 0?Hv[i.interpolation]:_s,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ss[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=df(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ui?uf:Fl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Kv(s,e,t){let n=e.attributes,i=new rt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let h=df(Wr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=df(Wr[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Xt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function bm(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=ff[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return lt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),xi(s,e),Kv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Gv(s,e.targets,t):s})}var xo=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;BZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq;Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk;Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83ibawaDp5baxpEd:T:j83ibaocwfamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83ibaoarp5baxpEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgxpklbaiaxpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83iKaiaDp5baxpEd:T:j83izaiamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83iwaiarp5baxpEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),b=0;b<p.length;++b){var _=p.charCodeAt(b);y[b]=_>96?_-97:_>64?_-39:_+4}for(var S=0,b=0;b<p.length;++b)y[S++]=y[b]<60?n[y[b]]:(y[b]-60)*64+y[++b];return y.buffer.slice(0,S)}function c(p,y,b,_,S,M,w){var T=p.exports.sbrk,E=_+3&-4,v=T(E*S),A=T(M.length),U=new Uint8Array(p.exports.memory.buffer);U.set(M,A);var O=y(v,_,S,A,M.length);if(O==0&&w&&w(v,E,S),b.set(U.subarray(v,v+_*S)),T(v-T(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(b){var _=b.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function m(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(b),S=u.length;S<p;++S)u[S]=d(_);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function x(p,y,b,_,S){for(var M=u[0],w=1;w<u.length;++w)u[w].pending<M.pending&&(M=u[w]);return new Promise(function(T,E){var v=new Uint8Array(b),A=++f;M.pending+=p,M.requests[A]={resolve:T,reject:E},M.object.postMessage({id:A,count:p,size:y,source:v,mode:_,filter:S},[v.buffer])})}function g(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(b){try{var _=new Uint8Array(y.count*y.size);c(b,b.exports[y.mode],_,y.count,y.size,y.source,b.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,b,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,b,_,r.exports[l[S]])},decodeIndexBuffer:function(p,y,b,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,b,_)},decodeIndexSequence:function(p,y,b,_){c(r,r.exports.meshopt_decodeIndexSequence,p,y,b,_)},decodeGltfBuffer:function(p,y,b,_,S,M){c(r,r.exports[h[S]],p,y,b,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,y,b,_,S){return u.length>0?x(p,y,b,h[_],l[S]):a.then(function(){var M=new Uint8Array(p*y);return c(r,r.exports[h[_]],M,p,y,b,r.exports[l[S]]),M})}}})();function Yv(s){let e=new On;e.background=new Ae(.24,.23,.21);let t=new Ct;function n(r,a,o,c,l,h){let u=new je({color:new Ae(h,h*.98,h*.96)}),f=new Oe(t,u);f.position.set(r,a,o),f.scale.set(c,l,1),f.lookAt(0,a,0),e.add(f)}n(-2,-.25,1.1,1.55,6,3.1),n(.7,0,2.1,.5,5,.075),n(1.6,0,.9,.58,5,2.3),n(1.5,.1,-1.9,2.2,5,1.3),n(-1.9,0,-1.4,.55,4,2.7);let i=new is(s);try{return i.fromScene(e,.05,.1,20,{size:64})}finally{i.dispose(),t.dispose();for(let r of e.children)r.material.dispose()}}function _m(s){let e;return{apply(t){let n=t.userData.village_coffee_shelf_reflection;typeof n=="number"&&(e??=Yv(s),t.envMap=e.texture,t.envMapIntensity=n)},dispose(){e?.dispose(),e=null}}}var vm=nt.transmission_pars_fragment,Mm=/vec4 getTransmissionSample\( const in vec2 fragCoord, const in float roughness, const in float ior \) \{[\s\S]*?\n\t\}/;if(!Mm.test(vm))throw new Error("Three.js clear-glass transmission shader changed; review the sampling override.");var Jv=vm.replace(Mm,`vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
    return textureLod( transmissionSamplerMap, fragCoord, 0.0 );
  }`);function Ul(s){if(s.userData.village_clear_glass||s.name.startsWith("Village clear cottage glazing")){if(!s.isMeshPhysicalMaterial||s.transmission!==1||s.roughness!==0)throw new Error(`Invalid clear-glass material: ${s.name}`);s.fog=!1,s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <transmission_pars_fragment>",Jv)},s.customProgramCacheKey=()=>"noms-clear-transmission-level-zero-v2",s.userData.clearTransmissionSampling="level-zero",s.needsUpdate=!0}}function Em(s,e){let t=s.ready,n=0;return{supported:s.supported,decodeGltfBufferAsync(...i){let r=t.then(async()=>(e.throwIfAborted(),performance.now()>=n&&(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(a=>setTimeout(a,0)),e.throwIfAborted(),n=performance.now()+4),s.decodeGltfBufferAsync(...i)));return t=r.catch(()=>{}),r}}}function Sm(s){let e=s.getContext(),t=new _n(1,1),n=[],i=new Map,r=null,a=null,o=!1,c=!1,l=!1,h=0,u=!1,f=!1,d=0;function m(){!c&&!o&&n.length&&r===null&&(r=requestAnimationFrame(x))}function x(){r=null;let p=performance.now(),y=!u&&p<h;if(y&&(!f||p<d)){m();return}if(a){if(e.clientWaitSync(a,0,0)===e.TIMEOUT_EXPIRED){m();return}e.deleteSync(a),a=null}let b=n.findIndex(_=>!_.program||_.program.isReady());if(b!==-1){let[_]=n.splice(b,1);try{_.work&&(_.work(),a=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),y&&(d=performance.now()+180)),_.resolve()}catch(S){_.reject(S)}}m()}function g(p,y){return new Promise((b,_)=>{if(c)throw new DOMException("Tour closed","AbortError");n.push({work:p,program:y,resolve:b,reject:_}),m()})}return{async prepare(p,y,b,_,S){S&&await g(S);let M=new Set,w=[],T=!1;for(let A of _){for(let U of Object.values(A))U?.isTexture&&!U.isRenderTargetTexture&&M.add(U);A.transmission>0&&(T=!0,A.side===bt&&w.push(A))}let E;await g(()=>{let A=new Set(s.info.programs),U=s.getRenderTarget();try{if(s.setRenderTarget(t),T&&!l&&(s.compile(b,y),l=!0),s.compile(p,y,b),w.length&&!s.extensions.has("WEBGL_multisampled_render_to_texture")){for(let O of w)O.side=Gt;s.compile(p,y,b)}}finally{for(let O of w)O.side=bt;s.setRenderTarget(U)}s.compile(p,y,b);for(let O of s.info.programs){if(A.has(O))continue;let I=g(()=>O.getUniforms(),O).finally(()=>i.delete(O));i.set(O,I)}E=[...i.values()]});async function v(){for(let A of M)await g(()=>s.initTexture(A))}await Promise.all([...E,v()]),await g()},pause(){o=!0,r!==null&&cancelAnimationFrame(r),r=null},update(p,y,b=!1){p&&(h=performance.now()+150),u=y,f=b,o=!1,m()},dispose(){c=!0,r!==null&&cancelAnimationFrame(r),a&&e.deleteSync(a),t.dispose();for(let p of n.splice(0))p.reject(new DOMException("Tour closed","AbortError"))}}}function wm(s,e,t,n,{detailedRooms:i=new Set([e]),previews:r=new Set}={}){let a=s.map((m,x)=>({state:i.has(x)?"ready":r.has(x)?"preview":"waiting",attempts:0})),o=s.map((m,x)=>x),c=e,l=!1,h=0,u=i.size;function f(m){let x=a[m];x.state="loading",x.attempts++,h++,t(m).then(()=>{x.state="ready",u++},()=>{x.state="failed"}).finally(()=>{h--,n(),d()})}function d(){if(!l)return;let m=a[c];if(h<2&&(m.state==="waiting"||m.state==="preview"||m.state==="failed"&&m.attempts<2)&&f(c),h===0){let x=o.find(g=>a[g].state==="waiting");x!==void 0&&f(x)}}return{update(m,x,g){if(l=!0,u===a.length)return null;if(g){let p=({box:{min:y,max:b}})=>Math.max(y[0]-g.x,0,g.x-b[0])**2+Math.max(y[2]-g.z,0,g.z-b[2])**2;o.sort((y,b)=>p(s[y])-p(s[b]))}else o.sort((p,y)=>Math.abs(p-m)-Math.abs(y-m)||(x?p-y:y-p));return c!==o[0]&&(c=o[0],a[c].state==="failed"&&(a[c].attempts=1)),d(),a[c].state==="ready"?null:{index:c,state:a[c].state}},pause(){l=!1}}}function mf(s,e){let t=de.clamp(e,0,s.stops.length-1),n=Math.floor(t);if(n===s.stops.length-1)return s.stops[n].pose;let i=s.routes[n],r=(t-n)*(i.length-1),a=i[Math.floor(r)],o=i[Math.min(i.length-1,Math.floor(r)+1)],c=r%1;return{eye:a.eye.map((l,h)=>de.lerp(l,o.eye[h],c)),target:a.target.map((l,h)=>de.lerp(l,o.target[h],c))}}function Tm(s,e,t,n){let{min:i,max:r}=s.framing,a=Math.min(n[2]*.9/(r[0]-i[0]),n[3]*.9/(r[1]-i[1]));return{focal:a,x:n[0]+n[2]/2-a*(i[0]+r[0])/2,y:n[1]+n[3]/2+a*(i[1]+r[1])/2}}function Zv(s,e,t){let n=mf(s,e+Math.max(0,t-.07)).eye,i=mf(s,e+Math.min(1,t+.07)).eye;return Math.atan2(i[0]-n[0],i[2]-n[2])}var Nl=.36,Am=s=>Math.atan2(Math.sin(s),Math.cos(s));function gf(s,e,t,n){let i=t<.5?0:1,r=s.stops[e+i].pose,[a,o,c]=r.target.map((f,d)=>f-r.eye[d]),l=de.smootherstep(Math.min(t,1-t),0,Nl),h=de.clamp(t,Nl,1-Nl),u=Zv(s,e,h)+(n?Math.PI:0);return{yaw:u+(1-l)*Am(Math.atan2(a,c)-u),pitch:(1-l)*Math.atan2(o,Math.hypot(a,c)),travel:l}}function Rm(){let s=null,e=!1,t=0,n=0,i=0,r=0;return(a,o)=>{if(s!==null&&o!==s){let c=o<s;if(c!==e&&!Number.isInteger(s)){let l=Math.floor(s),h=s-l,u=gf(a,l,h,e).yaw+t,f=gf(a,l,h,c).yaw;r=Am(u-f),n=s,i=Math.min(Nl,c?h:1-h)}else Number.isInteger(s)&&(i=0);e=c,t=i>0?r*(1-de.smootherstep(Math.abs(o-n),0,i)):0}return s=o,{backwards:e,offset:t}}}function Ol(s,e,t,n,i,r,a=!1,o=0,c=[0,0,0],l=0){let h=de.clamp(t,0,e.stops.length-1),u=Math.floor(h),f=Math.min(u+1,e.stops.length-1),d=h-u,m=Tm(e.stops[u],n,i,r),x=Tm(e.stops[f],n,i,r),g=de.lerp(m.focal,x.focal,d),p=de.lerp(m.x,x.x,d),y=de.lerp(m.y,x.y,d),b=mf(e,h);s.position.fromArray(b.eye);let _=0;if(d===0){let E=new C(...b.target);h===0&&o>0&&s.position.sub(E).multiplyScalar(1+1.6*o).add(E),s.lookAt(E)}else{let E=gf(e,u,d,a);_=E.travel;let v=E.yaw+l,A=E.pitch;s.lookAt(s.position.clone().add(new C(Math.sin(v)*Math.cos(A),Math.sin(A),Math.cos(v)*Math.cos(A))))}s.aspect=n/i,s.fov=de.radToDeg(2*Math.atan(i/(2*g)));let[S,M,w]=c;if(w>0){s.rotation.reorder("YXZ"),s.rotation.y+=S;let E=de.degToRad(80);s.rotation.x=de.lerp(s.rotation.x,Math.sign(M)*E,Math.abs(M))}let T=_+(1-_)*w;return s.setViewOffset(n,i,(n/2-p)*(1-T),(i/2-y)*(1-T),n,i),s.updateMatrixWorld(!0),{pose:b,focal:g,principal:[de.lerp(p,n/2,T),de.lerp(y,i/2,T)]}}function bo(s,e,t){let i=.18-t*.014+Math.sin(e*.045)*Math.cos(t*.035)*.3;for(let r of s.stops){let a=Math.hypot(e-r.position[0],t-r.position[2]),o=r.width*.76,c=1-de.smoothstep(a,o,o+7);i=de.lerp(i,r.position[1]-.15,c)}return i}var $v=.2;function kl(s){let e=new ao().setFromPoints(s.map(([r,a])=>new ge(r,a))),{min:t,max:n}=e;return{corners:[[t.x,t.y],[n.x,t.y],[n.x,n.y],[t.x,n.y]],constrain(r,a,o){let c=$v/2+o;return[de.clamp(r,t.x+c,n.x-c),de.clamp(a,t.y+c,n.y-c)]}}}function Im(s){let e=Cm(s);if(!s.details?.length)return e;let t=s.details.map(n=>({minX:n.minX,minZ:n.minZ,maxX:n.minX+n.width*n.cell,maxZ:n.minZ+n.depth*n.cell,map:Cm(n)}));return{gap(n,i,r,a,o){return(t.find(l=>n-o>=l.minX&&i-o>=l.minZ&&n+o<=l.maxX&&i+o<=l.maxZ)?.map??e).gap(n,i,r,a,o)}}}function Cm({minX:s,minZ:e,cell:t,unit:n,width:i,depth:r,rows:a,profiles:o}){let c=o.length<=65536?Uint16Array:Uint32Array,l=new c(i*r);for(let[u,f]of a.entries())for(let d=0;d<f.length;d+=2)l.fill(f[d+1],u*i+f[d],u*i+(f[d+2]??i));function h(u,f,d,m,x){let g=1/0,p=(u-s)/t,y=(f-e)/t,b=x/t;for(let _=Math.max(0,Math.floor(y-b));_<=Math.min(r-1,Math.floor(y+b));_++){let S=Math.max(_-y,0,y-_-1);for(let M=Math.max(0,Math.floor(p-b));M<=Math.min(i-1,Math.floor(p+b));M++){let w=Math.max(M-p,0,p-M-1);if(w*w+S*S>=b*b)continue;let T=o[l[_*i+M]];for(let E=0;E<T.length;E+=2){let v=T[E]*n,A=T[E+1]*n;if(v>m){g=Math.min(g,v);break}if(A>m)return null;d=Math.max(d,A)}}}return{bottom:d,top:g}}return{gap:h}}var rs=.3,yo=.14,Pm=.32;function Dm(s,e,t=[]){let n=0,i=0;function r(o,c){function l(u,f){let[d,m]=s.constrain(u,f),{floor:x,eyeHeight:g}=s.sample(d,m),p=g+yo,y=e.gap(d,m,x,x+p/2,rs);return!y||y.bottom>x+Pm||y.top-y.bottom<p?null:{x:d,z:m,feet:y.bottom,height:p}}i=0;let h=l(o,c);for(let u=1;!h&&u<=32;u++)for(let f=-u;f<=u&&!h;f++){let d=u*rs,m=f*rs;h=l(o+m,c-d)||l(o+m,c+d)||l(o-d,c+m)||l(o+d,c+m)}for(let[u,,f]of t){if(h)break;h=l(u,f)}return h}function a(o,c,l,h,u){let f=s.sample(o.x,o.z),d=f.eyeHeight+yo-u,m=e.gap(o.x,o.z,f.floor,o.feet+o.height/2,rs);i===0&&(n=m.bottom-f.floor),i=h,o.height=Math.min(d,m.top-m.bottom),o.feet=h>0?Math.max(m.bottom,Math.min(f.floor+n+h,m.top-o.height)):m.bottom;let x=f.floor;function g(M,w){let{floor:T,eyeHeight:E}=s.sample(M,w),v=E+yo-u,A=e.gap(M,w,T,o.feet+o.height/2,rs);if(!A||A.bottom>o.feet+(h>0?0:Pm))return!1;let U=h>0?Math.max(A.bottom,o.feet+T-x):A.bottom;return U+Math.min(v,o.height)>A.top?!1:(o.x=M,o.z=w,o.feet=U,o.height=Math.min(v,A.top-U),x=T,!0)}let[p,y]=s.constrain(c,l),b=p-o.x,_=y-o.z,S=Math.ceil(Math.hypot(b,_)/(rs/2));for(let M=0;M<S;M++){let w=o.x+b/S,T=o.z+_/S;g(w,T)||(g(w,o.z),g(o.x,T))}return o}return{spawn:r,move:a}}function Lm(s,e,t){let n=s.closest("#about-tour"),i=n.querySelector("#village-look-surface"),r=n.querySelector("#explore-prompt"),a=r?.querySelector(".explore-action"),o=new Set,c=new Ls,l=new ge,h=new ge,u={signal:e,capture:!0},f,d,m,x=!1,g=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,p=()=>document.pointerLockElement===i;function y(v){let A=s.getBoundingClientRect();return h.set(2*(v.clientX-A.left)/A.width-1,1-2*(v.clientY-A.top)/A.height)}function b(v){if(!(e.aborted||document.hidden||n.dataset.walking===void 0))for(let A of o){c.far=1/0;let U=A.hitTest(c,v);if(U)return{source:A,target:U}}}function _(v,A){let U=f?.target!==v?.target;f=v,r&&U&&(r.hidden=!v,v&&(a.textContent=v.target.action)),U&&A&&!e.aborted&&t()}function S(v=!0){e.aborted||((!x||p())&&l.set(0,0),i.toggleAttribute?.("data-centered",!x||p()),r?.toggleAttribute("data-touch",g),_(b(l),v))}function M(v){v&&(v.source.play(v.target),S())}function w(){let v=b(l);v&&v.target===f?.target?M(v):S()}function T(){x=!1,S()}function E(){d=null}return i.addEventListener("pointerdown",v=>{if(!v.isPrimary||v.button!==0)return;g=v.pointerType==="touch";let A=p();x=!g&&!A;let U=b(A?h.set(0,0):y(v));x&&l.copy(h),d=U?{id:v.pointerId,x:v.clientX,y:v.clientY,captured:A,hit:U}:null,d&&!A&&v.pointerType==="mouse"&&v.stopImmediatePropagation(),g&&S()},u),i.addEventListener("pointermove",v=>{d?.id===v.pointerId&&!d.captured&&Math.hypot(v.clientX-d.x,v.clientY-d.y)>8&&E(),!(v.pointerType!=="mouse"||p()||v.buttons)&&(g=!1,x=!0,l.copy(y(v)),m||(m=requestAnimationFrame(()=>{m=null,S()})))},u),i.addEventListener("pointerup",v=>{if(d?.id!==v.pointerId)return;let{captured:A,hit:U}=d;E(),b(A?h.set(0,0):y(v))?.target===U.target&&M(U)},u),i.addEventListener("pointercancel",E,u),i.addEventListener("pointerleave",v=>{!p()&&v.pointerType==="mouse"&&v.relatedTarget!==r&&T()},u),document.addEventListener("pointerlockchange",T,{signal:e}),document.addEventListener("visibilitychange",()=>{E(),T()},{signal:e}),document.addEventListener("keydown",v=>{n.dataset.walking===void 0||v.defaultPrevented||v.isComposing||v.altKey||v.ctrlKey||v.metaKey||v.target?.closest?.('input, textarea, select, [contenteditable], [role="dialog"], nav, noms-tour-soundtrack')||(x&&v.key.startsWith("Arrow")&&T(),!(v.repeat||v.key.toLowerCase()!=="f"||!f)&&(v.preventDefault(),w()))},{signal:e}),r?.addEventListener("click",w,{signal:e}),e.addEventListener("abort",()=>{m&&cancelAnimationFrame(m),E(),_(void 0,!1),o.clear()},{once:!0}),{tour:n,surface:i,refresh:S,cancel:E,get focus(){return f?.target},register(v,A){o.add({hitTest:v,play:A})}}}function Fm(s,e,t){let n=new On;n.background=new Ae(0);let i=new ge,r=new _n(1,1),a=new ge,o=[],c=[],l=new gt({side:bt,uniforms:{lower:{value:o},upper:{value:c},count:{value:0}},vertexShader:`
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
      }`}),h=new gt({side:bt,vertexShader:l.vertexShader,fragmentShader:"void main() { gl_FragColor = vec4(0., 0., 0., 1.); }"});function u(){for(let x of n.children)x.isInstancedMesh&&x.dispose();n.clear()}let f=new Oe(new Ct(2,2),new gt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{mask:{value:r.texture},pixel:{value:a}},vertexShader:`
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
      }`}));f.frustumCulled=!1,t.addEventListener("abort",()=>{u(),h.dispose(),r.dispose(),l.dispose(),f.material.dispose(),f.geometry.dispose()},{once:!0});let d,m;return x=>{if(x!==d){u(),m=x.meshes.concat(x.occluders??[]);for(let[y,b]of m.entries()){let _=b.clone(!1);_.material=y<x.meshes.length?l:h,_.matrixAutoUpdate=!1,n.add(_)}let p=x.regions??[];l.uniforms.count.value=p.length;for(let y=0;y<3;y++)o[y]=p[y]?.min??new C,c[y]=p[y]?.max??new C;d=x}for(let p=0;p<m.length;p++){let y=m[p],b=n.children[p];b.matrix.copy(y.matrixWorld),b.visible=!0;for(let _=y;_;_=_.parent)if(!_.visible){b.visible=!1;break}}s.getSize(i);let g=Math.min(1,1440/Math.max(i.x,i.y));r.setSize(Math.round(i.x*g),Math.round(i.y*g)),a.set(1/i.x,1/i.y),s.setRenderTarget(r),s.render(n,e),s.setRenderTarget(null),s.autoClear=!1,s.render(f,e),s.autoClear=!0}}function Vn(s,e,t,n,i,r){let a=Math.cos(t),o=Math.sin(t);return{gap(c,l,h,u,f){let d=c-e.x,m=l-e.z,x=d*a-m*o,g=d*o+m*a;return Math.abs(x)<n+f&&g>i-f&&g<r+f?null:s.gap(c,l,h,u,f)}}}function bi(s,e=Math.random){let t=Object.keys(s).filter(l=>l!=="wave"),n=[],i,r,a=0,o,c=!1;return{tap(){r!=="wave"&&(c=!0)},sample(l){if(r&&l-a>=s[r]&&(r=void 0,o=void 0),!r){if(c)r="wave",c=!1;else{if(o??=l+3+3*e(),l<o)return{action:void 0,elapsed:0};n.length||(n=[...t]);let h=n.filter(u=>u!==i);r=h[Math.floor(e()*h.length)],n.splice(n.indexOf(r),1),i=r}a=l}return{action:r,elapsed:l-a}},reset(){n=[],i=r=o=void 0,c=!1}}}function Um(s){let e=new Set,t=null;function n(i){if(t=null,!document.hidden){let r=!1;for(let a of e)a(i)&&(r=!0);r&&s()}e.size&&(t=requestAnimationFrame(n))}return{ambientPaused:!1,start(i){e.add(i),t===null&&(t=requestAnimationFrame(n))},stop(i){e.delete(i),!e.size&&t!==null&&(cancelAnimationFrame(t),t=null)}}}function yi({name:s,group:e,model:t,pose:n,reactions:i,height:r,water:a=-1/0},o,c,l,h,u){let f={action:"wave to "+s,meshes:[],occluders:[]};for(let v of e.children)v.traverse(A=>{A.isMesh&&(v===t?f.meshes.push(A):A.material.transparent||f.occluders.push(A))});let d=new Xt(new C,.69),m=new es,x=new Xe,g=new Xt(e.position.clone(),3.5),p=new C,y=0,b=0,_=0;e.visible=!1;let S=new C;function M(v,A){let U=v.intersectSphere(A,S).distanceTo(v.origin);for(let O=.1;O<U;O+=.12)if(v.at(O,S),!u.gap(S.x,S.z,-1/0,S.y,.025))return!1;return!0}c.register((v,A)=>!e.visible||(d.center.copy(t.position),d.center.y+=r,e.localToWorld(d.center),d.center.y<e.position.y+a||o.position.distanceTo(d.center)>7)?!1:(v.setFromCamera(A,o),v.ray.intersectsSphere(d)&&M(v.ray,d)&&f),()=>i.tap());function w(v){let A=Math.min(.1,(v-y)/1e3);if(y=v,h.ambientPaused)return;b+=A;let{action:U,elapsed:O}=i.sample(b);U==="wave"&&O===0&&(c.tour.dispatchEvent?.(new CustomEvent("noms:discovery",{bubbles:!0,detail:"village.wave."+s.toLowerCase()})),e.worldToLocal(p.copy(o.position)),_=Math.atan2(p.x,p.z)),n(b,U,O,_)}function T(v){return v-y<30?!1:(w(v),!0)}function E(){h.stop(T),e.visible=!1}return l.addEventListener("abort",E,{once:!0}),{group:e,update(v){let A=v?.[0]>=.999&&o.position.distanceTo(e.position)<26;if(A||i.reset(),!A||!m.setFromProjectionMatrix(x.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)).intersectsSphere(g)){e.visible&&E();return}e.visible=!0,w(performance.now()),h.start(T)}}}function _i(s,e){let t=s.getObjectByName("Station");if(!t)throw new Error("Missing Station root in mascot GLB");return e.add(t),t.traverse(n=>{n.isMesh?n.material.toneMapped=!1:n.userData.name&&(n.name=n.userData.name)}),n=>{let i=t.getObjectByName(n);if(!i)throw new Error("Missing station pivot: "+n);return i}}var Nm=.626,Qv=.369,Bl=new C(-39,.199,8.34),Bm=-.34,eM=Object.freeze({wave:3.55,page:3.65,notes:4.45,tea:4.65,doze:5.2,gust:3.75,idea:3.85,butterfly:5.6,glasses:3.4,flutter:3.65}),{smoothstep:_o,clamp:yf}=de,{PI:Om,sin:zt,cos:xf}=Math,bf=(s,e,t,n,i)=>_o(s,e,t)-_o(s,n,i),Ws=s=>4*s*(1-s);function zm(s){return Vn(s,Bl,Bm,1.03,-.51,1.18)}function tM(s){let e=new Le,t=s.getObjectByName("Winking_eye");s.add(e),e.position.copy(s.getObjectByName("Open_eye").position),e.attach(s.getObjectByName("Open_eye")),e.attach(s.getObjectByName("Open_eye_\u2022_glint"));let n=e.clone(),i=t.clone();for(let r of[n,i])r.position.x*=-1,r.scale.x*=-1,s.add(r);return(r,a,o,c,l)=>{e.visible=!a,n.visible=!a&&!o,i.visible=a,t.visible=!n.visible,e.scale.y=n.scale.y=1-.96*r+.23*l,e.position.x=-.389+.143*c,n.position.x=-e.position.x,e.position.y=n.position.y=.182-.085*c,e.position.z=n.position.z=.69+.038*c}}function km(s,e,t){let n=e.position.clone(),i=new C,r=t.length();return t.normalize(),a=>{s.localToWorld(i.copy(a)),e.parent.worldToLocal(i).sub(n);let o=i.length(),c=yf(o/r,.92,1.13);i.normalize(),e.position.copy(n).addScaledVector(i,yf(o-r*c,0,.164)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,i)}}function nM(s){let e=new Le,t=_i(s,e);e.name="Owlfredo at the village library",e.position.copy(Bl),e.rotation.y=Bm;let n=I=>s.getObjectByName(I),i=n("Owlfredo"),r=n("Head_\u2022_rotate_here"),a=n("Chef_hat_\u2022_tilt"),o=a.rotation.z,c=tM(r),l=km(e,n("Wing_\u2022_waving_shoulder"),new C(-.82,.273,.104)),h=km(e,n("Wing_\u2022_far_shoulder"),new C(.683,-.138,.12)),u=[-1,1].map(I=>n("Soft_forked_talons_"+I));for(let I of u)s.attach(I);let f=u[0].position.clone();n("Whisk_\u2022_held_in_wing").visible=!1,s.traverse(I=>{I.isMesh&&(I.material.toneMapped=!1)}),s.scale.setScalar(.612),e.add(s);let d=t("Turning page"),m=t("Page edge"),x=t("Tea cup"),g=t("Recipe pencil"),p=t("Pencil marks"),y=t("Round spectacles"),b=t("Bright idea"),_=t("Blue butterfly"),S=[t("Wing 0"),t("Wing 1")];r.add(y);let M=new Oe(new sn(1,32),new je({color:3286301,transparent:!0,opacity:.3,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.scale.set(1.18,.91,1),M.position.set(0,.006,.458),e.add(M);let w=new C,T=new C,E=new C,v=new C,A=new C;function U(I,F,N,L,P){return e.worldToLocal(I.localToWorld(F.set(N,L,P)))}function O(I,F,N=0,L=0){let P=(Ee,...Me)=>F===Ee?bf(N,...Me):0,z=zt(I*2.78),q=P("wave",.11,.92,2.56,3.48),V=P("wave",.72,1.1,2.35,2.77),H=Ws(q),G=P("page",0,.72,2.75,3.57),ee=F==="page"?_o(N,.8,2.21):0,oe=P("gust",.12,.94,2.39,3.64),K=F==="gust"?5*_o(N,.41,2.83)%1:0,Y=P("notes",.57,1.38,3.43,4.04),le=P("notes",1.36,1.52,3.16,3.42),ie=_o(N,1.49,3.22),ae=P("tea",.62,1.63,3.1,4.07),pe=P("tea",1.68,2.2,2.73,3.12),Re=P("doze",0,2.3,3.26,3.59),be=Re*(.68+.32*zt(5*N)),X=P("doze",3.26,3.57,3.81,4.43),D=P("glasses",.05,.79,1.36,1.98),J=P("glasses",1.12,1.69,1.88,2.57),se=P("idea",0,.73,1.3,1.78),Z=P("idea",1.34,1.85,2.75,3.78),te=P("butterfly",.12,.53,4.9,5.46),ye=P("butterfly",1.28,2.34,3.53,4.16),xe=te*(1-ye),me=P("flutter",.26,.74,2.63,3.42),B=(Ee,Me,ke)=>F===Ee?Ws(yf((N-Me)/ke,0,1)):0,R=B("flutter",.52,.75)+B("flutter",1.42,1.13)+B("idea",1.53,.56)+B("doze",3.35,.45),j=Math.max(me,Z,P("tea",2.11,2.43,2.95,3.38),P("butterfly",3.62,3.84,4.12,4.42),P("notes",3.76,4.04,4.14,4.45));s.position.set(.06*Y-.069*ae,.003+.203*R+.044*H,-.196*q-.094*H-.077*oe),s.rotation.y=.81*L*q,i.position.y=.014*z-.115*be-.092*se-.081*P("flutter",0,.38,.4,.63),i.rotation.set(.072*Y-.078*G-.098*oe+.105*be-.091*X,-.075*ae-.131*Y,.061*q+.056*se+.048*me*zt(8*N),"YXZ");for(let[Ee,Me]of u.entries()){let ke=(2*Ee-1)*H*zt(3*Om*q);Me.position.y=f.y+.123*Math.max(0,ke),Me.position.z=f.z+.114*ke+.089*R}let re=F==="wave"?L*bf(N,0,.76,2.45,3.31):0;r.rotation.set(.213+.022*z-.274*q-.16*G+.055*Y-.194*ae-.144*pe+.48*be-.464*X+.201*D-.349*Z-.305*me-.279*oe-.3*te+.219*ye,re-s.rotation.y+.036*(1-q)*zt(I*1.81)+G*(.46*ee-.23)+.236*Y-.089*ae+.54*xe*zt(2*N-2.6)-.32*se+.12*oe*zt(12*N),-.052-.136*q+.035*le*zt(22*N)+.212*se-.128*D+.115*te+.188*be+.107*oe*zt(16*N),"YXZ"),a.rotation.z=o+.132*oe*zt(15*N)+.122*R+.078*V*zt(12*N),c(Math.max(bf(I%4.18,3.77,3.88,3.91,4.03),Re,.58*D),j>.72||Re>.78,V>.63,ye,Math.max(X,oe,ye)),y.position.set(0,.179-.139*D-.079*be,.776+.017*D),y.rotation.z=.056*oe*zt(16*N)-.074*D;let ue=me*zt(16*N);w.set(-.819-.107*V+.156*V*zt(14*N),.662+.596*V+.135*V*xf(14*N)+.281*oe+.353*X+.28*me+.286*ue+.394*Z,.128+.036*z),T.set(.788,.674+.256*oe+.364*X+.254*me+.262*ue+.405*Z,.153-.016*z);for(let Ee of[w,T])Ee.applyQuaternion(s.quaternion).add(s.position);let ne=ee||K;d.rotation.z=ne<1?-Om*ne:0,m.rotation.z=.42*Ws(ne),w.lerp(U(m,E,-Qv/2,0,-.206),P("page",0,.8,1.29,1.79)),oe&&(w.lerp(E.set(-.362,.761,.476),oe),T.lerp(E.set(.379,.786,.478),oe)),g.position.set(.546,Nm+.019,.483),g.position.lerp(U(d.parent,E,.12+.144*ie,.044,-.209+.015*le*zt(30*N)),Y),g.position.y+=.154*Ws(Y),g.position.z+=.071*Ws(Y),g.rotation.set(.345*Y,0,-.074-.628*Y+.073*le*zt(19*N)),T.lerp(U(g,E,0,.232,0),P("notes",0,.57,4.04,4.45)),p.visible=F==="notes"&&N>=1.49&&N<4.23;for(let[Ee,Me]of p.children.entries())Me.visible=Ee<=3*ie;U(r,v,0,-.226,.774),x.rotation.x=-.55*pe,x.position.set(-.64,Nm+.132,.587),v.sub(E.set(0,.109,-.123).applyQuaternion(x.quaternion)),x.position.lerp(v,ae),x.position.y+=.076*Ws(ae),w.lerp(U(x,E,-.166,0,0),P("tea",0,.62,4.07,4.65)),T.lerp(U(y,E,.669,0,0),J),_.visible=te>0,_.scale.setScalar(te),U(r,A,0,-.065,.814),_.position.set(1.07*zt(2*N-2.6),1.77+.276*xf(4*N),.908+.242*zt(3*N)).lerp(A,ye),_.rotation.y=.52*xf(2*N-2.6)*xe;for(let[Ee,Me]of S.entries())Me.rotation.z=(2*Ee-1)*(.5+.57*zt(26*N)*(1-ye)+.27*ye*zt(6*N));b.visible=Z>0,b.scale.setScalar(Z+.219*Ws(Z)),b.position.set(.826,1.782+.335*Z+.049*zt(6*N),.125),b.rotation.z=-.2+.081*zt(8*N),l(w),h(T)}return O(0),{group:e,pose:O}}function Hm(s,e,t,n,i,r,a){return yi({name:"Owlfredo",...nM(s),model:s,height:1.21,reactions:bi(eM,a)},e,t,n,i,r)}var Vm=.75,Hl=new C(-13.8,1.513,-82.65),qm=.32,iM=Object.freeze({wave:3.45,flip:3.4,toss:4.5,skewer:3.95,season:4.1,sniff:3.55,smoke:4.45,snack:4.85,sauce:4.9,dance:3.8}),{smoothstep:vo,lerp:zS,clamp:zl}=de,{sin:en,cos:Gm,PI:qr}=Math,Xr=s=>4*s*(1-s),ni=(s,e,t,n,i)=>vo(s,e,t)-vo(s,n,i);function Xm(s){return Vn(s,Hl,qm,1.03,-.46,1.61)}function sM(s){let e=c=>s.getObjectByName(c),t=new Le,n=e("Eye_\u2022_smiling_wink");s.add(t),t.position.set(.305,.815,.59),t.attach(e("Eye_\u2022_dark_amber")),t.attach(e("Eye_\u2022_catchlight"));let i=t.clone();i.position.x*=-1,i.scale.x=-1;let r=n.clone();r.position.x*=-1,r.scale.x*=-1,s.add(i,r);let a=["Left","Right"].map((c,l)=>{let h=new Le;return h.position.set(l?.795:-.795,1.187,.08),s.add(h),h.attach(e(c+"_ear_\u2022_drooping_flap")),h}),o=new Le;return o.position.set(0,.267,.78),s.add(o),o.attach(e("Smile_\u2022_tongue")),o.attach(e("Tongue_\u2022_center_crease")),(c,l,h,u,f,d)=>{t.visible=!l,i.visible=!l&&!d,n.visible=!i.visible,r.visible=!t.visible,t.scale.y=i.scale.y=1-.95*c+.19*h,o.scale.y=1+.45*f,a[0].rotation.z=-u,a[1].rotation.z=u}}function Wm(s,e,t){let n=e.position.clone(),i=t.length();t.normalize();let r=new C;return a=>{s.localToWorld(r.copy(a)),e.parent.worldToLocal(r).sub(n);let o=r.length(),c=zl(o/i,.88,1.13);r.normalize(),e.position.copy(n).addScaledVector(r,zl(o-i*c,0,.225)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,r)}}function rM(s){let e=new Le,t=_i(s,e);e.name="Terrimisu at the garden cookout",e.position.copy(Hl),e.rotation.y=qm;let n=I=>s.getObjectByName(I),i=n("Terrimisu"),r=n("Head_\u2022_rotate_here"),a=n("Tail_\u2022_wag_pivot"),o=n("Chef_hat_\u2022_tilt"),c=o.rotation.z,l=sM(r),h=Wm(e,n("Shoulder_\u2022_apron_paw"),new C(-.127,-.274,.501)),u=Wm(e,n("Shoulder_\u2022_crumb_shake"),new C(.54,.128,.32)),f=["L","R"].map(I=>n("Standing_paw_"+I));for(let I of f)s.attach(I);for(let I=1;I<=3;I++)n("Breadcrumb_"+I).visible=!1;s.traverse(I=>{I.isMesh&&(I.material.toneMapped=!1)}),s.scale.setScalar(.55),e.add(s);let d=new Oe(new sn(1,28),new je({color:3680532,transparent:!0,opacity:.31,depthWrite:!1}));d.rotation.x=-qr/2,d.scale.set(.944,.865,1),d.position.set(0,.006,.75),e.add(d);let m=t("Slotted turner"),x=t("Grilled patty"),g=t("Vegetable skewer"),p=t("Sausage"),y=t("Seasoning shaker"),b=t("Barbecue sauce"),{stream:_,glaze:S,particles:M}=aM(e),w=new C,T=new C,E=new C,v=new C,A=f[0].position.y;function U(I,F,N=0,L=0){let P=(fe,De,Ve,ft,ut)=>F===fe?ni(N,De,Ve,ft,ut):0,z=en(2.83*I),q=P("wave",.095,.88,2.44,3.33),V=P("wave",.71,1.09,2.29,2.65),H=F==="flip"||F==="toss",G=F==="toss",ee=1.03,oe=G?2.4:1.84,K=H?zl((N-ee)/(oe-ee),0,1):0,Y=Xr(K),le=H?ni(N,.09,.71,.74,1.01):0,ie=H?ni(N,.72,ee,oe,oe+.53):0,ae=H?ni(N,oe-.05,oe+.18,oe+.23,oe+.63):0,pe=P("toss",1.48,2.34,2.55,3.26),Re=G?Xr(zl((N-1.92)/.71,0,1)):0,be=P("skewer",.61,1.24,2.64,3.37),X=F==="skewer"?vo(N,1.12,2.81):0,D=P("season",.58,1.44,2.69,3.51),J=P("season",1.35,1.55,2.53,2.76),se=P("sauce",.64,1.46,3.46,4.27),Z=P("sauce",1.42,1.64,3.22,3.48),te=P("sniff",0,.82,2.14,3.05),ye=te*(.5+.5*en(13*N)),xe=P("sniff",1.94,2.45,2.84,3.54),me=P("smoke",.12,1.37,2.04,3.5),B=P("smoke",1.09,1.35,2.07,2.54),R=P("smoke",1.84,2.27,3.51,4.36),j=P("snack",0,.3,.88,1.39),re=P("snack",1.39,2.11,3.55,4.24),ue=P("snack",2.02,2.22,2.38,2.63),ne=P("snack",2.42,2.67,3.25,3.73),Ee=P("dance",0,.55,3.13,3.8),Me=Ee*en(8*N),ke=Ee*Me*Me,Ue=Math.max(xe,Ee,ne,P("flip",2.33,2.66,2.97,3.36),P("toss",3.1,3.47,4,4.48)),ve=P("toss",2.86,3.21,3.59,4.33),Te=Xr(q),Ge=L*q,Be=.075*B*en(15*N),Ie=P("season",0,.58,3.51,4.1)*(1-D)+P("sauce",0,.64,4.27,4.9)*(1-se),We=P("snack",.83,1.39,4.24,4.85)*(1-re),W=.144*D+.109*Ie+.121*We+.173*te+.055*ye+.088*le+.111*ae+.068*be+.171*se,Ce=en(I*5.4)*.14+.41*(V+Ue)*en(N*16);s.rotation.y=.84*Ge,s.position.set(-.186*pe+.11*Me,.003+.145*Re+.076*ke+.038*Te,-.245*q-.104*Te-.104*me),i.rotation.set(W-.126*me-.069*xe+Be,-.115*D-.106*se-.105*te,.105*pe+.12*Me-.074*V-.149*Ie,"YXZ"),i.position.y=.013*z-.088*le-.091*ae-.082*te-.045*ve;for(let fe=0;fe<2;fe++){let De=(fe?1:-1)*(Te*en(3*qr*q)+Me);f[fe].position.y=A+.132*Math.max(0,De),f[fe].position.z=-.041+.119*De}a.rotation.set(.22*Ce,.11+Ce,.13*en(I*3.7)+.24*V+.165*Ue);let Se=F==="wave"?L*ni(N,0,.74,2.36,3.18):0;r.rotation.set(.157+.015*z-.232*q-(G?1.06:.663)*Y+.14*ye-.343*xe-.217*me+Be+.12*ae-.185*re+.073*ne*en(18*N)-.135*Ee,Se-s.rotation.y-.205*ie+.175*be+.168*se+.46*j*en(5*N)-.19*me,.056-.151*V-.127*xe+.127*Me+.12*pe+.076*re,"YXZ"),o.rotation.z=c+.079*ae+.064*Re+.043*Me+Be,l(Math.max(ni(I%3.83,3.43,3.52,3.56,3.68),B,te*.91),Ue>.7,G?Y:0,.045*z+.29*Re-.19*ae+.093*V*en(14*N)+Be,.42*z+.37*Ee,V>.6);let we=Vm+.023+.241*ie-.15*Y+.066*Re+.063*ke;m.position.set(-.188-.238*pe,we,1.043-.106*ie-.058*pe),m.rotation.set(.096+.11*le+.153*Y,.453-.291*pe,0,"YXZ"),x.position.copy(m.position),x.position.y+=.059+(G?1.784:.907)*Y,x.position.z+=.079*Y,x.rotation.set(qr*(G?4:2)*K,.453-.291*pe,.255*Y),w.set(0,0,-.634).applyQuaternion(m.quaternion).add(m.position),w.lerp(E.set(-.464,.727,.191),Math.max(me,xe)),T.set(.492,.647+.017*z,.207),G&&T.lerp(E.set(.618,1.108,.232),Y),g.position.set(.202,Vm+.097+.156*be,1.036-.057*be),g.rotation.z=X<1?2*qr*X:0,F==="skewer"&&T.lerp(E.copy(g.position).setZ(g.position.z-.439),ni(N,0,.61,3.37,3.95)),y.position.set(.84-.656*D,.803+.308*D+.046*J*en(N*23)+.185*Xr(D),.561+.032*D+.09*Xr(D)),y.rotation.set(2.32*D+.17*J*en(N*23),-.34*D,.156*D),F==="season"&&T.lerp(E.copy(y.position).setZ(y.position.z-.074),ni(N,0,.61,3.51,4.1)),v.set(0,.113,0).applyQuaternion(y.quaternion).add(y.position),M(I,me,J,v);let _e=vo(N,1.59,3.27);b.position.set(.643-.389*se+.063*Z*en(6*qr*_e),.845+.314*se+.147*Xr(se),.567+se*(.015+.153*_e)),b.rotation.set(2.184*se,0,.185*se),b.scale.x=1-.128*Z*(.58+.42*en(N*12)),F==="sauce"&&T.lerp(E.copy(b.position).setZ(b.position.z-.083),ni(N,0,.62,4.27,4.9)),v.set(0,.282,0).applyQuaternion(b.quaternion).add(b.position),_.visible=Z>.28,_.scale.y=Math.max(.001,v.y-.929),_.position.copy(v).y-=_.scale.y*.5;for(let[fe,De]of S.entries()){let Ve=fe/(S.length-1);De.visible=F==="sauce"&&N>=1.59&&Ve<=_e&&N<4.49,De.position.set(.203+.063*en(6*qr*Ve),.936,.81+.153*Ve),De.scale.y=.012*(1-vo(N,3.55,4.49))}if(p.position.set(-.01+.153*re,.807+.275*re+.063*ue,.65-.125*re),p.rotation.set(0,-.21+.303*re,-.23*re),p.scale.x=1-.399*P("snack",2.28,2.5,4.38,4.85),F==="snack"&&T.lerp(E.copy(p.position).add(O),ni(N,.83,1.39,4.24,4.85)),(R||B)&&T.lerp(E.set(.326+.203*R*en(N*14),1.015+.12*Gm(N*14),.474),Math.max(R,B)),Ee&&T.lerp(E.set(.579,.982+.18*Me,.221),Ee),F==="wave"){let fe=ni(N,0,.33,3.05,3.45);w.lerp(E.set(-.468,.648,.193).applyQuaternion(s.quaternion).add(s.position),fe),T.lerp(E.set(.483+.215*V+.109*V*Gm(N*14),.633+V*(.545+.128*en(N*14)),.196).applyQuaternion(s.quaternion).add(s.position),fe)}h(w),u(T)}let O=new C(.105,.009,-.055);return U(0),{group:e,pose:U}}function jm(s,e,t,n,i,r,a){return yi({name:"Terrimisu",...rM(s),model:s,height:1.1,reactions:bi(iM,a)},e,t,n,i,r)}function aM(s){let e=new yt(1,10,6),t=new Li,n=new Rt({color:11215889,roughness:.68,toneMapped:!1}),i=new Oe(new mn(.012,.012,1,12),n),r=Array.from({length:20},()=>{let h=new Oe(e,n);return h.scale.set(.022,.012,.024),h});s.add(i,...r);let a=new at(e,new je({color:16775142,transparent:!0,depthWrite:!1}),12);a.name="Grill smoke";let o=new at(t,new je({color:16773050}),24);o.name="Seasoning",s.add(a,o);let c=new Ze;function l(h,u,f,d){a.material.opacity=.095+.31*u;for(let m=0;m<a.count;m++){let x=(h*.67+m/12)%1;c.position.set(.359*Math.sin(m*7)+.094*Math.sin(x*5+m),.82+x*(.67+.58*u),1.12-.48*x*u),c.scale.setScalar((.061+.139*u)*Math.sin(Math.PI*x)),c.updateMatrix(),a.setMatrixAt(m,c.matrix)}if(a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),o.visible=f>.05,!!o.visible){for(let m=0;m<o.count;m++){let x=(h*2.8+.37*m)%1;c.position.copy(d),c.position.x+=.12*x*Math.sin(m*7),c.position.y=de.lerp(d.y,.849,x*x),c.position.z+=x*(.132+.082*Math.cos(m)),c.scale.setScalar(.019*f),c.updateMatrix(),o.setMatrixAt(m,c.matrix)}o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere()}}return{stream:i,glaze:r,particles:l}}var Km=.65,Gl=new C(-14.45,.112,16.47),Jm=.51,oM=Object.freeze({wave:3.45,knead:4.35,roll:4.9,toss:3.55,hat:5.55,sneeze:3.6,decorate:5.4,snack:4.4,rise:4.6,nap:6.1}),{smoothstep:Mo,lerp:WS,clamp:Vl}=de,{sin:In,cos:Ym,PI:_f}=Math,ii=s=>4*s*(1-s),Gn=(s,e,t,n,i)=>Mo(s,e,t)-Mo(s,n,i);function Zm(s){return Vn(s,Gl,Jm,1.52,-.4,1.23)}function cM(s,e){let t=s.getObjectByName("Paw_\u2022_waving_shoulder");s.getObjectByName("Paw_\u2022_far_shoulder").visible=!1;let n=[t,t.clone()];return n[1].name="Baking shoulder",e.add(n[1]),n.map((i,r)=>{let a=r===0?-1:1,o=new C(a*.66,1.41,.04),c=new C(a*.744,.24,0),l=c.length();c.normalize();let h=new C,u=new Oe(new yt(1,12,8),new Rt({color:16773074,toneMapped:!1}));return u.position.set(-.814,.327,.108),i.add(u),(f,d=0)=>{h.copy(f).applyMatrix4(s.parent.matrixWorld),e.worldToLocal(h).sub(o);let m=h.length(),x=Vl(m/l,.78,1.12);h.normalize(),i.position.copy(o).addScaledVector(h,Vl(m-l*x,0,.22)),i.quaternion.setFromUnitVectors(c,h),i.scale.set(-a*x,x,x),u.visible=d>0,u.scale.set(.153*d,.114*d,.097*d)}})}function lM(s,e){let t=[-1,1].map(i=>{let r=["warm_sclera","espresso","glint"].map(l=>s.getObjectByName("Eye_\u2022_"+l+"_"+i)),a=new Le;e.add(a),a.position.set(.38*i,.154,.697);for(let l of r)a.attach(l);let o=new li(new C(-.1,0,.031*i),new C(0,.126,.022),new C(.1,0,-.031*i)),c=new Oe(new Rs(o,12,.024,6),new je({color:16772820}));return c.position.copy(a.position),c.position.z+=.034,e.add(c),{lid:a,happy:c}}),n=new Oe(new yt(1,14,10),new je({color:5709861}));return n.position.set(0,-.304,.733),e.add(n),(i,r,a,o)=>{for(let{lid:c,happy:l}of t)c.visible=r<.72,c.scale.y=1-.96*i+.15*a,l.visible=!c.visible;n.visible=o>.015,n.scale.set(.076*o,.097*o,.037*o)}}function hM(s){let e=new Le,t=_i(s,e);e.name="Pandacotta at the bakery",e.position.copy(Gl),e.rotation.y=Jm;let n=s.getObjectByName("Pandacotta"),i=s.getObjectByName("Head_\u2022_rotate_here"),r=s.getObjectByName("Chef_hat_\u2022_tilt"),a=r.rotation.z,o=[-1,1].map(O=>s.getObjectByName("Slipper_paw_"+O));for(let O of o)s.attach(O);let[c,l]=cM(s,n),h=lM(s,i);s.traverse(O=>{O.isMesh&&(O.material.toneMapped=!1)}),s.scale.setScalar(.57),e.add(s);let u=t("Brioche dough"),f=t("Rolling pin"),d=t("Cupcake"),m=t("Piping bag"),x=t("Chocolate chip cookie"),g=t("Cookie bite"),p=t("Pink icing"),y=p.children[0].geometry,b=p.userData.path.map(O=>new C(...O)),_=uM(e),S=new C,M=new C,w=new C,T=new C,E=new C,v=new Oe(new sn(1,28),new je({color:3744277,transparent:!0,opacity:.31,depthWrite:!1}));v.rotation.x=-_f/2,v.scale.set(1.34,.57,1),v.position.set(0,.009,.66),e.add(v);function A(O,I,F=0,N=0){let L=(Se,we,_e,fe,De)=>I===Se?Gn(F,we,_e,fe,De):0,P=In(2.9*O),z=L("wave",.16,.91,2.45,3.32),q=L("wave",.64,1.1,2.23,2.72),V=ii(z),H=L("knead",0,.55,3.74,4.35),G=H*(.5-.5*Ym(8*F)),ee=L("roll",.56,1.28,3.61,4.38),oe=ee*In((F-1.28)*5.4),K=I==="toss"||I==="hat",Y=I==="hat",le=1.14,ie=Y?4.35:2.28,ae=K?Gn(F,0,.62,ie+.54,ie+1.16):0,pe=K?Gn(F,.25,.77,.79,1.12):0,Re=K?Gn(F,.79,le,ie,ie+.34):0,be=K?Gn(F,1.11,1.42,Y?1.49:1.84,Y?2.04:2.28):0,X=K?Gn(F,ie-.06,ie+.2,ie+.22,ie+.67):0,D=L("hat",2.05,2.22,2.25,2.61),J=L("hat",2.06,2.27,3.52,3.86),se=L("hat",3.1,3.6,3.65,4.2),Z=L("sneeze",.04,1.19,1.34,1.64),te=L("sneeze",1.36,1.61,1.66,2.21),ye=L("decorate",.56,1.37,3.98,4.92),xe=L("decorate",1.37,1.67,3.69,4.03),me=L("snack",.54,1.32,3.12,3.85),B=L("snack",1.21,1.52,1.61,1.94),R=L("snack",1.61,1.88,2.92,3.26),j=L("rise",.36,2.57,3.12,3.81),re=L("rise",3.16,3.54,3.57,4.24),ue=L("nap",.23,1.55,4.67,5.55),ne=L("nap",4.87,5.4,5.59,6.1),Ee=Math.max(J,re,j*.93,ne,D),Me=Math.max(q,R,L("toss",2.59,2.87,3.05,3.51),L("decorate",3.8,4.12,4.5,4.95)),ke=L("nap",.04,.42,.68,1.19),Ue=z*N,ve=.006*P-.036*G-.038*pe-.061*X-.055*D-.043*te-.093*ue;s.position.set(0,.01+.045*V+.04*be+.087*ii(re),-.205*z-.099*V-.091*j),s.rotation.y=.83*Ue;for(let Se=0;Se<2;Se++){let we=V*In(3*_f*z)*(Se?1:-1);o[Se].position.y=.16+.14*Math.max(0,we),o[Se].position.z=.17+.095*we}n.position.set(.058*ye-.053*H*In(4*F),ve,.036*G+.063*ue+.047*oe);let Te=.055*H+.05*ee+.08*pe+.087*te+.127*ue-.081*Z-.075*j;n.rotation.set(Te,.1*ye-.08*me,.044*H*In(4*F)-.047*q,"YXZ");let Ge=I==="wave"?N*Gn(F,0,.74,2.36,3.2):0;i.rotation.set(.105+.018*P+.058*G+.046*oe-.79*be+.39*se-.21*z-.35*Z+.46*te+.135*ue-.27*ne-.23*me+.04*R*In(17*F)-.14*j,Ge-s.rotation.y+.21*ye-.22*me+.15*J*In(7*F),.047-.166*q+.216*ue+.09*R-.083*J+.038*Z*In(18*F),"YXZ"),r.rotation.z=a+.076*D+.08*te+.034*G+.045*V,h(Math.max(Gn(O%3.86,3.5,3.58,3.62,3.73),ue,te,D),Me,Ee,Math.max(Ee,te,ke,B,.5*R*(.5+.5*In(17*F))));let Be=.29*G+.56*ee+.19*pe+.23*X,Ie=.199*(1+.52*Be)+.212*j,We=.119*(1-Be)+.246*j;if(u.scale.set(Ie,We,Ie*.88),u.position.set(.028*H*In(4*F),Km+We,.755-.085*H-.123*ae+.111*ue),u.rotation.set(0,0,0),S.set(-.326,.817+.012*P,.433),M.set(.326,.817-.012*P,.433),H)for(let[Se,we]of[[S,-1],[M,1]]){let _e=.5+.5*In(4*F)*we;Se.lerp(w.set(.149*we,.947-.095*_e,.543+.088*_e),H)}if(f.position.set(-.706*(1-ee),.707+.085*ee+.151*ii(ee),.815-.12*ee+.086*oe),f.rotation.set(0,-1.57*(1-ee),0),f.rotateX(-1.81*oe),I==="roll"&&(S.lerp(w.set(-.299,0,0).applyQuaternion(f.quaternion).add(f.position).setY(f.position.y+.054),Gn(F,0,.57,4.38,4.9)),M.lerp(w.set(.299,0,0).applyQuaternion(f.quaternion).add(f.position).setY(f.position.y+.054),Gn(F,.77,1.3,3.6,4.1))),K){let Se=Vl((F-le)/((Y?2.08:ie)-le),0,1),we=Y?Vl((F-3.61)/(ie-3.61),0,1):0,_e=Re*(1-J),fe=.548+.044*_e-.024*pe;for(let[De,Ve]of[[S,-1],[M,1]])De.lerp(w.set(Ve*(.178+.16*be+.24*J),.822+.204*_e+.054*be-.038*X,fe),ae);if(u.position.y+=.268*Re,u.position.z+=.029*Re,Y&&F>=le&&F<ie){E.set(-.047,1.051,.018),r.localToWorld(E),e.worldToLocal(E),F<2.04&&E.lerp(w.set(-.128,2.25,.128),1-Mo(F,1.92,2.04));let De=Se*(1-we);u.position.lerp(E,De),u.position.y+=1.025*ii(Se)+.224*ii(we),u.position.z+=.255*ii(Se)+.245*ii(we),u.scale.set(.199+.236*J,.119-.029*J,.18+.193*J),u.rotation.x=.34*se}else u.position.y+=1.006*ii(Se),u.position.z+=.096*ii(Se);u.rotation.z=.37*In(2*_f*Se)*ii(Se)}if(j||re||te)for(let[Se,we]of[[S,-1],[M,1]])Se.lerp(w.set(we*.681,1.013,.19),Math.max(j,re,te));let W=I==="decorate"?Mo(F,1.64,3.73):0;d.position.set(.567,Km,.625);let Ce=W*(b.length-1);m.position.copy(b[Math.floor(Ce)]).lerp(b[Math.ceil(Ce)],Ce%1).add(d.position),m.position.y+=.08*(1-xe),m.position.lerp(w.set(.855,.722,.596),1-ye),m.position.y+=.148*ii(ye),m.rotation.z=.52-.42*ye,p.visible=W>0&&F<5.33,p.scale.setScalar(1-Mo(F,4.89,5.33)),y.setDrawRange(0,Math.round(Ce)*y.index.count/(b.length-1)),I==="decorate"&&(M.lerp(w.set(0,.18,0).applyQuaternion(m.quaternion).add(m.position),Gn(F,0,.64,4.83,5.4)),S.lerp(w.set(.157,.814,.489),ye)),x.position.set(-.514+.424*me,.676+.258*me+.052*B,.614-.128*me),x.rotation.x=1.07*me,g.visible=I!=="snack"||F<1.55||F>3.79,I==="snack"&&S.lerp(w.copy(x.position).add(U),Gn(F,0,.53,3.84,4.4)),I==="nap"&&(S.lerp(w.set(-.254,.793,.54),ue),M.lerp(w.set(.254,.793,.54),ue)),I==="wave"&&(S.lerp(w.set(-.785+.087*Ym(14*F),1.144+.124*In(14*F),.17),q),M.lerp(w.set(.507,.63,.127),z)),e.updateWorldMatrix(!0,!1),z&&(S.applyQuaternion(s.quaternion).add(s.position),M.applyQuaternion(s.quaternion).add(s.position)),c(S,L("wave",.1,.48,1.24,1.51)),l(M),q?(T.set(-.79,1.026,.17).applyQuaternion(s.quaternion).add(s.position),_(T,(F-1.23)/1.04,.48)):(T.set(0,.849,.692),_(T,I==="sneeze"?(F-1.52)/1.36:I==="rise"?(F-3.4)/.91:0,.753))}let U=new C(-.06,.085,-.049);return A(0),{group:e,pose:A}}function $m(s,e,t,n,i,r,a){return yi({name:"Pandacotta",...hM(s),model:s,height:1.12,reactions:bi(oM,a)},e,t,n,i,r)}function uM(s){let e=new yt(1,10,6),t=new at(e,new je({color:16774874,transparent:!0,opacity:.7,depthWrite:!1}),36);t.name="Flour puff",s.add(t);let n=new Ze;function i(r,a,o){if(t.visible=a>0&&a<1,!t.visible)return;t.material.opacity=.8*(1-a*a);let c=o*a*(2-a);for(let l=0;l<t.count;l++){let h=2.4*l,u=(l%9+1)/9;n.position.copy(r),n.position.x+=c*u*Math.sin(h),n.position.y+=c*(.48+u*Math.cos(h))-.23*a*a,n.position.z+=c*(.42+.37*Math.sin(l*7)),n.scale.setScalar(o*(.018+.024*(l%4))*(1+.6*a)),n.updateMatrix(),t.setMatrixAt(l,n.matrix)}t.instanceMatrix.needsUpdate=!0,t.computeBoundingSphere()}return i}var jl=new C(7,.164,11.8),fM=Object.freeze({wave:3.3,water:4.7,carrot:4.8,butterfly:4.9,tomato:4.4,turnip:5.2,shake:2.9,stretch:3.8,worm:3.7,nap:6.6}),{smoothstep:Mf,lerp:n0,clamp:Xl}=de,{sin:Pt,cos:Wl,PI:vf}=Math,i0=.27;function s0(s){return Vn(s,jl,i0,1.29,-.43,1.2)}var Qm=(s,e,t,n,i)=>Mf(s,e,t)-Mf(s,n,i),ql=s=>4*s*(1-s);function jr(s,e,t,n,...i){let r=new Le;s.add(r),r.position.set(e,t,n);for(let a of i)r.attach(a);return r}function e0(s,e,t){let n=new C(.34*e,-.52,.25),i=n.length();n.normalize();let r=new C,a=new Tt,o=s.position.clone();return(c,l,h,u)=>{if(s.rotation.set(-l,0,e*c,"ZXY"),s.position.copy(o),s.scale.setScalar(1),!u)return;r.copy(h),t.localToWorld(r),s.parent.worldToLocal(r).sub(s.position),s.scale.setScalar(n0(1,Xl(r.length()/i,.92,1.12),u));let f=Xl(r.length()-i*s.scale.x,0,.18);s.position.addScaledVector(r.normalize(),f*u),a.setFromUnitVectors(n,r),s.quaternion.slerp(a,u)}}function dM(s){let e=new Le,t=_i(s,e);e.name="Cattatouille at the farmers\u2019 market",e.position.copy(jl),e.rotation.y=i0;let n=I=>s.getObjectByName(I),i=n("Head_\u2022_rotate_here"),r=n("Chef_hat_\u2022_tilt"),a=r.rotation.z,o=jr(n("Body_and_clothing"),.32,.56,-.36,n("Tail_\u2022_curled_and_ringed")),c=[jr(s,-.41,.22,.15,n("Hind_paw_-1"),n("Toe_seam"),n("Toe_seam001")),jr(s,.41,.22,.15,n("Hind_paw_1"),n("Toe_seam002"),n("Toe_seam003"))],l=jr(s,0,.64,0,n("Cattatouille")),h=[jr(i,-.66,.48,0,n("Ear_\u2022_left")),jr(i,.66,.48,0,n("Ear_\u2022_right"))],u=[-1,1].map(I=>{let F=n("Eye_"+I),N=n("Eye_\u2022_catchlight"+(I===1?"001":"")),L=new li(new C(-.088,0,I*.027),new C(0,.118,.018),new C(.088,0,-I*.027)),P=new Oe(new Rs(L,10,.018,6),new je({color:3548451}));return P.position.copy(F.position),P.position.z+=.025,i.add(P),{eye:F,light:N,happy:P,scale:F.scale.clone()}}),f=new Oe(new yt(1,14,10),new je({color:7023656}));f.position.set(0,-.224,.754),i.add(f);let d=e0(n("Foreleg_pivot_L"),-1,e),m=e0(n("Foreleg_pivot_R"),1,e);s.traverse(I=>{I.isMesh&&(I.material.toneMapped=!1)}),s.scale.setScalar(.5),e.add(s);let x=new Oe(new sn(1,32),new je({color:3481868,transparent:!0,opacity:.4,depthWrite:!1}));x.rotation.x=-vf/2,x.position.y=.006,e.add(x);let g=t("Watering can"),p=t("Giant carrot"),y=t("Stubborn turnip"),b=t("Ripe tomato"),_=t("Garden butterfly"),S=[t("Wing 0"),t("Wing 1")],M=t("Worm"),w=Array.from({length:9},(I,F)=>t("Segment "+F)),T=t0(e,18,4706047,.014,.032,.014),E=t0(e,10,7619112,.027,.022,.018),v=new C,A=new C,U=new C;function O(I,F,N=0,L=0){let P=N,z=(dt,It,Dt,jn,ra)=>F===dt?Qm(P,It,Dt,jn,ra):0,q=Pt(I*2.7),V=z("wave",.12,.91,2.34,3.19),H=z("wave",.69,1.12,2.15,2.57),G=V*L,ee=ql(V),oe=z("water",.55,1.38,3.42,4.2),K=z("water",1.36,1.94,2.91,3.44),Y=z("water",0,.54,4.21,4.7),le=z("carrot",1,1.58,3.12,4.17),ie=z("turnip",.7,1.1,1.94,2.23),ae=z("turnip",1.98,2.54,3.45,4.74),pe=z("carrot",0,.67,4.17,4.8)+z("turnip",0,.64,2.11,2.38),Re=z("tomato",.54,1.4,2.98,3.84),be=z("tomato",1.35,1.7,2.28,2.54),X=be*(.5+.5*Pt(17*P)),D=z("tomato",2.37,2.61,2.83,3.23)*Pt((P-2.45)*12),J=z("butterfly",0,.63,3.79,4.9),se=z("butterfly",.73,1.21,2.83,3.72),Z=z("butterfly",1,1.38,1.63,2.1)+z("butterfly",2.15,2.54,2.72,3.11),te=z("shake",.2,.65,2.14,2.81),ye=z("stretch",.45,1.39,2.33,3.49),xe=z("stretch",1.12,1.71,2.08,2.86),me=z("worm",.27,.94,1.27,1.68)+z("worm",2.45,2.93,3.21,3.68)*.51,B=z("worm",1.28,1.56,1.95,2.64),R=z("nap",.25,1.46,5.24,6.31),j=z("nap",.71,1.21,5.19,5.64),re=z("nap",5.32,5.76,5.84,6.6),ue=F==="worm"?ql(Xl((P-1.43)/.71,0,1)):0,ne=F==="butterfly"?ql(Xl((P-2.23)/.63,0,1)):0,Ee=.35*ue+.18*ne,Me=z("worm",1.22,1.42,1.43,1.55)+z("worm",2.05,2.19,2.23,2.48)+z("stretch",0,.34,.45,.97)+z("butterfly",1.86,2.17,2.22,2.41),ke=ie*Pt(P*19),Ue=pe*(1-le)+.74*me,ve=se*Pt(3*P-2.25),Te=z("carrot",1.65,2,2.81,3.18),Ge=.56*Ue+.24*Y*(1-oe)-.18*ye-.05*le-.15*B-.99*ae+.18*R+.15*Me-.15*ie+.038*ke;s.position.set(.29*ve,Ee+.042*ee,-.17*B-.18*ae),s.rotation.y=.84*G;let Be=R+ae;l.position.y=.64-Math.min(.18,.17*Ue+.17*Me)-.155*Be+.07*ye+.018*q,l.position.z=.34*Ue+.1*Re+.16*oe+.13*le,l.rotation.set(Ge,.14*Re-.13*Y,.066*H-.1*ve+.05*te*Pt(13*P)+.14*R,"YXZ");for(let dt=0;dt<2;dt++){let It=2*dt-1,Dt=ee*Pt(V*vf*3)*It;c[dt].position.set(It*.41,.22+.14*Math.max(0,Dt)+.086*Be,.15+.45*Be+.08*Dt),c[dt].rotation.x=-.85*Be-.26*ue,h[dt].rotation.z=It*(.085+.06*Pt(I*2.2+dt)-.29*V+.27*R+.19*ie-.2*B)}o.position.y=.56+.18*ae,o.rotation.set(.16*Pt(3*I),.29*Pt(I*2.4)*(1-ae)+.28*H*Pt(13*P),.09*Pt(I*2.7)+.18*ae+.25*H*Pt(11*P)-.14*R+.18*B),x.position.x=s.position.x,x.position.z=s.position.z-.2*Be,x.scale.set(.48-Ee*.28,.31+.22*Be,1),x.material.opacity=.43-Ee*.66;let Ie=F==="wave"?L*z("wave",0,.74,2.3,3.05):0,We=J*Pt(3*P-2.25),W=.13+.025*q+.16*me-.29*V-.31*ye-.17*B+.37*ae+.22*R-.28*re-.31*J-.18*Re+.088*X+.14*D+.22*le;i.rotation.set(W,Ie-s.rotation.y+.42*We-.17*le+.12*Re,-.15*H+.17*Te+.13*me+.21*R+.078*te*Pt(13*P),"YXZ"),r.rotation.z=a+.055*Pt(I*3)*(.3+te)+.13*ae-.12*ue;let Ce=Math.max(H,Te,ye,be),Se=Math.max(Qm(I%3.54,3.21,3.3,3.34,3.45),j,.86*ie);for(let{eye:dt,light:It,happy:Dt,scale:jn}of u)Dt.visible=Ce>.74,dt.visible=!Dt.visible,It.visible=dt.visible&&Se<.35,dt.scale.copy(jn),dt.scale.y*=1-.92*Se+.22*(B+re);let we=Math.max(xe,B,z("carrot",1.32,1.52,1.74,2.03),ae*.69);f.visible=we>.03,f.scale.set(.083*we,.113*we,.044*we),g.position.set(-.59+.027*oe,.46+.47*oe,.25+.15*oe),g.rotation.set(.67*K,.22*K*Pt(4*P),-.09*oe),A.set(0,-.065,.51).applyQuaternion(g.quaternion).add(g.position),T.forEach((dt,It)=>{let Dt=(P*2.7+It*.29)%1;dt.visible=F==="water"&&P-Dt/2.7>1.72&&P-Dt/2.7<3.09,dt.position.copy(A),dt.position.x+=(It%3-1)*(.02+.07*Dt),dt.position.y=n0(A.y,.28,Dt*Dt),dt.position.z+=.22*Dt}),p.position.set(-.22-.21*le,.31+.79*le,.76-.05*le),p.rotation.z=-.53*le+.063*z("carrot",.55,.81,1.05,1.29)*Pt(P*21);let _e=z("turnip",1.98,2.32,2.35,3.04);y.position.set(.21+.09*_e,.33+.86*_e+.03*ie,.77+.1*_e);let fe=F==="turnip"&&P>1.98&&P<3.04?Mf(P,1.98,3.04):0;y.rotation.z=.065*ke+2*vf*fe;let De=F==="carrot"?le:_e;E.forEach((dt,It)=>{let Dt=(P-(F==="turnip"?2.08:F==="carrot"?1.17:.57)-It*.022)/.62;dt.visible=(De>0||te>0)&&Dt>=0&&Dt<1,dt.position.set((te?It%2?-.48:.48:F==="turnip"?.21:-.22)+.36*Dt*Wl(It*4),.25+(te?.56*(1-Dt):0)+ql(Dt)*(.14+.12*(It%3)),.73+.27*Dt*Pt(It*4))}),b.position.set(.69-.56*Re,.53+.495*Re+.021*X,.3+.175*Re),_.visible=J>0,_.scale.setScalar(J),_.position.set(1.17*Pt(P*3-2.25),1.59+.29*Wl(P*5),.66+.22*Wl(P*3)),_.rotation.z=.42*Wl(3*P),S.forEach((dt,It)=>dt.rotation.y=(It?1:-1)*(.72+.68*Pt(32*P)));let Ve=z("worm",.17,1.15,2.57,3.26);M.visible=Ve>0,M.scale.setScalar(Ve),w.forEach((dt,It)=>dt.position.x=.011*It*Pt(P*7-It*.22));let ft=Y+pe+z("tomato",.89,1.39,2.96,3.53),ut=pe*(1-le)+z("tomato",0,.54,3.85,4.39);Y?v.copy(g.position):pe?v.copy(F==="carrot"?p.position:y.position).y+=.084:v.copy(b.position).y-=.061;let Jt=.14*q+.75*ae+.83*B+.32*te+1.95*ye,Zt=.07+R*.68+.64*te+.46*B+.37*ae;d(Jt+Z*1.3+.42*te*Pt(23*P),Zt+.48*Z,U.copy(v).setX(v.x-.08*pe*(1-le)-.117*Re),ft),m(Jt+H*(1.88+.36*Pt(14*P))+.76*Te+Z*1.5-.42*te*Pt(23*P),Zt+.58*Z+.2*H,U.copy(v).setX(v.x+.08*pe+.117*Re),ut)}return O(0,void 0,0),{group:e,pose:O}}function r0(s,e,t,n,i,r,a){return yi({name:"Cattatouille",...dM(s),model:s,height:1,reactions:bi(fM,a)},e,t,n,i,r)}function t0(s,e,t,n,i,r){let a=new yt(1,8,6),o=new Rt({color:t,roughness:.72,toneMapped:!1});return Array.from({length:e},()=>{let c=new Oe(a,o);return c.scale.set(n,i,r),s.add(c),c})}var Sf=new C(60.44,.924,-29.08),Yr=-.074,Kl=Object.freeze({wave:3,catch:3.4,quiet:2.45,plunge:6.9,boot:3.9,sneeze:2.8,dance:3.1,whistle:3.45,butterfly:4.6,kiss:2.65}),{smoothstep:qs,clamp:Kr,lerp:Ef}=de,Vi=s=>4*s*(1-s),Et=(s,e,t,n,i)=>qs(s,e,t)-qs(s,n,i),pM=new C(0,0,1);function o0(s,e,t){let n=new Oe(e,new Rt({color:t,roughness:.68}));return s.add(n),n}function mM(s,e,t,n,i,r,a,o){let c=o0(s,new yt(1,16,10),e);return c.position.set(t,n,i),c.scale.set(r,a,o),c}function gM(s){let e=s("Bamboo rod"),t=s("Fishing line"),n=s("Fishing float"),i=new C(-.4,.61,.27),r=new C,a=new C,o=new C(0,1,0);function c(l,h,u){e.position.lerpVectors(l,i,u),a.subVectors(n.position,e.position);let f=Math.atan2(a.x,Math.max(.25,a.z));e.rotation.set(-Ef(h,.32,u),f,0,"YXZ"),r.copy(pM).applyQuaternion(e.quaternion).multiplyScalar(1.39).add(e.position),a.subVectors(n.position,r),t.position.lerpVectors(r,n.position,.5),t.scale.y=a.length(),t.quaternion.setFromUnitVectors(o,a.normalize())}return{rod:e,line:t,float:n,aim:c}}function xM(s,e,t){let n=t("Rain boot"),i=t("River butterfly"),r=[t("Wing 0"),t("Wing 1")],a=[t("Note 0"),t("Note 1"),t("Note 2")],o=t("Heart"),c=new C;return{butterfly:i,update(l,h,u,f,d){if(n.visible=f>.03,n.visible&&(n.position.copy(u.position),n.rotation.x=.2*Math.sin(7*h)+.48*d,n.rotation.z=.11*Math.cos(6*h)),i.visible=l==="butterfly"&&h>0&&h<Kl.butterfly,i.visible){let m=1-qs(h,0,1.58),x=qs(h,3,4.6),g=m+x;i.position.set(.88*m-.95*x,.97+g*(.49+.1*Math.sin(6*h)),.36+g*(.68+.11*Math.cos(5*h))),i.scale.setScalar(.45*Et(h,0,.39,4.12,4.6));let p=.58+.39*Math.sin(14*h+18*x);r[0].rotation.z=-p,r[1].rotation.z=p}if(a.forEach((m,x)=>{let g=(h-.35-x*.66)/1.52;m.visible=l==="whistle"&&g>0&&g<1,m.visible&&(m.position.set((x-1)*.56*g,1+.88*g+.04*Math.sin(9*g),.38+.85*g),m.rotation.set(0,.96*Math.sin(5*g+x),.27*Math.sin(7*g)),m.scale.setScalar(.49*Et(g,0,.19,.71,1)))}),o.visible=l==="kiss"&&h>.83&&h<2.55,o.visible){let m=(h-.83)/1.72;o.position.set(.38*m+.04*Math.sin(6*m),.92+.92*m,.38+1.17*m),o.rotation.y=.76*Math.sin(6*m),o.scale.setScalar(Et(m,0,.29,.78,1)*(.46+.06*Math.sin(16*m)))}},landOnBeak(l){l&&(c.set(0,.035,.85),s.worldToLocal(e.localToWorld(c)),i.position.lerp(c,l))}}}function bM(s){let e=new at(new yt(1,8,6),new je({color:10349542}),22);s.add(e);let t=new Ze,n=[0,1,2].map(()=>{let i=o0(s,new As(.95,1,48),12779514);return i.rotation.x=-Math.PI/2,i.material.transparent=!0,i.material.depthWrite=!1,i});return(i,r,a)=>{let o=a>=0&&a<1.05,c=!r.visible;if(e.visible=o,o){for(let l=0;l<e.count;l++){let h=Math.min(1,a/(.64+.06*(l%7))),u=.19+h*(.52+.12*(l%4)),f=l*2.4;t.position.set(u*Math.sin(f),Yr+Vi(h)*(.36+.19*(l%5)),2.1+u*Math.cos(f)),t.scale.set(.039,.088,.039).multiplyScalar(1-h*h),t.rotation.z=Math.sin(f)*(.5-h),t.updateMatrix(),e.setMatrixAt(l,t.matrix)}e.instanceMatrix.needsUpdate=!0}n.forEach((l,h)=>{let u=o?Kr(a-h*.09,0,1):(i*.68+h/3)%1;l.visible=o||c||r.position.y<Yr+.075,l.position.set(c?0:r.position.x,Yr+.018,c?2.1:r.position.z),l.scale.setScalar(o?.2+u:c?.25+.42*u:.055+.37*u),l.material.opacity=(1-u)*(o?.95:.58)})}}function a0(s,e){let t=s.getObjectByName("Flipper"+e),n=s.getObjectByName("Shoulder"+e),i=t.quaternion.clone(),r=new Tt,a=new Tt,o=new dn,c=t.position.z;return(l,h,u=0)=>(t.position.z=c+u,n.position.z=c+u*.5,a.setFromEuler(o.set(0,l,h,"YXZ")),t.quaternion.copy(a).multiply(i),n.quaternion.slerpQuaternions(r,a,.5).multiply(i),a)}function yM(s){let e=new Le,t=_i(s,e);e.name="Penguini at Bluebell",e.position.copy(Sf),e.rotation.y=1.67,e.add(s),s.traverse(v=>{v.isMesh&&(v.material.toneMapped=!1)});let n=s.getObjectByName("Head_\u2022_rotate_here"),i=v=>s.getObjectByName("Expression_\u2022_"+v),r=i("lower_beak_hinge"),a=i("open_smile"),o=["L","R"].map(v=>[i("open_eye_"+v),i("happy_eye_"+v)]),c=a0(s,"L"),l=a0(s,"R"),h=new C,u=new C(-.66,1.62,-.025),f=mM(e,5718575,0,.005,0,.48,.019,.32);f.material.transparent=!0;let{rod:d,line:m,float:x,aim:g}=gM(t),p=t("Goldfish"),y=t("River trout"),b=bM(e),_=xM(e,n,t),S=s.getObjectByName("Chef_hat_\u2022_tilt"),M=S.position.y,w=S.rotation.z,T=t("Lily pad");n.add(T);function E(v,A,U=0,O=0){let I=A==="wave"?U:-1,F=Et(I,0,.24,2.76,3),N=Et(I,.26,.91,2.09,2.74),L=Et(I,.68,1.05,1.99,2.33),P=A==="wave"?O:0,z=Vi(N)*qs(Math.abs(P),.15,1.45),q=A==="catch"?Et(U,.3,1.08,2.48,3.35):0,V=A==="quiet"?Et(U,.1,.67,1.85,2.4):0,H=A==="plunge"?U:-1,G=A==="boot"?Et(U,.22,1.22,2.88,3.77):0,ee=q+G,oe=G*Math.sin(14*U)*Et(U,1.6,1.86,2.4,2.75),K=A==="dance"?Et(U,0,.37,2.55,3.04):0,Y=K*Math.sin(U*8),le=Math.max(0,Y),ie=A==="whistle"?Et(U,.12,.53,2.47,3.2):0,ae=ie*Math.sin(U*10),pe=A==="butterfly"?Et(U,0,.5,4,4.6):0,Re=pe*Et(U,1.08,1.58,3,3.5),be=A==="kiss"?Et(U,.06,.67,1.33,2.32):0,X=be*qs(U,.76,1.2),D=A==="sneeze"?Et(U,.1,.97,1.11,1.34):0,J=A==="sneeze"?Et(U,1.08,1.31,1.39,1.86):0,se=A==="sneeze"?Vi(Kr((U-1.23)/.85,0,1)):0;S.position.y=M+se*1.02,S.rotation.z=w-.49*se+.12*Y;let Z=Et(H,.18,.77,1.05,1.32),te=Kr((H-1.04)/.78,0,1),ye=Kr((H-4.55)/.97,0,1),xe=Et(H,1.46,1.88,4.55,5.36),me=Et(H,2.17,2.77,4.55,5.36),B=Et(H,.07,.32,1.32,1.59)+me,R=A?Et(U,0,.4,Kl[A]-.5,Kl[A]):0,j=(1-R)*Et(v%14,8.7,10.6,12.4,12.9),re=(1-R)*Math.pow(Math.max(0,Math.sin(v*1.41)),12),ue=Math.sin(v*2.3),ne=Et(H,0,.5,1.2,1.6),Ee=Et(H,1.1,1.6,5.05,5.92);x.position.set(-.56+.045*Math.sin(v*2)+.13*ee*Math.sin(U*7),Yr+.015*Math.sin(v*4)-.069*re+ee*(1.12+.06*Math.sin(v*6))+.1*oe-.16*ne,2.08+.11*Math.sin(v*1.5)-.84*ee+.7*ne+.4*Ee),_.update(A,U,x,G,oe);let Me=P*.82*N,ke=P*N+.28*Math.sin(P)*Vi(N),Ue=A==="wave"?R:0,ve=.11*Z+.14*Et(H,4.12,4.46,4.56,4.77)+.17*Et(H,5.36,5.55,5.58,5.87),Te=.48*Vi(te)+.98*Vi(ye)+.29*le+.095*z,Ge=ve+.13*Math.max(0,-Y)+.17*J-.055*D,Be=te-ye;s.position.set(.09*le*Math.sin(4*U),Te-2*xe+(1.24+.045*Math.sin(v*5))*me,2.1*Be-.32*N),s.scale.set(.4+Ge*.13,.4*(1+.012*ue-Ge),.4),s.rotation.set(-.28*Z+.77*Vi(te)-.26*Vi(ye)+.24*J-.12*D,Me,.065*L+.16*Y-.08*G+.055*ae,"YXZ"),f.position.z=-.32*N,f.visible=Be<.2,f.material.opacity=.44*(1-Kr(Te,0,1));let Ie=pe?_.butterfly.position:x.position,We=ee+V+pe,W=Math.atan2(Ie.x,Ie.z),Ce=Math.atan2(n.position.y*s.scale.y-Ie.y+.16*ee,Math.hypot(Ie.x,Ie.z)),Se=Ef(-.17*(1-R),W,We),we=Ef(.19*(1-R),Ce,We),_e=.48*J-.31*D+.09*Y-.3*ie+.05*ae-.16*X;n.rotation.set(we+.045*ue+.39*j-.23*Ue-.32*B+.1*re+_e,ke-Me+Se+.11*oe,.13*L-.15*q+.13*V*Math.sin(U*7)+.18*me+.28*G-.27*Re-.15*Y+.13*ae,"YXZ"),_.landOnBeak(Re);let fe=Math.max(L,q,K,X),De=Math.max(j,J,Et(v%3.7,3.4,3.49,3.52,3.65));for(let[Zt,dt]of o)Zt.visible=fe<.8,Zt.scale.y=1-.94*De,dt.visible=!Zt.visible,dt.scale.setScalar(1),dt.position.z=.615;let Ve=.61*fe+.88*B+.26*G+.46*D+.81*J+.38*ie+.15*ae+.2*Re;r.rotation.x=.87*Ve,a.visible=Ve>.06,a.position.z=.725,a.scale.set(Math.sqrt(Ve),Ve,1);let ft=V+be-X;l(-.3-1.94*ft-.21*V-.38*L-.48*X,.05+.045*ue+L*(1.53+.35*Math.sin(U*12))+1.17*ft-.4*V+.83*B+.92*X+.82*K+.53*Y+.57*J+.32*ie+.15*ae,.275*ft);let ut=c(1.02-.66*N,.37+.36*N+.055*ue-.5*ee+.24*re-.42*Z+.18*oe+.18*J-.23*Y);h.set(-.74,.245,.07).applyQuaternion(ut).add(u).multiply(s.scale).applyQuaternion(s.quaternion).add(s.position),T.visible=H>2.1&&H<6.54,T.scale.setScalar(1-qs(H,6.08,6.54)),d.visible=H<1.77||H>2.45,m.visible=d.visible&&!Ee,x.visible=!Ee,g(h,.32+.044*ue-.15*re+.65*ee-.18*oe+.11*Y-.21*J+.44*Z-.3*ne+.61*me,F),p.visible=q>.1,p.position.copy(x.position),p.position.y-=.17,p.scale.setScalar(.52),p.rotation.set(0,.34*Math.sin(v*14),1.22+.21*Math.sin(v*12)),y.visible=H>.83&&H<1.83;let Jt=Kr(H-.83,0,1);y.scale.setScalar(2.35),y.position.set(-.36+.77*Jt,Yr-.47+1.29*Vi(Jt),1.8+1.84*Jt),y.rotation.y=-1.18,y.rotation.z=1.2-2.4*Jt,b(v,x,H<4.5?H-1.55:H-4.57)}return E(0),{group:e,pose:E}}function _M(s){return bi(Kl,s)}function c0(s,e,t,n,i,r,a){return yi({name:"Penguini",...yM(s),model:s,height:.85,water:Yr,reactions:_M(a)},e,t,n,i,r)}var Jr=new C(-60,1.24,-60),l0=.96;function h0(s){return Vn(s,Jr,l0,1.59,-.925,.925)}function vM(s,e){let t={value:0},n=new Le;n.renderOrder=100,s.add(n);let i=new Oe(new Ct(2,2),new gt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{power:t},vertexShader:`
      varying vec3 direction, center;
      void main(){
        direction = vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
        center = modelViewMatrix[3].xyz;
        gl_Position = vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      varying vec3 direction, center;
      uniform float power;
      void main(){
        vec3 ray = normalize(direction);
        float d = length(center - max(0.,dot(center,ray))*ray);
        float shade = smoothstep(.22,1.95,d);
        gl_FragColor = vec4(.038,.055,.14,power*(.05+.65*shade));
      }`}));i.position.set(0,.83,.1),i.frustumCulled=!1,n.add(i);let r=new Oe(new mn(.21,.74,4.4,32,1,!0),new gt({transparent:!0,depthWrite:!1,blending:En,uniforms:{power:t},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying float intensity;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          float edge=max(0.,dot(normalMatrix*normal,normalize(-p.xyz)));
          intensity=edge*(1.-smoothstep(.0,.9,uv.y));
          gl_Position=projectionMatrix*p;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <logdepthbuf_pars_fragment>
        varying float intensity;
        uniform float power;
        void main(){
          #include <logdepthbuf_fragment>
          gl_FragColor=vec4(1.,.87,.58,.14*power*intensity);
        }`}));r.position.set(.28,2.78,.04),r.rotation.z=-.12,r.renderOrder=1,n.add(r);let a=new at(new Ct,new gt({transparent:!0,depthWrite:!1,blending:En,uniforms:{power:t,time:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 p;
      uniform float time;
      void main(){
        p=uv-.5;
        vec4 eye=modelViewMatrix*instanceMatrix[3];
        eye.xy+=position.xy*vec2(.52,.55+.045*sin(10.*time+float(gl_InstanceID)));
        gl_Position=projectionMatrix*eye;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec2 p;
      uniform float power;
      void main(){
        #include <logdepthbuf_fragment>
        float core=1.-smoothstep(.04,.11,length(p*vec2(2.15+p.y*6.,1.)));
        float glow=pow(max(0.,1.-2.*length(p)),3.);
        gl_FragColor=vec4(vec3(1.,.44,.065)*glow*(.32+power)+vec3(1.,.81,.38)*core,1.);
      }`}),e.length);return a.renderOrder=1,e.forEach((o,c)=>a.setMatrixAt(c,new Xe().makeTranslation(o))),n.add(a),(o,c)=>{i.visible=r.visible=o>0,t.value=o,a.material.uniforms.time.value=c}}function MM(s){let e=new mt,t=new Float32Array(540*3);for(let a=0;a<t.length;a++)t[a]=Math.random();e.setAttribute("position",new At(t,3));let n={time:{value:0},amount:{value:0}},i=new Ss(e,new gt({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time,amount;
      varying float opacity;
      void main(){
        float t = time*(.7+.6*position.x);
        vec3 p = (position-.5)*vec3(7.,0.,4.);
        p.x += .19*sin(1.8*t+position.z*30.);
        p.y = 4.*fract(position.y-.15*t);
        vec4 eye = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*eye;
        gl_PointSize = clamp((6.+12.*position.y)/max(.2,-eye.z),1.,10.);
        opacity = amount*.86*smoothstep(.4,1.25,p.y)*smoothstep(.25,1.,-eye.z);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying float opacity;
      void main(){
        #include <logdepthbuf_fragment>
        float edge = length(gl_PointCoord-.5);
        gl_FragColor = vec4(.94,.98,1.,opacity*(1.-smoothstep(.15,.5,edge)));
      }`}));i.name="Memorial snowfall",i.frustumCulled=!1;let r=new Le;return r.renderOrder=101,r.add(i),s.add(r),(a,o)=>{i.visible=a>0,n.amount.value=a,n.time.value=o}}function EM(s){let e=["L","R"].map(r=>{let a=s.getObjectByName("Head_"+r),o=["L","R"].map(c=>{let l=a.getObjectByName("Eye_"+r+c);return{eye:l,open:l.scale.y}});return{head:a,rest:a.rotation.x,eyes:o}}),t=[];s.traverse(r=>{r.isMesh&&(r.material.toneMapped=!1),r.name.startsWith("Flame_")&&t.push(s.worldToLocal(r.getWorldPosition(new C)))});let n=["Plaque","Island"].flatMap(r=>s.getObjectByName(r).getObjectsByProperty("isMesh",!0));function i(r){for(let{head:a,rest:o,eyes:c}of e){a.rotation.x=o+.62*r;for(let{eye:l,open:h}of c)l.scale.y=h*(1-.94*r)}}return{flames:t,meshes:n,bow:i}}function u0(s,e,t,n,i,r){s.name="Waddle on",s.position.copy(Jr),s.rotation.y=l0,s.visible=!1;let{bow:a,flames:o,meshes:c}=EM(s),l=MM(s),h=vM(s,o),u={action:"pay respects",meshes:c},f=new Xt(s.localToWorld(new C(0,.85,.19)),.74),d=new C,{smoothstep:m}=de,x,g,p;function y(S){let M=m(S,0,2)-m(S,7,9),w=m(S,2,3)-m(S,7,8.6);h(M,p?0:S),a(p?.32*M:w),l(p?0:M,S)}function b(){x!==void 0&&(i.stop(_),x=void 0,i.ambientPaused=!1,g?.setMemorialActive?.(!1),g=null,y(0))}function _(S){let M=(S-x)/1e3;return M>=9?b():y(M),!0}return t.register((S,M)=>{if(!s.visible||x!==void 0||e.position.distanceTo(f.center)>4.6||(S.setFromCamera(M,e),!S.ray.intersectSphere(f,d)))return;let w=S.ray.origin.distanceTo(d);for(let T=.08;T<w;T+=.08)if(S.ray.at(T,d),!r.gap(d.x,d.z,-1/0,d.y,.02))return;return u},()=>{x=performance.now(),p=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,g=t.tour.querySelector("noms-tour-soundtrack"),g?.setMemorialActive?.(!0),i.ambientPaused=!0,i.start(_)}),y(0),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},{signal:n}),n.addEventListener("abort",b,{once:!0}),{group:s,update(S){s.visible=S?.[0]>=.999&&e.position.distanceTo(Jr)<28,(!s.visible||e.position.distanceTo(Jr)>10)&&b()}}}var Zl=new C(-5.35,1.055,16.45),m0=.88,SM=1.68,f0=1.14,d0=.18;function g0(s){return Vn(s,Zl,m0,SM/2,-f0/2,f0/2)}function wM(s,e){s.name="Falling bread",s.position.copy(Zl),s.rotation.y=m0,s.translateZ(-d0),s.traverse(r=>{r.isMesh&&(r.material.toneMapped=!1)});let t=new Ct(2.55,1.95,8,8).rotateX(-Math.PI/2);t.translate(.08,0,d0-.09);let n=t.attributes.position,i=new C;s.updateMatrixWorld();for(let r=0;r<n.count;r++)i.fromBufferAttribute(n,r).applyMatrix4(s.matrixWorld),n.setY(r,bo(e,i.x,i.z)+.016-s.position.y);s.add(new Oe(t,x0(.48)))}function x0(s){return new gt({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:s}},vertexShader:`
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
      }`})}var Yl=Math.PI/2,Eo=4.3,b0=.36,p0=.36,{smoothstep:Jl}=de;function TM(s){if(s<2.2)return .115*Math.sin(Math.PI*s/2.2)**2*(1+.75*Math.sin(6*s));if(s<3.32)return .19*Jl(s,2.2,3.16);if(s<Eo)return .19+(Yl-.19)*((s-3.32)/(Eo-3.32))**2.35;let e=Math.min(1,(s-Eo)/b0);return Yl-.061*4*e*(1-e)}function AM(s){let e=s.sampleRate,t=s.createBuffer(1,Math.floor(e*.115),e),n=t.getChannelData(0),i=1-Math.exp(-2*Math.PI*40/e),r=0,a=0;for(let c=0;c<n.length;c++){let l=c/e,h=(d,m)=>Math.sin(2*Math.PI*d*l)*Math.exp(-m*l),u=.31*h(68,24)+.22*h(94,26),f=Jl(l,0,.003)*(u+.09*h(136,98));r+=i*(f-r),a+=i*(f-r-a),n[c]=1.22*(f-r-a)*(1-Jl(l,.084,.115))}let o=s.createBufferSource();return o.buffer=t,o.connect(s.destination),o.start(),o}function y0(s,e,t,n,i,r,a){let o=e.getObjectByName("SlicePivot"),c=new rt().setFromObject(o);c.max.z=c.max.y,wM(e,s),c.applyMatrix4(e.matrixWorld);let l=new Oe(new Ct,x0(.36));l.rotation.x=-Yl,e.add(l),e.visible=!1;let h={action:"nudge the bread",meshes:o.getObjectsByProperty("isMesh",!0)},u={action:"put the bread back up",meshes:h.meshes},f=!1,d=!1,m=!1,x,g,p;function y(w){o.rotation.x=w;let T=.46*Math.sin(w);l.position.set(0,0,(T-.08*Math.cos(w))/2),l.scale.set(.51,.215+T,1)}y(0);let b=new C;function _(w,T){if(!e.visible||d||t.position.distanceTo(e.position)>3.25)return;e.updateMatrixWorld(!0),w.setFromCamera(T,t);let E=f?w.ray.intersectBox(c,b):w.intersectObject(o)[0]?.point;if(!E||t.position.y<e.position.y)return;let v=E.distanceTo(w.ray.origin);for(let A=.08;A<v-.05;A+=.08)if(w.ray.at(A,b),!a.gap(b.x,b.z,-1/0,b.y,.02))return;return f?u:h}function S(w){let T=Math.max(0,(w-x)/1e3);return y(f?Yl*(1-Jl(T,0,p0)):TM(T)),!f&&!m&&T>=Eo&&(m=!0,g?.state==="running"&&(p=AM(g))),T>=(f?p0:Eo+b0)&&(d=!1,f=!f,r.stop(S)),!0}n.register(_,()=>{if(!f&&globalThis.AudioContext)try{g??=new AudioContext,g.resume().catch(()=>{})}catch{}d=!0,m=!1,x=performance.now(),globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(x=-1/0),r.start(S)});function M(){r.stop(S),p?.stop(),p=null,g?.close(),g=null,d=f=!1,y(0)}return document.addEventListener("visibilitychange",()=>{document.hidden&&M()},{signal:i}),i.addEventListener("abort",M,{once:!0}),{group:e,update(w){let T=w?.[0]>=.999&&t.position.distanceTo(e.position)<32;!T&&e.visible&&M(),e.visible=T}}}var si=de.smootherstep,wf=(s,e)=>1-si(Math.abs(s),0,e);function _0(s){let e=s.geometry,{position:t,_part:n}=e.attributes,i=[],r=new C,a=Math.cos(.09),o=Math.sin(.09);for(let h=0;h<t.count;h++){r.fromBufferAttribute(t,h);let u=r.x,f=r.y*a-r.z*o,d=r.z*a+r.y*o,m=n.getX(h),x=m===4?0:m?1:si(f+.53*d,.43,.585),g=m?0:si(u,.01,.087)*si(d,.02,.085)*(1-si(f,.205,.34)),p=m===4?1:(1-si(d,-.26,.14))*si(f,0,.28);i.push({x:u,y:f,z:d,part:m,neck:x,paw:g,hip:p})}let c=new Ye(new Float32Array(t.count*3),3);e.computeBoundingSphere(),e.boundingSphere.radius+=.2,e.setAttribute("position",c.setUsage(xt)),e.setAttribute("normal",new Ye(new Float32Array(t.count*3),3).setUsage(xt));let l="";return function({yaw:u=0,pitch:f=0,blink:d=0,ear:m=0,swish:x=0,sit:g=0,wash:p=0,tuck:y=0}={}){let b=[u,f,d,m,x,g,p,y].join(",");if(b===l)return;l=b;let _=Math.cos(u),S=Math.sin(u),M=Math.cos(f),w=Math.sin(f),T=Math.max(y,g),E=.42*x+.12*T,v=.45*T+.19*x,A=1.81*T-.16*g,U=Math.cos(A),O=Math.sin(A),I=Math.cos(E),F=Math.sin(E),N=Math.cos(v),L=Math.sin(v);for(let P=0;P<i.length;P++){let z=i[P],{x:q,y:V,z:H}=z;if(z.part===2){let G=V-.563;V-=d*G*.94,H+=d*(G*.14+2.7*G*G)}if(z.part===1){let G=(V-.618)*m*(q<.064?1:.28);q+=Math.sign(q-.064)*G*.44,H-=G*.6,V-=G*.28}if(z.part===4){let G=q+.082,ee=V-.386,oe=H+.353,K=G*N-ee*L,Y=G*L+ee*N,le=Y*O+oe*U;q=-.082+K*I+le*F,V=.386+Y*U-oe*O,H=-.353+le*I-K*F}if(z.neck){let G=q-.055,ee=V-.48,oe=H-.18,K=oe*M+ee*w;q+=z.neck*(G*(_-1)+K*S),V+=z.neck*(ee*(M-1)-oe*w),H+=z.neck*(K*_-G*S-oe)}if(V-=z.hip*g*.175,H+=z.hip*g*.08,z.paw&&p){let G=-1.96*p,ee=V-.244,oe=H-.137;q-=z.paw*.028*p,V+=z.paw*(ee*(Math.cos(G)-1)-oe*Math.sin(G)),H+=z.paw*(oe*(Math.cos(G)-1)+ee*Math.sin(G))}c.setXYZ(P,q,V*a+H*o,H*a-V*o)}c.needsUpdate=!0,e.computeVertexNormals()}}function v0(s,e,t){let n=si(t,.12,.78)*(1-si(t,3.8,4.5)),i=si(t,.76,1.2)*(1-si(t,3.05,3.53)),r=i?.5-.5*Math.cos(2*Math.PI*(t-1.2)/.6):0,a=s%4.7;return{yaw:(1-i)*de.clamp(Math.atan2(e.x,e.z),-.78,.78)+i*.2,pitch:(1-i)*de.clamp(-e.y*.6,-.36,.2)+i*(.28+.38*r),blink:Math.max(wf(s%3.6-1.15,.16),i*(.6+r*.4)),ear:wf(a-.55,.16)+.65*wf(a-.84,.13),swish:.55*Math.sin(s*2.7)+.26*Math.sin(s*4.3),sit:n,wash:i}}var Zr=Math.PI*2,Wn=de.smootherstep;function So(s){return(s-3.535)/.4}function Tf(s){let e=So(s);return e>29.5&&e<32?29.5:e}function wo(s,e){let t=de.euclideanModulo(s,2);if(t>=1.5)return 0;let n=t/1.5;return(Math.floor(s/2)%2?-1:1)*e*(Zr*n-.25*Math.sin(Zr*n))}var To=-1.48;function Ao(s,e,t,n){let i=Tf(t),r=de.euclideanModulo(i,1),a=Math.sin(Math.PI*r)**2,o=Wn(n-t,.45,1.7),c=Wn(t,0,.4)*o,l=Wn(i,16,24)*o,h=Wn(i,-1,0),u=i<0?2:i<16?3:i<40?4:5,f=i>=-8&&i<64?wo(i,u):0,d=(i-24)*Zr/16,m=Wn(i,24,28)*(1-Wn(i,32,35)),x=Wn(i,54,56)*(1-Wn(i,60,62)),g=Math.max(m,Wn(i,47,50)),p=i>=40&&i<48?Zr*Wn(i,41,44):0,y=1+2.35*x,b=2.05+.52*Math.cos(d*2)*(1-g)+.82*m-1.1*x;s.position.set(e.x+l*(1.45+1.25*Math.sin(d)*(1-g)),e.y+c*a*(.09+.16*h)+l*b,e.z+l*1.15*Math.sin(2*d)*(1-g)),s.rotation.set(c*(.16*Math.sin(Zr*r)+l*.18*Math.cos(d)),To+f,c*(.12*Math.sin(Math.PI*i)+l*.24*Math.sin(d))+p);let _=i<0?.22*Wn(i,-1,-.5)*(1-Wn(i,-.5,0)):0,S=c*(.09+.07*h)*Math.cos(Zr*r)+_;return s.scale.set(1+S*.55,1-S,1+S*.55).multiplyScalar(y),(1-l)*(1-.35*c*a)}var $r=Math.PI*2,qn=de.smootherstep,M0=[{beat:0,depth:.45,height:.24,width:.92},{beat:16,depth:1.1,height:.76,width:1.72}],Af=8;function E0(s,e,t,n=e.geometry){let i=Array.from({length:6},(x,g)=>({cue:24+8*Math.floor(g/2),heading:(g+Math.random()*.65)*$r/6,crossesPerch:g%3===2,speed:(.83+Math.random()*.72)*(g%2?-1:1),weave:.7+Math.random()*.6,phase:Math.random()*$r,height:1.4+Math.random()*1.6})),r=new at(n,e.material,M0.length*2+Af+i.length);r.name="Dancing tabbies",r.position.copy(t),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(xt),s.add(r);let a=new Ze,o=new C,c=new C,l=new C(0,1,0),h,u,f,d;function m(){let x=r.count;if(u&&x<14){let g=x<5?0:x<9?1:x<12?2:3,p=x-[0,5,9,12][g];c.set(1.65,.04+g*.69,(p-2+g/2)*1.02),a.position.lerp(c,u),a.rotation.set(0,-1.48+(1-u)*wo(h,1),0)}if(f){let g=qn(h,53,56),p=x*Math.PI+Math.floor(x/2)*$r/9+h*$r/8,y=1.85+.8*g,b=de.lerp(.1+.19*x,1.8+1.38*Math.cos(p+.5),g);c.set(1.45+y*Math.cos(p),b,y*Math.sin(p)),a.position.lerp(c,f)}a.scale.clampScalar(0,.78),d&&(c.copy(o),c.y+=.35,a.position.sub(c).applyAxisAngle(l,d*$r).multiplyScalar(1-d).add(c),a.scale.multiplyScalar(1-d)),a.updateMatrix(),r.setMatrixAt(r.count++,a.matrix)}return{mesh:r,update(x,g){h=Tf(x);let p=qn(g-x,.8,1.15);u=qn(h,24,28)*(1-qn(h,32,35)),f=Math.max(qn(h,16,20)*(1-qn(h,21,24)),qn(h,48,52)),d=1-qn(g-x,.8,2.8),o.subVectors(e.position,t),r.count=0;for(let{beat:y,depth:b,height:_,width:S}of M0){let M=qn(h-y,0,1.5)*p;if(M!==0)for(let w of[-1,1]){let T=Math.sin(h*Math.PI/4+S+w*.5);a.position.set(b+.18*T,_+.15*T,w*S).multiplyScalar(M).add(o),a.rotation.copy(e.rotation),a.rotation.z+=w*M*.16,a.scale.copy(e.scale).multiplyScalar(.82*M),m()}}for(let y=0;y<Af;y++){let b=y%2?16:8,_=qn(h-b,0,2)*p;if(!_)continue;let S=(y+.5)*$r/Af,M=h+y*.25,w=de.euclideanModulo(h-y*.5,4),T=w<1.6?Math.sin(Math.PI*w/1.6)**2:0,E=Math.sin(Math.PI*M)**2+3.6*T;a.position.set(2.15*Math.cos(S),-.08+.22*E,2.15*Math.sin(S)),a.rotation.set(0,-Math.PI/2-S+wo(M,1),.12*Math.sin(Math.PI*M)),a.scale.setScalar(.77*_),m()}for(let y of i){let b=h-y.cue,_=qn(b,0,2)*p;if(!_)continue;let S=b*y.speed/4,M=y.heading+S,w=2.45+.85*Math.sin(S*y.weave+y.phase),T=qn(b,0,4)*p;if(a.position.set(w*Math.cos(M),.1+T*(y.height+.75*Math.sin(1.7*S+y.phase)),w*Math.sin(M)),y.crossesPerch){let E=3.1*Math.cos(S),v=1.65*Math.sin(2*S);a.position.x=E*Math.cos(y.heading)-v*Math.sin(y.heading),a.position.z=E*Math.sin(y.heading)+v*Math.cos(y.heading)}a.rotation.set(.3*Math.sin(S),-M+wo(b+y.phase,2),.45*Math.cos(S+y.phase)),a.scale.setScalar(.84*_),m()}r.instanceMatrix.needsUpdate=!0},dispose(){r.removeFromParent(),r.dispose()}}}function S0(s,e){let t={beat:{value:0},focus:{value:new C},radius:{value:0}},n=new ei(new Float32Array(e*4),4),i=new ei(new Float32Array(e*2),2);n.setUsage(xt),i.setUsage(xt);function r(g,p,y,b,_){p.setAttribute("tint",n),p.setAttribute("cone",i);let S=new gt({uniforms:t,vertexShader:`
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
        }`,..._}),M=new at(p,S,e);return M.name=g,M.frustumCulled=!1,M.instanceMatrix.setUsage(xt),s.add(M),M}let a={transparent:!0,depthWrite:!1,blending:En},o=r("Spotlight cones",new mn(1,1,1,16),`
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
  `,{...a,side:Gt}),c=[[0,-.205],[.086,-.205],[.109,-.165],[.109,-.08],[.124,-.055],[.124,-.016],[.11,0],[.091,0],[.084,-.012],[0,-.012]],l=[[0,-.39],[.165,-.39],[.165,-.3],[.13,-.265],[.058,-.265],[.058,-.065],[0,-.065]],h=r("Moving spotlight heads",new Bn([...l,...c].map(([g,p])=>new ge(g,p)),20),`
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
  `,{side:bt}),u=new mt;u.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),u.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let f=r("Spotlight lens and spill",u,`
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
  `,{...a,side:bt,forceSinglePass:!0});h.instanceMatrix=f.instanceMatrix=o.instanceMatrix;let d=new Tt,m=new C(0,1,0),x=new Xe;return{set(g,p,y,b,_,S,M){d.setFromUnitVectors(m,y),x.makeRotationFromQuaternion(d).setPosition(p),o.setMatrixAt(g,x),n.setXYZW(g,b.r,b.g,b.b,_),i.setXY(g,S,M)},update(g,p,y,b){t.beat.value=g,t.focus.value.copy(y),t.radius.value=b,o.instanceMatrix.needsUpdate=n.needsUpdate=i.needsUpdate=!0,o.visible=h.visible=f.visible=p>.001},dispose(){for(let g of[o,h,f])g.removeFromParent(),g.geometry.dispose(),g.material.dispose(),g.dispose()}}}function RM(){let e=new Uint8Array(32768),t=73;for(let i=0;i<e.length;i++)t=Math.imul(1664525,t)+1013904223>>>0,e[i]=t>>>24;let n=new kn(e,128,128,kr);return n.wrapS=n.wrapT=Nn,n.magFilter=Nt,n.minFilter=gn,n.generateMipmaps=!0,n.needsUpdate=!0,n}function w0(){let s=RM(),e=()=>[new C,new C],t=new gt({uniforms:{beat:{value:0},density:{value:0},noiseMap:{value:s},lamps:{value:e()},axes:{value:e()},colors:{value:e()},focus:{value:new C},radius:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n=new at(new Ct,t,72);return n.name="Perch smoke jets",n.frustumCulled=!1,n.addEventListener("dispose",()=>s.dispose()),n}var T0=de.smootherstep;function A0(s){let e=new Le;s.add(e);let t={value:0},n={value:0};function i(v,A=!1){return new gt({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`,blending:A?Ii:En})}let r=new Oe(new yt(.5,48,32),i(`
    vec2 tile = v * vec2(36., 18.);
    vec2 cell = floor(tile);
    vec2 edge = abs(fract(tile) - 0.5);
    float glass = 1. - smoothstep(0.405,0.5,max(edge.x,edge.y));
    float phase = dot(cell, vec2(19.17,37.1));
    float glint = pow(max(0.,sin(phase + beat * 2.)), 18.);
    vec3 tint = 0.5 + 0.46*cos(cell.y*0.24+cell.x*0.48+beat*.37+vec3(0.,2.,4.));
    gl_FragColor = vec4(vec3(0.012,0.016,0.055) + glass*(tint*(0.18+0.44*cos(phase)*cos(phase))+glint), 1.);
  `,!0));r.name="Mirror ball",r.material.transparent=!1,r.material.depthWrite=!0;let a=new Oe(new mn(.009,.009,16,5),new je({color:6444408}));a.position.y=8,r.add(a),e.add(r);let o=new Oe(new Ct(13,13).rotateX(-Math.PI/2),i(`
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
  `));o.name="Sweeping lasers and bass rings",o.position.y=-.49;let c=new at(new Ct(1,1).rotateX(-Math.PI/2),i(`
    float d = length(v - 0.5) * 2.;
    gl_FragColor = vec4(.02,.012,.056, power*.68*(1.-smoothstep(.05,1.,d)));
  `,!0),19);c.name="Flying cat shadows",c.frustumCulled=!1,c.instanceMatrix.setUsage(xt),e.add(o,c);let l=new Xe,h=new C,u=new C,f=new Xe;function d(v,A,U){let O=U*(1+.18*A.y);f.makeScale(1.35*O,1,O),f.setPosition(A.x,-.5,A.z),c.setMatrixAt(v,f)}let m=new at(new Ct,new gt({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,blending:En,vertexShader:`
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
      }`}),49);m.name="Tabby flight glow",m.instanceMatrix.setUsage(xt),m.frustumCulled=!1,m.renderOrder=1,e.add(m);let x=new Ze,g=new C;function p(v,A,U){l.makeScale(U,U,U).setPosition(A),m.setMatrixAt(v,l)}function y(v,A,U,O,I){if(m.visible=O>0,!m.visible)return;let F=t.value,N=.5+.5*Math.cos(F*Math.PI*2);p(0,U,O*(2.25+.35*N)*I);for(let L=1;L<m.count;L++){let P=de.euclideanModulo(v+L*.619,.94),z=v-P;Ao(x,g,z,A);let q=L*2.4+z*1.8,V=(.36+P*.8)*x.scale.x;h.set(0,.37*x.scale.y,0).applyQuaternion(x.quaternion).add(x.position),h.x+=Math.cos(q)*V,h.z+=Math.sin(q)*V,h.y+=Math.sin(L*8.3)*V*.72-P*P*.9;let H=.17+.21*Math.sin(F*3+L)**4;p(L,h,H*O*Math.sin(Math.PI*P/.94)*Math.sqrt(x.scale.x))}m.instanceMatrix.needsUpdate=!0}let b=24,_=new mt,S=new Ye(new Float32Array(4*b*3),3),M=new Ye(new Float32Array(4*b*4),4),w=[];for(let v=0;v<2;v++)for(let A=0;A<b-1;A++){let U=(v*b+A)*2;w.push(U,U+1,U+2,U+1,U+3,U+2)}_.setAttribute("position",S.setUsage(xt)),_.setAttribute("color",M.setUsage(xt)),_.setIndex(w);let T=new Oe(_,new je({vertexColors:!0,side:bt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:En,toneMapped:!1}));T.name="Spin trails",T.frustumCulled=!1,e.add(T);let E=new C;return{update(v,A,U,O,I,F,N,L){let P=So(v);n.value=U,t.value=P,y(v,A,F,N,L),r.visible=P>-5&&P<64,r.position.set(2.2,4.38+1.05*N+7*(1-T0(P,-5,2)+T0(P,60,64)),0),r.rotation.y=P*.34,h.copy(O.position).sub(s.position),d(0,h,O.scale.x);for(let z=0;z<b;z++){let q=z/(b-1),V=(1-q)**1.4;Ao(x,g,Math.max(0,v-.11*q),A),x.updateMatrix();for(let H=0;H<2;H++)for(let G=0;G<2;G++){let ee=(H*b+z)*2+G;E.set(0,.36+(G-.5)*.068*V,H?.49:-.49).applyMatrix4(x.matrix),S.setXYZ(ee,E.x,E.y,E.z),M.setXYZW(ee,H?1:.05,H?.08:.85,1,V*U*.74)}}S.needsUpdate=M.needsUpdate=!0,c.count=I.count+1;for(let z=0;z<I.count;z++)I.getMatrixAt(z,l),h.setFromMatrixPosition(l),u.setFromMatrixScale(l),d(z+1,h,u.x);c.instanceMatrix.needsUpdate=!0},dispose(){m.dispose(),c.dispose(),e.traverse(v=>{v.geometry?.dispose(),v.material?.dispose()}),e.removeFromParent()}}}function R0(s,e,t,n){let i=new Le;i.name="Cat party lights",i.position.copy(t);let r=[["#ff3196","#26dbff"],["#8450ff","#23ffd2"],["#ff7833","#ff3eb9"],["#268fff","#cd53ff"]].map(O=>O.map(I=>new Ae(I))),a=new Ae,o=[new Ae,new Ae],c=[{x:.65,z:-2},{x:.65,z:2},{x:3.6,z:-3.5},{x:3.6,z:3.5},...Array.from({length:6},(O,I)=>({x:6.8-.3*Math.abs(I-2.5),z:(I-2.5)*1.75,bank:"fan"})),...Array.from({length:8},(O,I)=>({x:.4+1.65*Math.floor(I/2),z:(I%2?1:-1)*(3.5+.32*Math.floor(I/2)),bank:"wings"})),...Array.from({length:10},(O,I)=>{let F=(I+.25)*2*Math.PI/10;return{x:3.2*Math.cos(F),z:3.2*Math.sin(F),angle:F,bank:"ring"}})],l=new C,h=new C,u=S0(i,c.length),f=new Is(r[0][0],0,7);f.name="Tabby key light";let d=new Ae("#fff0d9"),m=w0(),x=m.material.uniforms;i.add(f,m),s.add(i);let g=A0(i),p=s.fog,y=p.clone();s.fog=y;let b=e.material.uniforms.top.value,_=e.material.uniforms.bottom.value,S=b.clone(),M=_.clone(),w=new Ae("#181b4c"),T=new Ae("#584479"),E=new C,v=new C,A=new C,U=new C;return{update(O,I,F,N){let L=So(O),P=de.smootherstep,z=P(O,0,1.6)*(1-P(O,I-2,I)),q=.5+.5*Math.cos(L*Math.PI*2),V=L*Math.PI/8,H=P(L,15,20)*P(I-O,.5,1.85);F.updateMatrix(),l.set(0,.37,0).applyMatrix4(F.matrix).sub(t);let G=(F.scale.x*2+F.scale.y)/3;h.copy(l).add(t).applyMatrix4(n.matrixWorldInverse),g.update(O,I,z,F,N,l,H,G),x.beat.value=L,x.density.value=z*(.48+.24*H),x.focus.value.copy(h),x.radius.value=.54*G,b.copy(S).lerp(w,z),_.copy(M).lerp(T,z),y.color.copy(p.color).lerp(T,z),y.near=de.lerp(p.near,.75,z),y.far=de.lerp(p.far,22,z);let ee=Math.max(0,L)/8+Math.max(0,L-40)/8,oe=Math.floor(ee)%r.length;for(let ie=0;ie<2;ie++)o[ie].lerpColors(r[oe][ie],r[(oe+1)%r.length][ie],P(ee%1,.72,1));let K=P(L,28,29.5)*(1-P(L,32,33)),le=-.6+P(z,0,.42)*.44;c.forEach(({x:ie,z:ae,bank:pe,angle:Re},be)=>{let X=Math.sign(ae);U.set(ie,le,ae),a.copy(o[ae<0?0:1]);let D,J,se;if(pe==="fan"){let Z=.09+.1*H+.07*Math.sin(V),te=.5+.5*Math.cos(L*Math.PI/2-Math.abs(ae)*1.15);E.set(-.12,1,ae*Z+.38*Math.sin(V+.3*ae)*(1-K)),a.lerp(o[ae<0?1:0],.26*te),D=(.38+.52*H+.34*te)*(1-.5*K),J=9.5,se=1.6+.5*q}else if(pe==="ring"){let Z=.5+.5*Math.cos(Re*2-V*4),te=Re+.65*Math.sin(V+Re);E.set(.67*Math.cos(te),1,.67*Math.sin(te)),D=(.19+.58*Z)*(1-.64*K),J=2.35+2.1*Z,se=.64}else if(pe==="wings"){let Z=Math.floor((be-10)/2),te=Math.cos(V*2-Z*Math.PI/3);E.set(.13+.24*Math.sin(V-Z),1,-X*(.79+.67*te-.54*K)),D=(.3+.52*H+.18*q)*(1-.58*K),J=8.6,se=1.02+.13*te}else{let Z=be<2;E.set(Z?.33:-.19,1,-X*(.29+.56*Math.sin(V+(Z?0:Math.PI)))),D=.88+.25*q,J=7.45,se=Z?1.47:1.86,Z&&(v.subVectors(l,U),J=de.lerp(J,v.length()*1.52,H),se=de.lerp(se,.6+G*.18,H),E.normalize().lerp(v.normalize(),H),a.lerp(r[0][be],H),D+=.56*H)}if(E.normalize(),u.set(be,U,E,a,z*D,J,se),be===2||be===3){let Z=be-2;x.lamps.value[Z].copy(U),x.axes.value[Z].copy(E),x.colors.value[Z].set(a.r,a.g,a.b).multiplyScalar(D)}}),u.update(L,z,h,.54*G),A.copy(n.position).sub(t).sub(l).normalize(),f.position.copy(l).addScaledVector(A,1.15*G),f.position.y+=.65*G,f.distance=4.5*G,f.color.lerpColors(o[0],o[1],.5+.5*Math.sin(V)).lerp(d,.34+.5*H),f.intensity=z*G*G*(6+1.3*q+1.5*H)},dispose(){b.copy(S),_.copy(M),s.fog=p,g.dispose(),i.removeFromParent(),u.dispose(),m.dispose(),m.geometry.dispose(),m.material.dispose(),f.dispose()}}}function CM(){let s=new Ct(.96,.72,40,32),e=s.getAttribute("position"),t=[];for(let i=0;i<e.count;i++){let r=e.getX(i),a=-e.getY(i),o=Math.min(.254+.067*r-.065*a,.244-.186*r-.071*a);e.setXYZ(i,r,o+.005,a);let c=Math.max(0,1-(r/.48)**2-(a/.36)**2),l=0;for(let[h,u]of[[-.16,.13],[-.2,-.05],[.25,.03],[.3,-.18]])l=Math.max(l,Math.exp(-(((r-h)/.071)**2+((a-u)/.059)**2)));t.push(.035,.027,.022,Math.min(.78,.29*c**1.5+.5*l))}s.setAttribute("color",new Ye(t,4));let n=new Oe(s,new je({vertexColors:!0,transparent:!0,depthWrite:!1}));return n.position.set(-15.1,0,42.51),n}function C0(s,e,t,n,i,r,a,o){a.position.set(-15.1,.208,42.51),a.rotation.y=To;let c=CM();a.visible=c.visible=!1,s.add(a,c);let{tour:l}=t,h=new Audio;h.preload="auto",h.src=l.dataset.catPetUrl;let u=a.position.clone(),f=0,d=null,m=new C,x=new AbortController,g=!1,p=0,y=null,b=_0(a);b();let _,S=-1/0,M=new C,w=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function T(){if(_=null,g||!a.visible||document.hidden||w())return;let F=performance.now()/1e3;M.copy(u).project(e),!(Math.abs(M.x)>1.3||Math.abs(M.y)>1.3||M.z>1||e.position.distanceToSquared(u)>64)&&(M.copy(e.position),a.worldToLocal(M),M.y-=.55,b(v0(F,M.normalize(),F-S)),i(),_=setTimeout(T,F-S<4.5?40:80))}function E(){!g&&!_&&a.visible&&!w()&&(_=setTimeout(T,70))}let v={action:"pet the cat",meshes:[a]};function A(F,N){if(g||!a.visible||e.position.distanceTo(a.position)>5.5)return!1;F.setFromCamera(N,e),a.updateMatrixWorld(!0);let L=F.intersectObject(a,!1)[0];if(!L)return!1;for(let P=.1;P<L.distance;P+=.12)if(F.ray.at(P,m),!n.gap(m.x,m.z,-1/0,m.y,.025))return!1;return v}function U(){clearTimeout(_),_=null,cancelAnimationFrame(p),p=0,g=!1,y?.(),y=null,b(),a.position.copy(u),a.rotation.set(0,To,0),a.scale.setScalar(1),c.material.opacity=1,t.refresh(!1)}function O(){let F=new Audio;d=F;let N=l.querySelector("noms-tour-soundtrack audio"),L=w(),P=null,z=null,q=!1;function V(G){d===F&&(G&&(f=2),U(),!G&&!L&&(S=performance.now()/1e3),E(),i())}function H(){let G=F.currentTime,ee=Number.isFinite(F.duration)?F.duration:30;b({tuck:de.smootherstep(Math.min(G,ee-G),0,.33)}),c.material.opacity=Ao(a,u,G,ee),z.update(G,ee),P.update(G,ee,a,z.mesh),i(),p=requestAnimationFrame(H)}F.onplaying=()=>{N&&!N.muted&&(N.muted=!0,q=!0),!L&&!p&&(z=E0(s,a,u,o),P=R0(s,r,u,e),H())},F.onended=()=>V(!1),F.onerror=()=>V(!0),y=()=>{d=null,P?.dispose(),z?.dispose(),F.onplaying=F.onended=F.onerror=null,F.pause(),F.removeAttribute("src"),F.load(),q&&(N.muted=!1)},F.src=l.dataset.catSongUrl,F.play().catch(()=>V(!0))}function I(){if(g||!a.visible)return;if(clearTimeout(_),_=null,S=-1/0,b(),g=!0,f++,f===3){f=0,O();return}let F=f===2,N=w(),L=h,P,z=2.014;function q(){y!==K||P!==void 0||(clearTimeout(le),Number.isFinite(L.duration)&&L.duration>0&&(z=L.duration),P=performance.now()-L.currentTime*1e3,p=requestAnimationFrame(Y))}function V(){y!==K||P!==void 0||(L.pause(),q())}let H=r.material.uniforms.top.value,G=r.material.uniforms.bottom.value,ee=[H.clone(),G.clone(),s.fog.color.clone()],oe=new Ae("#583d96");function K(){clearTimeout(le),L.onplaying=L.onerror=null,L.pause(),L.currentTime=0,H.copy(ee[0]),G.copy(ee[1]),s.fog.color.copy(ee[2])}function Y(ie){let ae=Math.max(0,(ie-P)/1e3);if(ae>=z)U(),E();else{if(!N){let pe=8*ae/z,Re=de.smootherstep,be=Math.sin(Math.min(1,pe)*Math.PI)**2;b({tuck:Re(Math.min(pe,8-pe),0,1.2)});let X=Re(pe,.72,7.5),D=F?Math.max(0,1-((pe-4)/2.2)**2):0;if(a.rotation.y=To+Math.PI*2*(F?-8:3)*X,a.scale.set(1+.09*be,1-.23*be,1+.09*be),a.position.y=u.y+D*.55,c.material.opacity=1-.65*D,F){let J=.6*(1-Re(Math.abs(pe-4),0,.96));H.copy(ee[0]).lerp(oe,J),G.copy(ee[1]).lerp(oe,J),s.fog.color.copy(ee[2]).lerp(oe,J)}}p=requestAnimationFrame(Y)}i()}y=K;let le=setTimeout(V,3e3);L.onplaying=q,L.onerror=V,L.error&&L.load(),L.play().catch(V)}return t.register(A,I),document.addEventListener("visibilitychange",()=>{document.hidden?(t.cancel(),U()):a.visible&&(E(),i())},{signal:x.signal,capture:!0}),{update(F){a.visible=c.visible=(F?.[0]??0)>=.999,a.visible?E():(clearTimeout(_),_=null,S=-1/0,t.cancel(),g&&U())},dispose(){x.abort(),o?.dispose(),U(),h.removeAttribute("src"),h.load(),a.material.map.source.data?.close?.(),a.material.map.dispose();for(let F of[a,c])F.removeFromParent(),F.geometry.dispose(),F.material.dispose()}}}var P0=3.5;function Qr(s,e,t,n,{prefix:i,directory:r,props:a,bonus:o}){let{tour:c,surface:l}=t,h=c?.querySelector("#explore-reaction-status"),u=c?.dataset[r];if(!l||!u)return;let f=o.trigger?[...a,o.trigger]:a,d=new rt;for(let N of f)for(let L of N.regions)d.union(L);let m=[];for(let N of s)N.traverse(L=>{L.isMesh&&L.userData.name?.startsWith(i)&&m.push(L)});let x=f.flatMap(N=>{let L={...N,trigger:N===o.trigger,action:N.action??"inspect the "+N.label.toLowerCase(),meshes:m.filter(P=>P.userData.name.startsWith(i+N.batch))};return N.separate?N.regions.map(P=>({...L,regions:[P]})):[L]}),g=new Set,p=!1,y=null,b=!1,_=!1,S,M,w=()=>g.size===a.length&&!b;function T(){o.reveal&&(p&&w()&&!n.aborted&&!document.hidden?M??=o.reveal(m):M&&(M(),M=null))}function E(N,L){if(!p||document.hidden||d.distanceToPoint(e.position)>P0||(N.setFromCamera(L,e),!x.some(z=>z.regions.some(q=>N.ray.intersectsBox(q)))))return;N.far=P0;let P=N.intersectObjects(m,!1)[0];if(P)return x.find(z=>(!z.trigger||w())&&z.meshes.includes(P.object)&&z.regions.some(q=>q.containsPoint(P.point)))}let v=new Ls,A=new C;function U(){return o.focus?(A.copy(o.focus).project(e),Math.abs(A.x)<.85&&Math.abs(A.y)<.85&&Math.abs(A.z)<1&&E(v,A)?.id===o.subject):!0}function O(){if(t.cancel(),!y)return;let N=y;y=null,_=!1,h&&(h.textContent=""),S?.(),S=null,o.trigger&&(b=!1),T(),N.onplaying=N.onended=N.onerror=null,N.pause(),N.removeAttribute("src"),N.load(),t.refresh()}function I(N){_=!1;let L=y,P=()=>{y===L&&O()};L.onerror=P,L.onplaying=()=>{if(N===o){if(b)return;b=!0,T(),S=o.animate?.(m,L),h&&(h.textContent=N.label)}else g.add(N.id),T(),h&&(h.textContent=o.trigger&&w()?o.hint:`${N.label} \xB7 ${g.size}/${a.length} found`)},L.onended=()=>{if(o.trigger&&N===o&&g.clear(),o.trigger||!w())return O();if(U())return I(o);_=!0,h&&(h.textContent=o.hint)},L.src=u+"/"+N.id+".mp3",L.play().catch(P)}function F(N){y&&!_||(y??=new Audio,y.volume=.35,I(N.trigger||w()&&N.id===o.subject?o:N))}return t.register((N,L)=>!y&&E(N,L),F),document.addEventListener("visibilitychange",()=>{document.hidden&&O(),T()},{signal:n}),n.addEventListener("abort",()=>{O(),T()},{once:!0}),{update(N){let L=(N?.[0]??0)>=.999;p=L,y&&(!L||o.trigger&&d.distanceToPoint(e.position)>6)&&O(),T(),_&&(d.distanceToPoint(e.position)>6?O():U()&&I(o))}}}var Xs=(s,e)=>new rt(new C(...s),new C(...e)),Rf="Sandwich and kimchi",Cf=Xs([-21.06,.88,27.68],[-20.86,.99,28.14]),PM=[{id:"sandwich",label:"Grilled cheese",batch:Rf,regions:[Cf]},{id:"kimchi",label:"Kimchi bowl",batch:Rf,regions:[Xs([-20.95,.82,27.41],[-20.71,1.02,27.65])]},{id:"cheese",label:"Romano & Asiago",action:"inspect the cheese",batch:"Prep island",separate:!0,regions:[Xs([-21.31,.825,27.29],[-21,.92,27.56]),Xs([-20.859,.871,28.038],[-20.725,.895,28.233])]},{id:"pan",label:"Cast-iron skillet",batch:"Fireplace",regions:[Xs([-17.69,.33,29.84],[-17.29,.39,30.24]),Xs([-17.82,.35,29.69],[-17.59,.43,29.94])]},{id:"fireplace",label:"Open fire",action:"inspect the fireplace",batch:"Fireplace",regions:[Xs([-18.29,-.08,29.69],[-16.31,2.67,30.75])]}];function IM(s,e,t){if(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let n=Cf.getCenter(new C),i=new C,r=[];for(let c of s){if(!c.userData.name.startsWith("Unmelted \xB7 "+Rf))continue;let l=c.geometry.attributes.position,h=[];for(let u=0;u<l.count;u++)Cf.containsPoint(i.fromBufferAttribute(l,u))&&h.push(u);r.push({position:l,indices:h,rest:l.array.slice()})}let a;function o(){let c=Math.min(1,e.currentTime/e.duration),l=de.smootherstep(Math.min(c,1-c),0,.23),h=2*Math.PI*de.smootherstep(c,.08,.92),u=l*(.42+.025*Math.sin(6*Math.PI*c)),f=Math.cos(h),d=Math.sin(h);for(let{position:m,indices:x,rest:g}of r){for(let p of x){let y=g[3*p]-n.x,b=g[3*p+2]-n.z;m.setXYZ(p,n.x+y*f+b*d,g[3*p+1]+u,n.z+b*f-y*d)}m.needsUpdate=!0}t(),a=requestAnimationFrame(o)}return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a);for(let{position:c,rest:l}of r)c.copyArray(l),c.needsUpdate=!0;t()}}function I0(s,e,t,n,i){return Qr(s,e,t,n,{prefix:"Unmelted \xB7 ",directory:"unmeltedReactions",props:PM,bonus:{id:"bonus",label:"Bonus \xB7 Still unmelted",hint:"5/5 found \xB7 Look at the sandwich",subject:"sandwich",focus:new C(-20.97,.94,28.035),animate:(r,a)=>IM(r,a,i)}})}var D0=(s,e,t)=>new C(31.31+e,.165+t,23.24+s),Xn=(s,e)=>new rt(D0(...s),D0(...e)),DM=[{id:"pan",batch:"Chilli jam and prep",label:"Frying pan",regions:[Xn([-.16,-.46,.975],[.3,0,1.1]),Xn([-.3,-.11,1.02],[-.04,.22,1.18])]},{id:"oil",batch:"Chilli jam and prep",label:"Olive oil",regions:[Xn([.635,.03,.9],[.8,.21,1.26])]},{id:"onions",batch:"Chilli jam and prep",label:"Spring onions",regions:[Xn([-1.02,-.39,.958],[-.74,-.23,1]),Xn([-1.09,-.23,.958],[-.8,-.13,.98])]},{id:"packet",batch:"Chilli jam and prep",label:"Packet rice",regions:[Xn([-.765,-.04,.9],[-.53,.11,1.2])]},{id:"jam",batch:"Chilli jam and prep",label:"Chilli jam",regions:[Xn([.7,-.51,.9],[.94,-.29,1.27]),Xn([.89,-.52,.9],[1.03,-.36,.95])]},{id:"carton",batch:"Chilli jam and prep",label:"Tofu carton",regions:[Xn([1.02,-.7,.9],[1.22,-.54,1.12])]},{id:"tofu",batch:"Chilli jam and prep",label:"Broken tofu",regions:[Xn([-1.26,-.39,.958],[-1.03,-.23,1.06])]},{id:"rice",batch:"Bowl flip",label:"Fried rice",regions:[Xn([-1.23,-.85,.9],[-.82,-.45,1.05])]},{id:"mug",batch:"Counter ceramics",label:"Haiyaa mug",action:"inspect the Haiyaa mug",regions:[Xn([-1.25,1.61,.9],[-.99,1.83,1.09])]}],LM={id:"bonus",label:"Bonus \xB7 A free wok"};function L0(s,e,t,n){return Qr(s,e,t,n,{prefix:"Chilli Jam \xB7 ",directory:"chilliJamReactions",props:DM,bonus:LM})}var Gi=de.smootherstep,$l=Math.PI*2;function F0(s,e){let n=new Uint8Array(65536);for(let a=0;a<16384;a++){let o=(a%128+.5)/128*2-1,c=(Math.floor(a/128)+.5)/128*2-1,l=Math.hypot(o,c),h=Math.cos(10*Math.atan2(c,o))**8,u=(1-Gi(l,.03,1))*(.34+.48*h)+.48*Math.exp(-l*11);n.set([255,165,38,Math.min(255,u*255)],a*4)}let i=new kn(n,128,128);i.magFilter=i.minFilter=Nt,i.needsUpdate=!0;let r=new Da(new wr({map:i,blending:En,depthWrite:!1,toneMapped:!1}));return r.position.copy(e),r.scale.setScalar(1.25),s.add(r),{sprite:r,dispose(){r.removeFromParent(),r.material.dispose(),i.dispose()}}}function U0(s,e,t,n){let i,r;return{reveal(a){let o=F0(s,e.getCenter(new C));n(),i??=FM(a);let c;function l(){r=i.next().value,r||(c=setTimeout(l,0))}return r||(c=setTimeout(l,0)),()=>{clearTimeout(c),o.dispose(),n()}},animate(a,o){for(;!r;)r=i.next().value;return OM(s,a,e,t,o,n,r)}}}var Ro=.223,N0=.088,O0=4.31;function*FM(s){let a=new Float32Array(105600),o=d=>Math.floor((d-89)*40),c=d=>Math.floor((d- -44)*40),l=new C,h=new C,u=new C,f=0;for(let{geometry:d}of s){let{index:m,attributes:{position:x}}=d;for(let g=0;g<m.count;g+=3){if(++f%4096===0&&(yield),l.fromBufferAttribute(x,m.getX(g)),h.fromBufferAttribute(x,m.getX(g+1)),u.fromBufferAttribute(x,m.getX(g+2)),Math.min(l.y,h.y,u.y)>O0)continue;let p=Math.max(l.y,h.y,u.y),y=Math.max(0,o(Math.min(l.x,h.x,u.x))),b=Math.min(239,o(Math.max(l.x,h.x,u.x))),_=Math.max(0,c(Math.min(l.z,h.z,u.z))),S=Math.min(439,c(Math.max(l.z,h.z,u.z)));for(let M=_;M<=S;M++)for(let w=M*240+y;w<=M*240+b;w++)p>a[w]&&(a[w]=p)}}return(d,m,x)=>{let g=o(d-x),p=o(d+x),y=c(m-x),b=c(m+x),_=1/0,S=0;for(let M=y;M<=b;M++)for(let w=M*240+g;w<=M*240+p;w++)_=Math.min(_,a[w]),S=Math.max(S,a[w]);if(S-_<.004&&_>=1.24&&S<2.4)return S}}function UM(s,e){let t=[];function n(i,r,a,o,c,l,h,u=!1){for(let f=0;f<c;f++)t.push({x:i,base:r+f*2*N0*o,z:a,scale:o,pop:u,start:l+f*h,yaw:Math.random()*$l,spin:(Math.random()<.5?-1:1)*$l})}for(let i=0;i<6;i++){let r=$l*i/6;n(e.x+.13*Math.cos(r),2.51,e.z+.13*Math.sin(r),.28,1,1.45+i*.16,0,!0)}for(let i=91.42;i<93.58;i+=.29)for(let r=-36.24;r<-34.35;r+=.29){if(Math.hypot(i-e.x,r-e.z)<Ro*(1.68+.63))continue;let a=s(i,r,Ro*.63);a!==void 0&&n(i,a,r,.63,4+Math.floor(Math.random()*5),2.4+Math.random()*1.5,.72)}for(let i=89.86;i<93.5;i+=.29)for(let r=-43.3;r<-37;r+=.29){let a=s(i,r,Ro*.63);a<1.3&&n(i,a,r,.63,3,3+Math.random()*4,.95)}for(let i=91.1;i<92.04;i+=.184)for(let r=-41.98;r<-38.99;r+=.184){let a=s(i,r,Ro*.4);a>=2.16&&n(i,a,r,.4,4,1.35+Math.random()*1.5,.72,!0)}return t.sort((i,r)=>i.start-r.start)}function NM(s,e,t,n){let{position:i}=s.geometry.attributes,r=new C,a=new Set;for(let f=0;f<i.count;f++)e.containsPoint(r.fromBufferAttribute(i,f))&&a.add(f);if(!a.size)return;let o=s.geometry.clone(),c=[],l=o.index;for(let f=0;f<l.count;f+=3){let d=l.getX(f),m=l.getX(f+1),x=l.getX(f+2);a.has(d)&&a.has(m)&&a.has(x)&&c.push(d,m,x)}o.setIndex(c),o.translate(-t.x,-t.y,-t.z);let h=new at(o,s.material,n.length);if(h.frustumCulled=!1,h.instanceMatrix.setUsage(xt),o.attributes.color){let f=[16737860,16773835,6549418,16755554].map(d=>new Ae(d));n.forEach((d,m)=>h.setColorAt(m,f[m%f.length]))}let u=i.array.slice();return{batch:h,moveOriginal(f){for(let d of a)r.fromArray(u,d*3).sub(t).applyMatrix4(f),i.setXYZ(d,r.x,r.y,r.z);i.needsUpdate=!0},dispose(){i.copyArray(u),i.needsUpdate=!0,h.removeFromParent(),h.dispose(),o.dispose()}}}function OM(s,e,t,n,i,r,a){let o=t.getCenter(new C),c=F0(s,o),l=UM(a,o),h=e.filter(x=>x.userData.name.startsWith("Stock Pot \xB7 Stockroom")).map(x=>NM(x,t,o,l)).filter(Boolean);for(let x of h)s.add(x.batch);let u=new Ze,f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,d;function m(){let x=f?9.9:i.currentTime,g=f?.75:Gi(x,0,1.45)*(1-Gi(x,9.8,11.65));u.position.copy(o),u.position.y+=g*(.35+.035*Math.sin(x*4)),u.rotation.set(0,f?0:$l*3*Gi(x,0,11.65),0),u.scale.setScalar(1+.68*g),u.updateMatrix();for(let y of h)y.moveOriginal(u.matrix);c.sprite.position.copy(u.position),c.sprite.material.rotation=x*.38,c.sprite.scale.setScalar(1.25+.65*g);let p=0;for(let y of l){let b=x-y.start;if(b<0)break;let _=y.base>=2.5,S=_&&!f?1-Gi(x,9,9.8):1-Gi(x,10,11.9),M=y.base+N0*y.scale,w=O0-Ro*y.scale-M,T=y.pop?.54:Math.sqrt(2*w/9.81),E=Math.min(1,b/T),v=de.clamp((b-T)/.16,0,1),A=y.pop?(_?.09:.31)*4*E*(1-E):w*(1-E*E);u.position.set(y.x,M+A+.06*4*v*(1-v),y.z);let U=y.pop?0:y.spin*(1-Gi(E,0,.84));u.rotation.set(U,y.yaw+E*y.spin,0);let O=Gi(u.position.distanceToSquared(n.position),.09,.4);u.scale.setScalar(y.scale*Gi(b,0,.12)*S*O),u.updateMatrix();for(let I of h)I.batch.setMatrixAt(p,u.matrix);p++}for(let{batch:y}of h)y.count=p,y.instanceMatrix.needsUpdate=!0;r(),f||(d=requestAnimationFrame(m))}return m(),()=>{d&&cancelAnimationFrame(d);for(let x of h)x.dispose();c.dispose(),r()}}var k0=(s,e,t)=>new C(88.25+e,1.25+t,s-44.5),js=(s,e)=>new rt(k0(...s),k0(...e)),kM=[{id:"pot",label:"Beef stock pot",action:"add a stock pot",batch:"Island",separate:!0,regions:[js([4.13,2.95,.921],[4.4,3.23,1.125]),js([3.98,3.45,.921],[4.32,3.57,1.13])]},{id:"salt",label:"Salt mill",action:"season with salt",batch:"Studio",regions:[js([3.9,5.59,.921],[4.06,5.75,1.3])]},{id:"pan",label:"Peppercorn sauce",action:"taste the sauce",batch:"Island",regions:[js([4.46,2.94,1.014],[4.88,3.36,1.13]),js([4.82,3.21,1.07],[5.27,3.49,1.2])]},{id:"stockroom",label:"Emergency supplies",action:"check the inventory",batch:"Stockroom",regions:[js([8.6,5.44,.22],[10.2,5.92,2.45])]}],B0=js([9.28,3.62,1.252],[9.64,3.9,1.44]);function z0(s,e,t,n,i){let r=s[1],a=B0.clone();return a.min.y+=.009,Qr(s,e,t,n,{prefix:"Stock Pot \xB7 ",directory:"stockPotReactions",props:kM,bonus:{id:"bonus",label:"Stock Pot Apocalypse",hint:"4/4 found \xB7 Find the golden pot in the stockroom",trigger:{action:"add one more stock pot",batch:"Stockroom",regions:[a]},...U0(r,B0,e,i)}})}function V0(s){let e=new Le;e.position.set(16,2.32625,-84.3),e.rotation.y=-Math.PI/2,s.add(e);let t=new Le;t.userData.name="Ham & Cheese \xB7 Sleeve",t.position.set(.56,0,-.415),t.rotation.y=.28;let n=zM();n.name="Knit",n.position.y=.0606,n.rotation.z=-Math.PI/2,t.add(n),e.add(t);let i=H0(.25,.085);i.name="Sleeve shadow",i.position.copy(t.position),i.rotation.y=t.rotation.y,e.add(i);let r=new Le;r.userData.name="Ham & Cheese \xB7 Hole",r.position.set(.149,0,.118);let a=VM();a.name="Sausage",a.position.y=.113,r.add(HM(),a),e.add(r);let o=H0(.164,.164);o.position.copy(r.position),e.add(o),e.updateWorldMatrix(!0,!0)}function H0(s,e){let t=new sn(1,32);t.rotateX(-Math.PI/2),t.scale(s,1,e),t.translate(0,.001,0);let n=new Float32Array(t.attributes.position.count*4);n[3]=.62,t.setAttribute("color",new At(n,4));let i=new Oe(t,new je({transparent:!0,vertexColors:!0,depthWrite:!1,toneMapped:!1}));return i.raycast=()=>{},i}function Pf(s,e,t,n=null){let i=new Bn(s.map(([l,h])=>new ge(h,l)),e),{position:r,normal:a,uv:o}=i.attributes,c=[];for(let l=0;l<r.count;l++){let h=l%s.length,u=o.getX(l)*Math.PI*2,f=.77+.2*a.getY(l)+.17*Math.cos(u+.65),d=t(h,u,r,o,l);c.push(d.r*f,d.g*f,d.b*f)}return i.setAttribute("color",new Ye(c,3)),i.computeBoundingSphere(),new Oe(i,new je({vertexColors:!0,toneMapped:!1,map:n}))}function BM(){let t=new Uint8Array(262144),n=new Ae(1480029),i=new Ae(16774103),r=new Ae(15350085);for(let o=0;o<256;o++)for(let c=0;c<256;c++){let l=Math.floor(o/8),h=Math.floor(c/8),u=Math.abs((c%8+.5)/8-.5),f=(o%8+.5)/8,d=l<5?u*2:(f-u*1.45+1)%1,m=.57+.43*Math.sin(Math.PI*d),x=l<11?n:l<21?i:r;(l===6||l===25)&&(x=i);let g=Math.abs(l-16)+Math.abs(h%8-4);(g===3||g===0)&&(x=h%16<8?r:n);let p=(o*256+c)*4;t[p]=x.r*m*255,t[p+1]=x.g*m*255,t[p+2]=x.b*m*255,t[p+3]=255}let a=new kn(t,256,256);return a.generateMipmaps=!0,a.minFilter=gn,a.magFilter=Nt,a.wrapS=Nn,a.needsUpdate=!0,a}function zM(){return Pf([[-.105,0],[-.106,.043],[-.174,.045],[-.18,.05],[-.18,.059],[-.173,.064],[-.129,.064],[-.123,.06],[-.122,.054],[-.09,.056],[-.025,.053],[.025,.054],[.08,.053],[.12,.051],[.147,.045],[.165,.032],[.174,.018],[.177,0]],48,(e,t,n,i,r)=>{let a=n.getY(r);i.setY(r,(a+.18)/.358);let o=.002*Math.cos(94*a+Math.cos(t)*1.5);return n.setX(r,n.getX(r)+o*Math.sin(t)+.008*Math.sin(a*13)),new Ae().setScalar(e<3?.2:.98+46*o)},BM())}function HM(){let s=[[0,.119,6960414],[.008,.128,9850918],[.018,.13,12480561],[.022,.13,7615511],[.025,.13,14719302],[.087,.13,13007937],[.09,.13,7943957],[.094,.13,16104305],[.102,.126,15112014],[.105,.12,16039801],[.105,.071,13993278],[.101,.066,9258012],[.087,.064,6170902],[.024,.064,2494219],[.006,.057,1247494],[.006,0,1050117]];return Pf(s,64,(e,t)=>new Ae(s[e][2]).multiplyScalar(.94+.09*Math.sin(23*t+.4*Math.sin(e))))}function VM(){let s=[[-.106,0],[-.103,.008],[-.098,.005],[-.094,.016],[-.087,.028],[-.078,.035]];for(let e=-16;e<=16;e++)s.push([e*.0045,.038]);for(let e=5;e>=0;e--)s.push([-s[e][0],s[e][1]]);return Pf(s,32,(e,t,n,i,r)=>{let a=n.getY(r),o=.023*(1-(a/.105)**2)-.011;n.setX(r,n.getX(r)+o);let c=Math.cos(175*a+2*Math.sin(t)),l=new Ae(Math.abs(a)>.095?9779238:15562808);Math.abs(a)<.072&&c>.45&&l.lerp(new Ae(6365971),(c-.45)*1.65);let h=Math.max(0,Math.cos(t+.46))**54;return l.multiplyScalar(.95+.08*Math.cos(e*6+t*8)).addScalar(.15*h)})}var W0={prefix:"Ham & Cheese \xB7 ",install:V0,props:[{name:"Ham",movingPart:"Diced ham",action:"add ham to the pasta",audio:"grandmotherWheelsUrl",label:"If my grandmother had wheels\u2026",animate:WM},{name:"Sleeve",action:"inspect the knitted sleeve",label:"The Naked Chef \xB7 National Television Awards, 2011",audio:"knittedSleeveUrl",animate:qM},{name:"Hole",action:"pop the sausage out",label:"Sausage in the hole!",audio:"sausageInAHoleUrl",animate:XM}]},as=de.smootherstep,GM=new C(15.98,2.376,-83.78),G0=.55;function WM({pivot:s,origin:e,movingMeshes:t}){if(!s)return;let n=t.map(a=>{let o=a.geometry.attributes.position,c=new Float32Array(o.count),l=new Float32Array(o.count);for(let h=0;h<o.count;h++){c[h]=o.getY(h);let u=o.getX(h)-e.x,f=o.getZ(h)-e.z;l[h]=3.2*G0*(u*u+f*f)}return{vertices:o,heights:c,drop:l}}),i=0;function r(a){if(i!==a){i=a;for(let{vertices:o,heights:c,drop:l}of n){for(let h=0;h<o.count;h++)o.setY(h,c[h]-a*l[h]);o.needsUpdate=!0}}}return{draw(a,o){let c=Math.min(1,o/.85);return s.position.lerpVectors(e,GM,c),s.position.y+=1.2*c*(1-c),s.scale.setScalar(de.lerp(1,G0,as(c,0,1))),r(as(c,.78,1)),s.rotation.y=.55*Math.sin(Math.PI*c),c===1},finish(){r(0),s.position.copy(e),s.scale.setScalar(1),s.rotation.y=0}}}function qM({node:s}){let e=s.getObjectByName("Knit"),t=e.position.y,n=e.rotation.z,i=s.parent.getObjectByName("Sleeve shadow");return{draw(r){let a=as(r,.03,.26)-as(r,.84,1),o=as(r,.61,.76)-as(r,.8,.9);e.position.y=t+.2*a+.05*Math.sin(Math.PI*a)-.044*o,i.material.opacity=1-.8*a,e.rotation.x=.52*o,e.rotation.y=2*Math.PI*as(r,.25,.55),e.rotation.z=n*(1-a)+.18*Math.sin(5*Math.PI*r)*a},finish(){e.position.y=t,e.rotation.set(0,0,n),i.material.opacity=1}}}function XM({node:s}){let e=s.getObjectByName("Sausage"),t=e.position.y;return{draw(n,i){let r=Number.isFinite(i)?i:2.59,a=de.clamp((r-1.68)/.76,0,1),o=(c,l)=>Math.max(0,1-((r-c)/l)**2);e.position.y=t+1.56*a*(1-a)+.052*o(2.59,.15)+.075*o(4.07,.18)+.095*o(5.17,.2)+.14*o(6.58,.24),e.rotation.x=2*Math.PI*as(a,.16,.84)},finish(){e.position.y=t,e.rotation.x=0}}}var q0={prefix:"French Alliums \xB7 ",props:[{name:"Onion",movingPart:"Onion",action:"pronounce onion",audio:"onyoUrl",label:"ONYO!",animate:KM}]},If=de.smootherstep,jM=[1.29,1.84,3.61,4.07,4.78,6.05,7.12,7.78,9.42,10.27,10.99,12.95,15.01,16.02,16.74,17.8,19,19.71,20.55,21.29,22,22.65,23.07,23.81,24.21,24.75];function KM({pivot:s,origin:e},t){let n=new Le;return n.position.copy(e),n.rotation.y=de.degToRad(104),t.add(n),[7,6,5,4,3,1].forEach((r,a)=>{for(let o=0;o<r;o++){let c=s.clone(),l=(o-(r-1)/2)*.089;c.position.set(l,a*.074+(r===1?.016:0),.152),c.rotation.y=n.children.length*2.4,n.add(c)}}),{draw(r,a){n.children.forEach((o,c)=>{let l=a-jM[c];if(o.visible=l>=0,!o.visible)return;let h=If(l,0,.135),u=If(l,.135,.29);o.scale.setScalar(.43*(1.18*h-.18*u)),o.rotation.z=(c%2?1:-1)*.4*(1-u)}),n.scale.setScalar(1-If(r,.978,1))},finish(){n.removeFromParent()}}}var Yt=de.smootherstep,YM=3.351,X0=[0,0,0,0,0,0,1,1,2,7,9,7,6,9,7,2,7,7,5,6,4,3,3,1,1,1,0,1,2,2,5,7,6,8,9,8,9,9,7,6,5,3,2,2,1,1,1,1];function j0(s,e,t){let n=new Le;s.getCenter(n.position),n.position.add(new C(-.051,.064,-.099));let i=t.position.distanceTo(n.position);n.scale.setScalar(t.aspect<1?Math.min(.87,.36*i):.87),n.rotation.y=Math.atan2(t.position.x-n.position.x,t.position.z-n.position.z),e.add(n);let r=new yt(1,16,12),a=r.attributes.normal,o=[];for(let T=0;T<a.count;T++){let E=.68+.28*a.getY(T)-.14*a.getX(T)+.1*a.getZ(T);o.push(E,E,E)}r.setAttribute("color",new Ye(o,3));let c=new Map;function l(T,E,v,A,U,O,I,F,N=0){c.has(E)||c.set(E,new je({color:E,vertexColors:!0}));let L=new Oe(r,c.get(E));return L.position.set(v,A,U),L.scale.set(O,I,F),L.rotation.z=N,T.add(L),L}function h(T,E,v,A){let U=new Le;return U.position.set(E,v,A),T.add(U),U}let u=16760713,f=3744042,d=16776173,m=14233399,x=h(n,0,0,0),g=h(x,0,.03,0),p=h(x,0,.16,0);p.name="Waist";let y=h(p,0,.3,0);l(p,1205327,0,.083,0,.099,.13,.08),l(p,d,0,.153,.055,.045,.064,.024),l(y,u,0,0,0,.13,.135,.117),l(y,f,0,.06,-.034,.142,.113,.115),l(y,f,-.043,.13,.058,.115,.055,.074,.27),l(y,f,.083,.113,.054,.067,.042,.052,-.6),l(y,16160360,0,-.014,.112,.027,.02,.025);let b=h(y,0,-.069,.102);b.name="Mouth",b.rotation.x=.53,l(b,4200234,0,0,0,.041,.035,.011),l(b,16742528,0,-.018,.007,.023,.012,.005),l(b,d,0,.019,.007,.029,.008,.005);let _=[];for(let T of[-1,1]){l(g,2502729,T*.036,.075,0,.034,.092,.04),l(x,f,T*.026,.027,.006,.041,.028,.062),l(p,m,T*.032,.154,.087,.031,.024,.014,T*.3),l(y,u,T*.129,0,0,.026,.036,.02);let E=h(y,T*.051,.021,.1);l(E,d,0,0,0,.035,.044,.023);let v=h(E,0,.003,.02);l(v,f,0,0,0,.018,.025,.009),l(v,d,-.005,.009,.009,.006,.007,.003);let A=l(y,f,T*.054,.075,.105,.038,.009,.009);l(y,f,T*.03,-.035,.118,.037,.014,.012,T*.18);let U=h(p,T*.077,.127,0);l(U,d,0,-.041,0,.034,.065,.035);let O=h(U,0,-.089,0);l(O,d,0,-.033,0,.029,.057,.031),l(O,d,0,-.071,0,.034,.014,.036),l(O,u,0,-.101,0,.031,.039,.028),l(O,u,-T*.014,-.092,.022,.016,.023,.016),_.push({side:T,eye:E,pupil:v,brow:A,shoulder:U,elbow:O})}l(p,m,0,.154,.1,.016,.017,.014);for(let T=0;T<3;T++)l(p,16763740,0,.1-.035*T,.08,.008,.008,.005);let S=16774108,M=Array.from({length:20},()=>l(n,S,0,0,0,1,1,1)),w=c.get(S);return w.transparent=!0,w.depthWrite=!1,{draw(T){let E=Yt(T,0,.12),v=Yt(T,.865,.98);x.scale.setScalar(E-v);let A=T*YM,U=Yt(A,.27,.73),O=Yt(A,1.18,1.52)-Yt(A,1.52,1.8),I=Yt(A,1.49,1.82),F=Yt(A,1.83,2.28),N=Yt(A,2.47,2.88),L=I-.34*F-.54*N,P=.54*(1-U)+.32*O-.13*(I-F);g.scale.y=1-P,p.position.y=.16-.13*P,p.rotation.set(.52*P-.24*L,-.32*U+.57*I,.13*U-.3*I+.12*F,"YXZ");let z=Yt(A,.66,.88)-Yt(A,.88,1.14),q=Yt(A,1.32,1.5),V=Yt(A,1.43,1.77),H=Yt(A,1.21,1.29)-Yt(A,1.29,1.37);y.rotation.set(-.13-.29*P+.15*O+.1*z+.075*L,.13*U+.26*V-.16*F-.2*N,-.17*U+.33*V-.23*F,"YXZ");for(let{side:ie,eye:ae,pupil:pe,brow:Re,shoulder:be,elbow:X}of _)be.rotation.set(.22+.61*L,0,ie*(.26+.37*O+.14*L)),X.rotation.set(-.68+.32*L,0,-ie*(.34+.36*O)),ae.scale.y=(.76+.21*L-.13*O)*(1-.93*H),pe.position.x=-.006*ie-.005+.016*q-.009*N,Re.position.y=.065+.004*L-.008*O-ie*.008*(1-V),Re.rotation.z=ie*(.29-.14*L-.36*N);let G=A/.06,ee=Math.floor(G),oe=de.lerp(X0[ee]??0,X0[ee+1]??0,G-ee)/9,K=Yt(A,1.93,2.09)-Yt(A,2.55,2.78);b.scale.set(.93+.16*O-.39*K,.12+oe*(.76+.31*K),1),b.rotation.z=.13*(U-V);let Y=T>=.815,le=Y?(T-.815)/.185:T/.205;w.opacity=.96*(1-Yt(le,.46,1)),M.forEach((ie,ae)=>{if(ie.visible=le<1,!ie.visible)return;let pe=ae*2.4+le*.7,Re=le*(.32+.07*(ae%4));ie.position.set(Math.cos(pe)*Re,(Y?.17:.1)+le*(.26+.28*Math.sin(pe)),.14+.09*Math.sin(ae)),ie.scale.setScalar((.09+.02*(ae%4))*Yt(le,0,.32)*(1-Yt(le,.55,1)))})},finish(){n.removeFromParent(),r.dispose();for(let T of c.values())T.dispose()}}}var K0={prefix:"Nino\u2019s \xB7 ",props:[{name:"Bell",action:"ring the bell",audio:"myNameIsNinoUrl",label:"My name\u2019s NINOOO!",animate:({bounds:s},e,t)=>j0(s,e,t)},{name:"Photos",movingPart:"Photos",action:"inspect the cleaning photos",label:"8:00\u20138:02 AM \xB7 An entire cleaning shift.",durationMs:3200,animate:JM}]};function JM({pivot:s,origin:e}){return{draw(t){let n=de.smootherstep(Math.min(t,1-t),0,.16);s.position.y=e.y+.145*n,s.rotation.y=.12*Math.sin(t*4*Math.PI)*n},finish(){s.position.copy(e),s.rotation.y=0}}}function Ks(s,e,t,n,i){let r=new mt,a=new At(new Float32Array(3*n*i),3);a.setUsage(xt),r.setAttribute("position",a);let o=[];for(let h=0;h<i-1;h++)for(let u=0;u<n;u++){let f=h*n+u,d=h*n+(u+1)%n;o.push(f,d,f+n,d,d+n,f+n)}r.setIndex(o);let c=new Rt({color:t,roughness:.17,side:bt}),l=new Oe(r,c);return l.name=e,l.frustumCulled=!1,s.add(l),{mesh:l,set(h,u,f,d,m){a.setXYZ(u*n+h,f,d,m)},update(){a.needsUpdate=!0,r.computeVertexNormals()}}}var{smootherstep:ln,lerp:Df,clamp:ZM}=de,{sin:cn,cos:cs,PI:$M}=Math,Co=2*$M,Y0=new C(0,1,0),Wi=(s,e,t)=>new C(s,e,t),Ql=[12261130,16104192],os=.27,Lf=[[2.5,0,1.28,-1.613,-1.28,-.01,1.978,.199],[3.22,1,1.23,-1.613,1.99,.21,2.099,.142],[4.54,0,1.21,-1.162,-2.174,-1.536,1.48,.364],[5.05,1,1.19,-1.613,-1.309,.063,1.84,.131],[6.48,0,1.48,-1.613,.247,2.02,2.04,.174],[7.05,1,1.37,-1.162,-1.57,-2.141,1.32,.293],[8.48,0,1.11,.902,-.64,.097,.591,.061],[8.99,1,1.29,.902,.505,.053,.265,.144],[10.04,0,1.35,-1.613,1.893,-.888,2.174,.106],[10.46,1,1.18,-1.613,-1.194,1.95,1.959,.104]];function Po(s,e){let[t,,,n,i,r,a,o]=s,c=e-.48*cn(Co*e)/Co,l=Df(i,r,c),h=a+o*(.77*cn(e*Co*(1.36+.37*cs(t))+t)+.19*cn(e*23+t*2));return n>0?Wi(l,n,h):Wi(l,h,n)}function J0(s,e){let t=s?1:-1,n=ln(e,1.65+.63*s,2.43+.63*s),i=Wi(-.195+.132*s,1.009,-.045),r=ln(e,11.69,12.34),a=i.clone().lerp(Wi(t*(.83+.47*Math.sin(e*2.12+s)),1.576+.287*Math.cos(3.24*e+s),-.12+.232*Math.cos(e*3.1)),n*(1-r)),o=Y0.clone(),c=0;for(let u of Lf){let[f,d,m]=u;if(s!==d)continue;let x=ln(e,f-.34,f)-ln(e,f+m,f+m+.32);if(!x)continue;let g=Po(u,ZM((e-f)/m,0,1)).sub(a);g.y+=4.9*os**2,o.lerp(g.normalize(),x).normalize(),c=x*Ff(e,s)}let l=1+n*(1-r)*.94,h=l*(1+.045*c);return{position:a,direction:o,length:h,pulse:c,width:l*(1-.055*c),nozzle:a.clone().addScaledVector(o,.185*h)}}function Ff(s,e){return .5+.5*cn(s*(e?14:16)+e+.46*cn(6*s))}function QM(s,e){let t=s.children.slice(0,4).map(({geometry:n})=>{let i=n.attributes.position;return i.setUsage(xt),{geometry:n,positions:i,rest:i.array.slice()}});return n=>{let{position:i,direction:r,length:a,width:o,pulse:c}=J0(e,n);s.position.copy(i),s.quaternion.setFromUnitVectors(Y0,r),s.scale.set(o,a,o);for(let{geometry:l,positions:h,rest:u}of t){for(let f=0;f<h.count;f++){let d=c*(1-ln(Math.abs(u[3*f+1]+.015),0,.092));h.setX(f,u[3*f]*(1-.25*d)),h.setZ(f,u[3*f+2]*(1-.18*d))}h.needsUpdate=!0,l.computeVertexNormals()}}}var ea=10,Ys=48;function eE(s,e,t){let[n,i,r]=e,a=Ql[i],o=Ks(s,"Sauce jet",a,ea,Ys+1),c=Array.from({length:Ys+1},()=>Wi()),l=Wi(),h=Wi(),u=Wi(),f=new Float32Array(Ys+1);function d(m,x,g){let p=x-g,y=J0(i,n+p).nozzle;m.lerpVectors(y,Po(e,p/r),g/os),m.y+=4.905*g*(os-g)}return m=>{let x=m-n;if(o.mesh.visible=x>0&&x<r+os,!o.mesh.visible)return;let g=Math.max(0,x-r),p=Math.min(x,os);for(let b=0;b<=Ys;b++){let _=Df(g,p,b/Ys);d(c[b],x,_);let S=Ff(m-_,i),M=_/os,w=Math.min(x-_,r-x+_),T=1-ln(M,.22,.8)*(1-ln(S,.014,.18)),E=Df(.011,.008+.012*S,ln(M,0,.2));f[b]=E*T*ln(w,0,.013)*(1+.43*(1-ln(w,.01,.035)))}h.set(1,0,0);for(let b=0;b<=Ys;b++){l.subVectors(c[Math.min(b+1,Ys)],c[Math.max(b-1,0)]).normalize(),Math.abs(h.dot(l))>.999&&h.set(0,1,0),u.crossVectors(l,h).normalize(),h.crossVectors(u,l);let _=c[b];for(let S=0;S<ea;S++){let M=Co*S/ea,w=f[b]*cs(M),T=f[b]*cn(M);o.set(S,b,_.x+w*h.x+T*u.x,_.y+w*h.y+T*u.y,_.z+w*h.z+T*u.z)}}o.update();let y=Wi();for(let b=Math.ceil((x-p)/.039);b*.039<=x-g;b++){let _=x-b*.039;d(y,x,_);let S=(.006+.003*cn(b*4))*ln(_,0,.09);t(a,y.x+.21*_*cn(b*7),y.y-_*_*(.8+.61*cs(b)),y.z+.17*_*cs(b*4),S,S*1.36,S)}}}function tE(s,e,t){let[n,i,r,a]=e,o=Ql[i],c=a<0,l=96,h=Ks(s,"Sauce trail",o,ea,l+1),u=Array.from({length:l+1},(d,m)=>{let x=m/l,g=Po(e,x),p=Po(e,x+.001).sub(Po(e,x-.001)),y=p.length()/(.002*r);p.normalize();let _=(.017+.016*Ff(n+x*r,i))/Math.sqrt(.4+y*.48);return{p:g,dx:c?-p.y:-p.z,dy:p.x,width:_,arrival:n+x*r+os}}),f=a>-1.3?.76:1.8;return(d,m)=>{let x=d-n-os;if(h.mesh.visible=x>0&&m>0,!!h.mesh.visible){for(let[g,{p,dx:y,dy:b,width:_,arrival:S}]of u.entries()){let M=d-S,w=ln(M,0,.53),T=_*m*ln(M,0,.024),E=c?.48*T*ln(M,0,1.28):0;for(let U=0;U<ea;U++){let O=Co*U/ea,I=T*cs(O)*(1+w*(c?.2:.59)+.085*cn(g*1.55+O)),F=T*cn(O)*(.59-.25*w)+(c?.006*m:0);h.set(U,g,p.x+I*y,p.y-E+(c?I*b:F),p.z+(c?F:I*b))}if(M<=0||g%6)continue;let v=g*2.11+n*5,A=T*(1.13+.38*cs(v));if(c){let O=Math.min(Math.max(0,p.y-f),(.038+.154*cn(v)**2)*Math.sqrt(A/.028))*ln(M,0,1.25+.7*cn(v)),I=A*(1-.62*w);t(o,p.x,p.y-E,p.z,A,A*.89,T*.44),t(o,p.x,p.y-O*.5,p.z+.002*m,I,O*.5+I,I*.69),t(o,p.x,p.y-O,p.z,I*1.27,I*1.69,I*.84)}else t(o,p.x,p.y,p.z,A*(1+.88*w),A*(.59-.38*w),A*(1+.44*w));for(let U=0;U<4;U++){let O=v+U*2.4,I=.09+.115*cn(3*O)**2,F=Math.min(M,I),N=(.027+.057*cs(7*O)**2)*F/I,L=4.905*F*(I-F),P=ln(M,I,I+.105),z=(.004+.007*cn(O*4)**2)*m,q=z*(1-.6*P),V=z*(1+.49*P);t(o,p.x+N*cs(O),p.y+(c?N*cn(O)-E:L),p.z+(c?L:N*cn(O)),V,c?V:q,c?q:V)}}h.update()}}}function Z0(s,e,t){let n=[...e.map(QM),...Lf.map(i=>eE(s,i,t)),...Lf.map(i=>tE(s,i,t))];return(i,r)=>{for(let a of n)a(i,r)}}var{smootherstep:Ht,lerp:nE}=de,{sin:Wt,cos:hn,PI:$0}=Math,Uf=2*$0,ta=9.81,Nf=.929,eh=.9,Io=-1.32;function Q0(s,e,t,n){let{x:i,z:r,radius:a,soup:o,pop:c}=e,l=r<-1.7,h=l?.492:i,u=new Le;u.name="Boil-over",s.add(u);let f=72,d=Ks(u,"Rolling boil",o,f,21),m=Ks(u,"Hob spill",o,24,28),x=[-1,0,1].map(()=>Ks(u,"Cascade",o,12,31)),g=l?16775398:16759907,p=l?1.15:.65,y=Math.sqrt(2*eh/ta),b=l?0:2.57;function _(T){let E=Ht(T,7.2,9.2)*(1-Ht(T,12.1,13.9)),v=.75+.16*hn(8*T+b)+.09*Wt(13*T);return Ht(T-c,0,.37)*(.43+.57*E)*v*(1-Ht(T,12.7,14.27))}function S(T,E){let v=_(T),A=t-.014+.021*Ht(v,0,.21);function U(O,I){let F=Wt(4*O+8*T+b+3*I)+.55*hn(9*O-13*T+I);return A+v*(.012*I*F+(1-I*I)*(.061+.018*Wt(13*T)))}for(let O=0;O<f;O++){let I=Uf*O/f,F=Wt(I),N=hn(I),L=(G,ee,oe)=>d.set(O,G,i+ee*F,oe,r+ee*N);for(let G=0;G<=8;G++){let ee=G/8;L(G,a*ee,U(I,ee))}let P=U(I,1),z=Ht(.58*hn(I*4+b)+.46*Wt(I*7+.7*Wt(4*T))+.28*Wt(13*I+2*T)+.13*hn(21*I-6*T),-.45,.68),q=_(T-.13),V=(P-Nf)*Ht(q*z,0,.17),H=(.008+.019*z)*Ht(v,0,.33);L(9,a+H*.73,P-.002),L(10,a+H,P-.011);for(let G=1;G<=10;G++){let ee=G/10,oe=.21*Wt(17*T-8*ee+I*9)+.09*Wt(26*T-17*ee+5*I),K=H*(.77-.39*ee+oe*ee+.68*ee**7)-.008*Ht(ee,.89,1);L(10+G,a+K,P-.011-(V-.011)*ee)}}d.update();for(let O=0;O<44;O++){let I=O*2.4+b,F=Math.sqrt(O*.618%1),N=(T*(1.64+.59*Wt(O))+O*.381)%1,L=(.011+.011*F)*Math.sin($0*N)**.48*Math.sqrt(v)*E,P=a*F*(.86+.16*N);n(O%3?o:g,i+P*Wt(I),U(I,F),r+P*hn(I),L,L*.84,L)}for(let O=0;O<40;O++){let I=.65+.19*hn(O),F=(T+O*.39)%I,N=_(T-F),L=O*2.4+b,P=(.9+1.79*N)*(.84+.16*Wt(O*5)),z=.036+F*(.18+.76*N)*(.71+.29*hn(O*3)),q=t+.024+F*(P-.5*ta*F);if(!N||q<(z<a?t:Nf))continue;let V=(.007+.006*N)*(.8+.2*hn(O*7))*E*Ht(N,0,.23);n(O%4?o:g,i+Wt(L)*z,q,r+hn(L)*z,V,V*(1+.49*Math.abs(P-ta*F)),V)}}function M(T,E){let v=T-c,A=Ht(v,.25,p);if(m.mesh.visible=A>0,!!A){for(let U=0;U<28;U++){let O=U/27*A,I=_(T-.23-O*(p-.23)),F=l?i+.185*Ht(O,0,.54)-.043*Ht(O,.74,1):i,N=nE(r,Io+.015,O),L=Nf-.029*Ht(N,-1.401,-1.37),P=l?1-.76*Ht(O,.26,.47)*(1-Ht(O,.77,.98)):1,z=(.118+.012*I+.011*Wt(13*O-T*2))*P*E*Ht(v,.25,.51);for(let q=0;q<24;q++){let V=Uf*q/24,H=.009+.019*I+.003*Wt(7*V-18*O+T*6);m.set(q,U,F+z*Wt(V),L+.002+hn(V)*H*E,N)}}m.update()}}function w(T,E){let v=T-c-p;for(let[A,U]of x.entries()){let O=A-1,I=.081*A,F=v-I;if(U.mesh.visible=F>0,F<=0)continue;let N=h+O*.067,L=Ht(F,0,.09)*E;n(o,N,eh+.002,Io+.004,.055*L,.014*L,.031*L);for(let G=0;G<=30;G++){let ee=Math.min(y,F)*G/30,oe=T-ee,K=_(oe-p-I),Y=ee*ta,le=Wt(10*oe+A*4)+.46*Wt(26*oe+A)+.21*hn(47*oe+N*314),ie=(.024+.031*K+.016*(1-Math.abs(O)))/Math.sqrt(1+Y*3.3)*(1+.39*le)*E*Ht(K,0,A===1?.32:.53),ae=N+ee*(.065*O+.054*le),pe=Io+.009+ee*(.48+.22*K+.068*le),Re=eh+.008+K*.008-.5*ta*ee*ee;for(let be=0;be<12;be++){let X=Uf*be/12;U.set(be,G,ae+ie*Wt(X),Re,pe+ie*(.34+.16*ee)*hn(X))}}U.update();for(let G=0;G<14;G++){let ee=(T+G*.231+A*.142)%y;if(ee>F)continue;let oe=_(T-ee-p-I),K=G%2?1:-1,Y=(.003+.004*oe)*(.79+.21*hn(G))*E*Ht(oe,0,.18),le=eh-.5*ta*ee*ee;n(o,N+K*(.024+.094*ee*hn(G*4)),le,Io+.015+ee*(.68+.12*Wt(G*3)),Y,Y*(1+ee*2.6),Y)}let P=F-y;if(P<=0)continue;let z=_(T-p-I-y),q=(.055+.094*Ht(P,0,2.6))*E*Ht(P,0,.21),V=N+O*.034,H=Io+.26;n(o,V,.003,H,q,.009*E,q*1.24);for(let G=0;G<9;G++){let ee=(P*4+G*.618)%1,oe=.014*z*E*(1-ee);n(o,V+.16*Wt(G*2.4)*ee,.009+.36*(1-ee)*ee,H+.15*hn(G*2.4)*ee,oe)}}}return(T,E)=>{if(u.visible=T>c&&E>0,!u.visible){m.mesh.visible=!1;for(let v of x)v.mesh.visible=!1;return}S(T,E),M(T,E),w(T,E)}}var nh=2*Math.PI,{smootherstep:hs,clamp:tg}=de,th=(s,e,t)=>new C(s,e,t),ls=16773076,Of=484708,iE=[{x:.35,z:-1.816,radius:.103,color:2133393,soup:16769965,pop:3.74},{x:.702,z:-1.54,radius:.14,color:12858148,soup:15486227,pop:5.98}],sE=[[3.18,!1,[-.793,1.887,-1.474],3],[4.65,!0,[.058,1.898,-.527],2],[4.65,!1,[.216,1.916,-.527],2],[6.31,!0,[1.314,1.978,-1.506],1],[7.83,!1,[-1.781,1.784,-1.023],1],[10.93,!0,[-.255,1.689,-.213],0],[10.93,!1,[-.084,1.723,-.213],0]];function ri(s,e,t,n=0,i=nh,r=32){let a=new Bn(t.map(([l,h])=>new ge(l,h)),r,n,i),o=new Rt({color:e,roughness:.28,side:bt}),c=new Oe(a,o);return s.add(c),c}function rE(s){let e=new at(new yt(1,9,6),new Rt({roughness:.24}),2400);e.name="Sauce, foam and spray",e.frustumCulled=!1,e.instanceMatrix.setUsage(xt),e.count=0,s.add(e);let t=new Ze,n=new Ae;function i(a){t.updateMatrix(),e.setColorAt(e.count,n.setHex(a)),e.setMatrixAt(e.count++,t.matrix)}function r(a,o,c,l,h,u=h,f=h){t.position.set(o,c,l),t.quaternion.identity(),t.scale.set(h,u,f),i(a)}return{dot:r,mesh:e}}function eg(s,e){let t=new Le;s.add(t);let n=Ql[e];t.name=e?"Mustard squeeze bottle":"Ketchup squeeze bottle";let i=[-.067,-.059,-.052,-.043,-.033,-.023,-.013,-.003,.007,.018,.025,.034];ri(t,n,[[0,-.109],[.047,-.109],[.054,-.102],[.055,-.074],...i.map(r=>[.055,r]),[.055,.046],[.053,.062],[.042,.081],[.024,.096],[.022,.107]]),ri(t,ls,i.map(r=>[.056,r]));for(let r of[-.059,.018])ri(t,n,[[.0567,r],[.0567,r+.007]]);return ri(t,ls,[[.026,.095],[.027,.116],[.014,.12],[.005,.184]]),ri(t,n,[[.006,.177],[.006,.185],[0,.185]]),t}function aE(s,e,{dot:t}){let{x:n,z:i,radius:r,color:a,pop:o}=e,c=new Le,l=new Le;c.position.set(n,.976,i),c.name="Stockpot",l.name="Pot lid",s.add(c,l);let h=1.169;ri(c,a,[[0,0],[r-.018,0],[r,.022],[r,.19],[r-.008,.19],[r-.008,.03],[0,.03]]),ri(c,ls,[[r,.163],[r+.004,.177],[r,.19],[r-.01,.194]]);for(let f of[-1,1]){let d=new Oe(new Qa(.033,.009,6,16),new Rt({color:2564642}));d.position.set(f*(r+.023),.134,0),d.rotation.x=Math.PI/2,c.add(d)}ri(l,a,[[0,.008],[r,.001],[r+.002,.009],[r*.85,.026],[r*.4,.04],[0,.041]]),ri(l,2696228,[[.015,.038],[.023,.049],[.022,.062],[0,.066]]);let u=Q0(s,e,h,t);return(f,d)=>{let m=f-o,x=hs(m,-1.6,0)*(1-hs(m,0,.12)),g=tg(m/.88,0,1);l.position.set(n+.23*g,h+.02*x*Math.abs(Math.sin(38*f))+1.6*g-2.73*g**2,i+1.11*g),l.rotation.set(g*nh*2+.09*x*Math.sin(34*f),0,.28*g),m>.88?(l.rotation.set(0,0,0),l.position.set(n,h,i),l.scale.setScalar(hs(f,18.73,19.32))):l.scale.setScalar(1-hs(g,.91,1)),l.visible=l.scale.x>0,u(f,d)}}function oE(s,[e,t,n,i],r,{dot:a}){let o=t?th(-1.058,1.237+i*.038,-1.65):th(1.817,.902+i*.02,.331),c=th(...n),l=[Of,14571043,ls,3579035,ls,16163636,Of][r],h=t?.117:.142,u=t?[[0,0],[.053,0],[.085,.03],[.109,.071],[h,.102],[h-.008,.102],[.1,.075],[.071,.03],[0,.014]]:[[0,0],[.076,0],[.127,.019],[h,.03],[h,.037],[.123,.025],[.08,.012],[0,.011]],f=new Le;f.name=t?"Soup bowl":"Dinner plate",s.add(f);let d=[0,.114,.178,.305,.394,.529,.624,.698,.81,.912,1],m=d.slice(1).map((x,g)=>{let p=d[g],y=(p+x)*Math.PI,b=new Le;f.add(b);let _=[p*nh,(x-p)*nh,5];ri(b,l,u,..._),ri(b,l===ls?Of:ls,t?[[h+5e-4,.102],[h+5e-4,.096],[h-.002,.089]]:[[h,.0375],[h-.008,.033]],..._);let S=th(Math.sin(y)*.071,t?.051:.017,Math.cos(y)*.071);for(let M of b.children)M.position.sub(S);return{piece:b,pivot:S,mid:y}});return x=>{let g=x-e,p=t?1:-1,y=tg(1+g/.96,0,1),b=o.clone();if(t&&(b.z+=.566),f.position.lerpVectors(o,b,hs(g,-1.32,-.96)),f.position.lerp(c,y),f.position.y+=2.91*y*(1-y),f.rotation.set(y*(t?6.78:7.72),y*2.09,y*p*4.6),f.scale.setScalar((1+.31*Math.sin(y*Math.PI))*(g>0?hs(x,18.72,19.32):1)),f.visible=g<=.95||f.scale.x>0,g>.95&&(f.position.copy(o),f.rotation.set(0,0,0)),g>=0&&g<=.95){f.scale.setScalar(1),f.rotation.set(0,0,0);let _=new Tt().setFromEuler(new dn(t?6.78:7.72,2.09,p*4.6)),S=c.z<-1;for(let[M,{piece:w,pivot:T,mid:E}]of m.entries()){let v=1.15+.47*Math.cos(M*9+r),A=E+r,U=v*Math.cos(A),O=1.58*Math.sin(A)+.5,I=S?1.36+.5*Math.sin(M):.06+.81*Math.sin(M*4);w.position.copy(T).applyQuaternion(_),w.position.x+=U*g,w.position.y+=g*(O-4.905*g),w.position.z+=I*g,w.quaternion.copy(_),w.rotateZ((M%2?1:-1)*g*11),w.rotateX(g*(6+M));let F=c.y+w.position.y,N=c.z+w.position.z,L=N<-1.12?1.41:N>-.26?1.02:.105,P=(1-hs(g,.39,.79))*hs(F,L,L+.19);if(w.scale.setScalar(P),g<.345){let z=.021*(1-g/.345);a(ls,c.x+U*g*1.46,c.y+g*(O*1.4-4.905*g),c.z+I*g,z)}}}else for(let{piece:_,pivot:S}of m)_.position.copy(S),_.rotation.set(0,0,0),_.scale.setScalar(1)}}function ng(s){let e=new Le;e.name="Kitchen chaos",s.add(e);let t=rE(e),n=[Z0(e,[eg(e,0),eg(e,1)],t.dot),...iE.map(r=>aE(e,r,t)),...sE.map((r,a)=>oE(e,r,a,t))];function i(r,a=1){t.mesh.count=0;for(let o of n)o(r,a);t.mesh.instanceMatrix.needsUpdate=!0,t.mesh.instanceColor&&(t.mesh.instanceColor.needsUpdate=!0)}return i(0),{draw:i,dispose(){e.removeFromParent(),e.traverse(r=>{r.isInstancedMesh&&r.dispose(),r.isMesh&&(r.material.dispose(),r.geometry.dispose())})}}}var Bf=19.6,kf=Math.PI*2,vi=de.smootherstep,Sn=(s,e,t)=>new C(s,e,t),Do=Sn(0,1,0),Lo=Sn(0,0,1);function cE(s){if(!s)return[.35,.991,-1.53,.098,!1];let e=s-1,t=Math.floor(e/10),n=Math.sin(s*5.31),i=Math.cos(s*3.727),r=.106+.024*Math.sin(s*22.7);switch(e%10){case 0:case 3:case 6:case 8:case 9:{let a=(t*3+[0,3,6,8,9].indexOf(e%10)*3)%8,o=[-1.22,-.81,-.45,-.04,.34,.82,1.3,1.92][a],c=a===4||a===5?1.93:1.73;return[o+n*.085,c+(.5+.49*i)*(2.22-c),-1.615,r,!0]}case 1:case 7:return[-1.92+.205*n,(e%10===1?1.14:1.71)+.197*i,-1.165,r,!0];case 2:return t%2?[-1.1+.101*i,1.071+n*.04,-1.466,.067,!0]:[-1.81+.19*n,1.4+.12*i,-1.165,.089,!0];case 4:return t%2?[1.132+.071*i,.901,-1.42-.051*t,.066,!1]:[.078+.658*i,.001,-.64+.21*n,r,!1];case 5:return t%2?[-.607+.45*(n+.32),.901,.598+i*.023,.071,!1]:[.497,.901,.3+.18*i,.067,!1]}}function lE(){let s=[];function e(c,l,h,u,f,d,m){s.push({area:c,target:l,origin:h,start:u-f,end:u,size:d,wall:m!==void 0,edge:m})}let t=[-1.21,-.83,-.44,-.05,.36,.8,1.33,1.95],n=[-1.28,-1.02,-.77,-.48,-.23,.025,1.17,1.51];for(let c=0;c<16;c++){let l=c*5%8,h=c<8,u=l===4||l===5,f=t[l]+.075*Math.sin(c*4),d=(h?2.25:u?1.94:1.72)+.027*Math.sin(3.8*c),m=7.24+c*.265+.045*Math.sin(c*7);e("upper",Sn(f,d,-1.615),Sn(c%2?-1.83:1.69,1.42+.19*Math.cos(c),1.85),m,.56+.043*Math.sin(c),.088,u?1.79:1.57);let x=n[(l+2)%8]+.048*Math.sin(c*9.1);e("lower",Sn(x,(h?.58:.32)+.085*Math.cos(c*5),-1.35),Sn(x+.55*Math.sin(c),1.16,-.36),m+.13,.405,.086+.012*Math.sin(c*5),.13)}let i=[[1.85,-.2],[2.08,-.59],[1.95,-.31],[1.86,-.52],[2.06,-.23],[1.91,-.635],[1.85,-.37],[2.077,-.355],[2.04,-.649],[1.94,-.425]],r=[[1.85,-.85],[2.076,-1.09],[1.919,-1.135],[2.056,-.81],[1.81,-1.021],[1.972,-.966],[1.928,-.826],[2.133,-.93]];for(let c=0;c<18;c++){let l=c%2===0||c===17,h=Math.floor(c/2),[u,f]=l?i[c===17?9:h]:r[h],d=13.93+c*.078+.022*Math.sin(5*c);e(l?"basin":"drainboard",Sn(u,l?.706:.905,f),Sn(1.36+.33*Math.sin(c*2),2.56,f+.14*Math.cos(c*5)),d,l?.546:.515,(l?.061:.07)+.008*Math.sin(3.67*c))}let a=[[-1.045,.939,.39],[.485,.9,.425],[-.3,.9,.598],[.095,.9,.114],[-.585,.938,.236],[.308,.9,.304],[-.825,.945,.43],[-.14,.938,.38],[.445,.9,.047],[-.55,.9,.59],[.084,.9,.375],[-.383,.94,.291],[-1.035,.939,.5],[.443,.9,.589],[-.149,.938,.164],[.214,.9,.032],[-.588,.938,.411],[-.018,.9,.577]];for(let[c,l]of a.entries()){let h=Sn(...l);e("worktop",h,Sn(h.x+.45*Math.sin(c*5),2.57,h.z+.34*Math.cos(c*4)),16.02+c*.064,.526,.065+.008*Math.cos(c))}let o=[[-.872,.627],[-.171,.362],[.369,.565],[-.583,.44],[-1.035,.408],[-.038,.635],[.21,.302],[-.446,.575],[-.892,.337],[-.146,.561],[-.477,.239],[.439,.357]];for(let[c,[l,h]]of o.entries())e("island",Sn(l,h,.682),Sn(l+.45*Math.sin(c),.66,2.03),17.04+c*.09+.022*Math.sin(c*5),.32,.08+.014*Math.cos(c*1.52),.135);return s}function hE(){return Array.from({length:80},(s,e)=>{let[t,n,i,r,a]=cE(e),o=Math.floor((e-8)/24),c=(e-8)%24,l=e===0?.34:1.56+(e-1)*.125;e>=8&&(l=[2.55,4.65,6.32][o]+c*[.067,.047,.031][o]);let h=e===0?.95:.68+.075*Math.sin(e*3.76);return a&&(h-=.11),n<.1&&(h=.91),{index:e===0?7:e<8?e-1:56-o*24+c*7%24,start:l,end:l+h,target:Sn(t,n,i),size:r,wall:a}}).concat(lE())}function uE(s){let e=[],t=[[],[],[]],n=[];if(s.traverse(i=>{if(!i.isMesh)return;let r=i.userData.name??i.name,[a,o]=r.split(".");a==="Egg"?e[Number(o||0)]=i:/^(Carton (cup|peak|lip)|Tray label|FARM FRESH +\/ +24)$/.test(a)?t[Math.round((i.position.y-.916)/.067)].push(i):(a==="Plate"||a==="Glazed rim")&&n.push(i)}),e.filter(Boolean).length!==80||t.some(i=>i.length!==45))throw new Error("Build the Basic kitchen GLB with all 80 individual eggs and three trays.");return{eggs:e,trays:t,focus:n.concat(e,...t)}}function fE(){let s=new yt(1,48,8,0,kf,0,Math.PI/2),e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getZ(t),r=Math.atan2(n,i),a=1+(.125*Math.cos(5*r)+.086*Math.sin(8*r)+.07*Math.cos(11*r))*(n*n+i*i);e.setXYZ(t,n*a,e.getY(t),i*a)}return s.computeVertexNormals(),s}function ig(s,e=uE(s)){let{eggs:t,trays:n,focus:i}=e,r=new Le;r.name="Egg storm",s.add(r);let a=ng(s),o=hE(),c=[...t,...n.flat()].map(I=>({mesh:I,position:I.position.clone(),rotation:I.quaternion.clone(),scale:I.scale.clone()})),l=n.map(I=>I.map(F=>c.find(N=>N.mesh===F))),h=[],u=new Ze;function f(I,F,N){let L=new Rt({color:F,roughness:.32,side:bt}),P=new at(I,L,N);return P.frustumCulled=!1,P.instanceMatrix.setUsage(xt),P.count=0,r.add(P),h.push(P),(z,q,V,H=V,G=V)=>{u.position.copy(z),u.quaternion.copy(q),u.scale.set(V,H,G),u.updateMatrix(),P.setMatrixAt(P.count++,u.matrix)}}let d=new yt(1,16,10),m=f(fE(),16774871,o.length),x=f(d,16752640,o.length),g=f(d,16757010,o.length*2),p=f(new yt(1,7,5),16773052,o.length*6),y=f(new yt(1,8,5),16755968,o.length*6),b=f(new $a(1),13600343,o.length*6),_=f((e.shell??t[0].geometry).clone().center(),15380855,o.length-t.length),S=new Tt,M=new Tt,w=new Tt,T=new C,E=Sn(0,.029,0),v=c.slice(0,80).map(I=>E.clone().applyQuaternion(I.rotation).add(I.position));function A(I,F,N){let{index:L,start:P,end:z,target:q,wall:V}=F,H=(N-P)/(z-P);if(F.origin){let K=(1.69+.22*Math.sin(I*11))*vi(H,0,.12);T.lerpVectors(F.origin,q,H),T.y+=4.905*(z-P)**2*H*(1-H),T.addScaledVector(V?Lo:Do,.026*K*H),w.setFromAxisAngle(Lo,I*2.4+H*kf*1.31),_(T,w,K);return}let{mesh:G,rotation:ee}=c[L];T.copy(v[L]).lerp(q,H*vi(H,0,.19)),T.y+=4.9*(z-P)**2*H*(1-H);let oe=1+(I?.82:.48)*vi(H,.09,.35);T.addScaledVector(V?Lo:Do,.026*oe*H),G.quaternion.copy(ee),G.rotateZ(H*(I%2?-1:1)*kf*1.6),G.rotateX(H*5),G.scale.setScalar(oe),G.position.copy(T).sub(u.position.copy(E).multiplyScalar(oe).applyQuaternion(G.quaternion))}function U(I,F,N,L){let{target:P,size:z,wall:q}=F,V=q?Lo:Do,H=z*(vi(N,0,.1)*1.16-.16*vi(N,.1,.25))*L;if(H<=0)return;let G=.001+I*26e-6,ee=(ie,ae,pe)=>q?T.set(P.x+ie,P.y+pe,P.z+G+ae):T.set(P.x+ie,P.y+G+ae,P.z+pe);M.setFromUnitVectors(Do,V).multiply(w.setFromAxisAngle(Do,I*2.4)),m(ee(0,0,0),M,H,H*.076,H*.87);let oe=F.edge??(P.z<-1.8?.91:P.z<-1.6?P.x>.14&&P.x<1.02?1.79:1.57:P.z<-1.3?.97:.75),K=q?Math.min(P.y-oe,.24+.16*Math.sin(I))*vi(N,.12,1.55)*L:0;q&&K>0&&(g(ee(0,.003,-K/2),S,H*.105,K/2,H*.056),g(ee(0,.003,-K),S,H*.123,H*.16,H*.092));let Y=Math.sin(32*N)*Math.exp(-N*6)*.2,le=H*.416;x(ee(0,le*.19,-K*.18),M,le,le*(.59+Y),le);for(let ie=0;ie<6;ie++){let ae=I*2.4+ie*2.399,pe=H*(1.02+.49*Math.sin(ae*7)**2),Re=pe*Math.cos(ae),be=pe*Math.sin(ae),X=H*(.055+.093*Math.sin(4*ae)**2);ee(Re,0,be),p(T,S,X);let D=N/(.4*(.8+.2*Math.sin(ae)));if(D>=1)continue;let J=(1-D*D)*H,se=4*D*(1-D),Z=D*2.42;y(ee(Re*Z,H*se*2.55,be*Z),S,J*.112,J*.15,J*.112),w.setFromAxisAngle(Lo,ae+D*8),b(ee(be*Z,H*se*2.06,Re*Z),w,J*.153,J*.093,J*.063)}}function O(){for(let{mesh:I,position:F,rotation:N,scale:L}of c)I.visible=!0,I.position.copy(F),I.quaternion.copy(N),I.scale.copy(L);r.visible=!1}return O(),{focus:i,shots:o,draw(I){if(O(),I<=0||I>=Bf)return a.draw(0);r.visible=!0;let F=1-vi(I,18.23,19.02);a.draw(I,F);for(let N of h)N.count=0;for(let[N,L]of o.entries())if(!(I<L.start))if(I<L.end)A(N,L,I);else{if(!L.origin){let P=t[L.index];P.visible=I>18.83,P.scale.setScalar(vi(I,18.83,19.48))}U(N,L,I-L.end,F)}for(let N=0;N<3;N++){let L=I-[4.19,5.9,7.23][N];if(L<0)continue;let P=vi(L,0,.38),z=Math.min(1,Math.max(0,(L-.23)/.423)**2);for(let{mesh:q,position:V}of l[2-N]){if(I>18.82){q.scale.setScalar(vi(I,18.82,19.18));continue}q.position.set(V.x+.75*P,V.y+.088*Math.sin(P*Math.PI)-(.9+(2-N)*.067)*z,V.z+(N-1)*.32*P),q.scale.setScalar(F)}}for(let N of h)N.instanceMatrix.needsUpdate=!0},reset(){O(),a.draw(0)},dispose(){O(),r.removeFromParent(),a.dispose();for(let I of h)I.dispose(),I.material.dispose();for(let I of new Set(h.map(F=>F.geometry)))I.dispose()}}}var Fo="Apricot Villa \xB7 ",zf=80,ih=10,sg={prefix:Fo,install:dE,props:[{name:"Egg station",action:"crack an egg",label:"Eggs fly, dishes shatter and both pots boil over.",audio:"eggStormUrl",animate:pE}]};function dE(s){let e=new Map;s.traverse(h=>e.set(h.userData.name,h));let t=e.get(Fo+"Eggs"),n=e.get(Fo+"Plate"),i=[0,1,2].map(h=>e.get(Fo+"Tray "+h));if(!n||i.some(h=>!h)||t?.userData.kitchenPose?.length!==4||t.userData.eggPoses?.length!==zf*ih)return;let[r,a,o,c]=t.userData.kitchenPose,l=new Le;l.userData.name=Fo+"Egg station",l.position.set(r,a,o),l.rotation.y=c,s.add(l),l.attach(t),l.attach(n);for(let h of i){let u=new Le;l.add(u),new rt().setFromObject(h).getCenter(u.position),l.worldToLocal(u.position),u.attach(h)}}function pE({node:s}){let[e,,...t]=s.children,n=e.userData.eggPoses,i=[[0,0],[.003,0],[.012,.003],[.021,.012],[.023,.023],[.021,.036],[.016,.048],[.01,.056],[.003,.059],[0,.059]],r=new Bn(i.map(([u,f])=>new ge(u,f)),12),a=new at(r,new Rt({roughness:.55}),zf);a.frustumCulled=!1,a.instanceMatrix.setUsage(xt);let o=Array.from({length:zf},(u,f)=>{let d=new Ze;return d.position.fromArray(n,ih*f),d.quaternion.fromArray(n,ih*f+3),d}),c=o.map((u,f)=>new Ae().fromArray(n,ih*f+7)),l=new Le;s.add(l),l.add(a),e.visible=!1;let h=ig(l,{eggs:o,trays:t.map(u=>[u]),shell:r});return{draw(u,f){h.draw(Number.isFinite(f)?f:u*Bf),a.count=0,o.forEach((d,m)=>{d.visible&&(d.updateMatrix(),a.setMatrixAt(a.count,d.matrix),a.setColorAt(a.count++,c[m]))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},finish(){h.dispose(),e.visible=!0,l.removeFromParent(),a.dispose(),r.dispose(),a.material.dispose()}}}var og="Just One More Slice \xB7 ",mE=de.degToRad(12),No=512,Uo=3.3,na=18.56,cg=.252,Hf=1.052,gE=1.01066,rg=.9846,xE=new C(.686*.513,.985+.012*.513-Hf,.22*.513),ai=de.smoothstep,ag=s=>de.clamp(s,0,1),sh=[],bE=Array.from({length:No},(s,e)=>{let t=0;for(let r=e,a=.5;r;r>>=1,a*=.5)t+=(r&1)*a*Math.PI;let n=sh.at(-1)??0;t+=Math.round((n-t)/Math.PI)*Math.PI,sh.push(t);let i=e%2===0?1:-1;return new ht(Math.cos(t)*i,-Math.sin(t)*i,cg,0)}),yE=[[.1748,-.0312],[.1407,-.0989],[.0939,-.1487],[.0237,-.1715],[-.0505,-.165],[-.1143,-.1343],[-.1605,-.0754],[-.1722,-.0082],[-.1605,.0642],[-.1228,.1275],[-.0585,.1645],[.0115,.1768],[.0839,.1512],[.1335,.1041],[.1726,.0399],[.0771,.0523],[.0919,-.0162],[.0515,-.0736],[-.0184,-.0909],[-.0769,-.0512],[-.0947,.0159],[-.0514,.0734],[.0194,.0955],[.0028,.0019]],_E=`
uniform float breakup;
uniform int passCount;
uniform vec4 activePass;
uniform mat4 shopInverse;
bool brokenAway(vec3 point) {
  if (breakup <= 0.0) return false;
  if (breakup > 0.25) return true;
  vec2 delta = point.xz;
  float spoke = fract(atan(delta.y, delta.x) / 6.2831853) * 128.0;
  float delay = 0.012 + 0.54 * length(delta) + mod(floor(spoke) * 47.0, 127.0) * 0.0005;
  return breakup > delay + 0.020 * (1.0 - abs(fract(spoke) * 2.0 - 1.0));
}
`,vE=`
vec2 offsetXZ = pizzaPoint.xz;
if (passCount > 0 && pizzaPoint.y > 0.995 && pizzaPoint.y < 1.095 && dot(offsetXZ, offsetXZ) < 0.068) {
  float grooveDist = 0.5;
  int done = passCount - int(activePass.w);
  float radius = length(offsetXZ);
  float angle = radius > 1e-6 ? fract(atan(-offsetXZ.y, offsetXZ.x) / 3.14159265) : 0.0;
  if (done > 0) {
    int base = int(exp2(floor(log2(float(done)) + 0.00001)) + 0.5);
    float sector = angle * float(base);
    int index = int(sector);
    int midpoint = 1;
    for (int bit = 1; bit < 512; bit *= 2) {
      if (bit >= base) break;
      midpoint = midpoint * 2 + (index & 1);
      index >>= 1;
    }
    float halfGap = abs(fract(sector) - 0.5);
    float nearest = 0.5 - halfGap;
    if (midpoint < done) nearest = min(nearest, halfGap);
    grooveDist = radius * sin(nearest * 3.14159265 / float(base));
  }
  if (activePass.w > 0.5) {
    float along = dot(offsetXZ, activePass.xy);
    float across = dot(offsetXZ, vec2(-activePass.y, activePass.x));
    grooveDist = min(grooveDist, length(vec2(across, max(0.0, activePass.z - along))));
  }
  float spacing = 3.14159265 * radius / float(passCount);
  float detail = smoothstep(0.0004, 0.007, spacing);
  float scale = mix(0.13, 1.0, detail);
  float rim = 1.0 - smoothstep(0.0017, 0.0035, grooveDist / scale);
  float slit = 1.0 - smoothstep(0.00065, 0.00225, grooveDist / scale);
  float dense = smoothstep(64.0, 144.0, float(passCount));
  if (passCount >= 64) {
    float primary = radius * sin(abs(fract(angle * 64.0 + 0.5) - 0.5) * 0.049087385);
    rim = mix(rim, max(0.19 + 0.51 * rim, 1.0 - smoothstep(0.0014, 0.0031, primary)), dense);
    slit = mix(slit, max(0.08 + 0.54 * slit, 1.0 - smoothstep(0.0007, 0.00195, primary)), dense);
  }
  slit *= mix(0.68, 1.0, smoothstep(0.001, 0.005, max(spacing, radius * 0.037)));
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.64, 0.49, 0.34), rim);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.16, 0.11, 0.08), slit);
}
`;function ME(s){if(s<=Uo)return 0;if(s>=na)return No;let e=(s-Uo)/(na-Uo);return 22*e+19*e*e+(No-41)*Math.expm1(7*e)/Math.expm1(7)}function EE(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function SE(s){let e=new Le;e.visible=!1,s.add(e);let t=Math.PI*2,n=512,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=L=>L[Math.floor(i()*L.length)],a=(L,P)=>.012+.54*P+L*47%127*5e-4,o=[],c=[16762468,16768375,16572569,16757603,16765026,16095064],l=[13328681,15771492,10765598,15566922,16693092],h=[11936526,14038553,10099208,13118226],u=[...c,...l,...h,5341216],f=(L,P,z,q,V,H,G,ee,oe,K)=>{let Y=L==="red"?1.054:1.021+i()*.022;o.push({kind:L,x:P,z,y:Y,birth:q,w:H,h:G,d:ee,angle:oe,flight:K,spin:(i()-.5)*8,tint:new Ae(V),turn:(i()<.5?1:-1)*t*(1+Math.floor(i()*2)),bounce:.04+i()*.088})};for(let L=0;L<128;L++)for(let P=0;P<30;P++){let z=(L+i())*t/128,q=.246*Math.sqrt((P+i())/30),V=P%4===0,H=q>.211,G=V?.003+.009*i():.01+.013*i(),ee=r(V?u:H||i()<.22?l:c),oe=V?1.25:1.05+i()*.82,K=V?.22+.392*i():.205+.24*i();f("crumb",Math.cos(z)*q,Math.sin(z)*q,a(L,q)+.015*i(),ee,G*oe,G*(.64+.41*i()),G*(.72+.42*i()),-z,K)}for(let[L,P]of yE){let z=Math.atan2(P,L),q=Math.hypot(L,P),V=a(Math.floor((z+t)%t*128/t),q);for(let H=0;H<3;H++){let G=-z+H*t/3;f("red",L+.0149*Math.cos(G),P-.0149*Math.sin(G),V,r(h),.054,.006,.054,G,.38+i()*.18)}}let d=new Pr;d.moveTo(0,0),d.lineTo(.25,-.433),d.absarc(0,0,.5,-Math.PI/3,Math.PI/3,!1),d.closePath();let m=new Za(d,{depth:1,bevelEnabled:!1,curveSegments:8});m.translate(-.276,0,-.5).rotateX(-Math.PI/2);let x=new Ts(.55,0),g=L=>{let P=new C,z=new C,q=new C,V=L.attributes.position,H=0;for(let G=0;G<V.count;G+=3)P.fromBufferAttribute(V,G),z.fromBufferAttribute(V,G+1),q.fromBufferAttribute(V,G+2),H+=P.dot(z.cross(q));return Math.abs(H)/6},p=.00712957,y={red:g(m),crumb:g(x)},b=L=>o.reduce((P,z)=>P+(z.kind===L?y[L]*z.w*z.h*z.d:0),0),_=Math.cbrt((p-b("red"))/b("crumb"));for(let L of o)L.kind==="crumb"&&(L.w*=_,L.h*=_,L.d*=_),L.radius=Math.cbrt(y[L.kind]*L.w*L.h*L.d*3/(4*Math.PI)),L.half=L.kind==="red"?L.h*.5:L.h*.468;let S=new Map,M=(L,P)=>Math.floor(L/.04)+64*Math.floor(P/.04),w=[-65,-64,-63,-1,0,1,63,64,65],T=(L,P,z,q)=>{let V=q+z.half,H=M(L,P);for(let G of w){let ee=S.get(H+G);if(ee)for(let oe of ee){let K=(z.radius+oe.radius)*.99,Y=(oe.ex-L)**2+(oe.ez-P)**2;if(Y<K*K){let le=oe.base+(oe.half+z.half)*Math.sqrt(1-Y/(K*K));le>V&&(V=le)}}}return V};o.sort((L,P)=>L.birth+L.flight-(P.birth+P.flight));for(let L of o){let P=L.w<.013,z=Math.atan2(L.z,L.x),q=.72+.35*Math.cos(3*z-.6)+.28*Math.sin(5*z),V=i()<q*(P?.49:L.kind==="red"?.18:.094),H=1/0,G=z+(i()-.5)*(V?.68:2.4),ee=V?.297+i()*.187:(.218+.018*Math.cos(3*G+.2)+.009*Math.sin(5*G))*i()**.69;for(let K=0;K<9;K++){let Y=G+(K?(i()-.5)*.7:0),le=ee+(K?(i()-.5)*.09:0),ie=le*Math.cos(Y),ae=le*Math.sin(Y);if(V){let X=Math.min(.393/Math.max(.001,-Math.cos(Y)),.52/Math.max(.001,Math.cos(Y)),.36/Math.max(.001,-Math.sin(Y)),.329/Math.max(.001,Math.sin(Y))),D=.295+i()*(Math.min(X,.49)-.295);if(ie=Math.cos(Y)*D,ae=Math.sin(Y)*D,ie>.296&&ae>-.14&&ae<.16)continue}else if(le>.249)continue;let pe=V?rg:gE,Re=T(ie,ae,L,pe),be=Re+Math.abs(le-ee)*.21+Math.abs(Y-G)*.014;be<H&&(H=be,L.ex=ie,L.ez=ae,L.ground=pe,L.base=Re)}Number.isFinite(H)||(L.ex=.29+i()*.075,L.ez=.19+i()*.1,L.ground=rg,L.base=T(L.ex,L.ez,L,L.ground));let oe=M(L.ex,L.ez);S.has(oe)||S.set(oe,[]),S.get(oe).push(L)}for(let L of o){let P=0,z=M(L.ex,L.ez);for(let q of w)for(let V of S.get(z+q)||[])V.base>L.base&&(V.ex-L.ex)**2+(V.ez-L.ez)**2<45e-5&&(P+=V.radius);L.shade=.98-.55*ai(P,0,.067)}let E=[],v={red:m,crumb:x},A=[m,x];for(let[L,P]of Object.entries(v)){let z=o.filter(H=>H.kind===L),q=new je({toneMapped:!1});A.push(q);let V=new at(P,q,z.length);V.instanceMatrix.setUsage(xt),V.frustumCulled=!1,z.forEach((H,G)=>V.setColorAt(G,H.tint)),E.push({mesh:V,items:z}),e.add(V)}let U=new sn(.5,8).rotateX(-Math.PI/2),O=new je({color:7353109,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1});A.push(U,O);let I=new at(U,O,o.length);I.frustumCulled=!1,I.instanceMatrix.setUsage(xt),e.add(I);let F=new Ze,N=new Ae;return{update(L){if(e.visible=L>0,!e.visible)return;let P=0;for(let{mesh:z,items:q}of E){let V=0;for(let H of q){let G=L-H.birth;if(G<0)continue;let ee=ag(G/H.flight),oe=ag((G-H.flight)/H.bounce),K=ee*.975+.025*(1-(1-oe)**2),Y=H.x+(H.ex-H.x)*K,le=H.z+(H.ez-H.z)*K,ie=ee<1?H.y+(H.base-H.y)*ee+4.905*G*(H.flight-G):H.base+4.905*H.bounce*H.bounce*oe*(1-oe);if(F.position.set(Y,ie,le),F.rotation.set(H.turn*ee,H.angle+H.spin*(ee+.12*oe),Math.sin(Math.PI*ee)*H.spin,"YXZ"),F.scale.set(H.w,H.h,H.d),F.updateMatrix(),z.setMatrixAt(V,F.matrix),z.setColorAt(V,N.copy(H.tint).multiplyScalar(1+(H.shade-1)*ai(ee,.82,1))),V++,ie-H.ground<.06){let ae=1.14*(1-ai(ie-H.ground,.012,.06));F.position.set(Y,H.ground+45e-5,le),F.rotation.set(0,H.angle+H.spin*(ee+.12*oe),0),F.scale.set(H.w*ae*(H.kind==="red"?.6:1),1,H.d*ae),F.updateMatrix(),I.setMatrixAt(P++,F.matrix)}}z.count=V,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0)}I.count=P,I.instanceMatrix.needsUpdate=!0},dispose(){e.removeFromParent();for(let L of A)L.dispose()}}}function wE(s,e){let t=s.node,n=EE(e,og+"Cutter"),i=new rt().setFromObject(t),r=i.getCenter(new C),a=i.max.y-Hf,o=new Le;o.position.set(r.x,a,r.z),o.rotation.y=mE,e.add(o),o.updateMatrixWorld(!0);let c=new C(0,Hf,0),l=c.clone().add(xE),h=o.matrixWorld.clone().invert(),u={breakup:{value:0},passCount:{value:0},activePass:{value:new ht},shopInverse:{value:h}},f=[],d=[];t.traverse(E=>{if(!E.isMesh)return;f.push([E,E.material]);let v=E.material.clone();v.onBeforeCompile=A=>{Object.assign(A.uniforms,u),A.vertexShader=`uniform mat4 shopInverse;
varying vec3 pizzaPoint;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
pizzaPoint = (shopInverse * modelMatrix * vec4(transformed, 1.0)).xyz;`),A.fragmentShader=_E+`varying vec3 pizzaPoint;
`+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if (brokenAway(pizzaPoint)) discard;
`+vE)},v.customProgramCacheKey=()=>"just-one-more-slice-512-v1",v.needsUpdate=!0,E.material=v,d.push(v)});let m=new Le,x=new Le;m.position.copy(l),o.add(m),m.add(x),o.updateMatrixWorld(!0);let g=n?.parent,p=n?.matrix.clone(),y=[],b=[],_=[],S=[...d];if(n){x.attach(n),n.traverse(E=>{if(!E.isMesh)return;b.push([E,E.material]);let v=E.material.clone();v.transparent=!0,E.material=v,E.renderOrder=20,y.push(v),S.push(v)});for(let E=1;E<=16;E++){let v=m.clone(!0),A=[];v.visible=!1,v.traverse(U=>{if(!U.isMesh)return;let O=new je({color:U.material.color??16777215,vertexColors:!!U.geometry?.attributes?.color,transparent:!0,depthWrite:!1,toneMapped:!1});U.material=O,U.renderOrder=18-E,A.push(O),S.push(O)}),o.add(v),_.push({copy:v,mats:A,lag:.016*(E/16)**1.2,alpha:.12*(1-E/20)})}}let M=SE(o),w=new C;function T(E,v,A){let U=ME(E),O=Math.floor(U),I=U-O,F=sh[Math.max(0,O-1)],N=sh[Math.min(O,No-1)],L=ai(I,0,.31),P=F+(N-F)*L,z=ai(I,O===0?0:.31,1),q=O%2===0?1:-1,V=ai(E,2.48,Uo),H=ai(E,18.72,19.52),G=V*(1-H),ee=.119*(Math.sin(V*Math.PI)+Math.sin(H*Math.PI)),oe=Math.abs(1-2*z),K=.037-.012*ai(oe,.93,1),Y=O===0?0:.064*Math.sin(Math.PI*L);return v.position.copy(l).lerp(c,G),v.position.y+=G*(K+Y)+ee,v.rotation.y=P-H*Math.atan2(Math.sin(P),Math.cos(P)),A.rotation.x=Math.PI*.5*G,A.position.x=cg*q*(1-2*z)*G,U}return{draw(E,v){let A=Number.isFinite(v)?v:E>=.65?na+1.5:0,U=Math.max(0,A-na);u.breakup.value=U,M.update(U);let O=T(A,m,x),I=Math.floor(O),F=1-ai(A,na,na+.02),N=ai(A,6,13)*F,L=ai(A,13,17)*F;for(let z of y)z.opacity=1-.5*L;for(let{copy:z,mats:q,lag:V,alpha:H}of _)if(z.visible=N>0,!!z.visible){T(A-V,z,z.children[0]);for(let G of q)G.opacity=N*H*(1+.35*L)}let P=I<No&&A>=Uo&&(I===0||O-I>=.31);if(u.passCount.value=I+(P?1:0),u.activePass.value.set(0,0,0,P?1:0),P){o.updateMatrixWorld(!0),x.getWorldPosition(w).applyMatrix4(h);let z=bE[I];u.activePass.value.set(z.x,z.y,w.x*z.x+w.z*z.y,1)}return!Number.isFinite(v)},finish(){for(let[E,v]of f)E.material=v,v.needsUpdate=!0;for(let[E,v]of b)E.material=v,E.renderOrder=0;n&&g&&(g.add(n),n.matrix.copy(p),n.matrix.decompose(n.position,n.quaternion,n.scale)),M.dispose(),o.removeFromParent();for(let E of S)E.dispose()}}}var lg={prefix:og,props:[{name:"Pizza",action:"slice the pizza",audio:"justOneMoreSliceUrl",label:"Just one more slice!",animate:wE}]};var Gf="Immeasurable Chicken \xB7 ",Js=de.degToRad(-30),ia=de.smoothstep;function TE(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function AE(s,e){let t=[];return s.traverse(n=>{let i=n.userData.name;(i===e||typeof i=="string"&&i.startsWith(e+" \xB7 "))&&t.push(n)}),t}function hg(s,e){let t=Math.cos(-e),n=Math.sin(-e),i=new rt,r=new C;for(let a of s)a.updateWorldMatrix(!0,!0),a.traverse(o=>{let c=o.isMesh&&o.geometry?.attributes?.position;if(c)for(let l=0;l<c.count;l++){r.fromBufferAttribute(c,l).applyMatrix4(o.matrixWorld);let h=r.x*t+r.z*n,u=-r.x*n+r.z*t;i.expandByPoint(r.set(h,r.y,u))}});return i}function Vf(s,e,t,n){let i=Math.cos(n),r=Math.sin(n);return new C(s*i+t*r,e,-s*r+t*i)}var ug={prefix:Gf,props:[{name:"Box",movingPart:"Box lid",action:"open the box",audio:"immeasurableChickenUrl",label:"My disappointment is immeasurable, and my day is ruined.",durationMs:5620,animate:RE}]};function RE({pivot:s,origin:e},t){let n=hg([s],Js),i=Vf((n.min.x+n.max.x)*.5,n.min.y,n.max.z,Js),r=new Le;r.name="Box lid hinge",r.rotation.order="YXZ",r.rotation.y=Js,r.position.copy(i),t.add(r),r.attach(s);let a=TE(t,Gf+"Shrimp and biscuit"),o=a?a.position.y:0,c=AE(t,Gf+"Scorecard"),l=null;if(c.length){let b=hg(c,Js);l=new Le,l.name="Scorecard pivot",l.rotation.order="YXZ",l.rotation.y=Js,l.position.copy(Vf((b.min.x+b.max.x)*.5,b.min.y,b.min.z,Js)),t.add(l);for(let _ of c)l.attach(_)}let h=new yt(.011,8,6),u=new je({color:16049080,transparent:!0,opacity:0,depthWrite:!1}),f=14,d=new at(h,u,f);d.name="Biscuit dust",t.add(d);let m=new mn(.11,.34,1.35,20,1,!0),x=new je({color:16773314,transparent:!0,opacity:0,depthWrite:!1,side:bt}),g=new Oe(m,x);g.name="Solemn spotlight",g.position.set(e.x,e.y+.72,e.z),t.add(g);let p=new Ze,y=Vf((n.min.x+n.max.x)*.5,n.min.y+.03,(n.min.z+n.max.z)*.5,Js);return{draw(b,_){let S=Number.isFinite(_)?_:b*5.62,M=ia(S,.05,.75)*(1-ia(S,5.1,5.58));if(r.rotation.x=M*de.degToRad(108),a){let E=ia(S,.4,1.05)*(1-ia(S,4.95,5.45));a.position.y=o+.024*E}if(l){let E=ia(S,2.85,3.45)*(1-ia(S,5.05,5.55));l.rotation.x=-E*de.degToRad(74)}let w=de.clamp((S-.3)/1.8,0,1),T=w>0&&w<1&&Number.isFinite(_);if(d.visible=T,T){u.opacity=.55*Math.sin(Math.PI*w);for(let E=0;E<f;E++){let v=E*2.39996,A=.03+.14*w*(.6+.4*(E%4/3)),U=.02+.24*w*(.7+.3*(E%3/2));p.position.set(y.x+Math.cos(v)*A,y.y+U,y.z+Math.sin(v)*A),p.scale.setScalar(.55+.9*w),p.updateMatrix(),d.setMatrixAt(E,p.matrix)}d.instanceMatrix.needsUpdate=!0}x.opacity=.095*M},finish(){if(r.rotation.x=0,t.attach(s),r.removeFromParent(),a&&(a.position.y=o),l){l.rotation.x=0;for(let b of c)t.attach(b);l.removeFromParent()}d.removeFromParent(),h.dispose(),u.dispose(),g.removeFromParent(),m.dispose(),x.dispose()}}}var sa="Fresh Pot Coffee \xB7 ",CE=de.degToRad(-155),Mi=new C(-.1227,.2451,-.0087),Wf=-.024,fg=.04,xg=.053,rh=xg+.185,dg=.84,pg=9.35,PE=10.15,xn=[{name:"Terracotta",x:.2816,z:-.0685,start:.2,pourStart:.55,pourEnd:1.95,end:2.25},{name:"Cream",x:.4017,z:.0714,start:2.25,pourStart:2.6,pourEnd:3.85,end:4.15},{name:"Sage",x:.5016,z:-.0885,start:4.15,pourStart:4.55,pourEnd:6.35,end:6.65},{name:"Slate",x:.6018,z:.0413,start:6.65,pourStart:7.05,pourEnd:9.05,end:9.35}],mg=s=>de.clamp(s,0,1),Oo=de.smoothstep;function gg(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function IE(s=2026){let e=s>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function ah(s,e,t,n,i){let r=Math.cos(i),a=Math.sin(i),o=Mi.x*r-Mi.y*a,c=Mi.x*a+Mi.y*r;return s.set(e-o,t-c,n-Mi.z),s}function DE(s,e,t){let n=Math.cos(t),i=Math.sin(t);return s.set(e.x+Mi.x*n-Mi.y*i,e.y+Mi.x*i+Mi.y*n,e.z+Mi.z),s}function LE(s){let e=gg(s,sa+"Carafe"),t=gg(s,sa+"Carafe \xB7 Glass");if(!e||!t||e.children.includes(t))return;let n=e.parent;if(!n)return;let i=new rt().setFromObject(e).union(new rt().setFromObject(t)),r=i.getCenter(new C);r.y=i.min.y;let a=new Le;a.userData.name=sa+"Carafe",a.position.copy(r),n.add(a),e.userData.name=sa+"Carafe \xB7 Body",t.userData.name=sa+"Carafe \xB7 Glass",a.attach(e),a.attach(t)}function FE(s,e){let t=s.node,n=t.parent,i=t.matrix.clone();e.updateMatrixWorld(!0);let r=new rt().setFromObject(t),a=r.getCenter(new C);a.y=r.min.y;let o=new Le;o.name="Fresh Pot Coffee stage",o.position.copy(a),o.rotation.y=CE,e.add(o),o.updateMatrixWorld(!0);let c=new Le;o.add(c),c.attach(t);let l=[],h=IE(4207),u=new sn(.0385,20);u.rotateX(-Math.PI/2);let f=new je({color:2363655}),d=new As(.028,.0375,20);d.rotateX(-Math.PI/2);let m=new je({color:7027740,transparent:!0,opacity:.55,depthWrite:!1});l.push(u,f,d,m);let x=new Le;x.name="Mug coffee fills",o.add(x);let g=xn.map(q=>{let V=new Le,H=new Oe(u,f),G=new Oe(d,m);return G.position.y=8e-4,V.add(H,G),V.position.set(q.x,Wf,q.z),V.visible=!1,x.add(V),{stop:q,holder:V}}),p=new mn(.0045,.0075,1,10);p.translate(0,-.5,0);let y=new je({color:2691591});l.push(p,y);let b=new Oe(p,y);b.name="Coffee pour stream",b.visible=!1,o.add(b);let _=28,S=new Ts(.024,1),M=new je({color:16249575,transparent:!0,opacity:.28,depthWrite:!1});l.push(S,M);let w=new at(S,M,_);w.name="Coffee steam",w.frustumCulled=!1,w.instanceMatrix.setUsage(xt),w.visible=!1,o.add(w);let T=Array.from({length:_},(q,V)=>({mugIdx:V%xn.length,offset:h(),speed:.38+h()*.28,swirl:(h()-.5)*.028,phase:h()*Math.PI*2,scale:.65+h()*.75})),E=new C(0,0,0),v=new C,A=new C,U=new C,O=new C,I=new C,F=new C(0,-1,0),N=new Tt,L=new Ze;function P(q,V){let H=!Number.isFinite(V),G=H?8.2:Math.max(0,V),ee=g.map(({stop:ie,holder:ae})=>{let pe=H?1:mg((G-ie.pourStart)/(ie.pourEnd-ie.pourStart));if(ae.visible=pe>.005,ae.visible){let Re=de.lerp(Wf,fg,pe),be=de.lerp(.93,1,pe);ae.position.set(ie.x,Re,ie.z),ae.scale.set(be,1,be)}return pe}),oe=0,K=-1,Y=0;if(H){oe=dg;let ie=xn[xn.length-1];ah(c.position,ie.x,rh,ie.z,oe),c.rotation.set(0,0,oe),K=xn.length-1,Y=1}else if(G<xn[0].start){let ie=Oo(G,0,xn[0].start);c.position.set(0,.05*ie,0),c.rotation.set(0,0,0)}else if(G<pg){let ie=0;for(let J=0;J<xn.length;J++)G>=xn[J].start&&(ie=J);let ae=xn[ie],pe=ie>0?xn[ie-1]:null,Re=Oo(G,ae.start,ae.pourStart),be=Oo(G,ae.pourStart-.08,ae.pourStart+.16),X=1-Oo(G,ae.pourEnd-.14,ae.pourEnd+.12);Y=mg(be*X);let D=ie===3&&Y>.2?Math.sin(G*14)*.012*Y:0;oe=de.lerp(.14,dg,Y)+D*1.4,pe?(ah(v,pe.x,rh+.04,pe.z,.14),v.y=Math.max(.16,v.y)):(v.copy(E),v.y=.05),ah(A,ae.x,rh+D,ae.z,oe),A.y=Math.max(.14,A.y),c.position.lerpVectors(v,A,Re),c.position.y+=Math.sin(Re*Math.PI)*(pe?.045:.08),c.rotation.set(0,0,oe),Y>.15&&(K=ie)}else{let ie=Oo(G,pg,PE),ae=xn[xn.length-1];oe=de.lerp(.14,0,ie),ah(v,ae.x,rh,ae.z,.14),v.y=Math.max(.16,v.y),c.position.lerpVectors(v,E,ie),c.position.y+=Math.sin(ie*Math.PI)*.11,c.rotation.set(0,0,oe)}if(K>=0&&Y>.15){let ie=xn[K],ae=ee[K],pe=de.lerp(Wf,fg,ae);DE(U,c.position,oe),O.set(ie.x,pe,ie.z),I.subVectors(O,U);let Re=I.length();if(Re>.02){b.visible=!0,b.position.copy(U),N.setFromUnitVectors(F,I.normalize()),b.quaternion.copy(N);let be=.65+.45*Y;b.scale.set(be,Re,be)}else b.visible=!1}else b.visible=!1;let le=ee.some(ie=>ie>.05);if(w.visible=le,le){let ie=0;for(let ae=0;ae<_;ae++){let pe=T[ae],Re=ee[pe.mugIdx];if(Re<=.08)continue;let be=xn[pe.mugIdx],X=H?pe.offset*.75+.12:(G*pe.speed+pe.offset)%1,D=Math.sin(X*Math.PI)*pe.scale*Math.min(1,Re*1.4);D<=.05||(L.position.set(be.x+Math.sin(G*2+pe.phase+X*3.5)*pe.swirl*(1+X*1.8),xg+.015+X*.22,be.z+Math.cos(G*1.8+pe.phase+X*3.5)*pe.swirl*(1+X*1.8)),L.rotation.set(X*1.5,pe.phase,X),L.scale.setScalar(D),L.updateMatrix(),w.setMatrixAt(ie++,L.matrix))}w.count=ie,w.instanceMatrix.needsUpdate=!0}return H}function z(){t&&n&&(n.add(t),t.matrix.copy(i),t.matrix.decompose(t.position,t.quaternion,t.scale)),o.removeFromParent();for(let q of l)q.dispose()}return{draw:P,finish:z}}var bg={prefix:sa,install:LE,props:[{name:"Carafe",action:"ask who wants coffee",audio:"freshPotCoffeeUrl",label:"WHO WANTS COFFEE?! I just made a fresh pot of coffee!",animate:FE}]};var UE={"ham-cheese":W0,"french-alliums":q0,ninos:K0,"apricot-villa":sg,"just-one-more-slice":lg,"immeasurable-chicken":ug,"fresh-pot-coffee":bg},yg=3.5;function _g(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function oh(s){let e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function NE(s,e,t){let n=new Le;return n.position.copy(t),s.add(n),n.attach(e),n}function vg(s,[e,t],n,i,r,a){let o=UE[s];if(!o||!i.surface)return;let{prefix:c,props:l}=o,{tour:h}=i,u=h.querySelector("#explore-reaction-status");o.install?.(t);let f=oh(t);e.traverse(b=>{b.userData.name?.startsWith(c)&&f.push(...oh(b))});let d=[];for(let b of l){let _=_g(t,c+b.name);if(!_||b.audio&&!h.dataset[b.audio])continue;let S=new rt().setFromObject(_),M={...b,node:_,bounds:S,meshes:oh(_)};if(b.movingPart){let w=b.movingPart===b.name?_:_g(t,c+b.movingPart);if(w){let T=w===_?S:new rt().setFromObject(w);M.origin=T.getCenter(new C),M.origin.y=T.min.y,M.pivot=NE(t,w,M.origin),M.movingMeshes=w===_?M.meshes:oh(w),w!==_&&(M.meshes.push(...M.movingMeshes),M.bounds.union(T))}}d.push(M)}if(!d.length)return;let m=!1,x;function g(b,_){if(x||!m||document.hidden||!t.visible||!d.some(M=>M.bounds.distanceToPoint(n.position)<=yg)||(b.setFromCamera(_,n),!d.some(M=>b.ray.intersectsBox(M.bounds))))return;b.far=yg;let S=b.intersectObjects(f,!1)[0];if(S)return d.find(M=>M.meshes.includes(S.object))}function p(){if(!x)return;let{animation:b,audio:_,frame:S,timer:M}=x;x=null,S!=null&&cancelAnimationFrame(S),M!=null&&clearTimeout(M),_&&(_.onerror=_.onended=_.onplaying=null,_.pause(),_.removeAttribute("src"),_.load()),u&&(u.textContent=""),b?.finish(),t.updateMatrixWorld(),i.cancel(),i.refresh(!1),a()}function y(b){if(x)return;let _={};x=_;let S=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){if(x!==_||_.started)return;_.started=!0,u&&(u.textContent=b.label);let T=b.animate(b,t,n);if(_.animation=T,!T)return;if(S){T.draw(.65,1/0),a();return}let E=performance.now();function v(){if(_!==x)return;let{audio:A}=_,U=A?A.currentTime/(A.duration||1):(performance.now()-E)/b.durationMs,O=T.draw(Math.min(U,1),A?.currentTime);a(),_.frame=O?null:requestAnimationFrame(v)}v()}if(!b.audio){_.timer=setTimeout(p,b.durationMs),M();return}let w=new Audio;_.audio=w,w.volume=.35,w.onplaying=M,w.onended=p,w.onerror=()=>{x===_&&p()},w.src=h.dataset[b.audio],w.play().catch(w.onerror)}return i.register(g,y),document.addEventListener("visibilitychange",()=>{document.hidden&&p()},{signal:r}),r.addEventListener("abort",p,{once:!0}),{update(b){let _=(b?.[0]??0)>=.999&&d.some(S=>S.bounds.distanceToPoint(n.position)<=6);_!==m&&(m=_,_||p())}}}var qf=3.5,Xf=.13,jf=new rt(new C(19.22,.69,75.86),new C(20.55,.97,76.44));function OE(s,e){let{index:t,attributes:{position:n}}=s.geometry,i=Array.from({length:n.count},(c,l)=>l);function r(c){for(;i[c]!==c;)c=i[c];return c}for(let c=0;c<t.count;c+=3){let l=r(t.getX(c));i[r(t.getX(c+1))]=l,i[r(t.getX(c+2))]=l}let a=new Map,o=new C;for(let c=0;c<n.count;c++){let l=r(c);a.has(l)||a.set(l,new rt),a.get(l).expandByPoint(o.fromBufferAttribute(n,c).applyMatrix4(s.matrixWorld))}return Array.from(a.values(),c=>{let l=c.getCenter(new C),h=c.max.y-c.min.y,u=c.clone().expandByScalar(.002);return u.min.y-=h*.35,u.max.y+=h*.94,{center:l,action:"find the lamb sauce",meshes:e,regions:[u]}})}function Mg(s,e,t,n){let{tour:i,surface:r}=t,a=i?.dataset.lambSauceUrl;if(!r||!a)return;let o=[],c=[],l={action:"check the order",meshes:[],regions:[jf]},h;for(let S of s)S.traverse(M=>{let w=M.userData.name;!M.isMesh||!w?.startsWith("The Sauce \xB7 ")||(w==="The Sauce \xB7 Printed labels"&&(h=M),(w==="The Sauce \xB7 Printed labels"||w==="The Sauce \xB7 House sauce")&&c.push(M),w==="The Sauce \xB7 Service plates"&&l.meshes.push(M),M.userData.walkable&&o.push(M))});if(!h)return;let u=new C,f=new rt().setFromObject(h).union(jf),d=OE(h,c),m,x=!1,g=null,p=0;function y(S,M){if(!x||g||performance.now()<p||document.hidden||f.distanceToPoint(e.position)>qf)return!1;S.setFromCamera(M,e);let w=S.ray,T=w.intersectBox(jf,u)?u.distanceTo(e.position):1/0,E=l,v=1/0;for(let A of d){let U=A.center.distanceTo(e.position);if(U>qf||U>T+Xf)continue;let O=w.distanceSqToPoint(A.center);O>Xf**2||Math.abs(U-T)<Xf&&O>=v||(T=U,v=O,E=A)}if(T>qf)return!1;if(S.far=T-.05,!S.intersectObjects(o,!1).length)return E}function b(){if(t.cancel(),!g)return;let S=g;g=null,S.onended=S.onerror=null,S.pause(),S.removeAttribute("src"),S.load(),t.refresh(),x&&!n.aborted&&p>performance.now()&&(m=setTimeout(()=>t.refresh(),p-performance.now()+1))}function _(){if(g||performance.now()<p)return;clearTimeout(m);let S=new Audio;g=S,S.volume=.35,S.onended=b;let M=()=>{g===S&&b()};S.onerror=M,S.src=a,S.play().then(()=>{g===S&&(p=performance.now()+3e3)},M)}return t.register(y,_),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},{signal:n}),n.addEventListener("abort",()=>{clearTimeout(m),b()},{once:!0}),{update(S){let M=(S?.[0]??0)>=.999;!M&&x&&clearTimeout(m),x=M,!M&&g&&b()}}}function kE(s,e,t){let{position:[n,,i],yaw:r,halfSize:[a,o]}=s.walk.stops[e],{id:c}=s.stops[e],{door:l,entry:h}=t.userData,u=Math.sign(l),f=Math.cos(r),d=Math.sin(r),m=t.getObjectByName(c+"-walls"),x=t.getObjectByName(c+"-roof");for(let g of t.children)g.material.toneMapped=!1;return{root:t,update(g,p,y){let b={library:.34,bedroom:.32,bakery:.24,"corporate-office":.065}[c]??.12,_=e===0&&p>0?p/.58:Math.abs(g-e)/b,S=de.smoothstep(_,.13,.64),M=de.smoothstep(_,.56,.98);m.scale.y=de.lerp(S,1,y),m.visible=m.scale.y>0,x.scale.setScalar(de.lerp(M,1,y)),x.visible=x.scale.x>0},blocks(g,p,y){let b=(g-n)*f-(p-i)*d,_=(g-n)*d+(p-i)*f,S=y+.16;return Math.abs(b-u*a)<S&&Math.abs(_)<o+S||Math.abs(_-o)<S&&Math.abs(b-l)>h-S&&Math.abs(b)<a+S}}}function Eg(s,e,t){let n=t.children.map(i=>{let r=s.stops.findIndex(a=>a.id===i.name);return kE(s,r,i)});return{root:t,update(i,r,a){for(let o of n)o.update(i,r,a)},gap(i,r,a,o,c){return n.some(l=>l.blocks(i,r,c))?null:e.gap(i,r,a,o,c)}}}var BE={id:"stock-pot",minX:85.75,maxX:94.375,minZ:-45.5,maxZ:-33,foundation:1.095},ch=[{id:"unmelted",minX:-25.25,maxX:-12,minZ:25,maxZ:33.25},{id:"chilli-jam",minX:25.75,maxX:34.25,minZ:19.5,maxZ:29},BE,{id:"sauce",minX:11.75,maxX:28.25,minZ:60,maxZ:90,floors:[{minX:18.25,maxX:21.75,minZ:61.5,maxZ:63.75,level:-.62},{minX:17.36,maxX:22.64,minZ:63.75,maxZ:66.4,level:-.38},{minX:13,maxX:27,minZ:66.4,maxZ:87.2,level:-.365}]},{id:"ham-cheese",minX:10.75,maxX:20,minZ:-89.25,maxZ:-79.5},{id:"french-alliums",minX:38.75,maxX:48.75,minZ:-8.75,maxZ:.25},{id:"ninos",minX:34.75,maxX:46.75,minZ:49.75,maxZ:62},{id:"apricot-villa",minX:-34,maxX:-19,minZ:62,maxZ:76},{id:"just-one-more-slice",minX:70.5,maxX:83,minZ:-57.25,maxZ:-43.25},{id:"immeasurable-chicken",minX:74.25,maxX:87.75,minZ:-31.25,maxZ:-16.75},{id:"fresh-pot-coffee",minX:-63.75,maxX:-52,minZ:62.5,maxZ:75.25}];function Sg(s,e,t){let n=ch.filter(l=>s?.[l.id]).map(l=>({bounds:l,root:null,loading:!1,retryAt:0,distance:1/0})),i=!1,r=!1,a=null;function o(){i&&a===null&&n.some(l=>!l.root&&!l.loading&&!l.retryAt)&&(a=setTimeout(()=>{a=null,c()},300))}function c(){if(!i)return;let l=n.filter(m=>m.loading).length,h=n[0],u=r&&h?.distance<25&&!h.root&&!h.loading;if(l>=(u?2:1))return;let f=n.find(m=>!m.root&&!m.loading&&!m.retryAt);if(!f||l&&f!==h)return;let{id:d}=f.bounds;f.loading=!0,e(s[d],!u,d).then(m=>{f.root=m,m.visible=f.distance<50,i&&m.visible&&t()},m=>{m.name==="AbortError"&&!i||(f.retryAt=performance.now()+15e3,console.warn("Could not load interior",d,m))}).finally(()=>{f.loading=!1,o()})}return{update({x:l,z:h},u){r=u;for(let f of n){let{minX:d,maxX:m,minZ:x,maxZ:g}=f.bounds;f.distance=Math.hypot(Math.max(d-l,l-m,0),Math.max(x-h,h-g,0)),f.root&&(f.root.visible=f.distance<50),r&&f.distance<50&&f.retryAt&&performance.now()>=f.retryAt&&(f.retryAt=0)}return n.sort((f,d)=>f.distance-d.distance),i||(i=!0,o()),r&&n[0]?.distance<50&&c(),n.some(f=>f.loading&&f.distance<50)},pause(){i=!1,clearTimeout(a),a=null}}}var Tg=1.65,wg=([s,,e])=>new ge(s,e);function zE(s,e=kl(s.walk.outline)){let t=s.walk.entrances.map(({threshold:i,end:r,width:a,depth:o},c)=>{let l=wg(r),h=l.clone().sub(wg(i)).normalize(),u=new ge(h.y,-h.x),f=l.clone().addScaledVector(h,.1-o/2),{position:d,yaw:m,halfSize:x,scale:g,width:p}=s.walk.stops[c];return{center:f,normal:h,tangent:u,width:a,depth:o,level:r[1]-.015,position:d,cos:Math.cos(m),sin:Math.sin(m),halfSize:x,scale:g,roomWidth:p,roomLevel:i[1]}});function n(i,r){let a=bo(s.walk,i,r),o=a+.19;for(let{center:f,tangent:d,normal:m,width:x,depth:g,level:p}of t){let y=i-f.x,b=r-f.y,_=Math.abs(y*d.x+b*d.y)-x/2,S=Math.abs(y*m.x+b*m.y)-g/2,M=Math.hypot(Math.max(0,_),Math.max(0,S));o=de.lerp(p,o,de.smoothstep(M,0,2))}let c=1;for(let{position:f,cos:d,sin:m,halfSize:x,roomLevel:g,scale:p,roomWidth:y}of t){let b=i-f[0],_=r-f[2],S=Math.max(0,Math.abs(d*b-m*_)-x[0]),M=Math.max(0,Math.abs(m*b+d*_)-x[1]),w=Math.hypot(S,M),T=1-de.smoothstep(w,0,y);c=Math.max(c,1+(p-1)*T),w<1.5&&(o=de.lerp(g,o,de.smoothstep(w,0,1.5)))}let l=1/0,h=a;for(let{minX:f,maxX:d,minZ:m,maxZ:x,foundation:g,floors:p}of ch){let y=Math.hypot(Math.max(f-i,i-d,0),Math.max(m-r,r-x,0));if(l=Math.min(l,y),!y&&g!=null&&(h=Math.max(h,g)),!y&&p)for(let b of p)i>=b.minX&&i<=b.maxX&&r>=b.minZ&&r<=b.maxZ&&(h=Math.max(h,b.level))}return c=de.lerp(1,c,de.smoothstep(l,0,4)),{floor:de.lerp(h,o,de.smoothstep(l,0,1)),eyeHeight:Tg*c}}return{constrain:(i,r)=>e.constrain(i,r,rs),sample:n}}function Ag(s,e,t){let n=zE(s,e),i=Dm(n,t,s.stops.map(c=>c.pose.eye)),r=null,a=0,o=0;return(c,l)=>{if(!l?.length){r=null,o=0;return}if(c.rotation.reorder("YXZ"),!r){if(r=i.spawn(c.position.x,c.position.z),!r)return;a=c.rotation.y}let[h,u,f,d,m,x=0,g=0,p=0,y=0]=l,b=a+u,_=Math.sin(b),S=Math.cos(b),{x:M,z:w}=r,{x:T,z:E,feet:v,height:A}=i.move(r,M+d*S-m*_,w-d*_-m*S,x,y);if(p===0)o=0;else if(g>0){let I=Math.hypot(T-M,E-w);o=(o+I/g)%1}let{eyeHeight:U}=n.sample(T,E),O=Math.sin(2*Math.PI*o)*p*(U/Tg);c.position.lerp(new C(T,v+A-yo+O,E),h),c.rotation.y+=h*Math.atan2(Math.sin(b-c.rotation.y),Math.cos(b-c.rotation.y)),c.rotation.x=de.lerp(c.rotation.x,f,h),c.fov=de.lerp(c.fov,65,h),c.view.offsetX*=1-h,c.view.offsetY*=1-h,c.updateProjectionMatrix(),c.updateMatrixWorld(!0)}}function Rg(s){let e=new Set,t=new Set,n=new Set,i=new Set;s.traverse(r=>{if(r.isMesh){e.add(r.geometry),r.skeleton&&i.add(r.skeleton);for(let a of Array.isArray(r.material)?r.material:[r.material])t.add(a),Object.values(a).forEach(o=>{o?.isTexture&&n.add(o)})}}),i.forEach(r=>r.dispose()),n.forEach(r=>{r.dispose(),r.source?.data?.close?.()}),t.forEach(r=>r.dispose()),e.forEach(r=>r.dispose())}function HE(s,e,t){let n=new Gs().setMeshoptDecoder(xo),i=new Bt(60,1,.08,650),r=new On,a=new Set,o,c,l=!1;async function h(m){let x=await fetch(m,{signal:AbortSignal.any([t,AbortSignal.timeout(6e4)])});if(!x.ok)throw Error("Chapter asset unavailable");return x}async function u(m){let x=Number(m.closest("article").dataset.panel),g=e[x],p=await(await h(g)).arrayBuffer();if(t.aborted)return;let{scene:y}=await n.parseAsync(p,new URL(".",new URL(g,document.baseURI)).href);try{if(t.aborted)return;y.traverse(M=>{if(M.isMesh)for(let w of[].concat(M.material))(w.isMeshBasicMaterial||w.transmission>0)&&(w.toneMapped=!1),Ul(w)}),r.add(y);let b=Math.min(960,Math.ceil(m.clientWidth*(devicePixelRatio||1))),_=Math.round(b*945/1080);o.setSize(b,_,!1),Ol(i,c,x,b,_,[0,0,b,_]),o.render(r,i);let S=document.createElement("canvas");S.width=b,S.height=_,S.setAttribute("aria-hidden","true"),S.getContext("2d").drawImage(o.domElement,0,0),m.append(S)}finally{r.remove(y),Rg(y)}}async function f(){if(!(l||document.hidden||!a.size||t.aborted)){l=!0;try{if(!o){if(c=await(await h(s.dataset.villageLayoutUrl)).json(),t.aborted)return;o=new Vr({alpha:!0,antialias:!0,logarithmicDepthBuffer:!0}),o.toneMapping=Lr;let m=c.lighting;o.toneMappingExposure=2**m.exposure,r.add(new Ps(new Ae(...m.sky_color),"#869956",m.sky_strength));let x=new Oi(new Ae(...m.sun_color),m.sun_energy);x.position.fromArray(m.sun_direction_y_up),r.add(x)}for(;a.size&&!document.hidden&&!t.aborted;){let[m]=a;a.delete(m),d.unobserve(m);try{await u(m)}catch(x){t.aborted||console.warn("Using chapter poster",x)}}}catch(m){d.disconnect(),t.aborted||console.warn("Using About chapter posters",m)}finally{l=!1}}}let d=new IntersectionObserver(m=>{for(let{target:x,isIntersecting:g}of m)g?a.add(x):a.delete(x);f()},{rootMargin:"100px"});s.querySelectorAll(".story-panel figure").forEach(m=>d.observe(m)),document.addEventListener("visibilitychange",f,{signal:t}),t.addEventListener("abort",()=>{d.disconnect(),a.clear(),o?.dispose(),o?.forceContextLoss(),s.querySelectorAll(".story-panel figure canvas").forEach(m=>m.remove())},{once:!0})}function eA(s,e){let t=new Vr({canvas:s,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});t.outputColorSpace=Vt,t.toneMapping=Lr,t.shadowMap.enabled=!1,t.transmissionResolutionScale=1,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=new Bt(60,1,.08,650),i=new On;i.background=new Ae("#c6e0ed"),i.fog=new Ia("#c6e0ed",100,300);let r=new Oe(new yt(480,24,12),new gt({side:Gt,depthWrite:!1,toneMapped:!1,uniforms:{top:{value:new Ae("#70b6e1")},bottom:{value:new Ae("#e4edcf")}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 bottom;void main(){float h=smoothstep(-.05,.65,normalize(v).y);gl_FragColor=vec4(mix(bottom,top,h),1.);
#include <colorspace_fragment>
}`}));i.add(r);let a=!1,o=null,c=null,l=_m(t),h=new Set,u=new Set,f=new Map,d=new Set,m=()=>{s.dataset.loadedModels=String(f.size),s.dataset.previewModels=String(d.size),s.dispatchEvent(new Event("villageassetready"))};async function x(X,D=!1,J="auto"){if(a)throw new DOMException("Disposed","AbortError");let se=new AbortController;h.add(se);let Z=setTimeout(()=>se.abort(),6e4);try{let te=await fetch(X,{signal:se.signal,priority:J});if(!te.ok)throw Error("Village asset unavailable");return await(D?te.json():te.arrayBuffer())}finally{clearTimeout(Z),h.delete(se)}}let g=new Gs().setMeshoptDecoder(xo);function p(X){let D=new Set,J=new Set,se=new Set;X.traverse(Z=>{Z.isInstancedMesh&&Z.dispose(),Z.geometry&&D.add(Z.geometry);for(let te of Z.material?Array.isArray(Z.material)?Z.material:[Z.material]:[]){J.add(te);for(let ye of Object.values(te))ye?.isTexture&&!ye.isRenderTargetTexture&&se.add(ye)}}),D.forEach(Z=>Z.dispose()),se.forEach(Z=>{Z.source?.data?.close?.(),Z.dispose()}),J.forEach(Z=>Z.dispose())}let y,b,_,S,M,w,T,E,v,A,U=e.initialStop??0,O=Sm(t),I=new AbortController,F=Lm(s,I.signal,L),N=Fm(t,n,I.signal);function L(){if(a)return;t.render(i,n);let X=t.info.render.calls;return F.focus&&N(F.focus),X}let P=new Gs().setMeshoptDecoder(Em(xo,I.signal));async function z(X,D,{preview:J=!1,streamed:se=!1,background:Z=!1}={}){let te=await x(D,!1,Z?"low":"auto");if(a)throw new DOMException("Disposed","AbortError");let ye=se?P:g,{scene:xe}=await ye.parseAsync(te,new URL(".",new URL(D,document.baseURI)).href);if(a)throw p(xe),new DOMException("Disposed","AbortError");u.add(xe);try{let B=new Set;xe.traverse(j=>{if(j.isMesh)for(let re of[].concat(j.material))B.add(re)});let R=()=>{for(let j of B)(j.isMeshBasicMaterial||j.transmission>0)&&(j.toneMapped=!1),J||(Ul(j),l.apply(j))};if(se?await O.prepare(xe,n,i,B,R):R(),a)throw new DOMException("Disposed","AbortError")}catch(B){throw u.delete(xe)&&p(xe),B}if(X==="exteriors"||X==="mascot")return xe;if(X===null)return xe.visible=!1,i.add(xe),xe;let me=f.get(X);i.add(xe),f.set(X,xe),J?d.add(X):d.delete(X),me&&(i.remove(me),u.delete(me),p(me)),s.dataset.residentModels=String(f.size-Number(f.has("world")))}async function q(X,D){if(D)try{await z(X,D,{preview:!0});return}catch(J){if(a)throw J}await z(X,X==="world"?e.world:e.models[X])}let V=[],H=Sg(e.interiors,async(X,D,J)=>{let se=await z(null,X,{streamed:!0,background:D});if(J==="sauce"&&!a)S=Mg([f.get("world"),se],n,F,I.signal),S?.update(v);else if(J==="chilli-jam"&&!a)M=L0([f.get("world"),se],n,F,I.signal),M?.update(v);else if(J==="stock-pot"&&!a)T=z0([f.get("world"),se],n,F,I.signal,L),T?.update(v);else if(J==="unmelted"&&!a)w=I0([f.get("world"),se],n,F,I.signal,L),w?.update(v);else if(!a){let Z=vg(J,[f.get("world"),se],n,F,I.signal,L);Z&&(V.push(Z),Z.update(v))}return se.updateMatrixWorld(),se},()=>{F.refresh(!1),L()}),G=!1,ee=!1;async function oe(){G=!0;try{let X=await x(e["oiia-cat"]),D=await g.parseAsync(X,new URL(".",new URL(e["oiia-cat"],document.baseURI)).href),J=D.scene.getObjectByName("Tabby"),se=D.scenes.find(Z=>Z.name==="Chorus")?.getObjectByName("Dancer");if(a||!J?.isMesh||!J.geometry.hasAttribute("_part")){if(se?.geometry.dispose(),p(D.scene),a)return;throw Error("Missing tabby mesh or pose data")}_=C0(i,n,F,E,L,r,J,se?.geometry),_.update(v),F.refresh(!1),J.visible&&L()}catch(X){a||(ee=!0,console.warn("Village cat could not load",X))}finally{G=!1}}function K(X){v=X;for(let D of ae)D(X);_?.update(X),S?.update(X),M?.update(X),w?.update(X),T?.update(X);for(let D of V)D.update(X);F.refresh(!1)}function Y(){F.refresh(!1),L()}let le=Um(Y);function ie(X,D,J){let se,Z=!1,te=null;I.signal.addEventListener("abort",()=>clearTimeout(te),{once:!0});async function ye(){Z=!0;try{let me=await z("mascot",e[X],{background:!0});if(a)return;se=J(me,n,F,I.signal,le,E),u.delete(me),u.add(se.group),i.add(se.group),se.update(v),se.group.visible&&Y()}catch(me){if(a)return;console.warn(X+" could not load",me),se||(te=setTimeout(()=>{te=null,xe(v)},15e3))}finally{Z=!1}}function xe(me){e[X]&&me?.length&&!se&&!Z&&n.position.distanceTo(D)<32&&te===null&&ye(),se?.update(me)}return xe}let ae=[ie("penguini",Sf,c0),ie("waddle-on",Jr,u0),ie("falling-bread",Zl,(...X)=>y0(o.walk,...X)),ie("cattatouille",jl,r0),ie("pandacotta",Gl,$m),ie("terrimisu",Hl,jm),ie("owlfredo",Bl,Hm)],pe=Rm(),Re=new Xe,be={ready:null,draw(X,D,J,se,Z=0,te,ye){if(a||!A)return!1;(t.domElement.clientWidth!==D||t.domElement.clientHeight!==J||s.dataset.cssSize!==`${D},${J}`)&&(t.setSize(D,J,!1),s.dataset.cssSize=`${D},${J}`);let{backwards:xe,offset:me}=pe(o,X);Ol(n,o,X,D,J,se,xe,Z,te,me),b(n,ye),y.update(X,Z,ye?.[0]??0);let B=H.update(n.position,!!ye?.length);ye?.length?e["oiia-cat"]&&!_&&!G&&!ee&&oe():ee=!1,K(ye);let R=L(),j=A.update(X,xe,ye?.length?n.position:null),re=j&&!f.has(j.index)?j:null;O.update(!Re.equals(n.matrixWorld),!!re,d.has(j?.index)||B),Re.copy(n.matrixWorld),s.dataset.waitingRoom=re?String(re.index):"",s.dataset.roomFailed=String(re?.state==="failed"),s.dataset.progress=String(X),s.dataset.renderer="three-village",s.dataset.ready="true",s.dataset.calls=String(R),s.dataset.cameraEye=JSON.stringify(n.position.toArray()),s.dataset.projection=JSON.stringify(n.projectionMatrix.elements);let ue=Math.round(X),ne=[];for(let Ee of o.stops[ue].framing.extrema){let Me=new C(...Ee).project(n);ne.push([(Me.x+1)*D/2,(1-Me.y)*J/2])}return s.dataset.modelBounds=JSON.stringify([Math.min(...ne.map(Ee=>Ee[0])),Math.min(...ne.map(Ee=>Ee[1])),Math.max(...ne.map(Ee=>Ee[0])),Math.max(...ne.map(Ee=>Ee[1]))]),!0},pauseStreaming(){F.cancel(),K(null),A?.pause(),H.pause(),O.pause()},dispose(){a||(a=!0,A?.pause(),H.pause(),I.abort(),O.dispose(),_?.dispose(),h.forEach(X=>X.abort()),u.forEach(p),u.clear(),f.clear(),d.clear(),p(r),c?.dispose(),l.dispose(),t.dispose(),s.dataset.ready="false")}};return s.dataset.renderer="three-village",s.dataset.animations="0",s.dataset.residentModels="0",s.dataset.loadedModels="0",s.dataset.previewModels="0",s.dataset.bakedShadows="true",s.dataset.totalModels=String(e.models.length+1),s.dataset.ready="false",be.ready=(async()=>{try{let[X,D,J]=await Promise.all([x(e.layout,!0),x(e.collision,!0),z("exteriors",e.exteriors)]);if(o=X,a)throw new DOMException("Disposed","AbortError");if(o.stops.length!==e.models.length)throw Error("Village/story mismatch");let se=kl(o.walk.outline);y=Eg(o,Im(D),J),i.add(y.root),E=y;let Z=E;e["falling-bread"]&&(Z=g0(Z)),e["waddle-on"]&&(Z=h0(Z)),e.cattatouille&&(Z=s0(Z)),e.pandacotta&&(Z=Zm(Z)),e.owlfredo&&(Z=zm(Z)),e.terrimisu&&(Z=Xm(Z)),b=Ag(o,se,Z);let te=o.lighting;t.toneMappingExposure=2**te.exposure,i.add(new Ps(new Ae(...te.sky_color),"#869956",te.sky_strength));let ye=new Oi(new Ae(...te.sun_color),te.sun_energy);ye.position.fromArray(te.sun_direction_y_up),i.add(ye);let xe=new On;xe.background=new Ae(...te.sky_color).multiplyScalar(te.sky_strength);let me=new Oe(new Ct(400,400),new je({color:"#56842e"}));me.rotation.x=-Math.PI/2,me.position.y=-15,xe.add(me);let B=new is(t);c=B.fromScene(xe,.04),i.environment=c.texture,B.dispose(),p(me);let R=new Map([["world",null],[0,null],[U,null]]);o.stops.forEach(({id:ne},Ee)=>{R.has(Ee)||R.set(Ee,e.previews?.[ne])}),s.dataset.openingModels=String(R.size),m();let j=R.entries();async function re(){for(let[ne,Ee]of j)await q(ne,Ee),m()}if(await Promise.all(Array.from({length:Math.min(3,R.size)},re)),a)throw new DOMException("Disposed","AbortError");let ue=new Set(o.stops.map((ne,Ee)=>Ee).filter(ne=>!d.has(ne)));return A=wm(o.stops,U,ne=>z(ne,e.models[ne],{streamed:!0}),()=>{a||m()},{detailedRooms:ue,previews:d}),!0}catch(X){throw be.dispose(),X}})(),be.ready.catch(()=>{}),be}export{eA as createVillage,HE as mountReader};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
