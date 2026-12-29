var Od=0,Jh=1,kd=2;var Zh=1,Bd=2,di=3,$n=0,Gt=1,xt=2,pi=0,Ci=1,vn=2,$h=3,Qh=4,zd=5,Yi=100,Hd=101,Vd=102,Gd=103,Wd=104,qd=200,Xd=201,jd=202,Kd=203,dc=204,pc=205,Yd=206,Jd=207,Zd=208,$d=209,Qd=210,ep=211,tp=212,np=213,ip=214,Uc=0,Nc=1,Oc=2,gs=3,kc=4,Bc=5,zc=6,Hc=7,eu=0,sp=1,rp=2,Oi=0,ap=1,op=2,cp=3,lp=4,hp=5,Cr=6,up=7,Uh="attached",fp="detached",tu=300,Ps=301,Is=302,Vc=303,Gc=304,so=306,Un=1e3,Ln=1001,dr=1002,tn=1003,Wc=1004;var Ds=1005;var Nt=1006,Pr=1007;var mn=1008;var ei=1009,nu=1010,iu=1011,Ir=1012,qc=1013,Qi=1014,Bn=1015,Ls=1016,Xc=1017,jc=1018,Dr=1020,su=35902,ru=35899,au=1021,ou=1022,Cn=1023,pr=1026,Lr=1027,Kc=1028,Yc=1029,Fr=1030,Jc=1031;var Zc=1033,ro=33776,ao=33777,oo=33778,co=33779,$c=35840,Qc=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,rl=37808,al=37809,ol=37810,cl=37811,ll=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,bl=37821,yl=36492,_l=36494,vl=36495,Ml=36283,El=36284,Sl=36285,wl=36286;var xs=2300,bs=2301,fc=2302,Nh=2400,Oh=2401,kh=2402,dp=2500;var cu=0,lo=1,Ur=2,pp=3200,mp=3201;var lu=0,gp=1,ki="",Vt="srgb",nn="srgb-linear",ba="linear",vt="srgb";var ps=7680;var Bh=519,xp=512,bp=513,yp=514,hu=515,_p=516,vp=517,Mp=518,Ep=519,mc=35044,yt=35048;var uu="300 es",Zn=2e3,ya=2001;function fu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sp(){let s=mr("canvas");return s.style.display="block",s}var Xf={},gr=null;function _a(...s){let e="THREE."+s.shift();gr?gr("log",e,...s):console.log(e,...s)}function qe(...s){let e="THREE."+s.shift();gr?gr("warn",e,...s):console.warn(e,...s)}function it(...s){let e="THREE."+s.shift();gr?gr("error",e,...s):console.error(e,...s)}function xr(...s){let e=s.join(" ");e in Xf||(Xf[e]=!0,qe(...s))}function wp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,pa=Math.PI/180,ys=180/Math.PI;function Fn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function du(s,e){return(s%e+e)%e}function vg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Mg(s,e,t){return s!==e?(t-s)/(e-s):0}function ma(s,e,t){return(1-t)*s+t*e}function Eg(s,e,t,n){return ma(s,e,1-Math.exp(-t*n))}function Sg(s,e=1){return e-Math.abs(du(s,e*2)-e)}function wg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Tg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ag(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Rg(s,e){return s+Math.random()*(e-s)}function Cg(s){return s*(.5-Math.random())}function Pg(s){s!==void 0&&(jf=s);let e=jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ig(s){return s*pa}function Dg(s){return s*ys}function Lg(s){return(s&s-1)===0&&s!==0}function Fg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ug(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ng(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var me={DEG2RAD:pa,RAD2DEG:ys,generateUUID:Fn,clamp:st,euclideanModulo:du,mapLinear:vg,inverseLerp:Mg,lerp:ma,damp:Eg,pingpong:Sg,smoothstep:wg,smootherstep:Tg,randInt:Ag,randFloat:Rg,randFloatSpread:Cg,seededRandom:Pg,degToRad:Ig,radToDeg:Dg,isPowerOfTwo:Lg,ceilPowerOfTwo:Fg,floorPowerOfTwo:Ug,setQuaternionFromProperEuler:Ng,normalize:_t,denormalize:Jn},pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);p=Math.sin(p*y)/b,o=Math.sin(o*y)/b,c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sh.copy(this).projectOnVector(e),this.sub(sh)}reflect(e){return this.sub(sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sh=new C,Kf=new Rt,et=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],b=i[4],_=i[7],S=i[2],M=i[5],w=i[8];return r[0]=a*x+o*y+c*S,r[3]=a*g+o*b+c*M,r[6]=a*p+o*_+c*w,r[1]=l*x+h*y+u*S,r[4]=l*g+h*b+u*M,r[7]=l*p+h*_+u*w,r[2]=f*x+d*y+m*S,r[5]=f*g+d*b+m*M,r[8]=f*p+d*_+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rh.makeScale(e,t)),this}rotate(e){return this.premultiply(rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rh=new et,Yf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Og(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return xr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return xr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:Yf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Yf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}var ct=Og();function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ks,gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ks===void 0&&(Ks=mr("canvas")),Ks.width=e.width,Ks.height=e.height;let i=Ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ah(i[a].image)):r.push(ah(i[a]))}else r=ah(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ah(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Bg=0,oh=new C,Qt=class s extends Pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ln,i=Ln,r=Nt,a=mn,o=Cn,c=ei,l=s.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Fn(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=tu;Qt.DEFAULT_ANISOTROPY=1;var ht=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(d+1)/2,S=(p+1)/2,M=(h+f)/4,w=(u+x)/4,T=(m+g)/4;return b>_&&b>S?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=w/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=w/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Qt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new br(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},va=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Oo.subVectors(this.max,na),Ys.subVectors(e.a,na),Js.subVectors(e.b,na),Zs.subVectors(e.c,na),Gi.subVectors(Js,Ys),Wi.subVectors(Zs,Js),hs.subVectors(Ys,Zs);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-hs.z,hs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,hs.z,0,-hs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-hs.y,hs.x,0];return!ch(t,Ys,Js,Zs,Oo)||(t=[1,0,0,0,1,0,0,0,1],!ch(t,Ys,Js,Zs,Oo))?!1:(ko.crossVectors(Gi,Wi),t=[ko.x,ko.y,ko.z],ch(t,Ys,Js,Zs,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new C,new C,new C,new C,new C,new C,new C,new C],jn=new C,No=new lt,Ys=new C,Js=new C,Zs=new C,Gi=new C,Wi=new C,hs=new C,na=new C,Oo=new C,ko=new C,us=new C;function ch(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){us.fromArray(s,r);let o=i.x*Math.abs(us.x)+i.y*Math.abs(us.y)+i.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var zg=new lt,ia=new C,lh=new C,Xt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ia,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(lh)),this.expandByPoint(ia.copy(e.center).sub(lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new C,hh=new C,Bo=new C,qi=new C,uh=new C,zo=new C,fh=new C,Ji=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hh.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),o=qi.dot(this.direction),c=-qi.dot(Bo),l=qi.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hh).addScaledVector(Bo,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,i,r){uh.subVectors(t,e),zo.subVectors(n,e),fh.crossVectors(uh,zo);let a=this.direction.dot(fh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,e);let c=o*this.direction.dot(zo.crossVectors(qi,zo));if(c<0)return null;let l=o*this.direction.dot(uh.cross(qi));if(l<0||c+l>a)return null;let h=-o*qi.dot(fh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hg,e,Vg)}lookAt(e,t,n){let i=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Xi.crossVectors(n,wn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Xi.crossVectors(n,wn)),Xi.normalize(),Ho.crossVectors(wn,Xi),i[0]=Xi.x,i[4]=Ho.x,i[8]=wn.x,i[1]=Xi.y,i[5]=Ho.y,i[9]=wn.y,i[2]=Xi.z,i[6]=Ho.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],b=n[7],_=n[11],S=n[15],M=i[0],w=i[4],T=i[8],E=i[12],v=i[1],A=i[5],U=i[9],O=i[13],I=i[2],F=i[6],N=i[10],L=i[14],P=i[3],z=i[7],W=i[11],G=i[15];return r[0]=a*M+o*v+c*I+l*P,r[4]=a*w+o*A+c*F+l*z,r[8]=a*T+o*U+c*N+l*W,r[12]=a*E+o*O+c*L+l*G,r[1]=h*M+u*v+f*I+d*P,r[5]=h*w+u*A+f*F+d*z,r[9]=h*T+u*U+f*N+d*W,r[13]=h*E+u*O+f*L+d*G,r[2]=m*M+x*v+g*I+p*P,r[6]=m*w+x*A+g*F+p*z,r[10]=m*T+x*U+g*N+p*W,r[14]=m*E+x*O+g*L+p*G,r[3]=y*M+b*v+_*I+S*P,r[7]=y*w+b*A+_*F+S*z,r[11]=y*T+b*U+_*N+S*W,r[15]=y*E+b*O+_*L+S*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,b=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,_=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,S=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,M=t*y+n*b+i*_+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=y*w,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*w,e[2]=(o*g*r-x*c*r+x*i*l-n*g*l-o*i*p+n*c*p)*w,e[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*w,e[4]=b*w,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*w,e[6]=(m*c*r-a*g*r-m*i*l+t*g*l+a*i*p-t*c*p)*w,e[7]=(a*f*r-h*c*r+h*i*l-t*f*l-a*i*d+t*c*d)*w,e[8]=_*w,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*w,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*p+t*o*p)*w,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*w,e[12]=S*w,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*w,e[14]=(m*o*i-a*x*i-m*n*c+t*x*c+a*n*g-t*o*g)*w,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*f+t*o*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,y=c*l,b=c*h,_=c*u,S=n.x,M=n.y,w=n.z;return i[0]=(1-(x+p))*S,i[1]=(d+_)*S,i[2]=(m-b)*S,i[3]=0,i[4]=(d-_)*M,i[5]=(1-(f+p))*M,i[6]=(g+y)*M,i[7]=0,i[8]=(m+b)*w,i[9]=(g-y)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),o=$s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Kn.copy(this);let l=1/r,h=1/a,u=1/o;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Zn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Zn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ya)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Zn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Zn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ya)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new C,Kn=new Xe,Hg=new C(0,0,0),Vg=new C(1,1,1),Xi=new C,Ho=new C,wn=new C,Zf=new Xe,$f=new Rt,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gg=0,Qf=new C,Qs=new Rt,Ei=new Xe,Vo=new C,sa=new C,Wg=new C,qg=new Rt,ed=new C(1,0,0),td=new C(0,1,0),nd=new C(0,0,1),id={type:"added"},Xg={type:"removed"},er={type:"childadded",child:null},dh={type:"childremoved",child:null},$e=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new fn,n=new Rt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new et}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(sa,Vo,this.up):Ei.lookAt(Vo,sa,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),er.child=e,this.dispatchEvent(er),er.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xg),dh.child=e,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};$e.DEFAULT_UP=new C(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new C,Si=new C,ph=new C,wi=new C,tr=new C,nr=new C,sd=new C,mh=new C,gh=new C,xh=new C,bh=new ht,yh=new ht,_h=new ht,Ai=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yn.subVectors(i,t),Si.subVectors(n,t),ph.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Si),c=Yn.dot(ph),l=Si.dot(Si),h=Si.dot(ph),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return bh.setScalar(0),yh.setScalar(0),_h.setScalar(0),bh.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,n),_h.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),Si.subVectors(e,t),Yn.cross(Si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Yn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;tr.subVectors(i,n),nr.subVectors(r,n),mh.subVectors(e,n);let c=tr.dot(mh),l=nr.dot(mh);if(c<=0&&l<=0)return t.copy(n);gh.subVectors(e,i);let h=tr.dot(gh),u=nr.dot(gh);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(tr,a);xh.subVectors(e,r);let d=tr.dot(xh),m=nr.dot(xh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(nr,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return sd.subVectors(r,i),o=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(sd,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Go={h:0,s:0,l:0};function vh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=du(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vh(a,r,e+1/3),this.g=vh(a,r,e),this.b=vh(a,r,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return ct.workingToColorSpace(rn.copy(this),e),Math.round(st(rn.r*255,0,255))*65536+Math.round(st(rn.g*255,0,255))*256+Math.round(st(rn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(rn.copy(this),t);let n=rn.r,i=rn.g,r=rn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Vt){ct.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,i=rn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Go);let n=ma(ji.h,Go.h,t),i=ma(ji.s,Go.s,t),r=ma(ji.l,Go.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ae;Ae.NAMES=Tp;var jg=0,dn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Ci,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new C,Wo=new pe,Kg=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mc&&(e.usage=this.usage),e}};var Ma=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ea=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yg=0,Dn=new Xe,Mh=new $e,ir=new C,Tn=new lt,ra=new lt,$t=new C,mt=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fu(e)?Ea:Ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Mh.lookAt(e),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(Tn.min,ra.min),Tn.expandByPoint($t),$t.addVectors(Tn.max,ra.max),Tn.expandByPoint($t)):(Tn.expandByPoint(ra.min),Tn.expandByPoint(ra.max))}Tn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$t.fromBufferAttribute(o,l),c&&(ir.fromBufferAttribute(e,l),$t.add(ir)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new C,c[T]=new C;let l=new C,h=new C,u=new C,f=new pe,d=new pe,m=new pe,x=new C,g=new C;function p(T,E,v){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),o[T].add(x),o[E].add(x),o[v].add(x),c[T].add(g),c[E].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,E=y.length;T<E;++T){let v=y[T],A=v.start,U=v.count;for(let O=A,I=A+U;O<I;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new C,_=new C,S=new C,M=new C;function w(T){S.fromBufferAttribute(i,T),M.copy(S);let E=o[T];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),_.crossVectors(M,E);let A=_.dot(c[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,A)}for(let T=0,E=y.length;T<E;++T){let v=y[T],A=v.start,U=v.count;for(let O=A,I=A+U;O<I;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Tt(f,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new Xe,fs=new Ji,qo=new Xt,ad=new C,Xo=new C,jo=new C,Ko=new C,Eh=new C,Yo=new C,od=new C,Jo=new C,Be=class extends $e{constructor(e=new mt,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Eh.fromBufferAttribute(u,e),a?Yo.addScaledVector(Eh,h):Yo.addScaledVector(Eh.sub(t),h))}t.add(Yo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(qo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(qo,ad)===null||fs.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(r).invert(),fs.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=o.getX(_),w=o.getX(_+1),T=o.getX(_+2);i=Zo(this,p,e,n,l,h,u,M,w,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);i=Zo(this,a,e,n,l,h,u,y,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=_,w=_+1,T=_+2;i=Zo(this,p,e,n,l,h,u,M,w,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,b=g+1,_=g+2;i=Zo(this,a,e,n,l,h,u,y,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Jg(s,e,t,n,i,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===$n,o),c===null)return null;Jo.copy(o),Jo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Jo);return l<t.near||l>t.far?null:{distance:l,point:Jo.clone(),object:s}}function Zo(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Xo),s.getVertexPosition(c,jo),s.getVertexPosition(l,Ko);let h=Jg(s,e,t,n,Xo,jo,Ko,od);if(h){let u=new C;Ai.getBarycoord(od,Xo,jo,Ko,u),i&&(h.uv=Ai.getInterpolatedAttribute(i,o,c,l,u,new pe)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,o,c,l,u,new pe)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new C,materialIndex:0};Ai.getNormal(Xo,jo,Ko,f.normal),h.face=f,h.barycoord=u}return h}var Ii=class s extends mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(x,g,p,y,b,_,S,M,w,T,E){let v=_/w,A=S/T,U=_/2,O=S/2,I=M/2,F=w+1,N=T+1,L=0,P=0,z=new C;for(let W=0;W<N;W++){let G=W*A-O;for(let H=0;H<F;H++){let q=H*v-U;z[x]=q*y,z[g]=G*b,z[p]=I,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(H/w),u.push(1-W/T),L+=1}}for(let W=0;W<T;W++)for(let G=0;G<w;G++){let H=f+G+F*W,q=f+G+F*(W+1),ne=f+(G+1)+F*(W+1),he=f+(G+1)+F*W;c.push(H,q,he),c.push(q,ne,he),P+=6}o.addGroup(d,P,E),d+=P,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){let e={};for(let t=0;t<s.length;t++){let n=Fs(s[t]);for(let i in n)e[i]=n[i]}return e}function Zg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ap={clone:Fs,merge:an},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sa=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new C,cd=new pe,ld=new pe,Bt=class extends Sa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ld),t.subVectors(ld,cd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,yc=class extends $e{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(sr,rr,e,t);i.layers=this.layers,this.add(i);let r=new Bt(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new Bt(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new Bt(sr,rr,e,t);o.layers=this.layers,this.add(o);let c=new Bt(sr,rr,e,t);c.layers=this.layers,this.add(c);let l=new Bt(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wa=class extends Qt{constructor(e=[],t=Ps,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ii(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:pi});r.uniforms.tEquirect.value=t;let a=new Be(i,r),o=t.minFilter;return t.minFilter===mn&&(t.minFilter=Nt),new yc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Ne=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ta=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nn=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new C,Zi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vr=class extends dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,aa=new C,or=new C,cr=new C,lr=new pe,oa=new pe,Rp=new Xe,$o=new C,ca=new C,Qo=new C,hd=new pe,Sh=new pe,ud=new pe,Aa=class extends $e{constructor(e=new vr){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _s(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Zi(n,3,0,!1)),ar.setAttribute("uv",new Zi(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Rp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-cr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ec($o.set(-.5,-.5,0),cr,a,or,i,r),ec(ca.set(.5,-.5,0),cr,a,or,i,r),ec(Qo.set(.5,.5,0),cr,a,or,i,r),hd.set(0,0),Sh.set(1,0),ud.set(1,1);let o=e.ray.intersectTriangle($o,ca,Qo,!1,aa);if(o===null&&(ec(ca.set(-.5,.5,0),cr,a,or,i,r),Sh.set(0,1),o=e.ray.intersectTriangle($o,Qo,ca,!1,aa),o===null))return;let c=e.ray.origin.distanceTo(aa);c<e.near||c>e.far||t.push({distance:c,point:aa.clone(),uv:Ai.getInterpolation(aa,$o,ca,Qo,hd,Sh,ud,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ec(s,e,t,n,i,r){lr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(oa.x=r*lr.x-i*lr.y,oa.y=i*lr.x+r*lr.y):oa.copy(lr),s.copy(e),s.x+=oa.x,s.y+=oa.y,s.applyMatrix4(Rp)}var fd=new C,dd=new ht,pd=new ht,tx=new C,md=new Xe,tc=new C,wh=new Xt,gd=new Xe,Th=new Ji,Ra=class extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingBox.expandByPoint(tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingSphere.expandByPoint(tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(i),e.ray.intersectsSphere(wh)!==!1&&(gd.copy(i).invert(),Th.copy(e.ray).applyMatrix4(gd),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Th)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;dd.fromBufferAttribute(i.attributes.skinIndex,e),pd.fromBufferAttribute(i.attributes.skinWeight,e),fd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=pd.getComponent(r);if(a!==0){let o=dd.getComponent(r);md.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(tx.copy(fd).applyMatrix4(md),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},On=class extends Qt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=tn,h=tn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=new Xe,nx=new Xe,Ca=class s{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:nx;xd.multiplyMatrices(o,t[r]),xd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new On(t,e,e,Cn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new Mr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Qn=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Xe,bd=new Xe,nc=[],yd=new lt,ix=new Xe,la=new Be,ha=new Xt,rt=class extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),yd.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),ha.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,hr),bd.multiplyMatrices(n,hr),la.matrixWorld=bd,la.raycast(e,nc);for(let a=0,o=nc.length;a<o;a++){let c=nc[a];c.instanceId=r,c.object=this,t.push(c)}nc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new On(new Float32Array(i*this.count),i,this.count,Kc,Bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ah=new C,sx=new C,rx=new et,ai=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ah.subVectors(n,t).cross(sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ah),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rx.getNormalMatrix(e),i=this.coplanarPoint(Ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Xt,ax=new pe(.5,.5),ic=new C,$i=class{constructor(e=new ai,t=new ai,n=new ai,i=new ai,r=new ai,a=new ai){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-a,d-h,p-m,S-y).normalize(),i[1].setComponents(l+a,d+h,p+m,S+y).normalize(),i[2].setComponents(l+o,d+u,p+x,S+b).normalize(),i[3].setComponents(l-o,d-u,p-x,S-b).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,p-g,S-_).normalize();else if(i[4].setComponents(l-c,d-f,p-g,S-_).normalize(),t===Zn)i[5].setComponents(l+c,d+f,p+g,S+_).normalize();else if(t===ya)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=ax.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ic.x=i.normal.x>0?e.max.x:e.min.x,ic.y=i.normal.y>0?e.max.y:e.min.y,ic.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Er=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new C,Mc=new C,_d=new Xe,ua=new Ji,sc=new Xt,Rh=new C,vd=new C,vs=class extends $e{constructor(e=new mt,t=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)vc.fromBufferAttribute(t,i-1),Mc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=vc.distanceTo(Mc);e.setAttribute("lineDistance",new Ke(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(i),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;_d.copy(i).invert(),ua.copy(e.ray).applyMatrix4(_d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),b=rc(this,e,ua,c,p,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=rc(this,e,ua,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=rc(this,e,ua,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=rc(this,e,ua,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(vc.fromBufferAttribute(o,i),Mc.fromBufferAttribute(o,r),t.distanceSqToSegment(vc,Mc,Rh,vd)>n)return;Rh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Rh);if(!(l<e.near||l>e.far))return{distance:l,point:vd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Md=new C,Ed=new C,Pa=class extends vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Md.fromBufferAttribute(t,i),Ed.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Md.distanceTo(Ed);e.setAttribute("lineDistance",new Ke(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new Xe,zh=new Ji,ac=new Xt,oc=new C,Ms=class extends $e{constructor(e=new mt,t=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Sd.copy(i).invert(),zh.copy(e.ray).applyMatrix4(Sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);oc.fromBufferAttribute(u,g),wd(oc,g,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)oc.fromBufferAttribute(u,m),wd(oc,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wd(s,e,t,n,i,r,a){let o=zh.distanceSqToPoint(s);if(o<t){let c=new C;zh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends Qt{constructor(e,t,n=Qi,i,r,a,o=tn,c=tn,l,h=pr,u=1){if(h!==pr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},La=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pn=class s extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,h=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},An=class s extends mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function y(){let _=new C,S=new C,M=0,w=(t-e)/n;for(let T=0;T<=r;T++){let E=[],v=T/r,A=v*(t-e)+e;for(let U=0;U<=i;U++){let O=U/i,I=O*c+o,F=Math.sin(I),N=Math.cos(I);S.x=A*F,S.y=-v*n+g,S.z=A*N,u.push(S.x,S.y,S.z),_.set(F,w,N).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-v),E.push(m++)}x.push(E)}for(let T=0;T<i;T++)for(let E=0;E<r;E++){let v=x[E][T],A=x[E+1][T],U=x[E+1][T+1],O=x[E][T+1];(e>0||E!==0)&&(h.push(v,A,O),M+=3),(t>0||E!==r-1)&&(h.push(A,U,O),M+=3)}l.addGroup(p,M,0),p+=M}function b(_){let S=m,M=new pe,w=new C,T=0,E=_===!0?e:t,v=_===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let A=m;for(let U=0;U<=i;U++){let I=U/i*c+o,F=Math.cos(I),N=Math.sin(I);w.x=E*N,w.y=g*v,w.z=E*F,u.push(w.x,w.y,w.z),f.push(0,v,0),M.x=F*.5+.5,M.y=N*.5*v+.5,d.push(M.x,M.y),m++}for(let U=0;U<i;U++){let O=S+U,I=A+U;_===!0?h.push(I,I+1,O):h.push(I+1,I,O),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class s extends mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new C,_=new C,S=new C;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],_),d(t[M+2],S),c(b,_,S,y)}function c(y,b,_,S){let M=S+1,w=[];for(let T=0;T<=M;T++){w[T]=[];let E=y.clone().lerp(_,T/M),v=b.clone().lerp(_,T/M),A=M-T;for(let U=0;U<=A;U++)U===0&&T===M?w[T][U]=E:w[T][U]=E.clone().lerp(v,U/A)}for(let T=0;T<M;T++)for(let E=0;E<2*(M-T)-1;E++){let v=Math.floor(E/2);E%2===0?(f(w[T][v+1]),f(w[T+1][v]),f(w[T][v])):(f(w[T][v+1]),f(w[T+1][v+1]),f(w[T+1][v]))}}function l(y){let b=new C;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new C;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;a.push(_,1-S)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],S=a[y+4],M=Math.max(b,_,S),w=Math.min(b,_,S);M>.9&&w<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let y=new C,b=new C,_=new C,S=new C,M=new pe,w=new pe,T=new pe;for(let E=0,v=0;E<r.length;E+=9,v+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),M.set(a[v+0],a[v+1]),w.set(a[v+2],a[v+3]),T.set(a[v+4],a[v+5]),S.copy(y).add(b).add(_).divideScalar(3);let A=g(S);x(M,v+0,y,A),x(w,v+2,b,A),x(T,v+4,_,A)}}function x(y,b,_,S){S<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new pe:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],a=[],o=new C,c=new Xe;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(st(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Rn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ec=class extends wr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var cc=new C,Ch=new mu,Ph=new mu,Ih=new mu,Ua=class extends Rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(cc.subVectors(i[0],i[1]).add(i[0]),l=cc);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(cc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ch.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Ph.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Ih.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ph.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ih.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ch.calc(c),Ph.calc(c),Ih.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Td(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function ox(s,e){let t=1-s;return t*t*e}function cx(s,e){return 2*(1-s)*s*e}function lx(s,e){return s*s*e}function ga(s,e,t,n){return ox(s,e)+cx(s,t)+lx(s,n)}function hx(s,e){let t=1-s;return t*t*t*e}function ux(s,e){let t=1-s;return 3*t*t*s*e}function fx(s,e){return 3*(1-s)*s*s*e}function dx(s,e){return s*s*s*e}function xa(s,e,t,n,i){return hx(s,e)+ux(s,t)+fx(s,n)+dx(s,i)}var Na=class extends Rn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,i.x,r.x,a.x,o.x),xa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends Rn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,i.x,r.x,a.x,o.x),xa(e,i.y,r.y,a.y,o.y),xa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Rn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Rn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Rn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,i.x,r.x,a.x),ga(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ci=class extends Rn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,i.x,r.x,a.x),ga(e,i.y,r.y,a.y),ga(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Td(o,c.x,l.x,h.x,u.x),Td(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:Ua,CubicBezierCurve:Na,CubicBezierCurve3:Sc,EllipseCurve:wr,LineCurve:Oa,LineCurve3:ka,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:ci,SplineCurve:za}),Ha=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new wc[i.type]().fromJSON(i))}return this}},Va=class extends Ha{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oa(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ba(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Na(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new wr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tr=class extends Va{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Va().fromJSON(i))}return this}};function px(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Cp(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=yx(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ga(r,a,t,o,c,l,0),a}function Cp(s,e,t,n,i){let r;if(i===Px(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ad(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ad(a/n|0,s[a],s[a+1],r);return r&&Ar(r,r.next)&&(qa(r),r=r.next),r}function Es(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||Ut(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ga(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Sx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?gx(s,n,i,r):mx(s)){e.push(c.i,s.i,l.i),qa(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=xx(Es(s),e),Ga(s,e,t,n,i,r,2)):a===2&&bx(s,e,t,n,i,r):Ga(Es(s),e,t,n,i,r,1);break}}}function mx(s){let e=s.prev,t=s,n=s.next;if(Ut(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&da(i,o,r,c,a,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ut(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(h,u,f),x=Math.max(o,c,l),g=Math.max(h,u,f),p=Hh(d,m,e,t,n),y=Hh(x,g,e,t,n),b=s.prevZ,_=s.nextZ;for(;b&&b.z>=p&&_&&_.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&da(o,h,c,u,l,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&da(o,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&da(o,h,c,u,l,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&da(o,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ar(n,i)&&Ip(n,t,t.next,i)&&Wa(n,i)&&Wa(i,n)&&(e.push(n.i,t.i,i.i),qa(t),qa(t.next),t=s=i),t=t.next}while(t!==s);return Es(t)}function bx(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ax(a,o)){let c=Dp(a,o);a=Es(a,a.next),c=Es(c,c.next),Ga(a,e,t,n,i,r,0),Ga(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function yx(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Cp(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Tx(l))}i.sort(_x);for(let r=0;r<i.length;r++)t=vx(i[r],t);return t}function _x(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function vx(s,e){let t=Mx(s,e);if(!t)return e;let n=Dp(t,s);return Es(n,n.next),Es(t,t.next)}function Mx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ar(s,t))return t;do{if(Ar(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Pp(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Wa(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ex(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Ex(s,e){return Ut(s.prev,s,e.prev)<0&&Ut(e.next,s,s.next)<0}function Sx(s,e,t,n){let i=s;do i.z===0&&(i.z=Hh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wx(i)}function wx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Hh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Tx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Pp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function da(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Pp(s,e,t,n,i,r,a,o)}function Ax(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Rx(s,e)&&(Wa(s,e)&&Wa(e,s)&&Cx(s,e)&&(Ut(s.prev,s,e.prev)||Ut(s,e.prev,e))||Ar(s,e)&&Ut(s.prev,s,s.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ar(s,e){return s.x===e.x&&s.y===e.y}function Ip(s,e,t,n){let i=hc(Ut(s,e,t)),r=hc(Ut(s,e,n)),a=hc(Ut(t,n,s)),o=hc(Ut(t,n,e));return!!(i!==r&&a!==o||i===0&&lc(s,t,e)||r===0&&lc(s,n,e)||a===0&&lc(t,s,n)||o===0&&lc(t,e,n))}function lc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function hc(s){return s>0?1:s<0?-1:0}function Rx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ip(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Wa(s,e){return Ut(s.prev,s,s.next)<0?Ut(s,e,s.next)>=0&&Ut(s,s.prev,e)>=0:Ut(s,e,s.prev)<0||Ut(s,s.next,e)<0}function Cx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Dp(s,e){let t=Vh(s.i,s.x,s.y),n=Vh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ad(s,e,t,n){let i=Vh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Px(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Gh=class{static triangulate(e,t,n=2){return px(e,t,n)}},ms=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Rd(e),Cd(n,e);let a=e.length;t.forEach(Rd);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Cd(n,t[c]);let o=Gh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Rd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Cd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Xa=class s extends mt{constructor(e=new Tr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ix,b,_=!1,S,M,w,T;p&&(b=p.getSpacedPoints(h),_=!0,f=!1,S=p.computeFrenetFrames(h,!1),M=new C,w=new C,T=new C),f||(g=0,d=0,m=0,x=0);let E=o.extractPoints(l),v=E.shape,A=E.holes;if(!ms.isClockWise(v)){v=v.reverse();for(let K=0,D=A.length;K<D;K++){let J=A[K];ms.isClockWise(J)&&(A[K]=J.reverse())}}function O(K){let J=10000000000000001e-36,ie=K[0];for(let Z=1;Z<=K.length;Z++){let ee=Z%K.length,xe=K[ee],ge=xe.x-ie.x,de=xe.y-ie.y,B=ge*ge+de*de,R=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ie.x),Math.abs(ie.y)),X=J*R*R;if(B<=X){K.splice(ee,1),Z--;continue}ie=xe}}O(v),A.forEach(O);let I=A.length,F=v;for(let K=0;K<I;K++){let D=A[K];v=v.concat(D)}function N(K,D,J){return D||it("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(D,J)}let L=v.length;function P(K,D,J){let ie,Z,ee,xe=K.x-D.x,ge=K.y-D.y,de=J.x-K.x,B=J.y-K.y,R=xe*xe+ge*ge,X=xe*B-ge*de;if(Math.abs(X)>Number.EPSILON){let se=Math.sqrt(R),le=Math.sqrt(de*de+B*B),te=D.x-ge/se,ve=D.y+xe/se,_e=J.x-B/le,Oe=J.y+de/le,Fe=((_e-te)*B-(Oe-ve)*de)/(xe*B-ge*de);ie=te+xe*Fe-K.x,Z=ve+ge*Fe-K.y;let ye=ie*ie+Z*Z;if(ye<=2)return new pe(ie,Z);ee=Math.sqrt(ye/2)}else{let se=!1;xe>Number.EPSILON?de>Number.EPSILON&&(se=!0):xe<-Number.EPSILON?de<-Number.EPSILON&&(se=!0):Math.sign(ge)===Math.sign(B)&&(se=!0),se?(ie=-ge,Z=xe,ee=Math.sqrt(R)):(ie=xe,Z=ge,ee=Math.sqrt(R/2))}return new pe(ie/ee,Z/ee)}let z=[];for(let K=0,D=F.length,J=D-1,ie=K+1;K<D;K++,J++,ie++)J===D&&(J=0),ie===D&&(ie=0),z[K]=P(F[K],F[J],F[ie]);let W=[],G,H=z.concat();for(let K=0,D=I;K<D;K++){let J=A[K];G=[];for(let ie=0,Z=J.length,ee=Z-1,xe=ie+1;ie<Z;ie++,ee++,xe++)ee===Z&&(ee=0),xe===Z&&(xe=0),G[ie]=P(J[ie],J[ee],J[xe]);W.push(G),H=H.concat(G)}let q;if(g===0)q=ms.triangulateShape(F,A);else{let K=[],D=[];for(let J=0;J<g;J++){let ie=J/g,Z=d*Math.cos(ie*Math.PI/2),ee=m*Math.sin(ie*Math.PI/2)+x;for(let xe=0,ge=F.length;xe<ge;xe++){let de=N(F[xe],z[xe],ee);ue(de.x,de.y,-Z),ie===0&&K.push(de)}for(let xe=0,ge=I;xe<ge;xe++){let de=A[xe];G=W[xe];let B=[];for(let R=0,X=de.length;R<X;R++){let se=N(de[R],G[R],ee);ue(se.x,se.y,-Z),ie===0&&B.push(se)}ie===0&&D.push(B)}}q=ms.triangulateShape(K,D)}let ne=q.length,he=m+x;for(let K=0;K<L;K++){let D=f?N(v[K],H[K],he):v[K];_?(w.copy(S.normals[0]).multiplyScalar(D.x),M.copy(S.binormals[0]).multiplyScalar(D.y),T.copy(b[0]).add(w).add(M),ue(T.x,T.y,T.z)):ue(D.x,D.y,0)}for(let K=1;K<=h;K++)for(let D=0;D<L;D++){let J=f?N(v[D],H[D],he):v[D];_?(w.copy(S.normals[K]).multiplyScalar(J.x),M.copy(S.binormals[K]).multiplyScalar(J.y),T.copy(b[K]).add(w).add(M),ue(T.x,T.y,T.z)):ue(J.x,J.y,u/h*K)}for(let K=g-1;K>=0;K--){let D=K/g,J=d*Math.cos(D*Math.PI/2),ie=m*Math.sin(D*Math.PI/2)+x;for(let Z=0,ee=F.length;Z<ee;Z++){let xe=N(F[Z],z[Z],ie);ue(xe.x,xe.y,u+J)}for(let Z=0,ee=A.length;Z<ee;Z++){let xe=A[Z];G=W[Z];for(let ge=0,de=xe.length;ge<de;ge++){let B=N(xe[ge],G[ge],ie);_?ue(B.x,B.y+b[h-1].y,b[h-1].x+J):ue(B.x,B.y,u+J)}}}j(),Y();function j(){let K=i.length/3;if(f){let D=0,J=L*D;for(let ie=0;ie<ne;ie++){let Z=q[ie];ce(Z[2]+J,Z[1]+J,Z[0]+J)}D=h+g*2,J=L*D;for(let ie=0;ie<ne;ie++){let Z=q[ie];ce(Z[0]+J,Z[1]+J,Z[2]+J)}}else{for(let D=0;D<ne;D++){let J=q[D];ce(J[2],J[1],J[0])}for(let D=0;D<ne;D++){let J=q[D];ce(J[0]+L*h,J[1]+L*h,J[2]+L*h)}}n.addGroup(K,i.length/3-K,0)}function Y(){let K=i.length/3,D=0;oe(F,D),D+=F.length;for(let J=0,ie=A.length;J<ie;J++){let Z=A[J];oe(Z,D),D+=Z.length}n.addGroup(K,i.length/3-K,1)}function oe(K,D){let J=K.length;for(;--J>=0;){let ie=J,Z=J-1;Z<0&&(Z=K.length-1);for(let ee=0,xe=h+g*2;ee<xe;ee++){let ge=L*ee,de=L*(ee+1),B=D+ie+ge,R=D+Z+ge,X=D+Z+de,se=D+ie+de;we(B,R,X,se)}}}function ue(K,D,J){c.push(K),c.push(D),c.push(J)}function ce(K,D,J){De(K),De(D),De(J);let ie=i.length/3,Z=y.generateTopUV(n,i,ie-3,ie-2,ie-1);Se(Z[0]),Se(Z[1]),Se(Z[2])}function we(K,D,J,ie){De(K),De(D),De(ie),De(D),De(J),De(ie);let Z=i.length/3,ee=y.generateSideWallUV(n,i,Z-6,Z-3,Z-2,Z-1);Se(ee[0]),Se(ee[1]),Se(ee[3]),Se(ee[1]),Se(ee[2]),Se(ee[3])}function De(K){i.push(c[K*3+0]),i.push(c[K*3+1]),i.push(c[K*3+2])}function Se(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new wc[i.type]().fromJSON(i)),new s(n,e.options)}},Ix={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new pe(r,a),new pe(o,c),new pe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-u),new pe(f,1-m),new pe(x,1-p)]:[new pe(o,1-c),new pe(h,1-u),new pe(d,1-m),new pe(g,1-p)]}};function Dx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ja=class s extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},kn=class s extends mt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,f=new pe,d=new C,m=new C,x=new C,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let b=n+y*h*i,_=Math.sin(b),S=Math.cos(b);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),f.x=y/t,f.y=M/(e.length-1),o.push(f.x,f.y);let w=c[3*M+0]*_,T=c[3*M+1],E=c[3*M+0]*S;l.push(w,T,E)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,S=_,M=_+e.length,w=_+e.length+1,T=_+1;r.push(S,M,T),r.push(w,T,M)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ka=class s extends Fa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ct=class s extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-a;for(let b=0;b<l;b++){let _=b*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let b=y+l*p,_=y+l*(p+1),S=y+1+l*(p+1),M=y+1+l*p;d.push(b,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ya=class s extends mt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new C,m=new pe;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,b=y,_=y+n+1,S=y+n+2,M=y+1;o.push(b,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bt=class s extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,f=new C,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],b=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(i+M*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+M*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+_,1-b),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],_=h[p][y],S=h[p+1][y],M=h[p+1][y+1];(p!==0||a>0)&&d.push(b,_,M),(p!==n-1||c<Math.PI)&&d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ja=class s extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;a.push(x,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ss=class s extends mt{constructor(e=new ci(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new pe,h=new C,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),y(),p()}function g(b){h=e.getPointAt(b/t,h);let _=a.normals[b],S=a.binormals[b];for(let M=0;M<=i;M++){let w=M/i*Math.PI*2,T=Math.sin(w),E=-Math.cos(w);c.x=E*_.x+T*S.x,c.y=E*_.y+T*S.y,c.z=E*_.z+T*S.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=i;_++){let S=(i+1)*(b-1)+(_-1),M=(i+1)*b+(_-1),w=(i+1)*b+_,T=(i+1)*(b-1)+_;m.push(S,M,T),m.push(M,w,T)}}function y(){for(let b=0;b<=t;b++)for(let _=0;_<=i;_++)l.x=b/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new wc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var At=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tc=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Lx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Pd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Lp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Di=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends Di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,o=2*t-n;break;case kh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oh:a=e,c=2*n-t;break;case kh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+y*a[l+S]+b*a[c+S]+_*a[u+S];return r}},Cc=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Pc=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uc(t,this.TimeBufferType),this.values=uc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uc(e.times,Array),values:uc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case bs:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){it("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Lx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=bs;var Li=class extends _n{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=xs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};Za.prototype.ValueTypeName="color";var li=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};li.prototype.ValueTypeName="number";var Ic=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rt.slerpFlat(r,0,a,l-o,a,l,c);return r}},hi=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends _n{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=xs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};ui.prototype.ValueTypeName="vector";var $a=class{constructor(e="",t=-1,n=[],i=dp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Nx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(_n.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Fx(c);c=Pd(c,1,h),l=Pd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new li(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(qe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return it("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Lp(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new li(".morphTargetInfluence["+x+"]",g,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";n(ui,d+".position",f,"pos",i),n(hi,d+".quaternion",f,"rot",i),n(ui,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ux(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return ui;case"color":return Za;case"quaternion":return hi;case"bool":case"boolean":return Li;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Nx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ux(s.type);if(s.times===void 0){let t=[],n=[];Lp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var oi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Dc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new Dc,fi=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},Wh=class extends Error{constructor(e,t){super(e),this.response=t}},Rr=class extends fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:i});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ti[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:b,value:_})=>{if(b)p.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let M=0,w=h.length;M<w;M++){let T=h[M];T.onProgress&&T.onProgress(S)}p.enqueue(_),y()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Wh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{oi.add(`file:${e}`,l);let h=Ti[e];delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=new WeakMap,Lc=class extends fi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ur.get(a);u===void 0&&(u=[],ur.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=mr("img");function c(){h(),t&&t(this);let u=ur.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),oi.remove(`image:${e}`);let f=ur.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Qa=class extends fi{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,a=new Lc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ws=class extends $e{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ts=class extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dh=new Xe,Id=new C,Dd=new C,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dd),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qh=class extends eo{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},to=class extends ws{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ld=new Xe,fa=new C,Lh=new C,Xh=class extends eo{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(fa),Lh.copy(n.position),Lh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lh),n.updateMatrixWorld(),i.makeTranslation(-fa.x,-fa.y,-fa.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld,n.coordinateSystem,n.reversedDepth)}},As=class extends ws{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rs=class extends Sa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jh=class extends eo{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new jh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ni=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fh=new WeakMap,no=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Fh.has(a)===!0)i&&i(Fh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Fh.set(c,l),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gu="\\[\\]\\.:\\/",Ox=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",kx="[^"+gu.replace("\\.","")+"]",Bx=/((?:WC+[\/:])*)/.source.replace("WC",xu),zx=/(WCOD+)?/.source.replace("WCOD",kx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),Vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),Gx=new RegExp("^"+Bx+zx+Hx+Vx+"$"),Wx=["material","materials","bones","map"],Kh=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ox,"")}static parseTrackName(e){let t=Gx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Kh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ME=new Float32Array(1);var Fd=new Xe,Cs=class{constructor(e,t,n=0,i=1/0){this.ray=new Ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fd),this}intersectObject(e,t=!0,n=[]){return Yh(e,this,n,t),n.sort(Ud),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Yh(e[i],this,n,t);return n.sort(Ud),n}};function Ud(s,e){return s.distance-e.distance}function Yh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Yh(r[a],e,t,!0)}}var Nd=new pe,io=class{constructor(e=new pe(1/0,1/0),t=new pe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function bu(s,e,t,n){let i=qx(n);switch(t){case au:return s*e;case Kc:return s*e/i.components*i.byteLength;case Yc:return s*e/i.components*i.byteLength;case Fr:return s*e*2/i.components*i.byteLength;case Jc:return s*e*2/i.components*i.byteLength;case ou:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case Zc:return s*e*4/i.components*i.byteLength;case ro:case ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oo:case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qc:case tl:return Math.max(s,16)*Math.max(e,8)/4;case $c:case el:return Math.max(s,8)*Math.max(e,8)/2;case nl:case il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case yl:case _l:case vl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ml:case El:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Sl:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qx(s){switch(s){case ei:case nu:return{byteLength:1,components:1};case Ir:case iu:case Ls:return{byteLength:2,components:1};case Xc:case jc:return{byteLength:2,components:4};case Qi:case qc:case Bn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function im(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function jx(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Kx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,Jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eb=`#ifdef USE_AOMAP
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
#endif`,tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nb=`#ifdef USE_BATCHING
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
#endif`,ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ab=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ob=`#ifdef USE_IRIDESCENCE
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
#endif`,cb=`#ifdef USE_BUMPMAP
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
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,db=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xb=`#define PI 3.141592653589793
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
} // validated`,bb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yb=`vec3 transformedNormal = objectNormal;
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
#endif`,_b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sb="gl_FragColor = linearToOutputTexel( gl_FragColor );",wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tb=`#ifdef USE_ENVMAP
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
#endif`,Ab=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ub=`#ifdef USE_GRADIENTMAP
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
}`,Nb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bb=`uniform bool receiveShadow;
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
#endif`,zb=`#ifdef USE_ENVMAP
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
#endif`,Hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qb=`PhysicalMaterial material;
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
#endif`,Xb=`uniform sampler2D dfgLUT;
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
}`,jb=`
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
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,L1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ny=`#define DISTANCE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,ay=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,py=`#define NORMAL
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
}`,my=`#define PHONG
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
}`,gy=`#define PHONG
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
}`,xy=`#define STANDARD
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
}`,by=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,_y=`#define TOON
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
}`,vy=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,wy=`uniform float rotation;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Kx,alphahash_pars_fragment:Yx,alphamap_fragment:Jx,alphamap_pars_fragment:Zx,alphatest_fragment:$x,alphatest_pars_fragment:Qx,aomap_fragment:eb,aomap_pars_fragment:tb,batching_pars_vertex:nb,batching_vertex:ib,begin_vertex:sb,beginnormal_vertex:rb,bsdfs:ab,iridescence_fragment:ob,bumpmap_pars_fragment:cb,clipping_planes_fragment:lb,clipping_planes_pars_fragment:hb,clipping_planes_pars_vertex:ub,clipping_planes_vertex:fb,color_fragment:db,color_pars_fragment:pb,color_pars_vertex:mb,color_vertex:gb,common:xb,cube_uv_reflection_fragment:bb,defaultnormal_vertex:yb,displacementmap_pars_vertex:_b,displacementmap_vertex:vb,emissivemap_fragment:Mb,emissivemap_pars_fragment:Eb,colorspace_fragment:Sb,colorspace_pars_fragment:wb,envmap_fragment:Tb,envmap_common_pars_fragment:Ab,envmap_pars_fragment:Rb,envmap_pars_vertex:Cb,envmap_physical_pars_fragment:zb,envmap_vertex:Pb,fog_vertex:Ib,fog_pars_vertex:Db,fog_fragment:Lb,fog_pars_fragment:Fb,gradientmap_pars_fragment:Ub,lightmap_pars_fragment:Nb,lights_lambert_fragment:Ob,lights_lambert_pars_fragment:kb,lights_pars_begin:Bb,lights_toon_fragment:Hb,lights_toon_pars_fragment:Vb,lights_phong_fragment:Gb,lights_phong_pars_fragment:Wb,lights_physical_fragment:qb,lights_physical_pars_fragment:Xb,lights_fragment_begin:jb,lights_fragment_maps:Kb,lights_fragment_end:Yb,logdepthbuf_fragment:Jb,logdepthbuf_pars_fragment:Zb,logdepthbuf_pars_vertex:$b,logdepthbuf_vertex:Qb,map_fragment:e1,map_pars_fragment:t1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:r1,morphinstance_vertex:a1,morphcolor_vertex:o1,morphnormal_vertex:c1,morphtarget_pars_vertex:l1,morphtarget_vertex:h1,normal_fragment_begin:u1,normal_fragment_maps:f1,normal_pars_fragment:d1,normal_pars_vertex:p1,normal_vertex:m1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:_1,opaque_fragment:v1,packing:M1,premultiplied_alpha_fragment:E1,project_vertex:S1,dithering_fragment:w1,dithering_pars_fragment:T1,roughnessmap_fragment:A1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:C1,shadowmap_pars_vertex:P1,shadowmap_vertex:I1,shadowmask_pars_fragment:D1,skinbase_vertex:L1,skinning_pars_vertex:F1,skinning_vertex:U1,skinnormal_vertex:N1,specularmap_fragment:O1,specularmap_pars_fragment:k1,tonemapping_fragment:B1,tonemapping_pars_fragment:z1,transmission_fragment:H1,transmission_pars_fragment:V1,uv_pars_fragment:G1,uv_pars_vertex:W1,uv_vertex:q1,worldpos_vertex:X1,background_vert:j1,background_frag:K1,backgroundCube_vert:Y1,backgroundCube_frag:J1,cube_vert:Z1,cube_frag:$1,depth_vert:Q1,depth_frag:ey,distanceRGBA_vert:ty,distanceRGBA_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:ay,meshbasic_vert:oy,meshbasic_frag:cy,meshlambert_vert:ly,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:fy,meshnormal_vert:dy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:xy,meshphysical_frag:by,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:vy,points_frag:My,shadow_vert:Ey,shadow_frag:Sy,sprite_vert:wy,sprite_frag:Ty},Le={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},mi={basic:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:an([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:an([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:an([Le.points,Le.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:an([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:an([Le.common,Le.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:an([Le.sprite,Le.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:an([Le.common,Le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:an([Le.lights,Le.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};mi.physical={uniforms:an([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Tl={r:0,b:0,g:0},Us=new fn,Ay=new Xe;function Ry(s,e,t,n,i,r,a){let o=new Ae(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,S=m(b);S===null?p(o,c):S&&S.isColor&&(p(S,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===so)?(h===void 0&&(h=new Be(new Ii(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Fs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Us.copy(_.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(Us)),h.material.toneMapped=ct.getTransfer(S.colorSpace)!==vt,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Be(new Ct(2,2),new gt({name:"BackgroundMaterial",uniforms:Fs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(Tl,pu(s)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:g,dispose:y}}function Cy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(v,A,U,O,I){let F=!1,N=u(O,U,A);r!==N&&(r=N,l(r.object)),F=d(v,O,U,I),F&&m(v,O,U,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,_(v,A,U,O),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,A,U){let O=U.wireframe===!0,I=n[v.id];I===void 0&&(I={},n[v.id]=I);let F=I[A.id];F===void 0&&(F={},I[A.id]=F);let N=F[O];return N===void 0&&(N=f(c()),F[O]=N),N}function f(v){let A=[],U=[],O=[];for(let I=0;I<t;I++)A[I]=0,U[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:O,object:v,attributes:{},index:null}}function d(v,A,U,O){let I=r.attributes,F=A.attributes,N=0,L=U.getAttributes();for(let P in L)if(L[P].location>=0){let W=I[P],G=F[P];if(G===void 0&&(P==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),P==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),W===void 0||W.attribute!==G||G&&W.data!==G.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function m(v,A,U,O){let I={},F=A.attributes,N=0,L=U.getAttributes();for(let P in L)if(L[P].location>=0){let W=F[P];W===void 0&&(P==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),P==="instanceColor"&&v.instanceColor&&(W=v.instanceColor));let G={};G.attribute=W,W&&W.data&&(G.data=W.data),I[P]=G,N++}r.attributes=I,r.attributesNum=N,r.index=O}function x(){let v=r.newAttributes;for(let A=0,U=v.length;A<U;A++)v[A]=0}function g(v){p(v,0)}function p(v,A){let U=r.newAttributes,O=r.enabledAttributes,I=r.attributeDivisors;U[v]=1,O[v]===0&&(s.enableVertexAttribArray(v),O[v]=1),I[v]!==A&&(s.vertexAttribDivisor(v,A),I[v]=A)}function y(){let v=r.newAttributes,A=r.enabledAttributes;for(let U=0,O=A.length;U<O;U++)A[U]!==v[U]&&(s.disableVertexAttribArray(U),A[U]=0)}function b(v,A,U,O,I,F,N){N===!0?s.vertexAttribIPointer(v,A,U,I,F):s.vertexAttribPointer(v,A,U,O,I,F)}function _(v,A,U,O){x();let I=O.attributes,F=U.getAttributes(),N=A.defaultAttributeValues;for(let L in F){let P=F[L];if(P.location>=0){let z=I[L];if(z===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(z=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(z=v.instanceColor)),z!==void 0){let W=z.normalized,G=z.itemSize,H=e.get(z);if(H===void 0)continue;let q=H.buffer,ne=H.type,he=H.bytesPerElement,j=ne===s.INT||ne===s.UNSIGNED_INT||z.gpuType===qc;if(z.isInterleavedBufferAttribute){let Y=z.data,oe=Y.stride,ue=z.offset;if(Y.isInstancedInterleavedBuffer){for(let ce=0;ce<P.locationSize;ce++)p(P.location+ce,Y.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<P.locationSize;ce++)g(P.location+ce);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ce=0;ce<P.locationSize;ce++)b(P.location+ce,G/P.locationSize,ne,W,oe*he,(ue+G/P.locationSize*ce)*he,j)}else{if(z.isInstancedBufferAttribute){for(let Y=0;Y<P.locationSize;Y++)p(P.location+Y,z.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Y=0;Y<P.locationSize;Y++)g(P.location+Y);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Y=0;Y<P.locationSize;Y++)b(P.location+Y,G/P.locationSize,ne,W,G*he,G/P.locationSize*Y*he,j)}}else if(N!==void 0){let W=N[L];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(P.location,W);break;case 3:s.vertexAttrib3fv(P.location,W);break;case 4:s.vertexAttrib4fv(P.location,W);break;default:s.vertexAttrib1fv(P.location,W)}}}}y()}function S(){T();for(let v in n){let A=n[v];for(let U in A){let O=A[U];for(let I in O)h(O[I].object),delete O[I];delete A[U]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let U in A){let O=A[U];for(let I in O)h(O[I].object),delete O[I];delete A[U]}delete n[v.id]}function w(v){for(let A in n){let U=n[A];if(U[v.id]===void 0)continue;let O=U[v.id];for(let I in O)h(O[I].object),delete O[I];delete U[v.id]}}function T(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Py(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Iy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==Cn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ei&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Bn&&!T)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:S,maxSamples:M}}function Dy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ai,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,b=y*4,_=p.clippingState||null;c.value=_,_=h(m,f,b,d);for(let S=0;S!==b;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=d;b!==x;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Ly(s){let e=new WeakMap;function t(a,o){return o===Vc?a.mapping=Ps:o===Gc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Vc||o===Gc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new _c(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var es=4,Up=[.125,.215,.35,.446,.526,.582],Os=20,Fy=256,ho=new Rs,Np=new Ae,yu=null,_u=0,vu=0,Mu=!1,Uy=new C,ts=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Uy}=r;yu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yu,_u,vu),this._renderer.xr.enabled=Mu,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Ls,format:Cn,colorSpace:nn,depthBuffer:!1},i=Op(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Op(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ny(r)),this._blurMaterial=ky(r,e,t),this._ggxMaterial=Oy(r,e,t)}return i}_compileMaterial(e){let t=new Be(new mt,e);this._renderer.compile(t,ho)}_sceneToCubeUV(e,t,n,i,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Np),u.toneMapping=Oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Be(new Ii,new Ze({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(Np),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let S=this._cubeSize;Nr(i,_*S,b>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(x,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ps||e.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kp());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Nr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ho)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-es?n-m+es:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,Nr(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(o,ho),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Nr(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(o,ho)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Os;g>Os&&qe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Os}`);let p=[],y=0;for(let w=0;w<Os;++w){let T=w/x,E=Math.exp(-T*T/2);p.push(E),w===0?y+=E:w<g&&(y+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;let _=this._sizeLods[i],S=3*_*(i>b-es?i-b+es:0),M=4*(this._cubeSize-_);Nr(t,S,M,3*_,2*_),c.setRenderTarget(t),c.render(u,ho)}};function Ny(s){let e=[],t=[],n=[],i=s,r=s-es+1+Up.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-es?c=Up[a-s+es-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),b=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let M=0;M<d;M++){let w=M%3*2/3-1,T=M>2?0:-1,E=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];y.set(E,x*m*M),b.set(f,g*m*M);let v=[M,M,M,M,M,M];_.set(v,p*m*M)}let S=new mt;S.setAttribute("position",new Tt(y,x)),S.setAttribute("uv",new Tt(b,g)),S.setAttribute("faceIndex",new Tt(_,p)),n.push(new Be(S,null)),i>es&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Op(s,e,t){let n=new bn(s,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Oy(s,e,t){return new gt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Fy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ky(s,e,t){let n=new Float32Array(Os),i=new C(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function kp(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Bp(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function By(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Vc||c===Gc,h=c===Ps||c===Is;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ts(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new ts(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function zy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&xr("WebGLRenderer: "+n+" extension not supported."),i}}}function Hy(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let b=0,_=y.length;b<_;b+=3){let S=y[b+0],M=y[b+1],w=y[b+2];f.push(S,M,M,w,w,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let S=b+0,M=b+1,w=b+2;f.push(S,M,M,w,w,S)}}else return;let g=new(fu(f)?Ea:Ma)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Vy(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wy(s,e,t){let n=new WeakMap,i=new ht;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*S*4*u),w=new va(M,_,S,u);w.type=Bn,w.needsUpdate=!0;let T=b*4;for(let v=0;v<u;v++){let A=g[v],U=p[v],O=y[v],I=_*S*4*v;for(let F=0;F<A.count;F++){let N=F*T;d===!0&&(i.fromBufferAttribute(A,F),M[I+N+0]=i.x,M[I+N+1]=i.y,M[I+N+2]=i.z,M[I+N+3]=0),m===!0&&(i.fromBufferAttribute(U,F),M[I+N+4]=i.x,M[I+N+5]=i.y,M[I+N+6]=i.z,M[I+N+7]=0),x===!0&&(i.fromBufferAttribute(O,F),M[I+N+8]=i.x,M[I+N+9]=i.y,M[I+N+10]=i.z,M[I+N+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new pe(_,S)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function qy(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var sm=new Qt,zp=new Da(1,1),rm=new va,am=new bc,om=new wa,Hp=[],Vp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),qp=new Float32Array(4);function Br(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hp[i];if(r===void 0&&(r=new Float32Array(i),Hp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Cl(s,e){let t=Vp[e];t===void 0&&(t=new Int32Array(e),Vp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Kt(t,e)}}function Ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Kt(t,e)}}function Yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Kt(t,e)}}function Jy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;qp.set(n),s.uniformMatrix2fv(this.addr,!1,qp),Kt(t,n)}}function Zy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;Wp.set(n),s.uniformMatrix3fv(this.addr,!1,Wp),Kt(t,n)}}function $y(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;Gp.set(n),s.uniformMatrix4fv(this.addr,!1,Gp),Kt(t,n)}}function Qy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Kt(t,e)}}function t_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Kt(t,e)}}function n_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Kt(t,e)}}function i_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Kt(t,e)}}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Kt(t,e)}}function a_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Kt(t,e)}}function o_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zp.compareFunction=hu,r=zp):r=sm,t.setTexture2D(e||r,i)}function c_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||am,i)}function l_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||om,i)}function h_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||rm,i)}function u_(s){switch(s){case 5126:return Xy;case 35664:return jy;case 35665:return Ky;case 35666:return Yy;case 35674:return Jy;case 35675:return Zy;case 35676:return $y;case 5124:case 35670:return Qy;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(s,e){s.uniform1fv(this.addr,e)}function d_(s,e){let t=Br(e,this.size,2);s.uniform2fv(this.addr,t)}function p_(s,e){let t=Br(e,this.size,3);s.uniform3fv(this.addr,t)}function m_(s,e){let t=Br(e,this.size,4);s.uniform4fv(this.addr,t)}function g_(s,e){let t=Br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function x_(s,e){let t=Br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function b_(s,e){let t=Br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function y_(s,e){s.uniform1iv(this.addr,e)}function __(s,e){s.uniform2iv(this.addr,e)}function v_(s,e){s.uniform3iv(this.addr,e)}function M_(s,e){s.uniform4iv(this.addr,e)}function E_(s,e){s.uniform1uiv(this.addr,e)}function S_(s,e){s.uniform2uiv(this.addr,e)}function w_(s,e){s.uniform3uiv(this.addr,e)}function T_(s,e){s.uniform4uiv(this.addr,e)}function A_(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||sm,r[a])}function R_(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||am,r[a])}function C_(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||om,r[a])}function P_(s,e,t){let n=this.cache,i=e.length,r=Cl(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||rm,r[a])}function I_(s){switch(s){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return b_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return M_;case 5125:return E_;case 36294:return S_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Xp(s,e){s.seq.push(e),s.map[e.id]=e}function D_(s,e,t){let n=s.name,i=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),a=Eu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Xp(t,l===void 0?new Su(o,s,e):new wu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Tu(o),Xp(t,u)),t=u}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);D_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function jp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var L_=37297,F_=0;function U_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Kp=new et;function N_(s){ct._getMatrix(Kp,ct.workingColorSpace,s);let e=`mat3( ${Kp.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case ba:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Yp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U_(s.getShaderSource(e),o)}else return r}function O_(s,e){let t=N_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k_(s,e){let t;switch(e){case ap:t="Linear";break;case op:t="Reinhard";break;case cp:t="Cineon";break;case lp:t="ACESFilmic";break;case Cr:t="AgX";break;case up:t="Neutral";break;case hp:t="Custom";break;default:qe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new C;function B_(){ct.getLuminanceCoefficients(Al);let s=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function H_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function uo(s){return s!==""}function Jp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(s){return s.replace(G_,q_)}var W_=new Map;function q_(s,e){let t=tt[e];if(t===void 0){let n=W_.get(e);if(n!==void 0)t=tt[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Au(t)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $p(s){return s.replace(X_,j_)}function j_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function K_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Y_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function Z_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case eu:e="ENVMAP_BLENDING_MULTIPLY";break;case sp:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function $_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=K_(t),l=Y_(t),h=J_(t),u=Z_(t),f=$_(t),d=z_(t),m=H_(r),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(uo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(g=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),a=Au(a),a=Jp(a,t),a=Zp(a,t),o=Au(o),o=Jp(o,t),o=Zp(o,t),a=$p(a),o=$p(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+g+a,_=y+p+o,S=jp(i,i.VERTEX_SHADER,b),M=jp(i,i.FRAGMENT_SHADER,_);i.attachShader(x,S),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(A){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(S)||"",I=i.getShaderInfoLog(M)||"",F=U.trim(),N=O.trim(),L=I.trim(),P=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,M);else{let W=Yp(i,S,"vertex"),G=Yp(i,M,"fragment");it("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+G)}else F!==""?qe("WebGLProgram: Program Info Log:",F):(N===""||L==="")&&(z=!1);z&&(A.diagnostics={runnable:P,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:L,prefix:p}})}i.deleteShader(S),i.deleteShader(M),T=new Or(i,x),E=V_(i,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,L_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var ev=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(s,e,t,n,i,r,a){let o=new yr,c=new Ru,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,v,A,U,O){let I=U.fog,F=O.geometry,N=E.isMeshStandardMaterial?U.environment:null,L=(E.isMeshStandardMaterial?t:e).get(E.envMap||N),P=L&&L.mapping===so?L.image.height:null,z=m[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&qe("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,G=W!==void 0?W.length:0,H=0;F.morphAttributes.position!==void 0&&(H=1),F.morphAttributes.normal!==void 0&&(H=2),F.morphAttributes.color!==void 0&&(H=3);let q,ne,he,j;if(z){let ut=mi[z];q=ut.vertexShader,ne=ut.fragmentShader}else q=E.vertexShader,ne=E.fragmentShader,c.update(E),he=c.getVertexShaderID(E),j=c.getFragmentShaderID(E);let Y=s.getRenderTarget(),oe=s.state.buffers.depth.getReversed(),ue=O.isInstancedMesh===!0,ce=O.isBatchedMesh===!0,we=!!E.map,De=!!E.matcap,Se=!!L,K=!!E.aoMap,D=!!E.lightMap,J=!!E.bumpMap,ie=!!E.normalMap,Z=!!E.displacementMap,ee=!!E.emissiveMap,xe=!!E.metalnessMap,ge=!!E.roughnessMap,de=E.anisotropy>0,B=E.clearcoat>0,R=E.dispersion>0,X=E.iridescence>0,se=E.sheen>0,le=E.transmission>0,te=de&&!!E.anisotropyMap,ve=B&&!!E.clearcoatMap,_e=B&&!!E.clearcoatNormalMap,Oe=B&&!!E.clearcoatRoughnessMap,Fe=X&&!!E.iridescenceMap,ye=X&&!!E.iridescenceThicknessMap,Te=se&&!!E.sheenColorMap,Ge=se&&!!E.sheenRoughnessMap,ke=!!E.specularMap,Pe=!!E.specularColorMap,We=!!E.specularIntensityMap,V=le&&!!E.transmissionMap,Re=le&&!!E.thicknessMap,Me=!!E.gradientMap,Ee=!!E.alphaMap,be=E.alphaTest>0,fe=!!E.alphaHash,Ie=!!E.extensions,Ve=Oi;E.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ve=s.toneMapping);let ft={shaderID:z,shaderType:E.type,shaderName:E.name,vertexShader:q,fragmentShader:ne,defines:E.defines,customVertexShaderID:he,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ce,batchingColor:ce&&O._colorsTexture!==null,instancing:ue,instancingColor:ue&&O.instanceColor!==null,instancingMorph:ue&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nn,alphaToCoverage:!!E.alphaToCoverage,map:we,matcap:De,envMap:Se,envMapMode:Se&&L.mapping,envMapCubeUVHeight:P,aoMap:K,lightMap:D,bumpMap:J,normalMap:ie,displacementMap:f&&Z,emissiveMap:ee,normalMapObjectSpace:ie&&E.normalMapType===gp,normalMapTangentSpace:ie&&E.normalMapType===lu,metalnessMap:xe,roughnessMap:ge,anisotropy:de,anisotropyMap:te,clearcoat:B,clearcoatMap:ve,clearcoatNormalMap:_e,clearcoatRoughnessMap:Oe,dispersion:R,iridescence:X,iridescenceMap:Fe,iridescenceThicknessMap:ye,sheen:se,sheenColorMap:Te,sheenRoughnessMap:Ge,specularMap:ke,specularColorMap:Pe,specularIntensityMap:We,transmission:le,transmissionMap:V,thicknessMap:Re,gradientMap:Me,opaque:E.transparent===!1&&E.blending===Ci&&E.alphaToCoverage===!1,alphaMap:Ee,alphaTest:be,alphaHash:fe,combine:E.combine,mapUv:we&&x(E.map.channel),aoMapUv:K&&x(E.aoMap.channel),lightMapUv:D&&x(E.lightMap.channel),bumpMapUv:J&&x(E.bumpMap.channel),normalMapUv:ie&&x(E.normalMap.channel),displacementMapUv:Z&&x(E.displacementMap.channel),emissiveMapUv:ee&&x(E.emissiveMap.channel),metalnessMapUv:xe&&x(E.metalnessMap.channel),roughnessMapUv:ge&&x(E.roughnessMap.channel),anisotropyMapUv:te&&x(E.anisotropyMap.channel),clearcoatMapUv:ve&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(E.sheenRoughnessMap.channel),specularMapUv:ke&&x(E.specularMap.channel),specularColorMapUv:Pe&&x(E.specularColorMap.channel),specularIntensityMapUv:We&&x(E.specularIntensityMap.channel),transmissionMapUv:V&&x(E.transmissionMap.channel),thicknessMapUv:Re&&x(E.thicknessMap.channel),alphaMapUv:Ee&&x(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ie||de),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(we||Ee),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:H,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ve,decodeVideoTexture:we&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===vt,decodeVideoTextureEmissive:ee&&E.emissiveMap.isVideoTexture===!0&&ct.getTransfer(E.emissiveMap.colorSpace)===vt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xt,flipSided:E.side===Gt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ie&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&E.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)v.push(A),v.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(y(v,E),b(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function y(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function b(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){let v=m[E.type],A;if(v){let U=mi[v];A=Ap.clone(U.uniforms)}else A=E.uniforms;return A}function S(E,v){let A;for(let U=0,O=h.length;U<O;U++){let I=h[U];if(I.cacheKey===v){A=I,++A.usedTimes;break}}return A===void 0&&(A=new Q_(s,v,E,r),h.push(A)),A}function M(E){if(--E.usedTimes===0){let v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function w(E){c.remove(E)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:T}}function nv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function iv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function em(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function tm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||iv),n.length>1&&n.sort(f||em),i.length>1&&i.sort(f||em)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function sv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new tm,s.set(n,[a])):i>=r.length?(a=new tm,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function rv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function av(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ov=0;function cv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lv(s){let e=new rv,t=av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,r=new Xe,a=new Xe;function o(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,b=0,_=0,S=0,M=0,w=0;l.sort(cv);for(let E=0,v=l.length;E<v;E++){let A=l[E],U=A.color,O=A.intensity,I=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(A.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(A.sh.coefficients[N],O);w++}else if(A.isDirectionalLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,P=t.get(A);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=N,d++}else if(A.isSpotLight){let N=e.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(U).multiplyScalar(O),N.distance=I,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[x]=N;let L=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,L.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[x]=L.matrix,A.castShadow){let P=t.get(A);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=F,_++}x++}else if(A.isRectAreaLight){let N=e.get(A);N.color.copy(U).multiplyScalar(O),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=N,g++}else if(A.isPointLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let L=A.shadow,P=t.get(A);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,P.shadowCameraNear=L.camera.near,P.shadowCameraFar=L.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=A.shadow.matrix,b++}n.point[m]=N,m++}else if(A.isHemisphereLight){let N=e.get(A);N.skyColor.copy(A.color).multiplyScalar(O),N.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==S||T.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,T.directionalLength=d,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=S,T.numLightProbes=w,n.version=ov++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function nm(s){let e=new lv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function hv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new nm(s),e.set(i,[o])):r>=a.length?(o=new nm(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function dv(s,e,t){let n=new $i,i=new pe,r=new pe,a=new ht,o=new Tc({depthPacking:mp}),c=new Ac,l={},h=t.maxTextureSize,u={[$n]:Gt,[Gt]:$n,[xt]:xt},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(M,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let E=s.getRenderTarget(),v=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),U=s.state;U.setBlending(pi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==di&&this.type===di,I=p===di&&this.type!==di;for(let F=0,N=M.length;F<N;F++){let L=M[F],P=L.shadow;if(P===void 0){qe("WebGLShadowMap:",L,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let z=P.getFrameExtents();if(i.multiply(z),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,P.mapSize.y=r.y)),P.map===null||O===!0||I===!0){let G=this.type!==di?{minFilter:tn,magFilter:tn}:{};P.map!==null&&P.map.dispose(),P.map=new bn(i.x,i.y,G),P.map.texture.name=L.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();let W=P.getViewportCount();for(let G=0;G<W;G++){let H=P.getViewport(G);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),U.viewport(a),P.updateMatrices(L,G),n=P.getFrustum(),_(w,T,P.camera,L,this.type)}P.isPointLightShadow!==!0&&this.type===di&&y(P,T),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,v,A)};function y(M,w){let T=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new bn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,T,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,T,d,x,null)}function b(M,w,T,E){let v=null,A=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)v=A;else if(v=T.isPointLight===!0?c:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=v.uuid,O=w.uuid,I=l[U];I===void 0&&(I={},l[U]=I);let F=I[O];F===void 0&&(F=v.clone(),I[O]=F,w.addEventListener("dispose",S)),v=F}if(v.visible=w.visible,v.wireframe=w.wireframe,E===di?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=s.properties.get(v);U.light=T}return v}function _(M,w,T,E,v){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===di)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let O=e.update(M),I=M.material;if(Array.isArray(I)){let F=O.groups;for(let N=0,L=F.length;N<L;N++){let P=F[N],z=I[P.materialIndex];if(z&&z.visible){let W=b(M,z,E,v);M.onBeforeShadow(s,M,w,T,O,W,P),s.renderBufferDirect(T,null,O,W,M,P),M.onAfterShadow(s,M,w,T,O,W,P)}}}else if(I.visible){let F=b(M,I,E,v);M.onBeforeShadow(s,M,w,T,O,F,null),s.renderBufferDirect(T,null,O,F,M,null),M.onAfterShadow(s,M,w,T,O,F,null)}}let U=M.children;for(let O=0,I=U.length;O<I;O++)_(U[O],w,T,E,v)}function S(M){M.target.removeEventListener("dispose",S);for(let T in l){let E=l[T],v=M.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var pv={[Uc]:Nc,[Oc]:zc,[kc]:Hc,[gs]:Bc,[Nc]:Uc,[zc]:Oc,[Hc]:kc,[Bc]:gs};function mv(s,e){function t(){let V=!1,Re=new ht,Me=null,Ee=new ht(0,0,0,0);return{setMask:function(be){Me!==be&&!V&&(s.colorMask(be,be,be,be),Me=be)},setLocked:function(be){V=be},setClear:function(be,fe,Ie,Ve,ft){ft===!0&&(be*=Ve,fe*=Ve,Ie*=Ve),Re.set(be,fe,Ie,Ve),Ee.equals(Re)===!1&&(s.clearColor(be,fe,Ie,Ve),Ee.copy(Re))},reset:function(){V=!1,Me=null,Ee.set(-1,0,0,0)}}}function n(){let V=!1,Re=!1,Me=null,Ee=null,be=null;return{setReversed:function(fe){if(Re!==fe){let Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Re=fe;let Ve=be;be=null,this.setClear(Ve)}},getReversed:function(){return Re},setTest:function(fe){fe?Y(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(fe){Me!==fe&&!V&&(s.depthMask(fe),Me=fe)},setFunc:function(fe){if(Re&&(fe=pv[fe]),Ee!==fe){switch(fe){case Uc:s.depthFunc(s.NEVER);break;case Nc:s.depthFunc(s.ALWAYS);break;case Oc:s.depthFunc(s.LESS);break;case gs:s.depthFunc(s.LEQUAL);break;case kc:s.depthFunc(s.EQUAL);break;case Bc:s.depthFunc(s.GEQUAL);break;case zc:s.depthFunc(s.GREATER);break;case Hc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=fe}},setLocked:function(fe){V=fe},setClear:function(fe){be!==fe&&(Re&&(fe=1-fe),s.clearDepth(fe),be=fe)},reset:function(){V=!1,Me=null,Ee=null,be=null,Re=!1}}}function i(){let V=!1,Re=null,Me=null,Ee=null,be=null,fe=null,Ie=null,Ve=null,ft=null;return{setTest:function(ut){V||(ut?Y(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(ut){Re!==ut&&!V&&(s.stencilMask(ut),Re=ut)},setFunc:function(ut,Jt,Zt){(Me!==ut||Ee!==Jt||be!==Zt)&&(s.stencilFunc(ut,Jt,Zt),Me=ut,Ee=Jt,be=Zt)},setOp:function(ut,Jt,Zt){(fe!==ut||Ie!==Jt||Ve!==Zt)&&(s.stencilOp(ut,Jt,Zt),fe=ut,Ie=Jt,Ve=Zt)},setLocked:function(ut){V=ut},setClear:function(ut){ft!==ut&&(s.clearStencil(ut),ft=ut)},reset:function(){V=!1,Re=null,Me=null,Ee=null,be=null,fe=null,Ie=null,Ve=null,ft=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,S=null,M=null,w=new Ae(0,0,0),T=0,E=!1,v=null,A=null,U=null,O=null,I=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,L=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=L>=1):P.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=L>=2);let z=null,W={},G=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),q=new ht().fromArray(G),ne=new ht().fromArray(H);function he(V,Re,Me,Ee){let be=new Uint8Array(4),fe=s.createTexture();s.bindTexture(V,fe),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<Me;Ie++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(Re+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return fe}let j={};j[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(s.DEPTH_TEST),a.setFunc(gs),J(!1),ie(Jh),Y(s.CULL_FACE),K(pi);function Y(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function oe(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function ue(V,Re){return u[V]!==Re?(s.bindFramebuffer(V,Re),u[V]=Re,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Re),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function ce(V,Re){let Me=d,Ee=!1;if(V){Me=f.get(Re),Me===void 0&&(Me=[],f.set(Re,Me));let be=V.textures;if(Me.length!==be.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,Ie=be.length;fe<Ie;fe++)Me[fe]=s.COLOR_ATTACHMENT0+fe;Me.length=be.length,Ee=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(Me)}function we(V){return m!==V?(s.useProgram(V),m=V,!0):!1}let De={[Yi]:s.FUNC_ADD,[Hd]:s.FUNC_SUBTRACT,[Vd]:s.FUNC_REVERSE_SUBTRACT};De[Gd]=s.MIN,De[Wd]=s.MAX;let Se={[qd]:s.ZERO,[Xd]:s.ONE,[jd]:s.SRC_COLOR,[dc]:s.SRC_ALPHA,[Qd]:s.SRC_ALPHA_SATURATE,[Zd]:s.DST_COLOR,[Yd]:s.DST_ALPHA,[Kd]:s.ONE_MINUS_SRC_COLOR,[pc]:s.ONE_MINUS_SRC_ALPHA,[$d]:s.ONE_MINUS_DST_COLOR,[Jd]:s.ONE_MINUS_DST_ALPHA,[ep]:s.CONSTANT_COLOR,[tp]:s.ONE_MINUS_CONSTANT_COLOR,[np]:s.CONSTANT_ALPHA,[ip]:s.ONE_MINUS_CONSTANT_ALPHA};function K(V,Re,Me,Ee,be,fe,Ie,Ve,ft,ut){if(V===pi){x===!0&&(oe(s.BLEND),x=!1);return}if(x===!1&&(Y(s.BLEND),x=!0),V!==zd){if(V!==g||ut!==E){if((p!==Yi||_!==Yi)&&(s.blendEquation(s.FUNC_ADD),p=Yi,_=Yi),ut)switch(V){case Ci:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vn:s.blendFunc(s.ONE,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:it("WebGLState: Invalid blending: ",V);break}else switch(V){case Ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $h:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",V);break}y=null,b=null,S=null,M=null,w.set(0,0,0),T=0,g=V,E=ut}return}be=be||Re,fe=fe||Me,Ie=Ie||Ee,(Re!==p||be!==_)&&(s.blendEquationSeparate(De[Re],De[be]),p=Re,_=be),(Me!==y||Ee!==b||fe!==S||Ie!==M)&&(s.blendFuncSeparate(Se[Me],Se[Ee],Se[fe],Se[Ie]),y=Me,b=Ee,S=fe,M=Ie),(Ve.equals(w)===!1||ft!==T)&&(s.blendColor(Ve.r,Ve.g,Ve.b,ft),w.copy(Ve),T=ft),g=V,E=!1}function D(V,Re){V.side===xt?oe(s.CULL_FACE):Y(s.CULL_FACE);let Me=V.side===Gt;Re&&(Me=!Me),J(Me),V.blending===Ci&&V.transparent===!1?K(pi):K(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ee=V.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Y(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(V){v!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),v=V)}function ie(V){V!==Od?(Y(s.CULL_FACE),V!==A&&(V===Jh?s.cullFace(s.BACK):V===kd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),A=V}function Z(V){V!==U&&(N&&s.lineWidth(V),U=V)}function ee(V,Re,Me){V?(Y(s.POLYGON_OFFSET_FILL),(O!==Re||I!==Me)&&(s.polygonOffset(Re,Me),O=Re,I=Me)):oe(s.POLYGON_OFFSET_FILL)}function xe(V){V?Y(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function ge(V){V===void 0&&(V=s.TEXTURE0+F-1),z!==V&&(s.activeTexture(V),z=V)}function de(V,Re,Me){Me===void 0&&(z===null?Me=s.TEXTURE0+F-1:Me=z);let Ee=W[Me];Ee===void 0&&(Ee={type:void 0,texture:void 0},W[Me]=Ee),(Ee.type!==V||Ee.texture!==Re)&&(z!==Me&&(s.activeTexture(Me),z=Me),s.bindTexture(V,Re||j[V]),Ee.type=V,Ee.texture=Re)}function B(){let V=W[z];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function se(){try{s.texSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function le(){try{s.texSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function te(){try{s.compressedTexSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function _e(){try{s.texStorage2D(...arguments)}catch(V){V("WebGLState:",V)}}function Oe(){try{s.texStorage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Fe(){try{s.texImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function ye(){try{s.texImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Te(V){q.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),q.copy(V))}function Ge(V){ne.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),ne.copy(V))}function ke(V,Re){let Me=l.get(Re);Me===void 0&&(Me=new WeakMap,l.set(Re,Me));let Ee=Me.get(V);Ee===void 0&&(Ee=s.getUniformBlockIndex(Re,V.name),Me.set(V,Ee))}function Pe(V,Re){let Ee=l.get(Re).get(V);c.get(Re)!==Ee&&(s.uniformBlockBinding(Re,Ee,V.__bindingPointIndex),c.set(Re,Ee))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},z=null,W={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,S=null,M=null,w=new Ae(0,0,0),T=0,E=!1,v=null,A=null,U=null,O=null,I=null,q.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:oe,bindFramebuffer:ue,drawBuffers:ce,useProgram:we,setBlending:K,setMaterial:D,setFlipSided:J,setCullFace:ie,setLineWidth:Z,setPolygonOffset:ee,setScissorTest:xe,activeTexture:ge,bindTexture:de,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:X,texImage2D:Fe,texImage3D:ye,updateUBOMapping:ke,uniformBlockBinding:Pe,texStorage2D:_e,texStorage3D:Oe,texSubImage2D:se,texSubImage3D:le,compressedTexSubImage2D:te,compressedTexSubImage3D:ve,scissor:Te,viewport:Ge,reset:We}}function gv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,R){return d?new OffscreenCanvas(B,R):mr("canvas")}function x(B,R,X){let se=1,le=de(B);if((le.width>X||le.height>X)&&(se=X/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let te=Math.floor(se*le.width),ve=Math.floor(se*le.height);u===void 0&&(u=m(te,ve));let _e=R?m(te,ve):u;return _e.width=te,_e.height=ve,_e.getContext("2d").drawImage(B,0,0,te,ve),qe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+te+"x"+ve+")."),_e}else return"data"in B&&qe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){s.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(B,R,X,se,le=!1){if(B!==null){if(s[B]!==void 0)return s[B];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let te=R;if(R===s.RED&&(X===s.FLOAT&&(te=s.R32F),X===s.HALF_FLOAT&&(te=s.R16F),X===s.UNSIGNED_BYTE&&(te=s.R8)),R===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(te=s.R8UI),X===s.UNSIGNED_SHORT&&(te=s.R16UI),X===s.UNSIGNED_INT&&(te=s.R32UI),X===s.BYTE&&(te=s.R8I),X===s.SHORT&&(te=s.R16I),X===s.INT&&(te=s.R32I)),R===s.RG&&(X===s.FLOAT&&(te=s.RG32F),X===s.HALF_FLOAT&&(te=s.RG16F),X===s.UNSIGNED_BYTE&&(te=s.RG8)),R===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(te=s.RG8UI),X===s.UNSIGNED_SHORT&&(te=s.RG16UI),X===s.UNSIGNED_INT&&(te=s.RG32UI),X===s.BYTE&&(te=s.RG8I),X===s.SHORT&&(te=s.RG16I),X===s.INT&&(te=s.RG32I)),R===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(te=s.RGB8UI),X===s.UNSIGNED_SHORT&&(te=s.RGB16UI),X===s.UNSIGNED_INT&&(te=s.RGB32UI),X===s.BYTE&&(te=s.RGB8I),X===s.SHORT&&(te=s.RGB16I),X===s.INT&&(te=s.RGB32I)),R===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),X===s.UNSIGNED_INT&&(te=s.RGBA32UI),X===s.BYTE&&(te=s.RGBA8I),X===s.SHORT&&(te=s.RGBA16I),X===s.INT&&(te=s.RGBA32I)),R===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),R===s.RGBA){let ve=le?ba:ct.getTransfer(se);X===s.FLOAT&&(te=s.RGBA32F),X===s.HALF_FLOAT&&(te=s.RGBA16F),X===s.UNSIGNED_BYTE&&(te=ve===vt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(B,R){let X;return B?R===null||R===Qi||R===Dr?X=s.DEPTH24_STENCIL8:R===Bn?X=s.DEPTH32F_STENCIL8:R===Ir&&(X=s.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Qi||R===Dr?X=s.DEPTH_COMPONENT24:R===Bn?X=s.DEPTH_COMPONENT32F:R===Ir&&(X=s.DEPTH_COMPONENT16),X}function S(B,R){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==tn&&B.minFilter!==Nt?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function M(B){let R=B.target;R.removeEventListener("dispose",M),T(R),R.isVideoTexture&&h.delete(R)}function w(B){let R=B.target;R.removeEventListener("dispose",w),v(R)}function T(B){let R=n.get(B);if(R.__webglInit===void 0)return;let X=B.source,se=f.get(X);if(se){let le=se[R.__cacheKey];le.usedTimes--,le.usedTimes===0&&E(B),Object.keys(se).length===0&&f.delete(X)}n.remove(B)}function E(B){let R=n.get(B);s.deleteTexture(R.__webglTexture);let X=B.source,se=f.get(X);delete se[R.__cacheKey],a.memory.textures--}function v(B){let R=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(R.__webglFramebuffer[se]))for(let le=0;le<R.__webglFramebuffer[se].length;le++)s.deleteFramebuffer(R.__webglFramebuffer[se][le]);else s.deleteFramebuffer(R.__webglFramebuffer[se]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[se])}else{if(Array.isArray(R.__webglFramebuffer))for(let se=0;se<R.__webglFramebuffer.length;se++)s.deleteFramebuffer(R.__webglFramebuffer[se]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let se=0;se<R.__webglColorRenderbuffer.length;se++)R.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[se]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=B.textures;for(let se=0,le=X.length;se<le;se++){let te=n.get(X[se]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(X[se])}n.remove(B)}let A=0;function U(){A=0}function O(){let B=A;return B>=i.maxTextures&&qe("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),A+=1,B}function I(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function F(B,R){let X=n.get(B);if(B.isVideoTexture&&xe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&X.__version!==B.version){let se=B.image;if(se===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,B,R);return}}else B.isExternalTexture&&(X.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+R)}function N(B,R){let X=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&X.__version!==B.version){j(X,B,R);return}else B.isExternalTexture&&(X.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+R)}function L(B,R){let X=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&X.__version!==B.version){j(X,B,R);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+R)}function P(B,R){let X=n.get(B);if(B.version>0&&X.__version!==B.version){Y(X,B,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+R)}let z={[Un]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[dr]:s.MIRRORED_REPEAT},W={[tn]:s.NEAREST,[Wc]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[Pr]:s.LINEAR_MIPMAP_NEAREST,[mn]:s.LINEAR_MIPMAP_LINEAR},G={[xp]:s.NEVER,[Ep]:s.ALWAYS,[bp]:s.LESS,[hu]:s.LEQUAL,[yp]:s.EQUAL,[Mp]:s.GEQUAL,[_p]:s.GREATER,[vp]:s.NOTEQUAL};function H(B,R){if(R.type===Bn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Nt||R.magFilter===Pr||R.magFilter===Ds||R.magFilter===mn||R.minFilter===Nt||R.minFilter===Pr||R.minFilter===Ds||R.minFilter===mn)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,z[R.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,z[R.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,z[R.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,W[R.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,G[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===tn||R.minFilter!==Ds&&R.minFilter!==mn||R.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function q(B,R){let X=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",M));let se=R.source,le=f.get(se);le===void 0&&(le={},f.set(se,le));let te=I(R);if(te!==B.__cacheKey){le[te]===void 0&&(le[te]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),le[te].usedTimes++;let ve=le[B.__cacheKey];ve!==void 0&&(le[B.__cacheKey].usedTimes--,ve.usedTimes===0&&E(R)),B.__cacheKey=te,B.__webglTexture=le[te].texture}return X}function ne(B,R,X){return Math.floor(Math.floor(B/X)/R)}function he(B,R,X,se){let te=B.updateRanges;if(te.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,X,se,R.data);else{te.sort((ye,Te)=>ye.start-Te.start);let ve=0;for(let ye=1;ye<te.length;ye++){let Te=te[ve],Ge=te[ye],ke=Te.start+Te.count,Pe=ne(Ge.start,R.width,4),We=ne(Te.start,R.width,4);Ge.start<=ke+1&&Pe===We&&ne(Ge.start+Ge.count-1,R.width,4)===Pe?Te.count=Math.max(Te.count,Ge.start+Ge.count-Te.start):(++ve,te[ve]=Ge)}te.length=ve+1;let _e=s.getParameter(s.UNPACK_ROW_LENGTH),Oe=s.getParameter(s.UNPACK_SKIP_PIXELS),Fe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let ye=0,Te=te.length;ye<Te;ye++){let Ge=te[ye],ke=Math.floor(Ge.start/4),Pe=Math.ceil(Ge.count/4),We=ke%R.width,V=Math.floor(ke/R.width),Re=Pe,Me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,We,V,Re,Me,X,se,R.data)}B.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,_e),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Oe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Fe)}}function j(B,R,X){let se=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(se=s.TEXTURE_3D);let le=q(B,R),te=R.source;t.bindTexture(se,B.__webglTexture,s.TEXTURE0+X);let ve=n.get(te);if(te.version!==ve.__version||le===!0){t.activeTexture(s.TEXTURE0+X);let _e=ct.getPrimaries(ct.workingColorSpace),Oe=R.colorSpace===ki?null:ct.getPrimaries(R.colorSpace),Fe=R.colorSpace===ki||_e===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ye=x(R.image,!1,i.maxTextureSize);ye=ge(R,ye);let Te=r.convert(R.format,R.colorSpace),Ge=r.convert(R.type),ke=b(R.internalFormat,Te,Ge,R.colorSpace,R.isVideoTexture);H(se,R);let Pe,We=R.mipmaps,V=R.isVideoTexture!==!0,Re=ve.__version===void 0||le===!0,Me=te.dataReady,Ee=S(R,ye);if(R.isDepthTexture)ke=_(R.format===Lr,R.type),Re&&(V?t.texStorage2D(s.TEXTURE_2D,1,ke,ye.width,ye.height):t.texImage2D(s.TEXTURE_2D,0,ke,ye.width,ye.height,0,Te,Ge,null));else if(R.isDataTexture)if(We.length>0){V&&Re&&t.texStorage2D(s.TEXTURE_2D,Ee,ke,We[0].width,We[0].height);for(let be=0,fe=We.length;be<fe;be++)Pe=We[be],V?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Pe.width,Pe.height,Te,Ge,Pe.data):t.texImage2D(s.TEXTURE_2D,be,ke,Pe.width,Pe.height,0,Te,Ge,Pe.data);R.generateMipmaps=!1}else V?(Re&&t.texStorage2D(s.TEXTURE_2D,Ee,ke,ye.width,ye.height),Me&&he(R,ye,Te,Ge)):t.texImage2D(s.TEXTURE_2D,0,ke,ye.width,ye.height,0,Te,Ge,ye.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ee,ke,We[0].width,We[0].height,ye.depth);for(let be=0,fe=We.length;be<fe;be++)if(Pe=We[be],R.format!==Cn)if(Te!==null)if(V){if(Me)if(R.layerUpdates.size>0){let Ie=bu(Pe.width,Pe.height,R.format,R.type);for(let Ve of R.layerUpdates){let ft=Pe.data.subarray(Ve*Ie/Pe.data.BYTES_PER_ELEMENT,(Ve+1)*Ie/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,Ve,Pe.width,Pe.height,1,Te,ft)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Pe.width,Pe.height,ye.depth,Te,Pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,ke,Pe.width,Pe.height,ye.depth,0,Pe.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Pe.width,Pe.height,ye.depth,Te,Ge,Pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,ke,Pe.width,Pe.height,ye.depth,0,Te,Ge,Pe.data)}else{V&&Re&&t.texStorage2D(s.TEXTURE_2D,Ee,ke,We[0].width,We[0].height);for(let be=0,fe=We.length;be<fe;be++)Pe=We[be],R.format!==Cn?Te!==null?V?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,Pe.width,Pe.height,Te,Pe.data):t.compressedTexImage2D(s.TEXTURE_2D,be,ke,Pe.width,Pe.height,0,Pe.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Pe.width,Pe.height,Te,Ge,Pe.data):t.texImage2D(s.TEXTURE_2D,be,ke,Pe.width,Pe.height,0,Te,Ge,Pe.data)}else if(R.isDataArrayTexture)if(V){if(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ee,ke,ye.width,ye.height,ye.depth),Me)if(R.layerUpdates.size>0){let be=bu(ye.width,ye.height,R.format,R.type);for(let fe of R.layerUpdates){let Ie=ye.data.subarray(fe*be/ye.data.BYTES_PER_ELEMENT,(fe+1)*be/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,ye.width,ye.height,1,Te,Ge,Ie)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Te,Ge,ye.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,ye.width,ye.height,ye.depth,0,Te,Ge,ye.data);else if(R.isData3DTexture)V?(Re&&t.texStorage3D(s.TEXTURE_3D,Ee,ke,ye.width,ye.height,ye.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Te,Ge,ye.data)):t.texImage3D(s.TEXTURE_3D,0,ke,ye.width,ye.height,ye.depth,0,Te,Ge,ye.data);else if(R.isFramebufferTexture){if(Re)if(V)t.texStorage2D(s.TEXTURE_2D,Ee,ke,ye.width,ye.height);else{let be=ye.width,fe=ye.height;for(let Ie=0;Ie<Ee;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,ke,be,fe,0,Te,Ge,null),be>>=1,fe>>=1}}else if(We.length>0){if(V&&Re){let be=de(We[0]);t.texStorage2D(s.TEXTURE_2D,Ee,ke,be.width,be.height)}for(let be=0,fe=We.length;be<fe;be++)Pe=We[be],V?Me&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Te,Ge,Pe):t.texImage2D(s.TEXTURE_2D,be,ke,Te,Ge,Pe);R.generateMipmaps=!1}else if(V){if(Re){let be=de(ye);t.texStorage2D(s.TEXTURE_2D,Ee,ke,be.width,be.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Ge,ye)}else t.texImage2D(s.TEXTURE_2D,0,ke,Te,Ge,ye);g(R)&&p(se),ve.__version=te.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Y(B,R,X){if(R.image.length!==6)return;let se=q(B,R),le=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+X);let te=n.get(le);if(le.version!==te.__version||se===!0){t.activeTexture(s.TEXTURE0+X);let ve=ct.getPrimaries(ct.workingColorSpace),_e=R.colorSpace===ki?null:ct.getPrimaries(R.colorSpace),Oe=R.colorSpace===ki||ve===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Fe=R.isCompressedTexture||R.image[0].isCompressedTexture,ye=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let fe=0;fe<6;fe++)!Fe&&!ye?Te[fe]=x(R.image[fe],!0,i.maxCubemapSize):Te[fe]=ye?R.image[fe].image:R.image[fe],Te[fe]=ge(R,Te[fe]);let Ge=Te[0],ke=r.convert(R.format,R.colorSpace),Pe=r.convert(R.type),We=b(R.internalFormat,ke,Pe,R.colorSpace),V=R.isVideoTexture!==!0,Re=te.__version===void 0||se===!0,Me=le.dataReady,Ee=S(R,Ge);H(s.TEXTURE_CUBE_MAP,R);let be;if(Fe){V&&Re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,We,Ge.width,Ge.height);for(let fe=0;fe<6;fe++){be=Te[fe].mipmaps;for(let Ie=0;Ie<be.length;Ie++){let Ve=be[Ie];R.format!==Cn?ke!==null?V?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ve.width,Ve.height,ke,Ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,We,Ve.width,Ve.height,0,Ve.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ve.width,Ve.height,ke,Pe,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,We,Ve.width,Ve.height,0,ke,Pe,Ve.data)}}}else{if(be=R.mipmaps,V&&Re){be.length>0&&Ee++;let fe=de(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,We,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Te[fe].width,Te[fe].height,ke,Pe,Te[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,Te[fe].width,Te[fe].height,0,ke,Pe,Te[fe].data);for(let Ie=0;Ie<be.length;Ie++){let ft=be[Ie].image[fe].image;V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,ft.width,ft.height,ke,Pe,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,We,ft.width,ft.height,0,ke,Pe,ft.data)}}else{V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ke,Pe,Te[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,ke,Pe,Te[fe]);for(let Ie=0;Ie<be.length;Ie++){let Ve=be[Ie];V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,ke,Pe,Ve.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,We,ke,Pe,Ve.image[fe])}}}g(R)&&p(s.TEXTURE_CUBE_MAP),te.__version=le.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function oe(B,R,X,se,le,te){let ve=r.convert(X.format,X.colorSpace),_e=r.convert(X.type),Oe=b(X.internalFormat,ve,_e,X.colorSpace),Fe=n.get(R),ye=n.get(X);if(ye.__renderTarget=R,!Fe.__hasExternalTextures){let Te=Math.max(1,R.width>>te),Ge=Math.max(1,R.height>>te);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,te,Oe,Te,Ge,R.depth,0,ve,_e,null):t.texImage2D(le,te,Oe,Te,Ge,0,ve,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),ee(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,le,ye.__webglTexture,0,Z(R)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,le,ye.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(B,R,X){if(s.bindRenderbuffer(s.RENDERBUFFER,B),R.depthBuffer){let se=R.depthTexture,le=se&&se.isDepthTexture?se.type:null,te=_(R.stencilBuffer,le),ve=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=Z(R);ee(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,te,R.width,R.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,te,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,te,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,B)}else{let se=R.textures;for(let le=0;le<se.length;le++){let te=se[le],ve=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),Oe=b(te.internalFormat,ve,_e,te.colorSpace),Fe=Z(R);X&&ee(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,Oe,R.width,R.height):ee(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,Oe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Oe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(R.depthTexture);se.__renderTarget=R,(!se.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let le=se.__webglTexture,te=Z(R);if(R.depthTexture.format===pr)ee(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(R.depthTexture.format===Lr)ee(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function we(B){let R=n.get(B),X=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let se=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),se){let le=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),R.__depthDisposeCallback=le}R.__boundDepthTexture=se}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let se=B.texture.mipmaps;se&&se.length>0?ce(R.__webglFramebuffer[0],B):ce(R.__webglFramebuffer,B)}else if(X){R.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[se]),R.__webglDepthbuffer[se]===void 0)R.__webglDepthbuffer[se]=s.createRenderbuffer(),ue(R.__webglDepthbuffer[se],B,!1);else{let le=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=R.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,te)}}else{let se=B.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ue(R.__webglDepthbuffer,B,!1);else{let le=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,te)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(B,R,X){let se=n.get(B);R!==void 0&&oe(se.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&we(B)}function Se(B){let R=B.texture,X=n.get(B),se=n.get(R);B.addEventListener("dispose",w);let le=B.textures,te=B.isWebGLCubeRenderTarget===!0,ve=le.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=R.version,a.memory.textures++),te){X.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[_e]=[];for(let Oe=0;Oe<R.mipmaps.length;Oe++)X.__webglFramebuffer[_e][Oe]=s.createFramebuffer()}else X.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let _e=0;_e<R.mipmaps.length;_e++)X.__webglFramebuffer[_e]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(ve)for(let _e=0,Oe=le.length;_e<Oe;_e++){let Fe=n.get(le[_e]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),a.memory.textures++)}if(B.samples>0&&ee(B)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _e=0;_e<le.length;_e++){let Oe=le[_e];X.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[_e]);let Fe=r.convert(Oe.format,Oe.colorSpace),ye=r.convert(Oe.type),Te=b(Oe.internalFormat,Fe,ye,Oe.colorSpace,B.isXRRenderTarget===!0),Ge=Z(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Te,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,X.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),H(s.TEXTURE_CUBE_MAP,R);for(let _e=0;_e<6;_e++)if(R.mipmaps&&R.mipmaps.length>0)for(let Oe=0;Oe<R.mipmaps.length;Oe++)oe(X.__webglFramebuffer[_e][Oe],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe);else oe(X.__webglFramebuffer[_e],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let _e=0,Oe=le.length;_e<Oe;_e++){let Fe=le[_e],ye=n.get(Fe),Te=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Te=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,ye.__webglTexture),H(Te,Fe),oe(X.__webglFramebuffer,B,Fe,s.COLOR_ATTACHMENT0+_e,Te,0),g(Fe)&&p(Te)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(_e=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,se.__webglTexture),H(_e,R),R.mipmaps&&R.mipmaps.length>0)for(let Oe=0;Oe<R.mipmaps.length;Oe++)oe(X.__webglFramebuffer[Oe],B,R,s.COLOR_ATTACHMENT0,_e,Oe);else oe(X.__webglFramebuffer,B,R,s.COLOR_ATTACHMENT0,_e,0);g(R)&&p(_e),t.unbindTexture()}B.depthBuffer&&we(B)}function K(B){let R=B.textures;for(let X=0,se=R.length;X<se;X++){let le=R[X];if(g(le)){let te=y(B),ve=n.get(le).__webglTexture;t.bindTexture(te,ve),p(te),t.unbindTexture()}}}let D=[],J=[];function ie(B){if(B.samples>0){if(ee(B)===!1){let R=B.textures,X=B.width,se=B.height,le=s.COLOR_BUFFER_BIT,te=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(B),_e=R.length>1;if(_e)for(let Fe=0;Fe<R.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Oe=B.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Fe]);let ye=n.get(R[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ye,0)}s.blitFramebuffer(0,0,X,se,0,0,X,se,le,s.NEAREST),c===!0&&(D.length=0,J.length=0,D.push(s.COLOR_ATTACHMENT0+Fe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(D.push(te),J.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,D))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let Fe=0;Fe<R.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Fe]);let ye=n.get(R[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let R=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Z(B){return Math.min(i.maxSamples,B.samples)}function ee(B){let R=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function xe(B){let R=a.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function ge(B,R){let X=B.colorSpace,se=B.format,le=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||X!==nn&&X!==ki&&(ct.getTransfer(X)===vt?(se!==Cn||le!==ei)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",X)),R}function de(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=L,this.setTextureCube=P,this.rebindTextures=De,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ee}function xv(s,e){function t(n,i=ki){let r,a=ct.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===Xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return s.BYTE;if(n===iu)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===qc)return s.INT;if(n===Qi)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===Ls)return s.HALF_FLOAT;if(n===au)return s.ALPHA;if(n===ou)return s.RGB;if(n===Cn)return s.RGBA;if(n===pr)return s.DEPTH_COMPONENT;if(n===Lr)return s.DEPTH_STENCIL;if(n===Kc)return s.RED;if(n===Yc)return s.RED_INTEGER;if(n===Fr)return s.RG;if(n===Jc)return s.RG_INTEGER;if(n===Zc)return s.RGBA_INTEGER;if(n===ro||n===ao||n===oo||n===co)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===Qc||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===_l||n===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===El||n===Sl||n===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:bv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends Pi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Pu,p={},y=t.getContextAttributes(),b=null,_=null,S=[],M=[],w=new pe,T=null,E=new Bt;E.viewport=new ht;let v=new Bt;v.viewport=new ht;let A=[E,v],U=new Fc,O=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Y=S[j];return Y===void 0&&(Y=new _r,S[j]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(j){let Y=S[j];return Y===void 0&&(Y=new _r,S[j]=Y),Y.getGripSpace()},this.getHand=function(j){let Y=S[j];return Y===void 0&&(Y=new _r,S[j]=Y),Y.getHandSpace()};function F(j){let Y=M.indexOf(j.inputSource);if(Y===-1)return;let oe=S[Y];oe!==void 0&&(oe.update(j.inputSource,j.frame,l||a),oe.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",L);for(let j=0;j<S.length;j++){let Y=M[j];Y!==null&&(M[j]=null,S[j].disconnect(Y))}O=null,I=null,g.reset();for(let j in p)delete p[j];e.setRenderTarget(b),d=null,f=null,u=null,i=null,_=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",N),i.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ue=null,ce=null;y.depth&&(ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Lr:pr,ue=y.stencil?Dr:Qi);let we={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(we),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new bn(f.textureWidth,f.textureHeight,{format:Cn,type:ei,depthTexture:new Da(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new bn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(j){for(let Y=0;Y<j.removed.length;Y++){let oe=j.removed[Y],ue=M.indexOf(oe);ue>=0&&(M[ue]=null,S[ue].disconnect(oe))}for(let Y=0;Y<j.added.length;Y++){let oe=j.added[Y],ue=M.indexOf(oe);if(ue===-1){for(let we=0;we<S.length;we++)if(we>=M.length){M.push(oe),ue=we;break}else if(M[we]===null){M[we]=oe,ue=we;break}if(ue===-1)break}let ce=S[ue];ce&&ce.connect(oe)}}let P=new C,z=new C;function W(j,Y,oe){P.setFromMatrixPosition(Y.matrixWorld),z.setFromMatrixPosition(oe.matrixWorld);let ue=P.distanceTo(z),ce=Y.projectionMatrix.elements,we=oe.projectionMatrix.elements,De=ce[14]/(ce[10]-1),Se=ce[14]/(ce[10]+1),K=(ce[9]+1)/ce[5],D=(ce[9]-1)/ce[5],J=(ce[8]-1)/ce[0],ie=(we[8]+1)/we[0],Z=De*J,ee=De*ie,xe=ue/(-J+ie),ge=xe*-J;if(Y.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ge),j.translateZ(xe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ce[10]===-1)j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let de=De+xe,B=Se+xe,R=Z-ge,X=ee+(ue-ge),se=K*Se/B*de,le=D*Se/B*de;j.projectionMatrix.makePerspective(R,X,se,le,de,B),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function G(j,Y){Y===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Y.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let Y=j.near,oe=j.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),U.near=v.near=E.near=Y,U.far=v.far=E.far=oe,(O!==U.near||I!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,I=U.far),U.layers.mask=j.layers.mask|6,E.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let ue=j.parent,ce=U.cameras;G(U,ue);for(let we=0;we<ce.length;we++)G(ce[we],ue);ce.length===2?W(U,E,v):U.projectionMatrix.copy(E.projectionMatrix),H(j,U,ue)};function H(j,Y,oe){oe===null?j.matrix.copy(Y.matrixWorld):(j.matrix.copy(oe.matrixWorld),j.matrix.invert(),j.matrix.multiply(Y.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ys*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let q=null;function ne(j,Y){if(h=Y.getViewerPose(l||a),m=Y,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ue=!1;oe.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let Se=0;Se<oe.length;Se++){let K=oe[Se],D=null;if(d!==null)D=d.getViewport(K);else{let ie=u.getViewSubImage(f,K);D=ie.viewport,Se===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let J=A[Se];J===void 0&&(J=new Bt,J.layers.enable(Se),J.viewport=new ht,A[Se]=J),J.matrix.fromArray(K.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(K.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(D.x,D.y,D.width,D.height),Se===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(J)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Se=u.getDepthInformation(oe[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,i.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Se=0;Se<oe.length;Se++){let K=oe[Se].camera;if(K){let D=p[K];D||(D=new La,p[K]=D);let J=u.getCameraImage(K);D.sourceTexture=J}}}}for(let oe=0;oe<S.length;oe++){let ue=M[oe],ce=S[oe];ue!==null&&ce!==void 0&&ce.update(ue,Y,l||a)}q&&q(j,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let he=new im;he.setAnimationLoop(ne),this.setAnimationLoop=function(j){q=j},this.dispose=function(){}}},Ns=new fn,_v=new Xe;function vv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,pu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,Ns.copy(_),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Ns)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mv(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let _=b.program;n.uniformBlockBinding(y,_)}function l(y,b){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let b=u();y.__bindingPointIndex=b;let _=s.createBuffer(),S=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=i[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,w=_.length;M<w;M++){let T=Array.isArray(_[M])?_[M]:[_[M]];for(let E=0,v=T.length;E<v;E++){let A=T[E];if(d(A,M,E,S)===!0){let U=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],I=0;for(let F=0;F<O.length;F++){let N=O[F],L=x(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,U+I,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,I),I+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,b,_,S){let M=y.value,w=b+"_"+_;if(S[w]===void 0)return typeof M=="number"||typeof M=="boolean"?S[w]=M:S[w]=M.clone(),!0;{let T=S[w];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return S[w]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function m(y){let b=y.uniforms,_=0,S=16;for(let w=0,T=b.length;w<T;w++){let E=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,A=E.length;v<A;v++){let U=E[v],O=Array.isArray(U.value)?U.value:[U.value];for(let I=0,F=O.length;I<F;I++){let N=O[I],L=x(N),P=_%S,z=P%L.boundary,W=P+z;_+=z,W!==0&&S-W<L.storage&&(_+=S-W),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=L.storage}}}let M=_%S;return M>0&&(_+=S-M),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qe("WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ev=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Bi=null;function Sv(){return Bi===null&&(Bi=new On(Ev,32,32,Fr,Ls),Bi.minFilter=Nt,Bi.magFilter=Nt,Bi.wrapS=Ln,Bi.wrapT=Ln,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var kr=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([Zc,Jc,Yc]),x=new Set([ei,Qi,Ir,Dr,Xc,jc]),g=new Uint32Array(4),p=new Int32Array(4),y=null,b=null,_=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=Vt;let T=0,E=0,v=null,A=-1,U=null,O=new ht,I=new ht,F=null,N=new Ae(0),L=0,P=t.width,z=t.height,W=1,G=null,H=null,q=new ht(0,0,P,z),ne=new ht(0,0,P,z),he=!1,j=new $i,Y=!1,oe=!1,ue=new Xe,ce=new C,we=new ht,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function K(){return v===null?W:1}let D=n;function J(k,$){return t.getContext(k,$)}try{let k={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),D===null){let $="webgl2";if(D=J($,k),D===null)throw J($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw k("WebGLRenderer: "+k.message),k}let ie,Z,ee,xe,ge,de,B,R,X,se,le,te,ve,_e,Oe,Fe,ye,Te,Ge,ke,Pe,We,V,Re;function Me(){ie=new zy(D),ie.init(),We=new xv(D,ie),Z=new Iy(D,ie,e,We),ee=new mv(D,ie),Z.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),xe=new Gy(D),ge=new nv,de=new gv(D,ie,ee,ge,Z,We,xe),B=new Ly(M),R=new By(M),X=new jx(D),V=new Cy(D,X),se=new Hy(D,X,xe,V),le=new qy(D,se,X,xe),Ge=new Wy(D,Z,de),Fe=new Dy(ge),te=new tv(M,B,R,ie,Z,V,Fe),ve=new vv(M,ge),_e=new sv,Oe=new hv(ie),Te=new Ry(M,B,R,ee,le,d,c),ye=new dv(M,le,Z),Re=new Mv(D,xe,Z,ee),ke=new Py(D,ie,xe),Pe=new Vy(D,ie,xe),xe.programs=te.programs,M.capabilities=Z,M.extensions=ie,M.properties=ge,M.renderLists=_e,M.shadowMap=ye,M.state=ee,M.info=xe}Me();let Ee=new Iu(M,D);this.xr=Ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let k=ie.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=ie.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(k){k!==void 0&&(W=k,this.setSize(P,z,!1))},this.getSize=function(k){return k.set(P,z)},this.setSize=function(k,$,re=!0){if(Ee.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}P=k,z=$,t.width=Math.floor(k*W),t.height=Math.floor($*W),re===!0&&(t.style.width=k+"px",t.style.height=$+"px"),this.setViewport(0,0,k,$)},this.getDrawingBufferSize=function(k){return k.set(P*W,z*W).floor()},this.setDrawingBufferSize=function(k,$,re){P=k,z=$,W=re,t.width=Math.floor(k*re),t.height=Math.floor($*re),this.setViewport(0,0,k,$)},this.getCurrentViewport=function(k){return k.copy(O)},this.getViewport=function(k){return k.copy(q)},this.setViewport=function(k,$,re,ae){k.isVector4?q.set(k.x,k.y,k.z,k.w):q.set(k,$,re,ae),ee.viewport(O.copy(q).multiplyScalar(W).round())},this.getScissor=function(k){return k.copy(ne)},this.setScissor=function(k,$,re,ae){k.isVector4?ne.set(k.x,k.y,k.z,k.w):ne.set(k,$,re,ae),ee.scissor(I.copy(ne).multiplyScalar(W).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(k){ee.setScissorTest(he=k)},this.setOpaqueSort=function(k){G=k},this.setTransparentSort=function(k){H=k},this.getClearColor=function(k){return k.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(k=!0,$=!0,re=!0){let ae=0;if(k){let Q=!1;if(v!==null){let Ce=v.texture.format;Q=m.has(Ce)}if(Q){let Ce=v.texture.type,Ue=x.has(Ce),He=Te.getClearColor(),ze=Te.getClearAlpha(),Je=He.r,Qe=He.g,je=He.b;Ue?(g[0]=Je,g[1]=Qe,g[2]=je,g[3]=ze,D.clearBufferuiv(D.COLOR,0,g)):(p[0]=Je,p[1]=Qe,p[2]=je,p[3]=ze,D.clearBufferiv(D.COLOR,0,p))}else ae|=D.COLOR_BUFFER_BIT}$&&(ae|=D.DEPTH_BUFFER_BIT),re&&(ae|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Te.dispose(),_e.dispose(),Oe.dispose(),ge.dispose(),B.dispose(),R.dispose(),le.dispose(),V.dispose(),Re.dispose(),te.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",It),Ee.removeEventListener("sessionend",Dt),Xn.stop()};function be(k){k.preventDefault(),_a("WebGLRenderer: Context Lost."),w=!0}function fe(){_a("WebGLRenderer: Context Restored."),w=!1;let k=xe.autoReset,$=ye.enabled,re=ye.autoUpdate,ae=ye.needsUpdate,Q=ye.type;Me(),xe.autoReset=k,ye.enabled=$,ye.autoUpdate=re,ye.needsUpdate=ae,ye.type=Q}function Ie(k){it("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Ve(k){let $=k.target;$.removeEventListener("dispose",Ve),ft($)}function ft(k){ut(k),ge.remove(k)}function ut(k){let $=ge.get(k).programs;$!==void 0&&($.forEach(function(re){te.releaseProgram(re)}),k.isShaderMaterial&&te.releaseShaderCache(k))}this.renderBufferDirect=function(k,$,re,ae,Q,Ce){$===null&&($=De);let Ue=Q.isMesh&&Q.matrixWorld.determinant()<0,He=mg(k,$,re,ae,Q);ee.setMaterial(ae,Ue);let ze=re.index,Je=1;if(ae.wireframe===!0){if(ze=se.getWireframeAttribute(re),ze===void 0)return;Je=2}let Qe=re.drawRange,je=re.attributes.position,ot=Qe.start*Je,Mt=(Qe.start+Qe.count)*Je;Ce!==null&&(ot=Math.max(ot,Ce.start*Je),Mt=Math.min(Mt,(Ce.start+Ce.count)*Je)),ze!==null?(ot=Math.max(ot,0),Mt=Math.min(Mt,ze.count)):je!=null&&(ot=Math.max(ot,0),Mt=Math.min(Mt,je.count));let Ot=Mt-ot;if(Ot<0||Ot===1/0)return;V.setup(Q,ae,He,re,ze);let kt,St=ke;if(ze!==null&&(kt=X.get(ze),St=Pe,St.setIndex(kt)),Q.isMesh)ae.wireframe===!0?(ee.setLineWidth(ae.wireframeLinewidth*K()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(Q.isLine){let Ye=ae.linewidth;Ye===void 0&&(Ye=1),ee.setLineWidth(Ye*K()),Q.isLineSegments?St.setMode(D.LINES):Q.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else Q.isPoints?St.setMode(D.POINTS):Q.isSprite&&St.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)xr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))St.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ye=Q._multiDrawStarts,Lt=Q._multiDrawCounts,pt=Q._multiDrawCount,En=ze?X.get(ze).bytesPerElement:1,js=ge.get(ae).currentProgram.getUniforms();for(let Sn=0;Sn<pt;Sn++)js.setValue(D,"_gl_DrawID",Sn),St.render(Ye[Sn]/En,Lt[Sn])}else if(Q.isInstancedMesh)St.renderInstances(ot,Ot,Q.count);else if(re.isInstancedBufferGeometry){let Ye=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Lt=Math.min(re.instanceCount,Ye);St.renderInstances(ot,Ot,Lt)}else St.render(ot,Ot)};function Jt(k,$,re){k.transparent===!0&&k.side===xt&&k.forceSinglePass===!1?(k.side=Gt,k.needsUpdate=!0,Uo(k,$,re),k.side=$n,k.needsUpdate=!0,Uo(k,$,re),k.side=xt):Uo(k,$,re)}this.compile=function(k,$,re=null){re===null&&(re=k),b=Oe.get(re),b.init($),S.push(b),re.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),k!==re&&k.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights();let ae=new Set;return k.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ce=Q.material;if(Ce)if(Array.isArray(Ce))for(let Ue=0;Ue<Ce.length;Ue++){let He=Ce[Ue];Jt(He,re,Q),ae.add(He)}else Jt(Ce,re,Q),ae.add(Ce)}),b=S.pop(),ae},this.compileAsync=function(k,$,re=null){let ae=this.compile(k,$,re);return new Promise(Q=>{function Ce(){if(ae.forEach(function(Ue){ge.get(Ue).currentProgram.isReady()&&ae.delete(Ue)}),ae.size===0){Q(k);return}setTimeout(Ce,10)}ie.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Zt=null;function dt(k){Zt&&Zt(k)}function It(){Xn.stop()}function Dt(){Xn.start()}let Xn=new im;Xn.setAnimationLoop(dt),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(k){Zt=k,Ee.setAnimationLoop(k),k===null?Xn.stop():Xn.start()},Ee.addEventListener("sessionstart",It),Ee.addEventListener("sessionend",Dt),this.render=function(k,$){if($!==void 0&&$.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera($),$=Ee.getCamera()),k.isScene===!0&&k.onBeforeRender(M,k,$,v),b=Oe.get(k,S.length),b.init($),S.push(b),ue.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),j.setFromProjectionMatrix(ue,Zn,$.reversedDepth),oe=this.localClippingEnabled,Y=Fe.init(this.clippingPlanes,oe),y=_e.get(k,_.length),y.init(),_.push(y),Ee.enabled===!0&&Ee.isPresenting===!0){let Ce=M.xr.getDepthSensingMesh();Ce!==null&&ea(Ce,$,-1/0,M.sortObjects)}ea(k,$,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(G,H),Se=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Se&&Te.addToRenderList(y,k),this.info.render.frame++,Y===!0&&Fe.beginShadows();let re=b.state.shadowsArray;ye.render(re,k,$),Y===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=y.opaque,Q=y.transmissive;if(b.setupLights(),$.isArrayCamera){let Ce=$.cameras;if(Q.length>0)for(let Ue=0,He=Ce.length;Ue<He;Ue++){let ze=Ce[Ue];Vf(ae,Q,k,ze)}Se&&Te.render(k);for(let Ue=0,He=Ce.length;Ue<He;Ue++){let ze=Ce[Ue];Hf(y,k,ze,ze.viewport)}}else Q.length>0&&Vf(ae,Q,k,$),Se&&Te.render(k),Hf(y,k,$);v!==null&&E===0&&(de.updateMultisampleRenderTarget(v),de.updateRenderTargetMipmap(v)),k.isScene===!0&&k.onAfterRender(M,k,$),V.resetDefaultState(),A=-1,U=null,S.pop(),S.length>0?(b=S[S.length-1],Y===!0&&Fe.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?y=_[_.length-1]:y=null};function ea(k,$,re,ae){if(k.visible===!1)return;if(k.layers.test($.layers)){if(k.isGroup)re=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update($);else if(k.isLight)b.pushLight(k),k.castShadow&&b.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||j.intersectsSprite(k)){ae&&we.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ue);let Ue=le.update(k),He=k.material;He.visible&&y.push(k,Ue,He,re,we.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||j.intersectsObject(k))){let Ue=le.update(k),He=k.material;if(ae&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),we.copy(k.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),we.copy(Ue.boundingSphere.center)),we.applyMatrix4(k.matrixWorld).applyMatrix4(ue)),Array.isArray(He)){let ze=Ue.groups;for(let Je=0,Qe=ze.length;Je<Qe;Je++){let je=ze[Je],ot=He[je.materialIndex];ot&&ot.visible&&y.push(k,Ue,ot,re,we.z,je)}}else He.visible&&y.push(k,Ue,He,re,we.z,null)}}let Ce=k.children;for(let Ue=0,He=Ce.length;Ue<He;Ue++)ea(Ce[Ue],$,re,ae)}function Hf(k,$,re,ae){let{opaque:Q,transmissive:Ce,transparent:Ue}=k;b.setupLightsView(re),Y===!0&&Fe.setGlobalState(M.clippingPlanes,re),ae&&ee.viewport(O.copy(ae)),Q.length>0&&Fo(Q,$,re),Ce.length>0&&Fo(Ce,$,re),Ue.length>0&&Fo(Ue,$,re),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Vf(k,$,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[ae.id]===void 0&&(b.state.transmissionRenderTarget[ae.id]=new bn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Ls:ei,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Ce=b.state.transmissionRenderTarget[ae.id],Ue=ae.viewport||O;Ce.setSize(Ue.z*M.transmissionResolutionScale,Ue.w*M.transmissionResolutionScale);let He=M.getRenderTarget(),ze=M.getActiveCubeFace(),Je=M.getActiveMipmapLevel();M.setRenderTarget(Ce),M.getClearColor(N),L=M.getClearAlpha(),L<1&&M.setClearColor(16777215,.5),M.clear(),Se&&Te.render(re);let Qe=M.toneMapping;M.toneMapping=Oi;let je=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),b.setupLightsView(ae),Y===!0&&Fe.setGlobalState(M.clippingPlanes,ae),Fo(k,re,ae),de.updateMultisampleRenderTarget(Ce),de.updateRenderTargetMipmap(Ce),ie.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Mt=0,Ot=$.length;Mt<Ot;Mt++){let kt=$[Mt],{object:St,geometry:Ye,material:Lt,group:pt}=kt;if(Lt.side===xt&&St.layers.test(ae.layers)){let En=Lt.side;Lt.side=Gt,Lt.needsUpdate=!0,Gf(St,re,ae,Ye,Lt,pt),Lt.side=En,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(de.updateMultisampleRenderTarget(Ce),de.updateRenderTargetMipmap(Ce))}M.setRenderTarget(He,ze,Je),M.setClearColor(N,L),je!==void 0&&(ae.viewport=je),M.toneMapping=Qe}function Fo(k,$,re){let ae=$.isScene===!0?$.overrideMaterial:null;for(let Q=0,Ce=k.length;Q<Ce;Q++){let Ue=k[Q],{object:He,geometry:ze,group:Je}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&ae!==null&&(Qe=ae),He.layers.test(re.layers)&&Gf(He,$,re,ze,Qe,Je)}}function Gf(k,$,re,ae,Q,Ce){k.onBeforeRender(M,$,re,ae,Q,Ce),k.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Q.onBeforeRender(M,$,re,ae,k,Ce),Q.transparent===!0&&Q.side===xt&&Q.forceSinglePass===!1?(Q.side=Gt,Q.needsUpdate=!0,M.renderBufferDirect(re,$,ae,Q,k,Ce),Q.side=$n,Q.needsUpdate=!0,M.renderBufferDirect(re,$,ae,Q,k,Ce),Q.side=xt):M.renderBufferDirect(re,$,ae,Q,k,Ce),k.onAfterRender(M,$,re,ae,Q,Ce)}function Uo(k,$,re){$.isScene!==!0&&($=De);let ae=ge.get(k),Q=b.state.lights,Ce=b.state.shadowsArray,Ue=Q.state.version,He=te.getParameters(k,Q.state,Ce,$,re),ze=te.getProgramCacheKey(He),Je=ae.programs;ae.environment=k.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(k.isMeshStandardMaterial?R:B).get(k.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&k.envMap===null?$.environmentRotation:k.envMapRotation,Je===void 0&&(k.addEventListener("dispose",Ve),Je=new Map,ae.programs=Je);let Qe=Je.get(ze);if(Qe!==void 0){if(ae.currentProgram===Qe&&ae.lightsStateVersion===Ue)return qf(k,He),Qe}else He.uniforms=te.getUniforms(k),k.onBeforeCompile(He,M),Qe=te.acquireProgram(He,ze),Je.set(ze,Qe),ae.uniforms=He.uniforms;let je=ae.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(je.clippingPlanes=Fe.uniform),qf(k,He),ae.needsLights=xg(k),ae.lightsStateVersion=Ue,ae.needsLights&&(je.ambientLightColor.value=Q.state.ambient,je.lightProbe.value=Q.state.probe,je.directionalLights.value=Q.state.directional,je.directionalLightShadows.value=Q.state.directionalShadow,je.spotLights.value=Q.state.spot,je.spotLightShadows.value=Q.state.spotShadow,je.rectAreaLights.value=Q.state.rectArea,je.ltc_1.value=Q.state.rectAreaLTC1,je.ltc_2.value=Q.state.rectAreaLTC2,je.pointLights.value=Q.state.point,je.pointLightShadows.value=Q.state.pointShadow,je.hemisphereLights.value=Q.state.hemi,je.directionalShadowMap.value=Q.state.directionalShadowMap,je.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,je.spotShadowMap.value=Q.state.spotShadowMap,je.spotLightMatrix.value=Q.state.spotLightMatrix,je.spotLightMap.value=Q.state.spotLightMap,je.pointShadowMap.value=Q.state.pointShadowMap,je.pointShadowMatrix.value=Q.state.pointShadowMatrix),ae.currentProgram=Qe,ae.uniformsList=null,Qe}function Wf(k){if(k.uniformsList===null){let $=k.currentProgram.getUniforms();k.uniformsList=Or.seqWithValue($.seq,k.uniforms)}return k.uniformsList}function qf(k,$){let re=ge.get(k);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function mg(k,$,re,ae,Q){$.isScene!==!0&&($=De),de.resetTextureUnits();let Ce=$.fog,Ue=ae.isMeshStandardMaterial?$.environment:null,He=v===null?M.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:nn,ze=(ae.isMeshStandardMaterial?R:B).get(ae.envMap||Ue),Je=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Qe=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),je=!!re.morphAttributes.position,ot=!!re.morphAttributes.normal,Mt=!!re.morphAttributes.color,Ot=Oi;ae.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Ot=M.toneMapping);let kt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,St=kt!==void 0?kt.length:0,Ye=ge.get(ae),Lt=b.state.lights;if(Y===!0&&(oe===!0||k!==U)){let hn=k===U&&ae.id===A;Fe.setState(ae,k,hn)}let pt=!1;ae.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Lt.state.version||Ye.outputColorSpace!==He||Q.isBatchedMesh&&Ye.batching===!1||!Q.isBatchedMesh&&Ye.batching===!0||Q.isBatchedMesh&&Ye.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ye.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ye.instancing===!1||!Q.isInstancedMesh&&Ye.instancing===!0||Q.isSkinnedMesh&&Ye.skinning===!1||!Q.isSkinnedMesh&&Ye.skinning===!0||Q.isInstancedMesh&&Ye.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ye.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ye.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ye.instancingMorph===!1&&Q.morphTexture!==null||Ye.envMap!==ze||ae.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Fe.numPlanes||Ye.numIntersection!==Fe.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==Qe||Ye.morphTargets!==je||Ye.morphNormals!==ot||Ye.morphColors!==Mt||Ye.toneMapping!==Ot||Ye.morphTargetsCount!==St)&&(pt=!0):(pt=!0,Ye.__version=ae.version);let En=Ye.currentProgram;pt===!0&&(En=Uo(ae,$,Q));let js=!1,Sn=!1,ta=!1,Ft=En.getUniforms(),gn=Ye.uniforms;if(ee.useProgram(En.program)&&(js=!0,Sn=!0,ta=!0),ae.id!==A&&(A=ae.id,Sn=!0),js||U!==k){ee.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ft.setValue(D,"projectionMatrix",k.projectionMatrix),Ft.setValue(D,"viewMatrix",k.matrixWorldInverse);let xn=Ft.map.cameraPosition;xn!==void 0&&xn.setValue(D,ce.setFromMatrixPosition(k.matrixWorld)),Z.logarithmicDepthBuffer&&Ft.setValue(D,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ft.setValue(D,"isOrthographic",k.isOrthographicCamera===!0),U!==k&&(U=k,Sn=!0,ta=!0)}if(Q.isSkinnedMesh){Ft.setOptional(D,Q,"bindMatrix"),Ft.setOptional(D,Q,"bindMatrixInverse");let hn=Q.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ft.setValue(D,"boneTexture",hn.boneTexture,de))}Q.isBatchedMesh&&(Ft.setOptional(D,Q,"batchingTexture"),Ft.setValue(D,"batchingTexture",Q._matricesTexture,de),Ft.setOptional(D,Q,"batchingIdTexture"),Ft.setValue(D,"batchingIdTexture",Q._indirectTexture,de),Ft.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ft.setValue(D,"batchingColorTexture",Q._colorsTexture,de));let In=re.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Ge.update(Q,re,En),(Sn||Ye.receiveShadow!==Q.receiveShadow)&&(Ye.receiveShadow=Q.receiveShadow,Ft.setValue(D,"receiveShadow",Q.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(gn.envMap.value=ze,gn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&$.environment!==null&&(gn.envMapIntensity.value=$.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Sv()),Sn&&(Ft.setValue(D,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&gg(gn,ta),Ce&&ae.fog===!0&&ve.refreshFogUniforms(gn,Ce),ve.refreshMaterialUniforms(gn,ae,W,z,b.state.transmissionRenderTarget[k.id]),Or.upload(D,Wf(Ye),gn,de)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Or.upload(D,Wf(Ye),gn,de),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ft.setValue(D,"center",Q.center),Ft.setValue(D,"modelViewMatrix",Q.modelViewMatrix),Ft.setValue(D,"normalMatrix",Q.normalMatrix),Ft.setValue(D,"modelMatrix",Q.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let hn=ae.uniformsGroups;for(let xn=0,ih=hn.length;xn<ih;xn++){let ls=hn[xn];Re.update(ls,En),Re.bind(ls,En)}}return En}function gg(k,$){k.ambientLightColor.needsUpdate=$,k.lightProbe.needsUpdate=$,k.directionalLights.needsUpdate=$,k.directionalLightShadows.needsUpdate=$,k.pointLights.needsUpdate=$,k.pointLightShadows.needsUpdate=$,k.spotLights.needsUpdate=$,k.spotLightShadows.needsUpdate=$,k.rectAreaLights.needsUpdate=$,k.hemisphereLights.needsUpdate=$}function xg(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(k,$,re){let ae=ge.get(k);ae.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ge.get(k.texture).__webglTexture=$,ge.get(k.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,$){let re=ge.get(k);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0};let bg=D.createFramebuffer();this.setRenderTarget=function(k,$=0,re=0){v=k,T=$,E=re;let ae=!0,Q=null,Ce=!1,Ue=!1;if(k){let ze=ge.get(k);if(ze.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(D.FRAMEBUFFER,null),ae=!1;else if(ze.__webglFramebuffer===void 0)de.setupRenderTarget(k);else if(ze.__hasExternalTextures)de.rebindTextures(k,ge.get(k.texture).__webglTexture,ge.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let je=k.depthTexture;if(ze.__boundDepthTexture!==je){if(je!==null&&ge.has(je)&&(k.width!==je.image.width||k.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(k)}}let Je=k.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ue=!0);let Qe=ge.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?Q=Qe[$][re]:Q=Qe[$],Ce=!0):k.samples>0&&de.useMultisampledRTT(k)===!1?Q=ge.get(k).__webglMultisampledFramebuffer:Array.isArray(Qe)?Q=Qe[re]:Q=Qe,O.copy(k.viewport),I.copy(k.scissor),F=k.scissorTest}else O.copy(q).multiplyScalar(W).floor(),I.copy(ne).multiplyScalar(W).floor(),F=he;if(re!==0&&(Q=bg),ee.bindFramebuffer(D.FRAMEBUFFER,Q)&&ae&&ee.drawBuffers(k,Q),ee.viewport(O),ee.scissor(I),ee.setScissorTest(F),Ce){let ze=ge.get(k.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,re)}else if(Ue){let ze=$;for(let Je=0;Je<k.textures.length;Je++){let Qe=ge.get(k.textures[Je]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,re,ze)}}else if(k!==null&&re!==0){let ze=ge.get(k.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ze.__webglTexture,re)}A=-1},this.readRenderTargetPixels=function(k,$,re,ae,Q,Ce,Ue,He=0){if(!(k&&k.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ge.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){ee.bindFramebuffer(D.FRAMEBUFFER,ze);try{let Je=k.textures[He],Qe=Je.format,je=Je.type;if(!Z.textureFormatReadable(Qe)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(je)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=k.width-ae&&re>=0&&re<=k.height-Q&&(k.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels($,re,ae,Q,We.convert(Qe),We.convert(je),Ce))}finally{let Je=v!==null?ge.get(v).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(k,$,re,ae,Q,Ce,Ue,He=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ge.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze)if($>=0&&$<=k.width-ae&&re>=0&&re<=k.height-Q){ee.bindFramebuffer(D.FRAMEBUFFER,ze);let Je=k.textures[He],Qe=Je.format,je=Je.type;if(!Z.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,Ce.byteLength,D.STREAM_READ),k.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+He),D.readPixels($,re,ae,Q,We.convert(Qe),We.convert(je),0);let Mt=v!==null?ge.get(v).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,Mt);let Ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wp(D,Ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ce),D.deleteBuffer(ot),D.deleteSync(Ot),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,$=null,re=0){let ae=Math.pow(2,-re),Q=Math.floor(k.image.width*ae),Ce=Math.floor(k.image.height*ae),Ue=$!==null?$.x:0,He=$!==null?$.y:0;de.setTexture2D(k,0),D.copyTexSubImage2D(D.TEXTURE_2D,re,0,0,Ue,He,Q,Ce),ee.unbindTexture()};let yg=D.createFramebuffer(),_g=D.createFramebuffer();this.copyTextureToTexture=function(k,$,re=null,ae=null,Q=0,Ce=null){Ce===null&&(Q!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=Q,Q=0):Ce=0);let Ue,He,ze,Je,Qe,je,ot,Mt,Ot,kt=k.isCompressedTexture?k.mipmaps[Ce]:k.image;if(re!==null)Ue=re.max.x-re.min.x,He=re.max.y-re.min.y,ze=re.isBox3?re.max.z-re.min.z:1,Je=re.min.x,Qe=re.min.y,je=re.isBox3?re.min.z:0;else{let In=Math.pow(2,-Q);Ue=Math.floor(kt.width*In),He=Math.floor(kt.height*In),k.isDataArrayTexture?ze=kt.depth:k.isData3DTexture?ze=Math.floor(kt.depth*In):ze=1,Je=0,Qe=0,je=0}ae!==null?(ot=ae.x,Mt=ae.y,Ot=ae.z):(ot=0,Mt=0,Ot=0);let St=We.convert($.format),Ye=We.convert($.type),Lt;$.isData3DTexture?(de.setTexture3D($,0),Lt=D.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(de.setTexture2DArray($,0),Lt=D.TEXTURE_2D_ARRAY):(de.setTexture2D($,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,$.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,$.unpackAlignment);let pt=D.getParameter(D.UNPACK_ROW_LENGTH),En=D.getParameter(D.UNPACK_IMAGE_HEIGHT),js=D.getParameter(D.UNPACK_SKIP_PIXELS),Sn=D.getParameter(D.UNPACK_SKIP_ROWS),ta=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,kt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Je),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,je);let Ft=k.isDataArrayTexture||k.isData3DTexture,gn=$.isDataArrayTexture||$.isData3DTexture;if(k.isDepthTexture){let In=ge.get(k),hn=ge.get($),xn=ge.get(In.__renderTarget),ih=ge.get(hn.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,xn.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,ih.__webglFramebuffer);for(let ls=0;ls<ze;ls++)Ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(k).__webglTexture,Q,je+ls),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get($).__webglTexture,Ce,Ot+ls)),D.blitFramebuffer(Je,Qe,Ue,He,ot,Mt,Ue,He,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Q!==0||k.isRenderTargetTexture||ge.has(k)){let In=ge.get(k),hn=ge.get($);ee.bindFramebuffer(D.READ_FRAMEBUFFER,yg),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,_g);for(let xn=0;xn<ze;xn++)Ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,In.__webglTexture,Q,je+xn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,In.__webglTexture,Q),gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,Ce,Ot+xn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,Ce),Q!==0?D.blitFramebuffer(Je,Qe,Ue,He,ot,Mt,Ue,He,D.COLOR_BUFFER_BIT,D.NEAREST):gn?D.copyTexSubImage3D(Lt,Ce,ot,Mt,Ot+xn,Je,Qe,Ue,He):D.copyTexSubImage2D(Lt,Ce,ot,Mt,Je,Qe,Ue,He);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else gn?k.isDataTexture||k.isData3DTexture?D.texSubImage3D(Lt,Ce,ot,Mt,Ot,Ue,He,ze,St,Ye,kt.data):$.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,Ce,ot,Mt,Ot,Ue,He,ze,St,kt.data):D.texSubImage3D(Lt,Ce,ot,Mt,Ot,Ue,He,ze,St,Ye,kt):k.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ce,ot,Mt,Ue,He,St,Ye,kt.data):k.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ce,ot,Mt,kt.width,kt.height,St,kt.data):D.texSubImage2D(D.TEXTURE_2D,Ce,ot,Mt,Ue,He,St,Ye,kt);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,En),D.pixelStorei(D.UNPACK_SKIP_PIXELS,js),D.pixelStorei(D.UNPACK_SKIP_ROWS,Sn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ta),Ce===0&&$.generateMipmaps&&D.generateMipmap(Lt),ee.unbindTexture()},this.initRenderTarget=function(k){ge.get(k).__webglFramebuffer===void 0&&de.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?de.setTextureCube(k,0):k.isData3DTexture?de.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?de.setTexture2DArray(k,0):de.setTexture2D(k,0),ee.unbindTexture()},this.resetState=function(){T=0,E=0,v=null,ee.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Du(s,e){if(e===cu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ur||e===lo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ur)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Bs=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ni.extractUrlBase(e);a=Ni.resolveURL(l,this.path)}else a=Ni.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===fm){try{a[at.KHR_BINARY_GLTF]=new ef(e)}catch(u){i&&i(u);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new cf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:a[u]=new Ou;break;case at.KHR_DRACO_MESH_COMPRESSION:a[u]=new tf(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[u]=new nf;break;case at.KHR_MESH_QUANTIZATION:a[u]=new sf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function wv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ui(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new As(h),l.distance=u;break;case"spot":l=new to(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ou=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ze}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(i)}},ku=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(o,o)}return Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Vt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Vt)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ju=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},$u=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Qu=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Xe,g=new C,p=new Rt,y=new C(1,1,1),b=new rt(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,x.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];b.instanceColor=new Qn(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);$e.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},fm="glTF",fo=12,cm={JSON:1313821514,BIN:5130562},ef=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-fo,r=new DataView(e,fo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===cm.JSON){let l=new Uint8Array(e,fo+a,o);this.content=n.decode(l)}else if(c===cm.BIN){let l=fo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=af[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=af[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=zr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},o,l,nn,f)})})}},nf=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sf=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Pl=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,b=p-f+u;for(let _=0;_!==o;_++){let S=a[x+_+o],M=a[x+_+c]*h,w=a[m+_+o],T=a[m+_]*h;r[_]=y*S+b*M+g*w+p*T}return r}},Tv=new Rt,rf=class extends Pl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Tv.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lm={9728:tn,9729:Nt,9984:Wc,9985:Pr,9986:Ds,9987:mn},hm={33071:Ln,33648:dr,10497:Un},Lu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Av={CUBICSPLINE:void 0,LINEAR:bs,STEP:xs},Fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Rv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),s.DefaultMaterial}function ks(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Cv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Pv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Iv(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uu(t.attributes):e=s.indices+":"+Uu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Uu(s.targets[n]);return e}function Uu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function of(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Lv=new Xe,cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Qa(this.options.manager):this.textureLoader=new no(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ks(r,o,i),gi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ni.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Lu[i.type],o=zr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Tt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Lu[i.type],l=zr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(y);b||(x=new l(o,p*d,i.count*d/h),b=new _s(x,d/h),t.cache.add(y,b)),g=new Zi(b,c,f%d/h,m)}else o===null?x=new l(i.count*c):x=new l(o,f,i.count*c),g=new Tt(x,c,m);if(i.sparse!==void 0){let p=Lu.SCALAR,y=zr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new y(a[1],b,i.sparse.count*p),M=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,T=S.length;w<T;w++){let E=S[w];if(g.setX(E,M[w*c]),c>=2&&g.setY(E,M[w*c+1]),c>=3&&g.setZ(E,M[w*c+2]),c>=4&&g.setW(E,M[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=lm[f.magFilter]||Nt,h.minFilter=lm[f.minFilter]||mn,h.wrapS=hm[f.wrapS]||Un,h.wrapT=hm[f.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==Nt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Qt(x);g.needsUpdate=!0,f(g)}),t.load(Ni.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),gi(u,a),u.userData.mimeType=a.mimeType||Dv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Sr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Er,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return At}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],nn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=xt);let h=r.alphaMode||Fu.OPAQUE;if(h===Fu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ze&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ze&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ze){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&a!==Ze&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ks(i,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return um(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Iv(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=um(new mt,l,t),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Rv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=a[d],p,y=l[d];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ra(x,y):new Be(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===zn.TRIANGLE_STRIP?p.geometry=Du(p.geometry,lo):g.mode===zn.TRIANGLE_FAN&&(p.geometry=Du(p.geometry,Ur));else if(g.mode===zn.LINES)p=new Pa(x,y);else if(g.mode===zn.LINE_STRIP)p=new vs(x,y);else if(g.mode===zn.LINE_LOOP)p=new Ia(x,y);else if(g.mode===zn.POINTS)p=new Ms(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Pv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gi(p,r),g.extensions&&ks(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ks(i,u[0],r),u[0];let f=new Ne;r.extensions&&ks(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(me.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Rs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ca(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,_=f.length;b<_;b++){let S=f[b],M=d[b],w=m[b],T=x[b],E=g[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let v=n._createAnimationTracks(S,M,w,T,E);if(v)for(let A=0;A<v.length;A++)p.push(v[A])}let y=new $a(r,void 0,p);return gi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Lv)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Mr:l.length>1?h=new Ne:l.length===1?h=l[0]:h=new $e,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),gi(h,r),r.extensions&&ks(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ne;n.name&&(r.name=i.createUniqueName(n.name)),gi(r,n),n.extensions&&ks(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof dn||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];ns[r.path]===ns.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(ns[r.path]){case ns.weights:l=li;break;case ns.rotation:l=hi;break;case ns.translation:case ns.scale:l=ui;break;default:switch(n.itemSize){case 1:l=li;break;case 2:case 3:default:l=ui;break}break}let h=i.interpolation!==void 0?Av[i.interpolation]:bs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ns[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=of(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof hi?rf:Pl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fv(s,e,t){let n=e.attributes,i=new lt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let h=of(zr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=of(zr[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Xt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function um(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=af[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ct.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),gi(s,e),Fv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Cv(s,e.targets,t):s})}var po=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;BZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq;Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk;Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83ibawaDp5baxpEd:T:j83ibaocwfamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83ibaoarp5baxpEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgxpklbaiaxpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83iKaiaDp5baxpEd:T:j83izaiamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83iwaiarp5baxpEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),b=0;b<p.length;++b){var _=p.charCodeAt(b);y[b]=_>96?_-97:_>64?_-39:_+4}for(var S=0,b=0;b<p.length;++b)y[S++]=y[b]<60?n[y[b]]:(y[b]-60)*64+y[++b];return y.buffer.slice(0,S)}function c(p,y,b,_,S,M,w){var T=p.exports.sbrk,E=_+3&-4,v=T(E*S),A=T(M.length),U=new Uint8Array(p.exports.memory.buffer);U.set(M,A);var O=y(v,_,S,A,M.length);if(O==0&&w&&w(v,E,S),b.set(U.subarray(v,v+_*S)),T(v-T(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(b){var _=b.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function m(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(b),S=u.length;S<p;++S)u[S]=d(_);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function x(p,y,b,_,S){for(var M=u[0],w=1;w<u.length;++w)u[w].pending<M.pending&&(M=u[w]);return new Promise(function(T,E){var v=new Uint8Array(b),A=++f;M.pending+=p,M.requests[A]={resolve:T,reject:E},M.object.postMessage({id:A,count:p,size:y,source:v,mode:_,filter:S},[v.buffer])})}function g(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(b){try{var _=new Uint8Array(y.count*y.size);c(b,b.exports[y.mode],_,y.count,y.size,y.source,b.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,b,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,b,_,r.exports[l[S]])},decodeIndexBuffer:function(p,y,b,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,b,_)},decodeIndexSequence:function(p,y,b,_){c(r,r.exports.meshopt_decodeIndexSequence,p,y,b,_)},decodeGltfBuffer:function(p,y,b,_,S,M){c(r,r.exports[h[S]],p,y,b,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,y,b,_,S){return u.length>0?x(p,y,b,h[_],l[S]):a.then(function(){var M=new Uint8Array(p*y);return c(r,r.exports[h[_]],M,p,y,b,r.exports[l[S]]),M})}}})();function Uv(s){let e=new Nn;e.background=new Ae(.24,.23,.21);let t=new Ct;function n(r,a,o,c,l,h){let u=new Ze({color:new Ae(h,h*.98,h*.96)}),f=new Be(t,u);f.position.set(r,a,o),f.scale.set(c,l,1),f.lookAt(0,a,0),e.add(f)}n(-2,-.25,1.1,1.55,6,3.1),n(.7,0,2.1,.5,5,.075),n(1.6,0,.9,.58,5,2.3),n(1.5,.1,-1.9,2.2,5,1.3),n(-1.9,0,-1.4,.55,4,2.7);let i=new ts(s);try{return i.fromScene(e,.05,.1,20,{size:64})}finally{i.dispose(),t.dispose();for(let r of e.children)r.material.dispose()}}function dm(s){let e;return{apply(t){let n=t.userData.village_coffee_shelf_reflection;typeof n=="number"&&(e??=Uv(s),t.envMap=e.texture,t.envMapIntensity=n)},dispose(){e?.dispose(),e=null}}}var pm=tt.transmission_pars_fragment,mm=/vec4 getTransmissionSample\( const in vec2 fragCoord, const in float roughness, const in float ior \) \{[\s\S]*?\n\t\}/;if(!mm.test(pm))throw new Error("Three.js clear-glass transmission shader changed; review the sampling override.");var Nv=pm.replace(mm,`vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
    return textureLod( transmissionSamplerMap, fragCoord, 0.0 );
  }`);function Il(s){if(s.userData.village_clear_glass||s.name.startsWith("Village clear cottage glazing")){if(!s.isMeshPhysicalMaterial||s.transmission!==1||s.roughness!==0)throw new Error(`Invalid clear-glass material: ${s.name}`);s.fog=!1,s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <transmission_pars_fragment>",Nv)},s.customProgramCacheKey=()=>"noms-clear-transmission-level-zero-v2",s.userData.clearTransmissionSampling="level-zero",s.needsUpdate=!0}}function gm(s,e){let t=s.ready,n=0;return{supported:s.supported,decodeGltfBufferAsync(...i){let r=t.then(async()=>(e.throwIfAborted(),performance.now()>=n&&(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(a=>setTimeout(a,0)),e.throwIfAborted(),n=performance.now()+4),s.decodeGltfBufferAsync(...i)));return t=r.catch(()=>{}),r}}}function xm(s){let e=s.getContext(),t=new bn(1,1),n=[],i=new Map,r=null,a=null,o=!1,c=!1,l=!1,h=0,u=!1,f=!1,d=0;function m(){!c&&!o&&n.length&&r===null&&(r=requestAnimationFrame(x))}function x(){r=null;let p=performance.now(),y=!u&&p<h;if(y&&(!f||p<d)){m();return}if(a){if(e.clientWaitSync(a,0,0)===e.TIMEOUT_EXPIRED){m();return}e.deleteSync(a),a=null}let b=n.findIndex(_=>!_.program||_.program.isReady());if(b!==-1){let[_]=n.splice(b,1);try{_.work&&(_.work(),a=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),y&&(d=performance.now()+180)),_.resolve()}catch(S){_.reject(S)}}m()}function g(p,y){return new Promise((b,_)=>{if(c)throw new DOMException("Tour closed","AbortError");n.push({work:p,program:y,resolve:b,reject:_}),m()})}return{async prepare(p,y,b,_,S){S&&await g(S);let M=new Set,w=[],T=!1;for(let A of _){for(let U of Object.values(A))U?.isTexture&&!U.isRenderTargetTexture&&M.add(U);A.transmission>0&&(T=!0,A.side===xt&&w.push(A))}let E;await g(()=>{let A=new Set(s.info.programs),U=s.getRenderTarget();try{if(s.setRenderTarget(t),T&&!l&&(s.compile(b,y),l=!0),s.compile(p,y,b),w.length&&!s.extensions.has("WEBGL_multisampled_render_to_texture")){for(let O of w)O.side=Gt;s.compile(p,y,b)}}finally{for(let O of w)O.side=xt;s.setRenderTarget(U)}s.compile(p,y,b);for(let O of s.info.programs){if(A.has(O))continue;let I=g(()=>O.getUniforms(),O).finally(()=>i.delete(O));i.set(O,I)}E=[...i.values()]});async function v(){for(let A of M)await g(()=>s.initTexture(A))}await Promise.all([...E,v()]),await g()},pause(){o=!0,r!==null&&cancelAnimationFrame(r),r=null},update(p,y,b=!1){p&&(h=performance.now()+150),u=y,f=b,o=!1,m()},dispose(){c=!0,r!==null&&cancelAnimationFrame(r),a&&e.deleteSync(a),t.dispose();for(let p of n.splice(0))p.reject(new DOMException("Tour closed","AbortError"))}}}function bm(s,e,t,n,{detailedRooms:i=new Set([e]),previews:r=new Set}={}){let a=s.map((m,x)=>({state:i.has(x)?"ready":r.has(x)?"preview":"waiting",attempts:0})),o=s.map((m,x)=>x),c=e,l=!1,h=0,u=i.size;function f(m){let x=a[m];x.state="loading",x.attempts++,h++,t(m).then(()=>{x.state="ready",u++},()=>{x.state="failed"}).finally(()=>{h--,n(),d()})}function d(){if(!l)return;let m=a[c];if(h<2&&(m.state==="waiting"||m.state==="preview"||m.state==="failed"&&m.attempts<2)&&f(c),h===0){let x=o.find(g=>a[g].state==="waiting");x!==void 0&&f(x)}}return{update(m,x,g){if(l=!0,u===a.length)return null;if(g){let p=({box:{min:y,max:b}})=>Math.max(y[0]-g.x,0,g.x-b[0])**2+Math.max(y[2]-g.z,0,g.z-b[2])**2;o.sort((y,b)=>p(s[y])-p(s[b]))}else o.sort((p,y)=>Math.abs(p-m)-Math.abs(y-m)||(x?p-y:y-p));return c!==o[0]&&(c=o[0],a[c].state==="failed"&&(a[c].attempts=1)),d(),a[c].state==="ready"?null:{index:c,state:a[c].state}},pause(){l=!1}}}function lf(s,e){let t=me.clamp(e,0,s.stops.length-1),n=Math.floor(t);if(n===s.stops.length-1)return s.stops[n].pose;let i=s.routes[n],r=(t-n)*(i.length-1),a=i[Math.floor(r)],o=i[Math.min(i.length-1,Math.floor(r)+1)],c=r%1;return{eye:a.eye.map((l,h)=>me.lerp(l,o.eye[h],c)),target:a.target.map((l,h)=>me.lerp(l,o.target[h],c))}}function ym(s,e,t,n){let{min:i,max:r}=s.framing,a=Math.min(n[2]*.9/(r[0]-i[0]),n[3]*.9/(r[1]-i[1]));return{focal:a,x:n[0]+n[2]/2-a*(i[0]+r[0])/2,y:n[1]+n[3]/2+a*(i[1]+r[1])/2}}function Ov(s,e,t){let n=lf(s,e+Math.max(0,t-.07)).eye,i=lf(s,e+Math.min(1,t+.07)).eye;return Math.atan2(i[0]-n[0],i[2]-n[2])}var Dl=.36,_m=s=>Math.atan2(Math.sin(s),Math.cos(s));function hf(s,e,t,n){let i=t<.5?0:1,r=s.stops[e+i].pose,[a,o,c]=r.target.map((f,d)=>f-r.eye[d]),l=me.smootherstep(Math.min(t,1-t),0,Dl),h=me.clamp(t,Dl,1-Dl),u=Ov(s,e,h)+(n?Math.PI:0);return{yaw:u+(1-l)*_m(Math.atan2(a,c)-u),pitch:(1-l)*Math.atan2(o,Math.hypot(a,c)),travel:l}}function vm(){let s=null,e=!1,t=0,n=0,i=0,r=0;return(a,o)=>{if(s!==null&&o!==s){let c=o<s;if(c!==e&&!Number.isInteger(s)){let l=Math.floor(s),h=s-l,u=hf(a,l,h,e).yaw+t,f=hf(a,l,h,c).yaw;r=_m(u-f),n=s,i=Math.min(Dl,c?h:1-h)}else Number.isInteger(s)&&(i=0);e=c,t=i>0?r*(1-me.smootherstep(Math.abs(o-n),0,i)):0}return s=o,{backwards:e,offset:t}}}function Ll(s,e,t,n,i,r,a=!1,o=0,c=[0,0,0],l=0){let h=me.clamp(t,0,e.stops.length-1),u=Math.floor(h),f=Math.min(u+1,e.stops.length-1),d=h-u,m=ym(e.stops[u],n,i,r),x=ym(e.stops[f],n,i,r),g=me.lerp(m.focal,x.focal,d),p=me.lerp(m.x,x.x,d),y=me.lerp(m.y,x.y,d),b=lf(e,h);s.position.fromArray(b.eye);let _=0;if(d===0){let E=new C(...b.target);h===0&&o>0&&s.position.sub(E).multiplyScalar(1+1.6*o).add(E),s.lookAt(E)}else{let E=hf(e,u,d,a);_=E.travel;let v=E.yaw+l,A=E.pitch;s.lookAt(s.position.clone().add(new C(Math.sin(v)*Math.cos(A),Math.sin(A),Math.cos(v)*Math.cos(A))))}s.aspect=n/i,s.fov=me.radToDeg(2*Math.atan(i/(2*g)));let[S,M,w]=c;if(w>0){s.rotation.reorder("YXZ"),s.rotation.y+=S;let E=me.degToRad(80);s.rotation.x=me.lerp(s.rotation.x,Math.sign(M)*E,Math.abs(M))}let T=_+(1-_)*w;return s.setViewOffset(n,i,(n/2-p)*(1-T),(i/2-y)*(1-T),n,i),s.updateMatrixWorld(!0),{pose:b,focal:g,principal:[me.lerp(p,n/2,T),me.lerp(y,i/2,T)]}}function mo(s,e,t){let i=.18-t*.014+Math.sin(e*.045)*Math.cos(t*.035)*.3;for(let r of s.stops){let a=Math.hypot(e-r.position[0],t-r.position[2]),o=r.width*.76,c=1-me.smoothstep(a,o,o+7);i=me.lerp(i,r.position[1]-.15,c)}return i}var kv=.2;function Fl(s){let e=new io().setFromPoints(s.map(([r,a])=>new pe(r,a))),{min:t,max:n}=e;return{corners:[[t.x,t.y],[n.x,t.y],[n.x,n.y],[t.x,n.y]],constrain(r,a,o){let c=kv/2+o;return[me.clamp(r,t.x+c,n.x-c),me.clamp(a,t.y+c,n.y-c)]}}}function Sm(s){let e=Mm(s);if(!s.details?.length)return e;let t=s.details.map(n=>({minX:n.minX,minZ:n.minZ,maxX:n.minX+n.width*n.cell,maxZ:n.minZ+n.depth*n.cell,map:Mm(n)}));return{gap(n,i,r,a,o){return(t.find(l=>n-o>=l.minX&&i-o>=l.minZ&&n+o<=l.maxX&&i+o<=l.maxZ)?.map??e).gap(n,i,r,a,o)}}}function Mm({minX:s,minZ:e,cell:t,unit:n,width:i,depth:r,rows:a,profiles:o}){let c=o.length<=65536?Uint16Array:Uint32Array,l=new c(i*r);for(let[u,f]of a.entries())for(let d=0;d<f.length;d+=2)l.fill(f[d+1],u*i+f[d],u*i+(f[d+2]??i));function h(u,f,d,m,x){let g=1/0,p=(u-s)/t,y=(f-e)/t,b=x/t;for(let _=Math.max(0,Math.floor(y-b));_<=Math.min(r-1,Math.floor(y+b));_++){let S=Math.max(_-y,0,y-_-1);for(let M=Math.max(0,Math.floor(p-b));M<=Math.min(i-1,Math.floor(p+b));M++){let w=Math.max(M-p,0,p-M-1);if(w*w+S*S>=b*b)continue;let T=o[l[_*i+M]];for(let E=0;E<T.length;E+=2){let v=T[E]*n,A=T[E+1]*n;if(v>m){g=Math.min(g,v);break}if(A>m)return null;d=Math.max(d,A)}}}return{bottom:d,top:g}}return{gap:h}}var is=.3,go=.14,Em=.32;function wm(s,e,t=[]){let n=0,i=0;function r(o,c){function l(u,f){let[d,m]=s.constrain(u,f),{floor:x,eyeHeight:g}=s.sample(d,m),p=g+go,y=e.gap(d,m,x,x+p/2,is);return!y||y.bottom>x+Em||y.top-y.bottom<p?null:{x:d,z:m,feet:y.bottom,height:p}}i=0;let h=l(o,c);for(let u=1;!h&&u<=32;u++)for(let f=-u;f<=u&&!h;f++){let d=u*is,m=f*is;h=l(o+m,c-d)||l(o+m,c+d)||l(o-d,c+m)||l(o+d,c+m)}for(let[u,,f]of t){if(h)break;h=l(u,f)}return h}function a(o,c,l,h,u){let f=s.sample(o.x,o.z),d=f.eyeHeight+go-u,m=e.gap(o.x,o.z,f.floor,o.feet+o.height/2,is);i===0&&(n=m.bottom-f.floor),i=h,o.height=Math.min(d,m.top-m.bottom),o.feet=h>0?Math.max(m.bottom,Math.min(f.floor+n+h,m.top-o.height)):m.bottom;let x=f.floor;function g(M,w){let{floor:T,eyeHeight:E}=s.sample(M,w),v=E+go-u,A=e.gap(M,w,T,o.feet+o.height/2,is);if(!A||A.bottom>o.feet+(h>0?0:Em))return!1;let U=h>0?Math.max(A.bottom,o.feet+T-x):A.bottom;return U+Math.min(v,o.height)>A.top?!1:(o.x=M,o.z=w,o.feet=U,o.height=Math.min(v,A.top-U),x=T,!0)}let[p,y]=s.constrain(c,l),b=p-o.x,_=y-o.z,S=Math.ceil(Math.hypot(b,_)/(is/2));for(let M=0;M<S;M++){let w=o.x+b/S,T=o.z+_/S;g(w,T)||(g(w,o.z),g(o.x,T))}return o}return{spawn:r,move:a}}function Tm(s,e,t){let n=s.closest("#about-tour"),i=n.querySelector("#village-look-surface"),r=n.querySelector("#explore-prompt"),a=r?.querySelector(".explore-action"),o=new Set,c=new Cs,l=new pe,h=new pe,u={signal:e,capture:!0},f,d,m,x=!1,g=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,p=()=>document.pointerLockElement===i;function y(v){let A=s.getBoundingClientRect();return h.set(2*(v.clientX-A.left)/A.width-1,1-2*(v.clientY-A.top)/A.height)}function b(v){if(!(e.aborted||document.hidden||n.dataset.walking===void 0))for(let A of o){c.far=1/0;let U=A.hitTest(c,v);if(U)return{source:A,target:U}}}function _(v,A){let U=f?.target!==v?.target;f=v,r&&U&&(r.hidden=!v,v&&(a.textContent=v.target.action)),U&&A&&!e.aborted&&t()}function S(v=!0){e.aborted||((!x||p())&&l.set(0,0),i.toggleAttribute?.("data-centered",!x||p()),r?.toggleAttribute("data-touch",g),_(b(l),v))}function M(v){v&&(v.source.play(v.target),S())}function w(){let v=b(l);v&&v.target===f?.target?M(v):S()}function T(){x=!1,S()}function E(){d=null}return i.addEventListener("pointerdown",v=>{if(!v.isPrimary||v.button!==0)return;g=v.pointerType==="touch";let A=p();x=!g&&!A;let U=b(A?h.set(0,0):y(v));x&&l.copy(h),d=U?{id:v.pointerId,x:v.clientX,y:v.clientY,captured:A,hit:U}:null,d&&!A&&v.pointerType==="mouse"&&v.stopImmediatePropagation(),g&&S()},u),i.addEventListener("pointermove",v=>{d?.id===v.pointerId&&!d.captured&&Math.hypot(v.clientX-d.x,v.clientY-d.y)>8&&E(),!(v.pointerType!=="mouse"||p()||v.buttons)&&(g=!1,x=!0,l.copy(y(v)),m||(m=requestAnimationFrame(()=>{m=null,S()})))},u),i.addEventListener("pointerup",v=>{if(d?.id!==v.pointerId)return;let{captured:A,hit:U}=d;E(),b(A?h.set(0,0):y(v))?.target===U.target&&M(U)},u),i.addEventListener("pointercancel",E,u),i.addEventListener("pointerleave",v=>{!p()&&v.pointerType==="mouse"&&v.relatedTarget!==r&&T()},u),document.addEventListener("pointerlockchange",T,{signal:e}),document.addEventListener("visibilitychange",()=>{E(),T()},{signal:e}),document.addEventListener("keydown",v=>{n.dataset.walking===void 0||v.defaultPrevented||v.isComposing||v.altKey||v.ctrlKey||v.metaKey||v.target?.closest?.('input, textarea, select, [contenteditable], [role="dialog"], nav, noms-tour-soundtrack')||(x&&v.key.startsWith("Arrow")&&T(),!(v.repeat||v.key.toLowerCase()!=="f"||!f)&&(v.preventDefault(),w()))},{signal:e}),r?.addEventListener("click",w,{signal:e}),e.addEventListener("abort",()=>{m&&cancelAnimationFrame(m),E(),_(void 0,!1),o.clear()},{once:!0}),{tour:n,surface:i,refresh:S,cancel:E,get focus(){return f?.target},register(v,A){o.add({hitTest:v,play:A})}}}function Am(s,e,t){let n=new Nn;n.background=new Ae(0);let i=new pe,r=new bn(1,1),a=new pe,o=[],c=[],l=new gt({side:xt,uniforms:{lower:{value:o},upper:{value:c},count:{value:0}},vertexShader:`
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
      }`}),h=new gt({side:xt,vertexShader:l.vertexShader,fragmentShader:"void main() { gl_FragColor = vec4(0., 0., 0., 1.); }"});function u(){for(let x of n.children)x.isInstancedMesh&&x.dispose();n.clear()}let f=new Be(new Ct(2,2),new gt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{mask:{value:r.texture},pixel:{value:a}},vertexShader:`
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
      }`}));f.frustumCulled=!1,t.addEventListener("abort",()=>{u(),h.dispose(),r.dispose(),l.dispose(),f.material.dispose(),f.geometry.dispose()},{once:!0});let d,m;return x=>{if(x!==d){u(),m=x.meshes.concat(x.occluders??[]);for(let[y,b]of m.entries()){let _=b.clone(!1);_.material=y<x.meshes.length?l:h,_.matrixAutoUpdate=!1,n.add(_)}let p=x.regions??[];l.uniforms.count.value=p.length;for(let y=0;y<3;y++)o[y]=p[y]?.min??new C,c[y]=p[y]?.max??new C;d=x}for(let p=0;p<m.length;p++){let y=m[p],b=n.children[p];b.matrix.copy(y.matrixWorld),b.visible=!0;for(let _=y;_;_=_.parent)if(!_.visible){b.visible=!1;break}}s.getSize(i);let g=Math.min(1,1440/Math.max(i.x,i.y));r.setSize(Math.round(i.x*g),Math.round(i.y*g)),a.set(1/i.x,1/i.y),s.setRenderTarget(r),s.render(n,e),s.setRenderTarget(null),s.autoClear=!1,s.render(f,e),s.autoClear=!0}}function Hn(s,e,t,n,i,r){let a=Math.cos(t),o=Math.sin(t);return{gap(c,l,h,u,f){let d=c-e.x,m=l-e.z,x=d*a-m*o,g=d*o+m*a;return Math.abs(x)<n+f&&g>i-f&&g<r+f?null:s.gap(c,l,h,u,f)}}}function xi(s,e=Math.random){let t=Object.keys(s).filter(l=>l!=="wave"),n=[],i,r,a=0,o,c=!1;return{tap(){r!=="wave"&&(c=!0)},sample(l){if(r&&l-a>=s[r]&&(r=void 0,o=void 0),!r){if(c)r="wave",c=!1;else{if(o??=l+3+3*e(),l<o)return{action:void 0,elapsed:0};n.length||(n=[...t]);let h=n.filter(u=>u!==i);r=h[Math.floor(e()*h.length)],n.splice(n.indexOf(r),1),i=r}a=l}return{action:r,elapsed:l-a}},reset(){n=[],i=r=o=void 0,c=!1}}}function Rm(s){let e=new Set,t=null;function n(i){if(t=null,!document.hidden){let r=!1;for(let a of e)a(i)&&(r=!0);r&&s()}e.size&&(t=requestAnimationFrame(n))}return{ambientPaused:!1,start(i){e.add(i),t===null&&(t=requestAnimationFrame(n))},stop(i){e.delete(i),!e.size&&t!==null&&(cancelAnimationFrame(t),t=null)}}}function bi({name:s,group:e,model:t,pose:n,reactions:i,height:r,water:a=-1/0},o,c,l,h,u){let f={action:"wave to "+s,meshes:[],occluders:[]};for(let v of e.children)v.traverse(A=>{A.isMesh&&(v===t?f.meshes.push(A):A.material.transparent||f.occluders.push(A))});let d=new Xt(new C,.69),m=new $i,x=new Xe,g=new Xt(e.position.clone(),3.5),p=new C,y=0,b=0,_=0;e.visible=!1;let S=new C;function M(v,A){let U=v.intersectSphere(A,S).distanceTo(v.origin);for(let O=.1;O<U;O+=.12)if(v.at(O,S),!u.gap(S.x,S.z,-1/0,S.y,.025))return!1;return!0}c.register((v,A)=>!e.visible||(d.center.copy(t.position),d.center.y+=r,e.localToWorld(d.center),d.center.y<e.position.y+a||o.position.distanceTo(d.center)>7)?!1:(v.setFromCamera(A,o),v.ray.intersectsSphere(d)&&M(v.ray,d)&&f),()=>i.tap());function w(v){let A=Math.min(.1,(v-y)/1e3);if(y=v,h.ambientPaused)return;b+=A;let{action:U,elapsed:O}=i.sample(b);U==="wave"&&O===0&&(c.tour.dispatchEvent?.(new CustomEvent("noms:discovery",{bubbles:!0,detail:"village.wave."+s.toLowerCase()})),e.worldToLocal(p.copy(o.position)),_=Math.atan2(p.x,p.z)),n(b,U,O,_)}function T(v){return v-y<30?!1:(w(v),!0)}function E(){h.stop(T),e.visible=!1}return l.addEventListener("abort",E,{once:!0}),{group:e,update(v){let A=v?.[0]>=.999&&o.position.distanceTo(e.position)<26;if(A||i.reset(),!A||!m.setFromProjectionMatrix(x.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)).intersectsSphere(g)){e.visible&&E();return}e.visible=!0,w(performance.now()),h.start(T)}}}function yi(s,e){let t=s.getObjectByName("Station");if(!t)throw new Error("Missing Station root in mascot GLB");return e.add(t),t.traverse(n=>{n.isMesh?n.material.toneMapped=!1:n.userData.name&&(n.name=n.userData.name)}),n=>{let i=t.getObjectByName(n);if(!i)throw new Error("Missing station pivot: "+n);return i}}var Cm=.626,Bv=.369,Ul=new C(-39,.199,8.34),Dm=-.34,zv=Object.freeze({wave:3.55,page:3.65,notes:4.45,tea:4.65,doze:5.2,gust:3.75,idea:3.85,butterfly:5.6,glasses:3.4,flutter:3.65}),{smoothstep:xo,clamp:df}=me,{PI:Pm,sin:zt,cos:uf}=Math,ff=(s,e,t,n,i)=>xo(s,e,t)-xo(s,n,i),zs=s=>4*s*(1-s);function Lm(s){return Hn(s,Ul,Dm,1.03,-.51,1.18)}function Hv(s){let e=new Ne,t=s.getObjectByName("Winking_eye");s.add(e),e.position.copy(s.getObjectByName("Open_eye").position),e.attach(s.getObjectByName("Open_eye")),e.attach(s.getObjectByName("Open_eye_\u2022_glint"));let n=e.clone(),i=t.clone();for(let r of[n,i])r.position.x*=-1,r.scale.x*=-1,s.add(r);return(r,a,o,c,l)=>{e.visible=!a,n.visible=!a&&!o,i.visible=a,t.visible=!n.visible,e.scale.y=n.scale.y=1-.96*r+.23*l,e.position.x=-.389+.143*c,n.position.x=-e.position.x,e.position.y=n.position.y=.182-.085*c,e.position.z=n.position.z=.69+.038*c}}function Im(s,e,t){let n=e.position.clone(),i=new C,r=t.length();return t.normalize(),a=>{s.localToWorld(i.copy(a)),e.parent.worldToLocal(i).sub(n);let o=i.length(),c=df(o/r,.92,1.13);i.normalize(),e.position.copy(n).addScaledVector(i,df(o-r*c,0,.164)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,i)}}function Vv(s){let e=new Ne,t=yi(s,e);e.name="Owlfredo at the village library",e.position.copy(Ul),e.rotation.y=Dm;let n=I=>s.getObjectByName(I),i=n("Owlfredo"),r=n("Head_\u2022_rotate_here"),a=n("Chef_hat_\u2022_tilt"),o=a.rotation.z,c=Hv(r),l=Im(e,n("Wing_\u2022_waving_shoulder"),new C(-.82,.273,.104)),h=Im(e,n("Wing_\u2022_far_shoulder"),new C(.683,-.138,.12)),u=[-1,1].map(I=>n("Soft_forked_talons_"+I));for(let I of u)s.attach(I);let f=u[0].position.clone();n("Whisk_\u2022_held_in_wing").visible=!1,s.traverse(I=>{I.isMesh&&(I.material.toneMapped=!1)}),s.scale.setScalar(.612),e.add(s);let d=t("Turning page"),m=t("Page edge"),x=t("Tea cup"),g=t("Recipe pencil"),p=t("Pencil marks"),y=t("Round spectacles"),b=t("Bright idea"),_=t("Blue butterfly"),S=[t("Wing 0"),t("Wing 1")];r.add(y);let M=new Be(new pn(1,32),new Ze({color:3286301,transparent:!0,opacity:.3,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.scale.set(1.18,.91,1),M.position.set(0,.006,.458),e.add(M);let w=new C,T=new C,E=new C,v=new C,A=new C;function U(I,F,N,L,P){return e.worldToLocal(I.localToWorld(F.set(N,L,P)))}function O(I,F,N=0,L=0){let P=(ve,..._e)=>F===ve?ff(N,..._e):0,z=zt(I*2.78),W=P("wave",.11,.92,2.56,3.48),G=P("wave",.72,1.1,2.35,2.77),H=zs(W),q=P("page",0,.72,2.75,3.57),ne=F==="page"?xo(N,.8,2.21):0,he=P("gust",.12,.94,2.39,3.64),j=F==="gust"?5*xo(N,.41,2.83)%1:0,Y=P("notes",.57,1.38,3.43,4.04),oe=P("notes",1.36,1.52,3.16,3.42),ue=xo(N,1.49,3.22),ce=P("tea",.62,1.63,3.1,4.07),we=P("tea",1.68,2.2,2.73,3.12),De=P("doze",0,2.3,3.26,3.59),Se=De*(.68+.32*zt(5*N)),K=P("doze",3.26,3.57,3.81,4.43),D=P("glasses",.05,.79,1.36,1.98),J=P("glasses",1.12,1.69,1.88,2.57),ie=P("idea",0,.73,1.3,1.78),Z=P("idea",1.34,1.85,2.75,3.78),ee=P("butterfly",.12,.53,4.9,5.46),xe=P("butterfly",1.28,2.34,3.53,4.16),ge=ee*(1-xe),de=P("flutter",.26,.74,2.63,3.42),B=(ve,_e,Oe)=>F===ve?zs(df((N-_e)/Oe,0,1)):0,R=B("flutter",.52,.75)+B("flutter",1.42,1.13)+B("idea",1.53,.56)+B("doze",3.35,.45),X=Math.max(de,Z,P("tea",2.11,2.43,2.95,3.38),P("butterfly",3.62,3.84,4.12,4.42),P("notes",3.76,4.04,4.14,4.45));s.position.set(.06*Y-.069*ce,.003+.203*R+.044*H,-.196*W-.094*H-.077*he),s.rotation.y=.81*L*W,i.position.y=.014*z-.115*Se-.092*ie-.081*P("flutter",0,.38,.4,.63),i.rotation.set(.072*Y-.078*q-.098*he+.105*Se-.091*K,-.075*ce-.131*Y,.061*W+.056*ie+.048*de*zt(8*N),"YXZ");for(let[ve,_e]of u.entries()){let Oe=(2*ve-1)*H*zt(3*Pm*W);_e.position.y=f.y+.123*Math.max(0,Oe),_e.position.z=f.z+.114*Oe+.089*R}let se=F==="wave"?L*ff(N,0,.76,2.45,3.31):0;r.rotation.set(.213+.022*z-.274*W-.16*q+.055*Y-.194*ce-.144*we+.48*Se-.464*K+.201*D-.349*Z-.305*de-.279*he-.3*ee+.219*xe,se-s.rotation.y+.036*(1-W)*zt(I*1.81)+q*(.46*ne-.23)+.236*Y-.089*ce+.54*ge*zt(2*N-2.6)-.32*ie+.12*he*zt(12*N),-.052-.136*W+.035*oe*zt(22*N)+.212*ie-.128*D+.115*ee+.188*Se+.107*he*zt(16*N),"YXZ"),a.rotation.z=o+.132*he*zt(15*N)+.122*R+.078*G*zt(12*N),c(Math.max(ff(I%4.18,3.77,3.88,3.91,4.03),De,.58*D),X>.72||De>.78,G>.63,xe,Math.max(K,he,xe)),y.position.set(0,.179-.139*D-.079*Se,.776+.017*D),y.rotation.z=.056*he*zt(16*N)-.074*D;let le=de*zt(16*N);w.set(-.819-.107*G+.156*G*zt(14*N),.662+.596*G+.135*G*uf(14*N)+.281*he+.353*K+.28*de+.286*le+.394*Z,.128+.036*z),T.set(.788,.674+.256*he+.364*K+.254*de+.262*le+.405*Z,.153-.016*z);for(let ve of[w,T])ve.applyQuaternion(s.quaternion).add(s.position);let te=ne||j;d.rotation.z=te<1?-Pm*te:0,m.rotation.z=.42*zs(te),w.lerp(U(m,E,-Bv/2,0,-.206),P("page",0,.8,1.29,1.79)),he&&(w.lerp(E.set(-.362,.761,.476),he),T.lerp(E.set(.379,.786,.478),he)),g.position.set(.546,Cm+.019,.483),g.position.lerp(U(d.parent,E,.12+.144*ue,.044,-.209+.015*oe*zt(30*N)),Y),g.position.y+=.154*zs(Y),g.position.z+=.071*zs(Y),g.rotation.set(.345*Y,0,-.074-.628*Y+.073*oe*zt(19*N)),T.lerp(U(g,E,0,.232,0),P("notes",0,.57,4.04,4.45)),p.visible=F==="notes"&&N>=1.49&&N<4.23;for(let[ve,_e]of p.children.entries())_e.visible=ve<=3*ue;U(r,v,0,-.226,.774),x.rotation.x=-.55*we,x.position.set(-.64,Cm+.132,.587),v.sub(E.set(0,.109,-.123).applyQuaternion(x.quaternion)),x.position.lerp(v,ce),x.position.y+=.076*zs(ce),w.lerp(U(x,E,-.166,0,0),P("tea",0,.62,4.07,4.65)),T.lerp(U(y,E,.669,0,0),J),_.visible=ee>0,_.scale.setScalar(ee),U(r,A,0,-.065,.814),_.position.set(1.07*zt(2*N-2.6),1.77+.276*uf(4*N),.908+.242*zt(3*N)).lerp(A,xe),_.rotation.y=.52*uf(2*N-2.6)*ge;for(let[ve,_e]of S.entries())_e.rotation.z=(2*ve-1)*(.5+.57*zt(26*N)*(1-xe)+.27*xe*zt(6*N));b.visible=Z>0,b.scale.setScalar(Z+.219*zs(Z)),b.position.set(.826,1.782+.335*Z+.049*zt(6*N),.125),b.rotation.z=-.2+.081*zt(8*N),l(w),h(T)}return O(0),{group:e,pose:O}}function Fm(s,e,t,n,i,r,a){return bi({name:"Owlfredo",...Vv(s),model:s,height:1.21,reactions:xi(zv,a)},e,t,n,i,r)}var Um=.75,Ol=new C(-13.8,1.513,-82.65),km=.32,Gv=Object.freeze({wave:3.45,flip:3.4,toss:4.5,skewer:3.95,season:4.1,sniff:3.55,smoke:4.45,snack:4.85,sauce:4.9,dance:3.8}),{smoothstep:bo,lerp:_S,clamp:Nl}=me,{sin:en,cos:Nm,PI:Hr}=Math,Vr=s=>4*s*(1-s),ti=(s,e,t,n,i)=>bo(s,e,t)-bo(s,n,i);function Bm(s){return Hn(s,Ol,km,1.03,-.46,1.61)}function Wv(s){let e=c=>s.getObjectByName(c),t=new Ne,n=e("Eye_\u2022_smiling_wink");s.add(t),t.position.set(.305,.815,.59),t.attach(e("Eye_\u2022_dark_amber")),t.attach(e("Eye_\u2022_catchlight"));let i=t.clone();i.position.x*=-1,i.scale.x=-1;let r=n.clone();r.position.x*=-1,r.scale.x*=-1,s.add(i,r);let a=["Left","Right"].map((c,l)=>{let h=new Ne;return h.position.set(l?.795:-.795,1.187,.08),s.add(h),h.attach(e(c+"_ear_\u2022_drooping_flap")),h}),o=new Ne;return o.position.set(0,.267,.78),s.add(o),o.attach(e("Smile_\u2022_tongue")),o.attach(e("Tongue_\u2022_center_crease")),(c,l,h,u,f,d)=>{t.visible=!l,i.visible=!l&&!d,n.visible=!i.visible,r.visible=!t.visible,t.scale.y=i.scale.y=1-.95*c+.19*h,o.scale.y=1+.45*f,a[0].rotation.z=-u,a[1].rotation.z=u}}function Om(s,e,t){let n=e.position.clone(),i=t.length();t.normalize();let r=new C;return a=>{s.localToWorld(r.copy(a)),e.parent.worldToLocal(r).sub(n);let o=r.length(),c=Nl(o/i,.88,1.13);r.normalize(),e.position.copy(n).addScaledVector(r,Nl(o-i*c,0,.225)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,r)}}function qv(s){let e=new Ne,t=yi(s,e);e.name="Terrimisu at the garden cookout",e.position.copy(Ol),e.rotation.y=km;let n=I=>s.getObjectByName(I),i=n("Terrimisu"),r=n("Head_\u2022_rotate_here"),a=n("Tail_\u2022_wag_pivot"),o=n("Chef_hat_\u2022_tilt"),c=o.rotation.z,l=Wv(r),h=Om(e,n("Shoulder_\u2022_apron_paw"),new C(-.127,-.274,.501)),u=Om(e,n("Shoulder_\u2022_crumb_shake"),new C(.54,.128,.32)),f=["L","R"].map(I=>n("Standing_paw_"+I));for(let I of f)s.attach(I);for(let I=1;I<=3;I++)n("Breadcrumb_"+I).visible=!1;s.traverse(I=>{I.isMesh&&(I.material.toneMapped=!1)}),s.scale.setScalar(.55),e.add(s);let d=new Be(new pn(1,28),new Ze({color:3680532,transparent:!0,opacity:.31,depthWrite:!1}));d.rotation.x=-Hr/2,d.scale.set(.944,.865,1),d.position.set(0,.006,.75),e.add(d);let m=t("Slotted turner"),x=t("Grilled patty"),g=t("Vegetable skewer"),p=t("Sausage"),y=t("Seasoning shaker"),b=t("Barbecue sauce"),{stream:_,glaze:S,particles:M}=Xv(e),w=new C,T=new C,E=new C,v=new C,A=f[0].position.y;function U(I,F,N=0,L=0){let P=(fe,Ie,Ve,ft,ut)=>F===fe?ti(N,Ie,Ve,ft,ut):0,z=en(2.83*I),W=P("wave",.095,.88,2.44,3.33),G=P("wave",.71,1.09,2.29,2.65),H=F==="flip"||F==="toss",q=F==="toss",ne=1.03,he=q?2.4:1.84,j=H?Nl((N-ne)/(he-ne),0,1):0,Y=Vr(j),oe=H?ti(N,.09,.71,.74,1.01):0,ue=H?ti(N,.72,ne,he,he+.53):0,ce=H?ti(N,he-.05,he+.18,he+.23,he+.63):0,we=P("toss",1.48,2.34,2.55,3.26),De=q?Vr(Nl((N-1.92)/.71,0,1)):0,Se=P("skewer",.61,1.24,2.64,3.37),K=F==="skewer"?bo(N,1.12,2.81):0,D=P("season",.58,1.44,2.69,3.51),J=P("season",1.35,1.55,2.53,2.76),ie=P("sauce",.64,1.46,3.46,4.27),Z=P("sauce",1.42,1.64,3.22,3.48),ee=P("sniff",0,.82,2.14,3.05),xe=ee*(.5+.5*en(13*N)),ge=P("sniff",1.94,2.45,2.84,3.54),de=P("smoke",.12,1.37,2.04,3.5),B=P("smoke",1.09,1.35,2.07,2.54),R=P("smoke",1.84,2.27,3.51,4.36),X=P("snack",0,.3,.88,1.39),se=P("snack",1.39,2.11,3.55,4.24),le=P("snack",2.02,2.22,2.38,2.63),te=P("snack",2.42,2.67,3.25,3.73),ve=P("dance",0,.55,3.13,3.8),_e=ve*en(8*N),Oe=ve*_e*_e,Fe=Math.max(ge,ve,te,P("flip",2.33,2.66,2.97,3.36),P("toss",3.1,3.47,4,4.48)),ye=P("toss",2.86,3.21,3.59,4.33),Te=Vr(W),Ge=L*W,ke=.075*B*en(15*N),Pe=P("season",0,.58,3.51,4.1)*(1-D)+P("sauce",0,.64,4.27,4.9)*(1-ie),We=P("snack",.83,1.39,4.24,4.85)*(1-se),V=.144*D+.109*Pe+.121*We+.173*ee+.055*xe+.088*oe+.111*ce+.068*Se+.171*ie,Re=en(I*5.4)*.14+.41*(G+Fe)*en(N*16);s.rotation.y=.84*Ge,s.position.set(-.186*we+.11*_e,.003+.145*De+.076*Oe+.038*Te,-.245*W-.104*Te-.104*de),i.rotation.set(V-.126*de-.069*ge+ke,-.115*D-.106*ie-.105*ee,.105*we+.12*_e-.074*G-.149*Pe,"YXZ"),i.position.y=.013*z-.088*oe-.091*ce-.082*ee-.045*ye;for(let fe=0;fe<2;fe++){let Ie=(fe?1:-1)*(Te*en(3*Hr*W)+_e);f[fe].position.y=A+.132*Math.max(0,Ie),f[fe].position.z=-.041+.119*Ie}a.rotation.set(.22*Re,.11+Re,.13*en(I*3.7)+.24*G+.165*Fe);let Me=F==="wave"?L*ti(N,0,.74,2.36,3.18):0;r.rotation.set(.157+.015*z-.232*W-(q?1.06:.663)*Y+.14*xe-.343*ge-.217*de+ke+.12*ce-.185*se+.073*te*en(18*N)-.135*ve,Me-s.rotation.y-.205*ue+.175*Se+.168*ie+.46*X*en(5*N)-.19*de,.056-.151*G-.127*ge+.127*_e+.12*we+.076*se,"YXZ"),o.rotation.z=c+.079*ce+.064*De+.043*_e+ke,l(Math.max(ti(I%3.83,3.43,3.52,3.56,3.68),B,ee*.91),Fe>.7,q?Y:0,.045*z+.29*De-.19*ce+.093*G*en(14*N)+ke,.42*z+.37*ve,G>.6);let Ee=Um+.023+.241*ue-.15*Y+.066*De+.063*Oe;m.position.set(-.188-.238*we,Ee,1.043-.106*ue-.058*we),m.rotation.set(.096+.11*oe+.153*Y,.453-.291*we,0,"YXZ"),x.position.copy(m.position),x.position.y+=.059+(q?1.784:.907)*Y,x.position.z+=.079*Y,x.rotation.set(Hr*(q?4:2)*j,.453-.291*we,.255*Y),w.set(0,0,-.634).applyQuaternion(m.quaternion).add(m.position),w.lerp(E.set(-.464,.727,.191),Math.max(de,ge)),T.set(.492,.647+.017*z,.207),q&&T.lerp(E.set(.618,1.108,.232),Y),g.position.set(.202,Um+.097+.156*Se,1.036-.057*Se),g.rotation.z=K<1?2*Hr*K:0,F==="skewer"&&T.lerp(E.copy(g.position).setZ(g.position.z-.439),ti(N,0,.61,3.37,3.95)),y.position.set(.84-.656*D,.803+.308*D+.046*J*en(N*23)+.185*Vr(D),.561+.032*D+.09*Vr(D)),y.rotation.set(2.32*D+.17*J*en(N*23),-.34*D,.156*D),F==="season"&&T.lerp(E.copy(y.position).setZ(y.position.z-.074),ti(N,0,.61,3.51,4.1)),v.set(0,.113,0).applyQuaternion(y.quaternion).add(y.position),M(I,de,J,v);let be=bo(N,1.59,3.27);b.position.set(.643-.389*ie+.063*Z*en(6*Hr*be),.845+.314*ie+.147*Vr(ie),.567+ie*(.015+.153*be)),b.rotation.set(2.184*ie,0,.185*ie),b.scale.x=1-.128*Z*(.58+.42*en(N*12)),F==="sauce"&&T.lerp(E.copy(b.position).setZ(b.position.z-.083),ti(N,0,.62,4.27,4.9)),v.set(0,.282,0).applyQuaternion(b.quaternion).add(b.position),_.visible=Z>.28,_.scale.y=Math.max(.001,v.y-.929),_.position.copy(v).y-=_.scale.y*.5;for(let[fe,Ie]of S.entries()){let Ve=fe/(S.length-1);Ie.visible=F==="sauce"&&N>=1.59&&Ve<=be&&N<4.49,Ie.position.set(.203+.063*en(6*Hr*Ve),.936,.81+.153*Ve),Ie.scale.y=.012*(1-bo(N,3.55,4.49))}if(p.position.set(-.01+.153*se,.807+.275*se+.063*le,.65-.125*se),p.rotation.set(0,-.21+.303*se,-.23*se),p.scale.x=1-.399*P("snack",2.28,2.5,4.38,4.85),F==="snack"&&T.lerp(E.copy(p.position).add(O),ti(N,.83,1.39,4.24,4.85)),(R||B)&&T.lerp(E.set(.326+.203*R*en(N*14),1.015+.12*Nm(N*14),.474),Math.max(R,B)),ve&&T.lerp(E.set(.579,.982+.18*_e,.221),ve),F==="wave"){let fe=ti(N,0,.33,3.05,3.45);w.lerp(E.set(-.468,.648,.193).applyQuaternion(s.quaternion).add(s.position),fe),T.lerp(E.set(.483+.215*G+.109*G*Nm(N*14),.633+G*(.545+.128*en(N*14)),.196).applyQuaternion(s.quaternion).add(s.position),fe)}h(w),u(T)}let O=new C(.105,.009,-.055);return U(0),{group:e,pose:U}}function zm(s,e,t,n,i,r,a){return bi({name:"Terrimisu",...qv(s),model:s,height:1.1,reactions:xi(Gv,a)},e,t,n,i,r)}function Xv(s){let e=new bt(1,10,6),t=new Ii,n=new At({color:11215889,roughness:.68,toneMapped:!1}),i=new Be(new An(.012,.012,1,12),n),r=Array.from({length:20},()=>{let h=new Be(e,n);return h.scale.set(.022,.012,.024),h});s.add(i,...r);let a=new rt(e,new Ze({color:16775142,transparent:!0,depthWrite:!1}),12);a.name="Grill smoke";let o=new rt(t,new Ze({color:16773050}),24);o.name="Seasoning",s.add(a,o);let c=new $e;function l(h,u,f,d){a.material.opacity=.095+.31*u;for(let m=0;m<a.count;m++){let x=(h*.67+m/12)%1;c.position.set(.359*Math.sin(m*7)+.094*Math.sin(x*5+m),.82+x*(.67+.58*u),1.12-.48*x*u),c.scale.setScalar((.061+.139*u)*Math.sin(Math.PI*x)),c.updateMatrix(),a.setMatrixAt(m,c.matrix)}if(a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),o.visible=f>.05,!!o.visible){for(let m=0;m<o.count;m++){let x=(h*2.8+.37*m)%1;c.position.copy(d),c.position.x+=.12*x*Math.sin(m*7),c.position.y=me.lerp(d.y,.849,x*x),c.position.z+=x*(.132+.082*Math.cos(m)),c.scale.setScalar(.019*f),c.updateMatrix(),o.setMatrixAt(m,c.matrix)}o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere()}}return{stream:i,glaze:r,particles:l}}var Hm=.65,Bl=new C(-14.45,.112,16.47),Gm=.51,jv=Object.freeze({wave:3.45,knead:4.35,roll:4.9,toss:3.55,hat:5.55,sneeze:3.6,decorate:5.4,snack:4.4,rise:4.6,nap:6.1}),{smoothstep:yo,lerp:SS,clamp:kl}=me,{sin:Pn,cos:Vm,PI:pf}=Math,ni=s=>4*s*(1-s),Vn=(s,e,t,n,i)=>yo(s,e,t)-yo(s,n,i);function Wm(s){return Hn(s,Bl,Gm,1.52,-.4,1.23)}function Kv(s,e){let t=s.getObjectByName("Paw_\u2022_waving_shoulder");s.getObjectByName("Paw_\u2022_far_shoulder").visible=!1;let n=[t,t.clone()];return n[1].name="Baking shoulder",e.add(n[1]),n.map((i,r)=>{let a=r===0?-1:1,o=new C(a*.66,1.41,.04),c=new C(a*.744,.24,0),l=c.length();c.normalize();let h=new C,u=new Be(new bt(1,12,8),new At({color:16773074,toneMapped:!1}));return u.position.set(-.814,.327,.108),i.add(u),(f,d=0)=>{h.copy(f).applyMatrix4(s.parent.matrixWorld),e.worldToLocal(h).sub(o);let m=h.length(),x=kl(m/l,.78,1.12);h.normalize(),i.position.copy(o).addScaledVector(h,kl(m-l*x,0,.22)),i.quaternion.setFromUnitVectors(c,h),i.scale.set(-a*x,x,x),u.visible=d>0,u.scale.set(.153*d,.114*d,.097*d)}})}function Yv(s,e){let t=[-1,1].map(i=>{let r=["warm_sclera","espresso","glint"].map(l=>s.getObjectByName("Eye_\u2022_"+l+"_"+i)),a=new Ne;e.add(a),a.position.set(.38*i,.154,.697);for(let l of r)a.attach(l);let o=new ci(new C(-.1,0,.031*i),new C(0,.126,.022),new C(.1,0,-.031*i)),c=new Be(new Ss(o,12,.024,6),new Ze({color:16772820}));return c.position.copy(a.position),c.position.z+=.034,e.add(c),{lid:a,happy:c}}),n=new Be(new bt(1,14,10),new Ze({color:5709861}));return n.position.set(0,-.304,.733),e.add(n),(i,r,a,o)=>{for(let{lid:c,happy:l}of t)c.visible=r<.72,c.scale.y=1-.96*i+.15*a,l.visible=!c.visible;n.visible=o>.015,n.scale.set(.076*o,.097*o,.037*o)}}function Jv(s){let e=new Ne,t=yi(s,e);e.name="Pandacotta at the bakery",e.position.copy(Bl),e.rotation.y=Gm;let n=s.getObjectByName("Pandacotta"),i=s.getObjectByName("Head_\u2022_rotate_here"),r=s.getObjectByName("Chef_hat_\u2022_tilt"),a=r.rotation.z,o=[-1,1].map(O=>s.getObjectByName("Slipper_paw_"+O));for(let O of o)s.attach(O);let[c,l]=Kv(s,n),h=Yv(s,i);s.traverse(O=>{O.isMesh&&(O.material.toneMapped=!1)}),s.scale.setScalar(.57),e.add(s);let u=t("Brioche dough"),f=t("Rolling pin"),d=t("Cupcake"),m=t("Piping bag"),x=t("Chocolate chip cookie"),g=t("Cookie bite"),p=t("Pink icing"),y=p.children[0].geometry,b=p.userData.path.map(O=>new C(...O)),_=Zv(e),S=new C,M=new C,w=new C,T=new C,E=new C,v=new Be(new pn(1,28),new Ze({color:3744277,transparent:!0,opacity:.31,depthWrite:!1}));v.rotation.x=-pf/2,v.scale.set(1.34,.57,1),v.position.set(0,.009,.66),e.add(v);function A(O,I,F=0,N=0){let L=(Me,Ee,be,fe,Ie)=>I===Me?Vn(F,Ee,be,fe,Ie):0,P=Pn(2.9*O),z=L("wave",.16,.91,2.45,3.32),W=L("wave",.64,1.1,2.23,2.72),G=ni(z),H=L("knead",0,.55,3.74,4.35),q=H*(.5-.5*Vm(8*F)),ne=L("roll",.56,1.28,3.61,4.38),he=ne*Pn((F-1.28)*5.4),j=I==="toss"||I==="hat",Y=I==="hat",oe=1.14,ue=Y?4.35:2.28,ce=j?Vn(F,0,.62,ue+.54,ue+1.16):0,we=j?Vn(F,.25,.77,.79,1.12):0,De=j?Vn(F,.79,oe,ue,ue+.34):0,Se=j?Vn(F,1.11,1.42,Y?1.49:1.84,Y?2.04:2.28):0,K=j?Vn(F,ue-.06,ue+.2,ue+.22,ue+.67):0,D=L("hat",2.05,2.22,2.25,2.61),J=L("hat",2.06,2.27,3.52,3.86),ie=L("hat",3.1,3.6,3.65,4.2),Z=L("sneeze",.04,1.19,1.34,1.64),ee=L("sneeze",1.36,1.61,1.66,2.21),xe=L("decorate",.56,1.37,3.98,4.92),ge=L("decorate",1.37,1.67,3.69,4.03),de=L("snack",.54,1.32,3.12,3.85),B=L("snack",1.21,1.52,1.61,1.94),R=L("snack",1.61,1.88,2.92,3.26),X=L("rise",.36,2.57,3.12,3.81),se=L("rise",3.16,3.54,3.57,4.24),le=L("nap",.23,1.55,4.67,5.55),te=L("nap",4.87,5.4,5.59,6.1),ve=Math.max(J,se,X*.93,te,D),_e=Math.max(W,R,L("toss",2.59,2.87,3.05,3.51),L("decorate",3.8,4.12,4.5,4.95)),Oe=L("nap",.04,.42,.68,1.19),Fe=z*N,ye=.006*P-.036*q-.038*we-.061*K-.055*D-.043*ee-.093*le;s.position.set(0,.01+.045*G+.04*Se+.087*ni(se),-.205*z-.099*G-.091*X),s.rotation.y=.83*Fe;for(let Me=0;Me<2;Me++){let Ee=G*Pn(3*pf*z)*(Me?1:-1);o[Me].position.y=.16+.14*Math.max(0,Ee),o[Me].position.z=.17+.095*Ee}n.position.set(.058*xe-.053*H*Pn(4*F),ye,.036*q+.063*le+.047*he);let Te=.055*H+.05*ne+.08*we+.087*ee+.127*le-.081*Z-.075*X;n.rotation.set(Te,.1*xe-.08*de,.044*H*Pn(4*F)-.047*W,"YXZ");let Ge=I==="wave"?N*Vn(F,0,.74,2.36,3.2):0;i.rotation.set(.105+.018*P+.058*q+.046*he-.79*Se+.39*ie-.21*z-.35*Z+.46*ee+.135*le-.27*te-.23*de+.04*R*Pn(17*F)-.14*X,Ge-s.rotation.y+.21*xe-.22*de+.15*J*Pn(7*F),.047-.166*W+.216*le+.09*R-.083*J+.038*Z*Pn(18*F),"YXZ"),r.rotation.z=a+.076*D+.08*ee+.034*q+.045*G,h(Math.max(Vn(O%3.86,3.5,3.58,3.62,3.73),le,ee,D),_e,ve,Math.max(ve,ee,Oe,B,.5*R*(.5+.5*Pn(17*F))));let ke=.29*q+.56*ne+.19*we+.23*K,Pe=.199*(1+.52*ke)+.212*X,We=.119*(1-ke)+.246*X;if(u.scale.set(Pe,We,Pe*.88),u.position.set(.028*H*Pn(4*F),Hm+We,.755-.085*H-.123*ce+.111*le),u.rotation.set(0,0,0),S.set(-.326,.817+.012*P,.433),M.set(.326,.817-.012*P,.433),H)for(let[Me,Ee]of[[S,-1],[M,1]]){let be=.5+.5*Pn(4*F)*Ee;Me.lerp(w.set(.149*Ee,.947-.095*be,.543+.088*be),H)}if(f.position.set(-.706*(1-ne),.707+.085*ne+.151*ni(ne),.815-.12*ne+.086*he),f.rotation.set(0,-1.57*(1-ne),0),f.rotateX(-1.81*he),I==="roll"&&(S.lerp(w.set(-.299,0,0).applyQuaternion(f.quaternion).add(f.position).setY(f.position.y+.054),Vn(F,0,.57,4.38,4.9)),M.lerp(w.set(.299,0,0).applyQuaternion(f.quaternion).add(f.position).setY(f.position.y+.054),Vn(F,.77,1.3,3.6,4.1))),j){let Me=kl((F-oe)/((Y?2.08:ue)-oe),0,1),Ee=Y?kl((F-3.61)/(ue-3.61),0,1):0,be=De*(1-J),fe=.548+.044*be-.024*we;for(let[Ie,Ve]of[[S,-1],[M,1]])Ie.lerp(w.set(Ve*(.178+.16*Se+.24*J),.822+.204*be+.054*Se-.038*K,fe),ce);if(u.position.y+=.268*De,u.position.z+=.029*De,Y&&F>=oe&&F<ue){E.set(-.047,1.051,.018),r.localToWorld(E),e.worldToLocal(E),F<2.04&&E.lerp(w.set(-.128,2.25,.128),1-yo(F,1.92,2.04));let Ie=Me*(1-Ee);u.position.lerp(E,Ie),u.position.y+=1.025*ni(Me)+.224*ni(Ee),u.position.z+=.255*ni(Me)+.245*ni(Ee),u.scale.set(.199+.236*J,.119-.029*J,.18+.193*J),u.rotation.x=.34*ie}else u.position.y+=1.006*ni(Me),u.position.z+=.096*ni(Me);u.rotation.z=.37*Pn(2*pf*Me)*ni(Me)}if(X||se||ee)for(let[Me,Ee]of[[S,-1],[M,1]])Me.lerp(w.set(Ee*.681,1.013,.19),Math.max(X,se,ee));let V=I==="decorate"?yo(F,1.64,3.73):0;d.position.set(.567,Hm,.625);let Re=V*(b.length-1);m.position.copy(b[Math.floor(Re)]).lerp(b[Math.ceil(Re)],Re%1).add(d.position),m.position.y+=.08*(1-ge),m.position.lerp(w.set(.855,.722,.596),1-xe),m.position.y+=.148*ni(xe),m.rotation.z=.52-.42*xe,p.visible=V>0&&F<5.33,p.scale.setScalar(1-yo(F,4.89,5.33)),y.setDrawRange(0,Math.round(Re)*y.index.count/(b.length-1)),I==="decorate"&&(M.lerp(w.set(0,.18,0).applyQuaternion(m.quaternion).add(m.position),Vn(F,0,.64,4.83,5.4)),S.lerp(w.set(.157,.814,.489),xe)),x.position.set(-.514+.424*de,.676+.258*de+.052*B,.614-.128*de),x.rotation.x=1.07*de,g.visible=I!=="snack"||F<1.55||F>3.79,I==="snack"&&S.lerp(w.copy(x.position).add(U),Vn(F,0,.53,3.84,4.4)),I==="nap"&&(S.lerp(w.set(-.254,.793,.54),le),M.lerp(w.set(.254,.793,.54),le)),I==="wave"&&(S.lerp(w.set(-.785+.087*Vm(14*F),1.144+.124*Pn(14*F),.17),W),M.lerp(w.set(.507,.63,.127),z)),e.updateWorldMatrix(!0,!1),z&&(S.applyQuaternion(s.quaternion).add(s.position),M.applyQuaternion(s.quaternion).add(s.position)),c(S,L("wave",.1,.48,1.24,1.51)),l(M),W?(T.set(-.79,1.026,.17).applyQuaternion(s.quaternion).add(s.position),_(T,(F-1.23)/1.04,.48)):(T.set(0,.849,.692),_(T,I==="sneeze"?(F-1.52)/1.36:I==="rise"?(F-3.4)/.91:0,.753))}let U=new C(-.06,.085,-.049);return A(0),{group:e,pose:A}}function qm(s,e,t,n,i,r,a){return bi({name:"Pandacotta",...Jv(s),model:s,height:1.12,reactions:xi(jv,a)},e,t,n,i,r)}function Zv(s){let e=new bt(1,10,6),t=new rt(e,new Ze({color:16774874,transparent:!0,opacity:.7,depthWrite:!1}),36);t.name="Flour puff",s.add(t);let n=new $e;function i(r,a,o){if(t.visible=a>0&&a<1,!t.visible)return;t.material.opacity=.8*(1-a*a);let c=o*a*(2-a);for(let l=0;l<t.count;l++){let h=2.4*l,u=(l%9+1)/9;n.position.copy(r),n.position.x+=c*u*Math.sin(h),n.position.y+=c*(.48+u*Math.cos(h))-.23*a*a,n.position.z+=c*(.42+.37*Math.sin(l*7)),n.scale.setScalar(o*(.018+.024*(l%4))*(1+.6*a)),n.updateMatrix(),t.setMatrixAt(l,n.matrix)}t.instanceMatrix.needsUpdate=!0,t.computeBoundingSphere()}return i}var Gl=new C(7,.164,11.8),$v=Object.freeze({wave:3.3,water:4.7,carrot:4.8,butterfly:4.9,tomato:4.4,turnip:5.2,shake:2.9,stretch:3.8,worm:3.7,nap:6.6}),{smoothstep:gf,lerp:Ym,clamp:Vl}=me,{sin:Pt,cos:zl,PI:mf}=Math,Jm=.27;function Zm(s){return Hn(s,Gl,Jm,1.29,-.43,1.2)}var Xm=(s,e,t,n,i)=>gf(s,e,t)-gf(s,n,i),Hl=s=>4*s*(1-s);function Gr(s,e,t,n,...i){let r=new Ne;s.add(r),r.position.set(e,t,n);for(let a of i)r.attach(a);return r}function jm(s,e,t){let n=new C(.34*e,-.52,.25),i=n.length();n.normalize();let r=new C,a=new Rt,o=s.position.clone();return(c,l,h,u)=>{if(s.rotation.set(-l,0,e*c,"ZXY"),s.position.copy(o),s.scale.setScalar(1),!u)return;r.copy(h),t.localToWorld(r),s.parent.worldToLocal(r).sub(s.position),s.scale.setScalar(Ym(1,Vl(r.length()/i,.92,1.12),u));let f=Vl(r.length()-i*s.scale.x,0,.18);s.position.addScaledVector(r.normalize(),f*u),a.setFromUnitVectors(n,r),s.quaternion.slerp(a,u)}}function Qv(s){let e=new Ne,t=yi(s,e);e.name="Cattatouille at the farmers\u2019 market",e.position.copy(Gl),e.rotation.y=Jm;let n=I=>s.getObjectByName(I),i=n("Head_\u2022_rotate_here"),r=n("Chef_hat_\u2022_tilt"),a=r.rotation.z,o=Gr(n("Body_and_clothing"),.32,.56,-.36,n("Tail_\u2022_curled_and_ringed")),c=[Gr(s,-.41,.22,.15,n("Hind_paw_-1"),n("Toe_seam"),n("Toe_seam001")),Gr(s,.41,.22,.15,n("Hind_paw_1"),n("Toe_seam002"),n("Toe_seam003"))],l=Gr(s,0,.64,0,n("Cattatouille")),h=[Gr(i,-.66,.48,0,n("Ear_\u2022_left")),Gr(i,.66,.48,0,n("Ear_\u2022_right"))],u=[-1,1].map(I=>{let F=n("Eye_"+I),N=n("Eye_\u2022_catchlight"+(I===1?"001":"")),L=new ci(new C(-.088,0,I*.027),new C(0,.118,.018),new C(.088,0,-I*.027)),P=new Be(new Ss(L,10,.018,6),new Ze({color:3548451}));return P.position.copy(F.position),P.position.z+=.025,i.add(P),{eye:F,light:N,happy:P,scale:F.scale.clone()}}),f=new Be(new bt(1,14,10),new Ze({color:7023656}));f.position.set(0,-.224,.754),i.add(f);let d=jm(n("Foreleg_pivot_L"),-1,e),m=jm(n("Foreleg_pivot_R"),1,e);s.traverse(I=>{I.isMesh&&(I.material.toneMapped=!1)}),s.scale.setScalar(.5),e.add(s);let x=new Be(new pn(1,32),new Ze({color:3481868,transparent:!0,opacity:.4,depthWrite:!1}));x.rotation.x=-mf/2,x.position.y=.006,e.add(x);let g=t("Watering can"),p=t("Giant carrot"),y=t("Stubborn turnip"),b=t("Ripe tomato"),_=t("Garden butterfly"),S=[t("Wing 0"),t("Wing 1")],M=t("Worm"),w=Array.from({length:9},(I,F)=>t("Segment "+F)),T=Km(e,18,4706047,.014,.032,.014),E=Km(e,10,7619112,.027,.022,.018),v=new C,A=new C,U=new C;function O(I,F,N=0,L=0){let P=N,z=(dt,It,Dt,Xn,ea)=>F===dt?Xm(P,It,Dt,Xn,ea):0,W=Pt(I*2.7),G=z("wave",.12,.91,2.34,3.19),H=z("wave",.69,1.12,2.15,2.57),q=G*L,ne=Hl(G),he=z("water",.55,1.38,3.42,4.2),j=z("water",1.36,1.94,2.91,3.44),Y=z("water",0,.54,4.21,4.7),oe=z("carrot",1,1.58,3.12,4.17),ue=z("turnip",.7,1.1,1.94,2.23),ce=z("turnip",1.98,2.54,3.45,4.74),we=z("carrot",0,.67,4.17,4.8)+z("turnip",0,.64,2.11,2.38),De=z("tomato",.54,1.4,2.98,3.84),Se=z("tomato",1.35,1.7,2.28,2.54),K=Se*(.5+.5*Pt(17*P)),D=z("tomato",2.37,2.61,2.83,3.23)*Pt((P-2.45)*12),J=z("butterfly",0,.63,3.79,4.9),ie=z("butterfly",.73,1.21,2.83,3.72),Z=z("butterfly",1,1.38,1.63,2.1)+z("butterfly",2.15,2.54,2.72,3.11),ee=z("shake",.2,.65,2.14,2.81),xe=z("stretch",.45,1.39,2.33,3.49),ge=z("stretch",1.12,1.71,2.08,2.86),de=z("worm",.27,.94,1.27,1.68)+z("worm",2.45,2.93,3.21,3.68)*.51,B=z("worm",1.28,1.56,1.95,2.64),R=z("nap",.25,1.46,5.24,6.31),X=z("nap",.71,1.21,5.19,5.64),se=z("nap",5.32,5.76,5.84,6.6),le=F==="worm"?Hl(Vl((P-1.43)/.71,0,1)):0,te=F==="butterfly"?Hl(Vl((P-2.23)/.63,0,1)):0,ve=.35*le+.18*te,_e=z("worm",1.22,1.42,1.43,1.55)+z("worm",2.05,2.19,2.23,2.48)+z("stretch",0,.34,.45,.97)+z("butterfly",1.86,2.17,2.22,2.41),Oe=ue*Pt(P*19),Fe=we*(1-oe)+.74*de,ye=ie*Pt(3*P-2.25),Te=z("carrot",1.65,2,2.81,3.18),Ge=.56*Fe+.24*Y*(1-he)-.18*xe-.05*oe-.15*B-.99*ce+.18*R+.15*_e-.15*ue+.038*Oe;s.position.set(.29*ye,ve+.042*ne,-.17*B-.18*ce),s.rotation.y=.84*q;let ke=R+ce;l.position.y=.64-Math.min(.18,.17*Fe+.17*_e)-.155*ke+.07*xe+.018*W,l.position.z=.34*Fe+.1*De+.16*he+.13*oe,l.rotation.set(Ge,.14*De-.13*Y,.066*H-.1*ye+.05*ee*Pt(13*P)+.14*R,"YXZ");for(let dt=0;dt<2;dt++){let It=2*dt-1,Dt=ne*Pt(G*mf*3)*It;c[dt].position.set(It*.41,.22+.14*Math.max(0,Dt)+.086*ke,.15+.45*ke+.08*Dt),c[dt].rotation.x=-.85*ke-.26*le,h[dt].rotation.z=It*(.085+.06*Pt(I*2.2+dt)-.29*G+.27*R+.19*ue-.2*B)}o.position.y=.56+.18*ce,o.rotation.set(.16*Pt(3*I),.29*Pt(I*2.4)*(1-ce)+.28*H*Pt(13*P),.09*Pt(I*2.7)+.18*ce+.25*H*Pt(11*P)-.14*R+.18*B),x.position.x=s.position.x,x.position.z=s.position.z-.2*ke,x.scale.set(.48-ve*.28,.31+.22*ke,1),x.material.opacity=.43-ve*.66;let Pe=F==="wave"?L*z("wave",0,.74,2.3,3.05):0,We=J*Pt(3*P-2.25),V=.13+.025*W+.16*de-.29*G-.31*xe-.17*B+.37*ce+.22*R-.28*se-.31*J-.18*De+.088*K+.14*D+.22*oe;i.rotation.set(V,Pe-s.rotation.y+.42*We-.17*oe+.12*De,-.15*H+.17*Te+.13*de+.21*R+.078*ee*Pt(13*P),"YXZ"),r.rotation.z=a+.055*Pt(I*3)*(.3+ee)+.13*ce-.12*le;let Re=Math.max(H,Te,xe,Se),Me=Math.max(Xm(I%3.54,3.21,3.3,3.34,3.45),X,.86*ue);for(let{eye:dt,light:It,happy:Dt,scale:Xn}of u)Dt.visible=Re>.74,dt.visible=!Dt.visible,It.visible=dt.visible&&Me<.35,dt.scale.copy(Xn),dt.scale.y*=1-.92*Me+.22*(B+se);let Ee=Math.max(ge,B,z("carrot",1.32,1.52,1.74,2.03),ce*.69);f.visible=Ee>.03,f.scale.set(.083*Ee,.113*Ee,.044*Ee),g.position.set(-.59+.027*he,.46+.47*he,.25+.15*he),g.rotation.set(.67*j,.22*j*Pt(4*P),-.09*he),A.set(0,-.065,.51).applyQuaternion(g.quaternion).add(g.position),T.forEach((dt,It)=>{let Dt=(P*2.7+It*.29)%1;dt.visible=F==="water"&&P-Dt/2.7>1.72&&P-Dt/2.7<3.09,dt.position.copy(A),dt.position.x+=(It%3-1)*(.02+.07*Dt),dt.position.y=Ym(A.y,.28,Dt*Dt),dt.position.z+=.22*Dt}),p.position.set(-.22-.21*oe,.31+.79*oe,.76-.05*oe),p.rotation.z=-.53*oe+.063*z("carrot",.55,.81,1.05,1.29)*Pt(P*21);let be=z("turnip",1.98,2.32,2.35,3.04);y.position.set(.21+.09*be,.33+.86*be+.03*ue,.77+.1*be);let fe=F==="turnip"&&P>1.98&&P<3.04?gf(P,1.98,3.04):0;y.rotation.z=.065*Oe+2*mf*fe;let Ie=F==="carrot"?oe:be;E.forEach((dt,It)=>{let Dt=(P-(F==="turnip"?2.08:F==="carrot"?1.17:.57)-It*.022)/.62;dt.visible=(Ie>0||ee>0)&&Dt>=0&&Dt<1,dt.position.set((ee?It%2?-.48:.48:F==="turnip"?.21:-.22)+.36*Dt*zl(It*4),.25+(ee?.56*(1-Dt):0)+Hl(Dt)*(.14+.12*(It%3)),.73+.27*Dt*Pt(It*4))}),b.position.set(.69-.56*De,.53+.495*De+.021*K,.3+.175*De),_.visible=J>0,_.scale.setScalar(J),_.position.set(1.17*Pt(P*3-2.25),1.59+.29*zl(P*5),.66+.22*zl(P*3)),_.rotation.z=.42*zl(3*P),S.forEach((dt,It)=>dt.rotation.y=(It?1:-1)*(.72+.68*Pt(32*P)));let Ve=z("worm",.17,1.15,2.57,3.26);M.visible=Ve>0,M.scale.setScalar(Ve),w.forEach((dt,It)=>dt.position.x=.011*It*Pt(P*7-It*.22));let ft=Y+we+z("tomato",.89,1.39,2.96,3.53),ut=we*(1-oe)+z("tomato",0,.54,3.85,4.39);Y?v.copy(g.position):we?v.copy(F==="carrot"?p.position:y.position).y+=.084:v.copy(b.position).y-=.061;let Jt=.14*W+.75*ce+.83*B+.32*ee+1.95*xe,Zt=.07+R*.68+.64*ee+.46*B+.37*ce;d(Jt+Z*1.3+.42*ee*Pt(23*P),Zt+.48*Z,U.copy(v).setX(v.x-.08*we*(1-oe)-.117*De),ft),m(Jt+H*(1.88+.36*Pt(14*P))+.76*Te+Z*1.5-.42*ee*Pt(23*P),Zt+.58*Z+.2*H,U.copy(v).setX(v.x+.08*we+.117*De),ut)}return O(0,void 0,0),{group:e,pose:O}}function $m(s,e,t,n,i,r,a){return bi({name:"Cattatouille",...Qv(s),model:s,height:1,reactions:xi($v,a)},e,t,n,i,r)}function Km(s,e,t,n,i,r){let a=new bt(1,8,6),o=new At({color:t,roughness:.72,toneMapped:!1});return Array.from({length:e},()=>{let c=new Be(a,o);return c.scale.set(n,i,r),s.add(c),c})}var bf=new C(60.44,.924,-29.08),qr=-.074,Wl=Object.freeze({wave:3,catch:3.4,quiet:2.45,plunge:6.9,boot:3.9,sneeze:2.8,dance:3.1,whistle:3.45,butterfly:4.6,kiss:2.65}),{smoothstep:Hs,clamp:Wr,lerp:xf}=me,zi=s=>4*s*(1-s),Et=(s,e,t,n,i)=>Hs(s,e,t)-Hs(s,n,i),eM=new C(0,0,1);function e0(s,e,t){let n=new Be(e,new At({color:t,roughness:.68}));return s.add(n),n}function tM(s,e,t,n,i,r,a,o){let c=e0(s,new bt(1,16,10),e);return c.position.set(t,n,i),c.scale.set(r,a,o),c}function nM(s){let e=s("Bamboo rod"),t=s("Fishing line"),n=s("Fishing float"),i=new C(-.4,.61,.27),r=new C,a=new C,o=new C(0,1,0);function c(l,h,u){e.position.lerpVectors(l,i,u),a.subVectors(n.position,e.position);let f=Math.atan2(a.x,Math.max(.25,a.z));e.rotation.set(-xf(h,.32,u),f,0,"YXZ"),r.copy(eM).applyQuaternion(e.quaternion).multiplyScalar(1.39).add(e.position),a.subVectors(n.position,r),t.position.lerpVectors(r,n.position,.5),t.scale.y=a.length(),t.quaternion.setFromUnitVectors(o,a.normalize())}return{rod:e,line:t,float:n,aim:c}}function iM(s,e,t){let n=t("Rain boot"),i=t("River butterfly"),r=[t("Wing 0"),t("Wing 1")],a=[t("Note 0"),t("Note 1"),t("Note 2")],o=t("Heart"),c=new C;return{butterfly:i,update(l,h,u,f,d){if(n.visible=f>.03,n.visible&&(n.position.copy(u.position),n.rotation.x=.2*Math.sin(7*h)+.48*d,n.rotation.z=.11*Math.cos(6*h)),i.visible=l==="butterfly"&&h>0&&h<Wl.butterfly,i.visible){let m=1-Hs(h,0,1.58),x=Hs(h,3,4.6),g=m+x;i.position.set(.88*m-.95*x,.97+g*(.49+.1*Math.sin(6*h)),.36+g*(.68+.11*Math.cos(5*h))),i.scale.setScalar(.45*Et(h,0,.39,4.12,4.6));let p=.58+.39*Math.sin(14*h+18*x);r[0].rotation.z=-p,r[1].rotation.z=p}if(a.forEach((m,x)=>{let g=(h-.35-x*.66)/1.52;m.visible=l==="whistle"&&g>0&&g<1,m.visible&&(m.position.set((x-1)*.56*g,1+.88*g+.04*Math.sin(9*g),.38+.85*g),m.rotation.set(0,.96*Math.sin(5*g+x),.27*Math.sin(7*g)),m.scale.setScalar(.49*Et(g,0,.19,.71,1)))}),o.visible=l==="kiss"&&h>.83&&h<2.55,o.visible){let m=(h-.83)/1.72;o.position.set(.38*m+.04*Math.sin(6*m),.92+.92*m,.38+1.17*m),o.rotation.y=.76*Math.sin(6*m),o.scale.setScalar(Et(m,0,.29,.78,1)*(.46+.06*Math.sin(16*m)))}},landOnBeak(l){l&&(c.set(0,.035,.85),s.worldToLocal(e.localToWorld(c)),i.position.lerp(c,l))}}}function sM(s){let e=new rt(new bt(1,8,6),new Ze({color:10349542}),22);s.add(e);let t=new $e,n=[0,1,2].map(()=>{let i=e0(s,new Ya(.95,1,48),12779514);return i.rotation.x=-Math.PI/2,i.material.transparent=!0,i.material.depthWrite=!1,i});return(i,r,a)=>{let o=a>=0&&a<1.05,c=!r.visible;if(e.visible=o,o){for(let l=0;l<e.count;l++){let h=Math.min(1,a/(.64+.06*(l%7))),u=.19+h*(.52+.12*(l%4)),f=l*2.4;t.position.set(u*Math.sin(f),qr+zi(h)*(.36+.19*(l%5)),2.1+u*Math.cos(f)),t.scale.set(.039,.088,.039).multiplyScalar(1-h*h),t.rotation.z=Math.sin(f)*(.5-h),t.updateMatrix(),e.setMatrixAt(l,t.matrix)}e.instanceMatrix.needsUpdate=!0}n.forEach((l,h)=>{let u=o?Wr(a-h*.09,0,1):(i*.68+h/3)%1;l.visible=o||c||r.position.y<qr+.075,l.position.set(c?0:r.position.x,qr+.018,c?2.1:r.position.z),l.scale.setScalar(o?.2+u:c?.25+.42*u:.055+.37*u),l.material.opacity=(1-u)*(o?.95:.58)})}}function Qm(s,e){let t=s.getObjectByName("Flipper"+e),n=s.getObjectByName("Shoulder"+e),i=t.quaternion.clone(),r=new Rt,a=new Rt,o=new fn,c=t.position.z;return(l,h,u=0)=>(t.position.z=c+u,n.position.z=c+u*.5,a.setFromEuler(o.set(0,l,h,"YXZ")),t.quaternion.copy(a).multiply(i),n.quaternion.slerpQuaternions(r,a,.5).multiply(i),a)}function rM(s){let e=new Ne,t=yi(s,e);e.name="Penguini at Bluebell",e.position.copy(bf),e.rotation.y=1.67,e.add(s),s.traverse(v=>{v.isMesh&&(v.material.toneMapped=!1)});let n=s.getObjectByName("Head_\u2022_rotate_here"),i=v=>s.getObjectByName("Expression_\u2022_"+v),r=i("lower_beak_hinge"),a=i("open_smile"),o=["L","R"].map(v=>[i("open_eye_"+v),i("happy_eye_"+v)]),c=Qm(s,"L"),l=Qm(s,"R"),h=new C,u=new C(-.66,1.62,-.025),f=tM(e,5718575,0,.005,0,.48,.019,.32);f.material.transparent=!0;let{rod:d,line:m,float:x,aim:g}=nM(t),p=t("Goldfish"),y=t("River trout"),b=sM(e),_=iM(e,n,t),S=s.getObjectByName("Chef_hat_\u2022_tilt"),M=S.position.y,w=S.rotation.z,T=t("Lily pad");n.add(T);function E(v,A,U=0,O=0){let I=A==="wave"?U:-1,F=Et(I,0,.24,2.76,3),N=Et(I,.26,.91,2.09,2.74),L=Et(I,.68,1.05,1.99,2.33),P=A==="wave"?O:0,z=zi(N)*Hs(Math.abs(P),.15,1.45),W=A==="catch"?Et(U,.3,1.08,2.48,3.35):0,G=A==="quiet"?Et(U,.1,.67,1.85,2.4):0,H=A==="plunge"?U:-1,q=A==="boot"?Et(U,.22,1.22,2.88,3.77):0,ne=W+q,he=q*Math.sin(14*U)*Et(U,1.6,1.86,2.4,2.75),j=A==="dance"?Et(U,0,.37,2.55,3.04):0,Y=j*Math.sin(U*8),oe=Math.max(0,Y),ue=A==="whistle"?Et(U,.12,.53,2.47,3.2):0,ce=ue*Math.sin(U*10),we=A==="butterfly"?Et(U,0,.5,4,4.6):0,De=we*Et(U,1.08,1.58,3,3.5),Se=A==="kiss"?Et(U,.06,.67,1.33,2.32):0,K=Se*Hs(U,.76,1.2),D=A==="sneeze"?Et(U,.1,.97,1.11,1.34):0,J=A==="sneeze"?Et(U,1.08,1.31,1.39,1.86):0,ie=A==="sneeze"?zi(Wr((U-1.23)/.85,0,1)):0;S.position.y=M+ie*1.02,S.rotation.z=w-.49*ie+.12*Y;let Z=Et(H,.18,.77,1.05,1.32),ee=Wr((H-1.04)/.78,0,1),xe=Wr((H-4.55)/.97,0,1),ge=Et(H,1.46,1.88,4.55,5.36),de=Et(H,2.17,2.77,4.55,5.36),B=Et(H,.07,.32,1.32,1.59)+de,R=A?Et(U,0,.4,Wl[A]-.5,Wl[A]):0,X=(1-R)*Et(v%14,8.7,10.6,12.4,12.9),se=(1-R)*Math.pow(Math.max(0,Math.sin(v*1.41)),12),le=Math.sin(v*2.3),te=Et(H,0,.5,1.2,1.6),ve=Et(H,1.1,1.6,5.05,5.92);x.position.set(-.56+.045*Math.sin(v*2)+.13*ne*Math.sin(U*7),qr+.015*Math.sin(v*4)-.069*se+ne*(1.12+.06*Math.sin(v*6))+.1*he-.16*te,2.08+.11*Math.sin(v*1.5)-.84*ne+.7*te+.4*ve),_.update(A,U,x,q,he);let _e=P*.82*N,Oe=P*N+.28*Math.sin(P)*zi(N),Fe=A==="wave"?R:0,ye=.11*Z+.14*Et(H,4.12,4.46,4.56,4.77)+.17*Et(H,5.36,5.55,5.58,5.87),Te=.48*zi(ee)+.98*zi(xe)+.29*oe+.095*z,Ge=ye+.13*Math.max(0,-Y)+.17*J-.055*D,ke=ee-xe;s.position.set(.09*oe*Math.sin(4*U),Te-2*ge+(1.24+.045*Math.sin(v*5))*de,2.1*ke-.32*N),s.scale.set(.4+Ge*.13,.4*(1+.012*le-Ge),.4),s.rotation.set(-.28*Z+.77*zi(ee)-.26*zi(xe)+.24*J-.12*D,_e,.065*L+.16*Y-.08*q+.055*ce,"YXZ"),f.position.z=-.32*N,f.visible=ke<.2,f.material.opacity=.44*(1-Wr(Te,0,1));let Pe=we?_.butterfly.position:x.position,We=ne+G+we,V=Math.atan2(Pe.x,Pe.z),Re=Math.atan2(n.position.y*s.scale.y-Pe.y+.16*ne,Math.hypot(Pe.x,Pe.z)),Me=xf(-.17*(1-R),V,We),Ee=xf(.19*(1-R),Re,We),be=.48*J-.31*D+.09*Y-.3*ue+.05*ce-.16*K;n.rotation.set(Ee+.045*le+.39*X-.23*Fe-.32*B+.1*se+be,Oe-_e+Me+.11*he,.13*L-.15*W+.13*G*Math.sin(U*7)+.18*de+.28*q-.27*De-.15*Y+.13*ce,"YXZ"),_.landOnBeak(De);let fe=Math.max(L,W,j,K),Ie=Math.max(X,J,Et(v%3.7,3.4,3.49,3.52,3.65));for(let[Zt,dt]of o)Zt.visible=fe<.8,Zt.scale.y=1-.94*Ie,dt.visible=!Zt.visible,dt.scale.setScalar(1),dt.position.z=.615;let Ve=.61*fe+.88*B+.26*q+.46*D+.81*J+.38*ue+.15*ce+.2*De;r.rotation.x=.87*Ve,a.visible=Ve>.06,a.position.z=.725,a.scale.set(Math.sqrt(Ve),Ve,1);let ft=G+Se-K;l(-.3-1.94*ft-.21*G-.38*L-.48*K,.05+.045*le+L*(1.53+.35*Math.sin(U*12))+1.17*ft-.4*G+.83*B+.92*K+.82*j+.53*Y+.57*J+.32*ue+.15*ce,.275*ft);let ut=c(1.02-.66*N,.37+.36*N+.055*le-.5*ne+.24*se-.42*Z+.18*he+.18*J-.23*Y);h.set(-.74,.245,.07).applyQuaternion(ut).add(u).multiply(s.scale).applyQuaternion(s.quaternion).add(s.position),T.visible=H>2.1&&H<6.54,T.scale.setScalar(1-Hs(H,6.08,6.54)),d.visible=H<1.77||H>2.45,m.visible=d.visible&&!ve,x.visible=!ve,g(h,.32+.044*le-.15*se+.65*ne-.18*he+.11*Y-.21*J+.44*Z-.3*te+.61*de,F),p.visible=W>.1,p.position.copy(x.position),p.position.y-=.17,p.scale.setScalar(.52),p.rotation.set(0,.34*Math.sin(v*14),1.22+.21*Math.sin(v*12)),y.visible=H>.83&&H<1.83;let Jt=Wr(H-.83,0,1);y.scale.setScalar(2.35),y.position.set(-.36+.77*Jt,qr-.47+1.29*zi(Jt),1.8+1.84*Jt),y.rotation.y=-1.18,y.rotation.z=1.2-2.4*Jt,b(v,x,H<4.5?H-1.55:H-4.57)}return E(0),{group:e,pose:E}}function aM(s){return xi(Wl,s)}function t0(s,e,t,n,i,r,a){return bi({name:"Penguini",...rM(s),model:s,height:.85,water:qr,reactions:aM(a)},e,t,n,i,r)}var Xr=new C(-60,1.24,-60),n0=.96;function i0(s){return Hn(s,Xr,n0,1.59,-.925,.925)}function oM(s,e){let t={value:0},n=new Ne;n.renderOrder=100,s.add(n);let i=new Be(new Ct(2,2),new gt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{power:t},vertexShader:`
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
      }`}));i.position.set(0,.83,.1),i.frustumCulled=!1,n.add(i);let r=new Be(new An(.21,.74,4.4,32,1,!0),new gt({transparent:!0,depthWrite:!1,blending:vn,uniforms:{power:t},vertexShader:`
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
        }`}));r.position.set(.28,2.78,.04),r.rotation.z=-.12,r.renderOrder=1,n.add(r);let a=new rt(new Ct,new gt({transparent:!0,depthWrite:!1,blending:vn,uniforms:{power:t,time:{value:0}},vertexShader:`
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
      }`}),e.length);return a.renderOrder=1,e.forEach((o,c)=>a.setMatrixAt(c,new Xe().makeTranslation(o))),n.add(a),(o,c)=>{i.visible=r.visible=o>0,t.value=o,a.material.uniforms.time.value=c}}function cM(s){let e=new mt,t=new Float32Array(540*3);for(let a=0;a<t.length;a++)t[a]=Math.random();e.setAttribute("position",new Tt(t,3));let n={time:{value:0},amount:{value:0}},i=new Ms(e,new gt({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));i.name="Memorial snowfall",i.frustumCulled=!1;let r=new Ne;return r.renderOrder=101,r.add(i),s.add(r),(a,o)=>{i.visible=a>0,n.amount.value=a,n.time.value=o}}function lM(s){let e=["L","R"].map(r=>{let a=s.getObjectByName("Head_"+r),o=["L","R"].map(c=>{let l=a.getObjectByName("Eye_"+r+c);return{eye:l,open:l.scale.y}});return{head:a,rest:a.rotation.x,eyes:o}}),t=[];s.traverse(r=>{r.isMesh&&(r.material.toneMapped=!1),r.name.startsWith("Flame_")&&t.push(s.worldToLocal(r.getWorldPosition(new C)))});let n=["Plaque","Island"].flatMap(r=>s.getObjectByName(r).getObjectsByProperty("isMesh",!0));function i(r){for(let{head:a,rest:o,eyes:c}of e){a.rotation.x=o+.62*r;for(let{eye:l,open:h}of c)l.scale.y=h*(1-.94*r)}}return{flames:t,meshes:n,bow:i}}function s0(s,e,t,n,i,r){s.name="Waddle on",s.position.copy(Xr),s.rotation.y=n0,s.visible=!1;let{bow:a,flames:o,meshes:c}=lM(s),l=cM(s),h=oM(s,o),u={action:"pay respects",meshes:c},f=new Xt(s.localToWorld(new C(0,.85,.19)),.74),d=new C,{smoothstep:m}=me,x,g,p;function y(S){let M=m(S,0,2)-m(S,7,9),w=m(S,2,3)-m(S,7,8.6);h(M,p?0:S),a(p?.32*M:w),l(p?0:M,S)}function b(){x!==void 0&&(i.stop(_),x=void 0,i.ambientPaused=!1,g?.setMemorialActive?.(!1),g=null,y(0))}function _(S){let M=(S-x)/1e3;return M>=9?b():y(M),!0}return t.register((S,M)=>{if(!s.visible||x!==void 0||e.position.distanceTo(f.center)>4.6||(S.setFromCamera(M,e),!S.ray.intersectSphere(f,d)))return;let w=S.ray.origin.distanceTo(d);for(let T=.08;T<w;T+=.08)if(S.ray.at(T,d),!r.gap(d.x,d.z,-1/0,d.y,.02))return;return u},()=>{x=performance.now(),p=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,g=t.tour.querySelector("noms-tour-soundtrack"),g?.setMemorialActive?.(!0),i.ambientPaused=!0,i.start(_)}),y(0),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},{signal:n}),n.addEventListener("abort",b,{once:!0}),{group:s,update(S){s.visible=S?.[0]>=.999&&e.position.distanceTo(Xr)<28,(!s.visible||e.position.distanceTo(Xr)>10)&&b()}}}var jl=new C(-5.35,1.055,16.45),c0=.88,hM=1.68,r0=1.14,a0=.18;function l0(s){return Hn(s,jl,c0,hM/2,-r0/2,r0/2)}function uM(s,e){s.name="Falling bread",s.position.copy(jl),s.rotation.y=c0,s.translateZ(-a0),s.traverse(r=>{r.isMesh&&(r.material.toneMapped=!1)});let t=new Ct(2.55,1.95,8,8).rotateX(-Math.PI/2);t.translate(.08,0,a0-.09);let n=t.attributes.position,i=new C;s.updateMatrixWorld();for(let r=0;r<n.count;r++)i.fromBufferAttribute(n,r).applyMatrix4(s.matrixWorld),n.setY(r,mo(e,i.x,i.z)+.016-s.position.y);s.add(new Be(t,h0(.48)))}function h0(s){return new gt({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:s}},vertexShader:`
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
      }`})}var ql=Math.PI/2,_o=4.3,u0=.36,o0=.36,{smoothstep:Xl}=me;function fM(s){if(s<2.2)return .115*Math.sin(Math.PI*s/2.2)**2*(1+.75*Math.sin(6*s));if(s<3.32)return .19*Xl(s,2.2,3.16);if(s<_o)return .19+(ql-.19)*((s-3.32)/(_o-3.32))**2.35;let e=Math.min(1,(s-_o)/u0);return ql-.061*4*e*(1-e)}function dM(s){let e=s.sampleRate,t=s.createBuffer(1,Math.floor(e*.115),e),n=t.getChannelData(0),i=1-Math.exp(-2*Math.PI*40/e),r=0,a=0;for(let c=0;c<n.length;c++){let l=c/e,h=(d,m)=>Math.sin(2*Math.PI*d*l)*Math.exp(-m*l),u=.31*h(68,24)+.22*h(94,26),f=Xl(l,0,.003)*(u+.09*h(136,98));r+=i*(f-r),a+=i*(f-r-a),n[c]=1.22*(f-r-a)*(1-Xl(l,.084,.115))}let o=s.createBufferSource();return o.buffer=t,o.connect(s.destination),o.start(),o}function f0(s,e,t,n,i,r,a){let o=e.getObjectByName("SlicePivot"),c=new lt().setFromObject(o);c.max.z=c.max.y,uM(e,s),c.applyMatrix4(e.matrixWorld);let l=new Be(new Ct,h0(.36));l.rotation.x=-ql,e.add(l),e.visible=!1;let h={action:"nudge the bread",meshes:o.getObjectsByProperty("isMesh",!0)},u={action:"put the bread back up",meshes:h.meshes},f=!1,d=!1,m=!1,x,g,p;function y(w){o.rotation.x=w;let T=.46*Math.sin(w);l.position.set(0,0,(T-.08*Math.cos(w))/2),l.scale.set(.51,.215+T,1)}y(0);let b=new C;function _(w,T){if(!e.visible||d||t.position.distanceTo(e.position)>3.25)return;e.updateMatrixWorld(!0),w.setFromCamera(T,t);let E=f?w.ray.intersectBox(c,b):w.intersectObject(o)[0]?.point;if(!E||t.position.y<e.position.y)return;let v=E.distanceTo(w.ray.origin);for(let A=.08;A<v-.05;A+=.08)if(w.ray.at(A,b),!a.gap(b.x,b.z,-1/0,b.y,.02))return;return f?u:h}function S(w){let T=Math.max(0,(w-x)/1e3);return y(f?ql*(1-Xl(T,0,o0)):fM(T)),!f&&!m&&T>=_o&&(m=!0,g?.state==="running"&&(p=dM(g))),T>=(f?o0:_o+u0)&&(d=!1,f=!f,r.stop(S)),!0}n.register(_,()=>{if(!f&&globalThis.AudioContext)try{g??=new AudioContext,g.resume().catch(()=>{})}catch{}d=!0,m=!1,x=performance.now(),globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(x=-1/0),r.start(S)});function M(){r.stop(S),p?.stop(),p=null,g?.close(),g=null,d=f=!1,y(0)}return document.addEventListener("visibilitychange",()=>{document.hidden&&M()},{signal:i}),i.addEventListener("abort",M,{once:!0}),{group:e,update(w){let T=w?.[0]>=.999&&t.position.distanceTo(e.position)<32;!T&&e.visible&&M(),e.visible=T}}}var ii=me.smootherstep,yf=(s,e)=>1-ii(Math.abs(s),0,e);function d0(s){let e=s.geometry,{position:t,_part:n}=e.attributes,i=[],r=new C,a=Math.cos(.09),o=Math.sin(.09);for(let h=0;h<t.count;h++){r.fromBufferAttribute(t,h);let u=r.x,f=r.y*a-r.z*o,d=r.z*a+r.y*o,m=n.getX(h),x=m===4?0:m?1:ii(f+.53*d,.43,.585),g=m?0:ii(u,.01,.087)*ii(d,.02,.085)*(1-ii(f,.205,.34)),p=m===4?1:(1-ii(d,-.26,.14))*ii(f,0,.28);i.push({x:u,y:f,z:d,part:m,neck:x,paw:g,hip:p})}let c=new Ke(new Float32Array(t.count*3),3);e.computeBoundingSphere(),e.boundingSphere.radius+=.2,e.setAttribute("position",c.setUsage(yt)),e.setAttribute("normal",new Ke(new Float32Array(t.count*3),3).setUsage(yt));let l="";return function({yaw:u=0,pitch:f=0,blink:d=0,ear:m=0,swish:x=0,sit:g=0,wash:p=0,tuck:y=0}={}){let b=[u,f,d,m,x,g,p,y].join(",");if(b===l)return;l=b;let _=Math.cos(u),S=Math.sin(u),M=Math.cos(f),w=Math.sin(f),T=Math.max(y,g),E=.42*x+.12*T,v=.45*T+.19*x,A=1.81*T-.16*g,U=Math.cos(A),O=Math.sin(A),I=Math.cos(E),F=Math.sin(E),N=Math.cos(v),L=Math.sin(v);for(let P=0;P<i.length;P++){let z=i[P],{x:W,y:G,z:H}=z;if(z.part===2){let q=G-.563;G-=d*q*.94,H+=d*(q*.14+2.7*q*q)}if(z.part===1){let q=(G-.618)*m*(W<.064?1:.28);W+=Math.sign(W-.064)*q*.44,H-=q*.6,G-=q*.28}if(z.part===4){let q=W+.082,ne=G-.386,he=H+.353,j=q*N-ne*L,Y=q*L+ne*N,oe=Y*O+he*U;W=-.082+j*I+oe*F,G=.386+Y*U-he*O,H=-.353+oe*I-j*F}if(z.neck){let q=W-.055,ne=G-.48,he=H-.18,j=he*M+ne*w;W+=z.neck*(q*(_-1)+j*S),G+=z.neck*(ne*(M-1)-he*w),H+=z.neck*(j*_-q*S-he)}if(G-=z.hip*g*.175,H+=z.hip*g*.08,z.paw&&p){let q=-1.96*p,ne=G-.244,he=H-.137;W-=z.paw*.028*p,G+=z.paw*(ne*(Math.cos(q)-1)-he*Math.sin(q)),H+=z.paw*(he*(Math.cos(q)-1)+ne*Math.sin(q))}c.setXYZ(P,W,G*a+H*o,H*a-G*o)}c.needsUpdate=!0,e.computeVertexNormals()}}function p0(s,e,t){let n=ii(t,.12,.78)*(1-ii(t,3.8,4.5)),i=ii(t,.76,1.2)*(1-ii(t,3.05,3.53)),r=i?.5-.5*Math.cos(2*Math.PI*(t-1.2)/.6):0,a=s%4.7;return{yaw:(1-i)*me.clamp(Math.atan2(e.x,e.z),-.78,.78)+i*.2,pitch:(1-i)*me.clamp(-e.y*.6,-.36,.2)+i*(.28+.38*r),blink:Math.max(yf(s%3.6-1.15,.16),i*(.6+r*.4)),ear:yf(a-.55,.16)+.65*yf(a-.84,.13),swish:.55*Math.sin(s*2.7)+.26*Math.sin(s*4.3),sit:n,wash:i}}var jr=Math.PI*2,Gn=me.smootherstep;function vo(s){return(s-3.535)/.4}function _f(s){let e=vo(s);return e>29.5&&e<32?29.5:e}function Mo(s,e){let t=me.euclideanModulo(s,2);if(t>=1.5)return 0;let n=t/1.5;return(Math.floor(s/2)%2?-1:1)*e*(jr*n-.25*Math.sin(jr*n))}var Eo=-1.48;function So(s,e,t,n){let i=_f(t),r=me.euclideanModulo(i,1),a=Math.sin(Math.PI*r)**2,o=Gn(n-t,.45,1.7),c=Gn(t,0,.4)*o,l=Gn(i,16,24)*o,h=Gn(i,-1,0),u=i<0?2:i<16?3:i<40?4:5,f=i>=-8&&i<64?Mo(i,u):0,d=(i-24)*jr/16,m=Gn(i,24,28)*(1-Gn(i,32,35)),x=Gn(i,54,56)*(1-Gn(i,60,62)),g=Math.max(m,Gn(i,47,50)),p=i>=40&&i<48?jr*Gn(i,41,44):0,y=1+2.35*x,b=2.05+.52*Math.cos(d*2)*(1-g)+.82*m-1.1*x;s.position.set(e.x+l*(1.45+1.25*Math.sin(d)*(1-g)),e.y+c*a*(.09+.16*h)+l*b,e.z+l*1.15*Math.sin(2*d)*(1-g)),s.rotation.set(c*(.16*Math.sin(jr*r)+l*.18*Math.cos(d)),Eo+f,c*(.12*Math.sin(Math.PI*i)+l*.24*Math.sin(d))+p);let _=i<0?.22*Gn(i,-1,-.5)*(1-Gn(i,-.5,0)):0,S=c*(.09+.07*h)*Math.cos(jr*r)+_;return s.scale.set(1+S*.55,1-S,1+S*.55).multiplyScalar(y),(1-l)*(1-.35*c*a)}var Kr=Math.PI*2,Wn=me.smootherstep,m0=[{beat:0,depth:.45,height:.24,width:.92},{beat:16,depth:1.1,height:.76,width:1.72}],vf=8;function g0(s,e,t,n=e.geometry){let i=Array.from({length:6},(x,g)=>({cue:24+8*Math.floor(g/2),heading:(g+Math.random()*.65)*Kr/6,crossesPerch:g%3===2,speed:(.83+Math.random()*.72)*(g%2?-1:1),weave:.7+Math.random()*.6,phase:Math.random()*Kr,height:1.4+Math.random()*1.6})),r=new rt(n,e.material,m0.length*2+vf+i.length);r.name="Dancing tabbies",r.position.copy(t),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(yt),s.add(r);let a=new $e,o=new C,c=new C,l=new C(0,1,0),h,u,f,d;function m(){let x=r.count;if(u&&x<14){let g=x<5?0:x<9?1:x<12?2:3,p=x-[0,5,9,12][g];c.set(1.65,.04+g*.69,(p-2+g/2)*1.02),a.position.lerp(c,u),a.rotation.set(0,-1.48+(1-u)*Mo(h,1),0)}if(f){let g=Wn(h,53,56),p=x*Math.PI+Math.floor(x/2)*Kr/9+h*Kr/8,y=1.85+.8*g,b=me.lerp(.1+.19*x,1.8+1.38*Math.cos(p+.5),g);c.set(1.45+y*Math.cos(p),b,y*Math.sin(p)),a.position.lerp(c,f)}a.scale.clampScalar(0,.78),d&&(c.copy(o),c.y+=.35,a.position.sub(c).applyAxisAngle(l,d*Kr).multiplyScalar(1-d).add(c),a.scale.multiplyScalar(1-d)),a.updateMatrix(),r.setMatrixAt(r.count++,a.matrix)}return{mesh:r,update(x,g){h=_f(x);let p=Wn(g-x,.8,1.15);u=Wn(h,24,28)*(1-Wn(h,32,35)),f=Math.max(Wn(h,16,20)*(1-Wn(h,21,24)),Wn(h,48,52)),d=1-Wn(g-x,.8,2.8),o.subVectors(e.position,t),r.count=0;for(let{beat:y,depth:b,height:_,width:S}of m0){let M=Wn(h-y,0,1.5)*p;if(M!==0)for(let w of[-1,1]){let T=Math.sin(h*Math.PI/4+S+w*.5);a.position.set(b+.18*T,_+.15*T,w*S).multiplyScalar(M).add(o),a.rotation.copy(e.rotation),a.rotation.z+=w*M*.16,a.scale.copy(e.scale).multiplyScalar(.82*M),m()}}for(let y=0;y<vf;y++){let b=y%2?16:8,_=Wn(h-b,0,2)*p;if(!_)continue;let S=(y+.5)*Kr/vf,M=h+y*.25,w=me.euclideanModulo(h-y*.5,4),T=w<1.6?Math.sin(Math.PI*w/1.6)**2:0,E=Math.sin(Math.PI*M)**2+3.6*T;a.position.set(2.15*Math.cos(S),-.08+.22*E,2.15*Math.sin(S)),a.rotation.set(0,-Math.PI/2-S+Mo(M,1),.12*Math.sin(Math.PI*M)),a.scale.setScalar(.77*_),m()}for(let y of i){let b=h-y.cue,_=Wn(b,0,2)*p;if(!_)continue;let S=b*y.speed/4,M=y.heading+S,w=2.45+.85*Math.sin(S*y.weave+y.phase),T=Wn(b,0,4)*p;if(a.position.set(w*Math.cos(M),.1+T*(y.height+.75*Math.sin(1.7*S+y.phase)),w*Math.sin(M)),y.crossesPerch){let E=3.1*Math.cos(S),v=1.65*Math.sin(2*S);a.position.x=E*Math.cos(y.heading)-v*Math.sin(y.heading),a.position.z=E*Math.sin(y.heading)+v*Math.cos(y.heading)}a.rotation.set(.3*Math.sin(S),-M+Mo(b+y.phase,2),.45*Math.cos(S+y.phase)),a.scale.setScalar(.84*_),m()}r.instanceMatrix.needsUpdate=!0},dispose(){r.removeFromParent(),r.dispose()}}}function x0(s,e){let t={beat:{value:0},focus:{value:new C},radius:{value:0}},n=new Qn(new Float32Array(e*4),4),i=new Qn(new Float32Array(e*2),2);n.setUsage(yt),i.setUsage(yt);function r(g,p,y,b,_){p.setAttribute("tint",n),p.setAttribute("cone",i);let S=new gt({uniforms:t,vertexShader:`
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
        }`,..._}),M=new rt(p,S,e);return M.name=g,M.frustumCulled=!1,M.instanceMatrix.setUsage(yt),s.add(M),M}let a={transparent:!0,depthWrite:!1,blending:vn},o=r("Spotlight cones",new An(1,1,1,16),`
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
  `,{...a,side:Gt}),c=[[0,-.205],[.086,-.205],[.109,-.165],[.109,-.08],[.124,-.055],[.124,-.016],[.11,0],[.091,0],[.084,-.012],[0,-.012]],l=[[0,-.39],[.165,-.39],[.165,-.3],[.13,-.265],[.058,-.265],[.058,-.065],[0,-.065]],h=r("Moving spotlight heads",new kn([...l,...c].map(([g,p])=>new pe(g,p)),20),`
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
  `,{side:xt}),u=new mt;u.setAttribute("position",new Ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),u.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let f=r("Spotlight lens and spill",u,`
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
  `,{...a,side:xt,forceSinglePass:!0});h.instanceMatrix=f.instanceMatrix=o.instanceMatrix;let d=new Rt,m=new C(0,1,0),x=new Xe;return{set(g,p,y,b,_,S,M){d.setFromUnitVectors(m,y),x.makeRotationFromQuaternion(d).setPosition(p),o.setMatrixAt(g,x),n.setXYZW(g,b.r,b.g,b.b,_),i.setXY(g,S,M)},update(g,p,y,b){t.beat.value=g,t.focus.value.copy(y),t.radius.value=b,o.instanceMatrix.needsUpdate=n.needsUpdate=i.needsUpdate=!0,o.visible=h.visible=f.visible=p>.001},dispose(){for(let g of[o,h,f])g.removeFromParent(),g.geometry.dispose(),g.material.dispose(),g.dispose()}}}function pM(){let e=new Uint8Array(32768),t=73;for(let i=0;i<e.length;i++)t=Math.imul(1664525,t)+1013904223>>>0,e[i]=t>>>24;let n=new On(e,128,128,Fr);return n.wrapS=n.wrapT=Un,n.magFilter=Nt,n.minFilter=mn,n.generateMipmaps=!0,n.needsUpdate=!0,n}function b0(){let s=pM(),e=()=>[new C,new C],t=new gt({uniforms:{beat:{value:0},density:{value:0},noiseMap:{value:s},lamps:{value:e()},axes:{value:e()},colors:{value:e()},focus:{value:new C},radius:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n=new rt(new Ct,t,72);return n.name="Perch smoke jets",n.frustumCulled=!1,n.addEventListener("dispose",()=>s.dispose()),n}var y0=me.smootherstep;function _0(s){let e=new Ne;s.add(e);let t={value:0},n={value:0};function i(v,A=!1){return new gt({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`,blending:A?Ci:vn})}let r=new Be(new bt(.5,48,32),i(`
    vec2 tile = v * vec2(36., 18.);
    vec2 cell = floor(tile);
    vec2 edge = abs(fract(tile) - 0.5);
    float glass = 1. - smoothstep(0.405,0.5,max(edge.x,edge.y));
    float phase = dot(cell, vec2(19.17,37.1));
    float glint = pow(max(0.,sin(phase + beat * 2.)), 18.);
    vec3 tint = 0.5 + 0.46*cos(cell.y*0.24+cell.x*0.48+beat*.37+vec3(0.,2.,4.));
    gl_FragColor = vec4(vec3(0.012,0.016,0.055) + glass*(tint*(0.18+0.44*cos(phase)*cos(phase))+glint), 1.);
  `,!0));r.name="Mirror ball",r.material.transparent=!1,r.material.depthWrite=!0;let a=new Be(new An(.009,.009,16,5),new Ze({color:6444408}));a.position.y=8,r.add(a),e.add(r);let o=new Be(new Ct(13,13).rotateX(-Math.PI/2),i(`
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
  `));o.name="Sweeping lasers and bass rings",o.position.y=-.49;let c=new rt(new Ct(1,1).rotateX(-Math.PI/2),i(`
    float d = length(v - 0.5) * 2.;
    gl_FragColor = vec4(.02,.012,.056, power*.68*(1.-smoothstep(.05,1.,d)));
  `,!0),19);c.name="Flying cat shadows",c.frustumCulled=!1,c.instanceMatrix.setUsage(yt),e.add(o,c);let l=new Xe,h=new C,u=new C,f=new Xe;function d(v,A,U){let O=U*(1+.18*A.y);f.makeScale(1.35*O,1,O),f.setPosition(A.x,-.5,A.z),c.setMatrixAt(v,f)}let m=new rt(new Ct,new gt({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,blending:vn,vertexShader:`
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
      }`}),49);m.name="Tabby flight glow",m.instanceMatrix.setUsage(yt),m.frustumCulled=!1,m.renderOrder=1,e.add(m);let x=new $e,g=new C;function p(v,A,U){l.makeScale(U,U,U).setPosition(A),m.setMatrixAt(v,l)}function y(v,A,U,O,I){if(m.visible=O>0,!m.visible)return;let F=t.value,N=.5+.5*Math.cos(F*Math.PI*2);p(0,U,O*(2.25+.35*N)*I);for(let L=1;L<m.count;L++){let P=me.euclideanModulo(v+L*.619,.94),z=v-P;So(x,g,z,A);let W=L*2.4+z*1.8,G=(.36+P*.8)*x.scale.x;h.set(0,.37*x.scale.y,0).applyQuaternion(x.quaternion).add(x.position),h.x+=Math.cos(W)*G,h.z+=Math.sin(W)*G,h.y+=Math.sin(L*8.3)*G*.72-P*P*.9;let H=.17+.21*Math.sin(F*3+L)**4;p(L,h,H*O*Math.sin(Math.PI*P/.94)*Math.sqrt(x.scale.x))}m.instanceMatrix.needsUpdate=!0}let b=24,_=new mt,S=new Ke(new Float32Array(4*b*3),3),M=new Ke(new Float32Array(4*b*4),4),w=[];for(let v=0;v<2;v++)for(let A=0;A<b-1;A++){let U=(v*b+A)*2;w.push(U,U+1,U+2,U+1,U+3,U+2)}_.setAttribute("position",S.setUsage(yt)),_.setAttribute("color",M.setUsage(yt)),_.setIndex(w);let T=new Be(_,new Ze({vertexColors:!0,side:xt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:vn,toneMapped:!1}));T.name="Spin trails",T.frustumCulled=!1,e.add(T);let E=new C;return{update(v,A,U,O,I,F,N,L){let P=vo(v);n.value=U,t.value=P,y(v,A,F,N,L),r.visible=P>-5&&P<64,r.position.set(2.2,4.38+1.05*N+7*(1-y0(P,-5,2)+y0(P,60,64)),0),r.rotation.y=P*.34,h.copy(O.position).sub(s.position),d(0,h,O.scale.x);for(let z=0;z<b;z++){let W=z/(b-1),G=(1-W)**1.4;So(x,g,Math.max(0,v-.11*W),A),x.updateMatrix();for(let H=0;H<2;H++)for(let q=0;q<2;q++){let ne=(H*b+z)*2+q;E.set(0,.36+(q-.5)*.068*G,H?.49:-.49).applyMatrix4(x.matrix),S.setXYZ(ne,E.x,E.y,E.z),M.setXYZW(ne,H?1:.05,H?.08:.85,1,G*U*.74)}}S.needsUpdate=M.needsUpdate=!0,c.count=I.count+1;for(let z=0;z<I.count;z++)I.getMatrixAt(z,l),h.setFromMatrixPosition(l),u.setFromMatrixScale(l),d(z+1,h,u.x);c.instanceMatrix.needsUpdate=!0},dispose(){m.dispose(),c.dispose(),e.traverse(v=>{v.geometry?.dispose(),v.material?.dispose()}),e.removeFromParent()}}}function v0(s,e,t,n){let i=new Ne;i.name="Cat party lights",i.position.copy(t);let r=[["#ff3196","#26dbff"],["#8450ff","#23ffd2"],["#ff7833","#ff3eb9"],["#268fff","#cd53ff"]].map(O=>O.map(I=>new Ae(I))),a=new Ae,o=[new Ae,new Ae],c=[{x:.65,z:-2},{x:.65,z:2},{x:3.6,z:-3.5},{x:3.6,z:3.5},...Array.from({length:6},(O,I)=>({x:6.8-.3*Math.abs(I-2.5),z:(I-2.5)*1.75,bank:"fan"})),...Array.from({length:8},(O,I)=>({x:.4+1.65*Math.floor(I/2),z:(I%2?1:-1)*(3.5+.32*Math.floor(I/2)),bank:"wings"})),...Array.from({length:10},(O,I)=>{let F=(I+.25)*2*Math.PI/10;return{x:3.2*Math.cos(F),z:3.2*Math.sin(F),angle:F,bank:"ring"}})],l=new C,h=new C,u=x0(i,c.length),f=new As(r[0][0],0,7);f.name="Tabby key light";let d=new Ae("#fff0d9"),m=b0(),x=m.material.uniforms;i.add(f,m),s.add(i);let g=_0(i),p=s.fog,y=p.clone();s.fog=y;let b=e.material.uniforms.top.value,_=e.material.uniforms.bottom.value,S=b.clone(),M=_.clone(),w=new Ae("#181b4c"),T=new Ae("#584479"),E=new C,v=new C,A=new C,U=new C;return{update(O,I,F,N){let L=vo(O),P=me.smootherstep,z=P(O,0,1.6)*(1-P(O,I-2,I)),W=.5+.5*Math.cos(L*Math.PI*2),G=L*Math.PI/8,H=P(L,15,20)*P(I-O,.5,1.85);F.updateMatrix(),l.set(0,.37,0).applyMatrix4(F.matrix).sub(t);let q=(F.scale.x*2+F.scale.y)/3;h.copy(l).add(t).applyMatrix4(n.matrixWorldInverse),g.update(O,I,z,F,N,l,H,q),x.beat.value=L,x.density.value=z*(.48+.24*H),x.focus.value.copy(h),x.radius.value=.54*q,b.copy(S).lerp(w,z),_.copy(M).lerp(T,z),y.color.copy(p.color).lerp(T,z),y.near=me.lerp(p.near,.75,z),y.far=me.lerp(p.far,22,z);let ne=Math.max(0,L)/8+Math.max(0,L-40)/8,he=Math.floor(ne)%r.length;for(let ue=0;ue<2;ue++)o[ue].lerpColors(r[he][ue],r[(he+1)%r.length][ue],P(ne%1,.72,1));let j=P(L,28,29.5)*(1-P(L,32,33)),oe=-.6+P(z,0,.42)*.44;c.forEach(({x:ue,z:ce,bank:we,angle:De},Se)=>{let K=Math.sign(ce);U.set(ue,oe,ce),a.copy(o[ce<0?0:1]);let D,J,ie;if(we==="fan"){let Z=.09+.1*H+.07*Math.sin(G),ee=.5+.5*Math.cos(L*Math.PI/2-Math.abs(ce)*1.15);E.set(-.12,1,ce*Z+.38*Math.sin(G+.3*ce)*(1-j)),a.lerp(o[ce<0?1:0],.26*ee),D=(.38+.52*H+.34*ee)*(1-.5*j),J=9.5,ie=1.6+.5*W}else if(we==="ring"){let Z=.5+.5*Math.cos(De*2-G*4),ee=De+.65*Math.sin(G+De);E.set(.67*Math.cos(ee),1,.67*Math.sin(ee)),D=(.19+.58*Z)*(1-.64*j),J=2.35+2.1*Z,ie=.64}else if(we==="wings"){let Z=Math.floor((Se-10)/2),ee=Math.cos(G*2-Z*Math.PI/3);E.set(.13+.24*Math.sin(G-Z),1,-K*(.79+.67*ee-.54*j)),D=(.3+.52*H+.18*W)*(1-.58*j),J=8.6,ie=1.02+.13*ee}else{let Z=Se<2;E.set(Z?.33:-.19,1,-K*(.29+.56*Math.sin(G+(Z?0:Math.PI)))),D=.88+.25*W,J=7.45,ie=Z?1.47:1.86,Z&&(v.subVectors(l,U),J=me.lerp(J,v.length()*1.52,H),ie=me.lerp(ie,.6+q*.18,H),E.normalize().lerp(v.normalize(),H),a.lerp(r[0][Se],H),D+=.56*H)}if(E.normalize(),u.set(Se,U,E,a,z*D,J,ie),Se===2||Se===3){let Z=Se-2;x.lamps.value[Z].copy(U),x.axes.value[Z].copy(E),x.colors.value[Z].set(a.r,a.g,a.b).multiplyScalar(D)}}),u.update(L,z,h,.54*q),A.copy(n.position).sub(t).sub(l).normalize(),f.position.copy(l).addScaledVector(A,1.15*q),f.position.y+=.65*q,f.distance=4.5*q,f.color.lerpColors(o[0],o[1],.5+.5*Math.sin(G)).lerp(d,.34+.5*H),f.intensity=z*q*q*(6+1.3*W+1.5*H)},dispose(){b.copy(S),_.copy(M),s.fog=p,g.dispose(),i.removeFromParent(),u.dispose(),m.dispose(),m.geometry.dispose(),m.material.dispose(),f.dispose()}}}function mM(){let s=new Ct(.96,.72,40,32),e=s.getAttribute("position"),t=[];for(let i=0;i<e.count;i++){let r=e.getX(i),a=-e.getY(i),o=Math.min(.254+.067*r-.065*a,.244-.186*r-.071*a);e.setXYZ(i,r,o+.005,a);let c=Math.max(0,1-(r/.48)**2-(a/.36)**2),l=0;for(let[h,u]of[[-.16,.13],[-.2,-.05],[.25,.03],[.3,-.18]])l=Math.max(l,Math.exp(-(((r-h)/.071)**2+((a-u)/.059)**2)));t.push(.035,.027,.022,Math.min(.78,.29*c**1.5+.5*l))}s.setAttribute("color",new Ke(t,4));let n=new Be(s,new Ze({vertexColors:!0,transparent:!0,depthWrite:!1}));return n.position.set(-15.1,0,42.51),n}function M0(s,e,t,n,i,r,a,o){a.position.set(-15.1,.208,42.51),a.rotation.y=Eo;let c=mM();a.visible=c.visible=!1,s.add(a,c);let{tour:l}=t,h=new Audio;h.preload="auto",h.src=l.dataset.catPetUrl;let u=a.position.clone(),f=0,d=null,m=new C,x=new AbortController,g=!1,p=0,y=null,b=d0(a);b();let _,S=-1/0,M=new C,w=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function T(){if(_=null,g||!a.visible||document.hidden||w())return;let F=performance.now()/1e3;M.copy(u).project(e),!(Math.abs(M.x)>1.3||Math.abs(M.y)>1.3||M.z>1||e.position.distanceToSquared(u)>64)&&(M.copy(e.position),a.worldToLocal(M),M.y-=.55,b(p0(F,M.normalize(),F-S)),i(),_=setTimeout(T,F-S<4.5?40:80))}function E(){!g&&!_&&a.visible&&!w()&&(_=setTimeout(T,70))}let v={action:"pet the cat",meshes:[a]};function A(F,N){if(g||!a.visible||e.position.distanceTo(a.position)>5.5)return!1;F.setFromCamera(N,e),a.updateMatrixWorld(!0);let L=F.intersectObject(a,!1)[0];if(!L)return!1;for(let P=.1;P<L.distance;P+=.12)if(F.ray.at(P,m),!n.gap(m.x,m.z,-1/0,m.y,.025))return!1;return v}function U(){clearTimeout(_),_=null,cancelAnimationFrame(p),p=0,g=!1,y?.(),y=null,b(),a.position.copy(u),a.rotation.set(0,Eo,0),a.scale.setScalar(1),c.material.opacity=1,t.refresh(!1)}function O(){let F=new Audio;d=F;let N=l.querySelector("noms-tour-soundtrack audio"),L=w(),P=null,z=null,W=!1;function G(q){d===F&&(q&&(f=2),U(),!q&&!L&&(S=performance.now()/1e3),E(),i())}function H(){let q=F.currentTime,ne=Number.isFinite(F.duration)?F.duration:30;b({tuck:me.smootherstep(Math.min(q,ne-q),0,.33)}),c.material.opacity=So(a,u,q,ne),z.update(q,ne),P.update(q,ne,a,z.mesh),i(),p=requestAnimationFrame(H)}F.onplaying=()=>{N&&!N.muted&&(N.muted=!0,W=!0),!L&&!p&&(z=g0(s,a,u,o),P=v0(s,r,u,e),H())},F.onended=()=>G(!1),F.onerror=()=>G(!0),y=()=>{d=null,P?.dispose(),z?.dispose(),F.onplaying=F.onended=F.onerror=null,F.pause(),F.removeAttribute("src"),F.load(),W&&(N.muted=!1)},F.src=l.dataset.catSongUrl,F.play().catch(()=>G(!0))}function I(){if(g||!a.visible)return;if(clearTimeout(_),_=null,S=-1/0,b(),g=!0,f++,f===3){f=0,O();return}let F=f===2,N=w(),L=h,P,z=2.014;function W(){y!==j||P!==void 0||(clearTimeout(oe),Number.isFinite(L.duration)&&L.duration>0&&(z=L.duration),P=performance.now()-L.currentTime*1e3,p=requestAnimationFrame(Y))}function G(){y!==j||P!==void 0||(L.pause(),W())}let H=r.material.uniforms.top.value,q=r.material.uniforms.bottom.value,ne=[H.clone(),q.clone(),s.fog.color.clone()],he=new Ae("#583d96");function j(){clearTimeout(oe),L.onplaying=L.onerror=null,L.pause(),L.currentTime=0,H.copy(ne[0]),q.copy(ne[1]),s.fog.color.copy(ne[2])}function Y(ue){let ce=Math.max(0,(ue-P)/1e3);if(ce>=z)U(),E();else{if(!N){let we=8*ce/z,De=me.smootherstep,Se=Math.sin(Math.min(1,we)*Math.PI)**2;b({tuck:De(Math.min(we,8-we),0,1.2)});let K=De(we,.72,7.5),D=F?Math.max(0,1-((we-4)/2.2)**2):0;if(a.rotation.y=Eo+Math.PI*2*(F?-8:3)*K,a.scale.set(1+.09*Se,1-.23*Se,1+.09*Se),a.position.y=u.y+D*.55,c.material.opacity=1-.65*D,F){let J=.6*(1-De(Math.abs(we-4),0,.96));H.copy(ne[0]).lerp(he,J),q.copy(ne[1]).lerp(he,J),s.fog.color.copy(ne[2]).lerp(he,J)}}p=requestAnimationFrame(Y)}i()}y=j;let oe=setTimeout(G,3e3);L.onplaying=W,L.onerror=G,L.error&&L.load(),L.play().catch(G)}return t.register(A,I),document.addEventListener("visibilitychange",()=>{document.hidden?(t.cancel(),U()):a.visible&&(E(),i())},{signal:x.signal,capture:!0}),{update(F){a.visible=c.visible=(F?.[0]??0)>=.999,a.visible?E():(clearTimeout(_),_=null,S=-1/0,t.cancel(),g&&U())},dispose(){x.abort(),o?.dispose(),U(),h.removeAttribute("src"),h.load(),a.material.map.source.data?.close?.(),a.material.map.dispose();for(let F of[a,c])F.removeFromParent(),F.geometry.dispose(),F.material.dispose()}}}var E0=3.5;function Yr(s,e,t,n,{prefix:i,directory:r,props:a,bonus:o}){let{tour:c,surface:l}=t,h=c?.querySelector("#explore-reaction-status"),u=c?.dataset[r];if(!l||!u)return;let f=o.trigger?[...a,o.trigger]:a,d=new lt;for(let N of f)for(let L of N.regions)d.union(L);let m=[];for(let N of s)N.traverse(L=>{L.isMesh&&L.userData.name?.startsWith(i)&&m.push(L)});let x=f.flatMap(N=>{let L={...N,trigger:N===o.trigger,action:N.action??"inspect the "+N.label.toLowerCase(),meshes:m.filter(P=>P.userData.name.startsWith(i+N.batch))};return N.separate?N.regions.map(P=>({...L,regions:[P]})):[L]}),g=new Set,p=!1,y=null,b=!1,_=!1,S,M,w=()=>g.size===a.length&&!b;function T(){o.reveal&&(p&&w()&&!n.aborted&&!document.hidden?M??=o.reveal(m):M&&(M(),M=null))}function E(N,L){if(!p||document.hidden||d.distanceToPoint(e.position)>E0||(N.setFromCamera(L,e),!x.some(z=>z.regions.some(W=>N.ray.intersectsBox(W)))))return;N.far=E0;let P=N.intersectObjects(m,!1)[0];if(P)return x.find(z=>(!z.trigger||w())&&z.meshes.includes(P.object)&&z.regions.some(W=>W.containsPoint(P.point)))}let v=new Cs,A=new C;function U(){return o.focus?(A.copy(o.focus).project(e),Math.abs(A.x)<.85&&Math.abs(A.y)<.85&&Math.abs(A.z)<1&&E(v,A)?.id===o.subject):!0}function O(){if(t.cancel(),!y)return;let N=y;y=null,_=!1,h&&(h.textContent=""),S?.(),S=null,o.trigger&&(b=!1),T(),N.onplaying=N.onended=N.onerror=null,N.pause(),N.removeAttribute("src"),N.load(),t.refresh()}function I(N){_=!1;let L=y,P=()=>{y===L&&O()};L.onerror=P,L.onplaying=()=>{if(N===o){if(b)return;b=!0,T(),S=o.animate?.(m,L),h&&(h.textContent=N.label)}else g.add(N.id),T(),h&&(h.textContent=o.trigger&&w()?o.hint:`${N.label} \xB7 ${g.size}/${a.length} found`)},L.onended=()=>{if(o.trigger&&N===o&&g.clear(),o.trigger||!w())return O();if(U())return I(o);_=!0,h&&(h.textContent=o.hint)},L.src=u+"/"+N.id+".mp3",L.play().catch(P)}function F(N){y&&!_||(y??=new Audio,y.volume=.35,I(N.trigger||w()&&N.id===o.subject?o:N))}return t.register((N,L)=>!y&&E(N,L),F),document.addEventListener("visibilitychange",()=>{document.hidden&&O(),T()},{signal:n}),n.addEventListener("abort",()=>{O(),T()},{once:!0}),{update(N){let L=(N?.[0]??0)>=.999;p=L,y&&(!L||o.trigger&&d.distanceToPoint(e.position)>6)&&O(),T(),_&&(d.distanceToPoint(e.position)>6?O():U()&&I(o))}}}var Vs=(s,e)=>new lt(new C(...s),new C(...e)),Mf="Sandwich and kimchi",Ef=Vs([-21.06,.88,27.68],[-20.86,.99,28.14]),gM=[{id:"sandwich",label:"Grilled cheese",batch:Mf,regions:[Ef]},{id:"kimchi",label:"Kimchi bowl",batch:Mf,regions:[Vs([-20.95,.82,27.41],[-20.71,1.02,27.65])]},{id:"cheese",label:"Romano & Asiago",action:"inspect the cheese",batch:"Prep island",separate:!0,regions:[Vs([-21.31,.825,27.29],[-21,.92,27.56]),Vs([-20.859,.871,28.038],[-20.725,.895,28.233])]},{id:"pan",label:"Cast-iron skillet",batch:"Fireplace",regions:[Vs([-17.69,.33,29.84],[-17.29,.39,30.24]),Vs([-17.82,.35,29.69],[-17.59,.43,29.94])]},{id:"fireplace",label:"Open fire",action:"inspect the fireplace",batch:"Fireplace",regions:[Vs([-18.29,-.08,29.69],[-16.31,2.67,30.75])]}];function xM(s,e,t){if(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let n=Ef.getCenter(new C),i=new C,r=[];for(let c of s){if(!c.userData.name.startsWith("Unmelted \xB7 "+Mf))continue;let l=c.geometry.attributes.position,h=[];for(let u=0;u<l.count;u++)Ef.containsPoint(i.fromBufferAttribute(l,u))&&h.push(u);r.push({position:l,indices:h,rest:l.array.slice()})}let a;function o(){let c=Math.min(1,e.currentTime/e.duration),l=me.smootherstep(Math.min(c,1-c),0,.23),h=2*Math.PI*me.smootherstep(c,.08,.92),u=l*(.42+.025*Math.sin(6*Math.PI*c)),f=Math.cos(h),d=Math.sin(h);for(let{position:m,indices:x,rest:g}of r){for(let p of x){let y=g[3*p]-n.x,b=g[3*p+2]-n.z;m.setXYZ(p,n.x+y*f+b*d,g[3*p+1]+u,n.z+b*f-y*d)}m.needsUpdate=!0}t(),a=requestAnimationFrame(o)}return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a);for(let{position:c,rest:l}of r)c.copyArray(l),c.needsUpdate=!0;t()}}function S0(s,e,t,n,i){return Yr(s,e,t,n,{prefix:"Unmelted \xB7 ",directory:"unmeltedReactions",props:gM,bonus:{id:"bonus",label:"Bonus \xB7 Still unmelted",hint:"5/5 found \xB7 Look at the sandwich",subject:"sandwich",focus:new C(-20.97,.94,28.035),animate:(r,a)=>xM(r,a,i)}})}var w0=(s,e,t)=>new C(31.31+e,.165+t,23.24+s),qn=(s,e)=>new lt(w0(...s),w0(...e)),bM=[{id:"pan",batch:"Chilli jam and prep",label:"Frying pan",regions:[qn([-.16,-.46,.975],[.3,0,1.1]),qn([-.3,-.11,1.02],[-.04,.22,1.18])]},{id:"oil",batch:"Chilli jam and prep",label:"Olive oil",regions:[qn([.635,.03,.9],[.8,.21,1.26])]},{id:"onions",batch:"Chilli jam and prep",label:"Spring onions",regions:[qn([-1.02,-.39,.958],[-.74,-.23,1]),qn([-1.09,-.23,.958],[-.8,-.13,.98])]},{id:"packet",batch:"Chilli jam and prep",label:"Packet rice",regions:[qn([-.765,-.04,.9],[-.53,.11,1.2])]},{id:"jam",batch:"Chilli jam and prep",label:"Chilli jam",regions:[qn([.7,-.51,.9],[.94,-.29,1.27]),qn([.89,-.52,.9],[1.03,-.36,.95])]},{id:"carton",batch:"Chilli jam and prep",label:"Tofu carton",regions:[qn([1.02,-.7,.9],[1.22,-.54,1.12])]},{id:"tofu",batch:"Chilli jam and prep",label:"Broken tofu",regions:[qn([-1.26,-.39,.958],[-1.03,-.23,1.06])]},{id:"rice",batch:"Bowl flip",label:"Fried rice",regions:[qn([-1.23,-.85,.9],[-.82,-.45,1.05])]},{id:"mug",batch:"Counter ceramics",label:"Haiyaa mug",action:"inspect the Haiyaa mug",regions:[qn([-1.25,1.61,.9],[-.99,1.83,1.09])]}],yM={id:"bonus",label:"Bonus \xB7 A free wok"};function T0(s,e,t,n){return Yr(s,e,t,n,{prefix:"Chilli Jam \xB7 ",directory:"chilliJamReactions",props:bM,bonus:yM})}var Hi=me.smootherstep,Kl=Math.PI*2;function A0(s,e){let n=new Uint8Array(65536);for(let a=0;a<16384;a++){let o=(a%128+.5)/128*2-1,c=(Math.floor(a/128)+.5)/128*2-1,l=Math.hypot(o,c),h=Math.cos(10*Math.atan2(c,o))**8,u=(1-Hi(l,.03,1))*(.34+.48*h)+.48*Math.exp(-l*11);n.set([255,165,38,Math.min(255,u*255)],a*4)}let i=new On(n,128,128);i.magFilter=i.minFilter=Nt,i.needsUpdate=!0;let r=new Aa(new vr({map:i,blending:vn,depthWrite:!1,toneMapped:!1}));return r.position.copy(e),r.scale.setScalar(1.25),s.add(r),{sprite:r,dispose(){r.removeFromParent(),r.material.dispose(),i.dispose()}}}function R0(s,e,t,n){let i,r;return{reveal(a){let o=A0(s,e.getCenter(new C));n(),i??=_M(a);let c;function l(){r=i.next().value,r||(c=setTimeout(l,0))}return r||(c=setTimeout(l,0)),()=>{clearTimeout(c),o.dispose(),n()}},animate(a,o){for(;!r;)r=i.next().value;return EM(s,a,e,t,o,n,r)}}}var wo=.223,C0=.088,P0=4.31;function*_M(s){let a=new Float32Array(105600),o=d=>Math.floor((d-89)*40),c=d=>Math.floor((d- -44)*40),l=new C,h=new C,u=new C,f=0;for(let{geometry:d}of s){let{index:m,attributes:{position:x}}=d;for(let g=0;g<m.count;g+=3){if(++f%4096===0&&(yield),l.fromBufferAttribute(x,m.getX(g)),h.fromBufferAttribute(x,m.getX(g+1)),u.fromBufferAttribute(x,m.getX(g+2)),Math.min(l.y,h.y,u.y)>P0)continue;let p=Math.max(l.y,h.y,u.y),y=Math.max(0,o(Math.min(l.x,h.x,u.x))),b=Math.min(239,o(Math.max(l.x,h.x,u.x))),_=Math.max(0,c(Math.min(l.z,h.z,u.z))),S=Math.min(439,c(Math.max(l.z,h.z,u.z)));for(let M=_;M<=S;M++)for(let w=M*240+y;w<=M*240+b;w++)p>a[w]&&(a[w]=p)}}return(d,m,x)=>{let g=o(d-x),p=o(d+x),y=c(m-x),b=c(m+x),_=1/0,S=0;for(let M=y;M<=b;M++)for(let w=M*240+g;w<=M*240+p;w++)_=Math.min(_,a[w]),S=Math.max(S,a[w]);if(S-_<.004&&_>=1.24&&S<2.4)return S}}function vM(s,e){let t=[];function n(i,r,a,o,c,l,h,u=!1){for(let f=0;f<c;f++)t.push({x:i,base:r+f*2*C0*o,z:a,scale:o,pop:u,start:l+f*h,yaw:Math.random()*Kl,spin:(Math.random()<.5?-1:1)*Kl})}for(let i=0;i<6;i++){let r=Kl*i/6;n(e.x+.13*Math.cos(r),2.51,e.z+.13*Math.sin(r),.28,1,1.45+i*.16,0,!0)}for(let i=91.42;i<93.58;i+=.29)for(let r=-36.24;r<-34.35;r+=.29){if(Math.hypot(i-e.x,r-e.z)<wo*(1.68+.63))continue;let a=s(i,r,wo*.63);a!==void 0&&n(i,a,r,.63,4+Math.floor(Math.random()*5),2.4+Math.random()*1.5,.72)}for(let i=89.86;i<93.5;i+=.29)for(let r=-43.3;r<-37;r+=.29){let a=s(i,r,wo*.63);a<1.3&&n(i,a,r,.63,3,3+Math.random()*4,.95)}for(let i=91.1;i<92.04;i+=.184)for(let r=-41.98;r<-38.99;r+=.184){let a=s(i,r,wo*.4);a>=2.16&&n(i,a,r,.4,4,1.35+Math.random()*1.5,.72,!0)}return t.sort((i,r)=>i.start-r.start)}function MM(s,e,t,n){let{position:i}=s.geometry.attributes,r=new C,a=new Set;for(let f=0;f<i.count;f++)e.containsPoint(r.fromBufferAttribute(i,f))&&a.add(f);if(!a.size)return;let o=s.geometry.clone(),c=[],l=o.index;for(let f=0;f<l.count;f+=3){let d=l.getX(f),m=l.getX(f+1),x=l.getX(f+2);a.has(d)&&a.has(m)&&a.has(x)&&c.push(d,m,x)}o.setIndex(c),o.translate(-t.x,-t.y,-t.z);let h=new rt(o,s.material,n.length);if(h.frustumCulled=!1,h.instanceMatrix.setUsage(yt),o.attributes.color){let f=[16737860,16773835,6549418,16755554].map(d=>new Ae(d));n.forEach((d,m)=>h.setColorAt(m,f[m%f.length]))}let u=i.array.slice();return{batch:h,moveOriginal(f){for(let d of a)r.fromArray(u,d*3).sub(t).applyMatrix4(f),i.setXYZ(d,r.x,r.y,r.z);i.needsUpdate=!0},dispose(){i.copyArray(u),i.needsUpdate=!0,h.removeFromParent(),h.dispose(),o.dispose()}}}function EM(s,e,t,n,i,r,a){let o=t.getCenter(new C),c=A0(s,o),l=vM(a,o),h=e.filter(x=>x.userData.name.startsWith("Stock Pot \xB7 Stockroom")).map(x=>MM(x,t,o,l)).filter(Boolean);for(let x of h)s.add(x.batch);let u=new $e,f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,d;function m(){let x=f?9.9:i.currentTime,g=f?.75:Hi(x,0,1.45)*(1-Hi(x,9.8,11.65));u.position.copy(o),u.position.y+=g*(.35+.035*Math.sin(x*4)),u.rotation.set(0,f?0:Kl*3*Hi(x,0,11.65),0),u.scale.setScalar(1+.68*g),u.updateMatrix();for(let y of h)y.moveOriginal(u.matrix);c.sprite.position.copy(u.position),c.sprite.material.rotation=x*.38,c.sprite.scale.setScalar(1.25+.65*g);let p=0;for(let y of l){let b=x-y.start;if(b<0)break;let _=y.base>=2.5,S=_&&!f?1-Hi(x,9,9.8):1-Hi(x,10,11.9),M=y.base+C0*y.scale,w=P0-wo*y.scale-M,T=y.pop?.54:Math.sqrt(2*w/9.81),E=Math.min(1,b/T),v=me.clamp((b-T)/.16,0,1),A=y.pop?(_?.09:.31)*4*E*(1-E):w*(1-E*E);u.position.set(y.x,M+A+.06*4*v*(1-v),y.z);let U=y.pop?0:y.spin*(1-Hi(E,0,.84));u.rotation.set(U,y.yaw+E*y.spin,0);let O=Hi(u.position.distanceToSquared(n.position),.09,.4);u.scale.setScalar(y.scale*Hi(b,0,.12)*S*O),u.updateMatrix();for(let I of h)I.batch.setMatrixAt(p,u.matrix);p++}for(let{batch:y}of h)y.count=p,y.instanceMatrix.needsUpdate=!0;r(),f||(d=requestAnimationFrame(m))}return m(),()=>{d&&cancelAnimationFrame(d);for(let x of h)x.dispose();c.dispose(),r()}}var I0=(s,e,t)=>new C(88.25+e,1.25+t,s-44.5),Gs=(s,e)=>new lt(I0(...s),I0(...e)),SM=[{id:"pot",label:"Beef stock pot",action:"add a stock pot",batch:"Island",separate:!0,regions:[Gs([4.13,2.95,.921],[4.4,3.23,1.125]),Gs([3.98,3.45,.921],[4.32,3.57,1.13])]},{id:"salt",label:"Salt mill",action:"season with salt",batch:"Studio",regions:[Gs([3.9,5.59,.921],[4.06,5.75,1.3])]},{id:"pan",label:"Peppercorn sauce",action:"taste the sauce",batch:"Island",regions:[Gs([4.46,2.94,1.014],[4.88,3.36,1.13]),Gs([4.82,3.21,1.07],[5.27,3.49,1.2])]},{id:"stockroom",label:"Emergency supplies",action:"check the inventory",batch:"Stockroom",regions:[Gs([8.6,5.44,.22],[10.2,5.92,2.45])]}],D0=Gs([9.28,3.62,1.252],[9.64,3.9,1.44]);function L0(s,e,t,n,i){let r=s[1],a=D0.clone();return a.min.y+=.009,Yr(s,e,t,n,{prefix:"Stock Pot \xB7 ",directory:"stockPotReactions",props:SM,bonus:{id:"bonus",label:"Stock Pot Apocalypse",hint:"4/4 found \xB7 Find the golden pot in the stockroom",trigger:{action:"add one more stock pot",batch:"Stockroom",regions:[a]},...R0(r,D0,e,i)}})}function U0(s){let e=new Ne;e.position.set(16,2.32625,-84.3),e.rotation.y=-Math.PI/2,s.add(e);let t=new Ne;t.userData.name="Ham & Cheese \xB7 Sleeve",t.position.set(.56,0,-.415),t.rotation.y=.28;let n=TM();n.name="Knit",n.position.y=.0606,n.rotation.z=-Math.PI/2,t.add(n),e.add(t);let i=F0(.25,.085);i.name="Sleeve shadow",i.position.copy(t.position),i.rotation.y=t.rotation.y,e.add(i);let r=new Ne;r.userData.name="Ham & Cheese \xB7 Hole",r.position.set(.149,0,.118);let a=RM();a.name="Sausage",a.position.y=.113,r.add(AM(),a),e.add(r);let o=F0(.164,.164);o.position.copy(r.position),e.add(o),e.updateWorldMatrix(!0,!0)}function F0(s,e){let t=new pn(1,32);t.rotateX(-Math.PI/2),t.scale(s,1,e),t.translate(0,.001,0);let n=new Float32Array(t.attributes.position.count*4);n[3]=.62,t.setAttribute("color",new Tt(n,4));let i=new Be(t,new Ze({transparent:!0,vertexColors:!0,depthWrite:!1,toneMapped:!1}));return i.raycast=()=>{},i}function Sf(s,e,t,n=null){let i=new kn(s.map(([l,h])=>new pe(h,l)),e),{position:r,normal:a,uv:o}=i.attributes,c=[];for(let l=0;l<r.count;l++){let h=l%s.length,u=o.getX(l)*Math.PI*2,f=.77+.2*a.getY(l)+.17*Math.cos(u+.65),d=t(h,u,r,o,l);c.push(d.r*f,d.g*f,d.b*f)}return i.setAttribute("color",new Ke(c,3)),i.computeBoundingSphere(),new Be(i,new Ze({vertexColors:!0,toneMapped:!1,map:n}))}function wM(){let t=new Uint8Array(262144),n=new Ae(1480029),i=new Ae(16774103),r=new Ae(15350085);for(let o=0;o<256;o++)for(let c=0;c<256;c++){let l=Math.floor(o/8),h=Math.floor(c/8),u=Math.abs((c%8+.5)/8-.5),f=(o%8+.5)/8,d=l<5?u*2:(f-u*1.45+1)%1,m=.57+.43*Math.sin(Math.PI*d),x=l<11?n:l<21?i:r;(l===6||l===25)&&(x=i);let g=Math.abs(l-16)+Math.abs(h%8-4);(g===3||g===0)&&(x=h%16<8?r:n);let p=(o*256+c)*4;t[p]=x.r*m*255,t[p+1]=x.g*m*255,t[p+2]=x.b*m*255,t[p+3]=255}let a=new On(t,256,256);return a.generateMipmaps=!0,a.minFilter=mn,a.magFilter=Nt,a.wrapS=Un,a.needsUpdate=!0,a}function TM(){return Sf([[-.105,0],[-.106,.043],[-.174,.045],[-.18,.05],[-.18,.059],[-.173,.064],[-.129,.064],[-.123,.06],[-.122,.054],[-.09,.056],[-.025,.053],[.025,.054],[.08,.053],[.12,.051],[.147,.045],[.165,.032],[.174,.018],[.177,0]],48,(e,t,n,i,r)=>{let a=n.getY(r);i.setY(r,(a+.18)/.358);let o=.002*Math.cos(94*a+Math.cos(t)*1.5);return n.setX(r,n.getX(r)+o*Math.sin(t)+.008*Math.sin(a*13)),new Ae().setScalar(e<3?.2:.98+46*o)},wM())}function AM(){let s=[[0,.119,6960414],[.008,.128,9850918],[.018,.13,12480561],[.022,.13,7615511],[.025,.13,14719302],[.087,.13,13007937],[.09,.13,7943957],[.094,.13,16104305],[.102,.126,15112014],[.105,.12,16039801],[.105,.071,13993278],[.101,.066,9258012],[.087,.064,6170902],[.024,.064,2494219],[.006,.057,1247494],[.006,0,1050117]];return Sf(s,64,(e,t)=>new Ae(s[e][2]).multiplyScalar(.94+.09*Math.sin(23*t+.4*Math.sin(e))))}function RM(){let s=[[-.106,0],[-.103,.008],[-.098,.005],[-.094,.016],[-.087,.028],[-.078,.035]];for(let e=-16;e<=16;e++)s.push([e*.0045,.038]);for(let e=5;e>=0;e--)s.push([-s[e][0],s[e][1]]);return Sf(s,32,(e,t,n,i,r)=>{let a=n.getY(r),o=.023*(1-(a/.105)**2)-.011;n.setX(r,n.getX(r)+o);let c=Math.cos(175*a+2*Math.sin(t)),l=new Ae(Math.abs(a)>.095?9779238:15562808);Math.abs(a)<.072&&c>.45&&l.lerp(new Ae(6365971),(c-.45)*1.65);let h=Math.max(0,Math.cos(t+.46))**54;return l.multiplyScalar(.95+.08*Math.cos(e*6+t*8)).addScalar(.15*h)})}var O0={prefix:"Ham & Cheese \xB7 ",install:U0,props:[{name:"Ham",movingPart:"Diced ham",action:"add ham to the pasta",audio:"grandmotherWheelsUrl",label:"If my grandmother had wheels\u2026",animate:PM},{name:"Sleeve",action:"inspect the knitted sleeve",label:"The Naked Chef \xB7 National Television Awards, 2011",audio:"knittedSleeveUrl",animate:IM},{name:"Hole",action:"pop the sausage out",label:"Sausage in the hole!",audio:"sausageInAHoleUrl",animate:DM}]},ss=me.smootherstep,CM=new C(15.98,2.376,-83.78),N0=.55;function PM({pivot:s,origin:e,movingMeshes:t}){if(!s)return;let n=t.map(a=>{let o=a.geometry.attributes.position,c=new Float32Array(o.count),l=new Float32Array(o.count);for(let h=0;h<o.count;h++){c[h]=o.getY(h);let u=o.getX(h)-e.x,f=o.getZ(h)-e.z;l[h]=3.2*N0*(u*u+f*f)}return{vertices:o,heights:c,drop:l}}),i=0;function r(a){if(i!==a){i=a;for(let{vertices:o,heights:c,drop:l}of n){for(let h=0;h<o.count;h++)o.setY(h,c[h]-a*l[h]);o.needsUpdate=!0}}}return{draw(a,o){let c=Math.min(1,o/.85);return s.position.lerpVectors(e,CM,c),s.position.y+=1.2*c*(1-c),s.scale.setScalar(me.lerp(1,N0,ss(c,0,1))),r(ss(c,.78,1)),s.rotation.y=.55*Math.sin(Math.PI*c),c===1},finish(){r(0),s.position.copy(e),s.scale.setScalar(1),s.rotation.y=0}}}function IM({node:s}){let e=s.getObjectByName("Knit"),t=e.position.y,n=e.rotation.z,i=s.parent.getObjectByName("Sleeve shadow");return{draw(r){let a=ss(r,.03,.26)-ss(r,.84,1),o=ss(r,.61,.76)-ss(r,.8,.9);e.position.y=t+.2*a+.05*Math.sin(Math.PI*a)-.044*o,i.material.opacity=1-.8*a,e.rotation.x=.52*o,e.rotation.y=2*Math.PI*ss(r,.25,.55),e.rotation.z=n*(1-a)+.18*Math.sin(5*Math.PI*r)*a},finish(){e.position.y=t,e.rotation.set(0,0,n),i.material.opacity=1}}}function DM({node:s}){let e=s.getObjectByName("Sausage"),t=e.position.y;return{draw(n,i){let r=Number.isFinite(i)?i:2.59,a=me.clamp((r-1.68)/.76,0,1),o=(c,l)=>Math.max(0,1-((r-c)/l)**2);e.position.y=t+1.56*a*(1-a)+.052*o(2.59,.15)+.075*o(4.07,.18)+.095*o(5.17,.2)+.14*o(6.58,.24),e.rotation.x=2*Math.PI*ss(a,.16,.84)},finish(){e.position.y=t,e.rotation.x=0}}}var k0={prefix:"French Alliums \xB7 ",props:[{name:"Onion",movingPart:"Onion",action:"pronounce onion",audio:"onyoUrl",label:"ONYO!",animate:FM}]},wf=me.smootherstep,LM=[1.29,1.84,3.61,4.07,4.78,6.05,7.12,7.78,9.42,10.27,10.99,12.95,15.01,16.02,16.74,17.8,19,19.71,20.55,21.29,22,22.65,23.07,23.81,24.21,24.75];function FM({pivot:s,origin:e},t){let n=new Ne;return n.position.copy(e),n.rotation.y=me.degToRad(104),t.add(n),[7,6,5,4,3,1].forEach((r,a)=>{for(let o=0;o<r;o++){let c=s.clone(),l=(o-(r-1)/2)*.089;c.position.set(l,a*.074+(r===1?.016:0),.152),c.rotation.y=n.children.length*2.4,n.add(c)}}),{draw(r,a){n.children.forEach((o,c)=>{let l=a-LM[c];if(o.visible=l>=0,!o.visible)return;let h=wf(l,0,.135),u=wf(l,.135,.29);o.scale.setScalar(.43*(1.18*h-.18*u)),o.rotation.z=(c%2?1:-1)*.4*(1-u)}),n.scale.setScalar(1-wf(r,.978,1))},finish(){n.removeFromParent()}}}var Yt=me.smootherstep,UM=3.351,B0=[0,0,0,0,0,0,1,1,2,7,9,7,6,9,7,2,7,7,5,6,4,3,3,1,1,1,0,1,2,2,5,7,6,8,9,8,9,9,7,6,5,3,2,2,1,1,1,1];function z0(s,e,t){let n=new Ne;s.getCenter(n.position),n.position.add(new C(-.051,.064,-.099));let i=t.position.distanceTo(n.position);n.scale.setScalar(t.aspect<1?Math.min(.87,.36*i):.87),n.rotation.y=Math.atan2(t.position.x-n.position.x,t.position.z-n.position.z),e.add(n);let r=new bt(1,16,12),a=r.attributes.normal,o=[];for(let T=0;T<a.count;T++){let E=.68+.28*a.getY(T)-.14*a.getX(T)+.1*a.getZ(T);o.push(E,E,E)}r.setAttribute("color",new Ke(o,3));let c=new Map;function l(T,E,v,A,U,O,I,F,N=0){c.has(E)||c.set(E,new Ze({color:E,vertexColors:!0}));let L=new Be(r,c.get(E));return L.position.set(v,A,U),L.scale.set(O,I,F),L.rotation.z=N,T.add(L),L}function h(T,E,v,A){let U=new Ne;return U.position.set(E,v,A),T.add(U),U}let u=16760713,f=3744042,d=16776173,m=14233399,x=h(n,0,0,0),g=h(x,0,.03,0),p=h(x,0,.16,0);p.name="Waist";let y=h(p,0,.3,0);l(p,1205327,0,.083,0,.099,.13,.08),l(p,d,0,.153,.055,.045,.064,.024),l(y,u,0,0,0,.13,.135,.117),l(y,f,0,.06,-.034,.142,.113,.115),l(y,f,-.043,.13,.058,.115,.055,.074,.27),l(y,f,.083,.113,.054,.067,.042,.052,-.6),l(y,16160360,0,-.014,.112,.027,.02,.025);let b=h(y,0,-.069,.102);b.name="Mouth",b.rotation.x=.53,l(b,4200234,0,0,0,.041,.035,.011),l(b,16742528,0,-.018,.007,.023,.012,.005),l(b,d,0,.019,.007,.029,.008,.005);let _=[];for(let T of[-1,1]){l(g,2502729,T*.036,.075,0,.034,.092,.04),l(x,f,T*.026,.027,.006,.041,.028,.062),l(p,m,T*.032,.154,.087,.031,.024,.014,T*.3),l(y,u,T*.129,0,0,.026,.036,.02);let E=h(y,T*.051,.021,.1);l(E,d,0,0,0,.035,.044,.023);let v=h(E,0,.003,.02);l(v,f,0,0,0,.018,.025,.009),l(v,d,-.005,.009,.009,.006,.007,.003);let A=l(y,f,T*.054,.075,.105,.038,.009,.009);l(y,f,T*.03,-.035,.118,.037,.014,.012,T*.18);let U=h(p,T*.077,.127,0);l(U,d,0,-.041,0,.034,.065,.035);let O=h(U,0,-.089,0);l(O,d,0,-.033,0,.029,.057,.031),l(O,d,0,-.071,0,.034,.014,.036),l(O,u,0,-.101,0,.031,.039,.028),l(O,u,-T*.014,-.092,.022,.016,.023,.016),_.push({side:T,eye:E,pupil:v,brow:A,shoulder:U,elbow:O})}l(p,m,0,.154,.1,.016,.017,.014);for(let T=0;T<3;T++)l(p,16763740,0,.1-.035*T,.08,.008,.008,.005);let S=16774108,M=Array.from({length:20},()=>l(n,S,0,0,0,1,1,1)),w=c.get(S);return w.transparent=!0,w.depthWrite=!1,{draw(T){let E=Yt(T,0,.12),v=Yt(T,.865,.98);x.scale.setScalar(E-v);let A=T*UM,U=Yt(A,.27,.73),O=Yt(A,1.18,1.52)-Yt(A,1.52,1.8),I=Yt(A,1.49,1.82),F=Yt(A,1.83,2.28),N=Yt(A,2.47,2.88),L=I-.34*F-.54*N,P=.54*(1-U)+.32*O-.13*(I-F);g.scale.y=1-P,p.position.y=.16-.13*P,p.rotation.set(.52*P-.24*L,-.32*U+.57*I,.13*U-.3*I+.12*F,"YXZ");let z=Yt(A,.66,.88)-Yt(A,.88,1.14),W=Yt(A,1.32,1.5),G=Yt(A,1.43,1.77),H=Yt(A,1.21,1.29)-Yt(A,1.29,1.37);y.rotation.set(-.13-.29*P+.15*O+.1*z+.075*L,.13*U+.26*G-.16*F-.2*N,-.17*U+.33*G-.23*F,"YXZ");for(let{side:ue,eye:ce,pupil:we,brow:De,shoulder:Se,elbow:K}of _)Se.rotation.set(.22+.61*L,0,ue*(.26+.37*O+.14*L)),K.rotation.set(-.68+.32*L,0,-ue*(.34+.36*O)),ce.scale.y=(.76+.21*L-.13*O)*(1-.93*H),we.position.x=-.006*ue-.005+.016*W-.009*N,De.position.y=.065+.004*L-.008*O-ue*.008*(1-G),De.rotation.z=ue*(.29-.14*L-.36*N);let q=A/.06,ne=Math.floor(q),he=me.lerp(B0[ne]??0,B0[ne+1]??0,q-ne)/9,j=Yt(A,1.93,2.09)-Yt(A,2.55,2.78);b.scale.set(.93+.16*O-.39*j,.12+he*(.76+.31*j),1),b.rotation.z=.13*(U-G);let Y=T>=.815,oe=Y?(T-.815)/.185:T/.205;w.opacity=.96*(1-Yt(oe,.46,1)),M.forEach((ue,ce)=>{if(ue.visible=oe<1,!ue.visible)return;let we=ce*2.4+oe*.7,De=oe*(.32+.07*(ce%4));ue.position.set(Math.cos(we)*De,(Y?.17:.1)+oe*(.26+.28*Math.sin(we)),.14+.09*Math.sin(ce)),ue.scale.setScalar((.09+.02*(ce%4))*Yt(oe,0,.32)*(1-Yt(oe,.55,1)))})},finish(){n.removeFromParent(),r.dispose();for(let T of c.values())T.dispose()}}}var H0={prefix:"Nino\u2019s \xB7 ",props:[{name:"Bell",action:"ring the bell",audio:"myNameIsNinoUrl",label:"My name\u2019s NINOOO!",animate:({bounds:s},e,t)=>z0(s,e,t)},{name:"Photos",movingPart:"Photos",action:"inspect the cleaning photos",label:"8:00\u20138:02 AM \xB7 An entire cleaning shift.",durationMs:3200,animate:NM}]};function NM({pivot:s,origin:e}){return{draw(t){let n=me.smootherstep(Math.min(t,1-t),0,.16);s.position.y=e.y+.145*n,s.rotation.y=.12*Math.sin(t*4*Math.PI)*n},finish(){s.position.copy(e),s.rotation.y=0}}}function Ws(s,e,t,n,i){let r=new mt,a=new Tt(new Float32Array(3*n*i),3);a.setUsage(yt),r.setAttribute("position",a);let o=[];for(let h=0;h<i-1;h++)for(let u=0;u<n;u++){let f=h*n+u,d=h*n+(u+1)%n;o.push(f,d,f+n,d,d+n,f+n)}r.setIndex(o);let c=new At({color:t,roughness:.17,side:xt}),l=new Be(r,c);return l.name=e,l.frustumCulled=!1,s.add(l),{mesh:l,set(h,u,f,d,m){a.setXYZ(u*n+h,f,d,m)},update(){a.needsUpdate=!0,r.computeVertexNormals()}}}var{smootherstep:cn,lerp:Tf,clamp:OM}=me,{sin:on,cos:as,PI:kM}=Math,To=2*kM,V0=new C(0,1,0),Vi=(s,e,t)=>new C(s,e,t),Yl=[12261130,16104192],rs=.27,Af=[[2.5,0,1.28,-1.613,-1.28,-.01,1.978,.199],[3.22,1,1.23,-1.613,1.99,.21,2.099,.142],[4.54,0,1.21,-1.162,-2.174,-1.536,1.48,.364],[5.05,1,1.19,-1.613,-1.309,.063,1.84,.131],[6.48,0,1.48,-1.613,.247,2.02,2.04,.174],[7.05,1,1.37,-1.162,-1.57,-2.141,1.32,.293],[8.48,0,1.11,.902,-.64,.097,.591,.061],[8.99,1,1.29,.902,.505,.053,.265,.144],[10.04,0,1.35,-1.613,1.893,-.888,2.174,.106],[10.46,1,1.18,-1.613,-1.194,1.95,1.959,.104]];function Ao(s,e){let[t,,,n,i,r,a,o]=s,c=e-.48*on(To*e)/To,l=Tf(i,r,c),h=a+o*(.77*on(e*To*(1.36+.37*as(t))+t)+.19*on(e*23+t*2));return n>0?Vi(l,n,h):Vi(l,h,n)}function G0(s,e){let t=s?1:-1,n=cn(e,1.65+.63*s,2.43+.63*s),i=Vi(-.195+.132*s,1.009,-.045),r=cn(e,11.69,12.34),a=i.clone().lerp(Vi(t*(.83+.47*Math.sin(e*2.12+s)),1.576+.287*Math.cos(3.24*e+s),-.12+.232*Math.cos(e*3.1)),n*(1-r)),o=V0.clone(),c=0;for(let u of Af){let[f,d,m]=u;if(s!==d)continue;let x=cn(e,f-.34,f)-cn(e,f+m,f+m+.32);if(!x)continue;let g=Ao(u,OM((e-f)/m,0,1)).sub(a);g.y+=4.9*rs**2,o.lerp(g.normalize(),x).normalize(),c=x*Rf(e,s)}let l=1+n*(1-r)*.94,h=l*(1+.045*c);return{position:a,direction:o,length:h,pulse:c,width:l*(1-.055*c),nozzle:a.clone().addScaledVector(o,.185*h)}}function Rf(s,e){return .5+.5*on(s*(e?14:16)+e+.46*on(6*s))}function BM(s,e){let t=s.children.slice(0,4).map(({geometry:n})=>{let i=n.attributes.position;return i.setUsage(yt),{geometry:n,positions:i,rest:i.array.slice()}});return n=>{let{position:i,direction:r,length:a,width:o,pulse:c}=G0(e,n);s.position.copy(i),s.quaternion.setFromUnitVectors(V0,r),s.scale.set(o,a,o);for(let{geometry:l,positions:h,rest:u}of t){for(let f=0;f<h.count;f++){let d=c*(1-cn(Math.abs(u[3*f+1]+.015),0,.092));h.setX(f,u[3*f]*(1-.25*d)),h.setZ(f,u[3*f+2]*(1-.18*d))}h.needsUpdate=!0,l.computeVertexNormals()}}}var Jr=10,qs=48;function zM(s,e,t){let[n,i,r]=e,a=Yl[i],o=Ws(s,"Sauce jet",a,Jr,qs+1),c=Array.from({length:qs+1},()=>Vi()),l=Vi(),h=Vi(),u=Vi(),f=new Float32Array(qs+1);function d(m,x,g){let p=x-g,y=G0(i,n+p).nozzle;m.lerpVectors(y,Ao(e,p/r),g/rs),m.y+=4.905*g*(rs-g)}return m=>{let x=m-n;if(o.mesh.visible=x>0&&x<r+rs,!o.mesh.visible)return;let g=Math.max(0,x-r),p=Math.min(x,rs);for(let b=0;b<=qs;b++){let _=Tf(g,p,b/qs);d(c[b],x,_);let S=Rf(m-_,i),M=_/rs,w=Math.min(x-_,r-x+_),T=1-cn(M,.22,.8)*(1-cn(S,.014,.18)),E=Tf(.011,.008+.012*S,cn(M,0,.2));f[b]=E*T*cn(w,0,.013)*(1+.43*(1-cn(w,.01,.035)))}h.set(1,0,0);for(let b=0;b<=qs;b++){l.subVectors(c[Math.min(b+1,qs)],c[Math.max(b-1,0)]).normalize(),Math.abs(h.dot(l))>.999&&h.set(0,1,0),u.crossVectors(l,h).normalize(),h.crossVectors(u,l);let _=c[b];for(let S=0;S<Jr;S++){let M=To*S/Jr,w=f[b]*as(M),T=f[b]*on(M);o.set(S,b,_.x+w*h.x+T*u.x,_.y+w*h.y+T*u.y,_.z+w*h.z+T*u.z)}}o.update();let y=Vi();for(let b=Math.ceil((x-p)/.039);b*.039<=x-g;b++){let _=x-b*.039;d(y,x,_);let S=(.006+.003*on(b*4))*cn(_,0,.09);t(a,y.x+.21*_*on(b*7),y.y-_*_*(.8+.61*as(b)),y.z+.17*_*as(b*4),S,S*1.36,S)}}}function HM(s,e,t){let[n,i,r,a]=e,o=Yl[i],c=a<0,l=96,h=Ws(s,"Sauce trail",o,Jr,l+1),u=Array.from({length:l+1},(d,m)=>{let x=m/l,g=Ao(e,x),p=Ao(e,x+.001).sub(Ao(e,x-.001)),y=p.length()/(.002*r);p.normalize();let _=(.017+.016*Rf(n+x*r,i))/Math.sqrt(.4+y*.48);return{p:g,dx:c?-p.y:-p.z,dy:p.x,width:_,arrival:n+x*r+rs}}),f=a>-1.3?.76:1.8;return(d,m)=>{let x=d-n-rs;if(h.mesh.visible=x>0&&m>0,!!h.mesh.visible){for(let[g,{p,dx:y,dy:b,width:_,arrival:S}]of u.entries()){let M=d-S,w=cn(M,0,.53),T=_*m*cn(M,0,.024),E=c?.48*T*cn(M,0,1.28):0;for(let U=0;U<Jr;U++){let O=To*U/Jr,I=T*as(O)*(1+w*(c?.2:.59)+.085*on(g*1.55+O)),F=T*on(O)*(.59-.25*w)+(c?.006*m:0);h.set(U,g,p.x+I*y,p.y-E+(c?I*b:F),p.z+(c?F:I*b))}if(M<=0||g%6)continue;let v=g*2.11+n*5,A=T*(1.13+.38*as(v));if(c){let O=Math.min(Math.max(0,p.y-f),(.038+.154*on(v)**2)*Math.sqrt(A/.028))*cn(M,0,1.25+.7*on(v)),I=A*(1-.62*w);t(o,p.x,p.y-E,p.z,A,A*.89,T*.44),t(o,p.x,p.y-O*.5,p.z+.002*m,I,O*.5+I,I*.69),t(o,p.x,p.y-O,p.z,I*1.27,I*1.69,I*.84)}else t(o,p.x,p.y,p.z,A*(1+.88*w),A*(.59-.38*w),A*(1+.44*w));for(let U=0;U<4;U++){let O=v+U*2.4,I=.09+.115*on(3*O)**2,F=Math.min(M,I),N=(.027+.057*as(7*O)**2)*F/I,L=4.905*F*(I-F),P=cn(M,I,I+.105),z=(.004+.007*on(O*4)**2)*m,W=z*(1-.6*P),G=z*(1+.49*P);t(o,p.x+N*as(O),p.y+(c?N*on(O)-E:L),p.z+(c?L:N*on(O)),G,c?G:W,c?W:G)}}h.update()}}}function W0(s,e,t){let n=[...e.map(BM),...Af.map(i=>zM(s,i,t)),...Af.map(i=>HM(s,i,t))];return(i,r)=>{for(let a of n)a(i,r)}}var{smootherstep:Ht,lerp:VM}=me,{sin:Wt,cos:ln,PI:q0}=Math,Cf=2*q0,Zr=9.81,Pf=.929,Jl=.9,Ro=-1.32;function X0(s,e,t,n){let{x:i,z:r,radius:a,soup:o,pop:c}=e,l=r<-1.7,h=l?.492:i,u=new Ne;u.name="Boil-over",s.add(u);let f=72,d=Ws(u,"Rolling boil",o,f,21),m=Ws(u,"Hob spill",o,24,28),x=[-1,0,1].map(()=>Ws(u,"Cascade",o,12,31)),g=l?16775398:16759907,p=l?1.15:.65,y=Math.sqrt(2*Jl/Zr),b=l?0:2.57;function _(T){let E=Ht(T,7.2,9.2)*(1-Ht(T,12.1,13.9)),v=.75+.16*ln(8*T+b)+.09*Wt(13*T);return Ht(T-c,0,.37)*(.43+.57*E)*v*(1-Ht(T,12.7,14.27))}function S(T,E){let v=_(T),A=t-.014+.021*Ht(v,0,.21);function U(O,I){let F=Wt(4*O+8*T+b+3*I)+.55*ln(9*O-13*T+I);return A+v*(.012*I*F+(1-I*I)*(.061+.018*Wt(13*T)))}for(let O=0;O<f;O++){let I=Cf*O/f,F=Wt(I),N=ln(I),L=(q,ne,he)=>d.set(O,q,i+ne*F,he,r+ne*N);for(let q=0;q<=8;q++){let ne=q/8;L(q,a*ne,U(I,ne))}let P=U(I,1),z=Ht(.58*ln(I*4+b)+.46*Wt(I*7+.7*Wt(4*T))+.28*Wt(13*I+2*T)+.13*ln(21*I-6*T),-.45,.68),W=_(T-.13),G=(P-Pf)*Ht(W*z,0,.17),H=(.008+.019*z)*Ht(v,0,.33);L(9,a+H*.73,P-.002),L(10,a+H,P-.011);for(let q=1;q<=10;q++){let ne=q/10,he=.21*Wt(17*T-8*ne+I*9)+.09*Wt(26*T-17*ne+5*I),j=H*(.77-.39*ne+he*ne+.68*ne**7)-.008*Ht(ne,.89,1);L(10+q,a+j,P-.011-(G-.011)*ne)}}d.update();for(let O=0;O<44;O++){let I=O*2.4+b,F=Math.sqrt(O*.618%1),N=(T*(1.64+.59*Wt(O))+O*.381)%1,L=(.011+.011*F)*Math.sin(q0*N)**.48*Math.sqrt(v)*E,P=a*F*(.86+.16*N);n(O%3?o:g,i+P*Wt(I),U(I,F),r+P*ln(I),L,L*.84,L)}for(let O=0;O<40;O++){let I=.65+.19*ln(O),F=(T+O*.39)%I,N=_(T-F),L=O*2.4+b,P=(.9+1.79*N)*(.84+.16*Wt(O*5)),z=.036+F*(.18+.76*N)*(.71+.29*ln(O*3)),W=t+.024+F*(P-.5*Zr*F);if(!N||W<(z<a?t:Pf))continue;let G=(.007+.006*N)*(.8+.2*ln(O*7))*E*Ht(N,0,.23);n(O%4?o:g,i+Wt(L)*z,W,r+ln(L)*z,G,G*(1+.49*Math.abs(P-Zr*F)),G)}}function M(T,E){let v=T-c,A=Ht(v,.25,p);if(m.mesh.visible=A>0,!!A){for(let U=0;U<28;U++){let O=U/27*A,I=_(T-.23-O*(p-.23)),F=l?i+.185*Ht(O,0,.54)-.043*Ht(O,.74,1):i,N=VM(r,Ro+.015,O),L=Pf-.029*Ht(N,-1.401,-1.37),P=l?1-.76*Ht(O,.26,.47)*(1-Ht(O,.77,.98)):1,z=(.118+.012*I+.011*Wt(13*O-T*2))*P*E*Ht(v,.25,.51);for(let W=0;W<24;W++){let G=Cf*W/24,H=.009+.019*I+.003*Wt(7*G-18*O+T*6);m.set(W,U,F+z*Wt(G),L+.002+ln(G)*H*E,N)}}m.update()}}function w(T,E){let v=T-c-p;for(let[A,U]of x.entries()){let O=A-1,I=.081*A,F=v-I;if(U.mesh.visible=F>0,F<=0)continue;let N=h+O*.067,L=Ht(F,0,.09)*E;n(o,N,Jl+.002,Ro+.004,.055*L,.014*L,.031*L);for(let q=0;q<=30;q++){let ne=Math.min(y,F)*q/30,he=T-ne,j=_(he-p-I),Y=ne*Zr,oe=Wt(10*he+A*4)+.46*Wt(26*he+A)+.21*ln(47*he+N*314),ue=(.024+.031*j+.016*(1-Math.abs(O)))/Math.sqrt(1+Y*3.3)*(1+.39*oe)*E*Ht(j,0,A===1?.32:.53),ce=N+ne*(.065*O+.054*oe),we=Ro+.009+ne*(.48+.22*j+.068*oe),De=Jl+.008+j*.008-.5*Zr*ne*ne;for(let Se=0;Se<12;Se++){let K=Cf*Se/12;U.set(Se,q,ce+ue*Wt(K),De,we+ue*(.34+.16*ne)*ln(K))}}U.update();for(let q=0;q<14;q++){let ne=(T+q*.231+A*.142)%y;if(ne>F)continue;let he=_(T-ne-p-I),j=q%2?1:-1,Y=(.003+.004*he)*(.79+.21*ln(q))*E*Ht(he,0,.18),oe=Jl-.5*Zr*ne*ne;n(o,N+j*(.024+.094*ne*ln(q*4)),oe,Ro+.015+ne*(.68+.12*Wt(q*3)),Y,Y*(1+ne*2.6),Y)}let P=F-y;if(P<=0)continue;let z=_(T-p-I-y),W=(.055+.094*Ht(P,0,2.6))*E*Ht(P,0,.21),G=N+O*.034,H=Ro+.26;n(o,G,.003,H,W,.009*E,W*1.24);for(let q=0;q<9;q++){let ne=(P*4+q*.618)%1,he=.014*z*E*(1-ne);n(o,G+.16*Wt(q*2.4)*ne,.009+.36*(1-ne)*ne,H+.15*ln(q*2.4)*ne,he)}}}return(T,E)=>{if(u.visible=T>c&&E>0,!u.visible){m.mesh.visible=!1;for(let v of x)v.mesh.visible=!1;return}S(T,E),M(T,E),w(T,E)}}var $l=2*Math.PI,{smootherstep:cs,clamp:K0}=me,Zl=(s,e,t)=>new C(s,e,t),os=16773076,If=484708,GM=[{x:.35,z:-1.816,radius:.103,color:2133393,soup:16769965,pop:3.74},{x:.702,z:-1.54,radius:.14,color:12858148,soup:15486227,pop:5.98}],WM=[[3.18,!1,[-.793,1.887,-1.474],3],[4.65,!0,[.058,1.898,-.527],2],[4.65,!1,[.216,1.916,-.527],2],[6.31,!0,[1.314,1.978,-1.506],1],[7.83,!1,[-1.781,1.784,-1.023],1],[10.93,!0,[-.255,1.689,-.213],0],[10.93,!1,[-.084,1.723,-.213],0]];function si(s,e,t,n=0,i=$l,r=32){let a=new kn(t.map(([l,h])=>new pe(l,h)),r,n,i),o=new At({color:e,roughness:.28,side:xt}),c=new Be(a,o);return s.add(c),c}function qM(s){let e=new rt(new bt(1,9,6),new At({roughness:.24}),2400);e.name="Sauce, foam and spray",e.frustumCulled=!1,e.instanceMatrix.setUsage(yt),e.count=0,s.add(e);let t=new $e,n=new Ae;function i(a){t.updateMatrix(),e.setColorAt(e.count,n.setHex(a)),e.setMatrixAt(e.count++,t.matrix)}function r(a,o,c,l,h,u=h,f=h){t.position.set(o,c,l),t.quaternion.identity(),t.scale.set(h,u,f),i(a)}return{dot:r,mesh:e}}function j0(s,e){let t=new Ne;s.add(t);let n=Yl[e];t.name=e?"Mustard squeeze bottle":"Ketchup squeeze bottle";let i=[-.067,-.059,-.052,-.043,-.033,-.023,-.013,-.003,.007,.018,.025,.034];si(t,n,[[0,-.109],[.047,-.109],[.054,-.102],[.055,-.074],...i.map(r=>[.055,r]),[.055,.046],[.053,.062],[.042,.081],[.024,.096],[.022,.107]]),si(t,os,i.map(r=>[.056,r]));for(let r of[-.059,.018])si(t,n,[[.0567,r],[.0567,r+.007]]);return si(t,os,[[.026,.095],[.027,.116],[.014,.12],[.005,.184]]),si(t,n,[[.006,.177],[.006,.185],[0,.185]]),t}function XM(s,e,{dot:t}){let{x:n,z:i,radius:r,color:a,pop:o}=e,c=new Ne,l=new Ne;c.position.set(n,.976,i),c.name="Stockpot",l.name="Pot lid",s.add(c,l);let h=1.169;si(c,a,[[0,0],[r-.018,0],[r,.022],[r,.19],[r-.008,.19],[r-.008,.03],[0,.03]]),si(c,os,[[r,.163],[r+.004,.177],[r,.19],[r-.01,.194]]);for(let f of[-1,1]){let d=new Be(new Ja(.033,.009,6,16),new At({color:2564642}));d.position.set(f*(r+.023),.134,0),d.rotation.x=Math.PI/2,c.add(d)}si(l,a,[[0,.008],[r,.001],[r+.002,.009],[r*.85,.026],[r*.4,.04],[0,.041]]),si(l,2696228,[[.015,.038],[.023,.049],[.022,.062],[0,.066]]);let u=X0(s,e,h,t);return(f,d)=>{let m=f-o,x=cs(m,-1.6,0)*(1-cs(m,0,.12)),g=K0(m/.88,0,1);l.position.set(n+.23*g,h+.02*x*Math.abs(Math.sin(38*f))+1.6*g-2.73*g**2,i+1.11*g),l.rotation.set(g*$l*2+.09*x*Math.sin(34*f),0,.28*g),m>.88?(l.rotation.set(0,0,0),l.position.set(n,h,i),l.scale.setScalar(cs(f,18.73,19.32))):l.scale.setScalar(1-cs(g,.91,1)),l.visible=l.scale.x>0,u(f,d)}}function jM(s,[e,t,n,i],r,{dot:a}){let o=t?Zl(-1.058,1.237+i*.038,-1.65):Zl(1.817,.902+i*.02,.331),c=Zl(...n),l=[If,14571043,os,3579035,os,16163636,If][r],h=t?.117:.142,u=t?[[0,0],[.053,0],[.085,.03],[.109,.071],[h,.102],[h-.008,.102],[.1,.075],[.071,.03],[0,.014]]:[[0,0],[.076,0],[.127,.019],[h,.03],[h,.037],[.123,.025],[.08,.012],[0,.011]],f=new Ne;f.name=t?"Soup bowl":"Dinner plate",s.add(f);let d=[0,.114,.178,.305,.394,.529,.624,.698,.81,.912,1],m=d.slice(1).map((x,g)=>{let p=d[g],y=(p+x)*Math.PI,b=new Ne;f.add(b);let _=[p*$l,(x-p)*$l,5];si(b,l,u,..._),si(b,l===os?If:os,t?[[h+5e-4,.102],[h+5e-4,.096],[h-.002,.089]]:[[h,.0375],[h-.008,.033]],..._);let S=Zl(Math.sin(y)*.071,t?.051:.017,Math.cos(y)*.071);for(let M of b.children)M.position.sub(S);return{piece:b,pivot:S,mid:y}});return x=>{let g=x-e,p=t?1:-1,y=K0(1+g/.96,0,1),b=o.clone();if(t&&(b.z+=.566),f.position.lerpVectors(o,b,cs(g,-1.32,-.96)),f.position.lerp(c,y),f.position.y+=2.91*y*(1-y),f.rotation.set(y*(t?6.78:7.72),y*2.09,y*p*4.6),f.scale.setScalar((1+.31*Math.sin(y*Math.PI))*(g>0?cs(x,18.72,19.32):1)),f.visible=g<=.95||f.scale.x>0,g>.95&&(f.position.copy(o),f.rotation.set(0,0,0)),g>=0&&g<=.95){f.scale.setScalar(1),f.rotation.set(0,0,0);let _=new Rt().setFromEuler(new fn(t?6.78:7.72,2.09,p*4.6)),S=c.z<-1;for(let[M,{piece:w,pivot:T,mid:E}]of m.entries()){let v=1.15+.47*Math.cos(M*9+r),A=E+r,U=v*Math.cos(A),O=1.58*Math.sin(A)+.5,I=S?1.36+.5*Math.sin(M):.06+.81*Math.sin(M*4);w.position.copy(T).applyQuaternion(_),w.position.x+=U*g,w.position.y+=g*(O-4.905*g),w.position.z+=I*g,w.quaternion.copy(_),w.rotateZ((M%2?1:-1)*g*11),w.rotateX(g*(6+M));let F=c.y+w.position.y,N=c.z+w.position.z,L=N<-1.12?1.41:N>-.26?1.02:.105,P=(1-cs(g,.39,.79))*cs(F,L,L+.19);if(w.scale.setScalar(P),g<.345){let z=.021*(1-g/.345);a(os,c.x+U*g*1.46,c.y+g*(O*1.4-4.905*g),c.z+I*g,z)}}}else for(let{piece:_,pivot:S}of m)_.position.copy(S),_.rotation.set(0,0,0),_.scale.setScalar(1)}}function Y0(s){let e=new Ne;e.name="Kitchen chaos",s.add(e);let t=qM(e),n=[W0(e,[j0(e,0),j0(e,1)],t.dot),...GM.map(r=>XM(e,r,t)),...WM.map((r,a)=>jM(e,r,a,t))];function i(r,a=1){t.mesh.count=0;for(let o of n)o(r,a);t.mesh.instanceMatrix.needsUpdate=!0,t.mesh.instanceColor&&(t.mesh.instanceColor.needsUpdate=!0)}return i(0),{draw:i,dispose(){e.removeFromParent(),e.traverse(r=>{r.isInstancedMesh&&r.dispose(),r.isMesh&&(r.material.dispose(),r.geometry.dispose())})}}}var Lf=19.6,Df=Math.PI*2,_i=me.smootherstep,Mn=(s,e,t)=>new C(s,e,t),Co=Mn(0,1,0),Po=Mn(0,0,1);function KM(s){if(!s)return[.35,.991,-1.53,.098,!1];let e=s-1,t=Math.floor(e/10),n=Math.sin(s*5.31),i=Math.cos(s*3.727),r=.106+.024*Math.sin(s*22.7);switch(e%10){case 0:case 3:case 6:case 8:case 9:{let a=(t*3+[0,3,6,8,9].indexOf(e%10)*3)%8,o=[-1.22,-.81,-.45,-.04,.34,.82,1.3,1.92][a],c=a===4||a===5?1.93:1.73;return[o+n*.085,c+(.5+.49*i)*(2.22-c),-1.615,r,!0]}case 1:case 7:return[-1.92+.205*n,(e%10===1?1.14:1.71)+.197*i,-1.165,r,!0];case 2:return t%2?[-1.1+.101*i,1.071+n*.04,-1.466,.067,!0]:[-1.81+.19*n,1.4+.12*i,-1.165,.089,!0];case 4:return t%2?[1.132+.071*i,.901,-1.42-.051*t,.066,!1]:[.078+.658*i,.001,-.64+.21*n,r,!1];case 5:return t%2?[-.607+.45*(n+.32),.901,.598+i*.023,.071,!1]:[.497,.901,.3+.18*i,.067,!1]}}function YM(){let s=[];function e(c,l,h,u,f,d,m){s.push({area:c,target:l,origin:h,start:u-f,end:u,size:d,wall:m!==void 0,edge:m})}let t=[-1.21,-.83,-.44,-.05,.36,.8,1.33,1.95],n=[-1.28,-1.02,-.77,-.48,-.23,.025,1.17,1.51];for(let c=0;c<16;c++){let l=c*5%8,h=c<8,u=l===4||l===5,f=t[l]+.075*Math.sin(c*4),d=(h?2.25:u?1.94:1.72)+.027*Math.sin(3.8*c),m=7.24+c*.265+.045*Math.sin(c*7);e("upper",Mn(f,d,-1.615),Mn(c%2?-1.83:1.69,1.42+.19*Math.cos(c),1.85),m,.56+.043*Math.sin(c),.088,u?1.79:1.57);let x=n[(l+2)%8]+.048*Math.sin(c*9.1);e("lower",Mn(x,(h?.58:.32)+.085*Math.cos(c*5),-1.35),Mn(x+.55*Math.sin(c),1.16,-.36),m+.13,.405,.086+.012*Math.sin(c*5),.13)}let i=[[1.85,-.2],[2.08,-.59],[1.95,-.31],[1.86,-.52],[2.06,-.23],[1.91,-.635],[1.85,-.37],[2.077,-.355],[2.04,-.649],[1.94,-.425]],r=[[1.85,-.85],[2.076,-1.09],[1.919,-1.135],[2.056,-.81],[1.81,-1.021],[1.972,-.966],[1.928,-.826],[2.133,-.93]];for(let c=0;c<18;c++){let l=c%2===0||c===17,h=Math.floor(c/2),[u,f]=l?i[c===17?9:h]:r[h],d=13.93+c*.078+.022*Math.sin(5*c);e(l?"basin":"drainboard",Mn(u,l?.706:.905,f),Mn(1.36+.33*Math.sin(c*2),2.56,f+.14*Math.cos(c*5)),d,l?.546:.515,(l?.061:.07)+.008*Math.sin(3.67*c))}let a=[[-1.045,.939,.39],[.485,.9,.425],[-.3,.9,.598],[.095,.9,.114],[-.585,.938,.236],[.308,.9,.304],[-.825,.945,.43],[-.14,.938,.38],[.445,.9,.047],[-.55,.9,.59],[.084,.9,.375],[-.383,.94,.291],[-1.035,.939,.5],[.443,.9,.589],[-.149,.938,.164],[.214,.9,.032],[-.588,.938,.411],[-.018,.9,.577]];for(let[c,l]of a.entries()){let h=Mn(...l);e("worktop",h,Mn(h.x+.45*Math.sin(c*5),2.57,h.z+.34*Math.cos(c*4)),16.02+c*.064,.526,.065+.008*Math.cos(c))}let o=[[-.872,.627],[-.171,.362],[.369,.565],[-.583,.44],[-1.035,.408],[-.038,.635],[.21,.302],[-.446,.575],[-.892,.337],[-.146,.561],[-.477,.239],[.439,.357]];for(let[c,[l,h]]of o.entries())e("island",Mn(l,h,.682),Mn(l+.45*Math.sin(c),.66,2.03),17.04+c*.09+.022*Math.sin(c*5),.32,.08+.014*Math.cos(c*1.52),.135);return s}function JM(){return Array.from({length:80},(s,e)=>{let[t,n,i,r,a]=KM(e),o=Math.floor((e-8)/24),c=(e-8)%24,l=e===0?.34:1.56+(e-1)*.125;e>=8&&(l=[2.55,4.65,6.32][o]+c*[.067,.047,.031][o]);let h=e===0?.95:.68+.075*Math.sin(e*3.76);return a&&(h-=.11),n<.1&&(h=.91),{index:e===0?7:e<8?e-1:56-o*24+c*7%24,start:l,end:l+h,target:Mn(t,n,i),size:r,wall:a}}).concat(YM())}function ZM(s){let e=[],t=[[],[],[]],n=[];if(s.traverse(i=>{if(!i.isMesh)return;let r=i.userData.name??i.name,[a,o]=r.split(".");a==="Egg"?e[Number(o||0)]=i:/^(Carton (cup|peak|lip)|Tray label|FARM FRESH +\/ +24)$/.test(a)?t[Math.round((i.position.y-.916)/.067)].push(i):(a==="Plate"||a==="Glazed rim")&&n.push(i)}),e.filter(Boolean).length!==80||t.some(i=>i.length!==45))throw new Error("Build the Basic kitchen GLB with all 80 individual eggs and three trays.");return{eggs:e,trays:t,focus:n.concat(e,...t)}}function $M(){let s=new bt(1,48,8,0,Df,0,Math.PI/2),e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getZ(t),r=Math.atan2(n,i),a=1+(.125*Math.cos(5*r)+.086*Math.sin(8*r)+.07*Math.cos(11*r))*(n*n+i*i);e.setXYZ(t,n*a,e.getY(t),i*a)}return s.computeVertexNormals(),s}function J0(s,e=ZM(s)){let{eggs:t,trays:n,focus:i}=e,r=new Ne;r.name="Egg storm",s.add(r);let a=Y0(s),o=JM(),c=[...t,...n.flat()].map(I=>({mesh:I,position:I.position.clone(),rotation:I.quaternion.clone(),scale:I.scale.clone()})),l=n.map(I=>I.map(F=>c.find(N=>N.mesh===F))),h=[],u=new $e;function f(I,F,N){let L=new At({color:F,roughness:.32,side:xt}),P=new rt(I,L,N);return P.frustumCulled=!1,P.instanceMatrix.setUsage(yt),P.count=0,r.add(P),h.push(P),(z,W,G,H=G,q=G)=>{u.position.copy(z),u.quaternion.copy(W),u.scale.set(G,H,q),u.updateMatrix(),P.setMatrixAt(P.count++,u.matrix)}}let d=new bt(1,16,10),m=f($M(),16774871,o.length),x=f(d,16752640,o.length),g=f(d,16757010,o.length*2),p=f(new bt(1,7,5),16773052,o.length*6),y=f(new bt(1,8,5),16755968,o.length*6),b=f(new Ka(1),13600343,o.length*6),_=f((e.shell??t[0].geometry).clone().center(),15380855,o.length-t.length),S=new Rt,M=new Rt,w=new Rt,T=new C,E=Mn(0,.029,0),v=c.slice(0,80).map(I=>E.clone().applyQuaternion(I.rotation).add(I.position));function A(I,F,N){let{index:L,start:P,end:z,target:W,wall:G}=F,H=(N-P)/(z-P);if(F.origin){let j=(1.69+.22*Math.sin(I*11))*_i(H,0,.12);T.lerpVectors(F.origin,W,H),T.y+=4.905*(z-P)**2*H*(1-H),T.addScaledVector(G?Po:Co,.026*j*H),w.setFromAxisAngle(Po,I*2.4+H*Df*1.31),_(T,w,j);return}let{mesh:q,rotation:ne}=c[L];T.copy(v[L]).lerp(W,H*_i(H,0,.19)),T.y+=4.9*(z-P)**2*H*(1-H);let he=1+(I?.82:.48)*_i(H,.09,.35);T.addScaledVector(G?Po:Co,.026*he*H),q.quaternion.copy(ne),q.rotateZ(H*(I%2?-1:1)*Df*1.6),q.rotateX(H*5),q.scale.setScalar(he),q.position.copy(T).sub(u.position.copy(E).multiplyScalar(he).applyQuaternion(q.quaternion))}function U(I,F,N,L){let{target:P,size:z,wall:W}=F,G=W?Po:Co,H=z*(_i(N,0,.1)*1.16-.16*_i(N,.1,.25))*L;if(H<=0)return;let q=.001+I*26e-6,ne=(ue,ce,we)=>W?T.set(P.x+ue,P.y+we,P.z+q+ce):T.set(P.x+ue,P.y+q+ce,P.z+we);M.setFromUnitVectors(Co,G).multiply(w.setFromAxisAngle(Co,I*2.4)),m(ne(0,0,0),M,H,H*.076,H*.87);let he=F.edge??(P.z<-1.8?.91:P.z<-1.6?P.x>.14&&P.x<1.02?1.79:1.57:P.z<-1.3?.97:.75),j=W?Math.min(P.y-he,.24+.16*Math.sin(I))*_i(N,.12,1.55)*L:0;W&&j>0&&(g(ne(0,.003,-j/2),S,H*.105,j/2,H*.056),g(ne(0,.003,-j),S,H*.123,H*.16,H*.092));let Y=Math.sin(32*N)*Math.exp(-N*6)*.2,oe=H*.416;x(ne(0,oe*.19,-j*.18),M,oe,oe*(.59+Y),oe);for(let ue=0;ue<6;ue++){let ce=I*2.4+ue*2.399,we=H*(1.02+.49*Math.sin(ce*7)**2),De=we*Math.cos(ce),Se=we*Math.sin(ce),K=H*(.055+.093*Math.sin(4*ce)**2);ne(De,0,Se),p(T,S,K);let D=N/(.4*(.8+.2*Math.sin(ce)));if(D>=1)continue;let J=(1-D*D)*H,ie=4*D*(1-D),Z=D*2.42;y(ne(De*Z,H*ie*2.55,Se*Z),S,J*.112,J*.15,J*.112),w.setFromAxisAngle(Po,ce+D*8),b(ne(Se*Z,H*ie*2.06,De*Z),w,J*.153,J*.093,J*.063)}}function O(){for(let{mesh:I,position:F,rotation:N,scale:L}of c)I.visible=!0,I.position.copy(F),I.quaternion.copy(N),I.scale.copy(L);r.visible=!1}return O(),{focus:i,shots:o,draw(I){if(O(),I<=0||I>=Lf)return a.draw(0);r.visible=!0;let F=1-_i(I,18.23,19.02);a.draw(I,F);for(let N of h)N.count=0;for(let[N,L]of o.entries())if(!(I<L.start))if(I<L.end)A(N,L,I);else{if(!L.origin){let P=t[L.index];P.visible=I>18.83,P.scale.setScalar(_i(I,18.83,19.48))}U(N,L,I-L.end,F)}for(let N=0;N<3;N++){let L=I-[4.19,5.9,7.23][N];if(L<0)continue;let P=_i(L,0,.38),z=Math.min(1,Math.max(0,(L-.23)/.423)**2);for(let{mesh:W,position:G}of l[2-N]){if(I>18.82){W.scale.setScalar(_i(I,18.82,19.18));continue}W.position.set(G.x+.75*P,G.y+.088*Math.sin(P*Math.PI)-(.9+(2-N)*.067)*z,G.z+(N-1)*.32*P),W.scale.setScalar(F)}}for(let N of h)N.instanceMatrix.needsUpdate=!0},reset(){O(),a.draw(0)},dispose(){O(),r.removeFromParent(),a.dispose();for(let I of h)I.dispose(),I.material.dispose();for(let I of new Set(h.map(F=>F.geometry)))I.dispose()}}}var Io="Apricot Villa \xB7 ",Ff=80,Ql=10,Z0={prefix:Io,install:QM,props:[{name:"Egg station",action:"crack an egg",label:"Eggs fly, dishes shatter and both pots boil over.",audio:"eggStormUrl",animate:eE}]};function QM(s){let e=new Map;s.traverse(h=>e.set(h.userData.name,h));let t=e.get(Io+"Eggs"),n=e.get(Io+"Plate"),i=[0,1,2].map(h=>e.get(Io+"Tray "+h));if(!n||i.some(h=>!h)||t?.userData.kitchenPose?.length!==4||t.userData.eggPoses?.length!==Ff*Ql)return;let[r,a,o,c]=t.userData.kitchenPose,l=new Ne;l.userData.name=Io+"Egg station",l.position.set(r,a,o),l.rotation.y=c,s.add(l),l.attach(t),l.attach(n);for(let h of i){let u=new Ne;l.add(u),new lt().setFromObject(h).getCenter(u.position),l.worldToLocal(u.position),u.attach(h)}}function eE({node:s}){let[e,,...t]=s.children,n=e.userData.eggPoses,i=[[0,0],[.003,0],[.012,.003],[.021,.012],[.023,.023],[.021,.036],[.016,.048],[.01,.056],[.003,.059],[0,.059]],r=new kn(i.map(([u,f])=>new pe(u,f)),12),a=new rt(r,new At({roughness:.55}),Ff);a.frustumCulled=!1,a.instanceMatrix.setUsage(yt);let o=Array.from({length:Ff},(u,f)=>{let d=new $e;return d.position.fromArray(n,Ql*f),d.quaternion.fromArray(n,Ql*f+3),d}),c=o.map((u,f)=>new Ae().fromArray(n,Ql*f+7)),l=new Ne;s.add(l),l.add(a),e.visible=!1;let h=J0(l,{eggs:o,trays:t.map(u=>[u]),shell:r});return{draw(u,f){h.draw(Number.isFinite(f)?f:u*Lf),a.count=0,o.forEach((d,m)=>{d.visible&&(d.updateMatrix(),a.setMatrixAt(a.count,d.matrix),a.setColorAt(a.count++,c[m]))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},finish(){h.dispose(),e.visible=!0,l.removeFromParent(),a.dispose(),r.dispose(),a.material.dispose()}}}var eg="Just One More Slice \xB7 ",tE=me.degToRad(12),Lo=512,Do=3.3,$r=18.56,tg=.252,Uf=1.052,nE=1.01066,$0=.9846,iE=new C(.686*.513,.985+.012*.513-Uf,.22*.513),ri=me.smoothstep,Q0=s=>me.clamp(s,0,1),eh=[],sE=Array.from({length:Lo},(s,e)=>{let t=0;for(let r=e,a=.5;r;r>>=1,a*=.5)t+=(r&1)*a*Math.PI;let n=eh.at(-1)??0;t+=Math.round((n-t)/Math.PI)*Math.PI,eh.push(t);let i=e%2===0?1:-1;return new ht(Math.cos(t)*i,-Math.sin(t)*i,tg,0)}),rE=[[.1748,-.0312],[.1407,-.0989],[.0939,-.1487],[.0237,-.1715],[-.0505,-.165],[-.1143,-.1343],[-.1605,-.0754],[-.1722,-.0082],[-.1605,.0642],[-.1228,.1275],[-.0585,.1645],[.0115,.1768],[.0839,.1512],[.1335,.1041],[.1726,.0399],[.0771,.0523],[.0919,-.0162],[.0515,-.0736],[-.0184,-.0909],[-.0769,-.0512],[-.0947,.0159],[-.0514,.0734],[.0194,.0955],[.0028,.0019]],aE=`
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
`,oE=`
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
`;function cE(s){if(s<=Do)return 0;if(s>=$r)return Lo;let e=(s-Do)/($r-Do);return 22*e+19*e*e+(Lo-41)*Math.expm1(7*e)/Math.expm1(7)}function lE(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function hE(s){let e=new Ne;e.visible=!1,s.add(e);let t=Math.PI*2,n=512,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=L=>L[Math.floor(i()*L.length)],a=(L,P)=>.012+.54*P+L*47%127*5e-4,o=[],c=[16762468,16768375,16572569,16757603,16765026,16095064],l=[13328681,15771492,10765598,15566922,16693092],h=[11936526,14038553,10099208,13118226],u=[...c,...l,...h,5341216],f=(L,P,z,W,G,H,q,ne,he,j)=>{let Y=L==="red"?1.054:1.021+i()*.022;o.push({kind:L,x:P,z,y:Y,birth:W,w:H,h:q,d:ne,angle:he,flight:j,spin:(i()-.5)*8,tint:new Ae(G),turn:(i()<.5?1:-1)*t*(1+Math.floor(i()*2)),bounce:.04+i()*.088})};for(let L=0;L<128;L++)for(let P=0;P<30;P++){let z=(L+i())*t/128,W=.246*Math.sqrt((P+i())/30),G=P%4===0,H=W>.211,q=G?.003+.009*i():.01+.013*i(),ne=r(G?u:H||i()<.22?l:c),he=G?1.25:1.05+i()*.82,j=G?.22+.392*i():.205+.24*i();f("crumb",Math.cos(z)*W,Math.sin(z)*W,a(L,W)+.015*i(),ne,q*he,q*(.64+.41*i()),q*(.72+.42*i()),-z,j)}for(let[L,P]of rE){let z=Math.atan2(P,L),W=Math.hypot(L,P),G=a(Math.floor((z+t)%t*128/t),W);for(let H=0;H<3;H++){let q=-z+H*t/3;f("red",L+.0149*Math.cos(q),P-.0149*Math.sin(q),G,r(h),.054,.006,.054,q,.38+i()*.18)}}let d=new Tr;d.moveTo(0,0),d.lineTo(.25,-.433),d.absarc(0,0,.5,-Math.PI/3,Math.PI/3,!1),d.closePath();let m=new Xa(d,{depth:1,bevelEnabled:!1,curveSegments:8});m.translate(-.276,0,-.5).rotateX(-Math.PI/2);let x=new ja(.55,0),g=L=>{let P=new C,z=new C,W=new C,G=L.attributes.position,H=0;for(let q=0;q<G.count;q+=3)P.fromBufferAttribute(G,q),z.fromBufferAttribute(G,q+1),W.fromBufferAttribute(G,q+2),H+=P.dot(z.cross(W));return Math.abs(H)/6},p=.00712957,y={red:g(m),crumb:g(x)},b=L=>o.reduce((P,z)=>P+(z.kind===L?y[L]*z.w*z.h*z.d:0),0),_=Math.cbrt((p-b("red"))/b("crumb"));for(let L of o)L.kind==="crumb"&&(L.w*=_,L.h*=_,L.d*=_),L.radius=Math.cbrt(y[L.kind]*L.w*L.h*L.d*3/(4*Math.PI)),L.half=L.kind==="red"?L.h*.5:L.h*.468;let S=new Map,M=(L,P)=>Math.floor(L/.04)+64*Math.floor(P/.04),w=[-65,-64,-63,-1,0,1,63,64,65],T=(L,P,z,W)=>{let G=W+z.half,H=M(L,P);for(let q of w){let ne=S.get(H+q);if(ne)for(let he of ne){let j=(z.radius+he.radius)*.99,Y=(he.ex-L)**2+(he.ez-P)**2;if(Y<j*j){let oe=he.base+(he.half+z.half)*Math.sqrt(1-Y/(j*j));oe>G&&(G=oe)}}}return G};o.sort((L,P)=>L.birth+L.flight-(P.birth+P.flight));for(let L of o){let P=L.w<.013,z=Math.atan2(L.z,L.x),W=.72+.35*Math.cos(3*z-.6)+.28*Math.sin(5*z),G=i()<W*(P?.49:L.kind==="red"?.18:.094),H=1/0,q=z+(i()-.5)*(G?.68:2.4),ne=G?.297+i()*.187:(.218+.018*Math.cos(3*q+.2)+.009*Math.sin(5*q))*i()**.69;for(let j=0;j<9;j++){let Y=q+(j?(i()-.5)*.7:0),oe=ne+(j?(i()-.5)*.09:0),ue=oe*Math.cos(Y),ce=oe*Math.sin(Y);if(G){let K=Math.min(.393/Math.max(.001,-Math.cos(Y)),.52/Math.max(.001,Math.cos(Y)),.36/Math.max(.001,-Math.sin(Y)),.329/Math.max(.001,Math.sin(Y))),D=.295+i()*(Math.min(K,.49)-.295);if(ue=Math.cos(Y)*D,ce=Math.sin(Y)*D,ue>.296&&ce>-.14&&ce<.16)continue}else if(oe>.249)continue;let we=G?$0:nE,De=T(ue,ce,L,we),Se=De+Math.abs(oe-ne)*.21+Math.abs(Y-q)*.014;Se<H&&(H=Se,L.ex=ue,L.ez=ce,L.ground=we,L.base=De)}Number.isFinite(H)||(L.ex=.29+i()*.075,L.ez=.19+i()*.1,L.ground=$0,L.base=T(L.ex,L.ez,L,L.ground));let he=M(L.ex,L.ez);S.has(he)||S.set(he,[]),S.get(he).push(L)}for(let L of o){let P=0,z=M(L.ex,L.ez);for(let W of w)for(let G of S.get(z+W)||[])G.base>L.base&&(G.ex-L.ex)**2+(G.ez-L.ez)**2<45e-5&&(P+=G.radius);L.shade=.98-.55*ri(P,0,.067)}let E=[],v={red:m,crumb:x},A=[m,x];for(let[L,P]of Object.entries(v)){let z=o.filter(H=>H.kind===L),W=new Ze({toneMapped:!1});A.push(W);let G=new rt(P,W,z.length);G.instanceMatrix.setUsage(yt),G.frustumCulled=!1,z.forEach((H,q)=>G.setColorAt(q,H.tint)),E.push({mesh:G,items:z}),e.add(G)}let U=new pn(.5,8).rotateX(-Math.PI/2),O=new Ze({color:7353109,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1});A.push(U,O);let I=new rt(U,O,o.length);I.frustumCulled=!1,I.instanceMatrix.setUsage(yt),e.add(I);let F=new $e,N=new Ae;return{update(L){if(e.visible=L>0,!e.visible)return;let P=0;for(let{mesh:z,items:W}of E){let G=0;for(let H of W){let q=L-H.birth;if(q<0)continue;let ne=Q0(q/H.flight),he=Q0((q-H.flight)/H.bounce),j=ne*.975+.025*(1-(1-he)**2),Y=H.x+(H.ex-H.x)*j,oe=H.z+(H.ez-H.z)*j,ue=ne<1?H.y+(H.base-H.y)*ne+4.905*q*(H.flight-q):H.base+4.905*H.bounce*H.bounce*he*(1-he);if(F.position.set(Y,ue,oe),F.rotation.set(H.turn*ne,H.angle+H.spin*(ne+.12*he),Math.sin(Math.PI*ne)*H.spin,"YXZ"),F.scale.set(H.w,H.h,H.d),F.updateMatrix(),z.setMatrixAt(G,F.matrix),z.setColorAt(G,N.copy(H.tint).multiplyScalar(1+(H.shade-1)*ri(ne,.82,1))),G++,ue-H.ground<.06){let ce=1.14*(1-ri(ue-H.ground,.012,.06));F.position.set(Y,H.ground+45e-5,oe),F.rotation.set(0,H.angle+H.spin*(ne+.12*he),0),F.scale.set(H.w*ce*(H.kind==="red"?.6:1),1,H.d*ce),F.updateMatrix(),I.setMatrixAt(P++,F.matrix)}}z.count=G,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0)}I.count=P,I.instanceMatrix.needsUpdate=!0},dispose(){e.removeFromParent();for(let L of A)L.dispose()}}}function uE(s,e){let t=s.node,n=lE(e,eg+"Cutter"),i=new lt().setFromObject(t),r=i.getCenter(new C),a=i.max.y-Uf,o=new Ne;o.position.set(r.x,a,r.z),o.rotation.y=tE,e.add(o),o.updateMatrixWorld(!0);let c=new C(0,Uf,0),l=c.clone().add(iE),h=o.matrixWorld.clone().invert(),u={breakup:{value:0},passCount:{value:0},activePass:{value:new ht},shopInverse:{value:h}},f=[],d=[];t.traverse(E=>{if(!E.isMesh)return;f.push([E,E.material]);let v=E.material.clone();v.onBeforeCompile=A=>{Object.assign(A.uniforms,u),A.vertexShader=`uniform mat4 shopInverse;
varying vec3 pizzaPoint;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
pizzaPoint = (shopInverse * modelMatrix * vec4(transformed, 1.0)).xyz;`),A.fragmentShader=aE+`varying vec3 pizzaPoint;
`+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if (brokenAway(pizzaPoint)) discard;
`+oE)},v.customProgramCacheKey=()=>"just-one-more-slice-512-v1",v.needsUpdate=!0,E.material=v,d.push(v)});let m=new Ne,x=new Ne;m.position.copy(l),o.add(m),m.add(x),o.updateMatrixWorld(!0);let g=n?.parent,p=n?.matrix.clone(),y=[],b=[],_=[],S=[...d];if(n){x.attach(n),n.traverse(E=>{if(!E.isMesh)return;b.push([E,E.material]);let v=E.material.clone();v.transparent=!0,E.material=v,E.renderOrder=20,y.push(v),S.push(v)});for(let E=1;E<=16;E++){let v=m.clone(!0),A=[];v.visible=!1,v.traverse(U=>{if(!U.isMesh)return;let O=new Ze({color:U.material.color??16777215,vertexColors:!!U.geometry?.attributes?.color,transparent:!0,depthWrite:!1,toneMapped:!1});U.material=O,U.renderOrder=18-E,A.push(O),S.push(O)}),o.add(v),_.push({copy:v,mats:A,lag:.016*(E/16)**1.2,alpha:.12*(1-E/20)})}}let M=hE(o),w=new C;function T(E,v,A){let U=cE(E),O=Math.floor(U),I=U-O,F=eh[Math.max(0,O-1)],N=eh[Math.min(O,Lo-1)],L=ri(I,0,.31),P=F+(N-F)*L,z=ri(I,O===0?0:.31,1),W=O%2===0?1:-1,G=ri(E,2.48,Do),H=ri(E,18.72,19.52),q=G*(1-H),ne=.119*(Math.sin(G*Math.PI)+Math.sin(H*Math.PI)),he=Math.abs(1-2*z),j=.037-.012*ri(he,.93,1),Y=O===0?0:.064*Math.sin(Math.PI*L);return v.position.copy(l).lerp(c,q),v.position.y+=q*(j+Y)+ne,v.rotation.y=P-H*Math.atan2(Math.sin(P),Math.cos(P)),A.rotation.x=Math.PI*.5*q,A.position.x=tg*W*(1-2*z)*q,U}return{draw(E,v){let A=Number.isFinite(v)?v:E>=.65?$r+1.5:0,U=Math.max(0,A-$r);u.breakup.value=U,M.update(U);let O=T(A,m,x),I=Math.floor(O),F=1-ri(A,$r,$r+.02),N=ri(A,6,13)*F,L=ri(A,13,17)*F;for(let z of y)z.opacity=1-.5*L;for(let{copy:z,mats:W,lag:G,alpha:H}of _)if(z.visible=N>0,!!z.visible){T(A-G,z,z.children[0]);for(let q of W)q.opacity=N*H*(1+.35*L)}let P=I<Lo&&A>=Do&&(I===0||O-I>=.31);if(u.passCount.value=I+(P?1:0),u.activePass.value.set(0,0,0,P?1:0),P){o.updateMatrixWorld(!0),x.getWorldPosition(w).applyMatrix4(h);let z=sE[I];u.activePass.value.set(z.x,z.y,w.x*z.x+w.z*z.y,1)}return!Number.isFinite(v)},finish(){for(let[E,v]of f)E.material=v,v.needsUpdate=!0;for(let[E,v]of b)E.material=v,E.renderOrder=0;n&&g&&(g.add(n),n.matrix.copy(p),n.matrix.decompose(n.position,n.quaternion,n.scale)),M.dispose(),o.removeFromParent();for(let E of S)E.dispose()}}}var ng={prefix:eg,props:[{name:"Pizza",action:"slice the pizza",audio:"justOneMoreSliceUrl",label:"Just one more slice!",animate:uE}]};var Of="Immeasurable Chicken \xB7 ",Xs=me.degToRad(-30),Qr=me.smoothstep;function fE(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function dE(s,e){let t=[];return s.traverse(n=>{let i=n.userData.name;(i===e||typeof i=="string"&&i.startsWith(e+" \xB7 "))&&t.push(n)}),t}function ig(s,e){let t=Math.cos(-e),n=Math.sin(-e),i=new lt,r=new C;for(let a of s)a.updateWorldMatrix(!0,!0),a.traverse(o=>{let c=o.isMesh&&o.geometry?.attributes?.position;if(c)for(let l=0;l<c.count;l++){r.fromBufferAttribute(c,l).applyMatrix4(o.matrixWorld);let h=r.x*t+r.z*n,u=-r.x*n+r.z*t;i.expandByPoint(r.set(h,r.y,u))}});return i}function Nf(s,e,t,n){let i=Math.cos(n),r=Math.sin(n);return new C(s*i+t*r,e,-s*r+t*i)}var sg={prefix:Of,props:[{name:"Box",movingPart:"Box lid",action:"open the box",audio:"immeasurableChickenUrl",label:"My disappointment is immeasurable, and my day is ruined.",durationMs:5620,animate:pE}]};function pE({pivot:s,origin:e},t){let n=ig([s],Xs),i=Nf((n.min.x+n.max.x)*.5,n.min.y,n.max.z,Xs),r=new Ne;r.name="Box lid hinge",r.rotation.order="YXZ",r.rotation.y=Xs,r.position.copy(i),t.add(r),r.attach(s);let a=fE(t,Of+"Shrimp and biscuit"),o=a?a.position.y:0,c=dE(t,Of+"Scorecard"),l=null;if(c.length){let b=ig(c,Xs);l=new Ne,l.name="Scorecard pivot",l.rotation.order="YXZ",l.rotation.y=Xs,l.position.copy(Nf((b.min.x+b.max.x)*.5,b.min.y,b.min.z,Xs)),t.add(l);for(let _ of c)l.attach(_)}let h=new bt(.011,8,6),u=new Ze({color:16049080,transparent:!0,opacity:0,depthWrite:!1}),f=14,d=new rt(h,u,f);d.name="Biscuit dust",t.add(d);let m=new An(.11,.34,1.35,20,1,!0),x=new Ze({color:16773314,transparent:!0,opacity:0,depthWrite:!1,side:xt}),g=new Be(m,x);g.name="Solemn spotlight",g.position.set(e.x,e.y+.72,e.z),t.add(g);let p=new $e,y=Nf((n.min.x+n.max.x)*.5,n.min.y+.03,(n.min.z+n.max.z)*.5,Xs);return{draw(b,_){let S=Number.isFinite(_)?_:b*5.62,M=Qr(S,.05,.75)*(1-Qr(S,5.1,5.58));if(r.rotation.x=M*me.degToRad(108),a){let E=Qr(S,.4,1.05)*(1-Qr(S,4.95,5.45));a.position.y=o+.024*E}if(l){let E=Qr(S,2.85,3.45)*(1-Qr(S,5.05,5.55));l.rotation.x=-E*me.degToRad(74)}let w=me.clamp((S-.3)/1.8,0,1),T=w>0&&w<1&&Number.isFinite(_);if(d.visible=T,T){u.opacity=.55*Math.sin(Math.PI*w);for(let E=0;E<f;E++){let v=E*2.39996,A=.03+.14*w*(.6+.4*(E%4/3)),U=.02+.24*w*(.7+.3*(E%3/2));p.position.set(y.x+Math.cos(v)*A,y.y+U,y.z+Math.sin(v)*A),p.scale.setScalar(.55+.9*w),p.updateMatrix(),d.setMatrixAt(E,p.matrix)}d.instanceMatrix.needsUpdate=!0}x.opacity=.095*M},finish(){if(r.rotation.x=0,t.attach(s),r.removeFromParent(),a&&(a.position.y=o),l){l.rotation.x=0;for(let b of c)t.attach(b);l.removeFromParent()}d.removeFromParent(),h.dispose(),u.dispose(),g.removeFromParent(),m.dispose(),x.dispose()}}}var mE={"ham-cheese":O0,"french-alliums":k0,ninos:H0,"apricot-villa":Z0,"just-one-more-slice":ng,"immeasurable-chicken":sg},rg=3.5;function ag(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function th(s){let e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function gE(s,e,t){let n=new Ne;return n.position.copy(t),s.add(n),n.attach(e),n}function og(s,[e,t],n,i,r,a){let o=mE[s];if(!o||!i.surface)return;let{prefix:c,props:l}=o,{tour:h}=i,u=h.querySelector("#explore-reaction-status");o.install?.(t);let f=th(t);e.traverse(b=>{b.userData.name?.startsWith(c)&&f.push(...th(b))});let d=[];for(let b of l){let _=ag(t,c+b.name);if(!_||b.audio&&!h.dataset[b.audio])continue;let S=new lt().setFromObject(_),M={...b,node:_,bounds:S,meshes:th(_)};if(b.movingPart){let w=b.movingPart===b.name?_:ag(t,c+b.movingPart);if(w){let T=w===_?S:new lt().setFromObject(w);M.origin=T.getCenter(new C),M.origin.y=T.min.y,M.pivot=gE(t,w,M.origin),M.movingMeshes=w===_?M.meshes:th(w),w!==_&&(M.meshes.push(...M.movingMeshes),M.bounds.union(T))}}d.push(M)}if(!d.length)return;let m=!1,x;function g(b,_){if(x||!m||document.hidden||!t.visible||!d.some(M=>M.bounds.distanceToPoint(n.position)<=rg)||(b.setFromCamera(_,n),!d.some(M=>b.ray.intersectsBox(M.bounds))))return;b.far=rg;let S=b.intersectObjects(f,!1)[0];if(S)return d.find(M=>M.meshes.includes(S.object))}function p(){if(!x)return;let{animation:b,audio:_,frame:S,timer:M}=x;x=null,S!=null&&cancelAnimationFrame(S),M!=null&&clearTimeout(M),_&&(_.onerror=_.onended=_.onplaying=null,_.pause(),_.removeAttribute("src"),_.load()),u&&(u.textContent=""),b?.finish(),t.updateMatrixWorld(),i.cancel(),i.refresh(!1),a()}function y(b){if(x)return;let _={};x=_;let S=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){if(x!==_||_.started)return;_.started=!0,u&&(u.textContent=b.label);let T=b.animate(b,t,n);if(_.animation=T,!T)return;if(S){T.draw(.65,1/0),a();return}let E=performance.now();function v(){if(_!==x)return;let{audio:A}=_,U=A?A.currentTime/(A.duration||1):(performance.now()-E)/b.durationMs,O=T.draw(Math.min(U,1),A?.currentTime);a(),_.frame=O?null:requestAnimationFrame(v)}v()}if(!b.audio){_.timer=setTimeout(p,b.durationMs),M();return}let w=new Audio;_.audio=w,w.volume=.35,w.onplaying=M,w.onended=p,w.onerror=()=>{x===_&&p()},w.src=h.dataset[b.audio],w.play().catch(w.onerror)}return i.register(g,y),document.addEventListener("visibilitychange",()=>{document.hidden&&p()},{signal:r}),r.addEventListener("abort",p,{once:!0}),{update(b){let _=(b?.[0]??0)>=.999&&d.some(S=>S.bounds.distanceToPoint(n.position)<=6);_!==m&&(m=_,_||p())}}}var kf=3.5,Bf=.13,zf=new lt(new C(19.22,.69,75.86),new C(20.55,.97,76.44));function xE(s,e){let{index:t,attributes:{position:n}}=s.geometry,i=Array.from({length:n.count},(c,l)=>l);function r(c){for(;i[c]!==c;)c=i[c];return c}for(let c=0;c<t.count;c+=3){let l=r(t.getX(c));i[r(t.getX(c+1))]=l,i[r(t.getX(c+2))]=l}let a=new Map,o=new C;for(let c=0;c<n.count;c++){let l=r(c);a.has(l)||a.set(l,new lt),a.get(l).expandByPoint(o.fromBufferAttribute(n,c).applyMatrix4(s.matrixWorld))}return Array.from(a.values(),c=>{let l=c.getCenter(new C),h=c.max.y-c.min.y,u=c.clone().expandByScalar(.002);return u.min.y-=h*.35,u.max.y+=h*.94,{center:l,action:"find the lamb sauce",meshes:e,regions:[u]}})}function cg(s,e,t,n){let{tour:i,surface:r}=t,a=i?.dataset.lambSauceUrl;if(!r||!a)return;let o=[],c=[],l={action:"check the order",meshes:[],regions:[zf]},h;for(let S of s)S.traverse(M=>{let w=M.userData.name;!M.isMesh||!w?.startsWith("The Sauce \xB7 ")||(w==="The Sauce \xB7 Printed labels"&&(h=M),(w==="The Sauce \xB7 Printed labels"||w==="The Sauce \xB7 House sauce")&&c.push(M),w==="The Sauce \xB7 Service plates"&&l.meshes.push(M),M.userData.walkable&&o.push(M))});if(!h)return;let u=new C,f=new lt().setFromObject(h).union(zf),d=xE(h,c),m,x=!1,g=null,p=0;function y(S,M){if(!x||g||performance.now()<p||document.hidden||f.distanceToPoint(e.position)>kf)return!1;S.setFromCamera(M,e);let w=S.ray,T=w.intersectBox(zf,u)?u.distanceTo(e.position):1/0,E=l,v=1/0;for(let A of d){let U=A.center.distanceTo(e.position);if(U>kf||U>T+Bf)continue;let O=w.distanceSqToPoint(A.center);O>Bf**2||Math.abs(U-T)<Bf&&O>=v||(T=U,v=O,E=A)}if(T>kf)return!1;if(S.far=T-.05,!S.intersectObjects(o,!1).length)return E}function b(){if(t.cancel(),!g)return;let S=g;g=null,S.onended=S.onerror=null,S.pause(),S.removeAttribute("src"),S.load(),t.refresh(),x&&!n.aborted&&p>performance.now()&&(m=setTimeout(()=>t.refresh(),p-performance.now()+1))}function _(){if(g||performance.now()<p)return;clearTimeout(m);let S=new Audio;g=S,S.volume=.35,S.onended=b;let M=()=>{g===S&&b()};S.onerror=M,S.src=a,S.play().then(()=>{g===S&&(p=performance.now()+3e3)},M)}return t.register(y,_),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},{signal:n}),n.addEventListener("abort",()=>{clearTimeout(m),b()},{once:!0}),{update(S){let M=(S?.[0]??0)>=.999;!M&&x&&clearTimeout(m),x=M,!M&&g&&b()}}}function bE(s,e,t){let{position:[n,,i],yaw:r,halfSize:[a,o]}=s.walk.stops[e],{id:c}=s.stops[e],{door:l,entry:h}=t.userData,u=Math.sign(l),f=Math.cos(r),d=Math.sin(r),m=t.getObjectByName(c+"-walls"),x=t.getObjectByName(c+"-roof");for(let g of t.children)g.material.toneMapped=!1;return{root:t,update(g,p,y){let b={library:.34,bedroom:.32,bakery:.24,"corporate-office":.065}[c]??.12,_=e===0&&p>0?p/.58:Math.abs(g-e)/b,S=me.smoothstep(_,.13,.64),M=me.smoothstep(_,.56,.98);m.scale.y=me.lerp(S,1,y),m.visible=m.scale.y>0,x.scale.setScalar(me.lerp(M,1,y)),x.visible=x.scale.x>0},blocks(g,p,y){let b=(g-n)*f-(p-i)*d,_=(g-n)*d+(p-i)*f,S=y+.16;return Math.abs(b-u*a)<S&&Math.abs(_)<o+S||Math.abs(_-o)<S&&Math.abs(b-l)>h-S&&Math.abs(b)<a+S}}}function lg(s,e,t){let n=t.children.map(i=>{let r=s.stops.findIndex(a=>a.id===i.name);return bE(s,r,i)});return{root:t,update(i,r,a){for(let o of n)o.update(i,r,a)},gap(i,r,a,o,c){return n.some(l=>l.blocks(i,r,c))?null:e.gap(i,r,a,o,c)}}}var yE={id:"stock-pot",minX:85.75,maxX:94.375,minZ:-45.5,maxZ:-33,foundation:1.095},nh=[{id:"unmelted",minX:-25.25,maxX:-12,minZ:25,maxZ:33.25},{id:"chilli-jam",minX:25.75,maxX:34.25,minZ:19.5,maxZ:29},yE,{id:"sauce",minX:11.75,maxX:28.25,minZ:60,maxZ:90,floors:[{minX:18.25,maxX:21.75,minZ:61.5,maxZ:63.75,level:-.62},{minX:17.36,maxX:22.64,minZ:63.75,maxZ:66.4,level:-.38},{minX:13,maxX:27,minZ:66.4,maxZ:87.2,level:-.365}]},{id:"ham-cheese",minX:10.75,maxX:20,minZ:-89.25,maxZ:-79.5},{id:"french-alliums",minX:38.75,maxX:48.75,minZ:-8.75,maxZ:.25},{id:"ninos",minX:34.75,maxX:46.75,minZ:49.75,maxZ:62},{id:"apricot-villa",minX:-34,maxX:-19,minZ:62,maxZ:76},{id:"just-one-more-slice",minX:70.5,maxX:83,minZ:-57.25,maxZ:-43.25},{id:"immeasurable-chicken",minX:74.25,maxX:87.75,minZ:-31.25,maxZ:-16.75}];function hg(s,e,t){let n=nh.filter(l=>s?.[l.id]).map(l=>({bounds:l,root:null,loading:!1,retryAt:0,distance:1/0})),i=!1,r=!1,a=null;function o(){i&&a===null&&n.some(l=>!l.root&&!l.loading&&!l.retryAt)&&(a=setTimeout(()=>{a=null,c()},300))}function c(){if(!i)return;let l=n.filter(m=>m.loading).length,h=n[0],u=r&&h?.distance<25&&!h.root&&!h.loading;if(l>=(u?2:1))return;let f=n.find(m=>!m.root&&!m.loading&&!m.retryAt);if(!f||l&&f!==h)return;let{id:d}=f.bounds;f.loading=!0,e(s[d],!u,d).then(m=>{f.root=m,m.visible=f.distance<50,i&&m.visible&&t()},m=>{m.name==="AbortError"&&!i||(f.retryAt=performance.now()+15e3,console.warn("Could not load interior",d,m))}).finally(()=>{f.loading=!1,o()})}return{update({x:l,z:h},u){r=u;for(let f of n){let{minX:d,maxX:m,minZ:x,maxZ:g}=f.bounds;f.distance=Math.hypot(Math.max(d-l,l-m,0),Math.max(x-h,h-g,0)),f.root&&(f.root.visible=f.distance<50),r&&f.distance<50&&f.retryAt&&performance.now()>=f.retryAt&&(f.retryAt=0)}return n.sort((f,d)=>f.distance-d.distance),i||(i=!0,o()),r&&n[0]?.distance<50&&c(),n.some(f=>f.loading&&f.distance<50)},pause(){i=!1,clearTimeout(a),a=null}}}var fg=1.65,ug=([s,,e])=>new pe(s,e);function _E(s,e=Fl(s.walk.outline)){let t=s.walk.entrances.map(({threshold:i,end:r,width:a,depth:o},c)=>{let l=ug(r),h=l.clone().sub(ug(i)).normalize(),u=new pe(h.y,-h.x),f=l.clone().addScaledVector(h,.1-o/2),{position:d,yaw:m,halfSize:x,scale:g,width:p}=s.walk.stops[c];return{center:f,normal:h,tangent:u,width:a,depth:o,level:r[1]-.015,position:d,cos:Math.cos(m),sin:Math.sin(m),halfSize:x,scale:g,roomWidth:p,roomLevel:i[1]}});function n(i,r){let a=mo(s.walk,i,r),o=a+.19;for(let{center:f,tangent:d,normal:m,width:x,depth:g,level:p}of t){let y=i-f.x,b=r-f.y,_=Math.abs(y*d.x+b*d.y)-x/2,S=Math.abs(y*m.x+b*m.y)-g/2,M=Math.hypot(Math.max(0,_),Math.max(0,S));o=me.lerp(p,o,me.smoothstep(M,0,2))}let c=1;for(let{position:f,cos:d,sin:m,halfSize:x,roomLevel:g,scale:p,roomWidth:y}of t){let b=i-f[0],_=r-f[2],S=Math.max(0,Math.abs(d*b-m*_)-x[0]),M=Math.max(0,Math.abs(m*b+d*_)-x[1]),w=Math.hypot(S,M),T=1-me.smoothstep(w,0,y);c=Math.max(c,1+(p-1)*T),w<1.5&&(o=me.lerp(g,o,me.smoothstep(w,0,1.5)))}let l=1/0,h=a;for(let{minX:f,maxX:d,minZ:m,maxZ:x,foundation:g,floors:p}of nh){let y=Math.hypot(Math.max(f-i,i-d,0),Math.max(m-r,r-x,0));if(l=Math.min(l,y),!y&&g!=null&&(h=Math.max(h,g)),!y&&p)for(let b of p)i>=b.minX&&i<=b.maxX&&r>=b.minZ&&r<=b.maxZ&&(h=Math.max(h,b.level))}return c=me.lerp(1,c,me.smoothstep(l,0,4)),{floor:me.lerp(h,o,me.smoothstep(l,0,1)),eyeHeight:fg*c}}return{constrain:(i,r)=>e.constrain(i,r,is),sample:n}}function dg(s,e,t){let n=_E(s,e),i=wm(n,t,s.stops.map(c=>c.pose.eye)),r=null,a=0,o=0;return(c,l)=>{if(!l?.length){r=null,o=0;return}if(c.rotation.reorder("YXZ"),!r){if(r=i.spawn(c.position.x,c.position.z),!r)return;a=c.rotation.y}let[h,u,f,d,m,x=0,g=0,p=0,y=0]=l,b=a+u,_=Math.sin(b),S=Math.cos(b),{x:M,z:w}=r,{x:T,z:E,feet:v,height:A}=i.move(r,M+d*S-m*_,w-d*_-m*S,x,y);if(p===0)o=0;else if(g>0){let I=Math.hypot(T-M,E-w);o=(o+I/g)%1}let{eyeHeight:U}=n.sample(T,E),O=Math.sin(2*Math.PI*o)*p*(U/fg);c.position.lerp(new C(T,v+A-go+O,E),h),c.rotation.y+=h*Math.atan2(Math.sin(b-c.rotation.y),Math.cos(b-c.rotation.y)),c.rotation.x=me.lerp(c.rotation.x,f,h),c.fov=me.lerp(c.fov,65,h),c.view.offsetX*=1-h,c.view.offsetY*=1-h,c.updateProjectionMatrix(),c.updateMatrixWorld(!0)}}function pg(s){let e=new Set,t=new Set,n=new Set,i=new Set;s.traverse(r=>{if(r.isMesh){e.add(r.geometry),r.skeleton&&i.add(r.skeleton);for(let a of Array.isArray(r.material)?r.material:[r.material])t.add(a),Object.values(a).forEach(o=>{o?.isTexture&&n.add(o)})}}),i.forEach(r=>r.dispose()),n.forEach(r=>{r.dispose(),r.source?.data?.close?.()}),t.forEach(r=>r.dispose()),e.forEach(r=>r.dispose())}function vE(s,e,t){let n=new Bs().setMeshoptDecoder(po),i=new Bt(60,1,.08,650),r=new Nn,a=new Set,o,c,l=!1;async function h(m){let x=await fetch(m,{signal:AbortSignal.any([t,AbortSignal.timeout(6e4)])});if(!x.ok)throw Error("Chapter asset unavailable");return x}async function u(m){let x=Number(m.closest("article").dataset.panel),g=e[x],p=await(await h(g)).arrayBuffer();if(t.aborted)return;let{scene:y}=await n.parseAsync(p,new URL(".",new URL(g,document.baseURI)).href);try{if(t.aborted)return;y.traverse(M=>{if(M.isMesh)for(let w of[].concat(M.material))(w.isMeshBasicMaterial||w.transmission>0)&&(w.toneMapped=!1),Il(w)}),r.add(y);let b=Math.min(960,Math.ceil(m.clientWidth*(devicePixelRatio||1))),_=Math.round(b*945/1080);o.setSize(b,_,!1),Ll(i,c,x,b,_,[0,0,b,_]),o.render(r,i);let S=document.createElement("canvas");S.width=b,S.height=_,S.setAttribute("aria-hidden","true"),S.getContext("2d").drawImage(o.domElement,0,0),m.append(S)}finally{r.remove(y),pg(y)}}async function f(){if(!(l||document.hidden||!a.size||t.aborted)){l=!0;try{if(!o){if(c=await(await h(s.dataset.villageLayoutUrl)).json(),t.aborted)return;o=new kr({alpha:!0,antialias:!0,logarithmicDepthBuffer:!0}),o.toneMapping=Cr;let m=c.lighting;o.toneMappingExposure=2**m.exposure,r.add(new Ts(new Ae(...m.sky_color),"#869956",m.sky_strength));let x=new Ui(new Ae(...m.sun_color),m.sun_energy);x.position.fromArray(m.sun_direction_y_up),r.add(x)}for(;a.size&&!document.hidden&&!t.aborted;){let[m]=a;a.delete(m),d.unobserve(m);try{await u(m)}catch(x){t.aborted||console.warn("Using chapter poster",x)}}}catch(m){d.disconnect(),t.aborted||console.warn("Using About chapter posters",m)}finally{l=!1}}}let d=new IntersectionObserver(m=>{for(let{target:x,isIntersecting:g}of m)g?a.add(x):a.delete(x);f()},{rootMargin:"100px"});s.querySelectorAll(".story-panel figure").forEach(m=>d.observe(m)),document.addEventListener("visibilitychange",f,{signal:t}),t.addEventListener("abort",()=>{d.disconnect(),a.clear(),o?.dispose(),o?.forceContextLoss(),s.querySelectorAll(".story-panel figure canvas").forEach(m=>m.remove())},{once:!0})}function DT(s,e){let t=new kr({canvas:s,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});t.outputColorSpace=Vt,t.toneMapping=Cr,t.shadowMap.enabled=!1,t.transmissionResolutionScale=1,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=new Bt(60,1,.08,650),i=new Nn;i.background=new Ae("#c6e0ed"),i.fog=new Ta("#c6e0ed",100,300);let r=new Be(new bt(480,24,12),new gt({side:Gt,depthWrite:!1,toneMapped:!1,uniforms:{top:{value:new Ae("#70b6e1")},bottom:{value:new Ae("#e4edcf")}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 bottom;void main(){float h=smoothstep(-.05,.65,normalize(v).y);gl_FragColor=vec4(mix(bottom,top,h),1.);
#include <colorspace_fragment>
}`}));i.add(r);let a=!1,o=null,c=null,l=dm(t),h=new Set,u=new Set,f=new Map,d=new Set,m=()=>{s.dataset.loadedModels=String(f.size),s.dataset.previewModels=String(d.size),s.dispatchEvent(new Event("villageassetready"))};async function x(K,D=!1,J="auto"){if(a)throw new DOMException("Disposed","AbortError");let ie=new AbortController;h.add(ie);let Z=setTimeout(()=>ie.abort(),6e4);try{let ee=await fetch(K,{signal:ie.signal,priority:J});if(!ee.ok)throw Error("Village asset unavailable");return await(D?ee.json():ee.arrayBuffer())}finally{clearTimeout(Z),h.delete(ie)}}let g=new Bs().setMeshoptDecoder(po);function p(K){let D=new Set,J=new Set,ie=new Set;K.traverse(Z=>{Z.isInstancedMesh&&Z.dispose(),Z.geometry&&D.add(Z.geometry);for(let ee of Z.material?Array.isArray(Z.material)?Z.material:[Z.material]:[]){J.add(ee);for(let xe of Object.values(ee))xe?.isTexture&&!xe.isRenderTargetTexture&&ie.add(xe)}}),D.forEach(Z=>Z.dispose()),ie.forEach(Z=>{Z.source?.data?.close?.(),Z.dispose()}),J.forEach(Z=>Z.dispose())}let y,b,_,S,M,w,T,E,v,A,U=e.initialStop??0,O=xm(t),I=new AbortController,F=Tm(s,I.signal,L),N=Am(t,n,I.signal);function L(){if(a)return;t.render(i,n);let K=t.info.render.calls;return F.focus&&N(F.focus),K}let P=new Bs().setMeshoptDecoder(gm(po,I.signal));async function z(K,D,{preview:J=!1,streamed:ie=!1,background:Z=!1}={}){let ee=await x(D,!1,Z?"low":"auto");if(a)throw new DOMException("Disposed","AbortError");let xe=ie?P:g,{scene:ge}=await xe.parseAsync(ee,new URL(".",new URL(D,document.baseURI)).href);if(a)throw p(ge),new DOMException("Disposed","AbortError");u.add(ge);try{let B=new Set;ge.traverse(X=>{if(X.isMesh)for(let se of[].concat(X.material))B.add(se)});let R=()=>{for(let X of B)(X.isMeshBasicMaterial||X.transmission>0)&&(X.toneMapped=!1),J||(Il(X),l.apply(X))};if(ie?await O.prepare(ge,n,i,B,R):R(),a)throw new DOMException("Disposed","AbortError")}catch(B){throw u.delete(ge)&&p(ge),B}if(K==="exteriors"||K==="mascot")return ge;if(K===null)return ge.visible=!1,i.add(ge),ge;let de=f.get(K);i.add(ge),f.set(K,ge),J?d.add(K):d.delete(K),de&&(i.remove(de),u.delete(de),p(de)),s.dataset.residentModels=String(f.size-Number(f.has("world")))}async function W(K,D){if(D)try{await z(K,D,{preview:!0});return}catch(J){if(a)throw J}await z(K,K==="world"?e.world:e.models[K])}let G=[],H=hg(e.interiors,async(K,D,J)=>{let ie=await z(null,K,{streamed:!0,background:D});if(J==="sauce"&&!a)S=cg([f.get("world"),ie],n,F,I.signal),S?.update(v);else if(J==="chilli-jam"&&!a)M=T0([f.get("world"),ie],n,F,I.signal),M?.update(v);else if(J==="stock-pot"&&!a)T=L0([f.get("world"),ie],n,F,I.signal,L),T?.update(v);else if(J==="unmelted"&&!a)w=S0([f.get("world"),ie],n,F,I.signal,L),w?.update(v);else if(!a){let Z=og(J,[f.get("world"),ie],n,F,I.signal,L);Z&&(G.push(Z),Z.update(v))}return ie.updateMatrixWorld(),ie},()=>{F.refresh(!1),L()}),q=!1,ne=!1;async function he(){q=!0;try{let K=await x(e["oiia-cat"]),D=await g.parseAsync(K,new URL(".",new URL(e["oiia-cat"],document.baseURI)).href),J=D.scene.getObjectByName("Tabby"),ie=D.scenes.find(Z=>Z.name==="Chorus")?.getObjectByName("Dancer");if(a||!J?.isMesh||!J.geometry.hasAttribute("_part")){if(ie?.geometry.dispose(),p(D.scene),a)return;throw Error("Missing tabby mesh or pose data")}_=M0(i,n,F,E,L,r,J,ie?.geometry),_.update(v),F.refresh(!1),J.visible&&L()}catch(K){a||(ne=!0,console.warn("Village cat could not load",K))}finally{q=!1}}function j(K){v=K;for(let D of ce)D(K);_?.update(K),S?.update(K),M?.update(K),w?.update(K),T?.update(K);for(let D of G)D.update(K);F.refresh(!1)}function Y(){F.refresh(!1),L()}let oe=Rm(Y);function ue(K,D,J){let ie,Z=!1,ee=null;I.signal.addEventListener("abort",()=>clearTimeout(ee),{once:!0});async function xe(){Z=!0;try{let de=await z("mascot",e[K],{background:!0});if(a)return;ie=J(de,n,F,I.signal,oe,E),u.delete(de),u.add(ie.group),i.add(ie.group),ie.update(v),ie.group.visible&&Y()}catch(de){if(a)return;console.warn(K+" could not load",de),ie||(ee=setTimeout(()=>{ee=null,ge(v)},15e3))}finally{Z=!1}}function ge(de){e[K]&&de?.length&&!ie&&!Z&&n.position.distanceTo(D)<32&&ee===null&&xe(),ie?.update(de)}return ge}let ce=[ue("penguini",bf,t0),ue("waddle-on",Xr,s0),ue("falling-bread",jl,(...K)=>f0(o.walk,...K)),ue("cattatouille",Gl,$m),ue("pandacotta",Bl,qm),ue("terrimisu",Ol,zm),ue("owlfredo",Ul,Fm)],we=vm(),De=new Xe,Se={ready:null,draw(K,D,J,ie,Z=0,ee,xe){if(a||!A)return!1;(t.domElement.clientWidth!==D||t.domElement.clientHeight!==J||s.dataset.cssSize!==`${D},${J}`)&&(t.setSize(D,J,!1),s.dataset.cssSize=`${D},${J}`);let{backwards:ge,offset:de}=we(o,K);Ll(n,o,K,D,J,ie,ge,Z,ee,de),b(n,xe),y.update(K,Z,xe?.[0]??0);let B=H.update(n.position,!!xe?.length);xe?.length?e["oiia-cat"]&&!_&&!q&&!ne&&he():ne=!1,j(xe);let R=L(),X=A.update(K,ge,xe?.length?n.position:null),se=X&&!f.has(X.index)?X:null;O.update(!De.equals(n.matrixWorld),!!se,d.has(X?.index)||B),De.copy(n.matrixWorld),s.dataset.waitingRoom=se?String(se.index):"",s.dataset.roomFailed=String(se?.state==="failed"),s.dataset.progress=String(K),s.dataset.renderer="three-village",s.dataset.ready="true",s.dataset.calls=String(R),s.dataset.cameraEye=JSON.stringify(n.position.toArray()),s.dataset.projection=JSON.stringify(n.projectionMatrix.elements);let le=Math.round(K),te=[];for(let ve of o.stops[le].framing.extrema){let _e=new C(...ve).project(n);te.push([(_e.x+1)*D/2,(1-_e.y)*J/2])}return s.dataset.modelBounds=JSON.stringify([Math.min(...te.map(ve=>ve[0])),Math.min(...te.map(ve=>ve[1])),Math.max(...te.map(ve=>ve[0])),Math.max(...te.map(ve=>ve[1]))]),!0},pauseStreaming(){F.cancel(),j(null),A?.pause(),H.pause(),O.pause()},dispose(){a||(a=!0,A?.pause(),H.pause(),I.abort(),O.dispose(),_?.dispose(),h.forEach(K=>K.abort()),u.forEach(p),u.clear(),f.clear(),d.clear(),p(r),c?.dispose(),l.dispose(),t.dispose(),s.dataset.ready="false")}};return s.dataset.renderer="three-village",s.dataset.animations="0",s.dataset.residentModels="0",s.dataset.loadedModels="0",s.dataset.previewModels="0",s.dataset.bakedShadows="true",s.dataset.totalModels=String(e.models.length+1),s.dataset.ready="false",Se.ready=(async()=>{try{let[K,D,J]=await Promise.all([x(e.layout,!0),x(e.collision,!0),z("exteriors",e.exteriors)]);if(o=K,a)throw new DOMException("Disposed","AbortError");if(o.stops.length!==e.models.length)throw Error("Village/story mismatch");let ie=Fl(o.walk.outline);y=lg(o,Sm(D),J),i.add(y.root),E=y;let Z=E;e["falling-bread"]&&(Z=l0(Z)),e["waddle-on"]&&(Z=i0(Z)),e.cattatouille&&(Z=Zm(Z)),e.pandacotta&&(Z=Wm(Z)),e.owlfredo&&(Z=Lm(Z)),e.terrimisu&&(Z=Bm(Z)),b=dg(o,ie,Z);let ee=o.lighting;t.toneMappingExposure=2**ee.exposure,i.add(new Ts(new Ae(...ee.sky_color),"#869956",ee.sky_strength));let xe=new Ui(new Ae(...ee.sun_color),ee.sun_energy);xe.position.fromArray(ee.sun_direction_y_up),i.add(xe);let ge=new Nn;ge.background=new Ae(...ee.sky_color).multiplyScalar(ee.sky_strength);let de=new Be(new Ct(400,400),new Ze({color:"#56842e"}));de.rotation.x=-Math.PI/2,de.position.y=-15,ge.add(de);let B=new ts(t);c=B.fromScene(ge,.04),i.environment=c.texture,B.dispose(),p(de);let R=new Map([["world",null],[0,null],[U,null]]);o.stops.forEach(({id:te},ve)=>{R.has(ve)||R.set(ve,e.previews?.[te])}),s.dataset.openingModels=String(R.size),m();let X=R.entries();async function se(){for(let[te,ve]of X)await W(te,ve),m()}if(await Promise.all(Array.from({length:Math.min(3,R.size)},se)),a)throw new DOMException("Disposed","AbortError");let le=new Set(o.stops.map((te,ve)=>ve).filter(te=>!d.has(te)));return A=bm(o.stops,U,te=>z(te,e.models[te],{streamed:!0}),()=>{a||m()},{detailedRooms:le,previews:d}),!0}catch(K){throw Se.dispose(),K}})(),Se.ready.catch(()=>{}),Se}export{DT as createVillage,vE as mountReader};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
