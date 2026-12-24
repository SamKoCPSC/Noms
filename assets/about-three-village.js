var cd=0,Ch=1,ld=2;var Ph=1,hd=2,ci=3,Wn=0,Vt=1,Nt=2,li=0,Si=1,jn=2,Ih=3,Dh=4,ud=5,qi=100,fd=101,dd=102,pd=103,md=104,gd=200,xd=201,bd=202,_d=203,Xo=204,jo=205,yd=206,vd=207,Md=208,Ed=209,Sd=210,wd=211,Td=212,Ad=213,Rd=214,mc=0,gc=1,xc=2,ls=3,bc=4,_c=5,yc=6,vc=7,Lh=0,Cd=1,Pd=2,Li=0,Id=1,Dd=2,Ld=3,Fd=4,Ud=5,br=6,Nd=7,ph="attached",Od="detached",Fh=300,Ms=301,Es=302,Mc=303,Ec=304,za=306,Pn=1e3,Rn=1001,ir=1002,Qt=1003,Sc=1004;var Ss=1005;var At=1006,_r=1007;var sn=1008;var Kn=1009,Uh=1010,Nh=1011,yr=1012,wc=1013,Zi=1014,Dn=1015,ws=1016,Tc=1017,Ac=1018,vr=1020,Oh=35902,kh=35899,Bh=1021,zh=1022,Sn=1023,sr=1026,Mr=1027,Rc=1028,Cc=1029,Er=1030,Pc=1031;var Ic=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,Dc=35840,Lc=35841,Fc=35842,Uc=35843,Nc=36196,Oc=37492,kc=37496,Bc=37808,zc=37809,Hc=37810,Vc=37811,Gc=37812,Wc=37813,qc=37814,Xc=37815,jc=37816,Kc=37817,Yc=37818,Jc=37819,Zc=37820,$c=37821,Qc=36492,el=36494,tl=36495,nl=36283,il=36284,sl=36285,rl=36286;var hs=2300,us=2301,qo=2302,mh=2400,gh=2401,xh=2402,kd=2500;var Hh=0,qa=1,Sr=2,Bd=3200,zd=3201;var Vh=0,Hd=1,Fi="",Lt="srgb",en="srgb-linear",na="linear",bt="srgb";var cs=7680;var bh=519,Vd=512,Gd=513,Wd=514,Gh=515,qd=516,Xd=517,jd=518,Kd=519,Ko=35044,Wt=35048;var Wh="300 es",Gn=2e3,ia=2001;function qh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yd(){let s=rr("canvas");return s.style.display="block",s}var xf={},ar=null;function sa(...s){let e="THREE."+s.shift();ar?ar("log",e,...s):console.log(e,...s)}function We(...s){let e="THREE."+s.shift();ar?ar("warn",e,...s):console.warn(e,...s)}function nt(...s){let e="THREE."+s.shift();ar?ar("error",e,...s):console.error(e,...s)}function or(...s){let e=s.join(" ");e in xf||(xf[e]=!0,We(...s))}function Jd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,$r=Math.PI/180,fs=180/Math.PI;function Cn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function it(s,e,t){return Math.max(e,Math.min(t,s))}function Xh(s,e){return(s%e+e)%e}function Im(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dm(s,e,t){return s!==e?(t-s)/(e-s):0}function Qr(s,e,t){return(1-t)*s+t*e}function Lm(s,e,t,n){return Qr(s,e,1-Math.exp(-t*n))}function Fm(s,e=1){return e-Math.abs(Xh(s,e*2)-e)}function Um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Om(s,e){return s+Math.floor(Math.random()*(e-s+1))}function km(s,e){return s+Math.random()*(e-s)}function Bm(s){return s*(.5-Math.random())}function zm(s){s!==void 0&&(bf=s);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hm(s){return s*$r}function Vm(s){return s*fs}function Gm(s){return(s&s-1)===0&&s!==0}function Wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function qm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ye={DEG2RAD:$r,RAD2DEG:fs,generateUUID:Cn,clamp:it,euclideanModulo:Xh,mapLinear:Im,inverseLerp:Dm,lerp:Qr,damp:Lm,pingpong:Fm,smoothstep:Um,smootherstep:Nm,randInt:Om,randFloat:km,randFloatSpread:Bm,seededRandom:zm,degToRad:Hm,radToDeg:Vm,isPowerOfTwo:Gm,ceilPowerOfTwo:Wm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Xm,normalize:xt,denormalize:Vn},pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new F,_f=new qt,et=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],b=i[4],v=i[7],w=i[2],E=i[5],T=i[8];return r[0]=a*x+o*_+c*w,r[3]=a*g+o*b+c*E,r[6]=a*p+o*v+c*T,r[1]=l*x+h*_+u*w,r[4]=l*g+h*b+u*E,r[7]=l*p+h*v+u*T,r[2]=f*x+d*_+m*w,r[5]=f*g+d*b+m*E,r[8]=f*p+d*v+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kl.makeScale(e,t)),this}rotate(e){return this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kl=new et,yf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){let s={enabled:!0,workingColorSpace:en,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return or("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return or("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[en]:{primaries:e,whitePoint:n,transfer:na,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),s}var lt=jm();function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=rr("canvas")),ks.width=e.width,ks.height=e.height;let i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Km=0,cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Bl(i[a].image)):r.push(Bl(i[a]))}else r=Bl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Ym=0,zl=new F,Jt=class s extends wi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Rn,i=Rn,r=At,a=sn,o=Sn,c=Kn,l=s.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Cn(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Fh;Jt.DEFAULT_ANISOTROPY=1;var ht=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(d+1)/2,w=(p+1)/2,E=(h+f)/4,T=(u+x)/4,D=(m+g)/4;return b>v&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=T/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=D/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=D/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Jt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),go.subVectors(this.max,zr),Bs.subVectors(e.a,zr),zs.subVectors(e.b,zr),Hs.subVectors(e.c,zr),Bi.subVectors(zs,Bs),zi.subVectors(Hs,zs),ss.subVectors(Bs,Hs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ss.y,ss.x,0];return!Hl(t,Bs,zs,Hs,go)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,Bs,zs,Hs,go))?!1:(xo.crossVectors(Bi,zi),t=[xo.x,xo.y,xo.z],Hl(t,Bs,zs,Hs,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new F,new F,new F,new F,new F,new F,new F,new F],Bn=new F,mo=new dt,Bs=new F,zs=new F,Hs=new F,Bi=new F,zi=new F,ss=new F,zr=new F,go=new F,xo=new F,rs=new F;function Hl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){rs.fromArray(s,r);let o=i.x*Math.abs(rs.x)+i.y*Math.abs(rs.y)+i.z*Math.abs(rs.z),c=e.dot(rs),l=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Jm=new dt,Hr=new F,Vl=new F,tn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Hr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Vl)),this.expandByPoint(Hr.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new F,Gl=new F,bo=new F,Hi=new F,Wl=new F,_o=new F,ql=new F,Xi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gl.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=Hi.dot(this.direction),c=-Hi.dot(bo),l=Hi.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Gl).addScaledVector(bo,f),d}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){Wl.subVectors(t,e),_o.subVectors(n,e),ql.crossVectors(Wl,_o);let a=this.direction.dot(ql),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);let c=o*this.direction.dot(_o.crossVectors(Hi,_o));if(c<0)return null;let l=o*this.direction.dot(Wl.cross(Hi));if(l<0||c+l>a)return null;let h=-o*Hi.dot(ql);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,$m)}lookAt(e,t,n){let i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Vi.crossVectors(n,yn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Vi.crossVectors(n,yn)),Vi.normalize(),yo.crossVectors(yn,Vi),i[0]=Vi.x,i[4]=yo.x,i[8]=yn.x,i[1]=Vi.y,i[5]=yo.y,i[9]=yn.y,i[2]=Vi.z,i[6]=yo.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],b=n[7],v=n[11],w=n[15],E=i[0],T=i[4],D=i[8],M=i[12],y=i[1],S=i[5],A=i[9],R=i[13],C=i[2],P=i[6],B=i[10],U=i[14],L=i[3],z=i[7],W=i[11],V=i[15];return r[0]=a*E+o*y+c*C+l*L,r[4]=a*T+o*S+c*P+l*z,r[8]=a*D+o*A+c*B+l*W,r[12]=a*M+o*R+c*U+l*V,r[1]=h*E+u*y+f*C+d*L,r[5]=h*T+u*S+f*P+d*z,r[9]=h*D+u*A+f*B+d*W,r[13]=h*M+u*R+f*U+d*V,r[2]=m*E+x*y+g*C+p*L,r[6]=m*T+x*S+g*P+p*z,r[10]=m*D+x*A+g*B+p*W,r[14]=m*M+x*R+g*U+p*V,r[3]=_*E+b*y+v*C+w*L,r[7]=_*T+b*S+v*P+w*z,r[11]=_*D+b*A+v*B+w*W,r[15]=_*M+b*R+v*U+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,b=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,v=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,w=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,E=t*_+n*b+i*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=_*T,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*T,e[2]=(o*g*r-x*c*r+x*i*l-n*g*l-o*i*p+n*c*p)*T,e[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*T,e[4]=b*T,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*T,e[6]=(m*c*r-a*g*r-m*i*l+t*g*l+a*i*p-t*c*p)*T,e[7]=(a*f*r-h*c*r+h*i*l-t*f*l-a*i*d+t*c*d)*T,e[8]=v*T,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*T,e[12]=w*T,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*T,e[14]=(m*o*i-a*x*i-m*n*c+t*x*c+a*n*g-t*o*g)*T,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,_=c*l,b=c*h,v=c*u,w=n.x,E=n.y,T=n.z;return i[0]=(1-(x+p))*w,i[1]=(d+v)*w,i[2]=(m-b)*w,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(f+p))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(m+b)*T,i[9]=(g-_)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Vs.set(i[0],i[1],i[2]).length(),a=Vs.set(i[4],i[5],i[6]).length(),o=Vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let l=1/r,h=1/a,u=1/o;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Gn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Gn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ia)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Gn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Gn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ia)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new F,zn=new Xe,Zm=new F(0,0,0),$m=new F(1,1,1),Vi=new F,yo=new F,yn=new F,Mf=new Xe,Ef=new qt,Mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qm=0,Sf=new F,Gs=new qt,bi=new Xe,vo=new F,Vr=new F,eg=new F,tg=new qt,wf=new F(1,0,0),Tf=new F(0,1,0),Af=new F(0,0,1),Rf={type:"added"},ng={type:"removed"},Ws={type:"childadded",child:null},Xl={type:"childremoved",child:null},st=class s extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new Mn,n=new qt,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new et}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(wf,e)}rotateY(e){return this.rotateOnAxis(Tf,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wf,e)}translateY(e){return this.translateOnAxis(Tf,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Vr,vo,this.up):bi.lookAt(vo,Vr,this.up),this.quaternion.setFromRotationMatrix(bi),i&&(bi.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(bi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ng),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};st.DEFAULT_UP=new F(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new F,_i=new F,jl=new F,yi=new F,qs=new F,Xs=new F,Cf=new F,Kl=new F,Yl=new F,Jl=new F,Zl=new ht,$l=new ht,Ql=new ht,Mi=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hn.subVectors(i,t),_i.subVectors(n,t),jl.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(_i),c=Hn.dot(jl),l=_i.dot(_i),h=_i.dot(jl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Zl.setScalar(0),$l.setScalar(0),Ql.setScalar(0),Zl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector($l,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),_i.subVectors(e,t),Hn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Hn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;qs.subVectors(i,n),Xs.subVectors(r,n),Kl.subVectors(e,n);let c=qs.dot(Kl),l=Xs.dot(Kl);if(c<=0&&l<=0)return t.copy(n);Yl.subVectors(e,i);let h=qs.dot(Yl),u=Xs.dot(Yl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(qs,a);Jl.subVectors(e,r);let d=qs.dot(Jl),m=Xs.dot(Jl);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Xs,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Cf.subVectors(r,i),o=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(Cf,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(qs,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function eh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Xh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=eh(a,r,e+1/3),this.g=eh(a,r,e),this.b=eh(a,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return lt.workingToColorSpace(an.copy(this),e),Math.round(it(an.r*255,0,255))*65536+Math.round(it(an.g*255,0,255))*256+Math.round(it(an.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Lt){lt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Mo);let n=Qr(Gi.h,Mo.h,t),i=Qr(Gi.s,Mo.s,t),r=Qr(Gi.l,Mo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ae;Ae.NAMES=Zd;var ig=0,hn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=Si,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=jo,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new F,Eo=new pe,sg=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ko&&(e.usage=this.usage),e}};var aa=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rg=0,An=new Xe,th=new st,js=new F,vn=new dt,Gr=new dt,Yt=new F,gt=class s extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(vn.min,Gr.min),vn.expandByPoint(Yt),Yt.addVectors(vn.max,Gr.max),vn.expandByPoint(Yt)):(vn.expandByPoint(Gr.min),vn.expandByPoint(Gr.max))}vn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Yt.fromBufferAttribute(o,l),c&&(js.fromBufferAttribute(e,l),Yt.add(js)),i=Math.max(i,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new F,c[D]=new F;let l=new F,h=new F,u=new F,f=new pe,d=new pe,m=new pe,x=new F,g=new F;function p(D,M,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let S=1/(d.x*m.y-m.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(S),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(S),o[D].add(x),o[M].add(x),o[y].add(x),c[D].add(g),c[M].add(g),c[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,M=_.length;D<M;++D){let y=_[D],S=y.start,A=y.count;for(let R=S,C=S+A;R<C;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new F,v=new F,w=new F,E=new F;function T(D){w.fromBufferAttribute(i,D),E.copy(w);let M=o[D];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(E,M);let S=v.dot(c[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,S)}for(let D=0,M=_.length;D<M;++D){let y=_[D],S=y.start,A=y.count;for(let R=S,C=S+A;R<C;R+=3)T(e.getX(R+0)),T(e.getX(R+1)),T(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Tt(f,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new Xe,as=new Xi,So=new tn,If=new F,wo=new F,To=new F,Ao=new F,nh=new F,Ro=new F,Df=new F,Co=new F,He=class extends st{constructor(e=new gt,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(nh.fromBufferAttribute(u,e),a?Ro.addScaledVector(nh,h):Ro.addScaledVector(nh.sub(t),h))}t.add(Ro)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(So.containsPoint(as.origin)===!1&&(as.intersectSphere(So,If)===null||as.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),as.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=b;v<w;v+=3){let E=o.getX(v),T=o.getX(v+1),D=o.getX(v+2);i=Po(this,p,e,n,l,h,u,E,T,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);i=Po(this,a,e,n,l,h,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=b;v<w;v+=3){let E=v,T=v+1,D=v+2;i=Po(this,p,e,n,l,h,u,E,T,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,b=g+1,v=g+2;i=Po(this,a,e,n,l,h,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function ag(s,e,t,n,i,r,a,o){let c;if(e.side===Vt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Wn,o),c===null)return null;Co.copy(o),Co.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Co);return l<t.near||l>t.far?null:{distance:l,point:Co.clone(),object:s}}function Po(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,wo),s.getVertexPosition(c,To),s.getVertexPosition(l,Ao);let h=ag(s,e,t,n,wo,To,Ao,Df);if(h){let u=new F;Mi.getBarycoord(Df,wo,To,Ao,u),i&&(h.uv=Mi.getInterpolatedAttribute(i,o,c,l,u,new pe)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,o,c,l,u,new pe)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Mi.getNormal(wo,To,Ao,f.normal),h.face=f,h.barycoord=u}return h}var nn=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function m(x,g,p,_,b,v,w,E,T,D,M){let y=v/T,S=w/D,A=v/2,R=w/2,C=E/2,P=T+1,B=D+1,U=0,L=0,z=new F;for(let W=0;W<B;W++){let V=W*S-R;for(let q=0;q<P;q++){let j=q*y-A;z[x]=j*_,z[g]=V*b,z[p]=C,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=E>0?1:-1,h.push(z.x,z.y,z.z),u.push(q/T),u.push(1-W/D),U+=1}}for(let W=0;W<D;W++)for(let V=0;V<T;V++){let q=f+V+P*W,j=f+V+P*(W+1),oe=f+(V+1)+P*(W+1),be=f+(V+1)+P*W;c.push(q,j,be),c.push(j,oe,be),L+=6}o.addGroup(d,L,M),d+=L,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function on(s){let e={};for(let t=0;t<s.length;t++){let n=Ts(s[t]);for(let i in n)e[i]=n[i]}return e}function og(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var $d={clone:Ts,merge:on},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ca=class extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new F,Lf=new pe,Ff=new pe,Bt=class extends ca{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Ff),t.subVectors(Ff,Lf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Ys=1,$o=class extends st{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Ks,Ys,e,t);i.layers=this.layers,this.add(i);let r=new Bt(Ks,Ys,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Ks,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Ks,Ys,e,t);o.layers=this.layers,this.add(o);let c=new Bt(Ks,Ys,e,t);c.layers=this.layers,this.add(c);let l=new Bt(Ks,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},la=class extends Jt{constructor(e=[],t=Ms,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qo=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new la(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:li});r.uniforms.tEquirect.value=t;let a=new He(i,r),o=t.minFilter;return t.minFilter===sn&&(t.minFilter=At),new $o(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Le=class extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ha=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},In=class extends st{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ko,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new F,ji=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ur=class extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,Wr=new F,Zs=new F,$s=new F,Qs=new pe,qr=new pe,Qd=new Xe,Io=new F,Xr=new F,Do=new F,Uf=new pe,ih=new pe,Nf=new pe,ua=class extends st{constructor(e=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ds(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new ji(n,3,0,!1)),Js.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Qd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-$s.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Lo(Io.set(-.5,-.5,0),$s,a,Zs,i,r),Lo(Xr.set(.5,-.5,0),$s,a,Zs,i,r),Lo(Do.set(.5,.5,0),$s,a,Zs,i,r),Uf.set(0,0),ih.set(1,0),Nf.set(1,1);let o=e.ray.intersectTriangle(Io,Xr,Do,!1,Wr);if(o===null&&(Lo(Xr.set(-.5,.5,0),$s,a,Zs,i,r),ih.set(0,1),o=e.ray.intersectTriangle(Io,Do,Xr,!1,Wr),o===null))return;let c=e.ray.origin.distanceTo(Wr);c<e.near||c>e.far||t.push({distance:c,point:Wr.clone(),uv:Mi.getInterpolation(Wr,Io,Xr,Do,Uf,ih,Nf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Lo(s,e,t,n,i,r){Qs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qr.x=r*Qs.x-i*Qs.y,qr.y=i*Qs.x+r*Qs.y):qr.copy(Qs),s.copy(e),s.x+=qr.x,s.y+=qr.y,s.applyMatrix4(Qd)}var Of=new F,kf=new ht,Bf=new ht,ug=new F,zf=new Xe,Fo=new F,sh=new tn,Hf=new Xe,rh=new Xi,fa=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sh.copy(this.boundingSphere),sh.applyMatrix4(i),e.ray.intersectsSphere(sh)!==!1&&(Hf.copy(i).invert(),rh.copy(e.ray).applyMatrix4(Hf),!(this.boundingBox!==null&&rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Od?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;kf.fromBufferAttribute(i.attributes.skinIndex,e),Bf.fromBufferAttribute(i.attributes.skinWeight,e),Of.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Bf.getComponent(r);if(a!==0){let o=kf.getComponent(r);zf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ug.copy(Of).applyMatrix4(zf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},fr=class extends st{constructor(){super(),this.isBone=!0,this.type="Bone"}},mn=class extends Jt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Qt,h=Qt,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vf=new Xe,fg=new Xe,da=class s{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:fg;Vf.multiplyMatrices(o,t[r]),Vf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mn(t,e,e,Sn,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new fr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},qn=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Xe,Gf=new Xe,Uo=[],Wf=new dt,dg=new Xe,jr=new He,Kr=new tn,ut=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Wf.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Kr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,er),Gf.multiplyMatrices(n,er),jr.matrixWorld=Gf,jr.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let c=Uo[a];c.instanceId=r,c.object=this,t.push(c)}Uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(i*this.count),i,this.count,Rc,Dn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ah=new F,pg=new F,mg=new et,ei=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ah.subVectors(n,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ah),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mg.getNormalMatrix(e),i=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new tn,gg=new pe(.5,.5),No=new F,Ki=class{constructor(e=new ei,t=new ei,n=new ei,i=new ei,r=new ei,a=new ei){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],b=r[13],v=r[14],w=r[15];if(i[0].setComponents(l-a,d-h,p-m,w-_).normalize(),i[1].setComponents(l+a,d+h,p+m,w+_).normalize(),i[2].setComponents(l+o,d+u,p+x,w+b).normalize(),i[3].setComponents(l-o,d-u,p-x,w-b).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,p-g,w-v).normalize();else if(i[4].setComponents(l-c,d-f,p-g,w-v).normalize(),t===Gn)i[5].setComponents(l+c,d+f,p+g,w+v).normalize();else if(t===ia)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=gg.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(No.x=i.normal.x>0?e.max.x:e.min.x,No.y=i.normal.y>0?e.max.y:e.min.y,No.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dr=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ec=new F,tc=new F,qf=new Xe,Yr=new Xi,Oo=new tn,oh=new F,Xf=new F,ps=class extends st{constructor(e=new gt,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ec.fromBufferAttribute(t,i-1),tc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new qe(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;qf.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),b=ko(this,e,Yr,c,p,_,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=ko(this,e,Yr,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=ko(this,e,Yr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ko(this,e,Yr,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ko(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(ec.fromBufferAttribute(o,i),tc.fromBufferAttribute(o,r),t.distanceSqToSegment(ec,tc,oh,Xf)>n)return;oh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(oh);if(!(l<e.near||l>e.far))return{distance:l,point:Xf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var jf=new F,Kf=new F,pa=class extends ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)jf.fromBufferAttribute(t,i),Kf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jf.distanceTo(Kf);e.setAttribute("lineDistance",new qe(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ma=class extends ps{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pr=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yf=new Xe,_h=new Xi,Bo=new tn,zo=new F,ga=class extends st{constructor(e=new gt,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;Yf.copy(i).invert(),_h.copy(e.ray).applyMatrix4(Yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);zo.fromBufferAttribute(u,g),Jf(zo,g,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)zo.fromBufferAttribute(u,m),Jf(zo,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jf(s,e,t,n,i,r,a){let o=_h.distanceSqToPoint(s);if(o<t){let c=new F;_h.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends Jt{constructor(e,t,n=Zi,i,r,a,o=Qt,c=Qt,l,h=sr,u=1){if(h!==sr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ba=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var un=class s extends gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new F,h=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class s extends gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function _(){let v=new F,w=new F,E=0,T=(t-e)/n;for(let D=0;D<=r;D++){let M=[],y=D/r,S=y*(t-e)+e;for(let A=0;A<=i;A++){let R=A/i,C=R*c+o,P=Math.sin(C),B=Math.cos(C);w.x=S*P,w.y=-y*n+g,w.z=S*B,u.push(w.x,w.y,w.z),v.set(P,T,B).normalize(),f.push(v.x,v.y,v.z),d.push(R,1-y),M.push(m++)}x.push(M)}for(let D=0;D<i;D++)for(let M=0;M<r;M++){let y=x[M][D],S=x[M+1][D],A=x[M+1][D+1],R=x[M][D+1];(e>0||M!==0)&&(h.push(y,S,R),E+=3),(t>0||M!==r-1)&&(h.push(S,A,R),E+=3)}l.addGroup(p,E,0),p+=E}function b(v){let w=m,E=new pe,T=new F,D=0,M=v===!0?e:t,y=v===!0?1:-1;for(let A=1;A<=i;A++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;let S=m;for(let A=0;A<=i;A++){let C=A/i*c+o,P=Math.cos(C),B=Math.sin(C);T.x=M*B,T.y=g*y,T.z=M*P,u.push(T.x,T.y,T.z),f.push(0,y,0),E.x=P*.5+.5,E.y=B*.5*y+.5,d.push(E.x,E.y),m++}for(let A=0;A<i;A++){let R=w+A,C=S+A;v===!0?h.push(C,C+1,R):h.push(C+1,C,R),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_a=class s extends pt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nc=class s extends gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new F,v=new F,w=new F;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],v),d(t[E+2],w),c(b,v,w,_)}function c(_,b,v,w){let E=w+1,T=[];for(let D=0;D<=E;D++){T[D]=[];let M=_.clone().lerp(v,D/E),y=b.clone().lerp(v,D/E),S=E-D;for(let A=0;A<=S;A++)A===0&&D===E?T[D][A]=M:T[D][A]=M.clone().lerp(y,A/S)}for(let D=0;D<E;D++)for(let M=0;M<2*(E-D)-1;M++){let y=Math.floor(M/2);M%2===0?(f(T[D][y+1]),f(T[D+1][y]),f(T[D][y])):(f(T[D][y+1]),f(T[D+1][y+1]),f(T[D+1][y]))}}function l(_){let b=new F;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let _=new F;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=g(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(v,1-w)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],v=a[_+2],w=a[_+4],E=Math.max(b,v,w),T=Math.min(b,v,w);E>.9&&T<.1&&(b<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){let _=new F,b=new F,v=new F,w=new F,E=new pe,T=new pe,D=new pe;for(let M=0,y=0;M<r.length;M+=9,y+=6){_.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),w.copy(_).add(b).add(v).divideScalar(3);let S=g(w);x(E,y+0,_,S),x(T,y+2,b,S),x(D,y+4,v,S)}}function x(_,b,v,w){w<0&&_.x===1&&(a[b]=_.x-1),v.x===0&&v.z===0&&(a[b]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new pe:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,c=new Xe;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(it(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends En{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends mr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Ho=new F,ch=new Kh,lh=new Kh,hh=new Kh,ms=class extends En{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Ho.subVectors(i[0],i[1]).add(i[0]),l=Ho);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ho.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ch.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),lh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),hh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),lh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),hh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ch.calc(c),lh.calc(c),hh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zf(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function xg(s,e){let t=1-s;return t*t*e}function bg(s,e){return 2*(1-s)*s*e}function _g(s,e){return s*s*e}function ea(s,e,t,n){return xg(s,e)+bg(s,t)+_g(s,n)}function yg(s,e){let t=1-s;return t*t*t*e}function vg(s,e){let t=1-s;return 3*t*t*s*e}function Mg(s,e){return 3*(1-s)*s*s*e}function Eg(s,e){return s*s*s*e}function ta(s,e,t,n,i){return yg(s,e)+vg(s,t)+Mg(s,n)+Eg(s,i)}var ya=class extends En{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sc=class extends En{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y),ta(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends En{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends En{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends En{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ii=class extends En{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y),ea(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Zf(o,c.x,l.x,h.x,u.x),Zf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:ms,CubicBezierCurve:ya,CubicBezierCurve3:sc,EllipseCurve:mr,LineCurve:va,LineCurve3:Ma,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:ii,SplineCurve:Sa}),wa=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new rc[i.type]().fromJSON(i))}return this}},Ta=class extends wa{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ea(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new ya(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new mr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xn=class extends Ta{constructor(e){super(e),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ta().fromJSON(i))}return this}};function Sg(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ep(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Cg(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Aa(r,a,t,o,c,l,0),a}function ep(s,e,t,n,i){let r;if(i===zg(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=$f(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=$f(a/n|0,s[a],s[a+1],r);return r&&gr(r,r.next)&&(Ca(r),r=r.next),r}function gs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Aa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Fg(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Tg(s,n,i,r):wg(s)){e.push(c.i,s.i,l.i),Ca(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Ag(gs(s),e),Aa(s,e,t,n,i,r,2)):a===2&&Rg(s,e,t,n,i,r):Aa(gs(s),e,t,n,i,r,1);break}}}function wg(s){let e=s.prev,t=s,n=s.next;if(Ft(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Zr(i,o,r,c,a,l,m.x,m.y)&&Ft(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tg(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ft(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(h,u,f),x=Math.max(o,c,l),g=Math.max(h,u,f),p=yh(d,m,e,t,n),_=yh(x,g,e,t,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Zr(o,h,c,u,l,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Zr(o,h,c,u,l,f,v.x,v.y)&&Ft(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Zr(o,h,c,u,l,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Zr(o,h,c,u,l,f,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ag(s,e){let t=s;do{let n=t.prev,i=t.next.next;!gr(n,i)&&np(n,t,t.next,i)&&Ra(n,i)&&Ra(i,n)&&(e.push(n.i,t.i,i.i),Ca(t),Ca(t.next),t=s=i),t=t.next}while(t!==s);return gs(t)}function Rg(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Og(a,o)){let c=ip(a,o);a=gs(a,a.next),c=gs(c,c.next),Aa(a,e,t,n,i,r,0),Aa(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Cg(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=ep(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Ng(l))}i.sort(Pg);for(let r=0;r<i.length;r++)t=Ig(i[r],t);return t}function Pg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Ig(s,e){let t=Dg(s,e);if(!t)return e;let n=ip(t,s);return gs(n,n.next),gs(t,t.next)}function Dg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(gr(s,t))return t;do{if(gr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&tp(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ra(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Lg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Lg(s,e){return Ft(s.prev,s,e.prev)<0&&Ft(e.next,s,s.next)<0}function Fg(s,e,t,n){let i=s;do i.z===0&&(i.z=yh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ug(i)}function Ug(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function yh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ng(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function tp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Zr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&tp(s,e,t,n,i,r,a,o)}function Og(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!kg(s,e)&&(Ra(s,e)&&Ra(e,s)&&Bg(s,e)&&(Ft(s.prev,s,e.prev)||Ft(s,e.prev,e))||gr(s,e)&&Ft(s.prev,s,s.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function gr(s,e){return s.x===e.x&&s.y===e.y}function np(s,e,t,n){let i=Go(Ft(s,e,t)),r=Go(Ft(s,e,n)),a=Go(Ft(t,n,s)),o=Go(Ft(t,n,e));return!!(i!==r&&a!==o||i===0&&Vo(s,t,e)||r===0&&Vo(s,n,e)||a===0&&Vo(t,s,n)||o===0&&Vo(t,e,n))}function Vo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Go(s){return s>0?1:s<0?-1:0}function kg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&np(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ra(s,e){return Ft(s.prev,s,s.next)<0?Ft(s,e,s.next)>=0&&Ft(s,s.prev,e)>=0:Ft(s,e,s.prev)<0||Ft(s,s.next,e)<0}function Bg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function ip(s,e){let t=vh(s.i,s.x,s.y),n=vh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $f(s,e,t,n){let i=vh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ca(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Mh=class{static triangulate(e,t,n=2){return Sg(e,t,n)}},ti=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Qf(e),ed(n,e);let a=e.length;t.forEach(Qf);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,ed(n,t[c]);let o=Mh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Qf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ed(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ti=class s extends gt{constructor(e=new Xn([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new qe(i,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Hg,b,v=!1,w,E,T,D;p&&(b=p.getSpacedPoints(h),v=!0,f=!1,w=p.computeFrenetFrames(h,!1),E=new F,T=new F,D=new F),f||(g=0,d=0,m=0,x=0);let M=o.extractPoints(l),y=M.shape,S=M.holes;if(!ti.isClockWise(y)){y=y.reverse();for(let ie=0,N=S.length;ie<N;ie++){let Y=S[ie];ti.isClockWise(Y)&&(S[ie]=Y.reverse())}}function R(ie){let Y=10000000000000001e-36,ne=ie[0];for(let Z=1;Z<=ie.length;Z++){let ee=Z%ie.length,ge=ie[ee],he=ge.x-ne.x,fe=ge.y-ne.y,O=he*he+fe*fe,I=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(ne.x),Math.abs(ne.y)),G=Y*I*I;if(O<=G){ie.splice(ee,1),Z--;continue}ne=ge}}R(y),S.forEach(R);let C=S.length,P=y;for(let ie=0;ie<C;ie++){let N=S[ie];y=y.concat(N)}function B(ie,N,Y){return N||nt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(N,Y)}let U=y.length;function L(ie,N,Y){let ne,Z,ee,ge=ie.x-N.x,he=ie.y-N.y,fe=Y.x-ie.x,O=Y.y-ie.y,I=ge*ge+he*he,G=ge*O-he*fe;if(Math.abs(G)>Number.EPSILON){let te=Math.sqrt(I),ae=Math.sqrt(fe*fe+O*O),Q=N.x-he/te,ve=N.y+ge/te,_e=Y.x-O/ae,Ne=Y.y+fe/ae,Ue=((_e-Q)*O-(Ne-ve)*fe)/(ge*O-he*fe);ne=Q+ge*Ue-ie.x,Z=ve+he*Ue-ie.y;let xe=ne*ne+Z*Z;if(xe<=2)return new pe(ne,Z);ee=Math.sqrt(xe/2)}else{let te=!1;ge>Number.EPSILON?fe>Number.EPSILON&&(te=!0):ge<-Number.EPSILON?fe<-Number.EPSILON&&(te=!0):Math.sign(he)===Math.sign(O)&&(te=!0),te?(ne=-he,Z=ge,ee=Math.sqrt(I)):(ne=ge,Z=he,ee=Math.sqrt(I/2))}return new pe(ne/ee,Z/ee)}let z=[];for(let ie=0,N=P.length,Y=N-1,ne=ie+1;ie<N;ie++,Y++,ne++)Y===N&&(Y=0),ne===N&&(ne=0),z[ie]=L(P[ie],P[Y],P[ne]);let W=[],V,q=z.concat();for(let ie=0,N=C;ie<N;ie++){let Y=S[ie];V=[];for(let ne=0,Z=Y.length,ee=Z-1,ge=ne+1;ne<Z;ne++,ee++,ge++)ee===Z&&(ee=0),ge===Z&&(ge=0),V[ne]=L(Y[ne],Y[ee],Y[ge]);W.push(V),q=q.concat(V)}let j;if(g===0)j=ti.triangulateShape(P,S);else{let ie=[],N=[];for(let Y=0;Y<g;Y++){let ne=Y/g,Z=d*Math.cos(ne*Math.PI/2),ee=m*Math.sin(ne*Math.PI/2)+x;for(let ge=0,he=P.length;ge<he;ge++){let fe=B(P[ge],z[ge],ee);de(fe.x,fe.y,-Z),ne===0&&ie.push(fe)}for(let ge=0,he=C;ge<he;ge++){let fe=S[ge];V=W[ge];let O=[];for(let I=0,G=fe.length;I<G;I++){let te=B(fe[I],V[I],ee);de(te.x,te.y,-Z),ne===0&&O.push(te)}ne===0&&N.push(O)}}j=ti.triangulateShape(ie,N)}let oe=j.length,be=m+x;for(let ie=0;ie<U;ie++){let N=f?B(y[ie],q[ie],be):y[ie];v?(T.copy(w.normals[0]).multiplyScalar(N.x),E.copy(w.binormals[0]).multiplyScalar(N.y),D.copy(b[0]).add(T).add(E),de(D.x,D.y,D.z)):de(N.x,N.y,0)}for(let ie=1;ie<=h;ie++)for(let N=0;N<U;N++){let Y=f?B(y[N],q[N],be):y[N];v?(T.copy(w.normals[ie]).multiplyScalar(Y.x),E.copy(w.binormals[ie]).multiplyScalar(Y.y),D.copy(b[ie]).add(T).add(E),de(D.x,D.y,D.z)):de(Y.x,Y.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let N=ie/g,Y=d*Math.cos(N*Math.PI/2),ne=m*Math.sin(N*Math.PI/2)+x;for(let Z=0,ee=P.length;Z<ee;Z++){let ge=B(P[Z],z[Z],ne);de(ge.x,ge.y,u+Y)}for(let Z=0,ee=S.length;Z<ee;Z++){let ge=S[Z];V=W[Z];for(let he=0,fe=ge.length;he<fe;he++){let O=B(ge[he],V[he],ne);v?de(O.x,O.y+b[h-1].y,b[h-1].x+Y):de(O.x,O.y,u+Y)}}}X(),K();function X(){let ie=i.length/3;if(f){let N=0,Y=U*N;for(let ne=0;ne<oe;ne++){let Z=j[ne];ue(Z[2]+Y,Z[1]+Y,Z[0]+Y)}N=h+g*2,Y=U*N;for(let ne=0;ne<oe;ne++){let Z=j[ne];ue(Z[0]+Y,Z[1]+Y,Z[2]+Y)}}else{for(let N=0;N<oe;N++){let Y=j[N];ue(Y[2],Y[1],Y[0])}for(let N=0;N<oe;N++){let Y=j[N];ue(Y[0]+U*h,Y[1]+U*h,Y[2]+U*h)}}n.addGroup(ie,i.length/3-ie,0)}function K(){let ie=i.length/3,N=0;le(P,N),N+=P.length;for(let Y=0,ne=S.length;Y<ne;Y++){let Z=S[Y];le(Z,N),N+=Z.length}n.addGroup(ie,i.length/3-ie,1)}function le(ie,N){let Y=ie.length;for(;--Y>=0;){let ne=Y,Z=Y-1;Z<0&&(Z=ie.length-1);for(let ee=0,ge=h+g*2;ee<ge;ee++){let he=U*ee,fe=U*(ee+1),O=N+ne+he,I=N+Z+he,G=N+Z+fe,te=N+ne+fe;Re(O,I,G,te)}}}function de(ie,N,Y){c.push(ie),c.push(N),c.push(Y)}function ue(ie,N,Y){Oe(ie),Oe(N),Oe(Y);let ne=i.length/3,Z=_.generateTopUV(n,i,ne-3,ne-2,ne-1);we(Z[0]),we(Z[1]),we(Z[2])}function Re(ie,N,Y,ne){Oe(ie),Oe(N),Oe(ne),Oe(N),Oe(Y),Oe(ne);let Z=i.length/3,ee=_.generateSideWallUV(n,i,Z-6,Z-3,Z-2,Z-1);we(ee[0]),we(ee[1]),we(ee[3]),we(ee[1]),we(ee[2]),we(ee[3])}function Oe(ie){i.push(c[ie*3+0]),i.push(c[ie*3+1]),i.push(c[ie*3+2])}function we(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new rc[i.type]().fromJSON(i)),new s(n,e.options)}},Hg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new pe(r,a),new pe(o,c),new pe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-u),new pe(f,1-m),new pe(x,1-p)]:[new pe(o,1-c),new pe(h,1-u),new pe(d,1-m),new pe(g,1-p)]}};function Vg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pa=class s extends nc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Yi=class s extends gt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=it(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new F,f=new pe,d=new F,m=new F,x=new F,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=t;_++){let b=n+_*h*i,v=Math.sin(b),w=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*w,a.push(u.x,u.y,u.z),f.x=_/t,f.y=E/(e.length-1),o.push(f.x,f.y);let T=c[3*E+0]*v,D=c[3*E+1],M=c[3*E+0]*w;l.push(T,D,M)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let v=b+_*e.length,w=v,E=v+e.length,T=v+e.length+1,D=v+1;r.push(w,E,D),r.push(T,D,E)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ut=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*f-a;for(let b=0;b<l;b++){let v=b*u-r;m.push(v,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let b=_+l*p,v=_+l*(p+1),w=_+1+l*(p+1),E=_+1+l*p;d.push(b,v,E),d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ia=class s extends gt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new F,m=new pe;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,b=_,v=_+n+1,w=_+n+2,E=_+1;o.push(b,v,E),o.push(v,w,E)}}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Da=class s extends gt{constructor(e=new Xn([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new qe(i,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(a,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;ti.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];ti.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=ti.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],b=_[0]+u,v=_[1]+u,w=_[2]+u;n.push(b,v,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Gg(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function Gg(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var wt=class s extends gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,f=new F,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],b=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(i+E*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+E*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-b),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let b=h[p][_+1],v=h[p][_],w=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&d.push(b,v,E),(p!==n-1||c<Math.PI)&&d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ji=class s extends gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;a.push(x,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ai=class s extends gt{constructor(e=new ii(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new pe,h=new F,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),p()}function g(b){h=e.getPointAt(b/t,h);let v=a.normals[b],w=a.binormals[b];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,D=Math.sin(T),M=-Math.cos(T);c.x=M*v.x+D*w.x,c.y=M*v.y+D*w.y,c.z=M*v.z+D*w.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){let w=(i+1)*(b-1)+(v-1),E=(i+1)*b+(v-1),T=(i+1)*b+v,D=(i+1)*(b-1)+v;m.push(w,E,D),m.push(E,T,D)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)l.x=b/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _t=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends _t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ac=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function td(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function sp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=e,o=2*t-n;break;case xh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gh:a=e,c=2*n-t;break;case xh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[l+w]+b*a[c+w]+v*a[u+w];return r}},lc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},hc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wo(t,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wo(e.times,Array),values:Wo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){nt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Wg(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=us;var Ci=class extends xn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=hs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};La.prototype.ValueTypeName="color";var si=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};si.prototype.ValueTypeName="number";var uc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)qt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ri=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};ri.prototype.ValueTypeName="quaternion";ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends xn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=hs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};ai.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],i=kd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(jg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=qg(c);c=td(c,1,h),l=td(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new si(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(We("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return nt("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];sp(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new si(".morphTargetInfluence["+x+"]",g,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";n(ai,d+".position",f,"pos",i),n(ri,d+".quaternion",f,"rot",i),n(ai,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return si;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return La;case"quaternion":return ri;case"bool":case"boolean":return Ci;case"string":return Pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function jg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xg(s.type);if(s.times===void 0){let t=[],n=[];sp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ni={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},fc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new fc,oi=class{constructor(e){this.manager=e!==void 0?e:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:i});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=vi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{x+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,T=h.length;E<T;E++){let D=h[E];D.onProgress&&D.onProgress(w)}p.enqueue(v),_()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Eh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ni.add(`file:${e}`,l);let h=vi[e];delete vi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=vi[e];if(h===void 0)throw this.manager.itemError(e),l;delete vi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tr=new WeakMap,dc=class extends oi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=tr.get(a);u===void 0&&(u=[],tr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=rr("img");function c(){h(),t&&t(this);let u=tr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}tr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),ni.remove(`image:${e}`);let f=tr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ni.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ua=class extends oi{constructor(e){super(e)}load(e,t,n,i){let r=new Jt,a=new dc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},xs=class extends st{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bs=class extends xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uh=new Xe,nd=new F,id=new F,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends Na{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oa=class extends xs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sd=new Xe,Jr=new F,fh=new F,wh=class extends Na{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),fh.copy(n.position),fh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fh),n.updateMatrixWorld(),i.makeTranslation(-Jr.x,-Jr.y,-Jr.z),sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd,n.coordinateSystem,n.reversedDepth)}},_s=class extends xs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ys=class extends ca{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends Na{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var dh=new WeakMap,ka=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(dh.has(a)===!0)i&&i(dh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ni.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),dh.set(c,l),ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yh="\\[\\]\\.:\\/",Kg=new RegExp("["+Yh+"]","g"),Jh="[^"+Yh+"]",Yg="[^"+Yh.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",Jh),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),ex=new RegExp("^"+Jg+Zg+$g+Qg+"$"),tx=["material","materials","bones","map"],Ah=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(e){let t=ex.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Ah;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rM=new Float32Array(1);var rd=new Xe,vs=class{constructor(e,t,n=0,i=1/0){this.ray=new Xi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(e,t=!0,n=[]){return Rh(e,this,n,t),n.sort(ad),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Rh(e[i],this,n,t);return n.sort(ad),n}};function ad(s,e){return s.distance-e.distance}function Rh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Rh(r[a],e,t,!0)}}var od=new pe,Ba=class{constructor(e=new pe(1/0,1/0),t=new pe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=od.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,od).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function Zh(s,e,t,n){let i=nx(n);switch(t){case Bh:return s*e;case Rc:return s*e/i.components*i.byteLength;case Cc:return s*e/i.components*i.byteLength;case Er:return s*e*2/i.components*i.byteLength;case Pc:return s*e*2/i.components*i.byteLength;case zh:return s*e*3/i.components*i.byteLength;case Sn:return s*e*4/i.components*i.byteLength;case Ic:return s*e*4/i.components*i.byteLength;case Ha:case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Uc:return Math.max(s,16)*Math.max(e,8)/4;case Dc:case Fc:return Math.max(s,8)*Math.max(e,8)/2;case Nc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qc:case el:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nx(s){switch(s){case Kn:case Uh:return{byteLength:1,components:1};case yr:case Nh:case ws:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case Zi:case wc:case Dn:return{byteLength:4,components:1};case Oh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Rp(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function sx(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Cx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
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
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nb=`PhysicalMaterial material;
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
#endif`,ib=`uniform sampler2D dfgLUT;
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
}`,sb=`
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
#endif`,rb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pb=`#if defined( USE_POINTS_UV )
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
#endif`,mb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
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
#endif`,vb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ab=`#ifdef USE_NORMALMAP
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
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gb=`float getShadowMask() {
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
}`,Wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Xb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jb=`#ifdef USE_SKINNING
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
#endif`,Kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,f1=`#define DISTANCE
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
}`,d1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,S1=`#define NORMAL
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
}`,w1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,R1=`#define STANDARD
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
}`,C1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,I1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,L1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:rx,alphahash_pars_fragment:ax,alphamap_fragment:ox,alphamap_pars_fragment:cx,alphatest_fragment:lx,alphatest_pars_fragment:hx,aomap_fragment:ux,aomap_pars_fragment:fx,batching_pars_vertex:dx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:xx,iridescence_fragment:bx,bumpmap_pars_fragment:_x,clipping_planes_fragment:yx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:Ex,color_fragment:Sx,color_pars_fragment:wx,color_pars_vertex:Tx,color_vertex:Ax,common:Rx,cube_uv_reflection_fragment:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Dx,emissivemap_fragment:Lx,emissivemap_pars_fragment:Fx,colorspace_fragment:Ux,colorspace_pars_fragment:Nx,envmap_fragment:Ox,envmap_common_pars_fragment:kx,envmap_pars_fragment:Bx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Zx,envmap_vertex:Hx,fog_vertex:Vx,fog_pars_vertex:Gx,fog_fragment:Wx,fog_pars_fragment:qx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Jx,lights_toon_fragment:$x,lights_toon_pars_fragment:Qx,lights_phong_fragment:eb,lights_phong_pars_fragment:tb,lights_physical_fragment:nb,lights_physical_pars_fragment:ib,lights_fragment_begin:sb,lights_fragment_maps:rb,lights_fragment_end:ab,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:cb,logdepthbuf_pars_vertex:lb,logdepthbuf_vertex:hb,map_fragment:ub,map_pars_fragment:fb,map_particle_fragment:db,map_particle_pars_fragment:pb,metalnessmap_fragment:mb,metalnessmap_pars_fragment:gb,morphinstance_vertex:xb,morphcolor_vertex:bb,morphnormal_vertex:_b,morphtarget_pars_vertex:yb,morphtarget_vertex:vb,normal_fragment_begin:Mb,normal_fragment_maps:Eb,normal_pars_fragment:Sb,normal_pars_vertex:wb,normal_vertex:Tb,normalmap_pars_fragment:Ab,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Cb,clearcoat_pars_fragment:Pb,iridescence_pars_fragment:Ib,opaque_fragment:Db,packing:Lb,premultiplied_alpha_fragment:Fb,project_vertex:Ub,dithering_fragment:Nb,dithering_pars_fragment:Ob,roughnessmap_fragment:kb,roughnessmap_pars_fragment:Bb,shadowmap_pars_fragment:zb,shadowmap_pars_vertex:Hb,shadowmap_vertex:Vb,shadowmask_pars_fragment:Gb,skinbase_vertex:Wb,skinning_pars_vertex:qb,skinning_vertex:Xb,skinnormal_vertex:jb,specularmap_fragment:Kb,specularmap_pars_fragment:Yb,tonemapping_fragment:Jb,tonemapping_pars_fragment:Zb,transmission_fragment:$b,transmission_pars_fragment:Qb,uv_pars_fragment:e1,uv_pars_vertex:t1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:a1,backgroundCube_frag:o1,cube_vert:c1,cube_frag:l1,depth_vert:h1,depth_frag:u1,distanceRGBA_vert:f1,distanceRGBA_frag:d1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:x1,meshbasic_vert:b1,meshbasic_frag:_1,meshlambert_vert:y1,meshlambert_frag:v1,meshmatcap_vert:M1,meshmatcap_frag:E1,meshnormal_vert:S1,meshnormal_frag:w1,meshphong_vert:T1,meshphong_frag:A1,meshphysical_vert:R1,meshphysical_frag:C1,meshtoon_vert:P1,meshtoon_frag:I1,points_vert:D1,points_frag:L1,shadow_vert:F1,shadow_frag:U1,sprite_vert:N1,sprite_frag:O1},De={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},hi={basic:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ae(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:on([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:on([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:on([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ae(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:on([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:on([De.points,De.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:on([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:on([De.common,De.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:on([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:on([De.sprite,De.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:on([De.common,De.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:on([De.lights,De.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};hi.physical={uniforms:on([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var al={r:0,b:0,g:0},As=new Mn,k1=new Xe;function B1(s,e,t,n,i,r,a){let o=new Ae(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,w=m(b);w===null?p(o,c):w&&w.isColor&&(p(w,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){let w=m(v);w&&(w.isCubeTexture||w.mapping===za)?(h===void 0&&(h=new He(new nn(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Ts(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),As.copy(v.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(As)),h.material.toneMapped=lt.getTransfer(w.colorSpace)!==bt,(u!==w||f!==w.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new He(new Ut(2,2),new St({name:"BackgroundMaterial",uniforms:Ts(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=lt.getTransfer(w.colorSpace)!==bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(al,jh(s)),n.buffers.color.setClear(al.r,al.g,al.b,v,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:g,dispose:_}}function z1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(y,S,A,R,C){let P=!1,B=u(R,A,S);r!==B&&(r=B,l(r.object)),P=d(y,R,A,C),P&&m(y,R,A,C),C!==null&&e.update(C,s.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,v(y,S,A,R),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,S,A){let R=A.wireframe===!0,C=n[y.id];C===void 0&&(C={},n[y.id]=C);let P=C[S.id];P===void 0&&(P={},C[S.id]=P);let B=P[R];return B===void 0&&(B=f(c()),P[R]=B),B}function f(y){let S=[],A=[],R=[];for(let C=0;C<t;C++)S[C]=0,A[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:A,attributeDivisors:R,object:y,attributes:{},index:null}}function d(y,S,A,R){let C=r.attributes,P=S.attributes,B=0,U=A.getAttributes();for(let L in U)if(U[L].location>=0){let W=C[L],V=P[L];if(V===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),W===void 0||W.attribute!==V||V&&W.data!==V.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function m(y,S,A,R){let C={},P=S.attributes,B=0,U=A.getAttributes();for(let L in U)if(U[L].location>=0){let W=P[L];W===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));let V={};V.attribute=W,W&&W.data&&(V.data=W.data),C[L]=V,B++}r.attributes=C,r.attributesNum=B,r.index=R}function x(){let y=r.newAttributes;for(let S=0,A=y.length;S<A;S++)y[S]=0}function g(y){p(y,0)}function p(y,S){let A=r.newAttributes,R=r.enabledAttributes,C=r.attributeDivisors;A[y]=1,R[y]===0&&(s.enableVertexAttribArray(y),R[y]=1),C[y]!==S&&(s.vertexAttribDivisor(y,S),C[y]=S)}function _(){let y=r.newAttributes,S=r.enabledAttributes;for(let A=0,R=S.length;A<R;A++)S[A]!==y[A]&&(s.disableVertexAttribArray(A),S[A]=0)}function b(y,S,A,R,C,P,B){B===!0?s.vertexAttribIPointer(y,S,A,C,P):s.vertexAttribPointer(y,S,A,R,C,P)}function v(y,S,A,R){x();let C=R.attributes,P=A.getAttributes(),B=S.defaultAttributeValues;for(let U in P){let L=P[U];if(L.location>=0){let z=C[U];if(z===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let W=z.normalized,V=z.itemSize,q=e.get(z);if(q===void 0)continue;let j=q.buffer,oe=q.type,be=q.bytesPerElement,X=oe===s.INT||oe===s.UNSIGNED_INT||z.gpuType===wc;if(z.isInterleavedBufferAttribute){let K=z.data,le=K.stride,de=z.offset;if(K.isInstancedInterleavedBuffer){for(let ue=0;ue<L.locationSize;ue++)p(L.location+ue,K.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ue=0;ue<L.locationSize;ue++)g(L.location+ue);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ue=0;ue<L.locationSize;ue++)b(L.location+ue,V/L.locationSize,oe,W,le*be,(de+V/L.locationSize*ue)*be,X)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<L.locationSize;K++)p(L.location+K,z.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<L.locationSize;K++)g(L.location+K);s.bindBuffer(s.ARRAY_BUFFER,j);for(let K=0;K<L.locationSize;K++)b(L.location+K,V/L.locationSize,oe,W,V*be,V/L.locationSize*K*be,X)}}else if(B!==void 0){let W=B[U];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(L.location,W);break;case 3:s.vertexAttrib3fv(L.location,W);break;case 4:s.vertexAttrib4fv(L.location,W);break;default:s.vertexAttrib1fv(L.location,W)}}}}_()}function w(){D();for(let y in n){let S=n[y];for(let A in S){let R=S[A];for(let C in R)h(R[C].object),delete R[C];delete S[A]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let A in S){let R=S[A];for(let C in R)h(R[C].object),delete R[C];delete S[A]}delete n[y.id]}function T(y){for(let S in n){let A=n[S];if(A[y.id]===void 0)continue;let R=A[y.id];for(let C in R)h(R[C].object),delete R[C];delete A[y.id]}}function D(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function H1(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function V1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Sn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let D=T===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Kn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Dn&&!D)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function G1(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ei,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,b=_*4,v=p.clippingState||null;c.value=v,v=h(m,f,b,d);for(let w=0;w!==b;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function W1(s){let e=new WeakMap;function t(a,o){return o===Mc?a.mapping=Ms:o===Ec&&(a.mapping=Es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mc||o===Ec)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Qo(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var $i=4,ap=[.125,.215,.35,.446,.526,.582],Cs=20,q1=256,Xa=new ys,op=new Ae,$h=null,Qh=0,eu=0,tu=!1,X1=new F,Qi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=X1}=r;$h=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget($h,Qh,eu),this._renderer.xr.enabled=tu,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$h=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:At,minFilter:At,generateMipmaps:!1,type:ws,format:Sn,colorSpace:en,depthBuffer:!1},i=cp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=j1(r)),this._blurMaterial=Y1(r,e,t),this._ggxMaterial=K1(r,e,t)}return i}_compileMaterial(e){let t=new He(new gt,e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,n,i,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(op),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new nn,new Ze({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,p=!0):(g.color.copy(op),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;wr(i,v*w,b>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(x,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ms||e.mapping===Es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lp());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;wr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Xa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-$i?n-m+$i:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,wr(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(o,Xa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,wr(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(o,Xa)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Cs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Cs;g>Cs&&We(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let p=[],_=0;for(let T=0;T<Cs;++T){let D=T/x,M=Math.exp(-D*D/2);p.push(M),T===0?_+=M:T<g&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;let v=this._sizeLods[i],w=3*v*(i>b-$i?i-b+$i:0),E=4*(this._cubeSize-v);wr(t,w,E,3*v,2*v),c.setRenderTarget(t),c.render(u,Xa)}};function j1(s){let e=[],t=[],n=[],i=s,r=s-$i+1+ap.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-$i?c=ap[a-s+$i-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,D=E>2?0:-1,M=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];_.set(M,x*m*E),b.set(f,g*m*E);let y=[E,E,E,E,E,E];v.set(y,p*m*E)}let w=new gt;w.setAttribute("position",new Tt(_,x)),w.setAttribute("uv",new Tt(b,g)),w.setAttribute("faceIndex",new Tt(v,p)),n.push(new He(w,null)),i>$i&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function cp(s,e,t){let n=new pn(s,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function K1(s,e,t){return new St({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:q1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Y1(s,e,t){let n=new Float32Array(Cs),i=new F(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function lp(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function hp(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function J1(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Mc||c===Ec,h=c===Ms||c===Es;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Qi(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Qi(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Z1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&or("WebGLRenderer: "+n+" extension not supported."),i}}}function $1(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let b=0,v=_.length;b<v;b+=3){let w=_[b+0],E=_[b+1],T=_[b+2];f.push(w,E,E,T,T,w)}}else if(m!==void 0){let _=m.array;x=m.version;for(let b=0,v=_.length/3-1;b<v;b+=3){let w=b+0,E=b+1,T=b+2;f.push(w,E,E,T,T,w)}}else return;let g=new(qh(f)?oa:aa)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Q1(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function e_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function t_(s,e,t){let n=new WeakMap,i=new ht;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*w*4*u),T=new ra(E,v,w,u);T.type=Dn,T.needsUpdate=!0;let D=b*4;for(let y=0;y<u;y++){let S=g[y],A=p[y],R=_[y],C=v*w*4*y;for(let P=0;P<S.count;P++){let B=P*D;d===!0&&(i.fromBufferAttribute(S,P),E[C+B+0]=i.x,E[C+B+1]=i.y,E[C+B+2]=i.z,E[C+B+3]=0),m===!0&&(i.fromBufferAttribute(A,P),E[C+B+4]=i.x,E[C+B+5]=i.y,E[C+B+6]=i.z,E[C+B+7]=0),x===!0&&(i.fromBufferAttribute(R,P),E[C+B+8]=i.x,E[C+B+9]=i.y,E[C+B+10]=i.z,E[C+B+11]=R.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new pe(v,w)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function n_(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Cp=new Jt,up=new xa(1,1),Pp=new ra,Ip=new Zo,Dp=new la,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function Rr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=fp[i];if(r===void 0&&(r=new Float32Array(i),fp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ll(s,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function i_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function a_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function o_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;gp.set(n),s.uniformMatrix2fv(this.addr,!1,gp),jt(t,n)}}function c_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;mp.set(n),s.uniformMatrix3fv(this.addr,!1,mp),jt(t,n)}}function l_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;pp.set(n),s.uniformMatrix4fv(this.addr,!1,pp),jt(t,n)}}function h_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function f_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function d_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function p_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function m_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function g_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function x_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function b_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(up.compareFunction=Gh,r=up):r=Cp,t.setTexture2D(e||r,i)}function __(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ip,i)}function y_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Dp,i)}function v_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pp,i)}function M_(s){switch(s){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}function E_(s,e){s.uniform1fv(this.addr,e)}function S_(s,e){let t=Rr(e,this.size,2);s.uniform2fv(this.addr,t)}function w_(s,e){let t=Rr(e,this.size,3);s.uniform3fv(this.addr,t)}function T_(s,e){let t=Rr(e,this.size,4);s.uniform4fv(this.addr,t)}function A_(s,e){let t=Rr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function R_(s,e){let t=Rr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function C_(s,e){let t=Rr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function P_(s,e){s.uniform1iv(this.addr,e)}function I_(s,e){s.uniform2iv(this.addr,e)}function D_(s,e){s.uniform3iv(this.addr,e)}function L_(s,e){s.uniform4iv(this.addr,e)}function F_(s,e){s.uniform1uiv(this.addr,e)}function U_(s,e){s.uniform2uiv(this.addr,e)}function N_(s,e){s.uniform3uiv(this.addr,e)}function O_(s,e){s.uniform4uiv(this.addr,e)}function k_(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Cp,r[a])}function B_(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ip,r[a])}function z_(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Dp,r[a])}function H_(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Pp,r[a])}function V_(s){switch(s){case 5126:return E_;case 35664:return S_;case 35665:return w_;case 35666:return T_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return D_;case 35669:case 35673:return L_;case 5125:return F_;case 36294:return U_;case 36295:return N_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}var iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function xp(s,e){s.seq.push(e),s.map[e.id]=e}function G_(s,e,t){let n=s.name,i=n.length;for(nu.lastIndex=0;;){let r=nu.exec(n),a=nu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){xp(t,l===void 0?new iu(o,s,e):new su(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new ru(o),xp(t,u)),t=u}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);G_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function bp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var W_=37297,q_=0;function X_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _p=new et;function j_(s){lt._getMatrix(_p,lt.workingColorSpace,s);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case na:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X_(s.getShaderSource(e),o)}else return r}function K_(s,e){let t=j_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y_(s,e){let t;switch(e){case Id:t="Linear";break;case Dd:t="Reinhard";break;case Ld:t="Cineon";break;case Fd:t="ACESFilmic";break;case br:t="AgX";break;case Nd:t="Neutral";break;case Ud:t="Custom";break;default:We("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new F;function J_(){lt.getLuminanceCoefficients(ol);let s=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function $_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ja(s){return s!==""}function vp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(s){return s.replace(ey,ny)}var ty=new Map;function ny(s,e){let t=tt[e];if(t===void 0){let n=ty.get(e);if(n!==void 0)t=tt[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return au(t)}var iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(s){return s.replace(iy,sy)}function sy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function ry(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===hd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ms:case Es:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Es:e="ENVMAP_MODE_REFRACTION";break}return e}function cy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lh:e="ENVMAP_BLENDING_MULTIPLY";break;case Cd:e="ENVMAP_BLENDING_MIX";break;case Pd:e="ENVMAP_BLENDING_ADD";break}return e}function ly(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ry(t),l=ay(t),h=oy(t),u=cy(t),f=ly(t),d=Z_(t),m=$_(r),x=i.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ja).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ja).join(`
`),p.length>0&&(p+=`
`)):(g=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?tt.tonemapping_pars_fragment:"",t.toneMapping!==Li?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=au(a),a=vp(a,t),a=Mp(a,t),o=au(o),o=vp(o,t),o=Mp(o,t),a=Ep(a),o=Ep(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+g+a,v=_+p+o,w=bp(i,i.VERTEX_SHADER,b),E=bp(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(S){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(x)||"",R=i.getShaderInfoLog(w)||"",C=i.getShaderInfoLog(E)||"",P=A.trim(),B=R.trim(),U=C.trim(),L=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,E);else{let W=yp(i,w,"vertex"),V=yp(i,E,"fragment");nt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+P+`
`+W+`
`+V)}else P!==""?We("WebGLProgram: Program Info Log:",P):(B===""||U==="")&&(z=!1);z&&(S.diagnostics={runnable:L,programLog:P,vertexShader:{log:B,prefix:g},fragmentShader:{log:U,prefix:p}})}i.deleteShader(w),i.deleteShader(E),D=new Tr(i,x),M=Q_(i,x)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,W_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var uy=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cu(e),t.set(e,n)),n}},cu=class{constructor(e){this.id=uy++,this.code=e,this.usedTimes=0}};function fy(s,e,t,n,i,r,a){let o=new lr,c=new ou,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,S,A,R){let C=A.fog,P=R.geometry,B=M.isMeshStandardMaterial?A.environment:null,U=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),L=U&&U.mapping===za?U.image.height:null,z=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&We("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=W!==void 0?W.length:0,q=0;P.morphAttributes.position!==void 0&&(q=1),P.morphAttributes.normal!==void 0&&(q=2),P.morphAttributes.color!==void 0&&(q=3);let j,oe,be,X;if(z){let ot=hi[z];j=ot.vertexShader,oe=ot.fragmentShader}else j=M.vertexShader,oe=M.fragmentShader,c.update(M),be=c.getVertexShaderID(M),X=c.getFragmentShaderID(M);let K=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),de=R.isInstancedMesh===!0,ue=R.isBatchedMesh===!0,Re=!!M.map,Oe=!!M.matcap,we=!!U,ie=!!M.aoMap,N=!!M.lightMap,Y=!!M.bumpMap,ne=!!M.normalMap,Z=!!M.displacementMap,ee=!!M.emissiveMap,ge=!!M.metalnessMap,he=!!M.roughnessMap,fe=M.anisotropy>0,O=M.clearcoat>0,I=M.dispersion>0,G=M.iridescence>0,te=M.sheen>0,ae=M.transmission>0,Q=fe&&!!M.anisotropyMap,ve=O&&!!M.clearcoatMap,_e=O&&!!M.clearcoatNormalMap,Ne=O&&!!M.clearcoatRoughnessMap,Ue=G&&!!M.iridescenceMap,xe=G&&!!M.iridescenceThicknessMap,Te=te&&!!M.sheenColorMap,ke=te&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Pe=!!M.specularColorMap,Ge=!!M.specularIntensityMap,H=ae&&!!M.transmissionMap,Ee=ae&&!!M.thicknessMap,Me=!!M.gradientMap,Se=!!M.alphaMap,me=M.alphaTest>0,ce=!!M.alphaHash,Ie=!!M.extensions,Ke=Li;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ke=s.toneMapping);let mt={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:j,fragmentShader:oe,defines:M.defines,customVertexShaderID:be,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ue,batchingColor:ue&&R._colorsTexture!==null,instancing:de,instancingColor:de&&R.instanceColor!==null,instancingMorph:de&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:en,alphaToCoverage:!!M.alphaToCoverage,map:Re,matcap:Oe,envMap:we,envMapMode:we&&U.mapping,envMapCubeUVHeight:L,aoMap:ie,lightMap:N,bumpMap:Y,normalMap:ne,displacementMap:f&&Z,emissiveMap:ee,normalMapObjectSpace:ne&&M.normalMapType===Hd,normalMapTangentSpace:ne&&M.normalMapType===Vh,metalnessMap:ge,roughnessMap:he,anisotropy:fe,anisotropyMap:Q,clearcoat:O,clearcoatMap:ve,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ne,dispersion:I,iridescence:G,iridescenceMap:Ue,iridescenceThicknessMap:xe,sheen:te,sheenColorMap:Te,sheenRoughnessMap:ke,specularMap:ze,specularColorMap:Pe,specularIntensityMap:Ge,transmission:ae,transmissionMap:H,thicknessMap:Ee,gradientMap:Me,opaque:M.transparent===!1&&M.blending===Si&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:me,alphaHash:ce,combine:M.combine,mapUv:Re&&x(M.map.channel),aoMapUv:ie&&x(M.aoMap.channel),lightMapUv:N&&x(M.lightMap.channel),bumpMapUv:Y&&x(M.bumpMap.channel),normalMapUv:ne&&x(M.normalMap.channel),displacementMapUv:Z&&x(M.displacementMap.channel),emissiveMapUv:ee&&x(M.emissiveMap.channel),metalnessMapUv:ge&&x(M.metalnessMap.channel),roughnessMapUv:he&&x(M.roughnessMap.channel),anisotropyMapUv:Q&&x(M.anisotropyMap.channel),clearcoatMapUv:ve&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(M.sheenRoughnessMap.channel),specularMapUv:ze&&x(M.specularMap.channel),specularColorMapUv:Pe&&x(M.specularColorMap.channel),specularIntensityMapUv:Ge&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:Ee&&x(M.thicknessMap.channel),alphaMapUv:Se&&x(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ne||fe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Re||Se),fog:!!C,useFog:M.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:R.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Re&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===bt,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nt,flipSided:M.side===Vt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ie&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&M.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)y.push(S),y.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(_(y,M),b(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let y=m[M.type],S;if(y){let A=hi[y];S=$d.clone(A.uniforms)}else S=M.uniforms;return S}function w(M,y){let S;for(let A=0,R=h.length;A<R;A++){let C=h[A];if(C.cacheKey===y){S=C,++S.usedTimes;break}}return S===void 0&&(S=new hy(s,y,M,r),h.push(S)),S}function E(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:D}}function dy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function py(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Tp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||py),n.length>1&&n.sort(f||wp),i.length>1&&i.sort(f||wp)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function my(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Tp,s.set(n,[a])):i>=r.length?(a=new Tp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function gy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ae};break;case"SpotLight":t={position:new F,direction:new F,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function xy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var by=0;function _y(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function yy(s){let e=new gy,t=xy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new Xe,a=new Xe;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,b=0,v=0,w=0,E=0,T=0;l.sort(_y);for(let M=0,y=l.length;M<y;M++){let S=l[M],A=S.color,R=S.intensity,C=S.distance,P=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=A.r*R,u+=A.g*R,f+=A.b*R;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],R);T++}else if(S.isDirectionalLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let U=S.shadow,L=t.get(S);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=S.shadow.matrix,_++}n.directional[d]=B,d++}else if(S.isSpotLight){let B=e.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(A).multiplyScalar(R),B.distance=C,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[x]=B;let U=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,U.updateMatrices(S),S.castShadow&&E++),n.spotLightMatrix[x]=U.matrix,S.castShadow){let L=t.get(S);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=P,v++}x++}else if(S.isRectAreaLight){let B=e.get(S);B.color.copy(A).multiplyScalar(R),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=B,g++}else if(S.isPointLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){let U=S.shadow,L=t.get(S);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,L.shadowCameraNear=U.camera.near,L.shadowCameraFar=U.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=S.shadow.matrix,b++}n.point[m]=B,m++}else if(S.isHemisphereLight){let B=e.get(S);B.skyColor.copy(S.color).multiplyScalar(R),B.groundColor.copy(S.groundColor).multiplyScalar(R),n.hemi[p]=B,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==_||D.numPointShadows!==b||D.numSpotShadows!==v||D.numSpotMaps!==w||D.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,D.directionalLength=d,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=_,D.numPointShadows=b,D.numSpotShadows=v,D.numSpotMaps=w,D.numLightProbes=T,n.version=by++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let b=l[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(b.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Ap(s){let e=new yy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function vy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Ap(s),e.set(i,[o])):r>=a.length?(o=new Ap(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`;function Sy(s,e,t){let n=new Ki,i=new pe,r=new pe,a=new ht,o=new ac({depthPacking:zd}),c=new oc,l={},h=t.maxTextureSize,u={[Wn]:Vt,[Vt]:Wn,[Nt]:Nt},f=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:My,fragmentShader:Ey}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new gt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(E,T,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),y=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),A=s.state;A.setBlending(li),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let R=p!==ci&&this.type===ci,C=p===ci&&this.type!==ci;for(let P=0,B=E.length;P<B;P++){let U=E[P],L=U.shadow;if(L===void 0){We("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let z=L.getFrameExtents();if(i.multiply(z),r.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,L.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,L.mapSize.y=r.y)),L.map===null||R===!0||C===!0){let V=this.type!==ci?{minFilter:Qt,magFilter:Qt}:{};L.map!==null&&L.map.dispose(),L.map=new pn(i.x,i.y,V),L.map.texture.name=U.name+".shadowMap",L.camera.updateProjectionMatrix()}s.setRenderTarget(L.map),s.clear();let W=L.getViewportCount();for(let V=0;V<W;V++){let q=L.getViewport(V);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),A.viewport(a),L.updateMatrices(U,V),n=L.getFrustum(),v(T,D,L.camera,U,this.type)}L.isPointLightShadow!==!0&&this.type===ci&&_(L,D),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,y,S)};function _(E,T){let D=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,D,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,D,d,x,null)}function b(E,T,D,M){let y=null,S=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)y=S;else if(y=D.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let A=y.uuid,R=T.uuid,C=l[A];C===void 0&&(C={},l[A]=C);let P=C[R];P===void 0&&(P=y.clone(),C[R]=P,T.addEventListener("dispose",w)),y=P}if(y.visible=T.visible,y.wireframe=T.wireframe,M===ci?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let A=s.properties.get(y);A.light=D}return y}function v(E,T,D,M,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===ci)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let R=e.update(E),C=E.material;if(Array.isArray(C)){let P=R.groups;for(let B=0,U=P.length;B<U;B++){let L=P[B],z=C[L.materialIndex];if(z&&z.visible){let W=b(E,z,M,y);E.onBeforeShadow(s,E,T,D,R,W,L),s.renderBufferDirect(D,null,R,W,E,L),E.onAfterShadow(s,E,T,D,R,W,L)}}}else if(C.visible){let P=b(E,C,M,y);E.onBeforeShadow(s,E,T,D,R,P,null),s.renderBufferDirect(D,null,R,P,E,null),E.onAfterShadow(s,E,T,D,R,P,null)}}let A=E.children;for(let R=0,C=A.length;R<C;R++)v(A[R],T,D,M,y)}function w(E){E.target.removeEventListener("dispose",w);for(let D in l){let M=l[D],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var wy={[mc]:gc,[xc]:yc,[bc]:vc,[ls]:_c,[gc]:mc,[yc]:xc,[vc]:bc,[_c]:ls};function Ty(s,e){function t(){let H=!1,Ee=new ht,Me=null,Se=new ht(0,0,0,0);return{setMask:function(me){Me!==me&&!H&&(s.colorMask(me,me,me,me),Me=me)},setLocked:function(me){H=me},setClear:function(me,ce,Ie,Ke,mt){mt===!0&&(me*=Ke,ce*=Ke,Ie*=Ke),Ee.set(me,ce,Ie,Ke),Se.equals(Ee)===!1&&(s.clearColor(me,ce,Ie,Ke),Se.copy(Ee))},reset:function(){H=!1,Me=null,Se.set(-1,0,0,0)}}}function n(){let H=!1,Ee=!1,Me=null,Se=null,me=null;return{setReversed:function(ce){if(Ee!==ce){let Ie=e.get("EXT_clip_control");ce?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Ee=ce;let Ke=me;me=null,this.setClear(Ke)}},getReversed:function(){return Ee},setTest:function(ce){ce?K(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(ce){Me!==ce&&!H&&(s.depthMask(ce),Me=ce)},setFunc:function(ce){if(Ee&&(ce=wy[ce]),Se!==ce){switch(ce){case mc:s.depthFunc(s.NEVER);break;case gc:s.depthFunc(s.ALWAYS);break;case xc:s.depthFunc(s.LESS);break;case ls:s.depthFunc(s.LEQUAL);break;case bc:s.depthFunc(s.EQUAL);break;case _c:s.depthFunc(s.GEQUAL);break;case yc:s.depthFunc(s.GREATER);break;case vc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=ce}},setLocked:function(ce){H=ce},setClear:function(ce){me!==ce&&(Ee&&(ce=1-ce),s.clearDepth(ce),me=ce)},reset:function(){H=!1,Me=null,Se=null,me=null,Ee=!1}}}function i(){let H=!1,Ee=null,Me=null,Se=null,me=null,ce=null,Ie=null,Ke=null,mt=null;return{setTest:function(ot){H||(ot?K(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(ot){Ee!==ot&&!H&&(s.stencilMask(ot),Ee=ot)},setFunc:function(ot,$t,Qe){(Me!==ot||Se!==$t||me!==Qe)&&(s.stencilFunc(ot,$t,Qe),Me=ot,Se=$t,me=Qe)},setOp:function(ot,$t,Qe){(ce!==ot||Ie!==$t||Ke!==Qe)&&(s.stencilOp(ot,$t,Qe),ce=ot,Ie=$t,Ke=Qe)},setLocked:function(ot){H=ot},setClear:function(ot){mt!==ot&&(s.clearStencil(ot),mt=ot)},reset:function(){H=!1,Ee=null,Me=null,Se=null,me=null,ce=null,Ie=null,Ke=null,mt=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,b=null,v=null,w=null,E=null,T=new Ae(0,0,0),D=0,M=!1,y=null,S=null,A=null,R=null,C=null,P=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,U=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=U>=1):L.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=U>=2);let z=null,W={},V=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),j=new ht().fromArray(V),oe=new ht().fromArray(q);function be(H,Ee,Me,Se){let me=new Uint8Array(4),ce=s.createTexture();s.bindTexture(H,ce),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<Me;Ie++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Ee,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(Ee+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return ce}let X={};X[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(s.DEPTH_TEST),a.setFunc(ls),Y(!1),ne(Ch),K(s.CULL_FACE),ie(li);function K(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function le(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function de(H,Ee){return u[H]!==Ee?(s.bindFramebuffer(H,Ee),u[H]=Ee,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ee),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ee),!0):!1}function ue(H,Ee){let Me=d,Se=!1;if(H){Me=f.get(Ee),Me===void 0&&(Me=[],f.set(Ee,Me));let me=H.textures;if(Me.length!==me.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Ie=me.length;ce<Ie;ce++)Me[ce]=s.COLOR_ATTACHMENT0+ce;Me.length=me.length,Se=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Se=!0);Se&&s.drawBuffers(Me)}function Re(H){return m!==H?(s.useProgram(H),m=H,!0):!1}let Oe={[qi]:s.FUNC_ADD,[fd]:s.FUNC_SUBTRACT,[dd]:s.FUNC_REVERSE_SUBTRACT};Oe[pd]=s.MIN,Oe[md]=s.MAX;let we={[gd]:s.ZERO,[xd]:s.ONE,[bd]:s.SRC_COLOR,[Xo]:s.SRC_ALPHA,[Sd]:s.SRC_ALPHA_SATURATE,[Md]:s.DST_COLOR,[yd]:s.DST_ALPHA,[_d]:s.ONE_MINUS_SRC_COLOR,[jo]:s.ONE_MINUS_SRC_ALPHA,[Ed]:s.ONE_MINUS_DST_COLOR,[vd]:s.ONE_MINUS_DST_ALPHA,[wd]:s.CONSTANT_COLOR,[Td]:s.ONE_MINUS_CONSTANT_COLOR,[Ad]:s.CONSTANT_ALPHA,[Rd]:s.ONE_MINUS_CONSTANT_ALPHA};function ie(H,Ee,Me,Se,me,ce,Ie,Ke,mt,ot){if(H===li){x===!0&&(le(s.BLEND),x=!1);return}if(x===!1&&(K(s.BLEND),x=!0),H!==ud){if(H!==g||ot!==M){if((p!==qi||v!==qi)&&(s.blendEquation(s.FUNC_ADD),p=qi,v=qi),ot)switch(H){case Si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jn:s.blendFunc(s.ONE,s.ONE);break;case Ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:nt("WebGLState: Invalid blending: ",H);break}else switch(H){case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ih:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",H);break}_=null,b=null,w=null,E=null,T.set(0,0,0),D=0,g=H,M=ot}return}me=me||Ee,ce=ce||Me,Ie=Ie||Se,(Ee!==p||me!==v)&&(s.blendEquationSeparate(Oe[Ee],Oe[me]),p=Ee,v=me),(Me!==_||Se!==b||ce!==w||Ie!==E)&&(s.blendFuncSeparate(we[Me],we[Se],we[ce],we[Ie]),_=Me,b=Se,w=ce,E=Ie),(Ke.equals(T)===!1||mt!==D)&&(s.blendColor(Ke.r,Ke.g,Ke.b,mt),T.copy(Ke),D=mt),g=H,M=!1}function N(H,Ee){H.side===Nt?le(s.CULL_FACE):K(s.CULL_FACE);let Me=H.side===Vt;Ee&&(Me=!Me),Y(Me),H.blending===Si&&H.transparent===!1?ie(li):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Se=H.stencilWrite;o.setTest(Se),Se&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ee(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Y(H){y!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),y=H)}function ne(H){H!==cd?(K(s.CULL_FACE),H!==S&&(H===Ch?s.cullFace(s.BACK):H===ld?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),S=H}function Z(H){H!==A&&(B&&s.lineWidth(H),A=H)}function ee(H,Ee,Me){H?(K(s.POLYGON_OFFSET_FILL),(R!==Ee||C!==Me)&&(s.polygonOffset(Ee,Me),R=Ee,C=Me)):le(s.POLYGON_OFFSET_FILL)}function ge(H){H?K(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function he(H){H===void 0&&(H=s.TEXTURE0+P-1),z!==H&&(s.activeTexture(H),z=H)}function fe(H,Ee,Me){Me===void 0&&(z===null?Me=s.TEXTURE0+P-1:Me=z);let Se=W[Me];Se===void 0&&(Se={type:void 0,texture:void 0},W[Me]=Se),(Se.type!==H||Se.texture!==Ee)&&(z!==Me&&(s.activeTexture(Me),z=Me),s.bindTexture(H,Ee||X[H]),Se.type=H,Se.texture=Ee)}function O(){let H=W[z];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function I(){try{s.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function te(){try{s.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function ae(){try{s.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function _e(){try{s.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Ne(){try{s.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Ue(){try{s.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function xe(){try{s.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Te(H){j.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),j.copy(H))}function ke(H){oe.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function ze(H,Ee){let Me=l.get(Ee);Me===void 0&&(Me=new WeakMap,l.set(Ee,Me));let Se=Me.get(H);Se===void 0&&(Se=s.getUniformBlockIndex(Ee,H.name),Me.set(H,Se))}function Pe(H,Ee){let Se=l.get(Ee).get(H);c.get(Ee)!==Se&&(s.uniformBlockBinding(Ee,Se,H.__bindingPointIndex),c.set(Ee,Se))}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},z=null,W={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,b=null,v=null,w=null,E=null,T=new Ae(0,0,0),D=0,M=!1,y=null,S=null,A=null,R=null,C=null,j.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:le,bindFramebuffer:de,drawBuffers:ue,useProgram:Re,setBlending:ie,setMaterial:N,setFlipSided:Y,setCullFace:ne,setLineWidth:Z,setPolygonOffset:ee,setScissorTest:ge,activeTexture:he,bindTexture:fe,unbindTexture:O,compressedTexImage2D:I,compressedTexImage3D:G,texImage2D:Ue,texImage3D:xe,updateUBOMapping:ze,uniformBlockBinding:Pe,texStorage2D:_e,texStorage3D:Ne,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:Q,compressedTexSubImage3D:ve,scissor:Te,viewport:ke,reset:Ge}}function Ay(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,I){return d?new OffscreenCanvas(O,I):rr("canvas")}function x(O,I,G){let te=1,ae=fe(O);if((ae.width>G||ae.height>G)&&(te=G/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Q=Math.floor(te*ae.width),ve=Math.floor(te*ae.height);u===void 0&&(u=m(Q,ve));let _e=I?m(Q,ve):u;return _e.width=Q,_e.height=ve,_e.getContext("2d").drawImage(O,0,0,Q,ve),We("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+ve+")."),_e}else return"data"in O&&We("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),O;return O}function g(O){return O.generateMipmaps}function p(O){s.generateMipmap(O)}function _(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(O,I,G,te,ae=!1){if(O!==null){if(s[O]!==void 0)return s[O];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Q=I;if(I===s.RED&&(G===s.FLOAT&&(Q=s.R32F),G===s.HALF_FLOAT&&(Q=s.R16F),G===s.UNSIGNED_BYTE&&(Q=s.R8)),I===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.R8UI),G===s.UNSIGNED_SHORT&&(Q=s.R16UI),G===s.UNSIGNED_INT&&(Q=s.R32UI),G===s.BYTE&&(Q=s.R8I),G===s.SHORT&&(Q=s.R16I),G===s.INT&&(Q=s.R32I)),I===s.RG&&(G===s.FLOAT&&(Q=s.RG32F),G===s.HALF_FLOAT&&(Q=s.RG16F),G===s.UNSIGNED_BYTE&&(Q=s.RG8)),I===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RG8UI),G===s.UNSIGNED_SHORT&&(Q=s.RG16UI),G===s.UNSIGNED_INT&&(Q=s.RG32UI),G===s.BYTE&&(Q=s.RG8I),G===s.SHORT&&(Q=s.RG16I),G===s.INT&&(Q=s.RG32I)),I===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),G===s.UNSIGNED_INT&&(Q=s.RGB32UI),G===s.BYTE&&(Q=s.RGB8I),G===s.SHORT&&(Q=s.RGB16I),G===s.INT&&(Q=s.RGB32I)),I===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),G===s.UNSIGNED_INT&&(Q=s.RGBA32UI),G===s.BYTE&&(Q=s.RGBA8I),G===s.SHORT&&(Q=s.RGBA16I),G===s.INT&&(Q=s.RGBA32I)),I===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),I===s.RGBA){let ve=ae?na:lt.getTransfer(te);G===s.FLOAT&&(Q=s.RGBA32F),G===s.HALF_FLOAT&&(Q=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Q=ve===bt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(O,I){let G;return O?I===null||I===Zi||I===vr?G=s.DEPTH24_STENCIL8:I===Dn?G=s.DEPTH32F_STENCIL8:I===yr&&(G=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Zi||I===vr?G=s.DEPTH_COMPONENT24:I===Dn?G=s.DEPTH_COMPONENT32F:I===yr&&(G=s.DEPTH_COMPONENT16),G}function w(O,I){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Qt&&O.minFilter!==At?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function E(O){let I=O.target;I.removeEventListener("dispose",E),D(I),I.isVideoTexture&&h.delete(I)}function T(O){let I=O.target;I.removeEventListener("dispose",T),y(I)}function D(O){let I=n.get(O);if(I.__webglInit===void 0)return;let G=O.source,te=f.get(G);if(te){let ae=te[I.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(O),Object.keys(te).length===0&&f.delete(G)}n.remove(O)}function M(O){let I=n.get(O);s.deleteTexture(I.__webglTexture);let G=O.source,te=f.get(G);delete te[I.__cacheKey],a.memory.textures--}function y(O){let I=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(I.__webglFramebuffer[te]))for(let ae=0;ae<I.__webglFramebuffer[te].length;ae++)s.deleteFramebuffer(I.__webglFramebuffer[te][ae]);else s.deleteFramebuffer(I.__webglFramebuffer[te]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[te])}else{if(Array.isArray(I.__webglFramebuffer))for(let te=0;te<I.__webglFramebuffer.length;te++)s.deleteFramebuffer(I.__webglFramebuffer[te]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let te=0;te<I.__webglColorRenderbuffer.length;te++)I.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[te]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let G=O.textures;for(let te=0,ae=G.length;te<ae;te++){let Q=n.get(G[te]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[te])}n.remove(O)}let S=0;function A(){S=0}function R(){let O=S;return O>=i.maxTextures&&We("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),S+=1,O}function C(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function P(O,I){let G=n.get(O);if(O.isVideoTexture&&ge(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&G.__version!==O.version){let te=O.image;if(te===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,O,I);return}}else O.isExternalTexture&&(G.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+I)}function B(O,I){let G=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&G.__version!==O.version){X(G,O,I);return}else O.isExternalTexture&&(G.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+I)}function U(O,I){let G=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&G.__version!==O.version){X(G,O,I);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+I)}function L(O,I){let G=n.get(O);if(O.version>0&&G.__version!==O.version){K(G,O,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+I)}let z={[Pn]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[ir]:s.MIRRORED_REPEAT},W={[Qt]:s.NEAREST,[Sc]:s.NEAREST_MIPMAP_NEAREST,[Ss]:s.NEAREST_MIPMAP_LINEAR,[At]:s.LINEAR,[_r]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},V={[Vd]:s.NEVER,[Kd]:s.ALWAYS,[Gd]:s.LESS,[Gh]:s.LEQUAL,[Wd]:s.EQUAL,[jd]:s.GEQUAL,[qd]:s.GREATER,[Xd]:s.NOTEQUAL};function q(O,I){if(I.type===Dn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===At||I.magFilter===_r||I.magFilter===Ss||I.magFilter===sn||I.minFilter===At||I.minFilter===_r||I.minFilter===Ss||I.minFilter===sn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,z[I.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,z[I.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,z[I.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,W[I.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,W[I.minFilter]),I.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,V[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Qt||I.minFilter!==Ss&&I.minFilter!==sn||I.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function j(O,I){let G=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",E));let te=I.source,ae=f.get(te);ae===void 0&&(ae={},f.set(te,ae));let Q=C(I);if(Q!==O.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ae[Q].usedTimes++;let ve=ae[O.__cacheKey];ve!==void 0&&(ae[O.__cacheKey].usedTimes--,ve.usedTimes===0&&M(I)),O.__cacheKey=Q,O.__webglTexture=ae[Q].texture}return G}function oe(O,I,G){return Math.floor(Math.floor(O/G)/I)}function be(O,I,G,te){let Q=O.updateRanges;if(Q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,G,te,I.data);else{Q.sort((xe,Te)=>xe.start-Te.start);let ve=0;for(let xe=1;xe<Q.length;xe++){let Te=Q[ve],ke=Q[xe],ze=Te.start+Te.count,Pe=oe(ke.start,I.width,4),Ge=oe(Te.start,I.width,4);ke.start<=ze+1&&Pe===Ge&&oe(ke.start+ke.count-1,I.width,4)===Pe?Te.count=Math.max(Te.count,ke.start+ke.count-Te.start):(++ve,Q[ve]=ke)}Q.length=ve+1;let _e=s.getParameter(s.UNPACK_ROW_LENGTH),Ne=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let xe=0,Te=Q.length;xe<Te;xe++){let ke=Q[xe],ze=Math.floor(ke.start/4),Pe=Math.ceil(ke.count/4),Ge=ze%I.width,H=Math.floor(ze/I.width),Ee=Pe,Me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,Ge,H,Ee,Me,G,te,I.data)}O.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,_e),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function X(O,I,G){let te=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(te=s.TEXTURE_3D);let ae=j(O,I),Q=I.source;t.bindTexture(te,O.__webglTexture,s.TEXTURE0+G);let ve=n.get(Q);if(Q.version!==ve.__version||ae===!0){t.activeTexture(s.TEXTURE0+G);let _e=lt.getPrimaries(lt.workingColorSpace),Ne=I.colorSpace===Fi?null:lt.getPrimaries(I.colorSpace),Ue=I.colorSpace===Fi||_e===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let xe=x(I.image,!1,i.maxTextureSize);xe=he(I,xe);let Te=r.convert(I.format,I.colorSpace),ke=r.convert(I.type),ze=b(I.internalFormat,Te,ke,I.colorSpace,I.isVideoTexture);q(te,I);let Pe,Ge=I.mipmaps,H=I.isVideoTexture!==!0,Ee=ve.__version===void 0||ae===!0,Me=Q.dataReady,Se=w(I,xe);if(I.isDepthTexture)ze=v(I.format===Mr,I.type),Ee&&(H?t.texStorage2D(s.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(s.TEXTURE_2D,0,ze,xe.width,xe.height,0,Te,ke,null));else if(I.isDataTexture)if(Ge.length>0){H&&Ee&&t.texStorage2D(s.TEXTURE_2D,Se,ze,Ge[0].width,Ge[0].height);for(let me=0,ce=Ge.length;me<ce;me++)Pe=Ge[me],H?Me&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Pe.width,Pe.height,Te,ke,Pe.data):t.texImage2D(s.TEXTURE_2D,me,ze,Pe.width,Pe.height,0,Te,ke,Pe.data);I.generateMipmaps=!1}else H?(Ee&&t.texStorage2D(s.TEXTURE_2D,Se,ze,xe.width,xe.height),Me&&be(I,xe,Te,ke)):t.texImage2D(s.TEXTURE_2D,0,ze,xe.width,xe.height,0,Te,ke,xe.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){H&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,ze,Ge[0].width,Ge[0].height,xe.depth);for(let me=0,ce=Ge.length;me<ce;me++)if(Pe=Ge[me],I.format!==Sn)if(Te!==null)if(H){if(Me)if(I.layerUpdates.size>0){let Ie=Zh(Pe.width,Pe.height,I.format,I.type);for(let Ke of I.layerUpdates){let mt=Pe.data.subarray(Ke*Ie/Pe.data.BYTES_PER_ELEMENT,(Ke+1)*Ie/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Ke,Pe.width,Pe.height,1,Te,mt)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Pe.width,Pe.height,xe.depth,Te,Pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,ze,Pe.width,Pe.height,xe.depth,0,Pe.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Pe.width,Pe.height,xe.depth,Te,ke,Pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,ze,Pe.width,Pe.height,xe.depth,0,Te,ke,Pe.data)}else{H&&Ee&&t.texStorage2D(s.TEXTURE_2D,Se,ze,Ge[0].width,Ge[0].height);for(let me=0,ce=Ge.length;me<ce;me++)Pe=Ge[me],I.format!==Sn?Te!==null?H?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,Pe.width,Pe.height,Te,Pe.data):t.compressedTexImage2D(s.TEXTURE_2D,me,ze,Pe.width,Pe.height,0,Pe.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Me&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Pe.width,Pe.height,Te,ke,Pe.data):t.texImage2D(s.TEXTURE_2D,me,ze,Pe.width,Pe.height,0,Te,ke,Pe.data)}else if(I.isDataArrayTexture)if(H){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,ze,xe.width,xe.height,xe.depth),Me)if(I.layerUpdates.size>0){let me=Zh(xe.width,xe.height,I.format,I.type);for(let ce of I.layerUpdates){let Ie=xe.data.subarray(ce*me/xe.data.BYTES_PER_ELEMENT,(ce+1)*me/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,xe.width,xe.height,1,Te,ke,Ie)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Te,ke,xe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Te,ke,xe.data);else if(I.isData3DTexture)H?(Ee&&t.texStorage3D(s.TEXTURE_3D,Se,ze,xe.width,xe.height,xe.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Te,ke,xe.data)):t.texImage3D(s.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Te,ke,xe.data);else if(I.isFramebufferTexture){if(Ee)if(H)t.texStorage2D(s.TEXTURE_2D,Se,ze,xe.width,xe.height);else{let me=xe.width,ce=xe.height;for(let Ie=0;Ie<Se;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,ze,me,ce,0,Te,ke,null),me>>=1,ce>>=1}}else if(Ge.length>0){if(H&&Ee){let me=fe(Ge[0]);t.texStorage2D(s.TEXTURE_2D,Se,ze,me.width,me.height)}for(let me=0,ce=Ge.length;me<ce;me++)Pe=Ge[me],H?Me&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Te,ke,Pe):t.texImage2D(s.TEXTURE_2D,me,ze,Te,ke,Pe);I.generateMipmaps=!1}else if(H){if(Ee){let me=fe(xe);t.texStorage2D(s.TEXTURE_2D,Se,ze,me.width,me.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,ke,xe)}else t.texImage2D(s.TEXTURE_2D,0,ze,Te,ke,xe);g(I)&&p(te),ve.__version=Q.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function K(O,I,G){if(I.image.length!==6)return;let te=j(O,I),ae=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+G);let Q=n.get(ae);if(ae.version!==Q.__version||te===!0){t.activeTexture(s.TEXTURE0+G);let ve=lt.getPrimaries(lt.workingColorSpace),_e=I.colorSpace===Fi?null:lt.getPrimaries(I.colorSpace),Ne=I.colorSpace===Fi||ve===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Ue=I.isCompressedTexture||I.image[0].isCompressedTexture,xe=I.image[0]&&I.image[0].isDataTexture,Te=[];for(let ce=0;ce<6;ce++)!Ue&&!xe?Te[ce]=x(I.image[ce],!0,i.maxCubemapSize):Te[ce]=xe?I.image[ce].image:I.image[ce],Te[ce]=he(I,Te[ce]);let ke=Te[0],ze=r.convert(I.format,I.colorSpace),Pe=r.convert(I.type),Ge=b(I.internalFormat,ze,Pe,I.colorSpace),H=I.isVideoTexture!==!0,Ee=Q.__version===void 0||te===!0,Me=ae.dataReady,Se=w(I,ke);q(s.TEXTURE_CUBE_MAP,I);let me;if(Ue){H&&Ee&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Ge,ke.width,ke.height);for(let ce=0;ce<6;ce++){me=Te[ce].mipmaps;for(let Ie=0;Ie<me.length;Ie++){let Ke=me[Ie];I.format!==Sn?ze!==null?H?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,0,0,Ke.width,Ke.height,ze,Ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,Ge,Ke.width,Ke.height,0,Ke.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,0,0,Ke.width,Ke.height,ze,Pe,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,Ge,Ke.width,Ke.height,0,ze,Pe,Ke.data)}}}else{if(me=I.mipmaps,H&&Ee){me.length>0&&Se++;let ce=fe(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Ge,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(xe){H?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Te[ce].width,Te[ce].height,ze,Pe,Te[ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ge,Te[ce].width,Te[ce].height,0,ze,Pe,Te[ce].data);for(let Ie=0;Ie<me.length;Ie++){let mt=me[Ie].image[ce].image;H?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,0,0,mt.width,mt.height,ze,Pe,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,Ge,mt.width,mt.height,0,ze,Pe,mt.data)}}else{H?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ze,Pe,Te[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ge,ze,Pe,Te[ce]);for(let Ie=0;Ie<me.length;Ie++){let Ke=me[Ie];H?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,0,0,ze,Pe,Ke.image[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,Ge,ze,Pe,Ke.image[ce])}}}g(I)&&p(s.TEXTURE_CUBE_MAP),Q.__version=ae.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function le(O,I,G,te,ae,Q){let ve=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),Ne=b(G.internalFormat,ve,_e,G.colorSpace),Ue=n.get(I),xe=n.get(G);if(xe.__renderTarget=I,!Ue.__hasExternalTextures){let Te=Math.max(1,I.width>>Q),ke=Math.max(1,I.height>>Q);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,Ne,Te,ke,I.depth,0,ve,_e,null):t.texImage2D(ae,Q,Ne,Te,ke,0,ve,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),ee(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,ae,xe.__webglTexture,0,Z(I)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,ae,xe.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(O,I,G){if(s.bindRenderbuffer(s.RENDERBUFFER,O),I.depthBuffer){let te=I.depthTexture,ae=te&&te.isDepthTexture?te.type:null,Q=v(I.stencilBuffer,ae),ve=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=Z(I);ee(I)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,Q,I.width,I.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,Q,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Q,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,O)}else{let te=I.textures;for(let ae=0;ae<te.length;ae++){let Q=te[ae],ve=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),Ne=b(Q.internalFormat,ve,_e,Q.colorSpace),Ue=Z(I);G&&ee(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Ne,I.width,I.height):ee(I)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,Ne,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(O,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(I.depthTexture);te.__renderTarget=I,(!te.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),P(I.depthTexture,0);let ae=te.__webglTexture,Q=Z(I);if(I.depthTexture.format===sr)ee(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(I.depthTexture.format===Mr)ee(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Re(O){let I=n.get(O),G=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let te=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),te){let ae=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),I.__depthDisposeCallback=ae}I.__boundDepthTexture=te}if(O.depthTexture&&!I.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let te=O.texture.mipmaps;te&&te.length>0?ue(I.__webglFramebuffer[0],O):ue(I.__webglFramebuffer,O)}else if(G){I.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[te]),I.__webglDepthbuffer[te]===void 0)I.__webglDepthbuffer[te]=s.createRenderbuffer(),de(I.__webglDepthbuffer[te],O,!1);else{let ae=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=I.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,Q)}}else{let te=O.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),de(I.__webglDepthbuffer,O,!1);else{let ae=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,Q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(O,I,G){let te=n.get(O);I!==void 0&&le(te.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Re(O)}function we(O){let I=O.texture,G=n.get(O),te=n.get(I);O.addEventListener("dispose",T);let ae=O.textures,Q=O.isWebGLCubeRenderTarget===!0,ve=ae.length>1;if(ve||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=I.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let Ne=0;Ne<I.mipmaps.length;Ne++)G.__webglFramebuffer[_e][Ne]=s.createFramebuffer()}else G.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<I.mipmaps.length;_e++)G.__webglFramebuffer[_e]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ve)for(let _e=0,Ne=ae.length;_e<Ne;_e++){let Ue=n.get(ae[_e]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(O.samples>0&&ee(O)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<ae.length;_e++){let Ne=ae[_e];G.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);let Ue=r.convert(Ne.format,Ne.colorSpace),xe=r.convert(Ne.type),Te=b(Ne.internalFormat,Ue,xe,Ne.colorSpace,O.isXRRenderTarget===!0),ke=Z(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Te,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),de(G.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),q(s.TEXTURE_CUBE_MAP,I);for(let _e=0;_e<6;_e++)if(I.mipmaps&&I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)le(G.__webglFramebuffer[_e][Ne],O,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ne);else le(G.__webglFramebuffer[_e],O,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(I)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let _e=0,Ne=ae.length;_e<Ne;_e++){let Ue=ae[_e],xe=n.get(Ue),Te=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Te=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,xe.__webglTexture),q(Te,Ue),le(G.__webglFramebuffer,O,Ue,s.COLOR_ATTACHMENT0+_e,Te,0),g(Ue)&&p(Te)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(_e=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),q(_e,I),I.mipmaps&&I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)le(G.__webglFramebuffer[Ne],O,I,s.COLOR_ATTACHMENT0,_e,Ne);else le(G.__webglFramebuffer,O,I,s.COLOR_ATTACHMENT0,_e,0);g(I)&&p(_e),t.unbindTexture()}O.depthBuffer&&Re(O)}function ie(O){let I=O.textures;for(let G=0,te=I.length;G<te;G++){let ae=I[G];if(g(ae)){let Q=_(O),ve=n.get(ae).__webglTexture;t.bindTexture(Q,ve),p(Q),t.unbindTexture()}}}let N=[],Y=[];function ne(O){if(O.samples>0){if(ee(O)===!1){let I=O.textures,G=O.width,te=O.height,ae=s.COLOR_BUFFER_BIT,Q=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(O),_e=I.length>1;if(_e)for(let Ue=0;Ue<I.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Ne=O.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ue=0;Ue<I.length;Ue++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ue]);let xe=n.get(I[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xe,0)}s.blitFramebuffer(0,0,G,te,0,0,G,te,ae,s.NEAREST),c===!0&&(N.length=0,Y.length=0,N.push(s.COLOR_ATTACHMENT0+Ue),O.depthBuffer&&O.resolveDepthBuffer===!1&&(N.push(Q),Y.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let Ue=0;Ue<I.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ue]);let xe=n.get(I[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let I=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function Z(O){return Math.min(i.maxSamples,O.samples)}function ee(O){let I=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ge(O){let I=a.render.frame;h.get(O)!==I&&(h.set(O,I),O.update())}function he(O,I){let G=O.colorSpace,te=O.format,ae=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||G!==en&&G!==Fi&&(lt.getTransfer(G)===bt?(te!==Sn||ae!==Kn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),I}function fe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=A,this.setTexture2D=P,this.setTexture2DArray=B,this.setTexture3D=U,this.setTextureCube=L,this.rebindTextures=Oe,this.setupRenderTarget=we,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ee}function Ry(s,e){function t(n,i=Fi){let r,a=lt.getTransfer(i);if(n===Kn)return s.UNSIGNED_BYTE;if(n===Tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return s.BYTE;if(n===Nh)return s.SHORT;if(n===yr)return s.UNSIGNED_SHORT;if(n===wc)return s.INT;if(n===Zi)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===ws)return s.HALF_FLOAT;if(n===Bh)return s.ALPHA;if(n===zh)return s.RGB;if(n===Sn)return s.RGBA;if(n===sr)return s.DEPTH_COMPONENT;if(n===Mr)return s.DEPTH_STENCIL;if(n===Rc)return s.RED;if(n===Cc)return s.RED_INTEGER;if(n===Er)return s.RG;if(n===Pc)return s.RG_INTEGER;if(n===Ic)return s.RGBA_INTEGER;if(n===Ha||n===Va||n===Ga||n===Wa)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dc||n===Lc||n===Fc||n===Uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Oc||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Oc)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===jc||n===Kc||n===Yc||n===Jc||n===Zc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends wi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new lu,p={},_=t.getContextAttributes(),b=null,v=null,w=[],E=[],T=new pe,D=null,M=new Bt;M.viewport=new ht;let y=new Bt;y.viewport=new ht;let S=[M,y],A=new pc,R=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=w[X];return K===void 0&&(K=new hr,w[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=w[X];return K===void 0&&(K=new hr,w[X]=K),K.getGripSpace()},this.getHand=function(X){let K=w[X];return K===void 0&&(K=new hr,w[X]=K),K.getHandSpace()};function P(X){let K=E.indexOf(X.inputSource);if(K===-1)return;let le=w[K];le!==void 0&&(le.update(X.inputSource,X.frame,l||a),le.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",U);for(let X=0;X<w.length;X++){let K=E[X];K!==null&&(E[X]=null,w[X].disconnect(K))}R=null,C=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(b),d=null,f=null,u=null,i=null,v=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",B),i.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,de=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Mr:sr,de=_.stencil?vr:Zi);let Re={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new pn(f.textureWidth,f.textureHeight,{format:Sn,type:Kn,depthTexture:new xa(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new pn(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(X){for(let K=0;K<X.removed.length;K++){let le=X.removed[K],de=E.indexOf(le);de>=0&&(E[de]=null,w[de].disconnect(le))}for(let K=0;K<X.added.length;K++){let le=X.added[K],de=E.indexOf(le);if(de===-1){for(let Re=0;Re<w.length;Re++)if(Re>=E.length){E.push(le),de=Re;break}else if(E[Re]===null){E[Re]=le,de=Re;break}if(de===-1)break}let ue=w[de];ue&&ue.connect(le)}}let L=new F,z=new F;function W(X,K,le){L.setFromMatrixPosition(K.matrixWorld),z.setFromMatrixPosition(le.matrixWorld);let de=L.distanceTo(z),ue=K.projectionMatrix.elements,Re=le.projectionMatrix.elements,Oe=ue[14]/(ue[10]-1),we=ue[14]/(ue[10]+1),ie=(ue[9]+1)/ue[5],N=(ue[9]-1)/ue[5],Y=(ue[8]-1)/ue[0],ne=(Re[8]+1)/Re[0],Z=Oe*Y,ee=Oe*ne,ge=de/(-Y+ne),he=ge*-Y;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(he),X.translateZ(ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ue[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let fe=Oe+ge,O=we+ge,I=Z-he,G=ee+(de-he),te=ie*we/O*fe,ae=N*we/O*fe;X.projectionMatrix.makePerspective(I,G,te,ae,fe,O),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function V(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let K=X.near,le=X.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(le=g.depthFar)),A.near=y.near=M.near=K,A.far=y.far=M.far=le,(R!==A.near||C!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),R=A.near,C=A.far),A.layers.mask=X.layers.mask|6,M.layers.mask=A.layers.mask&3,y.layers.mask=A.layers.mask&5;let de=X.parent,ue=A.cameras;V(A,de);for(let Re=0;Re<ue.length;Re++)V(ue[Re],de);ue.length===2?W(A,M,y):A.projectionMatrix.copy(M.projectionMatrix),q(X,A,de)};function q(X,K,le){le===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(le.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=fs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(X){return p[X]};let j=null;function oe(X,K){if(h=K.getViewerPose(l||a),m=K,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let de=!1;le.length!==A.cameras.length&&(A.cameras.length=0,de=!0);for(let we=0;we<le.length;we++){let ie=le[we],N=null;if(d!==null)N=d.getViewport(ie);else{let ne=u.getViewSubImage(f,ie);N=ne.viewport,we===0&&(e.setRenderTargetTextures(v,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(v))}let Y=S[we];Y===void 0&&(Y=new Bt,Y.layers.enable(we),Y.viewport=new ht,S[we]=Y),Y.matrix.fromArray(ie.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ie.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(N.x,N.y,N.width,N.height),we===0&&(A.matrix.copy(Y.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),de===!0&&A.cameras.push(Y)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let we=u.getDepthInformation(le[0]);we&&we.isValid&&we.texture&&g.init(we,i.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let we=0;we<le.length;we++){let ie=le[we].camera;if(ie){let N=p[ie];N||(N=new ba,p[ie]=N);let Y=u.getCameraImage(ie);N.sourceTexture=Y}}}}for(let le=0;le<w.length;le++){let de=E[le],ue=w[le];de!==null&&ue!==void 0&&ue.update(de,K,l||a)}j&&j(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let be=new Rp;be.setAnimationLoop(oe),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}},Rs=new Mn,Iy=new Xe;function Dy(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),g.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(Rs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ly(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let v=b.program;n.uniformBlockBinding(_,v)}function l(_,b){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(_,w);let E=e.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){let b=u();_.__bindingPointIndex=b;let v=s.createBuffer(),w=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=i[_.id],v=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,T=v.length;E<T;E++){let D=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,y=D.length;M<y;M++){let S=D[M];if(d(S,E,M,w)===!0){let A=S.__offset,R=Array.isArray(S.value)?S.value:[S.value],C=0;for(let P=0;P<R.length;P++){let B=R[P],U=x(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,A+C,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,C),C+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,A,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,b,v,w){let E=_.value,T=b+"_"+v;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{let D=w[T];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return w[T]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(_){let b=_.uniforms,v=0,w=16;for(let T=0,D=b.length;T<D;T++){let M=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,S=M.length;y<S;y++){let A=M[y],R=Array.isArray(A.value)?A.value:[A.value];for(let C=0,P=R.length;C<P;C++){let B=R[C],U=x(B),L=v%w,z=L%U.boundary,W=L+z;v+=z,W!==0&&w-W<U.storage&&(v+=w-W),A.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=v,v+=U.storage}}}let E=v%w;return E>0&&(v+=w-E),_.__size=v,_.__cache={},this}function x(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Fy=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ui=null;function Uy(){return Ui===null&&(Ui=new mn(Fy,32,32,Er,ws),Ui.minFilter=At,Ui.magFilter=At,Ui.wrapS=Rn,Ui.wrapT=Rn,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Ar=class{constructor(e={}){let{canvas:t=Yd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([Ic,Pc,Cc]),x=new Set([Kn,Zi,yr,vr,Tc,Ac]),g=new Uint32Array(4),p=new Int32Array(4),_=null,b=null,v=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1;this._outputColorSpace=Lt;let D=0,M=0,y=null,S=-1,A=null,R=new ht,C=new ht,P=null,B=new Ae(0),U=0,L=t.width,z=t.height,W=1,V=null,q=null,j=new ht(0,0,L,z),oe=new ht(0,0,L,z),be=!1,X=new Ki,K=!1,le=!1,de=new Xe,ue=new F,Re=new ht,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function ie(){return y===null?W:1}let N=n;function Y(k,J){return t.getContext(k,J)}try{let k={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),N===null){let J="webgl2";if(N=Y(J,k),N===null)throw Y(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw k("WebGLRenderer: "+k.message),k}let ne,Z,ee,ge,he,fe,O,I,G,te,ae,Q,ve,_e,Ne,Ue,xe,Te,ke,ze,Pe,Ge,H,Ee;function Me(){ne=new Z1(N),ne.init(),Ge=new Ry(N,ne),Z=new V1(N,ne,e,Ge),ee=new Ty(N,ne),Z.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),ge=new e_(N),he=new dy,fe=new Ay(N,ne,ee,he,Z,Ge,ge),O=new W1(E),I=new J1(E),G=new sx(N),H=new z1(N,G),te=new $1(N,G,ge,H),ae=new n_(N,te,G,ge),ke=new t_(N,Z,fe),Ue=new G1(he),Q=new fy(E,O,I,ne,Z,H,Ue),ve=new Dy(E,he),_e=new my,Ne=new vy(ne),Te=new B1(E,O,I,ee,ae,d,c),xe=new Sy(E,ae,Z),Ee=new Ly(N,ge,Z,ee),ze=new H1(N,ne,ge),Pe=new Q1(N,ne,ge),ge.programs=Q.programs,E.capabilities=Z,E.extensions=ne,E.properties=he,E.renderLists=_e,E.shadowMap=xe,E.state=ee,E.info=ge}Me();let Se=new hu(E,N);this.xr=Se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let k=ne.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=ne.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(k){k!==void 0&&(W=k,this.setSize(L,z,!1))},this.getSize=function(k){return k.set(L,z)},this.setSize=function(k,J,se=!0){if(Se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,z=J,t.width=Math.floor(k*W),t.height=Math.floor(J*W),se===!0&&(t.style.width=k+"px",t.style.height=J+"px"),this.setViewport(0,0,k,J)},this.getDrawingBufferSize=function(k){return k.set(L*W,z*W).floor()},this.setDrawingBufferSize=function(k,J,se){L=k,z=J,W=se,t.width=Math.floor(k*se),t.height=Math.floor(J*se),this.setViewport(0,0,k,J)},this.getCurrentViewport=function(k){return k.copy(R)},this.getViewport=function(k){return k.copy(j)},this.setViewport=function(k,J,se,re){k.isVector4?j.set(k.x,k.y,k.z,k.w):j.set(k,J,se,re),ee.viewport(R.copy(j).multiplyScalar(W).round())},this.getScissor=function(k){return k.copy(oe)},this.setScissor=function(k,J,se,re){k.isVector4?oe.set(k.x,k.y,k.z,k.w):oe.set(k,J,se,re),ee.scissor(C.copy(oe).multiplyScalar(W).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(k){ee.setScissorTest(be=k)},this.setOpaqueSort=function(k){V=k},this.setTransparentSort=function(k){q=k},this.getClearColor=function(k){return k.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(k=!0,J=!0,se=!0){let re=0;if(k){let $=!1;if(y!==null){let Ce=y.texture.format;$=m.has(Ce)}if($){let Ce=y.texture.type,Fe=x.has(Ce),Ve=Te.getClearColor(),Be=Te.getClearAlpha(),Je=Ve.r,$e=Ve.g,je=Ve.b;Fe?(g[0]=Je,g[1]=$e,g[2]=je,g[3]=Be,N.clearBufferuiv(N.COLOR,0,g)):(p[0]=Je,p[1]=$e,p[2]=je,p[3]=Be,N.clearBufferiv(N.COLOR,0,p))}else re|=N.COLOR_BUFFER_BIT}J&&(re|=N.DEPTH_BUFFER_BIT),se&&(re|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Te.dispose(),_e.dispose(),Ne.dispose(),he.dispose(),O.dispose(),I.dispose(),ae.dispose(),H.dispose(),Ee.dispose(),Q.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Ct),Se.removeEventListener("sessionend",Ns),mi.stop()};function me(k){k.preventDefault(),sa("WebGLRenderer: Context Lost."),T=!0}function ce(){sa("WebGLRenderer: Context Restored."),T=!1;let k=ge.autoReset,J=xe.enabled,se=xe.autoUpdate,re=xe.needsUpdate,$=xe.type;Me(),ge.autoReset=k,xe.enabled=J,xe.autoUpdate=se,xe.needsUpdate=re,xe.type=$}function Ie(k){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Ke(k){let J=k.target;J.removeEventListener("dispose",Ke),mt(J)}function mt(k){ot(k),he.remove(k)}function ot(k){let J=he.get(k).programs;J!==void 0&&(J.forEach(function(se){Q.releaseProgram(se)}),k.isShaderMaterial&&Q.releaseShaderCache(k))}this.renderBufferDirect=function(k,J,se,re,$,Ce){J===null&&(J=Oe);let Fe=$.isMesh&&$.matrixWorld.determinant()<0,Ve=wm(k,J,se,re,$);ee.setMaterial(re,Fe);let Be=se.index,Je=1;if(re.wireframe===!0){if(Be=te.getWireframeAttribute(se),Be===void 0)return;Je=2}let $e=se.drawRange,je=se.attributes.position,ct=$e.start*Je,yt=($e.start+$e.count)*Je;Ce!==null&&(ct=Math.max(ct,Ce.start*Je),yt=Math.min(yt,(Ce.start+Ce.count)*Je)),Be!==null?(ct=Math.max(ct,0),yt=Math.min(yt,Be.count)):je!=null&&(ct=Math.max(ct,0),yt=Math.min(yt,je.count));let Ot=yt-ct;if(Ot<0||Ot===1/0)return;H.setup($,re,Ve,se,Be);let kt,Mt=ze;if(Be!==null&&(kt=G.get(Be),Mt=Pe,Mt.setIndex(kt)),$.isMesh)re.wireframe===!0?(ee.setLineWidth(re.wireframeLinewidth*ie()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if($.isLine){let Ye=re.linewidth;Ye===void 0&&(Ye=1),ee.setLineWidth(Ye*ie()),$.isLineSegments?Mt.setMode(N.LINES):$.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else $.isPoints?Mt.setMode(N.POINTS):$.isSprite&&Mt.setMode(N.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)or("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Mt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ye=$._multiDrawStarts,It=$._multiDrawCounts,ft=$._multiDrawCount,bn=Be?G.get(Be).bytesPerElement:1,Os=he.get(re).currentProgram.getUniforms();for(let _n=0;_n<ft;_n++)Os.setValue(N,"_gl_DrawID",_n),Mt.render(Ye[_n]/bn,It[_n])}else if($.isInstancedMesh)Mt.renderInstances(ct,Ot,$.count);else if(se.isInstancedBufferGeometry){let Ye=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,It=Math.min(se.instanceCount,Ye);Mt.renderInstances(ct,Ot,It)}else Mt.render(ct,Ot)};function $t(k,J,se){k.transparent===!0&&k.side===Nt&&k.forceSinglePass===!1?(k.side=Vt,k.needsUpdate=!0,po(k,J,se),k.side=Wn,k.needsUpdate=!0,po(k,J,se),k.side=Nt):po(k,J,se)}this.compile=function(k,J,se=null){se===null&&(se=k),b=Ne.get(se),b.init(J),w.push(b),se.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),k!==se&&k.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights();let re=new Set;return k.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let Fe=0;Fe<Ce.length;Fe++){let Ve=Ce[Fe];$t(Ve,se,$),re.add(Ve)}else $t(Ce,se,$),re.add(Ce)}),b=w.pop(),re},this.compileAsync=function(k,J,se=null){let re=this.compile(k,J,se);return new Promise($=>{function Ce(){if(re.forEach(function(Fe){he.get(Fe).currentProgram.isReady()&&re.delete(Fe)}),re.size===0){$(k);return}setTimeout(Ce,10)}ne.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Qe=null;function Pt(k){Qe&&Qe(k)}function Ct(){mi.stop()}function Ns(){mi.start()}let mi=new Rp;mi.setAnimationLoop(Pt),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(k){Qe=k,Se.setAnimationLoop(k),k===null?mi.stop():mi.start()},Se.addEventListener("sessionstart",Ct),Se.addEventListener("sessionend",Ns),this.render=function(k,J){if(J!==void 0&&J.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(J),J=Se.getCamera()),k.isScene===!0&&k.onBeforeRender(E,k,J,y),b=Ne.get(k,w.length),b.init(J),w.push(b),de.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X.setFromProjectionMatrix(de,Gn,J.reversedDepth),le=this.localClippingEnabled,K=Ue.init(this.clippingPlanes,le),_=_e.get(k,v.length),_.init(),v.push(_),Se.enabled===!0&&Se.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();Ce!==null&&Ul(Ce,J,-1/0,E.sortObjects)}Ul(k,J,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(V,q),we=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,we&&Te.addToRenderList(_,k),this.info.render.frame++,K===!0&&Ue.beginShadows();let se=b.state.shadowsArray;xe.render(se,k,J),K===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=_.opaque,$=_.transmissive;if(b.setupLights(),J.isArrayCamera){let Ce=J.cameras;if($.length>0)for(let Fe=0,Ve=Ce.length;Fe<Ve;Fe++){let Be=Ce[Fe];df(re,$,k,Be)}we&&Te.render(k);for(let Fe=0,Ve=Ce.length;Fe<Ve;Fe++){let Be=Ce[Fe];ff(_,k,Be,Be.viewport)}}else $.length>0&&df(re,$,k,J),we&&Te.render(k),ff(_,k,J);y!==null&&M===0&&(fe.updateMultisampleRenderTarget(y),fe.updateRenderTargetMipmap(y)),k.isScene===!0&&k.onAfterRender(E,k,J),H.resetDefaultState(),S=-1,A=null,w.pop(),w.length>0?(b=w[w.length-1],K===!0&&Ue.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?_=v[v.length-1]:_=null};function Ul(k,J,se,re){if(k.visible===!1)return;if(k.layers.test(J.layers)){if(k.isGroup)se=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(J);else if(k.isLight)b.pushLight(k),k.castShadow&&b.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||X.intersectsSprite(k)){re&&Re.setFromMatrixPosition(k.matrixWorld).applyMatrix4(de);let Fe=ae.update(k),Ve=k.material;Ve.visible&&_.push(k,Fe,Ve,se,Re.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||X.intersectsObject(k))){let Fe=ae.update(k),Ve=k.material;if(re&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Re.copy(k.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Re.copy(Fe.boundingSphere.center)),Re.applyMatrix4(k.matrixWorld).applyMatrix4(de)),Array.isArray(Ve)){let Be=Fe.groups;for(let Je=0,$e=Be.length;Je<$e;Je++){let je=Be[Je],ct=Ve[je.materialIndex];ct&&ct.visible&&_.push(k,Fe,ct,se,Re.z,je)}}else Ve.visible&&_.push(k,Fe,Ve,se,Re.z,null)}}let Ce=k.children;for(let Fe=0,Ve=Ce.length;Fe<Ve;Fe++)Ul(Ce[Fe],J,se,re)}function ff(k,J,se,re){let{opaque:$,transmissive:Ce,transparent:Fe}=k;b.setupLightsView(se),K===!0&&Ue.setGlobalState(E.clippingPlanes,se),re&&ee.viewport(R.copy(re)),$.length>0&&fo($,J,se),Ce.length>0&&fo(Ce,J,se),Fe.length>0&&fo(Fe,J,se),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function df(k,J,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[re.id]===void 0&&(b.state.transmissionRenderTarget[re.id]=new pn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?ws:Kn,minFilter:sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Ce=b.state.transmissionRenderTarget[re.id],Fe=re.viewport||R;Ce.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);let Ve=E.getRenderTarget(),Be=E.getActiveCubeFace(),Je=E.getActiveMipmapLevel();E.setRenderTarget(Ce),E.getClearColor(B),U=E.getClearAlpha(),U<1&&E.setClearColor(16777215,.5),E.clear(),we&&Te.render(se);let $e=E.toneMapping;E.toneMapping=Li;let je=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),b.setupLightsView(re),K===!0&&Ue.setGlobalState(E.clippingPlanes,re),fo(k,se,re),fe.updateMultisampleRenderTarget(Ce),fe.updateRenderTargetMipmap(Ce),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let yt=0,Ot=J.length;yt<Ot;yt++){let kt=J[yt],{object:Mt,geometry:Ye,material:It,group:ft}=kt;if(It.side===Nt&&Mt.layers.test(re.layers)){let bn=It.side;It.side=Vt,It.needsUpdate=!0,pf(Mt,se,re,Ye,It,ft),It.side=bn,It.needsUpdate=!0,ct=!0}}ct===!0&&(fe.updateMultisampleRenderTarget(Ce),fe.updateRenderTargetMipmap(Ce))}E.setRenderTarget(Ve,Be,Je),E.setClearColor(B,U),je!==void 0&&(re.viewport=je),E.toneMapping=$e}function fo(k,J,se){let re=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Ce=k.length;$<Ce;$++){let Fe=k[$],{object:Ve,geometry:Be,group:Je}=Fe,$e=Fe.material;$e.allowOverride===!0&&re!==null&&($e=re),Ve.layers.test(se.layers)&&pf(Ve,J,se,Be,$e,Je)}}function pf(k,J,se,re,$,Ce){k.onBeforeRender(E,J,se,re,$,Ce),k.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),$.onBeforeRender(E,J,se,re,k,Ce),$.transparent===!0&&$.side===Nt&&$.forceSinglePass===!1?($.side=Vt,$.needsUpdate=!0,E.renderBufferDirect(se,J,re,$,k,Ce),$.side=Wn,$.needsUpdate=!0,E.renderBufferDirect(se,J,re,$,k,Ce),$.side=Nt):E.renderBufferDirect(se,J,re,$,k,Ce),k.onAfterRender(E,J,se,re,$,Ce)}function po(k,J,se){J.isScene!==!0&&(J=Oe);let re=he.get(k),$=b.state.lights,Ce=b.state.shadowsArray,Fe=$.state.version,Ve=Q.getParameters(k,$.state,Ce,J,se),Be=Q.getProgramCacheKey(Ve),Je=re.programs;re.environment=k.isMeshStandardMaterial?J.environment:null,re.fog=J.fog,re.envMap=(k.isMeshStandardMaterial?I:O).get(k.envMap||re.environment),re.envMapRotation=re.environment!==null&&k.envMap===null?J.environmentRotation:k.envMapRotation,Je===void 0&&(k.addEventListener("dispose",Ke),Je=new Map,re.programs=Je);let $e=Je.get(Be);if($e!==void 0){if(re.currentProgram===$e&&re.lightsStateVersion===Fe)return gf(k,Ve),$e}else Ve.uniforms=Q.getUniforms(k),k.onBeforeCompile(Ve,E),$e=Q.acquireProgram(Ve,Be),Je.set(Be,$e),re.uniforms=Ve.uniforms;let je=re.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(je.clippingPlanes=Ue.uniform),gf(k,Ve),re.needsLights=Am(k),re.lightsStateVersion=Fe,re.needsLights&&(je.ambientLightColor.value=$.state.ambient,je.lightProbe.value=$.state.probe,je.directionalLights.value=$.state.directional,je.directionalLightShadows.value=$.state.directionalShadow,je.spotLights.value=$.state.spot,je.spotLightShadows.value=$.state.spotShadow,je.rectAreaLights.value=$.state.rectArea,je.ltc_1.value=$.state.rectAreaLTC1,je.ltc_2.value=$.state.rectAreaLTC2,je.pointLights.value=$.state.point,je.pointLightShadows.value=$.state.pointShadow,je.hemisphereLights.value=$.state.hemi,je.directionalShadowMap.value=$.state.directionalShadowMap,je.directionalShadowMatrix.value=$.state.directionalShadowMatrix,je.spotShadowMap.value=$.state.spotShadowMap,je.spotLightMatrix.value=$.state.spotLightMatrix,je.spotLightMap.value=$.state.spotLightMap,je.pointShadowMap.value=$.state.pointShadowMap,je.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=$e,re.uniformsList=null,$e}function mf(k){if(k.uniformsList===null){let J=k.currentProgram.getUniforms();k.uniformsList=Tr.seqWithValue(J.seq,k.uniforms)}return k.uniformsList}function gf(k,J){let se=he.get(k);se.outputColorSpace=J.outputColorSpace,se.batching=J.batching,se.batchingColor=J.batchingColor,se.instancing=J.instancing,se.instancingColor=J.instancingColor,se.instancingMorph=J.instancingMorph,se.skinning=J.skinning,se.morphTargets=J.morphTargets,se.morphNormals=J.morphNormals,se.morphColors=J.morphColors,se.morphTargetsCount=J.morphTargetsCount,se.numClippingPlanes=J.numClippingPlanes,se.numIntersection=J.numClipIntersection,se.vertexAlphas=J.vertexAlphas,se.vertexTangents=J.vertexTangents,se.toneMapping=J.toneMapping}function wm(k,J,se,re,$){J.isScene!==!0&&(J=Oe),fe.resetTextureUnits();let Ce=J.fog,Fe=re.isMeshStandardMaterial?J.environment:null,Ve=y===null?E.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:en,Be=(re.isMeshStandardMaterial?I:O).get(re.envMap||Fe),Je=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,$e=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),je=!!se.morphAttributes.position,ct=!!se.morphAttributes.normal,yt=!!se.morphAttributes.color,Ot=Li;re.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Ot=E.toneMapping);let kt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Mt=kt!==void 0?kt.length:0,Ye=he.get(re),It=b.state.lights;if(K===!0&&(le===!0||k!==A)){let cn=k===A&&re.id===S;Ue.setState(re,k,cn)}let ft=!1;re.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==It.state.version||Ye.outputColorSpace!==Ve||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==Be||re.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ue.numPlanes||Ye.numIntersection!==Ue.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==$e||Ye.morphTargets!==je||Ye.morphNormals!==ct||Ye.morphColors!==yt||Ye.toneMapping!==Ot||Ye.morphTargetsCount!==Mt)&&(ft=!0):(ft=!0,Ye.__version=re.version);let bn=Ye.currentProgram;ft===!0&&(bn=po(re,J,$));let Os=!1,_n=!1,Br=!1,Dt=bn.getUniforms(),fn=Ye.uniforms;if(ee.useProgram(bn.program)&&(Os=!0,_n=!0,Br=!0),re.id!==S&&(S=re.id,_n=!0),Os||A!==k){ee.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Dt.setValue(N,"projectionMatrix",k.projectionMatrix),Dt.setValue(N,"viewMatrix",k.matrixWorldInverse);let dn=Dt.map.cameraPosition;dn!==void 0&&dn.setValue(N,ue.setFromMatrixPosition(k.matrixWorld)),Z.logarithmicDepthBuffer&&Dt.setValue(N,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Dt.setValue(N,"isOrthographic",k.isOrthographicCamera===!0),A!==k&&(A=k,_n=!0,Br=!0)}if($.isSkinnedMesh){Dt.setOptional(N,$,"bindMatrix"),Dt.setOptional(N,$,"bindMatrixInverse");let cn=$.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Dt.setValue(N,"boneTexture",cn.boneTexture,fe))}$.isBatchedMesh&&(Dt.setOptional(N,$,"batchingTexture"),Dt.setValue(N,"batchingTexture",$._matricesTexture,fe),Dt.setOptional(N,$,"batchingIdTexture"),Dt.setValue(N,"batchingIdTexture",$._indirectTexture,fe),Dt.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&Dt.setValue(N,"batchingColorTexture",$._colorsTexture,fe));let Tn=se.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ke.update($,se,bn),(_n||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,Dt.setValue(N,"receiveShadow",$.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(fn.envMap.value=Be,fn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&J.environment!==null&&(fn.envMapIntensity.value=J.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Uy()),_n&&(Dt.setValue(N,"toneMappingExposure",E.toneMappingExposure),Ye.needsLights&&Tm(fn,Br),Ce&&re.fog===!0&&ve.refreshFogUniforms(fn,Ce),ve.refreshMaterialUniforms(fn,re,W,z,b.state.transmissionRenderTarget[k.id]),Tr.upload(N,mf(Ye),fn,fe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Tr.upload(N,mf(Ye),fn,fe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Dt.setValue(N,"center",$.center),Dt.setValue(N,"modelViewMatrix",$.modelViewMatrix),Dt.setValue(N,"normalMatrix",$.normalMatrix),Dt.setValue(N,"modelMatrix",$.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let cn=re.uniformsGroups;for(let dn=0,Nl=cn.length;dn<Nl;dn++){let is=cn[dn];Ee.update(is,bn),Ee.bind(is,bn)}}return bn}function Tm(k,J){k.ambientLightColor.needsUpdate=J,k.lightProbe.needsUpdate=J,k.directionalLights.needsUpdate=J,k.directionalLightShadows.needsUpdate=J,k.pointLights.needsUpdate=J,k.pointLightShadows.needsUpdate=J,k.spotLights.needsUpdate=J,k.spotLightShadows.needsUpdate=J,k.rectAreaLights.needsUpdate=J,k.hemisphereLights.needsUpdate=J}function Am(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(k,J,se){let re=he.get(k);re.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),he.get(k.texture).__webglTexture=J,he.get(k.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:se,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,J){let se=he.get(k);se.__webglFramebuffer=J,se.__useDefaultFramebuffer=J===void 0};let Rm=N.createFramebuffer();this.setRenderTarget=function(k,J=0,se=0){y=k,D=J,M=se;let re=!0,$=null,Ce=!1,Fe=!1;if(k){let Be=he.get(k);if(Be.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(N.FRAMEBUFFER,null),re=!1;else if(Be.__webglFramebuffer===void 0)fe.setupRenderTarget(k);else if(Be.__hasExternalTextures)fe.rebindTextures(k,he.get(k.texture).__webglTexture,he.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let je=k.depthTexture;if(Be.__boundDepthTexture!==je){if(je!==null&&he.has(je)&&(k.width!==je.image.width||k.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(k)}}let Je=k.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Fe=!0);let $e=he.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray($e[J])?$=$e[J][se]:$=$e[J],Ce=!0):k.samples>0&&fe.useMultisampledRTT(k)===!1?$=he.get(k).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[se]:$=$e,R.copy(k.viewport),C.copy(k.scissor),P=k.scissorTest}else R.copy(j).multiplyScalar(W).floor(),C.copy(oe).multiplyScalar(W).floor(),P=be;if(se!==0&&($=Rm),ee.bindFramebuffer(N.FRAMEBUFFER,$)&&re&&ee.drawBuffers(k,$),ee.viewport(R),ee.scissor(C),ee.setScissorTest(P),Ce){let Be=he.get(k.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+J,Be.__webglTexture,se)}else if(Fe){let Be=J;for(let Je=0;Je<k.textures.length;Je++){let $e=he.get(k.textures[Je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Je,$e.__webglTexture,se,Be)}}else if(k!==null&&se!==0){let Be=he.get(k.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Be.__webglTexture,se)}S=-1},this.readRenderTargetPixels=function(k,J,se,re,$,Ce,Fe,Ve=0){if(!(k&&k.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=he.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be){ee.bindFramebuffer(N.FRAMEBUFFER,Be);try{let Je=k.textures[Ve],$e=Je.format,je=Je.type;if(!Z.textureFormatReadable($e)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(je)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=k.width-re&&se>=0&&se<=k.height-$&&(k.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve),N.readPixels(J,se,re,$,Ge.convert($e),Ge.convert(je),Ce))}finally{let Je=y!==null?he.get(y).__webglFramebuffer:null;ee.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(k,J,se,re,$,Ce,Fe,Ve=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=he.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be)if(J>=0&&J<=k.width-re&&se>=0&&se<=k.height-$){ee.bindFramebuffer(N.FRAMEBUFFER,Be);let Je=k.textures[Ve],$e=Je.format,je=Je.type;if(!Z.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),k.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve),N.readPixels(J,se,re,$,Ge.convert($e),Ge.convert(je),0);let yt=y!==null?he.get(y).__webglFramebuffer:null;ee.bindFramebuffer(N.FRAMEBUFFER,yt);let Ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Jd(N,Ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.deleteBuffer(ct),N.deleteSync(Ot),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,J=null,se=0){let re=Math.pow(2,-se),$=Math.floor(k.image.width*re),Ce=Math.floor(k.image.height*re),Fe=J!==null?J.x:0,Ve=J!==null?J.y:0;fe.setTexture2D(k,0),N.copyTexSubImage2D(N.TEXTURE_2D,se,0,0,Fe,Ve,$,Ce),ee.unbindTexture()};let Cm=N.createFramebuffer(),Pm=N.createFramebuffer();this.copyTextureToTexture=function(k,J,se=null,re=null,$=0,Ce=null){Ce===null&&($!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=$,$=0):Ce=0);let Fe,Ve,Be,Je,$e,je,ct,yt,Ot,kt=k.isCompressedTexture?k.mipmaps[Ce]:k.image;if(se!==null)Fe=se.max.x-se.min.x,Ve=se.max.y-se.min.y,Be=se.isBox3?se.max.z-se.min.z:1,Je=se.min.x,$e=se.min.y,je=se.isBox3?se.min.z:0;else{let Tn=Math.pow(2,-$);Fe=Math.floor(kt.width*Tn),Ve=Math.floor(kt.height*Tn),k.isDataArrayTexture?Be=kt.depth:k.isData3DTexture?Be=Math.floor(kt.depth*Tn):Be=1,Je=0,$e=0,je=0}re!==null?(ct=re.x,yt=re.y,Ot=re.z):(ct=0,yt=0,Ot=0);let Mt=Ge.convert(J.format),Ye=Ge.convert(J.type),It;J.isData3DTexture?(fe.setTexture3D(J,0),It=N.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(fe.setTexture2DArray(J,0),It=N.TEXTURE_2D_ARRAY):(fe.setTexture2D(J,0),It=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);let ft=N.getParameter(N.UNPACK_ROW_LENGTH),bn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Os=N.getParameter(N.UNPACK_SKIP_PIXELS),_n=N.getParameter(N.UNPACK_SKIP_ROWS),Br=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,kt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,kt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),N.pixelStorei(N.UNPACK_SKIP_ROWS,$e),N.pixelStorei(N.UNPACK_SKIP_IMAGES,je);let Dt=k.isDataArrayTexture||k.isData3DTexture,fn=J.isDataArrayTexture||J.isData3DTexture;if(k.isDepthTexture){let Tn=he.get(k),cn=he.get(J),dn=he.get(Tn.__renderTarget),Nl=he.get(cn.__renderTarget);ee.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,Nl.__webglFramebuffer);for(let is=0;is<Be;is++)Dt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(k).__webglTexture,$,je+is),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(J).__webglTexture,Ce,Ot+is)),N.blitFramebuffer(Je,$e,Fe,Ve,ct,yt,Fe,Ve,N.DEPTH_BUFFER_BIT,N.NEAREST);ee.bindFramebuffer(N.READ_FRAMEBUFFER,null),ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||k.isRenderTargetTexture||he.has(k)){let Tn=he.get(k),cn=he.get(J);ee.bindFramebuffer(N.READ_FRAMEBUFFER,Cm),ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pm);for(let dn=0;dn<Be;dn++)Dt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tn.__webglTexture,$,je+dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tn.__webglTexture,$),fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,cn.__webglTexture,Ce,Ot+dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,cn.__webglTexture,Ce),$!==0?N.blitFramebuffer(Je,$e,Fe,Ve,ct,yt,Fe,Ve,N.COLOR_BUFFER_BIT,N.NEAREST):fn?N.copyTexSubImage3D(It,Ce,ct,yt,Ot+dn,Je,$e,Fe,Ve):N.copyTexSubImage2D(It,Ce,ct,yt,Je,$e,Fe,Ve);ee.bindFramebuffer(N.READ_FRAMEBUFFER,null),ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fn?k.isDataTexture||k.isData3DTexture?N.texSubImage3D(It,Ce,ct,yt,Ot,Fe,Ve,Be,Mt,Ye,kt.data):J.isCompressedArrayTexture?N.compressedTexSubImage3D(It,Ce,ct,yt,Ot,Fe,Ve,Be,Mt,kt.data):N.texSubImage3D(It,Ce,ct,yt,Ot,Fe,Ve,Be,Mt,Ye,kt):k.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ce,ct,yt,Fe,Ve,Mt,Ye,kt.data):k.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ce,ct,yt,kt.width,kt.height,Mt,kt.data):N.texSubImage2D(N.TEXTURE_2D,Ce,ct,yt,Fe,Ve,Mt,Ye,kt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ft),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Os),N.pixelStorei(N.UNPACK_SKIP_ROWS,_n),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Br),Ce===0&&J.generateMipmaps&&N.generateMipmap(It),ee.unbindTexture()},this.initRenderTarget=function(k){he.get(k).__webglFramebuffer===void 0&&fe.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?fe.setTextureCube(k,0):k.isData3DTexture?fe.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?fe.setTexture2DArray(k,0):fe.setTexture2D(k,0),ee.unbindTexture()},this.resetState=function(){D=0,M=0,y=null,ee.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function Fp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new gt,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Lp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=Lp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Lp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Tt(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function uu(s,e){if(e===Hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Sr||e===qa){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Sr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Is=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Du(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Di.extractUrlBase(e);a=Di.resolveURL(l,this.path)}else a=Di.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new xr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Bp){try{a[at.KHR_BINARY_GLTF]=new Lu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:a[u]=new gu;break;case at.KHR_DRACO_MESH_COMPRESSION:a[u]=new Fu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[u]=new Uu;break;case at.KHR_MESH_QUANTIZATION:a[u]=new Nu;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Ny(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],en);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ii(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _s(h),l.distance=u;break;case"spot":l=new Oa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},gu=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ze}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],en),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}},xu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(o,o)}return Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],en)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],en),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],en),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Lt)),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Cu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Pu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Iu=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Du=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Xe,g=new F,p=new qt,_=new F(1,1,1),b=new ut(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,x.compose(g,p,_));for(let v in c)if(v==="_COLOR_0"){let w=c[v];b.instanceColor=new qn(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);st.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Bp="glTF",Ka=12,Up={JSON:1313821514,BIN:5130562},Lu=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ka,r=new DataView(e,Ka),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Up.JSON){let l=new Uint8Array(e,Ka+a,o);this.content=n.decode(l)}else if(c===Up.BIN){let l=Ka+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=ku[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ku[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Cr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},o,l,en,f)})})}},Uu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Nu=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},hl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,_=1-g,b=p-f+u;for(let v=0;v!==o;v++){let w=a[x+v+o],E=a[x+v+c]*h,T=a[m+v+o],D=a[m+v]*h;r[v]=_*w+b*E+g*T+p*D}return r}},Oy=new qt,Ou=class extends hl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Oy.fromArray(r).normalize().toArray(r),r}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Np={9728:Qt,9729:At,9984:Sc,9985:_r,9986:Ss,9987:sn},Op={33071:Rn,33648:ir,10497:Pn},fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ky={CUBICSPLINE:void 0,LINEAR:us,STEP:hs},du={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function By(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new _t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),s.DefaultMaterial}function Ps(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ui(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Hy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vy(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pu(t.attributes):e=s.indices+":"+pu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+pu(s.targets[n]);return e}function pu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Bu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wy=new Xe,zu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ny,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Ua(this.options.manager):this.textureLoader=new ka(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ps(r,o,i),ui(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Di.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=fu[i.type],o=Cr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Tt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=fu[i.type],l=Cr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(_);b||(x=new l(o,p*d,i.count*d/h),b=new ds(x,d/h),t.cache.add(_,b)),g=new ji(b,c,f%d/h,m)}else o===null?x=new l(i.count*c):x=new l(o,f,i.count*c),g=new Tt(x,c,m);if(i.sparse!==void 0){let p=fu.SCALAR,_=Cr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new _(a[1],b,i.sparse.count*p),E=new l(a[2],v,i.sparse.count*c);o!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,D=w.length;T<D;T++){let M=w[T];if(g.setX(M,E[T*c]),c>=2&&g.setY(M,E[T*c+1]),c>=3&&g.setZ(M,E[T*c+2]),c>=4&&g.setW(M,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Np[f.magFilter]||At,h.minFilter=Np[f.minFilter]||sn,h.wrapS=Op[f.wrapS]||Pn,h.wrapT=Op[f.wrapT]||Pn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==At,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Jt(x);g.needsUpdate=!0,f(g)}),t.load(Di.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),ui(u,a),u.userData.mimeType=a.mimeType||Gy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new pr,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new dr,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _t}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],en),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Lt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Nt);let h=r.alphaMode||du.OPAQUE;if(h===du.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===du.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ze&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ze&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ze){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],en)}return r.emissiveTexture!==void 0&&a!==Ze&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ui(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ps(i,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return kp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Vy(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=kp(new gt,l,t),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?By(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=a[d],p,_=l[d];if(g.mode===Ln.TRIANGLES||g.mode===Ln.TRIANGLE_STRIP||g.mode===Ln.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new fa(x,_):new He(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Ln.TRIANGLE_STRIP?p.geometry=uu(p.geometry,qa):g.mode===Ln.TRIANGLE_FAN&&(p.geometry=uu(p.geometry,Sr));else if(g.mode===Ln.LINES)p=new pa(x,_);else if(g.mode===Ln.LINE_STRIP)p=new ps(x,_);else if(g.mode===Ln.LINE_LOOP)p=new ma(x,_);else if(g.mode===Ln.POINTS)p=new ga(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Hy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ui(p,r),g.extensions&&Ps(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ps(i,u[0],r),u[0];let f=new Le;r.extensions&&Ps(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(ye.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ys(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new da(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,v=f.length;b<v;b++){let w=f[b],E=d[b],T=m[b],D=x[b],M=g[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let y=n._createAnimationTracks(w,E,T,D,M);if(y)for(let S=0;S<y.length;S++)p.push(y[S])}let _=new Fa(r,void 0,p);return ui(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Wy)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new fr:l.length>1?h=new Le:l.length===1?h=l[0]:h=new st,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ui(h,r),r.extensions&&Ps(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Le;n.name&&(r.name=i.createUniqueName(n.name)),ui(r,n),n.extensions&&Ps(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof hn||f instanceof Jt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];es[r.path]===es.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(es[r.path]){case es.weights:l=si;break;case es.rotation:l=ri;break;case es.translation:case es.scale:l=ai;break;default:switch(n.itemSize){case 1:l=si;break;case 2:case 3:default:l=ai;break}break}let h=i.interpolation!==void 0?ky[i.interpolation]:us,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+es[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ri?Ou:hl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qy(s,e,t){let n=e.attributes,i=new dt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=Bu(Cr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Bu(Cr[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new tn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function kp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=ku[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return lt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),ui(s,e),qy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?zy(s,e.targets,t):s})}var Ya=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;BZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq;Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk;Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83ibawaDp5baxpEd:T:j83ibaocwfamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83ibaoarp5baxpEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgxpklbaiaxpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81ZaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qp;6ep;NegxaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meaxarczp:Sep;6ep;Megmamp;Meaxaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgxp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgPp9oamaxp;Mearp;Keczp:Rep9qgmaDaxp;Mearp;KeaPp9oaqaxp;Mearp;Keczp:Rep9qgrpmwDKYqk8AExm35Ps8E8FgDp5eakclp:RegxpEi:T:j83iKaiaDp5baxpEd:T:j83izaiamarpmbezHdiOAlvCXorQLgrp5eaxpEe:T:j83iwaiarp5baxpEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),b=0;b<p.length;++b){var v=p.charCodeAt(b);_[b]=v>96?v-97:v>64?v-39:v+4}for(var w=0,b=0;b<p.length;++b)_[w++]=_[b]<60?n[_[b]]:(_[b]-60)*64+_[++b];return _.buffer.slice(0,w)}function c(p,_,b,v,w,E,T){var D=p.exports.sbrk,M=v+3&-4,y=D(M*w),S=D(E.length),A=new Uint8Array(p.exports.memory.buffer);A.set(E,S);var R=_(y,v,w,S,E.length);if(R==0&&T&&T(y,M,w),b.set(A.subarray(y,y+v*w)),D(y-D(0)),R!=0)throw new Error("Malformed buffer data: "+R)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(b){var v=b.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(b),w=u.length;w<p;++w)u[w]=d(v);for(var w=p;w<u.length;++w)u[w].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function x(p,_,b,v,w){for(var E=u[0],T=1;T<u.length;++T)u[T].pending<E.pending&&(E=u[T]);return new Promise(function(D,M){var y=new Uint8Array(b),S=++f;E.pending+=p,E.requests[S]={resolve:D,reject:M},E.object.postMessage({id:S,count:p,size:_,source:y,mode:v,filter:w},[y.buffer])})}function g(p){var _=p.data;if(!_.id)return self.close();self.ready.then(function(b){try{var v=new Uint8Array(_.count*_.size);c(b,b.exports[_.mode],v,_.count,_.size,_.source,b.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,b,v,w){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,b,v,r.exports[l[w]])},decodeIndexBuffer:function(p,_,b,v){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,b,v)},decodeIndexSequence:function(p,_,b,v){c(r,r.exports.meshopt_decodeIndexSequence,p,_,b,v)},decodeGltfBuffer:function(p,_,b,v,w,E){c(r,r.exports[h[w]],p,_,b,v,r.exports[l[E]])},decodeGltfBufferAsync:function(p,_,b,v,w){return u.length>0?x(p,_,b,h[v],l[w]):a.then(function(){var E=new Uint8Array(p*_);return c(r,r.exports[h[v]],E,p,_,b,r.exports[l[w]]),E})}}})();function Xy(s){let e=new In;e.background=new Ae(.24,.23,.21);let t=new Ut;function n(r,a,o,c,l,h){let u=new Ze({color:new Ae(h,h*.98,h*.96)}),f=new He(t,u);f.position.set(r,a,o),f.scale.set(c,l,1),f.lookAt(0,a,0),e.add(f)}n(-2,-.25,1.1,1.55,6,3.1),n(.7,0,2.1,.5,5,.075),n(1.6,0,.9,.58,5,2.3),n(1.5,.1,-1.9,2.2,5,1.3),n(-1.9,0,-1.4,.55,4,2.7);let i=new Qi(s);try{return i.fromScene(e,.05,.1,20,{size:64})}finally{i.dispose(),t.dispose();for(let r of e.children)r.material.dispose()}}function zp(s){let e;return{apply(t){let n=t.userData.village_coffee_shelf_reflection;typeof n=="number"&&(e??=Xy(s),t.envMap=e.texture,t.envMapIntensity=n)},dispose(){e?.dispose(),e=null}}}var Hp=tt.transmission_pars_fragment,Vp=/vec4 getTransmissionSample\( const in vec2 fragCoord, const in float roughness, const in float ior \) \{[\s\S]*?\n\t\}/;if(!Vp.test(Hp))throw new Error("Three.js clear-glass transmission shader changed; review the sampling override.");var jy=Hp.replace(Vp,`vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
    return textureLod( transmissionSamplerMap, fragCoord, 0.0 );
  }`);function ul(s){if(s.userData.village_clear_glass||s.name.startsWith("Village clear cottage glazing")){if(!s.isMeshPhysicalMaterial||s.transmission!==1||s.roughness!==0)throw new Error(`Invalid clear-glass material: ${s.name}`);s.fog=!1,s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <transmission_pars_fragment>",jy)},s.customProgramCacheKey=()=>"noms-clear-transmission-level-zero-v2",s.userData.clearTransmissionSampling="level-zero",s.needsUpdate=!0}}function Gp(s,e){let t=s.ready,n=0;return{supported:s.supported,decodeGltfBufferAsync(...i){let r=t.then(async()=>(e.throwIfAborted(),performance.now()>=n&&(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(a=>setTimeout(a,0)),e.throwIfAborted(),n=performance.now()+4),s.decodeGltfBufferAsync(...i)));return t=r.catch(()=>{}),r}}}function Wp(s){let e=s.getContext(),t=new pn(1,1),n=[],i=new Map,r=null,a=null,o=!1,c=!1,l=!1,h=0,u=!1,f=!1,d=0;function m(){!c&&!o&&n.length&&r===null&&(r=requestAnimationFrame(x))}function x(){r=null;let p=performance.now(),_=!u&&p<h;if(_&&(!f||p<d)){m();return}if(a){if(e.clientWaitSync(a,0,0)===e.TIMEOUT_EXPIRED){m();return}e.deleteSync(a),a=null}let b=n.findIndex(v=>!v.program||v.program.isReady());if(b!==-1){let[v]=n.splice(b,1);try{v.work&&(v.work(),a=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),_&&(d=performance.now()+180)),v.resolve()}catch(w){v.reject(w)}}m()}function g(p,_){return new Promise((b,v)=>{if(c)throw new DOMException("Tour closed","AbortError");n.push({work:p,program:_,resolve:b,reject:v}),m()})}return{async prepare(p,_,b,v,w){w&&await g(w);let E=new Set,T=[],D=!1;for(let S of v){for(let A of Object.values(S))A?.isTexture&&!A.isRenderTargetTexture&&E.add(A);S.transmission>0&&(D=!0,S.side===Nt&&T.push(S))}let M;await g(()=>{let S=new Set(s.info.programs),A=s.getRenderTarget();try{if(s.setRenderTarget(t),D&&!l&&(s.compile(b,_),l=!0),s.compile(p,_,b),T.length&&!s.extensions.has("WEBGL_multisampled_render_to_texture")){for(let R of T)R.side=Vt;s.compile(p,_,b)}}finally{for(let R of T)R.side=Nt;s.setRenderTarget(A)}s.compile(p,_,b);for(let R of s.info.programs){if(S.has(R))continue;let C=g(()=>R.getUniforms(),R).finally(()=>i.delete(R));i.set(R,C)}M=[...i.values()]});async function y(){for(let S of E)await g(()=>s.initTexture(S))}await Promise.all([...M,y()]),await g()},pause(){o=!0,r!==null&&cancelAnimationFrame(r),r=null},update(p,_,b=!1){p&&(h=performance.now()+150),u=_,f=b,o=!1,m()},dispose(){c=!0,r!==null&&cancelAnimationFrame(r),a&&e.deleteSync(a),t.dispose();for(let p of n.splice(0))p.reject(new DOMException("Tour closed","AbortError"))}}}function qp(s,e,t,n,{detailedRooms:i=new Set([e]),previews:r=new Set}={}){let a=s.map((m,x)=>({state:i.has(x)?"ready":r.has(x)?"preview":"waiting",attempts:0})),o=s.map((m,x)=>x),c=e,l=!1,h=0,u=i.size;function f(m){let x=a[m];x.state="loading",x.attempts++,h++,t(m).then(()=>{x.state="ready",u++},()=>{x.state="failed"}).finally(()=>{h--,n(),d()})}function d(){if(!l)return;let m=a[c];if(h<2&&(m.state==="waiting"||m.state==="preview"||m.state==="failed"&&m.attempts<2)&&f(c),h===0){let x=o.find(g=>a[g].state==="waiting");x!==void 0&&f(x)}}return{update(m,x,g){if(l=!0,u===a.length)return null;if(g){let p=({box:{min:_,max:b}})=>Math.max(_[0]-g.x,0,g.x-b[0])**2+Math.max(_[2]-g.z,0,g.z-b[2])**2;o.sort((_,b)=>p(s[_])-p(s[b]))}else o.sort((p,_)=>Math.abs(p-m)-Math.abs(_-m)||(x?p-_:_-p));return c!==o[0]&&(c=o[0],a[c].state==="failed"&&(a[c].attempts=1)),d(),a[c].state==="ready"?null:{index:c,state:a[c].state}},pause(){l=!1}}}function Hu(s,e){let t=ye.clamp(e,0,s.stops.length-1),n=Math.floor(t);if(n===s.stops.length-1)return s.stops[n].pose;let i=s.routes[n],r=(t-n)*(i.length-1),a=i[Math.floor(r)],o=i[Math.min(i.length-1,Math.floor(r)+1)],c=r%1;return{eye:a.eye.map((l,h)=>ye.lerp(l,o.eye[h],c)),target:a.target.map((l,h)=>ye.lerp(l,o.target[h],c))}}function Xp(s,e,t,n){let{min:i,max:r}=s.framing,a=Math.min(n[2]*.9/(r[0]-i[0]),n[3]*.9/(r[1]-i[1]));return{focal:a,x:n[0]+n[2]/2-a*(i[0]+r[0])/2,y:n[1]+n[3]/2+a*(i[1]+r[1])/2}}function Ky(s,e,t){let n=Hu(s,e+Math.max(0,t-.07)).eye,i=Hu(s,e+Math.min(1,t+.07)).eye;return Math.atan2(i[0]-n[0],i[2]-n[2])}var fl=.36,jp=s=>Math.atan2(Math.sin(s),Math.cos(s));function Vu(s,e,t,n){let i=t<.5?0:1,r=s.stops[e+i].pose,[a,o,c]=r.target.map((f,d)=>f-r.eye[d]),l=ye.smootherstep(Math.min(t,1-t),0,fl),h=ye.clamp(t,fl,1-fl),u=Ky(s,e,h)+(n?Math.PI:0);return{yaw:u+(1-l)*jp(Math.atan2(a,c)-u),pitch:(1-l)*Math.atan2(o,Math.hypot(a,c)),travel:l}}function Kp(){let s=null,e=!1,t=0,n=0,i=0,r=0;return(a,o)=>{if(s!==null&&o!==s){let c=o<s;if(c!==e&&!Number.isInteger(s)){let l=Math.floor(s),h=s-l,u=Vu(a,l,h,e).yaw+t,f=Vu(a,l,h,c).yaw;r=jp(u-f),n=s,i=Math.min(fl,c?h:1-h)}else Number.isInteger(s)&&(i=0);e=c,t=i>0?r*(1-ye.smootherstep(Math.abs(o-n),0,i)):0}return s=o,{backwards:e,offset:t}}}function dl(s,e,t,n,i,r,a=!1,o=0,c=[0,0,0],l=0){let h=ye.clamp(t,0,e.stops.length-1),u=Math.floor(h),f=Math.min(u+1,e.stops.length-1),d=h-u,m=Xp(e.stops[u],n,i,r),x=Xp(e.stops[f],n,i,r),g=ye.lerp(m.focal,x.focal,d),p=ye.lerp(m.x,x.x,d),_=ye.lerp(m.y,x.y,d),b=Hu(e,h);s.position.fromArray(b.eye);let v=0;if(d===0){let M=new F(...b.target);h===0&&o>0&&s.position.sub(M).multiplyScalar(1+1.6*o).add(M),s.lookAt(M)}else{let M=Vu(e,u,d,a);v=M.travel;let y=M.yaw+l,S=M.pitch;s.lookAt(s.position.clone().add(new F(Math.sin(y)*Math.cos(S),Math.sin(S),Math.cos(y)*Math.cos(S))))}s.aspect=n/i,s.fov=ye.radToDeg(2*Math.atan(i/(2*g)));let[w,E,T]=c;if(T>0){s.rotation.reorder("YXZ"),s.rotation.y+=w;let M=ye.degToRad(80);s.rotation.x=ye.lerp(s.rotation.x,Math.sign(E)*M,Math.abs(E))}let D=v+(1-v)*T;return s.setViewOffset(n,i,(n/2-p)*(1-D),(i/2-_)*(1-D),n,i),s.updateMatrixWorld(!0),{pose:b,focal:g,principal:[ye.lerp(p,n/2,D),ye.lerp(_,i/2,D)]}}function Ja(s,e,t){let i=.18-t*.014+Math.sin(e*.045)*Math.cos(t*.035)*.3;for(let r of s.stops){let a=Math.hypot(e-r.position[0],t-r.position[2]),o=r.width*.76,c=1-ye.smoothstep(a,o,o+7);i=ye.lerp(i,r.position[1]-.15,c)}return i}var Yy=.2;function pl(s){let e=new Ba().setFromPoints(s.map(([r,a])=>new pe(r,a))),{min:t,max:n}=e;return{corners:[[t.x,t.y],[n.x,t.y],[n.x,n.y],[t.x,n.y]],constrain(r,a,o){let c=Yy/2+o;return[ye.clamp(r,t.x+c,n.x-c),ye.clamp(a,t.y+c,n.y-c)]}}}function Zp(s){let e=Yp(s);if(!s.details?.length)return e;let t=s.details.map(n=>({minX:n.minX,minZ:n.minZ,maxX:n.minX+n.width*n.cell,maxZ:n.minZ+n.depth*n.cell,map:Yp(n)}));return{gap(n,i,r,a,o){return(t.find(l=>n-o>=l.minX&&i-o>=l.minZ&&n+o<=l.maxX&&i+o<=l.maxZ)?.map??e).gap(n,i,r,a,o)}}}function Yp({minX:s,minZ:e,cell:t,unit:n,width:i,depth:r,rows:a,profiles:o}){let c=o.length<=65536?Uint16Array:Uint32Array,l=new c(i*r);for(let[u,f]of a.entries())for(let d=0;d<f.length;d+=2)l.fill(f[d+1],u*i+f[d],u*i+(f[d+2]??i));function h(u,f,d,m,x){let g=1/0,p=(u-s)/t,_=(f-e)/t,b=x/t;for(let v=Math.max(0,Math.floor(_-b));v<=Math.min(r-1,Math.floor(_+b));v++){let w=Math.max(v-_,0,_-v-1);for(let E=Math.max(0,Math.floor(p-b));E<=Math.min(i-1,Math.floor(p+b));E++){let T=Math.max(E-p,0,p-E-1);if(T*T+w*w>=b*b)continue;let D=o[l[v*i+E]];for(let M=0;M<D.length;M+=2){let y=D[M]*n,S=D[M+1]*n;if(y>m){g=Math.min(g,y);break}if(S>m)return null;d=Math.max(d,S)}}}return{bottom:d,top:g}}return{gap:h}}var ts=.3,Za=.14,Jp=.32;function $p(s,e,t=[]){let n=0,i=0;function r(o,c){function l(u,f){let[d,m]=s.constrain(u,f),{floor:x,eyeHeight:g}=s.sample(d,m),p=g+Za,_=e.gap(d,m,x,x+p/2,ts);return!_||_.bottom>x+Jp||_.top-_.bottom<p?null:{x:d,z:m,feet:_.bottom,height:p}}i=0;let h=l(o,c);for(let u=1;!h&&u<=32;u++)for(let f=-u;f<=u&&!h;f++){let d=u*ts,m=f*ts;h=l(o+m,c-d)||l(o+m,c+d)||l(o-d,c+m)||l(o+d,c+m)}for(let[u,,f]of t){if(h)break;h=l(u,f)}return h}function a(o,c,l,h,u){let f=s.sample(o.x,o.z),d=f.eyeHeight+Za-u,m=e.gap(o.x,o.z,f.floor,o.feet+o.height/2,ts);i===0&&(n=m.bottom-f.floor),i=h,o.height=Math.min(d,m.top-m.bottom),o.feet=h>0?Math.max(m.bottom,Math.min(f.floor+n+h,m.top-o.height)):m.bottom;let x=f.floor;function g(E,T){let{floor:D,eyeHeight:M}=s.sample(E,T),y=M+Za-u,S=e.gap(E,T,D,o.feet+o.height/2,ts);if(!S||S.bottom>o.feet+(h>0?0:Jp))return!1;let A=h>0?Math.max(S.bottom,o.feet+D-x):S.bottom;return A+Math.min(y,o.height)>S.top?!1:(o.x=E,o.z=T,o.feet=A,o.height=Math.min(y,S.top-A),x=D,!0)}let[p,_]=s.constrain(c,l),b=p-o.x,v=_-o.z,w=Math.ceil(Math.hypot(b,v)/(ts/2));for(let E=0;E<w;E++){let T=o.x+b/w,D=o.z+v/w;g(T,D)||(g(T,o.z),g(o.x,D))}return o}return{spawn:r,move:a}}function Qp(s,e,t){let n=s.closest("#about-tour"),i=n.querySelector("#village-look-surface"),r=n.querySelector("#explore-prompt"),a=r?.querySelector(".explore-action"),o=new Set,c=new vs,l=new pe,h=new pe,u={signal:e,capture:!0},f,d,m,x=!1,g=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,p=()=>document.pointerLockElement===i;function _(y){let S=s.getBoundingClientRect();return h.set(2*(y.clientX-S.left)/S.width-1,1-2*(y.clientY-S.top)/S.height)}function b(y){if(!(e.aborted||document.hidden||n.dataset.walking===void 0))for(let S of o){c.far=1/0;let A=S.hitTest(c,y);if(A)return{source:S,target:A}}}function v(y,S){let A=f?.target!==y?.target;f=y,r&&A&&(r.hidden=!y,y&&(a.textContent=y.target.action)),A&&S&&!e.aborted&&t()}function w(y=!0){e.aborted||((!x||p())&&l.set(0,0),i.toggleAttribute?.("data-centered",!x||p()),r?.toggleAttribute("data-touch",g),v(b(l),y))}function E(y){y&&(y.source.play(y.target),w())}function T(){let y=b(l);y&&y.target===f?.target?E(y):w()}function D(){x=!1,w()}function M(){d=null}return i.addEventListener("pointerdown",y=>{if(!y.isPrimary||y.button!==0)return;g=y.pointerType==="touch";let S=p();x=!g&&!S;let A=b(S?h.set(0,0):_(y));x&&l.copy(h),d=A?{id:y.pointerId,x:y.clientX,y:y.clientY,captured:S,hit:A}:null,d&&!S&&y.pointerType==="mouse"&&y.stopImmediatePropagation(),g&&w()},u),i.addEventListener("pointermove",y=>{d?.id===y.pointerId&&!d.captured&&Math.hypot(y.clientX-d.x,y.clientY-d.y)>8&&M(),!(y.pointerType!=="mouse"||p()||y.buttons)&&(g=!1,x=!0,l.copy(_(y)),m||(m=requestAnimationFrame(()=>{m=null,w()})))},u),i.addEventListener("pointerup",y=>{if(d?.id!==y.pointerId)return;let{captured:S,hit:A}=d;M(),b(S?h.set(0,0):_(y))?.target===A.target&&E(A)},u),i.addEventListener("pointercancel",M,u),i.addEventListener("pointerleave",y=>{!p()&&y.pointerType==="mouse"&&y.relatedTarget!==r&&D()},u),document.addEventListener("pointerlockchange",D,{signal:e}),document.addEventListener("visibilitychange",()=>{M(),D()},{signal:e}),document.addEventListener("keydown",y=>{n.dataset.walking===void 0||y.defaultPrevented||y.isComposing||y.altKey||y.ctrlKey||y.metaKey||y.target?.closest?.('input, textarea, select, [contenteditable], [role="dialog"], nav, noms-tour-soundtrack')||(x&&y.key.startsWith("Arrow")&&D(),!(y.repeat||y.key.toLowerCase()!=="f"||!f)&&(y.preventDefault(),T()))},{signal:e}),r?.addEventListener("click",T,{signal:e}),e.addEventListener("abort",()=>{m&&cancelAnimationFrame(m),M(),v(void 0,!1),o.clear()},{once:!0}),{tour:n,surface:i,refresh:w,cancel:M,get focus(){return f?.target},register(y,S){o.add({hitTest:y,play:S})}}}function e0(s,e,t){let n=new In;n.background=new Ae(0);let i=new pe,r=new pn(1,1),a=new pe,o=[],c=[],l=new St({side:Nt,uniforms:{lower:{value:o},upper:{value:c},count:{value:0}},vertexShader:`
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
      }`}),h=new St({side:Nt,vertexShader:l.vertexShader,fragmentShader:"void main() { gl_FragColor = vec4(0., 0., 0., 1.); }"});function u(){for(let x of n.children)x.isInstancedMesh&&x.dispose();n.clear()}let f=new He(new Ut(2,2),new St({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{mask:{value:r.texture},pixel:{value:a}},vertexShader:`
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
      }`}));f.frustumCulled=!1,t.addEventListener("abort",()=>{u(),h.dispose(),r.dispose(),l.dispose(),f.material.dispose(),f.geometry.dispose()},{once:!0});let d,m;return x=>{if(x!==d){u(),m=x.meshes.concat(x.occluders??[]);for(let[_,b]of m.entries()){let v=b.clone(!1);v.material=_<x.meshes.length?l:h,v.matrixAutoUpdate=!1,n.add(v)}let p=x.regions??[];l.uniforms.count.value=p.length;for(let _=0;_<3;_++)o[_]=p[_]?.min??new F,c[_]=p[_]?.max??new F;d=x}for(let p=0;p<m.length;p++){let _=m[p],b=n.children[p];b.matrix.copy(_.matrixWorld),b.visible=!0;for(let v=_;v;v=v.parent)if(!v.visible){b.visible=!1;break}}s.getSize(i);let g=Math.min(1,1440/Math.max(i.x,i.y));r.setSize(Math.round(i.x*g),Math.round(i.y*g)),a.set(1/i.x,1/i.y),s.setRenderTarget(r),s.render(n,e),s.setRenderTarget(null),s.autoClear=!1,s.render(f,e),s.autoClear=!0}}function fi(s,e,t,n,i,r){let a=Math.cos(t),o=Math.sin(t);return{gap(c,l,h,u,f){let d=c-e.x,m=l-e.z,x=d*a-m*o,g=d*o+m*a;return Math.abs(x)<n+f&&g>i-f&&g<r+f?null:s.gap(c,l,h,u,f)}}}function di(s,e=Math.random){let t=Object.keys(s).filter(l=>l!=="wave"),n=[],i,r,a=0,o,c=!1;return{tap(){r!=="wave"&&(c=!0)},sample(l){if(r&&l-a>=s[r]&&(r=void 0,o=void 0),!r){if(c)r="wave",c=!1;else{if(o??=l+3+3*e(),l<o)return{action:void 0,elapsed:0};n.length||(n=[...t]);let h=n.filter(u=>u!==i);r=h[Math.floor(e()*h.length)],n.splice(n.indexOf(r),1),i=r}a=l}return{action:r,elapsed:l-a}},reset(){n=[],i=r=o=void 0,c=!1}}}function t0(s){let e=new Set,t=null;function n(i){if(t=null,!document.hidden){let r=!1;for(let a of e)a(i)&&(r=!0);r&&s()}e.size&&(t=requestAnimationFrame(n))}return{start(i){e.add(i),t===null&&(t=requestAnimationFrame(n))},stop(i){e.delete(i),!e.size&&t!==null&&(cancelAnimationFrame(t),t=null)}}}function pi({name:s,group:e,model:t,pose:n,reactions:i,height:r,water:a=-1/0},o,c,l,h,u){let f={action:"wave to "+s,meshes:[],occluders:[]};for(let y of e.children)y.traverse(S=>{S.isMesh&&(y===t?f.meshes.push(S):S.material.transparent||f.occluders.push(S))});let d=new tn(new F,.69),m=new Ki,x=new Xe,g=new tn(e.position.clone(),3.5),p=new F,_=0,b=0,v=0;e.visible=!1;let w=new F;function E(y,S){let A=y.intersectSphere(S,w).distanceTo(y.origin);for(let R=.1;R<A;R+=.12)if(y.at(R,w),!u.gap(w.x,w.z,-1/0,w.y,.025))return!1;return!0}c.register((y,S)=>!e.visible||(d.center.copy(t.position),d.center.y+=r,e.localToWorld(d.center),d.center.y<e.position.y+a||o.position.distanceTo(d.center)>7)?!1:(y.setFromCamera(S,o),y.ray.intersectsSphere(d)&&E(y.ray,d)&&f),()=>i.tap());function T(y){let S=Math.min(.1,(y-_)/1e3);_=y,b+=S;let{action:A,elapsed:R}=i.sample(b);A==="wave"&&R===0&&(c.tour.dispatchEvent?.(new CustomEvent("noms:discovery",{bubbles:!0,detail:"village.wave."+s.toLowerCase()})),e.worldToLocal(p.copy(o.position)),v=Math.atan2(p.x,p.z)),n(b,A,R,v)}function D(y){return y-_<30?!1:(T(y),!0)}function M(){h.stop(D),e.visible=!1}return l.addEventListener("abort",M,{once:!0}),{group:e,update(y){let S=y?.[0]>=.999&&o.position.distanceTo(e.position)<26;if(S||i.reset(),!S||!m.setFromProjectionMatrix(x.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)).intersectsSphere(g)){e.visible&&M();return}e.visible=!0,T(performance.now()),h.start(D)}}}var Ni=.626,$a=.369;function n0(s,e){let t=new nn,n=new pt(1,1,1,24),i=new wt(1,16,10),r=new Map,a=16773073,o=5583432,c=1533793,l=12137781,h=16757553,u=9783073;function f(L,z,W=0,V=0,q=0){let j=new Le;return j.name=z,j.position.set(W,V,q),L.add(j),j}function d(L,z,W,V,q,j,oe=1,be=1,X=1){r.has(W)||r.set(W,new _t({color:W,toneMapped:!1,roughness:.72}));let K=new He(z,r.get(W));return K.position.set(V,q,j),K.scale.set(oe,be,X),L.add(K),K}let m=(L,...z)=>d(L,t,...z),x=(L,...z)=>d(L,i,...z),g=(L,z,W,V,q,j,oe)=>d(L,n,z,W,V,q,j,oe,j),p=f(s,"Library desk");for(let L of[-.89,.89]){for(let z of[.48,1.031])m(p,c,L,.291,z,.107,.617,.107);m(p,1263685,L,.362,.74,.085,.07,.658)}m(p,u,0,.109,.753,1.86,.064,.68),m(p,c,0,.48,.751,1.8,.159,.652),m(p,3310973,0,.48,1.084,1.45,.135,.034);for(let L of[-.48,.48])x(p,h,L,.48,1.117,.043,.039,.031);m(p,13863243,0,Ni-.04,.767,2.054,.08,.828);function _(L,z,W,V){for(let q=0;q<V;q++){let j=f(p,"Cookbook",L,z+.056+q*.113,W);j.rotation.y=.16*Math.sin(q*4+1);let oe=[l,3556968,c,h][q];m(j,a,0,0,0,.386,.084,.298);for(let be of[-1,1])m(j,oe,0,be*.048,0,.412,.016,.316),m(j,h,be*.15,0,.162,.014,.106,.006);m(j,oe,0,0,.145,.412,.11,.032)}}_(-.52,.141,.86,2),_(.33,.141,.84,2),_(.78,Ni,.989,3);let b=f(s,"Open recipe book",0,Ni+.076,.722);b.rotation.x=-.137,m(b,l,0,-.029,0,.81,.036,.58),m(b,a,0,.013,0,.763,.052,.541),m(b,13938820,0,.039,0,.009,.003,.536),m(b,l,-.089,.02,.326,.045,.008,.133);let v=f(b,"Turning page",0,.044),w=f(v,"Page edge",-$a/2);for(let L of[v,w])m(L,16774360,-$a/4,0,0,$a/2,.005,.53);for(let[L,z,W]of[[b,.19,.042],[b,-.19,.042],[w,-.093,.005],[v,-.093,.005]]){let V=L===b?.268:.135;for(let q=0;q<5;q++)m(L,10185292,z,W,.043-q*.054,V*(q===4?.64:1),.002,.011);x(L,l,z,W,.145,.054,.004,.056),x(L,c,z+.028,W+.002,.095,.036,.003,.015).rotation.y=-.45}let E=f(b,"Pencil marks");for(let L=0;L<4;L++)m(E,o,.12+L*.048,.044,-.209,.03,.003,.011);let T=f(s,"Tea cup");g(p,3247770,-.64,Ni+.013,.587,.204,.026),g(T,1476246,0,0,0,.134,.211),g(T,a,0,.097,0,.135,.025),g(T,8009242,0,.11,0,.118,.003),d(T,new Ji(.075,.021,8,18),1476246,-.14,0,0);for(let L=0;L<8;L++){let z=L*Math.PI/4;x(T,h,.129*Math.sin(z),0,.129*Math.cos(z),.024,.024,.024)}let D=f(s,"Recipe pencil");d(D,new _a(.026,.075,10),14855277,0,.037,0).rotation.z=Math.PI,x(D,o,0,.006,0,.008,.012,.008),g(D,h,0,.242,0,.026,.341),g(D,o,0,.415,0,.027,.042),g(D,15557472,0,.461,0,.026,.053),g(p,c,.546,Ni+.068,.483,.08,.136),g(p,h,.546,Ni+.132,.483,.082,.02);let M=f(e,"Round spectacles"),y=new Ji(.292,.027,8,32);for(let L of[-1,1])d(M,y,o,.389*L,0,0),x(M,h,.685*L,0,0,.044,.044,.044),m(M,o,.743*L,0,-.106,.047,.04,.264).rotation.y=-L*.46;m(M,o,0,0,0,.193,.046,.047);let S=f(s,"Blue butterfly");x(S,o,0,0,0,.022,.021,.092);let A=[-1,1].map(L=>{let z=f(S,"Butterfly wing");return x(z,2122935,.093*L,.002,-.041,.106,.017,.082),x(z,1623257,.079*L,0,.062,.072,.014,.067),x(z,a,.139*L,.012,-.044,.029,.009,.033),z}),R=f(s,"Bright idea");x(R,16764442,0,0,0,.135,.149,.135),g(R,h,0,-.128,0,.077,.089),g(R,o,0,-.191,0,.065,.063);for(let L=-2;L<=2;L++){let z=L*.794;m(R,h,.246*Math.sin(z),.246*Math.cos(z),0,.032,.097,.032).rotation.z=-z}let C=[];p.traverse(L=>{L.geometry===t&&C.push(L)});let P=new ut(t,new _t({toneMapped:!1,roughness:.72}),C.length);p.updateWorldMatrix(!0,!0);let B=p.matrixWorld.clone().invert();for(let[L,z]of C.entries())P.setMatrixAt(L,z.matrixWorld.premultiply(B)),P.setColorAt(L,z.material.color),z.removeFromParent();p.add(P);let U=new He(new un(1,32),new Ze({color:3286301,transparent:!0,opacity:.3,depthWrite:!1}));return U.rotation.x=-Math.PI/2,U.scale.set(1.18,.91,1),U.position.set(0,.006,.458),s.add(U),{page:v,edge:w,mug:T,pencil:D,notes:E,glasses:M,butterfly:S,wings:A,idea:R}}var ml=new F(-39,.199,8.34),r0=-.34,Jy=Object.freeze({wave:3.55,page:3.65,notes:4.45,tea:4.65,doze:5.2,gust:3.75,idea:3.85,butterfly:5.6,glasses:3.4,flutter:3.65}),{smoothstep:Qa,clamp:qu}=ye,{PI:i0,sin:zt,cos:Gu}=Math,Wu=(s,e,t,n,i)=>Qa(s,e,t)-Qa(s,n,i),Ds=s=>4*s*(1-s);function a0(s){return fi(s,ml,r0,1.03,-.51,1.18)}function Zy(s){let e=new Le,t=s.getObjectByName("Winking_eye");s.add(e),e.position.copy(s.getObjectByName("Open_eye").position),e.attach(s.getObjectByName("Open_eye")),e.attach(s.getObjectByName("Open_eye_\u2022_glint"));let n=e.clone(),i=t.clone();for(let r of[n,i])r.position.x*=-1,r.scale.x*=-1,s.add(r);return(r,a,o,c,l)=>{e.visible=!a,n.visible=!a&&!o,i.visible=a,t.visible=!n.visible,e.scale.y=n.scale.y=1-.96*r+.23*l,e.position.x=-.389+.143*c,n.position.x=-e.position.x,e.position.y=n.position.y=.182-.085*c,e.position.z=n.position.z=.69+.038*c}}function s0(s,e,t){let n=e.position.clone(),i=new F,r=t.length();return t.normalize(),a=>{s.localToWorld(i.copy(a)),e.parent.worldToLocal(i).sub(n);let o=i.length(),c=qu(o/r,.92,1.13);i.normalize(),e.position.copy(n).addScaledVector(i,qu(o-r*c,0,.164)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,i)}}function $y(s){let e=new Le;e.name="Owlfredo at the village library",e.position.copy(ml),e.rotation.y=r0;let t=A=>s.getObjectByName(A),n=t("Owlfredo"),i=t("Head_\u2022_rotate_here"),r=t("Chef_hat_\u2022_tilt"),a=r.rotation.z,o=Zy(i),c=s0(e,t("Wing_\u2022_waving_shoulder"),new F(-.82,.273,.104)),l=s0(e,t("Wing_\u2022_far_shoulder"),new F(.683,-.138,.12)),h=[-1,1].map(A=>t("Soft_forked_talons_"+A));for(let A of h)s.attach(A);let u=h[0].position.clone();t("Whisk_\u2022_held_in_wing").visible=!1,s.traverse(A=>{A.isMesh&&(A.material.toneMapped=!1)}),s.scale.setScalar(.612),e.add(s);let{page:f,edge:d,mug:m,pencil:x,notes:g,glasses:p,butterfly:_,wings:b,idea:v}=n0(e,i),w=new F,E=new F,T=new F,D=new F,M=new F;function y(A,R,C,P,B){return e.worldToLocal(A.localToWorld(R.set(C,P,B)))}function S(A,R,C=0,P=0){let B=(ae,...Q)=>R===ae?Wu(C,...Q):0,U=zt(A*2.78),L=B("wave",.11,.92,2.56,3.48),z=B("wave",.72,1.1,2.35,2.77),W=Ds(L),V=B("page",0,.72,2.75,3.57),q=R==="page"?Qa(C,.8,2.21):0,j=B("gust",.12,.94,2.39,3.64),oe=R==="gust"?5*Qa(C,.41,2.83)%1:0,be=B("notes",.57,1.38,3.43,4.04),X=B("notes",1.36,1.52,3.16,3.42),K=Qa(C,1.49,3.22),le=B("tea",.62,1.63,3.1,4.07),de=B("tea",1.68,2.2,2.73,3.12),ue=B("doze",0,2.3,3.26,3.59),Re=ue*(.68+.32*zt(5*C)),Oe=B("doze",3.26,3.57,3.81,4.43),we=B("glasses",.05,.79,1.36,1.98),ie=B("glasses",1.12,1.69,1.88,2.57),N=B("idea",0,.73,1.3,1.78),Y=B("idea",1.34,1.85,2.75,3.78),ne=B("butterfly",.12,.53,4.9,5.46),Z=B("butterfly",1.28,2.34,3.53,4.16),ee=ne*(1-Z),ge=B("flutter",.26,.74,2.63,3.42),he=(ae,Q,ve)=>R===ae?Ds(qu((C-Q)/ve,0,1)):0,fe=he("flutter",.52,.75)+he("flutter",1.42,1.13)+he("idea",1.53,.56)+he("doze",3.35,.45),O=Math.max(ge,Y,B("tea",2.11,2.43,2.95,3.38),B("butterfly",3.62,3.84,4.12,4.42),B("notes",3.76,4.04,4.14,4.45));s.position.set(.06*be-.069*le,.003+.203*fe+.044*W,-.196*L-.094*W-.077*j),s.rotation.y=.81*P*L,n.position.y=.014*U-.115*Re-.092*N-.081*B("flutter",0,.38,.4,.63),n.rotation.set(.072*be-.078*V-.098*j+.105*Re-.091*Oe,-.075*le-.131*be,.061*L+.056*N+.048*ge*zt(8*C),"YXZ");for(let[ae,Q]of h.entries()){let ve=(2*ae-1)*W*zt(3*i0*L);Q.position.y=u.y+.123*Math.max(0,ve),Q.position.z=u.z+.114*ve+.089*fe}let I=R==="wave"?P*Wu(C,0,.76,2.45,3.31):0;i.rotation.set(.213+.022*U-.274*L-.16*V+.055*be-.194*le-.144*de+.48*Re-.464*Oe+.201*we-.349*Y-.305*ge-.279*j-.3*ne+.219*Z,I-s.rotation.y+.036*(1-L)*zt(A*1.81)+V*(.46*q-.23)+.236*be-.089*le+.54*ee*zt(2*C-2.6)-.32*N+.12*j*zt(12*C),-.052-.136*L+.035*X*zt(22*C)+.212*N-.128*we+.115*ne+.188*Re+.107*j*zt(16*C),"YXZ"),r.rotation.z=a+.132*j*zt(15*C)+.122*fe+.078*z*zt(12*C),o(Math.max(Wu(A%4.18,3.77,3.88,3.91,4.03),ue,.58*we),O>.72||ue>.78,z>.63,Z,Math.max(Oe,j,Z)),p.position.set(0,.179-.139*we-.079*Re,.776+.017*we),p.rotation.z=.056*j*zt(16*C)-.074*we;let G=ge*zt(16*C);w.set(-.819-.107*z+.156*z*zt(14*C),.662+.596*z+.135*z*Gu(14*C)+.281*j+.353*Oe+.28*ge+.286*G+.394*Y,.128+.036*U),E.set(.788,.674+.256*j+.364*Oe+.254*ge+.262*G+.405*Y,.153-.016*U);for(let ae of[w,E])ae.applyQuaternion(s.quaternion).add(s.position);let te=q||oe;f.rotation.z=te<1?-i0*te:0,d.rotation.z=.42*Ds(te),w.lerp(y(d,T,-$a/2,0,-.206),B("page",0,.8,1.29,1.79)),j&&(w.lerp(T.set(-.362,.761,.476),j),E.lerp(T.set(.379,.786,.478),j)),x.position.set(.546,Ni+.019,.483),x.position.lerp(y(f.parent,T,.12+.144*K,.044,-.209+.015*X*zt(30*C)),be),x.position.y+=.154*Ds(be),x.position.z+=.071*Ds(be),x.rotation.set(.345*be,0,-.074-.628*be+.073*X*zt(19*C)),E.lerp(y(x,T,0,.232,0),B("notes",0,.57,4.04,4.45)),g.visible=R==="notes"&&C>=1.49&&C<4.23;for(let[ae,Q]of g.children.entries())Q.visible=ae<=3*K;y(i,D,0,-.226,.774),m.rotation.x=-.55*de,m.position.set(-.64,Ni+.132,.587),D.sub(T.set(0,.109,-.123).applyQuaternion(m.quaternion)),m.position.lerp(D,le),m.position.y+=.076*Ds(le),w.lerp(y(m,T,-.166,0,0),B("tea",0,.62,4.07,4.65)),E.lerp(y(p,T,.669,0,0),ie),_.visible=ne>0,_.scale.setScalar(ne),y(i,M,0,-.065,.814),_.position.set(1.07*zt(2*C-2.6),1.77+.276*Gu(4*C),.908+.242*zt(3*C)).lerp(M,Z),_.rotation.y=.52*Gu(2*C-2.6)*ee;for(let[ae,Q]of b.entries())Q.rotation.z=(2*ae-1)*(.5+.57*zt(26*C)*(1-Z)+.27*Z*zt(6*C));v.visible=Y>0,v.scale.setScalar(Y+.219*Ds(Y)),v.position.set(.826,1.782+.335*Y+.049*zt(6*C),.125),v.rotation.z=-.2+.081*zt(8*C),c(w),l(E)}return S(0),{group:e,pose:S}}function o0(s,e,t,n,i,r,a){return pi({name:"Owlfredo",...$y(s),model:s,height:1.21,reactions:di(Jy,a)},e,t,n,i,r)}var gl=.75;function c0(s){let e=new Le,t=new wt(1,16,10),n=new pt(1,1,1,20),i=new nn,r=10398899,a=2698289,o=13906212,c=11887921,l=16761676,h=new Map;function u(C,P,B,U,L,z,W,V,q){h.has(B)||h.set(B,new _t({color:B,roughness:B===r?.31:.68,toneMapped:!1}));let j=new He(P,h.get(B));return j.position.set(U,L,z),j.scale.set(W,V,q),C.add(j),j}let f=(C,...P)=>u(C,t,...P),d=(C,...P)=>u(C,i,...P);function m(C,P,B,U,L,z,W){return u(C,n,P,B,U,L,z,W,z)}function x(C){let P=new Le;return P.name=C,s.add(P),P}let g=new wt(1,36,16,0,Math.PI*2,Math.PI/2,Math.PI/2);u(s,g,o,0,.719,1.06,.533,.422,.533),m(e,a,0,.701,1.06,.527,.048),m(e,r,0,.723,1.06,.542,.029),m(e,a,0,.736,1.06,.516,.005),m(e,r,0,.225,.758,.031,.511).rotation.x=.55,m(e,a,0,.029,.632,.052,.054),m(e,r,0,.126,1.293,.023,.94).rotation.z=Math.PI/2;for(let C of[-1,1]){m(e,r,C*.31,.309,1.295,.033,.423).rotation.z=C*.46,m(e,a,C*.46,.128,1.295,.132,.085).rotation.z=Math.PI/2,m(e,r,C*.46,.128,1.295,.075,.092).rotation.z=Math.PI/2,m(e,o,C*.46,.128,1.295,.034,.097).rotation.z=Math.PI/2;for(let P=C>0?-1:0;P<3;P++)d(e,P%2?15379810:13799242,C*.767,.684,.792+.21*P,.496,.058,.203);d(e,a,C*.683,.625,1.03,.525,.066,.087)}let p=m(e,l,0,.55,1.552,.101,.027);p.rotation.x=1.1;for(let C of[-1,0,1])f(e,a,C*.046,.56,1.568,.014,.022,.014);for(let C=0;C<31;C++){let P=.464*Math.sqrt(C/31);f(e,C%3?14959630:16751656,P*Math.sin(2.4*C),.737,1.06+P*Math.cos(2.4*C),.057,.005,.044)}for(let C=-8;C<=8;C++){let P=C*.059;m(e,r,P,gl-.009,1.06,.009,2*Math.sqrt(.519**2-P*P)).rotation.x=Math.PI/2}for(let[C,P,B]of[[-.8,.333,16774100],[-.938,.023,1411723],[-.666,.023,1411723]]){let U=B===1411723?.002:0;d(e,B,C,.718+U,1.102,P,.01,.49),d(e,B,C,.611,1.338+U,P,.227,.011)}m(e,1276802,-.792,.741,1.117,.202,.034),f(e,15174180,-.792,.78,1.117,.165,.048,.165),f(e,16030777,-.792,.864,1.117,.167,.085,.167);for(let C=0;C<13;C++){let P=.126*Math.sqrt(C/13);f(e,16772029,-.792+P*Math.sin(2.4*C),.95-P*P*1.83,1.117+P*Math.cos(2.4*C),.009,.006,.016).rotation.y=C}for(let C=0;C<3;C++)m(e,7641893,-.86+.068*C,.735+C*.019,.811,.074,.028);for(let C of[i,t,n]){let P=e.children.filter(U=>U.geometry===C),B=new ut(C,new _t({toneMapped:!1}),P.length);for(let[U,L]of P.entries())L.updateMatrix(),B.setMatrixAt(U,L.matrix),B.setColorAt(U,L.material.color);s.add(B)}let _=x("Slotted turner");d(_,r,0,0,0,.246,.017,.269);for(let C=-1;C<=1;C++)d(_,a,C*.054,.009,.01,.016,.003,.144);d(_,r,0,0,-.242,.039,.019,.249),d(_,c,0,0,-.507,.076,.054,.353);for(let C of[-.369,-.62])f(_,l,0,.028,C,.011,.005,.011);let b=x("Grilled patty");m(b,8926228,0,0,0,.158,.071);for(let C of[-1,1]){f(b,10767395,0,C*.034,0,.157,.018,.157);for(let P=-2;P<=2;P++)d(b,5382935,P*.054,C*(.052-.002*P*P),0,.014,.006,.252-.021*P*P)}let v=x("Vegetable skewer");m(v,c,0,0,-.084,.013,.86).rotation.x=Math.PI/2;for(let C=0;C<6;C++){let P=(C-2.5)*.094;C%3===0?f(v,15546390,0,0,P,.088,.088,.064):C%3===1?d(v,16756248,0,0,P,.132,.133,.073).rotation.z=.41:m(v,5609261,0,0,P,.094,.073).rotation.x=Math.PI/2}let w=x("Sausage");f(w,12866338,0,0,0,.172,.049,.052);for(let C of[-1,0,1])f(w,7877653,C*.058,.04,0,.009,.011,.038).rotation.y=.37;let E=x("Seasoning shaker");m(E,16775135,0,0,0,.071,.169),m(E,2653309,0,.088,0,.075,.046);for(let C=-1;C<=1;C++)f(E,a,.036*C,.112,0,.009,.004,.009);let T=x("Barbecue sauce");m(T,o,0,0,0,.082,.262),f(T,o,0,.121,0,.082,.065,.082),m(T,16771511,0,0,0,.083,.091),m(T,l,0,.17,0,.049,.04),u(T,new pt(.013,.033,.094,12),l,0,.236,0,1,1,1);let D=m(s,12267542,0,0,0,.012,1),M=Array.from({length:20},()=>f(s,11215889,0,0,0,.022,.012,.024)),y=new ut(t,new Ze({color:16775142,transparent:!0,depthWrite:!1}),12);y.name="Grill smoke";let S=new ut(i,new Ze({color:16773050}),24);S.name="Seasoning",s.add(y,S);let A=new st;function R(C,P,B,U){y.material.opacity=.095+.31*P;for(let L=0;L<y.count;L++){let z=(C*.67+L/12)%1;A.position.set(.359*Math.sin(L*7)+.094*Math.sin(z*5+L),.82+z*(.67+.58*P),1.12-.48*z*P),A.scale.setScalar((.061+.139*P)*Math.sin(Math.PI*z)),A.updateMatrix(),y.setMatrixAt(L,A.matrix)}if(y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),S.visible=B>.05,!!S.visible){for(let L=0;L<S.count;L++){let z=(C*2.8+.37*L)%1;A.position.copy(U),A.position.x+=.12*z*Math.sin(L*7),A.position.y=ye.lerp(U.y,.849,z*z),A.position.z+=z*(.132+.082*Math.cos(L)),A.scale.setScalar(.019*B),A.updateMatrix(),S.setMatrixAt(L,A.matrix)}S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere()}}return{spatula:_,patty:b,kebab:v,sausage:w,shaker:E,sauce:T,stream:D,glaze:M,particles:R}}var bl=new F(-13.8,1.513,-82.65),u0=.32,Qy=Object.freeze({wave:3.45,flip:3.4,toss:4.5,skewer:3.95,season:4.1,sniff:3.55,smoke:4.45,snack:4.85,sauce:4.9,dance:3.8}),{smoothstep:eo,lerp:i2,clamp:xl}=ye,{sin:Zt,cos:l0,PI:Pr}=Math,Ir=s=>4*s*(1-s),Yn=(s,e,t,n,i)=>eo(s,e,t)-eo(s,n,i);function f0(s){return fi(s,bl,u0,1.03,-.46,1.61)}function ev(s){let e=c=>s.getObjectByName(c),t=new Le,n=e("Eye_\u2022_smiling_wink");s.add(t),t.position.set(.305,.815,.59),t.attach(e("Eye_\u2022_dark_amber")),t.attach(e("Eye_\u2022_catchlight"));let i=t.clone();i.position.x*=-1,i.scale.x=-1;let r=n.clone();r.position.x*=-1,r.scale.x*=-1,s.add(i,r);let a=["Left","Right"].map((c,l)=>{let h=new Le;return h.position.set(l?.795:-.795,1.187,.08),s.add(h),h.attach(e(c+"_ear_\u2022_drooping_flap")),h}),o=new Le;return o.position.set(0,.267,.78),s.add(o),o.attach(e("Smile_\u2022_tongue")),o.attach(e("Tongue_\u2022_center_crease")),(c,l,h,u,f,d)=>{t.visible=!l,i.visible=!l&&!d,n.visible=!i.visible,r.visible=!t.visible,t.scale.y=i.scale.y=1-.95*c+.19*h,o.scale.y=1+.45*f,a[0].rotation.z=-u,a[1].rotation.z=u}}function h0(s,e,t){let n=e.position.clone(),i=t.length();t.normalize();let r=new F;return a=>{s.localToWorld(r.copy(a)),e.parent.worldToLocal(r).sub(n);let o=r.length(),c=xl(o/i,.88,1.13);r.normalize(),e.position.copy(n).addScaledVector(r,xl(o-i*c,0,.225)),e.scale.setScalar(c),e.quaternion.setFromUnitVectors(t,r)}}function tv(s){let e=new Le;e.name="Terrimisu at the garden cookout",e.position.copy(bl),e.rotation.y=u0;let t=R=>s.getObjectByName(R),n=t("Terrimisu"),i=t("Head_\u2022_rotate_here"),r=t("Tail_\u2022_wag_pivot"),a=t("Chef_hat_\u2022_tilt"),o=a.rotation.z,c=ev(i),l=h0(e,t("Shoulder_\u2022_apron_paw"),new F(-.127,-.274,.501)),h=h0(e,t("Shoulder_\u2022_crumb_shake"),new F(.54,.128,.32)),u=["L","R"].map(R=>t("Standing_paw_"+R));for(let R of u)s.attach(R);for(let R=1;R<=3;R++)t("Breadcrumb_"+R).visible=!1;s.traverse(R=>{R.isMesh&&(R.material.toneMapped=!1)}),s.scale.setScalar(.55),e.add(s);let f=new He(new un(1,28),new Ze({color:3680532,transparent:!0,opacity:.31,depthWrite:!1}));f.rotation.x=-Pr/2,f.scale.set(.944,.865,1),f.position.set(0,.006,.75),e.add(f);let{spatula:d,patty:m,kebab:x,sausage:g,shaker:p,sauce:_,stream:b,glaze:v,particles:w}=c0(e),E=new F,T=new F,D=new F,M=new F,y=u[0].position.y;function S(R,C,P=0,B=0){let U=(me,ce,Ie,Ke,mt)=>C===me?Yn(P,ce,Ie,Ke,mt):0,L=Zt(2.83*R),z=U("wave",.095,.88,2.44,3.33),W=U("wave",.71,1.09,2.29,2.65),V=C==="flip"||C==="toss",q=C==="toss",j=1.03,oe=q?2.4:1.84,be=V?xl((P-j)/(oe-j),0,1):0,X=Ir(be),K=V?Yn(P,.09,.71,.74,1.01):0,le=V?Yn(P,.72,j,oe,oe+.53):0,de=V?Yn(P,oe-.05,oe+.18,oe+.23,oe+.63):0,ue=U("toss",1.48,2.34,2.55,3.26),Re=q?Ir(xl((P-1.92)/.71,0,1)):0,Oe=U("skewer",.61,1.24,2.64,3.37),we=C==="skewer"?eo(P,1.12,2.81):0,ie=U("season",.58,1.44,2.69,3.51),N=U("season",1.35,1.55,2.53,2.76),Y=U("sauce",.64,1.46,3.46,4.27),ne=U("sauce",1.42,1.64,3.22,3.48),Z=U("sniff",0,.82,2.14,3.05),ee=Z*(.5+.5*Zt(13*P)),ge=U("sniff",1.94,2.45,2.84,3.54),he=U("smoke",.12,1.37,2.04,3.5),fe=U("smoke",1.09,1.35,2.07,2.54),O=U("smoke",1.84,2.27,3.51,4.36),I=U("snack",0,.3,.88,1.39),G=U("snack",1.39,2.11,3.55,4.24),te=U("snack",2.02,2.22,2.38,2.63),ae=U("snack",2.42,2.67,3.25,3.73),Q=U("dance",0,.55,3.13,3.8),ve=Q*Zt(8*P),_e=Q*ve*ve,Ne=Math.max(ge,Q,ae,U("flip",2.33,2.66,2.97,3.36),U("toss",3.1,3.47,4,4.48)),Ue=U("toss",2.86,3.21,3.59,4.33),xe=Ir(z),Te=B*z,ke=.075*fe*Zt(15*P),ze=U("season",0,.58,3.51,4.1)*(1-ie)+U("sauce",0,.64,4.27,4.9)*(1-Y),Pe=U("snack",.83,1.39,4.24,4.85)*(1-G),Ge=.144*ie+.109*ze+.121*Pe+.173*Z+.055*ee+.088*K+.111*de+.068*Oe+.171*Y,H=Zt(R*5.4)*.14+.41*(W+Ne)*Zt(P*16);s.rotation.y=.84*Te,s.position.set(-.186*ue+.11*ve,.003+.145*Re+.076*_e+.038*xe,-.245*z-.104*xe-.104*he),n.rotation.set(Ge-.126*he-.069*ge+ke,-.115*ie-.106*Y-.105*Z,.105*ue+.12*ve-.074*W-.149*ze,"YXZ"),n.position.y=.013*L-.088*K-.091*de-.082*Z-.045*Ue;for(let me=0;me<2;me++){let ce=(me?1:-1)*(xe*Zt(3*Pr*z)+ve);u[me].position.y=y+.132*Math.max(0,ce),u[me].position.z=-.041+.119*ce}r.rotation.set(.22*H,.11+H,.13*Zt(R*3.7)+.24*W+.165*Ne);let Ee=C==="wave"?B*Yn(P,0,.74,2.36,3.18):0;i.rotation.set(.157+.015*L-.232*z-(q?1.06:.663)*X+.14*ee-.343*ge-.217*he+ke+.12*de-.185*G+.073*ae*Zt(18*P)-.135*Q,Ee-s.rotation.y-.205*le+.175*Oe+.168*Y+.46*I*Zt(5*P)-.19*he,.056-.151*W-.127*ge+.127*ve+.12*ue+.076*G,"YXZ"),a.rotation.z=o+.079*de+.064*Re+.043*ve+ke,c(Math.max(Yn(R%3.83,3.43,3.52,3.56,3.68),fe,Z*.91),Ne>.7,q?X:0,.045*L+.29*Re-.19*de+.093*W*Zt(14*P)+ke,.42*L+.37*Q,W>.6);let Me=gl+.023+.241*le-.15*X+.066*Re+.063*_e;d.position.set(-.188-.238*ue,Me,1.043-.106*le-.058*ue),d.rotation.set(.096+.11*K+.153*X,.453-.291*ue,0,"YXZ"),m.position.copy(d.position),m.position.y+=.059+(q?1.784:.907)*X,m.position.z+=.079*X,m.rotation.set(Pr*(q?4:2)*be,.453-.291*ue,.255*X),E.set(0,0,-.634).applyQuaternion(d.quaternion).add(d.position),E.lerp(D.set(-.464,.727,.191),Math.max(he,ge)),T.set(.492,.647+.017*L,.207),q&&T.lerp(D.set(.618,1.108,.232),X),x.position.set(.202,gl+.097+.156*Oe,1.036-.057*Oe),x.rotation.z=we<1?2*Pr*we:0,C==="skewer"&&T.lerp(D.copy(x.position).setZ(x.position.z-.439),Yn(P,0,.61,3.37,3.95)),p.position.set(.84-.656*ie,.803+.308*ie+.046*N*Zt(P*23)+.185*Ir(ie),.561+.032*ie+.09*Ir(ie)),p.rotation.set(2.32*ie+.17*N*Zt(P*23),-.34*ie,.156*ie),C==="season"&&T.lerp(D.copy(p.position).setZ(p.position.z-.074),Yn(P,0,.61,3.51,4.1)),M.set(0,.113,0).applyQuaternion(p.quaternion).add(p.position),w(R,he,N,M);let Se=eo(P,1.59,3.27);_.position.set(.643-.389*Y+.063*ne*Zt(6*Pr*Se),.845+.314*Y+.147*Ir(Y),.567+Y*(.015+.153*Se)),_.rotation.set(2.184*Y,0,.185*Y),_.scale.x=1-.128*ne*(.58+.42*Zt(P*12)),C==="sauce"&&T.lerp(D.copy(_.position).setZ(_.position.z-.083),Yn(P,0,.62,4.27,4.9)),M.set(0,.282,0).applyQuaternion(_.quaternion).add(_.position),b.visible=ne>.28,b.scale.y=Math.max(.001,M.y-.929),b.position.copy(M).y-=b.scale.y*.5;for(let[me,ce]of v.entries()){let Ie=me/(v.length-1);ce.visible=C==="sauce"&&P>=1.59&&Ie<=Se&&P<4.49,ce.position.set(.203+.063*Zt(6*Pr*Ie),.936,.81+.153*Ie),ce.scale.y=.012*(1-eo(P,3.55,4.49))}if(g.position.set(-.01+.153*G,.807+.275*G+.063*te,.65-.125*G),g.rotation.set(0,-.21+.303*G,-.23*G),g.scale.x=1-.399*U("snack",2.28,2.5,4.38,4.85),C==="snack"&&T.lerp(D.copy(g.position).add(A),Yn(P,.83,1.39,4.24,4.85)),(O||fe)&&T.lerp(D.set(.326+.203*O*Zt(P*14),1.015+.12*l0(P*14),.474),Math.max(O,fe)),Q&&T.lerp(D.set(.579,.982+.18*ve,.221),Q),C==="wave"){let me=Yn(P,0,.33,3.05,3.45);E.lerp(D.set(-.468,.648,.193).applyQuaternion(s.quaternion).add(s.position),me),T.lerp(D.set(.483+.215*W+.109*W*l0(P*14),.633+W*(.545+.128*Zt(P*14)),.196).applyQuaternion(s.quaternion).add(s.position),me)}l(E),h(T)}let A=new F(.105,.009,-.055);return S(0),{group:e,pose:S}}function d0(s,e,t,n,i,r,a){return pi({name:"Terrimisu",...tv(s),model:s,height:1.1,reactions:di(Qy,a)},e,t,n,i,r)}var _l=.65;function p0(s){let e=new wt(1,16,10),t=new nn,n=new pt(1,1,1,20),i=new pt(1,.77,1,18),r=new Map,a=new Le;function o(A,R,C,P,B,U,L,z,W){r.has(C)||r.set(C,new _t({color:C,roughness:.76,toneMapped:!1}));let V=new He(R,r.get(C));return V.position.set(P,B,U),V.scale.set(L,z,W),A.add(V),V}function c(A){let R=new Le;return R.name=A,s.add(R),R}let l=(A,...R)=>o(A,e,...R),h=(...A)=>o(a,t,...A),u=1336158,f=13930576,d=12276768,m=16771002,x=12856381;for(let A of[-1.09,1.09]){for(let R of[.56,1.09])h(8930082,A,.284,R,.125,.6,.125);h(7223323,A,.36,.8,.08,.09,.77);for(let R of[.21,.47])l(a,16763744,A,R,1.156,.021,.021,.012)}h(10375725,0,.46,.57,2.16,.17,.091),h(8929826,0,.16,.81,2.21,.074,.66);for(let A=0;A<4;A++)h(A%2?f:15115876,0,.572,.589+A*.181,2.54,.104,.179);h(15845516,0,.637,.835,1.05,.026,.64);for(let[A,R,C]of[[-.935,.45,16774102],[-1.105,.04,x],[-.77,.04,x],[-.82,.013,x]])h(C,A,.627+(C===x?.003:0),.935,R,.01,.59),h(C,A,.49,1.222+(C===x?.003:0),R,.286,.013);for(let[A,R,C,P]of[[-1.018,.746,.995,.174],[-1.023,.739,.723,.16],[-.56,.32,.86,.25],[-.01,.32,.86,.25]]){l(a,14778663,A,R,C,P,.113,P*.72);for(let B of[-1,0,1])l(a,m,A+B*P*.45,R+.109-.012*Math.abs(B),C,.017,.01,P*.29).rotation.y=.46}function g(A,R,C,P){l(a,14857337,A,R+.25*P,C,.224*P,.297*P,.2*P),o(a,i,15781264,A,R+.54*P,C,.123*P,.156*P,.114*P),o(a,n,u,A,R+.485*P,C,.117*P,.04*P,.113*P),l(a,u,A,R+.258*P,C+.19*P,.102*P,.134*P,.016*P);for(let B=0;B<3;B++)for(let U of[-1,1])l(a,m,A+U*.027*P,R+(.213+.045*B)*P,C+.205*P,.013*P,.033*P,.008*P).rotation.z=U*-.65}g(1.43,.04,.78,1.27),g(.67,.23,.85,.62);for(let A of[.823,1.081])l(a,13071392,A,.704,.989,.121,.083,.12),l(a,m,A,.782,.989,.024,.009,.085).rotation.y=.6;o(a,i,u,.855,.735,.596,.138,.23,.138),o(a,n,16760132,.855,.845,.596,.147,.029,.147),o(a,n,3417639,.855,.861,.596,.118,.005,.118);for(let A=0;A<52;A++)l(a,16773601,.46*Math.sin(A*4.3),_l+.001,.833+.29*Math.cos(A*2.7),.007+.011*(A%3),.002,.012);for(let A of[t,e,n,i]){let R=a.children.filter(P=>P.geometry===A),C=new ut(A,new _t({toneMapped:!1}),R.length);R.forEach((P,B)=>{P.updateMatrix(),C.setMatrixAt(B,P.matrix),C.setColorAt(B,P.material.color)}),s.add(C)}let p=l(s,16767629,0,0,0,1,1,1);p.name="Brioche dough";let _=c("Rolling pin");o(_,n,16758880,0,0,0,.063,.456,.063).rotation.z=Math.PI/2;for(let A of[-1,1])l(_,8468245,A*.303,0,0,.106,.041,.041),o(_,n,14447399,A*.206,0,0,.064,.021,.064).rotation.z=Math.PI/2;let b=c("Cupcake");o(b,i,825232,0,.064,0,.117,.128,.117),l(b,14647595,0,.131,0,.122,.063,.122);let v=c("Piping bag");o(v,new pt(.116,.018,.32,16),16772554,0,.205,0,1,1,1),o(v,i,6715772,0,.032,0,.026,.064,.026),o(v,n,x,0,.36,0,.099,.036,.099),l(v,16755639,0,.403,0,.083,.055,.083);let w=[];for(let A=0;A<=48;A++){let R=A/48,C=.088*(1-R);w.push(new F(C*Math.cos(15*R),.197+.132*R,C*Math.sin(15*R)))}let E=o(b,new Ai(new ms(w),64,.041,8),16739214,0,0,0,1,1,1),T=c("Chocolate chip cookie"),D=new Le;T.add(D);for(let[A,R,C]of[[D,-.54,1.08],[T,.54,2*Math.PI-1.08]])o(A,new pt(.116,.116,.038,24,1,!1,R,C),14123570,0,0,0,1,1,1);for(let A=0;A<8;A++)l(A===0?D:T,5579544,.076*Math.sin(A*.785),.02,.076*Math.cos(A*.785),.014,.009,.014);l(T,5579544,.013,.02,-.008,.014,.01,.014);let M=new ut(e,new Ze({color:16774874,transparent:!0,opacity:.7,depthWrite:!1}),36);M.name="Flour puff",s.add(M);let y=new st;function S(A,R,C){if(M.visible=R>0&&R<1,!M.visible)return;M.material.opacity=.8*(1-R*R);let P=C*R*(2-R);for(let B=0;B<M.count;B++){let U=2.4*B,L=(B%9+1)/9;y.position.copy(A),y.position.x+=P*L*Math.sin(U),y.position.y+=P*(.48+L*Math.cos(U))-.23*R*R,y.position.z+=P*(.42+.37*Math.sin(B*7)),y.scale.setScalar(C*(.018+.024*(B%4))*(1+.6*R)),y.updateMatrix(),M.setMatrixAt(B,y.matrix)}M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere()}return{dough:p,pin:_,cake:b,bag:v,spiral:w,frosting:E,cookie:T,wedge:D,puff:S}}var vl=new F(-14.45,.112,16.47),g0=.51,nv=Object.freeze({wave:3.45,knead:4.35,roll:4.9,toss:3.55,hat:5.55,sneeze:3.6,decorate:5.4,snack:4.4,rise:4.6,nap:6.1}),{smoothstep:to,lerp:c2,clamp:yl}=ye,{sin:wn,cos:m0,PI:Xu}=Math,Jn=s=>4*s*(1-s),Fn=(s,e,t,n,i)=>to(s,e,t)-to(s,n,i);function x0(s){return fi(s,vl,g0,1.52,-.4,1.23)}function iv(s,e){let t=s.getObjectByName("Paw_\u2022_waving_shoulder");s.getObjectByName("Paw_\u2022_far_shoulder").visible=!1;let n=[t,t.clone()];return n[1].name="Baking shoulder",e.add(n[1]),n.map((i,r)=>{let a=r===0?-1:1,o=new F(a*.66,1.41,.04),c=new F(a*.744,.24,0),l=c.length();c.normalize();let h=new F,u=new He(new wt(1,12,8),new _t({color:16773074,toneMapped:!1}));return u.position.set(-.814,.327,.108),i.add(u),(f,d=0)=>{h.copy(f).applyMatrix4(s.parent.matrixWorld),e.worldToLocal(h).sub(o);let m=h.length(),x=yl(m/l,.78,1.12);h.normalize(),i.position.copy(o).addScaledVector(h,yl(m-l*x,0,.22)),i.quaternion.setFromUnitVectors(c,h),i.scale.set(-a*x,x,x),u.visible=d>0,u.scale.set(.153*d,.114*d,.097*d)}})}function sv(s,e){let t=[-1,1].map(i=>{let r=["warm_sclera","espresso","glint"].map(l=>s.getObjectByName("Eye_\u2022_"+l+"_"+i)),a=new Le;e.add(a),a.position.set(.38*i,.154,.697);for(let l of r)a.attach(l);let o=new ii(new F(-.1,0,.031*i),new F(0,.126,.022),new F(.1,0,-.031*i)),c=new He(new Ai(o,12,.024,6),new Ze({color:16772820}));return c.position.copy(a.position),c.position.z+=.034,e.add(c),{lid:a,happy:c}}),n=new He(new wt(1,14,10),new Ze({color:5709861}));return n.position.set(0,-.304,.733),e.add(n),(i,r,a,o)=>{for(let{lid:c,happy:l}of t)c.visible=r<.72,c.scale.y=1-.96*i+.15*a,l.visible=!c.visible;n.visible=o>.015,n.scale.set(.076*o,.097*o,.037*o)}}function rv(s){let e=new Le;e.name="Pandacotta at the bakery",e.position.copy(vl),e.rotation.y=g0;let t=s.getObjectByName("Pandacotta"),n=s.getObjectByName("Head_\u2022_rotate_here"),i=s.getObjectByName("Chef_hat_\u2022_tilt"),r=i.rotation.z,a=[-1,1].map(S=>s.getObjectByName("Slipper_paw_"+S));for(let S of a)s.attach(S);let[o,c]=iv(s,t),l=sv(s,n);s.traverse(S=>{S.isMesh&&(S.material.toneMapped=!1)}),s.scale.setScalar(.57),e.add(s);let{dough:h,pin:u,cake:f,bag:d,spiral:m,frosting:x,cookie:g,wedge:p,puff:_}=p0(e),b=new F,v=new F,w=new F,E=new F,T=new F,D=new He(new un(1,28),new Ze({color:3744277,transparent:!0,opacity:.31,depthWrite:!1}));D.rotation.x=-Xu/2,D.scale.set(1.34,.57,1),D.position.set(0,.009,.66),e.add(D);function M(S,A,R=0,C=0){let P=(H,Ee,Me,Se,me)=>A===H?Fn(R,Ee,Me,Se,me):0,B=wn(2.9*S),U=P("wave",.16,.91,2.45,3.32),L=P("wave",.64,1.1,2.23,2.72),z=Jn(U),W=P("knead",0,.55,3.74,4.35),V=W*(.5-.5*m0(8*R)),q=P("roll",.56,1.28,3.61,4.38),j=q*wn((R-1.28)*5.4),oe=A==="toss"||A==="hat",be=A==="hat",X=1.14,K=be?4.35:2.28,le=oe?Fn(R,0,.62,K+.54,K+1.16):0,de=oe?Fn(R,.25,.77,.79,1.12):0,ue=oe?Fn(R,.79,X,K,K+.34):0,Re=oe?Fn(R,1.11,1.42,be?1.49:1.84,be?2.04:2.28):0,Oe=oe?Fn(R,K-.06,K+.2,K+.22,K+.67):0,we=P("hat",2.05,2.22,2.25,2.61),ie=P("hat",2.06,2.27,3.52,3.86),N=P("hat",3.1,3.6,3.65,4.2),Y=P("sneeze",.04,1.19,1.34,1.64),ne=P("sneeze",1.36,1.61,1.66,2.21),Z=P("decorate",.56,1.37,3.98,4.92),ee=P("decorate",1.37,1.67,3.69,4.03),ge=P("snack",.54,1.32,3.12,3.85),he=P("snack",1.21,1.52,1.61,1.94),fe=P("snack",1.61,1.88,2.92,3.26),O=P("rise",.36,2.57,3.12,3.81),I=P("rise",3.16,3.54,3.57,4.24),G=P("nap",.23,1.55,4.67,5.55),te=P("nap",4.87,5.4,5.59,6.1),ae=Math.max(ie,I,O*.93,te,we),Q=Math.max(L,fe,P("toss",2.59,2.87,3.05,3.51),P("decorate",3.8,4.12,4.5,4.95)),ve=P("nap",.04,.42,.68,1.19),_e=U*C,Ne=.006*B-.036*V-.038*de-.061*Oe-.055*we-.043*ne-.093*G;s.position.set(0,.01+.045*z+.04*Re+.087*Jn(I),-.205*U-.099*z-.091*O),s.rotation.y=.83*_e;for(let H=0;H<2;H++){let Ee=z*wn(3*Xu*U)*(H?1:-1);a[H].position.y=.16+.14*Math.max(0,Ee),a[H].position.z=.17+.095*Ee}t.position.set(.058*Z-.053*W*wn(4*R),Ne,.036*V+.063*G+.047*j);let Ue=.055*W+.05*q+.08*de+.087*ne+.127*G-.081*Y-.075*O;t.rotation.set(Ue,.1*Z-.08*ge,.044*W*wn(4*R)-.047*L,"YXZ");let xe=A==="wave"?C*Fn(R,0,.74,2.36,3.2):0;n.rotation.set(.105+.018*B+.058*V+.046*j-.79*Re+.39*N-.21*U-.35*Y+.46*ne+.135*G-.27*te-.23*ge+.04*fe*wn(17*R)-.14*O,xe-s.rotation.y+.21*Z-.22*ge+.15*ie*wn(7*R),.047-.166*L+.216*G+.09*fe-.083*ie+.038*Y*wn(18*R),"YXZ"),i.rotation.z=r+.076*we+.08*ne+.034*V+.045*z,l(Math.max(Fn(S%3.86,3.5,3.58,3.62,3.73),G,ne,we),Q,ae,Math.max(ae,ne,ve,he,.5*fe*(.5+.5*wn(17*R))));let Te=.29*V+.56*q+.19*de+.23*Oe,ke=.199*(1+.52*Te)+.212*O,ze=.119*(1-Te)+.246*O;if(h.scale.set(ke,ze,ke*.88),h.position.set(.028*W*wn(4*R),_l+ze,.755-.085*W-.123*le+.111*G),h.rotation.set(0,0,0),b.set(-.326,.817+.012*B,.433),v.set(.326,.817-.012*B,.433),W)for(let[H,Ee]of[[b,-1],[v,1]]){let Me=.5+.5*wn(4*R)*Ee;H.lerp(w.set(.149*Ee,.947-.095*Me,.543+.088*Me),W)}if(u.position.set(-.706*(1-q),.707+.085*q+.151*Jn(q),.815-.12*q+.086*j),u.rotation.set(0,-1.57*(1-q),0),u.rotateX(-1.81*j),A==="roll"&&(b.lerp(w.set(-.299,0,0).applyQuaternion(u.quaternion).add(u.position).setY(u.position.y+.054),Fn(R,0,.57,4.38,4.9)),v.lerp(w.set(.299,0,0).applyQuaternion(u.quaternion).add(u.position).setY(u.position.y+.054),Fn(R,.77,1.3,3.6,4.1))),oe){let H=yl((R-X)/((be?2.08:K)-X),0,1),Ee=be?yl((R-3.61)/(K-3.61),0,1):0,Me=ue*(1-ie),Se=.548+.044*Me-.024*de;for(let[me,ce]of[[b,-1],[v,1]])me.lerp(w.set(ce*(.178+.16*Re+.24*ie),.822+.204*Me+.054*Re-.038*Oe,Se),le);if(h.position.y+=.268*ue,h.position.z+=.029*ue,be&&R>=X&&R<K){T.set(-.047,1.051,.018),i.localToWorld(T),e.worldToLocal(T),R<2.04&&T.lerp(w.set(-.128,2.25,.128),1-to(R,1.92,2.04));let me=H*(1-Ee);h.position.lerp(T,me),h.position.y+=1.025*Jn(H)+.224*Jn(Ee),h.position.z+=.255*Jn(H)+.245*Jn(Ee),h.scale.set(.199+.236*ie,.119-.029*ie,.18+.193*ie),h.rotation.x=.34*N}else h.position.y+=1.006*Jn(H),h.position.z+=.096*Jn(H);h.rotation.z=.37*wn(2*Xu*H)*Jn(H)}if(O||I||ne)for(let[H,Ee]of[[b,-1],[v,1]])H.lerp(w.set(Ee*.681,1.013,.19),Math.max(O,I,ne));let Pe=A==="decorate"?to(R,1.64,3.73):0;f.position.set(.567,_l,.625);let Ge=Pe*(m.length-1);d.position.copy(m[Math.floor(Ge)]).lerp(m[Math.ceil(Ge)],Ge%1).add(f.position),d.position.y+=.08*(1-ee),d.position.lerp(w.set(.855,.722,.596),1-Z),d.position.y+=.148*Jn(Z),d.rotation.z=.52-.42*Z,x.visible=Pe>0&&R<5.33,x.scale.setScalar(1-to(R,4.89,5.33)),x.geometry.setDrawRange(0,Math.round(Pe*64)*8*6),A==="decorate"&&(v.lerp(w.set(0,.18,0).applyQuaternion(d.quaternion).add(d.position),Fn(R,0,.64,4.83,5.4)),b.lerp(w.set(.157,.814,.489),Z)),g.position.set(-.514+.424*ge,.676+.258*ge+.052*he,.614-.128*ge),g.rotation.x=1.07*ge,p.visible=A!=="snack"||R<1.55||R>3.79,A==="snack"&&b.lerp(w.copy(g.position).add(y),Fn(R,0,.53,3.84,4.4)),A==="nap"&&(b.lerp(w.set(-.254,.793,.54),G),v.lerp(w.set(.254,.793,.54),G)),A==="wave"&&(b.lerp(w.set(-.785+.087*m0(14*R),1.144+.124*wn(14*R),.17),L),v.lerp(w.set(.507,.63,.127),U)),e.updateWorldMatrix(!0,!1),U&&(b.applyQuaternion(s.quaternion).add(s.position),v.applyQuaternion(s.quaternion).add(s.position)),o(b,P("wave",.1,.48,1.24,1.51)),c(v),L?(E.set(-.79,1.026,.17).applyQuaternion(s.quaternion).add(s.position),_(E,(R-1.23)/1.04,.48)):(E.set(0,.849,.692),_(E,A==="sneeze"?(R-1.52)/1.36:A==="rise"?(R-3.4)/.91:0,.753))}let y=new F(-.06,.085,-.049);return M(0),{group:e,pose:M}}function b0(s,e,t,n,i,r,a){return pi({name:"Pandacotta",...rv(s),model:s,height:1.12,reactions:di(nv,a)},e,t,n,i,r)}function _0(s){let e=new wt(1,14,10),t=new nn,n=new pt(1,.78,1,16),i=new pt(1,1,1,16),r=new Map;function a(y,S,A,R,C,P,B,U,L){r.has(A)||r.set(A,new _t({color:A,roughness:.72,toneMapped:!1}));let z=new He(S,r.get(A));return z.position.set(R,C,P),z.scale.set(B,U,L),y.add(z),z}let o=(y,...S)=>a(y,e,...S);function c(y){let S=new Le;return S.name=y,s.add(S),S}let l=new Le;function h(y,S,A,R,C,P=6){for(let B=0;B<P;B++){let U=B*2.4;o(y,[5342512,9617202,3240773][B%3],S+.42*C*Math.sin(U),A+C*(.36+.12*(B%3)),R+.42*C*Math.cos(U),.27*C,.8*C,.13*C).rotation.set(1.1-B%3*.28,U,0,"YXZ")}}function u(y,S,A,R,C){o(y,16201492,S,A,R,C,C*.92,C);for(let P=0;P<3;P++)o(y,4484129,S,A+C*.87,R,C*.16,C*.11,C*.64).rotation.y=P*1.05}a(l,t,5781286,0,.115,.86,2.44,.25,.55);for(let y of[-1,1]){for(let S of[.058,.188]){let A=S<.1?10048298:12876351;a(l,t,A,0,S,.86+y*.29,2.54,.124,.055),a(l,t,A,y*1.242,S,.86,.055,.124,.57)}for(let S of[.56,1.16]){a(l,t,14654805,y*1.22,.14,S,.1,.32,.085);for(let A of[.06,.19])o(l,6636338,y*1.22,A,S+.043,.013,.013,.006)}for(let S=0;S<3;S++){let A=y*(.55+S*.25);h(l,A,.25,.82+.06*(S%2),.17+.04*S,8),o(l,S===1?13642580:16347930,A,.248,.82+.06*(S%2),.095,.073,.09)}}for(let y=0;y<38;y++)o(l,y%2?7948842:4597787,Math.sin(y*13)*1.12,.24,.85+.235*Math.cos(y*3.7),.043,.015,.035);for(let y of[-1,1]){let S=y*1.03;if(a(l,n,11883819,S,.175,0,.24,.37,.24),a(l,i,14185541,S,.334,0,.26,.083,.26),a(l,i,5516321,S,.375,0,.23,.012,.23),h(l,S,.39,0,.26,9),y>0){a(l,i,10844222,S,.83,0,.025,.93,.025);for(let A=0;A<3;A++)h(l,S,.57+A*.21,0,.23),u(l,S+(A%2?.17:-.12),.59+A*.19,.13,.104);a(l,i,5603894,.85,.646,.232,.023,.46,.023).rotation.z=.82}else for(let A=-1;A<=1;A++){let R=.97-.18*Math.abs(A)+.065*A;a(l,i,4751664,S+A*.14,(R+.4)/2,0,.016,R-.4,.016);for(let C=0;C<8;C++)o(l,A?16747782:16762130,S+A*.14+.067*Math.cos(C*.785),R+.067*Math.sin(C*.785),0,.045,.046,.028);o(l,8860689,S+A*.14,R,.017,.05,.05,.035)}}for(let y of[e,t,n,i]){let S=l.children.filter(R=>R.geometry===y),A=new ut(y,new _t({toneMapped:!1}),S.length);S.forEach((R,C)=>{R.updateMatrix(),A.setMatrixAt(C,R.matrix),A.setColorAt(C,R.material.color)}),s.add(A)}let f=c("Watering can"),d=1478023,m=16758850;a(f,i,d,0,-.316,0,.174,.28,.174);for(let y of[-.44,-.18])a(f,i,m,0,y,0,.179,.024,.179);a(f,i,1264973,0,-.165,0,.147,.014,.147),a(f,new Ji(.17,.026,8,18,Math.PI),d,0,-.17,0,1,1,1),a(f,n,d,0,-.213,.286,.046,.43,.071).rotation.x=.92,a(f,n,m,0,-.082,.466,.093,.102,.093).rotation.x=1.16;let x=Array.from({length:18},()=>o(s,4706047,0,0,0,.014,.032,.014)),g=c("Giant carrot"),p=a(g,new pt(.145,.016,.56,18),16013317,0,-.33,0,1,1,1);p.rotation.z=-.06,o(g,16737800,0,-.053,0,.146,.088,.146);for(let y=0;y<3;y++)o(g,13128211,(y%2-.5)*.054,-.14-y*.116,.12-.027*y,.052,.009,.009);h(g,0,0,0,.19);let _=c("Stubborn turnip");o(_,16773076,0,-.146,0,.179,.174,.175),o(_,12729995,0,-.069,0,.173,.097,.169),a(_,new pt(.05,.006,.15,12),16773076,0,-.34,0,1,1,1),h(_,0,0,0,.185);let b=c("Ripe tomato");u(b,0,0,0,.134);let v=c("Garden butterfly");o(v,4533059,0,0,0,.018,.079,.019);let w=[-1,1].map(y=>{let S=new Le;return v.add(S),o(S,7160258,y*.069,.041,0,.081,.061,.014).rotation.z=.68*y,o(S,14779391,y*.061,-.039,0,.052,.044,.012),o(S,16770453,y*.092,.056,.012,.021,.021,.006),S}),E=c("Worm");E.position.set(.03,.24,.93);let T=Array.from({length:9},(y,S)=>o(E,16087159,0,.026*S,0,.034,.035,.034)),D=T.at(-1);for(let y of[-1,1])o(D,4268850,.57*y,.3,.72,.145,.18,.16);let M=Array.from({length:10},()=>o(s,7619112,0,0,0,.027,.022,.018));return{can:f,drops:x,carrot:g,turnip:_,fruit:b,butterfly:v,wings:w,worm:E,segments:T,dirt:M}}var wl=new F(7,.164,11.8),av=Object.freeze({wave:3.3,water:4.7,carrot:4.8,butterfly:4.9,tomato:4.4,turnip:5.2,shake:2.9,stretch:3.8,worm:3.7,nap:6.6}),{smoothstep:Ku,lerp:M0,clamp:Sl}=ye,{sin:Rt,cos:Ml,PI:ju}=Math,E0=.27;function S0(s){return fi(s,wl,E0,1.29,-.43,1.2)}var y0=(s,e,t,n,i)=>Ku(s,e,t)-Ku(s,n,i),El=s=>4*s*(1-s);function Dr(s,e,t,n,...i){let r=new Le;s.add(r),r.position.set(e,t,n);for(let a of i)r.attach(a);return r}function v0(s,e,t){let n=new F(.34*e,-.52,.25),i=n.length();n.normalize();let r=new F,a=new qt,o=s.position.clone();return(c,l,h,u)=>{if(s.rotation.set(-l,0,e*c,"ZXY"),s.position.copy(o),s.scale.setScalar(1),!u)return;r.copy(h),t.localToWorld(r),s.parent.worldToLocal(r).sub(s.position),s.scale.setScalar(M0(1,Sl(r.length()/i,.92,1.12),u));let f=Sl(r.length()-i*s.scale.x,0,.18);s.position.addScaledVector(r.normalize(),f*u),a.setFromUnitVectors(n,r),s.quaternion.slerp(a,u)}}function ov(s){let e=new Le;e.name="Cattatouille at the farmers\u2019 market",e.position.copy(wl),e.rotation.y=E0;let t=R=>s.getObjectByName(R),n=t("Head_\u2022_rotate_here"),i=t("Chef_hat_\u2022_tilt"),r=i.rotation.z,a=Dr(t("Body_and_clothing"),.32,.56,-.36,t("Tail_\u2022_curled_and_ringed")),o=[Dr(s,-.41,.22,.15,t("Hind_paw_-1"),t("Toe_seam"),t("Toe_seam001")),Dr(s,.41,.22,.15,t("Hind_paw_1"),t("Toe_seam002"),t("Toe_seam003"))],c=Dr(s,0,.64,0,t("Cattatouille")),l=[Dr(n,-.66,.48,0,t("Ear_\u2022_left")),Dr(n,.66,.48,0,t("Ear_\u2022_right"))],h=[-1,1].map(R=>{let C=t("Eye_"+R),P=t("Eye_\u2022_catchlight"+(R===1?"001":"")),B=new ii(new F(-.088,0,R*.027),new F(0,.118,.018),new F(.088,0,-R*.027)),U=new He(new Ai(B,10,.018,6),new Ze({color:3548451}));return U.position.copy(C.position),U.position.z+=.025,n.add(U),{eye:C,light:P,happy:U,scale:C.scale.clone()}}),u=new He(new wt(1,14,10),new Ze({color:7023656}));u.position.set(0,-.224,.754),n.add(u);let f=v0(t("Foreleg_pivot_L"),-1,e),d=v0(t("Foreleg_pivot_R"),1,e);s.traverse(R=>{R.isMesh&&(R.material.toneMapped=!1)}),s.scale.setScalar(.5),e.add(s);let m=new He(new un(1,32),new Ze({color:3481868,transparent:!0,opacity:.4,depthWrite:!1}));m.rotation.x=-ju/2,m.position.y=.006,e.add(m);let{can:x,drops:g,carrot:p,turnip:_,fruit:b,butterfly:v,wings:w,worm:E,segments:T,dirt:D}=_0(e),M=new F,y=new F,S=new F;function A(R,C,P=0,B=0){let U=P,L=(Qe,Pt,Ct,Ns,mi)=>C===Qe?y0(U,Pt,Ct,Ns,mi):0,z=Rt(R*2.7),W=L("wave",.12,.91,2.34,3.19),V=L("wave",.69,1.12,2.15,2.57),q=W*B,j=El(W),oe=L("water",.55,1.38,3.42,4.2),be=L("water",1.36,1.94,2.91,3.44),X=L("water",0,.54,4.21,4.7),K=L("carrot",1,1.58,3.12,4.17),le=L("turnip",.7,1.1,1.94,2.23),de=L("turnip",1.98,2.54,3.45,4.74),ue=L("carrot",0,.67,4.17,4.8)+L("turnip",0,.64,2.11,2.38),Re=L("tomato",.54,1.4,2.98,3.84),Oe=L("tomato",1.35,1.7,2.28,2.54),we=Oe*(.5+.5*Rt(17*U)),ie=L("tomato",2.37,2.61,2.83,3.23)*Rt((U-2.45)*12),N=L("butterfly",0,.63,3.79,4.9),Y=L("butterfly",.73,1.21,2.83,3.72),ne=L("butterfly",1,1.38,1.63,2.1)+L("butterfly",2.15,2.54,2.72,3.11),Z=L("shake",.2,.65,2.14,2.81),ee=L("stretch",.45,1.39,2.33,3.49),ge=L("stretch",1.12,1.71,2.08,2.86),he=L("worm",.27,.94,1.27,1.68)+L("worm",2.45,2.93,3.21,3.68)*.51,fe=L("worm",1.28,1.56,1.95,2.64),O=L("nap",.25,1.46,5.24,6.31),I=L("nap",.71,1.21,5.19,5.64),G=L("nap",5.32,5.76,5.84,6.6),te=C==="worm"?El(Sl((U-1.43)/.71,0,1)):0,ae=C==="butterfly"?El(Sl((U-2.23)/.63,0,1)):0,Q=.35*te+.18*ae,ve=L("worm",1.22,1.42,1.43,1.55)+L("worm",2.05,2.19,2.23,2.48)+L("stretch",0,.34,.45,.97)+L("butterfly",1.86,2.17,2.22,2.41),_e=le*Rt(U*19),Ne=ue*(1-K)+.74*he,Ue=Y*Rt(3*U-2.25),xe=L("carrot",1.65,2,2.81,3.18),Te=.56*Ne+.24*X*(1-oe)-.18*ee-.05*K-.15*fe-.99*de+.18*O+.15*ve-.15*le+.038*_e;s.position.set(.29*Ue,Q+.042*j,-.17*fe-.18*de),s.rotation.y=.84*q;let ke=O+de;c.position.y=.64-Math.min(.18,.17*Ne+.17*ve)-.155*ke+.07*ee+.018*z,c.position.z=.34*Ne+.1*Re+.16*oe+.13*K,c.rotation.set(Te,.14*Re-.13*X,.066*V-.1*Ue+.05*Z*Rt(13*U)+.14*O,"YXZ");for(let Qe=0;Qe<2;Qe++){let Pt=2*Qe-1,Ct=j*Rt(W*ju*3)*Pt;o[Qe].position.set(Pt*.41,.22+.14*Math.max(0,Ct)+.086*ke,.15+.45*ke+.08*Ct),o[Qe].rotation.x=-.85*ke-.26*te,l[Qe].rotation.z=Pt*(.085+.06*Rt(R*2.2+Qe)-.29*W+.27*O+.19*le-.2*fe)}a.position.y=.56+.18*de,a.rotation.set(.16*Rt(3*R),.29*Rt(R*2.4)*(1-de)+.28*V*Rt(13*U),.09*Rt(R*2.7)+.18*de+.25*V*Rt(11*U)-.14*O+.18*fe),m.position.x=s.position.x,m.position.z=s.position.z-.2*ke,m.scale.set(.48-Q*.28,.31+.22*ke,1),m.material.opacity=.43-Q*.66;let ze=C==="wave"?B*L("wave",0,.74,2.3,3.05):0,Pe=N*Rt(3*U-2.25),Ge=.13+.025*z+.16*he-.29*W-.31*ee-.17*fe+.37*de+.22*O-.28*G-.31*N-.18*Re+.088*we+.14*ie+.22*K;n.rotation.set(Ge,ze-s.rotation.y+.42*Pe-.17*K+.12*Re,-.15*V+.17*xe+.13*he+.21*O+.078*Z*Rt(13*U),"YXZ"),i.rotation.z=r+.055*Rt(R*3)*(.3+Z)+.13*de-.12*te;let H=Math.max(V,xe,ee,Oe),Ee=Math.max(y0(R%3.54,3.21,3.3,3.34,3.45),I,.86*le);for(let{eye:Qe,light:Pt,happy:Ct,scale:Ns}of h)Ct.visible=H>.74,Qe.visible=!Ct.visible,Pt.visible=Qe.visible&&Ee<.35,Qe.scale.copy(Ns),Qe.scale.y*=1-.92*Ee+.22*(fe+G);let Me=Math.max(ge,fe,L("carrot",1.32,1.52,1.74,2.03),de*.69);u.visible=Me>.03,u.scale.set(.083*Me,.113*Me,.044*Me),x.position.set(-.59+.027*oe,.46+.47*oe,.25+.15*oe),x.rotation.set(.67*be,.22*be*Rt(4*U),-.09*oe),y.set(0,-.065,.51).applyQuaternion(x.quaternion).add(x.position),g.forEach((Qe,Pt)=>{let Ct=(U*2.7+Pt*.29)%1;Qe.visible=C==="water"&&U-Ct/2.7>1.72&&U-Ct/2.7<3.09,Qe.position.copy(y),Qe.position.x+=(Pt%3-1)*(.02+.07*Ct),Qe.position.y=M0(y.y,.28,Ct*Ct),Qe.position.z+=.22*Ct}),p.position.set(-.22-.21*K,.31+.79*K,.76-.05*K),p.rotation.z=-.53*K+.063*L("carrot",.55,.81,1.05,1.29)*Rt(U*21);let Se=L("turnip",1.98,2.32,2.35,3.04);_.position.set(.21+.09*Se,.33+.86*Se+.03*le,.77+.1*Se);let me=C==="turnip"&&U>1.98&&U<3.04?Ku(U,1.98,3.04):0;_.rotation.z=.065*_e+2*ju*me;let ce=C==="carrot"?K:Se;D.forEach((Qe,Pt)=>{let Ct=(U-(C==="turnip"?2.08:C==="carrot"?1.17:.57)-Pt*.022)/.62;Qe.visible=(ce>0||Z>0)&&Ct>=0&&Ct<1,Qe.position.set((Z?Pt%2?-.48:.48:C==="turnip"?.21:-.22)+.36*Ct*Ml(Pt*4),.25+(Z?.56*(1-Ct):0)+El(Ct)*(.14+.12*(Pt%3)),.73+.27*Ct*Rt(Pt*4))}),b.position.set(.69-.56*Re,.53+.495*Re+.021*we,.3+.175*Re),v.visible=N>0,v.scale.setScalar(N),v.position.set(1.17*Rt(U*3-2.25),1.59+.29*Ml(U*5),.66+.22*Ml(U*3)),v.rotation.z=.42*Ml(3*U),w.forEach((Qe,Pt)=>Qe.rotation.y=(Pt?1:-1)*(.72+.68*Rt(32*U)));let Ie=L("worm",.17,1.15,2.57,3.26);E.visible=Ie>0,E.scale.setScalar(Ie),T.forEach((Qe,Pt)=>Qe.position.x=.011*Pt*Rt(U*7-Pt*.22));let Ke=X+ue+L("tomato",.89,1.39,2.96,3.53),mt=ue*(1-K)+L("tomato",0,.54,3.85,4.39);X?M.copy(x.position):ue?M.copy(C==="carrot"?p.position:_.position).y+=.084:M.copy(b.position).y-=.061;let ot=.14*z+.75*de+.83*fe+.32*Z+1.95*ee,$t=.07+O*.68+.64*Z+.46*fe+.37*de;f(ot+ne*1.3+.42*Z*Rt(23*U),$t+.48*ne,S.copy(M).setX(M.x-.08*ue*(1-K)-.117*Re),Ke),d(ot+V*(1.88+.36*Rt(14*U))+.76*xe+ne*1.5-.42*Z*Rt(23*U),$t+.58*ne+.2*V,S.copy(M).setX(M.x+.08*ue+.117*Re),mt)}return A(0,void 0,0),{group:e,pose:A}}function w0(s,e,t,n,i,r,a){return pi({name:"Cattatouille",...ov(s),model:s,height:1,reactions:di(av,a)},e,t,n,i,r)}var Ju=new F(60.44,.924,-29.08),Fr=-.074,Tl=Object.freeze({wave:3,catch:3.4,quiet:2.45,plunge:6.9,boot:3.9,sneeze:2.8,dance:3.1,whistle:3.45,butterfly:4.6,kiss:2.65}),{smoothstep:Ls,clamp:Lr,lerp:Yu}=ye,Oi=s=>4*s*(1-s),vt=(s,e,t,n,i)=>Ls(s,e,t)-Ls(s,n,i),cv=new F(0,0,1);function Zn(s,e,t){let n=new He(e,new _t({color:t,roughness:.68}));return s.add(n),n}function Ht(s,e,t,n,i,r,a,o){let c=Zn(s,new wt(1,16,10),e);return c.position.set(t,n,i),c.scale.set(r,a,o),c}function T0(s,e){let t=new Le;s.add(t),Ht(t,e,0,0,0,.27,.15,.11),Ht(t,16770989,0,-.061,0,.229,.093,.098);for(let n of[-1,1])Ht(t,e,-.29,.053*n,0,.127,.054,.034).rotation.z=-n*.55,Ht(t,16752697,-.04,-.02,.104*n,.09,.043,.016).rotation.z=.45,Ht(t,16774877,.154,.042,.087*n,.05,.05,.026),Ht(t,2564147,.168,.044,.11*n,.026,.029,.014);return t}function lv(s){let e=new Le;s.add(e);for(let[h,u,f,d,m]of[[-.23,.15,.037,.032,8864297],[.15,1.38,.022,.009,15111486],[-.24,-.2,.041,.041,3420995],[.13,.17,.036,.036,16762729],[.66,.7,.023,.023,4794427],[1.34,1.39,.016,.016,4794427]]){let x=Zn(e,new pt(d,f,u-h,12),m);x.rotation.x=Math.PI/2,x.position.z=(h+u)/2}Ht(e,3487053,0,-.066,.045,.042,.075,.075),Ht(e,15903813,.035,-.066,.045,.018,.056,.056);let t=Zn(s,new pt(.004,.004,1,6),15657160),n=new Le;s.add(n),Ht(n,15287341,0,.024,0,.055,.061,.055),Ht(n,16774603,0,-.014,0,.054,.047,.054),Ht(n,5323062,0,.086,0,.01,.046,.01);let i=new F(-.4,.61,.27);Zn(s,new pt(.023,.029,.68,8),9589814).position.set(-.42,.3,.5);for(let h of[-1,1]){let u=Zn(s,new pt(.014,.018,.155,8),5587002);u.position.set(-.42+h*.045,.685,.5),u.rotation.z=-h*.68}let a=new F,o=new F,c=new F(0,1,0);function l(h,u,f){e.position.lerpVectors(h,i,f),o.subVectors(n.position,e.position);let d=Math.atan2(o.x,Math.max(.25,o.z));e.rotation.set(-Yu(u,.32,f),d,0,"YXZ"),a.copy(cv).applyQuaternion(e.quaternion).multiplyScalar(1.39).add(e.position),o.subVectors(n.position,a),t.position.lerpVectors(a,n.position,.5),t.scale.y=o.length(),t.quaternion.setFromUnitVectors(c,o.normalize())}return{rod:e,line:t,float:n,aim:l}}function hv(s,e){let t=new Le;s.add(t),Zn(t,new pt(.098,.083,.25,18),14060328).position.y=-.16,Zn(t,new pt(.11,.11,.045,18),3694950).position.y=-.05,Ht(t,16100914,0,-.27,.078,.101,.09,.186),Ht(t,3688017,0,-.326,.078,.109,.038,.199);let n=new Le;s.add(n);let i=new F;n.rotation.x=-.77,Ht(n,4334390,0,0,0,.035,.039,.146);let r=[-1,1].map(l=>{let h=new Le;return n.add(h),Ht(h,10180315,l*.13,0,-.062,.167,.026,.144),Ht(h,15106524,l*.1,0,.095,.108,.02,.091),Ht(h,16765286,l*.19,.023,-.08,.047,.012,.05),h}),a=[16757292,3724738,15948662].map(l=>{let h=new Le;return s.add(h),Ht(h,l,0,0,0,.116,.083,.05).rotation.z=.32,Zn(h,new pt(.022,.022,.33,8),l).position.set(.09,.17,0),Ht(h,l,.155,.296,0,.104,.044,.035).rotation.z=-.58,h}),o=new Xn;o.moveTo(0,-.29),o.bezierCurveTo(-.59,.12,-.17,.44,0,.15),o.bezierCurveTo(.17,.44,.59,.12,0,-.29);let c=Zn(s,new Ti(o,{depth:.07,bevelSize:.039,bevelThickness:.03,bevelSegments:3}),16728681);return{butterfly:n,update(l,h,u,f,d){if(t.visible=f>.03,t.visible&&(t.position.copy(u.position),t.rotation.x=.2*Math.sin(7*h)+.48*d,t.rotation.z=.11*Math.cos(6*h)),n.visible=l==="butterfly"&&h>0&&h<Tl.butterfly,n.visible){let m=1-Ls(h,0,1.58),x=Ls(h,3,4.6),g=m+x;n.position.set(.88*m-.95*x,.97+g*(.49+.1*Math.sin(6*h)),.36+g*(.68+.11*Math.cos(5*h))),n.scale.setScalar(.45*vt(h,0,.39,4.12,4.6));let p=.58+.39*Math.sin(14*h+18*x);r[0].rotation.z=-p,r[1].rotation.z=p}if(a.forEach((m,x)=>{let g=(h-.35-x*.66)/1.52;m.visible=l==="whistle"&&g>0&&g<1,m.visible&&(m.position.set((x-1)*.56*g,1+.88*g+.04*Math.sin(9*g),.38+.85*g),m.rotation.set(0,.96*Math.sin(5*g+x),.27*Math.sin(7*g)),m.scale.setScalar(.49*vt(g,0,.19,.71,1)))}),c.visible=l==="kiss"&&h>.83&&h<2.55,c.visible){let m=(h-.83)/1.72;c.position.set(.38*m+.04*Math.sin(6*m),.92+.92*m,.38+1.17*m),c.rotation.y=.76*Math.sin(6*m),c.scale.setScalar(vt(m,0,.29,.78,1)*(.46+.06*Math.sin(16*m)))}},landOnBeak(l){l&&(i.set(0,.035,.85),s.worldToLocal(e.localToWorld(i)),n.position.lerp(i,l))}}}function uv(s){let e=new ut(new wt(1,8,6),new Ze({color:10349542}),22);s.add(e);let t=new st,n=[0,1,2].map(()=>{let i=Zn(s,new Ia(.95,1,48),12779514);return i.rotation.x=-Math.PI/2,i.material.transparent=!0,i.material.depthWrite=!1,i});return(i,r,a)=>{let o=a>=0&&a<1.05,c=!r.visible;if(e.visible=o,o){for(let l=0;l<e.count;l++){let h=Math.min(1,a/(.64+.06*(l%7))),u=.19+h*(.52+.12*(l%4)),f=l*2.4;t.position.set(u*Math.sin(f),Fr+Oi(h)*(.36+.19*(l%5)),2.1+u*Math.cos(f)),t.scale.set(.039,.088,.039).multiplyScalar(1-h*h),t.rotation.z=Math.sin(f)*(.5-h),t.updateMatrix(),e.setMatrixAt(l,t.matrix)}e.instanceMatrix.needsUpdate=!0}n.forEach((l,h)=>{let u=o?Lr(a-h*.09,0,1):(i*.68+h/3)%1;l.visible=o||c||r.position.y<Fr+.075,l.position.set(c?0:r.position.x,Fr+.018,c?2.1:r.position.z),l.scale.setScalar(o?.2+u:c?.25+.42*u:.055+.37*u),l.material.opacity=(1-u)*(o?.95:.58)})}}function A0(s,e){let t=s.getObjectByName("Flipper"+e),n=s.getObjectByName("Shoulder"+e),i=t.quaternion.clone(),r=new qt,a=new qt,o=new Mn,c=t.position.z;return(l,h,u=0)=>(t.position.z=c+u,n.position.z=c+u*.5,a.setFromEuler(o.set(0,l,h,"YXZ")),t.quaternion.copy(a).multiply(i),n.quaternion.slerpQuaternions(r,a,.5).multiply(i),a)}function fv(s){let e=new Le;e.name="Penguini at Bluebell",e.position.copy(Ju),e.rotation.y=1.67,e.add(s),s.traverse(M=>{M.isMesh&&(M.material.toneMapped=!1)});let t=s.getObjectByName("Head_\u2022_rotate_here"),n=M=>s.getObjectByName("Expression_\u2022_"+M),i=n("lower_beak_hinge"),r=n("open_smile"),a=["L","R"].map(M=>[n("open_eye_"+M),n("happy_eye_"+M)]),o=A0(s,"L"),c=A0(s,"R"),l=new F,h=new F(-.66,1.62,-.025),u=Ht(e,5718575,0,.005,0,.48,.019,.32);u.material.transparent=!0;let{rod:f,line:d,float:m,aim:x}=lv(e),g=T0(e,16220203),p=T0(e,1745311),_=uv(e),b=hv(e,t),v=s.getObjectByName("Chef_hat_\u2022_tilt"),w=v.position.y,E=v.rotation.z,T=new Le;t.add(T),T.position.set(-.26,1.76,.02),T.rotation.set(.3,0,.1),Zn(T,new pt(.68,.66,.095,24,0,5.85),6592327);for(let M=0;M<5;M++){let y=M*2*Math.PI/5;Ht(T,16749479,.14*Math.sin(y),.1,.14*Math.cos(y),.11,.09,.16).rotation.y=y}Ht(T,16763479,0,.17,0,.1,.08,.1);function D(M,y,S=0,A=0){let R=y==="wave"?S:-1,C=vt(R,0,.24,2.76,3),P=vt(R,.26,.91,2.09,2.74),B=vt(R,.68,1.05,1.99,2.33),U=y==="wave"?A:0,L=Oi(P)*Ls(Math.abs(U),.15,1.45),z=y==="catch"?vt(S,.3,1.08,2.48,3.35):0,W=y==="quiet"?vt(S,.1,.67,1.85,2.4):0,V=y==="plunge"?S:-1,q=y==="boot"?vt(S,.22,1.22,2.88,3.77):0,j=z+q,oe=q*Math.sin(14*S)*vt(S,1.6,1.86,2.4,2.75),be=y==="dance"?vt(S,0,.37,2.55,3.04):0,X=be*Math.sin(S*8),K=Math.max(0,X),le=y==="whistle"?vt(S,.12,.53,2.47,3.2):0,de=le*Math.sin(S*10),ue=y==="butterfly"?vt(S,0,.5,4,4.6):0,Re=ue*vt(S,1.08,1.58,3,3.5),Oe=y==="kiss"?vt(S,.06,.67,1.33,2.32):0,we=Oe*Ls(S,.76,1.2),ie=y==="sneeze"?vt(S,.1,.97,1.11,1.34):0,N=y==="sneeze"?vt(S,1.08,1.31,1.39,1.86):0,Y=y==="sneeze"?Oi(Lr((S-1.23)/.85,0,1)):0;v.position.y=w+Y*1.02,v.rotation.z=E-.49*Y+.12*X;let ne=vt(V,.18,.77,1.05,1.32),Z=Lr((V-1.04)/.78,0,1),ee=Lr((V-4.55)/.97,0,1),ge=vt(V,1.46,1.88,4.55,5.36),he=vt(V,2.17,2.77,4.55,5.36),fe=vt(V,.07,.32,1.32,1.59)+he,O=y?vt(S,0,.4,Tl[y]-.5,Tl[y]):0,I=(1-O)*vt(M%14,8.7,10.6,12.4,12.9),G=(1-O)*Math.pow(Math.max(0,Math.sin(M*1.41)),12),te=Math.sin(M*2.3),ae=vt(V,0,.5,1.2,1.6),Q=vt(V,1.1,1.6,5.05,5.92);m.position.set(-.56+.045*Math.sin(M*2)+.13*j*Math.sin(S*7),Fr+.015*Math.sin(M*4)-.069*G+j*(1.12+.06*Math.sin(M*6))+.1*oe-.16*ae,2.08+.11*Math.sin(M*1.5)-.84*j+.7*ae+.4*Q),b.update(y,S,m,q,oe);let ve=U*.82*P,_e=U*P+.28*Math.sin(U)*Oi(P),Ne=y==="wave"?O:0,Ue=.11*ne+.14*vt(V,4.12,4.46,4.56,4.77)+.17*vt(V,5.36,5.55,5.58,5.87),xe=.48*Oi(Z)+.98*Oi(ee)+.29*K+.095*L,Te=Ue+.13*Math.max(0,-X)+.17*N-.055*ie,ke=Z-ee;s.position.set(.09*K*Math.sin(4*S),xe-2*ge+(1.24+.045*Math.sin(M*5))*he,2.1*ke-.32*P),s.scale.set(.4+Te*.13,.4*(1+.012*te-Te),.4),s.rotation.set(-.28*ne+.77*Oi(Z)-.26*Oi(ee)+.24*N-.12*ie,ve,.065*B+.16*X-.08*q+.055*de,"YXZ"),u.position.z=-.32*P,u.visible=ke<.2,u.material.opacity=.44*(1-Lr(xe,0,1));let ze=ue?b.butterfly.position:m.position,Pe=j+W+ue,Ge=Math.atan2(ze.x,ze.z),H=Math.atan2(t.position.y*s.scale.y-ze.y+.16*j,Math.hypot(ze.x,ze.z)),Ee=Yu(-.17*(1-O),Ge,Pe),Me=Yu(.19*(1-O),H,Pe),Se=.48*N-.31*ie+.09*X-.3*le+.05*de-.16*we;t.rotation.set(Me+.045*te+.39*I-.23*Ne-.32*fe+.1*G+Se,_e-ve+Ee+.11*oe,.13*B-.15*z+.13*W*Math.sin(S*7)+.18*he+.28*q-.27*Re-.15*X+.13*de,"YXZ"),b.landOnBeak(Re);let me=Math.max(B,z,be,we),ce=Math.max(I,N,vt(M%3.7,3.4,3.49,3.52,3.65));for(let[$t,Qe]of a)$t.visible=me<.8,$t.scale.y=1-.94*ce,Qe.visible=!$t.visible,Qe.scale.setScalar(1),Qe.position.z=.615;let Ie=.61*me+.88*fe+.26*q+.46*ie+.81*N+.38*le+.15*de+.2*Re;i.rotation.x=.87*Ie,r.visible=Ie>.06,r.position.z=.725,r.scale.set(Math.sqrt(Ie),Ie,1);let Ke=W+Oe-we;c(-.3-1.94*Ke-.21*W-.38*B-.48*we,.05+.045*te+B*(1.53+.35*Math.sin(S*12))+1.17*Ke-.4*W+.83*fe+.92*we+.82*be+.53*X+.57*N+.32*le+.15*de,.275*Ke);let mt=o(1.02-.66*P,.37+.36*P+.055*te-.5*j+.24*G-.42*ne+.18*oe+.18*N-.23*X);l.set(-.74,.245,.07).applyQuaternion(mt).add(h).multiply(s.scale).applyQuaternion(s.quaternion).add(s.position),T.visible=V>2.1&&V<6.54,T.scale.setScalar(1-Ls(V,6.08,6.54)),f.visible=V<1.77||V>2.45,d.visible=f.visible&&!Q,m.visible=!Q,x(l,.32+.044*te-.15*G+.65*j-.18*oe+.11*X-.21*N+.44*ne-.3*ae+.61*he,C),g.visible=z>.1,g.position.copy(m.position),g.position.y-=.17,g.scale.setScalar(.52),g.rotation.set(0,.34*Math.sin(M*14),1.22+.21*Math.sin(M*12)),p.visible=V>.83&&V<1.83;let ot=Lr(V-.83,0,1);p.scale.setScalar(2.35),p.position.set(-.36+.77*ot,Fr-.47+1.29*Oi(ot),1.8+1.84*ot),p.rotation.y=-1.18,p.rotation.z=1.2-2.4*ot,_(M,m,V<4.5?V-1.55:V-4.57)}return{group:e,pose:D}}function dv(s){return di(Tl,s)}function R0(s,e,t,n,i,r,a){return pi({name:"Penguini",...fv(s),model:s,height:.85,water:Fr,reactions:dv(a)},e,t,n,i,r)}var no=new F;function Un(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;no.copy(e),no[n]=0,no.normalize();let l=.5*a/(a+o),h=1-no.angleTo(s)/c;return Math.sign(no[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Al=class s extends nn{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new F,g=.5/a;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=Un(x,l,"z","y",r,n),d[_+1]=1-Un(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Un(x,l,"z","y",r,n),d[_+1]=1-Un(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Un(x,l,"x","z",r,e),d[_+1]=Un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Un(x,l,"x","z",r,e),d[_+1]=1-Un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-Un(x,l,"x","y",r,e),d[_+1]=1-Un(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Un(x,l,"x","y",r,e),d[_+1]=1-Un(x,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Rl=new F(-5.35,1.055,16.45),C0=.88,$u=1.68,io=1.14,Zu=.18;function P0(s){return fi(s,Rl,C0,$u/2,-io/2,io/2)}function I0(s){let e=new Le;e.name="Falling bread",e.position.copy(Rl),e.rotation.y=C0,e.translateZ(-Zu);let t=[];function n(h,u,f,d,m,x,g,p,_=0){let b=new Al(m,x,g,2,p);b.rotateZ(_).translate(u,f,d+Zu);let v=b.attributes.position.count,w=new Tt(new Float32Array(v*3),3),E=new Ae(h);for(let T=0;T<v;T++)w.setXYZ(T,E.r,E.g,E.b);b.setAttribute("color",w),t.push(b)}let i=2126701,r=16102728;for(let[h,u]of[14259282,15312480,15114332,15576681,14785109].entries())n(u,0,-.048,(h-2)*io/5,$u,.092,io/5,.012);n(9982246,0,-.104,0,$u-.04,.037,io-.04,.015),n(i,0,-.19,0,1.45,.16,.94,.022),n(r,0,-.244,0,1.456,.018,.946,.005);for(let h of[-1,1]){n(i,h*.685,-.73,0,.082,.098,.81,.018);for(let u of[-1,1])n(i,h*.674,-.65,u*.39,.116,.94,.116,.017,h*.084),n(r,h*.695,-.883,u*.39,.121,.048,.121,.009,h*.084),n(r,h*.637,-.176,u*.471,.045,.045,.02,.01)}let a=new He(Fp(t),new _t({vertexColors:!0,roughness:.82,toneMapped:!1}));a.name="Maple table",e.add(a);let o=new Ut(2.55,1.95,8,8).rotateX(-Math.PI/2);o.translate(.08,0,Zu-.09);let c=o.attributes.position,l=new F;e.updateMatrixWorld();for(let h=0;h<c.count;h++)l.fromBufferAttribute(c,h).applyMatrix4(e.matrixWorld),c.setY(h,Ja(s,l.x,l.z)+.016-e.position.y);return e.add(new He(o,Qu(.48))),e}function Qu(s){return new St({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:s}},vertexShader:`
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
      }`})}var Cl=Math.PI/2,so=4.3,L0=.36,D0=.36,{smoothstep:Pl}=ye;function pv(s){if(s<2.2)return .115*Math.sin(Math.PI*s/2.2)**2*(1+.75*Math.sin(6*s));if(s<3.32)return .19*Pl(s,2.2,3.16);if(s<so)return .19+(Cl-.19)*((s-3.32)/(so-3.32))**2.35;let e=Math.min(1,(s-so)/L0);return Cl-.061*4*e*(1-e)}function mv(){let e=new Uint8Array(262144),t=183,n=()=>(t=Math.imul(t,16807)>>>0)/4294967296;for(let r=0;r<e.length;r+=4){let a=n()*13;e[r]=255-a,e[r+1]=228-a,e[r+2]=170-a,e[r+3]=255}for(let r=0;r<950;r++){let a=6+n()*244,o=6+n()*244,c=.55+4.5*n()**5;for(let l=Math.floor(o-c);l<=o+c;l++)for(let h=Math.floor(a-c);h<=a+c;h++){let u=1-.32*Math.max(0,1-Math.hypot(h-a,l-o)/c);for(let f=0;f<3;f++)e[4*(l*256+h)+f]*=u}}let i=new mn(e,256,256);return i.colorSpace=Lt,i.magFilter=At,i.minFilter=sn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function gv(){let s=new Xn;s.moveTo(-.135,.008),s.lineTo(.135,.008),s.quadraticCurveTo(.17,.008,.17,.05),s.lineTo(.17,.29),s.bezierCurveTo(.266,.36,.153,.47,.005,.46),s.bezierCurveTo(-.16,.475,-.246,.35,-.17,.29),s.lineTo(-.17,.05),s.quadraticCurveTo(-.17,.008,-.135,.008);let e=new Ti(s,{depth:.064,bevelThickness:.008,bevelSize:.008,bevelSegments:3}).translate(0,0,-.072),t=new He(e,new _t({color:12609831,emissive:6301190,roughness:.91,toneMapped:!1}));t.name="Bread slice";let n=new Da(s),{position:i,uv:r}=n.attributes;for(let c=0;c<r.count;c++)r.setXY(c,.5+i.getX(c)*2.2,i.getY(c)*2);let a=mv(),o=new _t({map:a,emissive:16772816,emissiveIntensity:.31,emissiveMap:a,roughness:1,toneMapped:!1});for(let c of[1,-1]){let l=new He(n,o);l.scale.set(.93,.945,1),l.position.set(0,.013,-.04+c*.041),c<0&&(l.rotation.y=Math.PI),t.add(l)}return t}function xv(s){let e=s.sampleRate,t=s.createBuffer(1,Math.floor(e*.115),e),n=t.getChannelData(0),i=1-Math.exp(-2*Math.PI*40/e),r=0,a=0;for(let c=0;c<n.length;c++){let l=c/e,h=(d,m)=>Math.sin(2*Math.PI*d*l)*Math.exp(-m*l),u=.31*h(68,24)+.22*h(94,26),f=Pl(l,0,.003)*(u+.09*h(136,98));r+=i*(f-r),a+=i*(f-r-a),n[c]=1.22*(f-r-a)*(1-Pl(l,.084,.115))}let o=s.createBufferSource();return o.buffer=t,o.connect(s.destination),o.start(),o}function F0(s,e,t,n,i,r){let a=I0(s),o=gv(),c=new dt().setFromObject(o);c.max.z=c.max.y,a.updateMatrixWorld(),c.applyMatrix4(a.matrixWorld);let l=new He(new Ut,Qu(.36));l.rotation.x=-Cl,a.add(o,l),a.visible=!1;let h={action:"nudge the bread",meshes:[o,...o.children]},u={action:"put the bread back up",meshes:h.meshes},f=!1,d=!1,m=!1,x,g,p;function _(T){o.rotation.x=T;let D=.46*Math.sin(T);l.position.set(0,0,(D-.08*Math.cos(T))/2),l.scale.set(.51,.215+D,1)}_(0);let b=new F;function v(T,D){if(!a.visible||d||e.position.distanceTo(a.position)>3.25)return;a.updateMatrixWorld(!0),T.setFromCamera(D,e);let M=f?T.ray.intersectBox(c,b):T.intersectObject(o)[0]?.point;if(!M||e.position.y<a.position.y)return;let y=M.distanceTo(T.ray.origin);for(let S=.08;S<y-.05;S+=.08)if(T.ray.at(S,b),!r.gap(b.x,b.z,-1/0,b.y,.02))return;return f?u:h}function w(T){let D=Math.max(0,(T-x)/1e3);return _(f?Cl*(1-Pl(D,0,D0)):pv(D)),!f&&!m&&D>=so&&(m=!0,g?.state==="running"&&(p=xv(g))),D>=(f?D0:so+L0)&&(d=!1,f=!f,i.stop(w)),!0}t.register(v,()=>{if(!f&&globalThis.AudioContext)try{g??=new AudioContext,g.resume().catch(()=>{})}catch{}d=!0,m=!1,x=performance.now(),globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(x=-1/0),i.start(w)});function E(){i.stop(w),p?.stop(),p=null,g?.close(),g=null,d=f=!1,_(0)}return document.addEventListener("visibilitychange",()=>{document.hidden&&E()},{signal:n}),n.addEventListener("abort",E,{once:!0}),{group:a,update(T){let D=T?.[0]>=.999&&e.position.distanceTo(a.position)<32;!D&&a.visible&&E(),a.visible=D}}}var $n=ye.smootherstep,ef=(s,e)=>1-$n(Math.abs(s),0,e);function U0(s){let e=s.geometry,{position:t,_part:n}=e.attributes,i=[],r=new F,a=Math.cos(.09),o=Math.sin(.09);for(let h=0;h<t.count;h++){r.fromBufferAttribute(t,h);let u=r.x,f=r.y*a-r.z*o,d=r.z*a+r.y*o,m=n.getX(h),x=m===4?0:m?1:$n(f+.53*d,.43,.585),g=m?0:$n(u,.01,.087)*$n(d,.02,.085)*(1-$n(f,.205,.34)),p=m===4?1:(1-$n(d,-.26,.14))*$n(f,0,.28);i.push({x:u,y:f,z:d,part:m,neck:x,paw:g,hip:p})}let c=new qe(new Float32Array(t.count*3),3);e.computeBoundingSphere(),e.boundingSphere.radius+=.2,e.setAttribute("position",c.setUsage(Wt)),e.setAttribute("normal",new qe(new Float32Array(t.count*3),3).setUsage(Wt));let l="";return function({yaw:u=0,pitch:f=0,blink:d=0,ear:m=0,swish:x=0,sit:g=0,wash:p=0,tuck:_=0}={}){let b=[u,f,d,m,x,g,p,_].join(",");if(b===l)return;l=b;let v=Math.cos(u),w=Math.sin(u),E=Math.cos(f),T=Math.sin(f),D=Math.max(_,g),M=.42*x+.12*D,y=.45*D+.19*x,S=1.81*D-.16*g,A=Math.cos(S),R=Math.sin(S),C=Math.cos(M),P=Math.sin(M),B=Math.cos(y),U=Math.sin(y);for(let L=0;L<i.length;L++){let z=i[L],{x:W,y:V,z:q}=z;if(z.part===2){let j=V-.563;V-=d*j*.94,q+=d*(j*.14+2.7*j*j)}if(z.part===1){let j=(V-.618)*m*(W<.064?1:.28);W+=Math.sign(W-.064)*j*.44,q-=j*.6,V-=j*.28}if(z.part===4){let j=W+.082,oe=V-.386,be=q+.353,X=j*B-oe*U,K=j*U+oe*B,le=K*R+be*A;W=-.082+X*C+le*P,V=.386+K*A-be*R,q=-.353+le*C-X*P}if(z.neck){let j=W-.055,oe=V-.48,be=q-.18,X=be*E+oe*T;W+=z.neck*(j*(v-1)+X*w),V+=z.neck*(oe*(E-1)-be*T),q+=z.neck*(X*v-j*w-be)}if(V-=z.hip*g*.175,q+=z.hip*g*.08,z.paw&&p){let j=-1.96*p,oe=V-.244,be=q-.137;W-=z.paw*.028*p,V+=z.paw*(oe*(Math.cos(j)-1)-be*Math.sin(j)),q+=z.paw*(be*(Math.cos(j)-1)+oe*Math.sin(j))}c.setXYZ(L,W,V*a+q*o,q*a-V*o)}c.needsUpdate=!0,e.computeVertexNormals()}}function N0(s,e,t){let n=$n(t,.12,.78)*(1-$n(t,3.8,4.5)),i=$n(t,.76,1.2)*(1-$n(t,3.05,3.53)),r=i?.5-.5*Math.cos(2*Math.PI*(t-1.2)/.6):0,a=s%4.7;return{yaw:(1-i)*ye.clamp(Math.atan2(e.x,e.z),-.78,.78)+i*.2,pitch:(1-i)*ye.clamp(-e.y*.6,-.36,.2)+i*(.28+.38*r),blink:Math.max(ef(s%3.6-1.15,.16),i*(.6+r*.4)),ear:ef(a-.55,.16)+.65*ef(a-.84,.13),swish:.55*Math.sin(s*2.7)+.26*Math.sin(s*4.3),sit:n,wash:i}}var Ur=Math.PI*2,Nn=ye.smootherstep;function ro(s){return(s-3.535)/.4}function tf(s){let e=ro(s);return e>29.5&&e<32?29.5:e}function ao(s,e){let t=ye.euclideanModulo(s,2);if(t>=1.5)return 0;let n=t/1.5;return(Math.floor(s/2)%2?-1:1)*e*(Ur*n-.25*Math.sin(Ur*n))}var oo=-1.48;function co(s,e,t,n){let i=tf(t),r=ye.euclideanModulo(i,1),a=Math.sin(Math.PI*r)**2,o=Nn(n-t,.45,1.7),c=Nn(t,0,.4)*o,l=Nn(i,16,24)*o,h=Nn(i,-1,0),u=i<0?2:i<16?3:i<40?4:5,f=i>=-8&&i<64?ao(i,u):0,d=(i-24)*Ur/16,m=Nn(i,24,28)*(1-Nn(i,32,35)),x=Nn(i,54,56)*(1-Nn(i,60,62)),g=Math.max(m,Nn(i,47,50)),p=i>=40&&i<48?Ur*Nn(i,41,44):0,_=1+2.35*x,b=2.05+.52*Math.cos(d*2)*(1-g)+.82*m-1.1*x;s.position.set(e.x+l*(1.45+1.25*Math.sin(d)*(1-g)),e.y+c*a*(.09+.16*h)+l*b,e.z+l*1.15*Math.sin(2*d)*(1-g)),s.rotation.set(c*(.16*Math.sin(Ur*r)+l*.18*Math.cos(d)),oo+f,c*(.12*Math.sin(Math.PI*i)+l*.24*Math.sin(d))+p);let v=i<0?.22*Nn(i,-1,-.5)*(1-Nn(i,-.5,0)):0,w=c*(.09+.07*h)*Math.cos(Ur*r)+v;return s.scale.set(1+w*.55,1-w,1+w*.55).multiplyScalar(_),(1-l)*(1-.35*c*a)}var Nr=Math.PI*2,On=ye.smootherstep,O0=[{beat:0,depth:.45,height:.24,width:.92},{beat:16,depth:1.1,height:.76,width:1.72}],nf=8;function k0(s,e,t,n=e.geometry){let i=Array.from({length:6},(x,g)=>({cue:24+8*Math.floor(g/2),heading:(g+Math.random()*.65)*Nr/6,crossesPerch:g%3===2,speed:(.83+Math.random()*.72)*(g%2?-1:1),weave:.7+Math.random()*.6,phase:Math.random()*Nr,height:1.4+Math.random()*1.6})),r=new ut(n,e.material,O0.length*2+nf+i.length);r.name="Dancing tabbies",r.position.copy(t),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Wt),s.add(r);let a=new st,o=new F,c=new F,l=new F(0,1,0),h,u,f,d;function m(){let x=r.count;if(u&&x<14){let g=x<5?0:x<9?1:x<12?2:3,p=x-[0,5,9,12][g];c.set(1.65,.04+g*.69,(p-2+g/2)*1.02),a.position.lerp(c,u),a.rotation.set(0,-1.48+(1-u)*ao(h,1),0)}if(f){let g=On(h,53,56),p=x*Math.PI+Math.floor(x/2)*Nr/9+h*Nr/8,_=1.85+.8*g,b=ye.lerp(.1+.19*x,1.8+1.38*Math.cos(p+.5),g);c.set(1.45+_*Math.cos(p),b,_*Math.sin(p)),a.position.lerp(c,f)}a.scale.clampScalar(0,.78),d&&(c.copy(o),c.y+=.35,a.position.sub(c).applyAxisAngle(l,d*Nr).multiplyScalar(1-d).add(c),a.scale.multiplyScalar(1-d)),a.updateMatrix(),r.setMatrixAt(r.count++,a.matrix)}return{mesh:r,update(x,g){h=tf(x);let p=On(g-x,.8,1.15);u=On(h,24,28)*(1-On(h,32,35)),f=Math.max(On(h,16,20)*(1-On(h,21,24)),On(h,48,52)),d=1-On(g-x,.8,2.8),o.subVectors(e.position,t),r.count=0;for(let{beat:_,depth:b,height:v,width:w}of O0){let E=On(h-_,0,1.5)*p;if(E!==0)for(let T of[-1,1]){let D=Math.sin(h*Math.PI/4+w+T*.5);a.position.set(b+.18*D,v+.15*D,T*w).multiplyScalar(E).add(o),a.rotation.copy(e.rotation),a.rotation.z+=T*E*.16,a.scale.copy(e.scale).multiplyScalar(.82*E),m()}}for(let _=0;_<nf;_++){let b=_%2?16:8,v=On(h-b,0,2)*p;if(!v)continue;let w=(_+.5)*Nr/nf,E=h+_*.25,T=ye.euclideanModulo(h-_*.5,4),D=T<1.6?Math.sin(Math.PI*T/1.6)**2:0,M=Math.sin(Math.PI*E)**2+3.6*D;a.position.set(2.15*Math.cos(w),-.08+.22*M,2.15*Math.sin(w)),a.rotation.set(0,-Math.PI/2-w+ao(E,1),.12*Math.sin(Math.PI*E)),a.scale.setScalar(.77*v),m()}for(let _ of i){let b=h-_.cue,v=On(b,0,2)*p;if(!v)continue;let w=b*_.speed/4,E=_.heading+w,T=2.45+.85*Math.sin(w*_.weave+_.phase),D=On(b,0,4)*p;if(a.position.set(T*Math.cos(E),.1+D*(_.height+.75*Math.sin(1.7*w+_.phase)),T*Math.sin(E)),_.crossesPerch){let M=3.1*Math.cos(w),y=1.65*Math.sin(2*w);a.position.x=M*Math.cos(_.heading)-y*Math.sin(_.heading),a.position.z=M*Math.sin(_.heading)+y*Math.cos(_.heading)}a.rotation.set(.3*Math.sin(w),-E+ao(b+_.phase,2),.45*Math.cos(w+_.phase)),a.scale.setScalar(.84*v),m()}r.instanceMatrix.needsUpdate=!0},dispose(){r.removeFromParent(),r.dispose()}}}function B0(s,e){let t={beat:{value:0},focus:{value:new F},radius:{value:0}},n=new qn(new Float32Array(e*4),4),i=new qn(new Float32Array(e*2),2);n.setUsage(Wt),i.setUsage(Wt);function r(g,p,_,b,v){p.setAttribute("tint",n),p.setAttribute("cone",i);let w=new St({uniforms:t,vertexShader:`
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
          ${_}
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
        }`,...v}),E=new ut(p,w,e);return E.name=g,E.frustumCulled=!1,E.instanceMatrix.setUsage(Wt),s.add(E),E}let a={transparent:!0,depthWrite:!1,blending:jn},o=r("Spotlight cones",new pt(1,1,1,16),`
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
  `,{...a,side:Vt}),c=[[0,-.205],[.086,-.205],[.109,-.165],[.109,-.08],[.124,-.055],[.124,-.016],[.11,0],[.091,0],[.084,-.012],[0,-.012]],l=[[0,-.39],[.165,-.39],[.165,-.3],[.13,-.265],[.058,-.265],[.058,-.065],[0,-.065]],h=r("Moving spotlight heads",new Yi([...l,...c].map(([g,p])=>new pe(g,p)),20),`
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
  `,{side:Nt}),u=new gt;u.setAttribute("position",new qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),u.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let f=r("Spotlight lens and spill",u,`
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
  `,{...a,side:Nt,forceSinglePass:!0});h.instanceMatrix=f.instanceMatrix=o.instanceMatrix;let d=new qt,m=new F(0,1,0),x=new Xe;return{set(g,p,_,b,v,w,E){d.setFromUnitVectors(m,_),x.makeRotationFromQuaternion(d).setPosition(p),o.setMatrixAt(g,x),n.setXYZW(g,b.r,b.g,b.b,v),i.setXY(g,w,E)},update(g,p,_,b){t.beat.value=g,t.focus.value.copy(_),t.radius.value=b,o.instanceMatrix.needsUpdate=n.needsUpdate=i.needsUpdate=!0,o.visible=h.visible=f.visible=p>.001},dispose(){for(let g of[o,h,f])g.removeFromParent(),g.geometry.dispose(),g.material.dispose(),g.dispose()}}}function bv(){let e=new Uint8Array(32768),t=73;for(let i=0;i<e.length;i++)t=Math.imul(1664525,t)+1013904223>>>0,e[i]=t>>>24;let n=new mn(e,128,128,Er);return n.wrapS=n.wrapT=Pn,n.magFilter=At,n.minFilter=sn,n.generateMipmaps=!0,n.needsUpdate=!0,n}function z0(){let s=bv(),e=()=>[new F,new F],t=new St({uniforms:{beat:{value:0},density:{value:0},noiseMap:{value:s},lamps:{value:e()},axes:{value:e()},colors:{value:e()},focus:{value:new F},radius:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n=new ut(new Ut,t,72);return n.name="Perch smoke jets",n.frustumCulled=!1,n.addEventListener("dispose",()=>s.dispose()),n}var H0=ye.smootherstep;function V0(s){let e=new Le;s.add(e);let t={value:0},n={value:0};function i(y,S=!1){return new St({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,vertexShader:`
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
          ${y}
          #include <colorspace_fragment>
        }`,blending:S?Si:jn})}let r=new He(new wt(.5,48,32),i(`
    vec2 tile = v * vec2(36., 18.);
    vec2 cell = floor(tile);
    vec2 edge = abs(fract(tile) - 0.5);
    float glass = 1. - smoothstep(0.405,0.5,max(edge.x,edge.y));
    float phase = dot(cell, vec2(19.17,37.1));
    float glint = pow(max(0.,sin(phase + beat * 2.)), 18.);
    vec3 tint = 0.5 + 0.46*cos(cell.y*0.24+cell.x*0.48+beat*.37+vec3(0.,2.,4.));
    gl_FragColor = vec4(vec3(0.012,0.016,0.055) + glass*(tint*(0.18+0.44*cos(phase)*cos(phase))+glint), 1.);
  `,!0));r.name="Mirror ball",r.material.transparent=!1,r.material.depthWrite=!0;let a=new He(new pt(.009,.009,16,5),new Ze({color:6444408}));a.position.y=8,r.add(a),e.add(r);let o=new He(new Ut(13,13).rotateX(-Math.PI/2),i(`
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
  `));o.name="Sweeping lasers and bass rings",o.position.y=-.49;let c=new ut(new Ut(1,1).rotateX(-Math.PI/2),i(`
    float d = length(v - 0.5) * 2.;
    gl_FragColor = vec4(.02,.012,.056, power*.68*(1.-smoothstep(.05,1.,d)));
  `,!0),19);c.name="Flying cat shadows",c.frustumCulled=!1,c.instanceMatrix.setUsage(Wt),e.add(o,c);let l=new Xe,h=new F,u=new F,f=new Xe;function d(y,S,A){let R=A*(1+.18*S.y);f.makeScale(1.35*R,1,R),f.setPosition(S.x,-.5,S.z),c.setMatrixAt(y,f)}let m=new ut(new Ut,new St({uniforms:{beat:t,power:n},transparent:!0,depthWrite:!1,blending:jn,vertexShader:`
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
      }`}),49);m.name="Tabby flight glow",m.instanceMatrix.setUsage(Wt),m.frustumCulled=!1,m.renderOrder=1,e.add(m);let x=new st,g=new F;function p(y,S,A){l.makeScale(A,A,A).setPosition(S),m.setMatrixAt(y,l)}function _(y,S,A,R,C){if(m.visible=R>0,!m.visible)return;let P=t.value,B=.5+.5*Math.cos(P*Math.PI*2);p(0,A,R*(2.25+.35*B)*C);for(let U=1;U<m.count;U++){let L=ye.euclideanModulo(y+U*.619,.94),z=y-L;co(x,g,z,S);let W=U*2.4+z*1.8,V=(.36+L*.8)*x.scale.x;h.set(0,.37*x.scale.y,0).applyQuaternion(x.quaternion).add(x.position),h.x+=Math.cos(W)*V,h.z+=Math.sin(W)*V,h.y+=Math.sin(U*8.3)*V*.72-L*L*.9;let q=.17+.21*Math.sin(P*3+U)**4;p(U,h,q*R*Math.sin(Math.PI*L/.94)*Math.sqrt(x.scale.x))}m.instanceMatrix.needsUpdate=!0}let b=24,v=new gt,w=new qe(new Float32Array(4*b*3),3),E=new qe(new Float32Array(4*b*4),4),T=[];for(let y=0;y<2;y++)for(let S=0;S<b-1;S++){let A=(y*b+S)*2;T.push(A,A+1,A+2,A+1,A+3,A+2)}v.setAttribute("position",w.setUsage(Wt)),v.setAttribute("color",E.setUsage(Wt)),v.setIndex(T);let D=new He(v,new Ze({vertexColors:!0,side:Nt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:jn,toneMapped:!1}));D.name="Spin trails",D.frustumCulled=!1,e.add(D);let M=new F;return{update(y,S,A,R,C,P,B,U){let L=ro(y);n.value=A,t.value=L,_(y,S,P,B,U),r.visible=L>-5&&L<64,r.position.set(2.2,4.38+1.05*B+7*(1-H0(L,-5,2)+H0(L,60,64)),0),r.rotation.y=L*.34,h.copy(R.position).sub(s.position),d(0,h,R.scale.x);for(let z=0;z<b;z++){let W=z/(b-1),V=(1-W)**1.4;co(x,g,Math.max(0,y-.11*W),S),x.updateMatrix();for(let q=0;q<2;q++)for(let j=0;j<2;j++){let oe=(q*b+z)*2+j;M.set(0,.36+(j-.5)*.068*V,q?.49:-.49).applyMatrix4(x.matrix),w.setXYZ(oe,M.x,M.y,M.z),E.setXYZW(oe,q?1:.05,q?.08:.85,1,V*A*.74)}}w.needsUpdate=E.needsUpdate=!0,c.count=C.count+1;for(let z=0;z<C.count;z++)C.getMatrixAt(z,l),h.setFromMatrixPosition(l),u.setFromMatrixScale(l),d(z+1,h,u.x);c.instanceMatrix.needsUpdate=!0},dispose(){m.dispose(),c.dispose(),e.traverse(y=>{y.geometry?.dispose(),y.material?.dispose()}),e.removeFromParent()}}}function G0(s,e,t,n){let i=new Le;i.name="Cat party lights",i.position.copy(t);let r=[["#ff3196","#26dbff"],["#8450ff","#23ffd2"],["#ff7833","#ff3eb9"],["#268fff","#cd53ff"]].map(R=>R.map(C=>new Ae(C))),a=new Ae,o=[new Ae,new Ae],c=[{x:.65,z:-2},{x:.65,z:2},{x:3.6,z:-3.5},{x:3.6,z:3.5},...Array.from({length:6},(R,C)=>({x:6.8-.3*Math.abs(C-2.5),z:(C-2.5)*1.75,bank:"fan"})),...Array.from({length:8},(R,C)=>({x:.4+1.65*Math.floor(C/2),z:(C%2?1:-1)*(3.5+.32*Math.floor(C/2)),bank:"wings"})),...Array.from({length:10},(R,C)=>{let P=(C+.25)*2*Math.PI/10;return{x:3.2*Math.cos(P),z:3.2*Math.sin(P),angle:P,bank:"ring"}})],l=new F,h=new F,u=B0(i,c.length),f=new _s(r[0][0],0,7);f.name="Tabby key light";let d=new Ae("#fff0d9"),m=z0(),x=m.material.uniforms;i.add(f,m),s.add(i);let g=V0(i),p=s.fog,_=p.clone();s.fog=_;let b=e.material.uniforms.top.value,v=e.material.uniforms.bottom.value,w=b.clone(),E=v.clone(),T=new Ae("#181b4c"),D=new Ae("#584479"),M=new F,y=new F,S=new F,A=new F;return{update(R,C,P,B){let U=ro(R),L=ye.smootherstep,z=L(R,0,1.6)*(1-L(R,C-2,C)),W=.5+.5*Math.cos(U*Math.PI*2),V=U*Math.PI/8,q=L(U,15,20)*L(C-R,.5,1.85);P.updateMatrix(),l.set(0,.37,0).applyMatrix4(P.matrix).sub(t);let j=(P.scale.x*2+P.scale.y)/3;h.copy(l).add(t).applyMatrix4(n.matrixWorldInverse),g.update(R,C,z,P,B,l,q,j),x.beat.value=U,x.density.value=z*(.48+.24*q),x.focus.value.copy(h),x.radius.value=.54*j,b.copy(w).lerp(T,z),v.copy(E).lerp(D,z),_.color.copy(p.color).lerp(D,z),_.near=ye.lerp(p.near,.75,z),_.far=ye.lerp(p.far,22,z);let oe=Math.max(0,U)/8+Math.max(0,U-40)/8,be=Math.floor(oe)%r.length;for(let de=0;de<2;de++)o[de].lerpColors(r[be][de],r[(be+1)%r.length][de],L(oe%1,.72,1));let X=L(U,28,29.5)*(1-L(U,32,33)),le=-.6+L(z,0,.42)*.44;c.forEach(({x:de,z:ue,bank:Re,angle:Oe},we)=>{let ie=Math.sign(ue);A.set(de,le,ue),a.copy(o[ue<0?0:1]);let N,Y,ne;if(Re==="fan"){let Z=.09+.1*q+.07*Math.sin(V),ee=.5+.5*Math.cos(U*Math.PI/2-Math.abs(ue)*1.15);M.set(-.12,1,ue*Z+.38*Math.sin(V+.3*ue)*(1-X)),a.lerp(o[ue<0?1:0],.26*ee),N=(.38+.52*q+.34*ee)*(1-.5*X),Y=9.5,ne=1.6+.5*W}else if(Re==="ring"){let Z=.5+.5*Math.cos(Oe*2-V*4),ee=Oe+.65*Math.sin(V+Oe);M.set(.67*Math.cos(ee),1,.67*Math.sin(ee)),N=(.19+.58*Z)*(1-.64*X),Y=2.35+2.1*Z,ne=.64}else if(Re==="wings"){let Z=Math.floor((we-10)/2),ee=Math.cos(V*2-Z*Math.PI/3);M.set(.13+.24*Math.sin(V-Z),1,-ie*(.79+.67*ee-.54*X)),N=(.3+.52*q+.18*W)*(1-.58*X),Y=8.6,ne=1.02+.13*ee}else{let Z=we<2;M.set(Z?.33:-.19,1,-ie*(.29+.56*Math.sin(V+(Z?0:Math.PI)))),N=.88+.25*W,Y=7.45,ne=Z?1.47:1.86,Z&&(y.subVectors(l,A),Y=ye.lerp(Y,y.length()*1.52,q),ne=ye.lerp(ne,.6+j*.18,q),M.normalize().lerp(y.normalize(),q),a.lerp(r[0][we],q),N+=.56*q)}if(M.normalize(),u.set(we,A,M,a,z*N,Y,ne),we===2||we===3){let Z=we-2;x.lamps.value[Z].copy(A),x.axes.value[Z].copy(M),x.colors.value[Z].set(a.r,a.g,a.b).multiplyScalar(N)}}),u.update(U,z,h,.54*j),S.copy(n.position).sub(t).sub(l).normalize(),f.position.copy(l).addScaledVector(S,1.15*j),f.position.y+=.65*j,f.distance=4.5*j,f.color.lerpColors(o[0],o[1],.5+.5*Math.sin(V)).lerp(d,.34+.5*q),f.intensity=z*j*j*(6+1.3*W+1.5*q)},dispose(){b.copy(w),v.copy(E),s.fog=p,g.dispose(),i.removeFromParent(),u.dispose(),m.dispose(),m.geometry.dispose(),m.material.dispose(),f.dispose()}}}function _v(){let s=new Ut(.96,.72,40,32),e=s.getAttribute("position"),t=[];for(let i=0;i<e.count;i++){let r=e.getX(i),a=-e.getY(i),o=Math.min(.254+.067*r-.065*a,.244-.186*r-.071*a);e.setXYZ(i,r,o+.005,a);let c=Math.max(0,1-(r/.48)**2-(a/.36)**2),l=0;for(let[h,u]of[[-.16,.13],[-.2,-.05],[.25,.03],[.3,-.18]])l=Math.max(l,Math.exp(-(((r-h)/.071)**2+((a-u)/.059)**2)));t.push(.035,.027,.022,Math.min(.78,.29*c**1.5+.5*l))}s.setAttribute("color",new qe(t,4));let n=new He(s,new Ze({vertexColors:!0,transparent:!0,depthWrite:!1}));return n.position.set(-15.1,0,42.51),n}function W0(s,e,t,n,i,r,a,o){a.position.set(-15.1,.208,42.51),a.rotation.y=oo;let c=_v();a.visible=c.visible=!1,s.add(a,c);let{tour:l}=t,h=new Audio;h.preload="auto",h.src=l.dataset.catPetUrl;let u=a.position.clone(),f=0,d=null,m=new F,x=new AbortController,g=!1,p=0,_=null,b=U0(a);b();let v,w=-1/0,E=new F,T=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function D(){if(v=null,g||!a.visible||document.hidden||T())return;let P=performance.now()/1e3;E.copy(u).project(e),!(Math.abs(E.x)>1.3||Math.abs(E.y)>1.3||E.z>1||e.position.distanceToSquared(u)>64)&&(E.copy(e.position),a.worldToLocal(E),E.y-=.55,b(N0(P,E.normalize(),P-w)),i(),v=setTimeout(D,P-w<4.5?40:80))}function M(){!g&&!v&&a.visible&&!T()&&(v=setTimeout(D,70))}let y={action:"pet the cat",meshes:[a]};function S(P,B){if(g||!a.visible||e.position.distanceTo(a.position)>5.5)return!1;P.setFromCamera(B,e),a.updateMatrixWorld(!0);let U=P.intersectObject(a,!1)[0];if(!U)return!1;for(let L=.1;L<U.distance;L+=.12)if(P.ray.at(L,m),!n.gap(m.x,m.z,-1/0,m.y,.025))return!1;return y}function A(){clearTimeout(v),v=null,cancelAnimationFrame(p),p=0,g=!1,_?.(),_=null,b(),a.position.copy(u),a.rotation.set(0,oo,0),a.scale.setScalar(1),c.material.opacity=1,t.refresh(!1)}function R(){let P=new Audio;d=P;let B=l.querySelector("noms-tour-soundtrack audio"),U=T(),L=null,z=null,W=!1;function V(j){d===P&&(j&&(f=2),A(),!j&&!U&&(w=performance.now()/1e3),M(),i())}function q(){let j=P.currentTime,oe=Number.isFinite(P.duration)?P.duration:30;b({tuck:ye.smootherstep(Math.min(j,oe-j),0,.33)}),c.material.opacity=co(a,u,j,oe),z.update(j,oe),L.update(j,oe,a,z.mesh),i(),p=requestAnimationFrame(q)}P.onplaying=()=>{B&&!B.muted&&(B.muted=!0,W=!0),!U&&!p&&(z=k0(s,a,u,o),L=G0(s,r,u,e),q())},P.onended=()=>V(!1),P.onerror=()=>V(!0),_=()=>{d=null,L?.dispose(),z?.dispose(),P.onplaying=P.onended=P.onerror=null,P.pause(),P.removeAttribute("src"),P.load(),W&&(B.muted=!1)},P.src=l.dataset.catSongUrl,P.play().catch(()=>V(!0))}function C(){if(g||!a.visible)return;if(clearTimeout(v),v=null,w=-1/0,b(),g=!0,f++,f===3){f=0,R();return}let P=f===2,B=T(),U=h,L,z=2.014;function W(){_!==X||L!==void 0||(clearTimeout(le),Number.isFinite(U.duration)&&U.duration>0&&(z=U.duration),L=performance.now()-U.currentTime*1e3,p=requestAnimationFrame(K))}function V(){_!==X||L!==void 0||(U.pause(),W())}let q=r.material.uniforms.top.value,j=r.material.uniforms.bottom.value,oe=[q.clone(),j.clone(),s.fog.color.clone()],be=new Ae("#583d96");function X(){clearTimeout(le),U.onplaying=U.onerror=null,U.pause(),U.currentTime=0,q.copy(oe[0]),j.copy(oe[1]),s.fog.color.copy(oe[2])}function K(de){let ue=Math.max(0,(de-L)/1e3);if(ue>=z)A(),M();else{if(!B){let Re=8*ue/z,Oe=ye.smootherstep,we=Math.sin(Math.min(1,Re)*Math.PI)**2;b({tuck:Oe(Math.min(Re,8-Re),0,1.2)});let ie=Oe(Re,.72,7.5),N=P?Math.max(0,1-((Re-4)/2.2)**2):0;if(a.rotation.y=oo+Math.PI*2*(P?-8:3)*ie,a.scale.set(1+.09*we,1-.23*we,1+.09*we),a.position.y=u.y+N*.55,c.material.opacity=1-.65*N,P){let Y=.6*(1-Oe(Math.abs(Re-4),0,.96));q.copy(oe[0]).lerp(be,Y),j.copy(oe[1]).lerp(be,Y),s.fog.color.copy(oe[2]).lerp(be,Y)}}p=requestAnimationFrame(K)}i()}_=X;let le=setTimeout(V,3e3);U.onplaying=W,U.onerror=V,U.error&&U.load(),U.play().catch(V)}return t.register(S,C),document.addEventListener("visibilitychange",()=>{document.hidden?(t.cancel(),A()):a.visible&&(M(),i())},{signal:x.signal,capture:!0}),{update(P){a.visible=c.visible=(P?.[0]??0)>=.999,a.visible?M():(clearTimeout(v),v=null,w=-1/0,t.cancel(),g&&A())},dispose(){x.abort(),o?.dispose(),A(),h.removeAttribute("src"),h.load(),a.material.map.source.data?.close?.(),a.material.map.dispose();for(let P of[a,c])P.removeFromParent(),P.geometry.dispose(),P.material.dispose()}}}var q0=3.5;function Or(s,e,t,n,{prefix:i,directory:r,props:a,bonus:o}){let{tour:c,surface:l}=t,h=c?.querySelector("#explore-reaction-status"),u=c?.dataset[r];if(!l||!u)return;let f=o.trigger?[...a,o.trigger]:a,d=new dt;for(let B of f)for(let U of B.regions)d.union(U);let m=[];for(let B of s)B.traverse(U=>{U.isMesh&&U.userData.name?.startsWith(i)&&m.push(U)});let x=f.flatMap(B=>{let U={...B,trigger:B===o.trigger,action:B.action??"inspect the "+B.label.toLowerCase(),meshes:m.filter(L=>L.userData.name.startsWith(i+B.batch))};return B.separate?B.regions.map(L=>({...U,regions:[L]})):[U]}),g=new Set,p=!1,_=null,b=!1,v=!1,w,E,T=()=>g.size===a.length&&!b;function D(){o.reveal&&(p&&T()&&!n.aborted&&!document.hidden?E??=o.reveal(m):E&&(E(),E=null))}function M(B,U){if(!p||document.hidden||d.distanceToPoint(e.position)>q0||(B.setFromCamera(U,e),!x.some(z=>z.regions.some(W=>B.ray.intersectsBox(W)))))return;B.far=q0;let L=B.intersectObjects(m,!1)[0];if(L)return x.find(z=>(!z.trigger||T())&&z.meshes.includes(L.object)&&z.regions.some(W=>W.containsPoint(L.point)))}let y=new vs,S=new F;function A(){return o.focus?(S.copy(o.focus).project(e),Math.abs(S.x)<.85&&Math.abs(S.y)<.85&&Math.abs(S.z)<1&&M(y,S)?.id===o.subject):!0}function R(){if(t.cancel(),!_)return;let B=_;_=null,v=!1,h&&(h.textContent=""),w?.(),w=null,o.trigger&&(b=!1),D(),B.onplaying=B.onended=B.onerror=null,B.pause(),B.removeAttribute("src"),B.load(),t.refresh()}function C(B){v=!1;let U=_,L=()=>{_===U&&R()};U.onerror=L,U.onplaying=()=>{if(B===o){if(b)return;b=!0,D(),w=o.animate?.(m,U),h&&(h.textContent=B.label)}else g.add(B.id),D(),h&&(h.textContent=o.trigger&&T()?o.hint:`${B.label} \xB7 ${g.size}/${a.length} found`)},U.onended=()=>{if(o.trigger&&B===o&&g.clear(),o.trigger||!T())return R();if(A())return C(o);v=!0,h&&(h.textContent=o.hint)},U.src=u+"/"+B.id+".mp3",U.play().catch(L)}function P(B){_&&!v||(_??=new Audio,_.volume=.35,C(B.trigger||T()&&B.id===o.subject?o:B))}return t.register((B,U)=>!_&&M(B,U),P),document.addEventListener("visibilitychange",()=>{document.hidden&&R(),D()},{signal:n}),n.addEventListener("abort",()=>{R(),D()},{once:!0}),{update(B){let U=(B?.[0]??0)>=.999;p=U,_&&(!U||o.trigger&&d.distanceToPoint(e.position)>6)&&R(),D(),v&&(d.distanceToPoint(e.position)>6?R():A()&&C(o))}}}var Fs=(s,e)=>new dt(new F(...s),new F(...e)),sf="Sandwich and kimchi",rf=Fs([-21.06,.88,27.68],[-20.86,.99,28.14]),yv=[{id:"sandwich",label:"Grilled cheese",batch:sf,regions:[rf]},{id:"kimchi",label:"Kimchi bowl",batch:sf,regions:[Fs([-20.95,.82,27.41],[-20.71,1.02,27.65])]},{id:"cheese",label:"Romano & Asiago",action:"inspect the cheese",batch:"Prep island",separate:!0,regions:[Fs([-21.31,.825,27.29],[-21,.92,27.56]),Fs([-20.859,.871,28.038],[-20.725,.895,28.233])]},{id:"pan",label:"Cast-iron skillet",batch:"Fireplace",regions:[Fs([-17.69,.33,29.84],[-17.29,.39,30.24]),Fs([-17.82,.35,29.69],[-17.59,.43,29.94])]},{id:"fireplace",label:"Open fire",action:"inspect the fireplace",batch:"Fireplace",regions:[Fs([-18.29,-.08,29.69],[-16.31,2.67,30.75])]}];function vv(s,e,t){if(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let n=rf.getCenter(new F),i=new F,r=[];for(let c of s){if(!c.userData.name.startsWith("Unmelted \xB7 "+sf))continue;let l=c.geometry.attributes.position,h=[];for(let u=0;u<l.count;u++)rf.containsPoint(i.fromBufferAttribute(l,u))&&h.push(u);r.push({position:l,indices:h,rest:l.array.slice()})}let a;function o(){let c=Math.min(1,e.currentTime/e.duration),l=ye.smootherstep(Math.min(c,1-c),0,.23),h=2*Math.PI*ye.smootherstep(c,.08,.92),u=l*(.42+.025*Math.sin(6*Math.PI*c)),f=Math.cos(h),d=Math.sin(h);for(let{position:m,indices:x,rest:g}of r){for(let p of x){let _=g[3*p]-n.x,b=g[3*p+2]-n.z;m.setXYZ(p,n.x+_*f+b*d,g[3*p+1]+u,n.z+b*f-_*d)}m.needsUpdate=!0}t(),a=requestAnimationFrame(o)}return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a);for(let{position:c,rest:l}of r)c.copyArray(l),c.needsUpdate=!0;t()}}function X0(s,e,t,n,i){return Or(s,e,t,n,{prefix:"Unmelted \xB7 ",directory:"unmeltedReactions",props:yv,bonus:{id:"bonus",label:"Bonus \xB7 Still unmelted",hint:"5/5 found \xB7 Look at the sandwich",subject:"sandwich",focus:new F(-20.97,.94,28.035),animate:(r,a)=>vv(r,a,i)}})}var j0=(s,e,t)=>new F(31.31+e,.165+t,23.24+s),kn=(s,e)=>new dt(j0(...s),j0(...e)),Mv=[{id:"pan",batch:"Chilli jam and prep",label:"Frying pan",regions:[kn([-.16,-.46,.975],[.3,0,1.1]),kn([-.3,-.11,1.02],[-.04,.22,1.18])]},{id:"oil",batch:"Chilli jam and prep",label:"Olive oil",regions:[kn([.635,.03,.9],[.8,.21,1.26])]},{id:"onions",batch:"Chilli jam and prep",label:"Spring onions",regions:[kn([-1.02,-.39,.958],[-.74,-.23,1]),kn([-1.09,-.23,.958],[-.8,-.13,.98])]},{id:"packet",batch:"Chilli jam and prep",label:"Packet rice",regions:[kn([-.765,-.04,.9],[-.53,.11,1.2])]},{id:"jam",batch:"Chilli jam and prep",label:"Chilli jam",regions:[kn([.7,-.51,.9],[.94,-.29,1.27]),kn([.89,-.52,.9],[1.03,-.36,.95])]},{id:"carton",batch:"Chilli jam and prep",label:"Tofu carton",regions:[kn([1.02,-.7,.9],[1.22,-.54,1.12])]},{id:"tofu",batch:"Chilli jam and prep",label:"Broken tofu",regions:[kn([-1.26,-.39,.958],[-1.03,-.23,1.06])]},{id:"rice",batch:"Bowl flip",label:"Fried rice",regions:[kn([-1.23,-.85,.9],[-.82,-.45,1.05])]},{id:"mug",batch:"Counter ceramics",label:"Haiyaa mug",action:"inspect the Haiyaa mug",regions:[kn([-1.25,1.61,.9],[-.99,1.83,1.09])]}],Ev={id:"bonus",label:"Bonus \xB7 A free wok"};function K0(s,e,t,n){return Or(s,e,t,n,{prefix:"Chilli Jam \xB7 ",directory:"chilliJamReactions",props:Mv,bonus:Ev})}var ki=ye.smootherstep,Il=Math.PI*2;function Y0(s,e){let n=new Uint8Array(65536);for(let a=0;a<16384;a++){let o=(a%128+.5)/128*2-1,c=(Math.floor(a/128)+.5)/128*2-1,l=Math.hypot(o,c),h=Math.cos(10*Math.atan2(c,o))**8,u=(1-ki(l,.03,1))*(.34+.48*h)+.48*Math.exp(-l*11);n.set([255,165,38,Math.min(255,u*255)],a*4)}let i=new mn(n,128,128);i.magFilter=i.minFilter=At,i.needsUpdate=!0;let r=new ua(new ur({map:i,blending:jn,depthWrite:!1,toneMapped:!1}));return r.position.copy(e),r.scale.setScalar(1.25),s.add(r),{sprite:r,dispose(){r.removeFromParent(),r.material.dispose(),i.dispose()}}}function J0(s,e,t,n){let i,r;return{reveal(a){let o=Y0(s,e.getCenter(new F));n(),i??=Sv(a);let c;function l(){r=i.next().value,r||(c=setTimeout(l,0))}return r||(c=setTimeout(l,0)),()=>{clearTimeout(c),o.dispose(),n()}},animate(a,o){for(;!r;)r=i.next().value;return Av(s,a,e,t,o,n,r)}}}var lo=.223,Z0=.088,$0=4.31;function*Sv(s){let a=new Float32Array(105600),o=d=>Math.floor((d-89)*40),c=d=>Math.floor((d- -44)*40),l=new F,h=new F,u=new F,f=0;for(let{geometry:d}of s){let{index:m,attributes:{position:x}}=d;for(let g=0;g<m.count;g+=3){if(++f%4096===0&&(yield),l.fromBufferAttribute(x,m.getX(g)),h.fromBufferAttribute(x,m.getX(g+1)),u.fromBufferAttribute(x,m.getX(g+2)),Math.min(l.y,h.y,u.y)>$0)continue;let p=Math.max(l.y,h.y,u.y),_=Math.max(0,o(Math.min(l.x,h.x,u.x))),b=Math.min(239,o(Math.max(l.x,h.x,u.x))),v=Math.max(0,c(Math.min(l.z,h.z,u.z))),w=Math.min(439,c(Math.max(l.z,h.z,u.z)));for(let E=v;E<=w;E++)for(let T=E*240+_;T<=E*240+b;T++)p>a[T]&&(a[T]=p)}}return(d,m,x)=>{let g=o(d-x),p=o(d+x),_=c(m-x),b=c(m+x),v=1/0,w=0;for(let E=_;E<=b;E++)for(let T=E*240+g;T<=E*240+p;T++)v=Math.min(v,a[T]),w=Math.max(w,a[T]);if(w-v<.004&&v>=1.24&&w<2.4)return w}}function wv(s,e){let t=[];function n(i,r,a,o,c,l,h,u=!1){for(let f=0;f<c;f++)t.push({x:i,base:r+f*2*Z0*o,z:a,scale:o,pop:u,start:l+f*h,yaw:Math.random()*Il,spin:(Math.random()<.5?-1:1)*Il})}for(let i=0;i<6;i++){let r=Il*i/6;n(e.x+.13*Math.cos(r),2.51,e.z+.13*Math.sin(r),.28,1,1.45+i*.16,0,!0)}for(let i=91.42;i<93.58;i+=.29)for(let r=-36.24;r<-34.35;r+=.29){if(Math.hypot(i-e.x,r-e.z)<lo*(1.68+.63))continue;let a=s(i,r,lo*.63);a!==void 0&&n(i,a,r,.63,4+Math.floor(Math.random()*5),2.4+Math.random()*1.5,.72)}for(let i=89.86;i<93.5;i+=.29)for(let r=-43.3;r<-37;r+=.29){let a=s(i,r,lo*.63);a<1.3&&n(i,a,r,.63,3,3+Math.random()*4,.95)}for(let i=91.1;i<92.04;i+=.184)for(let r=-41.98;r<-38.99;r+=.184){let a=s(i,r,lo*.4);a>=2.16&&n(i,a,r,.4,4,1.35+Math.random()*1.5,.72,!0)}return t.sort((i,r)=>i.start-r.start)}function Tv(s,e,t,n){let{position:i}=s.geometry.attributes,r=new F,a=new Set;for(let f=0;f<i.count;f++)e.containsPoint(r.fromBufferAttribute(i,f))&&a.add(f);if(!a.size)return;let o=s.geometry.clone(),c=[],l=o.index;for(let f=0;f<l.count;f+=3){let d=l.getX(f),m=l.getX(f+1),x=l.getX(f+2);a.has(d)&&a.has(m)&&a.has(x)&&c.push(d,m,x)}o.setIndex(c),o.translate(-t.x,-t.y,-t.z);let h=new ut(o,s.material,n.length);if(h.frustumCulled=!1,h.instanceMatrix.setUsage(Wt),o.attributes.color){let f=[16737860,16773835,6549418,16755554].map(d=>new Ae(d));n.forEach((d,m)=>h.setColorAt(m,f[m%f.length]))}let u=i.array.slice();return{batch:h,moveOriginal(f){for(let d of a)r.fromArray(u,d*3).sub(t).applyMatrix4(f),i.setXYZ(d,r.x,r.y,r.z);i.needsUpdate=!0},dispose(){i.copyArray(u),i.needsUpdate=!0,h.removeFromParent(),h.dispose(),o.dispose()}}}function Av(s,e,t,n,i,r,a){let o=t.getCenter(new F),c=Y0(s,o),l=wv(a,o),h=e.filter(x=>x.userData.name.startsWith("Stock Pot \xB7 Stockroom")).map(x=>Tv(x,t,o,l)).filter(Boolean);for(let x of h)s.add(x.batch);let u=new st,f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,d;function m(){let x=f?9.9:i.currentTime,g=f?.75:ki(x,0,1.45)*(1-ki(x,9.8,11.65));u.position.copy(o),u.position.y+=g*(.35+.035*Math.sin(x*4)),u.rotation.set(0,f?0:Il*3*ki(x,0,11.65),0),u.scale.setScalar(1+.68*g),u.updateMatrix();for(let _ of h)_.moveOriginal(u.matrix);c.sprite.position.copy(u.position),c.sprite.material.rotation=x*.38,c.sprite.scale.setScalar(1.25+.65*g);let p=0;for(let _ of l){let b=x-_.start;if(b<0)break;let v=_.base>=2.5,w=v&&!f?1-ki(x,9,9.8):1-ki(x,10,11.9),E=_.base+Z0*_.scale,T=$0-lo*_.scale-E,D=_.pop?.54:Math.sqrt(2*T/9.81),M=Math.min(1,b/D),y=ye.clamp((b-D)/.16,0,1),S=_.pop?(v?.09:.31)*4*M*(1-M):T*(1-M*M);u.position.set(_.x,E+S+.06*4*y*(1-y),_.z);let A=_.pop?0:_.spin*(1-ki(M,0,.84));u.rotation.set(A,_.yaw+M*_.spin,0);let R=ki(u.position.distanceToSquared(n.position),.09,.4);u.scale.setScalar(_.scale*ki(b,0,.12)*w*R),u.updateMatrix();for(let C of h)C.batch.setMatrixAt(p,u.matrix);p++}for(let{batch:_}of h)_.count=p,_.instanceMatrix.needsUpdate=!0;r(),f||(d=requestAnimationFrame(m))}return m(),()=>{d&&cancelAnimationFrame(d);for(let x of h)x.dispose();c.dispose(),r()}}var Q0=(s,e,t)=>new F(88.25+e,1.25+t,s-44.5),Us=(s,e)=>new dt(Q0(...s),Q0(...e)),Rv=[{id:"pot",label:"Beef stock pot",action:"add a stock pot",batch:"Island",separate:!0,regions:[Us([4.13,2.95,.921],[4.4,3.23,1.125]),Us([3.98,3.45,.921],[4.32,3.57,1.13])]},{id:"salt",label:"Salt mill",action:"season with salt",batch:"Studio",regions:[Us([3.9,5.59,.921],[4.06,5.75,1.3])]},{id:"pan",label:"Peppercorn sauce",action:"taste the sauce",batch:"Island",regions:[Us([4.46,2.94,1.014],[4.88,3.36,1.13]),Us([4.82,3.21,1.07],[5.27,3.49,1.2])]},{id:"stockroom",label:"Emergency supplies",action:"check the inventory",batch:"Stockroom",regions:[Us([8.6,5.44,.22],[10.2,5.92,2.45])]}],em=Us([9.28,3.62,1.252],[9.64,3.9,1.44]);function tm(s,e,t,n,i){let r=s[1],a=em.clone();return a.min.y+=.009,Or(s,e,t,n,{prefix:"Stock Pot \xB7 ",directory:"stockPotReactions",props:Rv,bonus:{id:"bonus",label:"Stock Pot Apocalypse",hint:"4/4 found \xB7 Find the golden pot in the stockroom",trigger:{action:"add one more stock pot",batch:"Stockroom",regions:[a]},...J0(r,em,e,i)}})}function im(s){let e=new Le;e.position.set(16,2.32625,-84.3),e.rotation.y=-Math.PI/2,s.add(e);let t=new Le;t.userData.name="Ham & Cheese \xB7 Sleeve",t.position.set(.56,0,-.415),t.rotation.y=.28;let n=Pv();n.name="Knit",n.position.y=.0606,n.rotation.z=-Math.PI/2,t.add(n),e.add(t);let i=nm(.25,.085);i.name="Sleeve shadow",i.position.copy(t.position),i.rotation.y=t.rotation.y,e.add(i);let r=new Le;r.userData.name="Ham & Cheese \xB7 Hole",r.position.set(.149,0,.118);let a=Dv();a.name="Sausage",a.position.y=.113,r.add(Iv(),a),e.add(r);let o=nm(.164,.164);o.position.copy(r.position),e.add(o),e.updateWorldMatrix(!0,!0)}function nm(s,e){let t=new un(1,32);t.rotateX(-Math.PI/2),t.scale(s,1,e),t.translate(0,.001,0);let n=new Float32Array(t.attributes.position.count*4);n[3]=.62,t.setAttribute("color",new Tt(n,4));let i=new He(t,new Ze({transparent:!0,vertexColors:!0,depthWrite:!1,toneMapped:!1}));return i.raycast=()=>{},i}function af(s,e,t,n=null){let i=new Yi(s.map(([l,h])=>new pe(h,l)),e),{position:r,normal:a,uv:o}=i.attributes,c=[];for(let l=0;l<r.count;l++){let h=l%s.length,u=o.getX(l)*Math.PI*2,f=.77+.2*a.getY(l)+.17*Math.cos(u+.65),d=t(h,u,r,o,l);c.push(d.r*f,d.g*f,d.b*f)}return i.setAttribute("color",new qe(c,3)),i.computeBoundingSphere(),new He(i,new Ze({vertexColors:!0,toneMapped:!1,map:n}))}function Cv(){let t=new Uint8Array(262144),n=new Ae(1480029),i=new Ae(16774103),r=new Ae(15350085);for(let o=0;o<256;o++)for(let c=0;c<256;c++){let l=Math.floor(o/8),h=Math.floor(c/8),u=Math.abs((c%8+.5)/8-.5),f=(o%8+.5)/8,d=l<5?u*2:(f-u*1.45+1)%1,m=.57+.43*Math.sin(Math.PI*d),x=l<11?n:l<21?i:r;(l===6||l===25)&&(x=i);let g=Math.abs(l-16)+Math.abs(h%8-4);(g===3||g===0)&&(x=h%16<8?r:n);let p=(o*256+c)*4;t[p]=x.r*m*255,t[p+1]=x.g*m*255,t[p+2]=x.b*m*255,t[p+3]=255}let a=new mn(t,256,256);return a.generateMipmaps=!0,a.minFilter=sn,a.magFilter=At,a.wrapS=Pn,a.needsUpdate=!0,a}function Pv(){return af([[-.105,0],[-.106,.043],[-.174,.045],[-.18,.05],[-.18,.059],[-.173,.064],[-.129,.064],[-.123,.06],[-.122,.054],[-.09,.056],[-.025,.053],[.025,.054],[.08,.053],[.12,.051],[.147,.045],[.165,.032],[.174,.018],[.177,0]],48,(e,t,n,i,r)=>{let a=n.getY(r);i.setY(r,(a+.18)/.358);let o=.002*Math.cos(94*a+Math.cos(t)*1.5);return n.setX(r,n.getX(r)+o*Math.sin(t)+.008*Math.sin(a*13)),new Ae().setScalar(e<3?.2:.98+46*o)},Cv())}function Iv(){let s=[[0,.119,6960414],[.008,.128,9850918],[.018,.13,12480561],[.022,.13,7615511],[.025,.13,14719302],[.087,.13,13007937],[.09,.13,7943957],[.094,.13,16104305],[.102,.126,15112014],[.105,.12,16039801],[.105,.071,13993278],[.101,.066,9258012],[.087,.064,6170902],[.024,.064,2494219],[.006,.057,1247494],[.006,0,1050117]];return af(s,64,(e,t)=>new Ae(s[e][2]).multiplyScalar(.94+.09*Math.sin(23*t+.4*Math.sin(e))))}function Dv(){let s=[[-.106,0],[-.103,.008],[-.098,.005],[-.094,.016],[-.087,.028],[-.078,.035]];for(let e=-16;e<=16;e++)s.push([e*.0045,.038]);for(let e=5;e>=0;e--)s.push([-s[e][0],s[e][1]]);return af(s,32,(e,t,n,i,r)=>{let a=n.getY(r),o=.023*(1-(a/.105)**2)-.011;n.setX(r,n.getX(r)+o);let c=Math.cos(175*a+2*Math.sin(t)),l=new Ae(Math.abs(a)>.095?9779238:15562808);Math.abs(a)<.072&&c>.45&&l.lerp(new Ae(6365971),(c-.45)*1.65);let h=Math.max(0,Math.cos(t+.46))**54;return l.multiplyScalar(.95+.08*Math.cos(e*6+t*8)).addScalar(.15*h)})}var rm={prefix:"Ham & Cheese \xB7 ",install:im,props:[{name:"Ham",movingPart:"Diced ham",action:"add ham to the pasta",audio:"grandmotherWheelsUrl",label:"If my grandmother had wheels\u2026",animate:Fv},{name:"Sleeve",action:"inspect the knitted sleeve",label:"The Naked Chef \xB7 National Television Awards, 2011",audio:"knittedSleeveUrl",animate:Uv},{name:"Hole",action:"pop the sausage out",label:"Sausage in the hole!",audio:"sausageInAHoleUrl",animate:Nv}]},ns=ye.smootherstep,Lv=new F(15.98,2.376,-83.78),sm=.55;function Fv({pivot:s,origin:e,movingMeshes:t}){if(!s)return;let n=t.map(a=>{let o=a.geometry.attributes.position,c=new Float32Array(o.count),l=new Float32Array(o.count);for(let h=0;h<o.count;h++){c[h]=o.getY(h);let u=o.getX(h)-e.x,f=o.getZ(h)-e.z;l[h]=3.2*sm*(u*u+f*f)}return{vertices:o,heights:c,drop:l}}),i=0;function r(a){if(i!==a){i=a;for(let{vertices:o,heights:c,drop:l}of n){for(let h=0;h<o.count;h++)o.setY(h,c[h]-a*l[h]);o.needsUpdate=!0}}}return{draw(a,o){let c=Math.min(1,o/.85);return s.position.lerpVectors(e,Lv,c),s.position.y+=1.2*c*(1-c),s.scale.setScalar(ye.lerp(1,sm,ns(c,0,1))),r(ns(c,.78,1)),s.rotation.y=.55*Math.sin(Math.PI*c),c===1},finish(){r(0),s.position.copy(e),s.scale.setScalar(1),s.rotation.y=0}}}function Uv({node:s}){let e=s.getObjectByName("Knit"),t=e.position.y,n=e.rotation.z,i=s.parent.getObjectByName("Sleeve shadow");return{draw(r){let a=ns(r,.03,.26)-ns(r,.84,1),o=ns(r,.61,.76)-ns(r,.8,.9);e.position.y=t+.2*a+.05*Math.sin(Math.PI*a)-.044*o,i.material.opacity=1-.8*a,e.rotation.x=.52*o,e.rotation.y=2*Math.PI*ns(r,.25,.55),e.rotation.z=n*(1-a)+.18*Math.sin(5*Math.PI*r)*a},finish(){e.position.y=t,e.rotation.set(0,0,n),i.material.opacity=1}}}function Nv({node:s}){let e=s.getObjectByName("Sausage"),t=e.position.y;return{draw(n,i){let r=Number.isFinite(i)?i:2.59,a=ye.clamp((r-1.68)/.76,0,1),o=(c,l)=>Math.max(0,1-((r-c)/l)**2);e.position.y=t+1.56*a*(1-a)+.052*o(2.59,.15)+.075*o(4.07,.18)+.095*o(5.17,.2)+.14*o(6.58,.24),e.rotation.x=2*Math.PI*ns(a,.16,.84)},finish(){e.position.y=t,e.rotation.x=0}}}var am={prefix:"French Alliums \xB7 ",props:[{name:"Onion",movingPart:"Onion",action:"pronounce onion",audio:"onyoUrl",label:"ONYO!",animate:kv}]},of=ye.smootherstep,Ov=[1.29,1.84,3.61,4.07,4.78,6.05,7.12,7.78,9.42,10.27,10.99,12.95,15.01,16.02,16.74,17.8,19,19.71,20.55,21.29,22,22.65,23.07,23.81,24.21,24.75];function kv({pivot:s,origin:e},t){let n=new Le;return n.position.copy(e),n.rotation.y=ye.degToRad(104),t.add(n),[7,6,5,4,3,1].forEach((r,a)=>{for(let o=0;o<r;o++){let c=s.clone(),l=(o-(r-1)/2)*.089;c.position.set(l,a*.074+(r===1?.016:0),.152),c.rotation.y=n.children.length*2.4,n.add(c)}}),{draw(r,a){n.children.forEach((o,c)=>{let l=a-Ov[c];if(o.visible=l>=0,!o.visible)return;let h=of(l,0,.135),u=of(l,.135,.29);o.scale.setScalar(.43*(1.18*h-.18*u)),o.rotation.z=(c%2?1:-1)*.4*(1-u)}),n.scale.setScalar(1-of(r,.978,1))},finish(){n.removeFromParent()}}}var Kt=ye.smootherstep,Bv=3.351,om=[0,0,0,0,0,0,1,1,2,7,9,7,6,9,7,2,7,7,5,6,4,3,3,1,1,1,0,1,2,2,5,7,6,8,9,8,9,9,7,6,5,3,2,2,1,1,1,1];function cm(s,e,t){let n=new Le;s.getCenter(n.position),n.position.add(new F(-.051,.064,-.099));let i=t.position.distanceTo(n.position);n.scale.setScalar(t.aspect<1?Math.min(.87,.36*i):.87),n.rotation.y=Math.atan2(t.position.x-n.position.x,t.position.z-n.position.z),e.add(n);let r=new wt(1,16,12),a=r.attributes.normal,o=[];for(let D=0;D<a.count;D++){let M=.68+.28*a.getY(D)-.14*a.getX(D)+.1*a.getZ(D);o.push(M,M,M)}r.setAttribute("color",new qe(o,3));let c=new Map;function l(D,M,y,S,A,R,C,P,B=0){c.has(M)||c.set(M,new Ze({color:M,vertexColors:!0}));let U=new He(r,c.get(M));return U.position.set(y,S,A),U.scale.set(R,C,P),U.rotation.z=B,D.add(U),U}function h(D,M,y,S){let A=new Le;return A.position.set(M,y,S),D.add(A),A}let u=16760713,f=3744042,d=16776173,m=14233399,x=h(n,0,0,0),g=h(x,0,.03,0),p=h(x,0,.16,0);p.name="Waist";let _=h(p,0,.3,0);l(p,1205327,0,.083,0,.099,.13,.08),l(p,d,0,.153,.055,.045,.064,.024),l(_,u,0,0,0,.13,.135,.117),l(_,f,0,.06,-.034,.142,.113,.115),l(_,f,-.043,.13,.058,.115,.055,.074,.27),l(_,f,.083,.113,.054,.067,.042,.052,-.6),l(_,16160360,0,-.014,.112,.027,.02,.025);let b=h(_,0,-.069,.102);b.name="Mouth",b.rotation.x=.53,l(b,4200234,0,0,0,.041,.035,.011),l(b,16742528,0,-.018,.007,.023,.012,.005),l(b,d,0,.019,.007,.029,.008,.005);let v=[];for(let D of[-1,1]){l(g,2502729,D*.036,.075,0,.034,.092,.04),l(x,f,D*.026,.027,.006,.041,.028,.062),l(p,m,D*.032,.154,.087,.031,.024,.014,D*.3),l(_,u,D*.129,0,0,.026,.036,.02);let M=h(_,D*.051,.021,.1);l(M,d,0,0,0,.035,.044,.023);let y=h(M,0,.003,.02);l(y,f,0,0,0,.018,.025,.009),l(y,d,-.005,.009,.009,.006,.007,.003);let S=l(_,f,D*.054,.075,.105,.038,.009,.009);l(_,f,D*.03,-.035,.118,.037,.014,.012,D*.18);let A=h(p,D*.077,.127,0);l(A,d,0,-.041,0,.034,.065,.035);let R=h(A,0,-.089,0);l(R,d,0,-.033,0,.029,.057,.031),l(R,d,0,-.071,0,.034,.014,.036),l(R,u,0,-.101,0,.031,.039,.028),l(R,u,-D*.014,-.092,.022,.016,.023,.016),v.push({side:D,eye:M,pupil:y,brow:S,shoulder:A,elbow:R})}l(p,m,0,.154,.1,.016,.017,.014);for(let D=0;D<3;D++)l(p,16763740,0,.1-.035*D,.08,.008,.008,.005);let w=16774108,E=Array.from({length:20},()=>l(n,w,0,0,0,1,1,1)),T=c.get(w);return T.transparent=!0,T.depthWrite=!1,{draw(D){let M=Kt(D,0,.12),y=Kt(D,.865,.98);x.scale.setScalar(M-y);let S=D*Bv,A=Kt(S,.27,.73),R=Kt(S,1.18,1.52)-Kt(S,1.52,1.8),C=Kt(S,1.49,1.82),P=Kt(S,1.83,2.28),B=Kt(S,2.47,2.88),U=C-.34*P-.54*B,L=.54*(1-A)+.32*R-.13*(C-P);g.scale.y=1-L,p.position.y=.16-.13*L,p.rotation.set(.52*L-.24*U,-.32*A+.57*C,.13*A-.3*C+.12*P,"YXZ");let z=Kt(S,.66,.88)-Kt(S,.88,1.14),W=Kt(S,1.32,1.5),V=Kt(S,1.43,1.77),q=Kt(S,1.21,1.29)-Kt(S,1.29,1.37);_.rotation.set(-.13-.29*L+.15*R+.1*z+.075*U,.13*A+.26*V-.16*P-.2*B,-.17*A+.33*V-.23*P,"YXZ");for(let{side:de,eye:ue,pupil:Re,brow:Oe,shoulder:we,elbow:ie}of v)we.rotation.set(.22+.61*U,0,de*(.26+.37*R+.14*U)),ie.rotation.set(-.68+.32*U,0,-de*(.34+.36*R)),ue.scale.y=(.76+.21*U-.13*R)*(1-.93*q),Re.position.x=-.006*de-.005+.016*W-.009*B,Oe.position.y=.065+.004*U-.008*R-de*.008*(1-V),Oe.rotation.z=de*(.29-.14*U-.36*B);let j=S/.06,oe=Math.floor(j),be=ye.lerp(om[oe]??0,om[oe+1]??0,j-oe)/9,X=Kt(S,1.93,2.09)-Kt(S,2.55,2.78);b.scale.set(.93+.16*R-.39*X,.12+be*(.76+.31*X),1),b.rotation.z=.13*(A-V);let K=D>=.815,le=K?(D-.815)/.185:D/.205;T.opacity=.96*(1-Kt(le,.46,1)),E.forEach((de,ue)=>{if(de.visible=le<1,!de.visible)return;let Re=ue*2.4+le*.7,Oe=le*(.32+.07*(ue%4));de.position.set(Math.cos(Re)*Oe,(K?.17:.1)+le*(.26+.28*Math.sin(Re)),.14+.09*Math.sin(ue)),de.scale.setScalar((.09+.02*(ue%4))*Kt(le,0,.32)*(1-Kt(le,.55,1)))})},finish(){n.removeFromParent(),r.dispose();for(let D of c.values())D.dispose()}}}var lm={prefix:"Nino\u2019s \xB7 ",props:[{name:"Bell",action:"ring the bell",audio:"myNameIsNinoUrl",label:"My name\u2019s NINOOO!",animate:({bounds:s},e,t)=>cm(s,e,t)},{name:"Photos",movingPart:"Photos",action:"inspect the cleaning photos",label:"8:00\u20138:02 AM \xB7 An entire cleaning shift.",durationMs:3200,animate:zv}]};function zv({pivot:s,origin:e}){return{draw(t){let n=ye.smootherstep(Math.min(t,1-t),0,.16);s.position.y=e.y+.145*n,s.rotation.y=.12*Math.sin(t*4*Math.PI)*n},finish(){s.position.copy(e),s.rotation.y=0}}}var fm="Just One More Slice \xB7 ",Hv=ye.degToRad(12),uo=512,ho=3.3,kr=18.56,dm=.252,cf=1.052,Vv=1.01066,hm=.9846,Gv=new F(.686*.513,.985+.012*.513-cf,.22*.513),Qn=ye.smoothstep,um=s=>ye.clamp(s,0,1),Dl=[],Wv=Array.from({length:uo},(s,e)=>{let t=0;for(let r=e,a=.5;r;r>>=1,a*=.5)t+=(r&1)*a*Math.PI;let n=Dl.at(-1)??0;t+=Math.round((n-t)/Math.PI)*Math.PI,Dl.push(t);let i=e%2===0?1:-1;return new ht(Math.cos(t)*i,-Math.sin(t)*i,dm,0)}),qv=[[.1748,-.0312],[.1407,-.0989],[.0939,-.1487],[.0237,-.1715],[-.0505,-.165],[-.1143,-.1343],[-.1605,-.0754],[-.1722,-.0082],[-.1605,.0642],[-.1228,.1275],[-.0585,.1645],[.0115,.1768],[.0839,.1512],[.1335,.1041],[.1726,.0399],[.0771,.0523],[.0919,-.0162],[.0515,-.0736],[-.0184,-.0909],[-.0769,-.0512],[-.0947,.0159],[-.0514,.0734],[.0194,.0955],[.0028,.0019]],Xv=`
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
`,jv=`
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
`;function Kv(s){if(s<=ho)return 0;if(s>=kr)return uo;let e=(s-ho)/(kr-ho);return 22*e+19*e*e+(uo-41)*Math.expm1(7*e)/Math.expm1(7)}function Yv(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function Jv(s){let e=new Le;e.visible=!1,s.add(e);let t=Math.PI*2,n=512,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=U=>U[Math.floor(i()*U.length)],a=(U,L)=>.012+.54*L+U*47%127*5e-4,o=[],c=[16762468,16768375,16572569,16757603,16765026,16095064],l=[13328681,15771492,10765598,15566922,16693092],h=[11936526,14038553,10099208,13118226],u=[...c,...l,...h,5341216],f=(U,L,z,W,V,q,j,oe,be,X)=>{let K=U==="red"?1.054:1.021+i()*.022;o.push({kind:U,x:L,z,y:K,birth:W,w:q,h:j,d:oe,angle:be,flight:X,spin:(i()-.5)*8,tint:new Ae(V),turn:(i()<.5?1:-1)*t*(1+Math.floor(i()*2)),bounce:.04+i()*.088})};for(let U=0;U<128;U++)for(let L=0;L<30;L++){let z=(U+i())*t/128,W=.246*Math.sqrt((L+i())/30),V=L%4===0,q=W>.211,j=V?.003+.009*i():.01+.013*i(),oe=r(V?u:q||i()<.22?l:c),be=V?1.25:1.05+i()*.82,X=V?.22+.392*i():.205+.24*i();f("crumb",Math.cos(z)*W,Math.sin(z)*W,a(U,W)+.015*i(),oe,j*be,j*(.64+.41*i()),j*(.72+.42*i()),-z,X)}for(let[U,L]of qv){let z=Math.atan2(L,U),W=Math.hypot(U,L),V=a(Math.floor((z+t)%t*128/t),W);for(let q=0;q<3;q++){let j=-z+q*t/3;f("red",U+.0149*Math.cos(j),L-.0149*Math.sin(j),V,r(h),.054,.006,.054,j,.38+i()*.18)}}let d=new Xn;d.moveTo(0,0),d.lineTo(.25,-.433),d.absarc(0,0,.5,-Math.PI/3,Math.PI/3,!1),d.closePath();let m=new Ti(d,{depth:1,bevelEnabled:!1,curveSegments:8});m.translate(-.276,0,-.5).rotateX(-Math.PI/2);let x=new Pa(.55,0),g=U=>{let L=new F,z=new F,W=new F,V=U.attributes.position,q=0;for(let j=0;j<V.count;j+=3)L.fromBufferAttribute(V,j),z.fromBufferAttribute(V,j+1),W.fromBufferAttribute(V,j+2),q+=L.dot(z.cross(W));return Math.abs(q)/6},p=.00712957,_={red:g(m),crumb:g(x)},b=U=>o.reduce((L,z)=>L+(z.kind===U?_[U]*z.w*z.h*z.d:0),0),v=Math.cbrt((p-b("red"))/b("crumb"));for(let U of o)U.kind==="crumb"&&(U.w*=v,U.h*=v,U.d*=v),U.radius=Math.cbrt(_[U.kind]*U.w*U.h*U.d*3/(4*Math.PI)),U.half=U.kind==="red"?U.h*.5:U.h*.468;let w=new Map,E=(U,L)=>Math.floor(U/.04)+64*Math.floor(L/.04),T=[-65,-64,-63,-1,0,1,63,64,65],D=(U,L,z,W)=>{let V=W+z.half,q=E(U,L);for(let j of T){let oe=w.get(q+j);if(oe)for(let be of oe){let X=(z.radius+be.radius)*.99,K=(be.ex-U)**2+(be.ez-L)**2;if(K<X*X){let le=be.base+(be.half+z.half)*Math.sqrt(1-K/(X*X));le>V&&(V=le)}}}return V};o.sort((U,L)=>U.birth+U.flight-(L.birth+L.flight));for(let U of o){let L=U.w<.013,z=Math.atan2(U.z,U.x),W=.72+.35*Math.cos(3*z-.6)+.28*Math.sin(5*z),V=i()<W*(L?.49:U.kind==="red"?.18:.094),q=1/0,j=z+(i()-.5)*(V?.68:2.4),oe=V?.297+i()*.187:(.218+.018*Math.cos(3*j+.2)+.009*Math.sin(5*j))*i()**.69;for(let X=0;X<9;X++){let K=j+(X?(i()-.5)*.7:0),le=oe+(X?(i()-.5)*.09:0),de=le*Math.cos(K),ue=le*Math.sin(K);if(V){let ie=Math.min(.393/Math.max(.001,-Math.cos(K)),.52/Math.max(.001,Math.cos(K)),.36/Math.max(.001,-Math.sin(K)),.329/Math.max(.001,Math.sin(K))),N=.295+i()*(Math.min(ie,.49)-.295);if(de=Math.cos(K)*N,ue=Math.sin(K)*N,de>.296&&ue>-.14&&ue<.16)continue}else if(le>.249)continue;let Re=V?hm:Vv,Oe=D(de,ue,U,Re),we=Oe+Math.abs(le-oe)*.21+Math.abs(K-j)*.014;we<q&&(q=we,U.ex=de,U.ez=ue,U.ground=Re,U.base=Oe)}Number.isFinite(q)||(U.ex=.29+i()*.075,U.ez=.19+i()*.1,U.ground=hm,U.base=D(U.ex,U.ez,U,U.ground));let be=E(U.ex,U.ez);w.has(be)||w.set(be,[]),w.get(be).push(U)}for(let U of o){let L=0,z=E(U.ex,U.ez);for(let W of T)for(let V of w.get(z+W)||[])V.base>U.base&&(V.ex-U.ex)**2+(V.ez-U.ez)**2<45e-5&&(L+=V.radius);U.shade=.98-.55*Qn(L,0,.067)}let M=[],y={red:m,crumb:x},S=[m,x];for(let[U,L]of Object.entries(y)){let z=o.filter(q=>q.kind===U),W=new Ze({toneMapped:!1});S.push(W);let V=new ut(L,W,z.length);V.instanceMatrix.setUsage(Wt),V.frustumCulled=!1,z.forEach((q,j)=>V.setColorAt(j,q.tint)),M.push({mesh:V,items:z}),e.add(V)}let A=new un(.5,8).rotateX(-Math.PI/2),R=new Ze({color:7353109,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1});S.push(A,R);let C=new ut(A,R,o.length);C.frustumCulled=!1,C.instanceMatrix.setUsage(Wt),e.add(C);let P=new st,B=new Ae;return{update(U){if(e.visible=U>0,!e.visible)return;let L=0;for(let{mesh:z,items:W}of M){let V=0;for(let q of W){let j=U-q.birth;if(j<0)continue;let oe=um(j/q.flight),be=um((j-q.flight)/q.bounce),X=oe*.975+.025*(1-(1-be)**2),K=q.x+(q.ex-q.x)*X,le=q.z+(q.ez-q.z)*X,de=oe<1?q.y+(q.base-q.y)*oe+4.905*j*(q.flight-j):q.base+4.905*q.bounce*q.bounce*be*(1-be);if(P.position.set(K,de,le),P.rotation.set(q.turn*oe,q.angle+q.spin*(oe+.12*be),Math.sin(Math.PI*oe)*q.spin,"YXZ"),P.scale.set(q.w,q.h,q.d),P.updateMatrix(),z.setMatrixAt(V,P.matrix),z.setColorAt(V,B.copy(q.tint).multiplyScalar(1+(q.shade-1)*Qn(oe,.82,1))),V++,de-q.ground<.06){let ue=1.14*(1-Qn(de-q.ground,.012,.06));P.position.set(K,q.ground+45e-5,le),P.rotation.set(0,q.angle+q.spin*(oe+.12*be),0),P.scale.set(q.w*ue*(q.kind==="red"?.6:1),1,q.d*ue),P.updateMatrix(),C.setMatrixAt(L++,P.matrix)}}z.count=V,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0)}C.count=L,C.instanceMatrix.needsUpdate=!0},dispose(){e.removeFromParent();for(let U of S)U.dispose()}}}function Zv(s,e){let t=s.node,n=Yv(e,fm+"Cutter"),i=new dt().setFromObject(t),r=i.getCenter(new F),a=i.max.y-cf,o=new Le;o.position.set(r.x,a,r.z),o.rotation.y=Hv,e.add(o),o.updateMatrixWorld(!0);let c=new F(0,cf,0),l=c.clone().add(Gv),h=o.matrixWorld.clone().invert(),u={breakup:{value:0},passCount:{value:0},activePass:{value:new ht},shopInverse:{value:h}},f=[],d=[];t.traverse(M=>{if(!M.isMesh)return;f.push([M,M.material]);let y=M.material.clone();y.onBeforeCompile=S=>{Object.assign(S.uniforms,u),S.vertexShader=`uniform mat4 shopInverse;
varying vec3 pizzaPoint;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
pizzaPoint = (shopInverse * modelMatrix * vec4(transformed, 1.0)).xyz;`),S.fragmentShader=Xv+`varying vec3 pizzaPoint;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if (brokenAway(pizzaPoint)) discard;
`+jv)},y.customProgramCacheKey=()=>"just-one-more-slice-512-v1",y.needsUpdate=!0,M.material=y,d.push(y)});let m=new Le,x=new Le;m.position.copy(l),o.add(m),m.add(x),o.updateMatrixWorld(!0);let g=n?.parent,p=n?.matrix.clone(),_=[],b=[],v=[],w=[...d];if(n){x.attach(n),n.traverse(M=>{if(!M.isMesh)return;b.push([M,M.material]);let y=M.material.clone();y.transparent=!0,M.material=y,M.renderOrder=20,_.push(y),w.push(y)});for(let M=1;M<=16;M++){let y=m.clone(!0),S=[];y.visible=!1,y.traverse(A=>{if(!A.isMesh)return;let R=new Ze({color:A.material.color??16777215,vertexColors:!!A.geometry?.attributes?.color,transparent:!0,depthWrite:!1,toneMapped:!1});A.material=R,A.renderOrder=18-M,S.push(R),w.push(R)}),o.add(y),v.push({copy:y,mats:S,lag:.016*(M/16)**1.2,alpha:.12*(1-M/20)})}}let E=Jv(o),T=new F;function D(M,y,S){let A=Kv(M),R=Math.floor(A),C=A-R,P=Dl[Math.max(0,R-1)],B=Dl[Math.min(R,uo-1)],U=Qn(C,0,.31),L=P+(B-P)*U,z=Qn(C,R===0?0:.31,1),W=R%2===0?1:-1,V=Qn(M,2.48,ho),q=Qn(M,18.72,19.52),j=V*(1-q),oe=.119*(Math.sin(V*Math.PI)+Math.sin(q*Math.PI)),be=Math.abs(1-2*z),X=.037-.012*Qn(be,.93,1),K=R===0?0:.064*Math.sin(Math.PI*U);return y.position.copy(l).lerp(c,j),y.position.y+=j*(X+K)+oe,y.rotation.y=L-q*Math.atan2(Math.sin(L),Math.cos(L)),S.rotation.x=Math.PI*.5*j,S.position.x=dm*W*(1-2*z)*j,A}return{draw(M,y){let S=Number.isFinite(y)?y:M>=.65?kr+1.5:0,A=Math.max(0,S-kr);u.breakup.value=A,E.update(A);let R=D(S,m,x),C=Math.floor(R),P=1-Qn(S,kr,kr+.02),B=Qn(S,6,13)*P,U=Qn(S,13,17)*P;for(let z of _)z.opacity=1-.5*U;for(let{copy:z,mats:W,lag:V,alpha:q}of v)if(z.visible=B>0,!!z.visible){D(S-V,z,z.children[0]);for(let j of W)j.opacity=B*q*(1+.35*U)}let L=C<uo&&S>=ho&&(C===0||R-C>=.31);if(u.passCount.value=C+(L?1:0),u.activePass.value.set(0,0,0,L?1:0),L){o.updateMatrixWorld(!0),x.getWorldPosition(T).applyMatrix4(h);let z=Wv[C];u.activePass.value.set(z.x,z.y,T.x*z.x+T.z*z.y,1)}return!Number.isFinite(y)},finish(){for(let[M,y]of f)M.material=y,y.needsUpdate=!0;for(let[M,y]of b)M.material=y,M.renderOrder=0;n&&g&&(g.add(n),n.matrix.copy(p),n.matrix.decompose(n.position,n.quaternion,n.scale)),E.dispose(),o.removeFromParent();for(let M of w)M.dispose()}}}var pm={prefix:fm,props:[{name:"Pizza",action:"slice the pizza",audio:"justOneMoreSliceUrl",label:"Just one more slice!",animate:Zv}]};var $v={"ham-cheese":rm,"french-alliums":am,ninos:lm,"just-one-more-slice":pm},mm=3.5;function gm(s,e){let t;return s.traverse(n=>{n.userData.name===e&&(t=n)}),t}function Ll(s){let e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function Qv(s,e,t){let n=new Le;return n.position.copy(t),s.add(n),n.attach(e),n}function xm(s,[e,t],n,i,r,a){let o=$v[s];if(!o||!i.surface)return;let{prefix:c,props:l}=o,{tour:h}=i,u=h.querySelector("#explore-reaction-status");o.install?.(t);let f=Ll(t);e.traverse(b=>{b.userData.name?.startsWith(c)&&f.push(...Ll(b))});let d=[];for(let b of l){let v=gm(t,c+b.name);if(!v||b.audio&&!h.dataset[b.audio])continue;let w=new dt().setFromObject(v),E={...b,node:v,bounds:w,meshes:Ll(v)};if(b.movingPart){let T=b.movingPart===b.name?v:gm(t,c+b.movingPart);if(T){let D=T===v?w:new dt().setFromObject(T);E.origin=D.getCenter(new F),E.origin.y=D.min.y,E.pivot=Qv(t,T,E.origin),E.movingMeshes=T===v?E.meshes:Ll(T),T!==v&&(E.meshes.push(...E.movingMeshes),E.bounds.union(D))}}d.push(E)}if(!d.length)return;let m=!1,x;function g(b,v){if(x||!m||document.hidden||!t.visible||!d.some(E=>E.bounds.distanceToPoint(n.position)<=mm)||(b.setFromCamera(v,n),!d.some(E=>b.ray.intersectsBox(E.bounds))))return;b.far=mm;let w=b.intersectObjects(f,!1)[0];if(w)return d.find(E=>E.meshes.includes(w.object))}function p(){if(!x)return;let{animation:b,audio:v,frame:w,timer:E}=x;x=null,w!=null&&cancelAnimationFrame(w),E!=null&&clearTimeout(E),v&&(v.onerror=v.onended=v.onplaying=null,v.pause(),v.removeAttribute("src"),v.load()),u&&(u.textContent=""),b?.finish(),t.updateMatrixWorld(),i.cancel(),i.refresh(!1),a()}function _(b){if(x)return;let v={};x=v;let w=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function E(){if(x!==v||v.started)return;v.started=!0,u&&(u.textContent=b.label);let D=b.animate(b,t,n);if(v.animation=D,!D)return;if(w){D.draw(.65,1/0),a();return}let M=performance.now();function y(){if(v!==x)return;let{audio:S}=v,A=S?S.currentTime/(S.duration||1):(performance.now()-M)/b.durationMs,R=D.draw(Math.min(A,1),S?.currentTime);a(),v.frame=R?null:requestAnimationFrame(y)}y()}if(!b.audio){v.timer=setTimeout(p,b.durationMs),E();return}let T=new Audio;v.audio=T,T.volume=.35,T.onplaying=E,T.onended=p,T.onerror=()=>{x===v&&p()},T.src=h.dataset[b.audio],T.play().catch(T.onerror)}return i.register(g,_),document.addEventListener("visibilitychange",()=>{document.hidden&&p()},{signal:r}),r.addEventListener("abort",p,{once:!0}),{update(b){let v=(b?.[0]??0)>=.999&&d.some(w=>w.bounds.distanceToPoint(n.position)<=6);v!==m&&(m=v,v||p())}}}var lf=3.5,hf=.13,uf=new dt(new F(19.22,.69,75.86),new F(20.55,.97,76.44));function eM(s,e){let{index:t,attributes:{position:n}}=s.geometry,i=Array.from({length:n.count},(c,l)=>l);function r(c){for(;i[c]!==c;)c=i[c];return c}for(let c=0;c<t.count;c+=3){let l=r(t.getX(c));i[r(t.getX(c+1))]=l,i[r(t.getX(c+2))]=l}let a=new Map,o=new F;for(let c=0;c<n.count;c++){let l=r(c);a.has(l)||a.set(l,new dt),a.get(l).expandByPoint(o.fromBufferAttribute(n,c).applyMatrix4(s.matrixWorld))}return Array.from(a.values(),c=>{let l=c.getCenter(new F),h=c.max.y-c.min.y,u=c.clone().expandByScalar(.002);return u.min.y-=h*.35,u.max.y+=h*.94,{center:l,action:"find the lamb sauce",meshes:e,regions:[u]}})}function bm(s,e,t,n){let{tour:i,surface:r}=t,a=i?.dataset.lambSauceUrl;if(!r||!a)return;let o=[],c=[],l={action:"check the order",meshes:[],regions:[uf]},h;for(let w of s)w.traverse(E=>{let T=E.userData.name;!E.isMesh||!T?.startsWith("The Sauce \xB7 ")||(T==="The Sauce \xB7 Printed labels"&&(h=E),(T==="The Sauce \xB7 Printed labels"||T==="The Sauce \xB7 House sauce")&&c.push(E),T==="The Sauce \xB7 Service plates"&&l.meshes.push(E),E.userData.walkable&&o.push(E))});if(!h)return;let u=new F,f=new dt().setFromObject(h).union(uf),d=eM(h,c),m,x=!1,g=null,p=0;function _(w,E){if(!x||g||performance.now()<p||document.hidden||f.distanceToPoint(e.position)>lf)return!1;w.setFromCamera(E,e);let T=w.ray,D=T.intersectBox(uf,u)?u.distanceTo(e.position):1/0,M=l,y=1/0;for(let S of d){let A=S.center.distanceTo(e.position);if(A>lf||A>D+hf)continue;let R=T.distanceSqToPoint(S.center);R>hf**2||Math.abs(A-D)<hf&&R>=y||(D=A,y=R,M=S)}if(D>lf)return!1;if(w.far=D-.05,!w.intersectObjects(o,!1).length)return M}function b(){if(t.cancel(),!g)return;let w=g;g=null,w.onended=w.onerror=null,w.pause(),w.removeAttribute("src"),w.load(),t.refresh(),x&&!n.aborted&&p>performance.now()&&(m=setTimeout(()=>t.refresh(),p-performance.now()+1))}function v(){if(g||performance.now()<p)return;clearTimeout(m);let w=new Audio;g=w,w.volume=.35,w.onended=b;let E=()=>{g===w&&b()};w.onerror=E,w.src=a,w.play().then(()=>{g===w&&(p=performance.now()+3e3)},E)}return t.register(_,v),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},{signal:n}),n.addEventListener("abort",()=>{clearTimeout(m),b()},{once:!0}),{update(w){let E=(w?.[0]??0)>=.999;!E&&x&&clearTimeout(m),x=E,!E&&g&&b()}}}function tM(s,e,t){let{position:[n,,i],yaw:r,halfSize:[a,o]}=s.walk.stops[e],{id:c}=s.stops[e],{door:l,entry:h}=t.userData,u=Math.sign(l),f=Math.cos(r),d=Math.sin(r),m=t.getObjectByName(c+"-walls"),x=t.getObjectByName(c+"-roof");for(let g of t.children)g.material.toneMapped=!1;return{root:t,update(g,p,_){let b={library:.34,bedroom:.32,bakery:.24,"corporate-office":.065}[c]??.12,v=e===0&&p>0?p/.58:Math.abs(g-e)/b,w=ye.smoothstep(v,.13,.64),E=ye.smoothstep(v,.56,.98);m.scale.y=ye.lerp(w,1,_),m.visible=m.scale.y>0,x.scale.setScalar(ye.lerp(E,1,_)),x.visible=x.scale.x>0},blocks(g,p,_){let b=(g-n)*f-(p-i)*d,v=(g-n)*d+(p-i)*f,w=_+.16;return Math.abs(b-u*a)<w&&Math.abs(v)<o+w||Math.abs(v-o)<w&&Math.abs(b-l)>h-w&&Math.abs(b)<a+w}}}function _m(s,e,t){let n=t.children.map(i=>{let r=s.stops.findIndex(a=>a.id===i.name);return tM(s,r,i)});return{root:t,update(i,r,a){for(let o of n)o.update(i,r,a)},gap(i,r,a,o,c){return n.some(l=>l.blocks(i,r,c))?null:e.gap(i,r,a,o,c)}}}var nM={id:"stock-pot",minX:85.75,maxX:94.375,minZ:-45.5,maxZ:-33,foundation:1.095},Fl=[{id:"unmelted",minX:-25.25,maxX:-12,minZ:25,maxZ:33.25},{id:"chilli-jam",minX:25.75,maxX:34.25,minZ:19.5,maxZ:29},nM,{id:"sauce",minX:11.75,maxX:28.25,minZ:60,maxZ:90,floors:[{minX:18.25,maxX:21.75,minZ:61.5,maxZ:63.75,level:-.62},{minX:17.36,maxX:22.64,minZ:63.75,maxZ:66.4,level:-.38},{minX:13,maxX:27,minZ:66.4,maxZ:87.2,level:-.365}]},{id:"ham-cheese",minX:10.75,maxX:20,minZ:-89.25,maxZ:-79.5},{id:"french-alliums",minX:38.75,maxX:48.75,minZ:-8.75,maxZ:.25},{id:"ninos",minX:34.75,maxX:46.75,minZ:49.75,maxZ:62},{id:"just-one-more-slice",minX:70.5,maxX:83,minZ:-57.25,maxZ:-43.25}];function ym(s,e,t){let n=Fl.filter(l=>s?.[l.id]).map(l=>({bounds:l,root:null,loading:!1,retryAt:0,distance:1/0})),i=!1,r=!1,a=null;function o(){i&&a===null&&n.some(l=>!l.root&&!l.loading&&!l.retryAt)&&(a=setTimeout(()=>{a=null,c()},300))}function c(){if(!i)return;let l=n.filter(m=>m.loading).length,h=n[0],u=r&&h?.distance<25&&!h.root&&!h.loading;if(l>=(u?2:1))return;let f=n.find(m=>!m.root&&!m.loading&&!m.retryAt);if(!f||l&&f!==h)return;let{id:d}=f.bounds;f.loading=!0,e(s[d],!u,d).then(m=>{f.root=m,m.visible=f.distance<50,i&&m.visible&&t()},m=>{m.name==="AbortError"&&!i||(f.retryAt=performance.now()+15e3,console.warn("Could not load interior",d,m))}).finally(()=>{f.loading=!1,o()})}return{update({x:l,z:h},u){r=u;for(let f of n){let{minX:d,maxX:m,minZ:x,maxZ:g}=f.bounds;f.distance=Math.hypot(Math.max(d-l,l-m,0),Math.max(x-h,h-g,0)),f.root&&(f.root.visible=f.distance<50),r&&f.distance<50&&f.retryAt&&performance.now()>=f.retryAt&&(f.retryAt=0)}return n.sort((f,d)=>f.distance-d.distance),i||(i=!0,o()),r&&n[0]?.distance<50&&c(),n.some(f=>f.loading&&f.distance<50)},pause(){i=!1,clearTimeout(a),a=null}}}var Mm=1.65,vm=([s,,e])=>new pe(s,e);function iM(s,e=pl(s.walk.outline)){let t=s.walk.entrances.map(({threshold:i,end:r,width:a,depth:o},c)=>{let l=vm(r),h=l.clone().sub(vm(i)).normalize(),u=new pe(h.y,-h.x),f=l.clone().addScaledVector(h,.1-o/2),{position:d,yaw:m,halfSize:x,scale:g,width:p}=s.walk.stops[c];return{center:f,normal:h,tangent:u,width:a,depth:o,level:r[1]-.015,position:d,cos:Math.cos(m),sin:Math.sin(m),halfSize:x,scale:g,roomWidth:p,roomLevel:i[1]}});function n(i,r){let a=Ja(s.walk,i,r),o=a+.19;for(let{center:f,tangent:d,normal:m,width:x,depth:g,level:p}of t){let _=i-f.x,b=r-f.y,v=Math.abs(_*d.x+b*d.y)-x/2,w=Math.abs(_*m.x+b*m.y)-g/2,E=Math.hypot(Math.max(0,v),Math.max(0,w));o=ye.lerp(p,o,ye.smoothstep(E,0,2))}let c=1;for(let{position:f,cos:d,sin:m,halfSize:x,roomLevel:g,scale:p,roomWidth:_}of t){let b=i-f[0],v=r-f[2],w=Math.max(0,Math.abs(d*b-m*v)-x[0]),E=Math.max(0,Math.abs(m*b+d*v)-x[1]),T=Math.hypot(w,E),D=1-ye.smoothstep(T,0,_);c=Math.max(c,1+(p-1)*D),T<1.5&&(o=ye.lerp(g,o,ye.smoothstep(T,0,1.5)))}let l=1/0,h=a;for(let{minX:f,maxX:d,minZ:m,maxZ:x,foundation:g,floors:p}of Fl){let _=Math.hypot(Math.max(f-i,i-d,0),Math.max(m-r,r-x,0));if(l=Math.min(l,_),!_&&g!=null&&(h=Math.max(h,g)),!_&&p)for(let b of p)i>=b.minX&&i<=b.maxX&&r>=b.minZ&&r<=b.maxZ&&(h=Math.max(h,b.level))}return c=ye.lerp(1,c,ye.smoothstep(l,0,4)),{floor:ye.lerp(h,o,ye.smoothstep(l,0,1)),eyeHeight:Mm*c}}return{constrain:(i,r)=>e.constrain(i,r,ts),sample:n}}function Em(s,e,t){let n=iM(s,e),i=$p(n,t,s.stops.map(c=>c.pose.eye)),r=null,a=0,o=0;return(c,l)=>{if(!l?.length){r=null,o=0;return}if(c.rotation.reorder("YXZ"),!r){if(r=i.spawn(c.position.x,c.position.z),!r)return;a=c.rotation.y}let[h,u,f,d,m,x=0,g=0,p=0,_=0]=l,b=a+u,v=Math.sin(b),w=Math.cos(b),{x:E,z:T}=r,{x:D,z:M,feet:y,height:S}=i.move(r,E+d*w-m*v,T-d*v-m*w,x,_);if(p===0)o=0;else if(g>0){let C=Math.hypot(D-E,M-T);o=(o+C/g)%1}let{eyeHeight:A}=n.sample(D,M),R=Math.sin(2*Math.PI*o)*p*(A/Mm);c.position.lerp(new F(D,y+S-Za+R,M),h),c.rotation.y+=h*Math.atan2(Math.sin(b-c.rotation.y),Math.cos(b-c.rotation.y)),c.rotation.x=ye.lerp(c.rotation.x,f,h),c.fov=ye.lerp(c.fov,65,h),c.view.offsetX*=1-h,c.view.offsetY*=1-h,c.updateProjectionMatrix(),c.updateMatrixWorld(!0)}}function Sm(s){let e=new Set,t=new Set,n=new Set,i=new Set;s.traverse(r=>{if(r.isMesh){e.add(r.geometry),r.skeleton&&i.add(r.skeleton);for(let a of Array.isArray(r.material)?r.material:[r.material])t.add(a),Object.values(a).forEach(o=>{o?.isTexture&&n.add(o)})}}),i.forEach(r=>r.dispose()),n.forEach(r=>{r.dispose(),r.source?.data?.close?.()}),t.forEach(r=>r.dispose()),e.forEach(r=>r.dispose())}function sM(s,e,t){let n=new Is().setMeshoptDecoder(Ya),i=new Bt(60,1,.08,650),r=new In,a=new Set,o,c,l=!1;async function h(m){let x=await fetch(m,{signal:AbortSignal.any([t,AbortSignal.timeout(6e4)])});if(!x.ok)throw Error("Chapter asset unavailable");return x}async function u(m){let x=Number(m.closest("article").dataset.panel),g=e[x],p=await(await h(g)).arrayBuffer();if(t.aborted)return;let{scene:_}=await n.parseAsync(p,new URL(".",new URL(g,document.baseURI)).href);try{if(t.aborted)return;_.traverse(E=>{if(E.isMesh)for(let T of[].concat(E.material))(T.isMeshBasicMaterial||T.transmission>0)&&(T.toneMapped=!1),ul(T)}),r.add(_);let b=Math.min(960,Math.ceil(m.clientWidth*(devicePixelRatio||1))),v=Math.round(b*945/1080);o.setSize(b,v,!1),dl(i,c,x,b,v,[0,0,b,v]),o.render(r,i);let w=document.createElement("canvas");w.width=b,w.height=v,w.setAttribute("aria-hidden","true"),w.getContext("2d").drawImage(o.domElement,0,0),m.append(w)}finally{r.remove(_),Sm(_)}}async function f(){if(!(l||document.hidden||!a.size||t.aborted)){l=!0;try{if(!o){if(c=await(await h(s.dataset.villageLayoutUrl)).json(),t.aborted)return;o=new Ar({alpha:!0,antialias:!0,logarithmicDepthBuffer:!0}),o.toneMapping=br;let m=c.lighting;o.toneMappingExposure=2**m.exposure,r.add(new bs(new Ae(...m.sky_color),"#869956",m.sky_strength));let x=new Ii(new Ae(...m.sun_color),m.sun_energy);x.position.fromArray(m.sun_direction_y_up),r.add(x)}for(;a.size&&!document.hidden&&!t.aborted;){let[m]=a;a.delete(m),d.unobserve(m);try{await u(m)}catch(x){t.aborted||console.warn("Using chapter poster",x)}}}catch(m){d.disconnect(),t.aborted||console.warn("Using About chapter posters",m)}finally{l=!1}}}let d=new IntersectionObserver(m=>{for(let{target:x,isIntersecting:g}of m)g?a.add(x):a.delete(x);f()},{rootMargin:"100px"});s.querySelectorAll(".story-panel figure").forEach(m=>d.observe(m)),document.addEventListener("visibilitychange",f,{signal:t}),t.addEventListener("abort",()=>{d.disconnect(),a.clear(),o?.dispose(),o?.forceContextLoss(),s.querySelectorAll(".story-panel figure canvas").forEach(m=>m.remove())},{once:!0})}function rw(s,e){let t=new Ar({canvas:s,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});t.outputColorSpace=Lt,t.toneMapping=br,t.shadowMap.enabled=!1,t.transmissionResolutionScale=1,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=new Bt(60,1,.08,650),i=new In;i.background=new Ae("#c6e0ed"),i.fog=new ha("#c6e0ed",100,300);let r=new He(new wt(480,24,12),new St({side:Vt,depthWrite:!1,toneMapped:!1,uniforms:{top:{value:new Ae("#70b6e1")},bottom:{value:new Ae("#e4edcf")}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 bottom;void main(){float h=smoothstep(-.05,.65,normalize(v).y);gl_FragColor=vec4(mix(bottom,top,h),1.);
#include <colorspace_fragment>
}`}));i.add(r);let a=!1,o=null,c=null,l=zp(t),h=new Set,u=new Set,f=new Map,d=new Set,m=()=>{s.dataset.loadedModels=String(f.size),s.dataset.previewModels=String(d.size),s.dispatchEvent(new Event("villageassetready"))};async function x(N,Y=!1,ne="auto"){if(a)throw new DOMException("Disposed","AbortError");let Z=new AbortController;h.add(Z);let ee=setTimeout(()=>Z.abort(),6e4);try{let ge=await fetch(N,{signal:Z.signal,priority:ne});if(!ge.ok)throw Error("Village asset unavailable");return await(Y?ge.json():ge.arrayBuffer())}finally{clearTimeout(ee),h.delete(Z)}}let g=new Is().setMeshoptDecoder(Ya);function p(N){let Y=new Set,ne=new Set,Z=new Set;N.traverse(ee=>{ee.isInstancedMesh&&ee.dispose(),ee.geometry&&Y.add(ee.geometry);for(let ge of ee.material?Array.isArray(ee.material)?ee.material:[ee.material]:[]){ne.add(ge);for(let he of Object.values(ge))he?.isTexture&&!he.isRenderTargetTexture&&Z.add(he)}}),Y.forEach(ee=>ee.dispose()),Z.forEach(ee=>{ee.source?.data?.close?.(),ee.dispose()}),ne.forEach(ee=>ee.dispose())}let _,b,v,w,E,T,D,M,y,S,A,R=e.initialStop??0,C=Wp(t),P=new AbortController,B=Qp(s,P.signal,L),U=e0(t,n,P.signal);function L(){if(a)return;t.render(i,n);let N=t.info.render.calls;return B.focus&&U(B.focus),N}let z=new Is().setMeshoptDecoder(Gp(Ya,P.signal));async function W(N,Y,{preview:ne=!1,streamed:Z=!1,background:ee=!1}={}){let ge=await x(Y,!1,ee?"low":"auto");if(a)throw new DOMException("Disposed","AbortError");let he=Z?z:g,{scene:fe}=await he.parseAsync(ge,new URL(".",new URL(Y,document.baseURI)).href);if(a)throw p(fe),new DOMException("Disposed","AbortError");u.add(fe);try{let I=new Set;fe.traverse(te=>{if(te.isMesh)for(let ae of[].concat(te.material))I.add(ae)});let G=()=>{for(let te of I)(te.isMeshBasicMaterial||te.transmission>0)&&(te.toneMapped=!1),ne||(ul(te),l.apply(te))};if(Z?await C.prepare(fe,n,i,I,G):G(),a)throw new DOMException("Disposed","AbortError")}catch(I){throw u.delete(fe)&&p(fe),I}if(N==="exteriors"||N==="mascot")return fe;if(N===null)return fe.visible=!1,i.add(fe),fe;let O=f.get(N);i.add(fe),f.set(N,fe),ne?d.add(N):d.delete(N),O&&(i.remove(O),u.delete(O),p(O)),s.dataset.residentModels=String(f.size-Number(f.has("world")))}async function V(N,Y){if(Y)try{await W(N,Y,{preview:!0});return}catch(ne){if(a)throw ne}await W(N,N==="world"?e.world:e.models[N])}let q=[],j=ym(e.interiors,async(N,Y,ne)=>{let Z=await W(null,N,{streamed:!0,background:Y});if(ne==="sauce"&&!a)E=bm([f.get("world"),Z],n,B,P.signal),E?.update(S);else if(ne==="chilli-jam"&&!a)T=K0([f.get("world"),Z],n,B,P.signal),T?.update(S);else if(ne==="stock-pot"&&!a)M=tm([f.get("world"),Z],n,B,P.signal,L),M?.update(S);else if(ne==="unmelted"&&!a)D=X0([f.get("world"),Z],n,B,P.signal,L),D?.update(S);else if(!a){let ee=xm(ne,[f.get("world"),Z],n,B,P.signal,L);ee&&(q.push(ee),ee.update(S))}return Z.updateMatrixWorld(),Z},()=>{B.refresh(!1),L()}),oe=!1,be=!1;async function X(){oe=!0;try{let N=await x(e.tabby),Y=await g.parseAsync(N,new URL(".",new URL(e.tabby,document.baseURI)).href),ne=Y.scene.getObjectByName("Tabby"),Z=Y.scenes.find(ee=>ee.name==="Chorus")?.getObjectByName("Dancer");if(a||!ne?.isMesh||!ne.geometry.hasAttribute("_part")){if(Z?.geometry.dispose(),p(Y.scene),a)return;throw Error("Missing tabby mesh or pose data")}w=W0(i,n,B,y,L,r,ne,Z?.geometry),w.update(S),B.refresh(!1),ne.visible&&L()}catch(N){a||(be=!0,console.warn("Village cat could not load",N))}finally{oe=!1}}function K(N){S=N;for(let Y of Re)Y(N);!v&&N?.length&&n.position.distanceTo(Rl)<32&&(v=F0(o.walk,n,B,P.signal,de,y),u.add(v.group),i.add(v.group)),v?.update(N),w?.update(N),E?.update(N),T?.update(N),D?.update(N),M?.update(N);for(let Y of q)Y.update(N);B.refresh(!1)}function le(){B.refresh(!1),L()}let de=t0(le);function ue(N,Y,ne){let Z,ee=!1,ge=null;P.signal.addEventListener("abort",()=>clearTimeout(ge),{once:!0});async function he(){ee=!0;try{let O=await W("mascot",e[N],{background:!0});if(a)return;Z=ne(O,n,B,P.signal,de,y),u.delete(O),u.add(Z.group),i.add(Z.group),Z.update(S),Z.group.visible&&le()}catch(O){if(a)return;console.warn(N+" could not load",O),Z||(ge=setTimeout(()=>{ge=null,fe(S)},15e3))}finally{ee=!1}}function fe(O){e[N]&&O?.length&&!Z&&!ee&&n.position.distanceTo(Y)<32&&ge===null&&he(),Z?.update(O)}return fe}let Re=[ue("penguini",Ju,R0),ue("cattatouille",wl,w0),ue("pandacotta",vl,b0),ue("terrimisu",bl,d0),ue("owlfredo",ml,o0)],Oe=Kp(),we=new Xe,ie={ready:null,draw(N,Y,ne,Z,ee=0,ge,he){if(a||!A)return!1;(t.domElement.clientWidth!==Y||t.domElement.clientHeight!==ne||s.dataset.cssSize!==`${Y},${ne}`)&&(t.setSize(Y,ne,!1),s.dataset.cssSize=`${Y},${ne}`);let{backwards:fe,offset:O}=Oe(o,N);dl(n,o,N,Y,ne,Z,fe,ee,ge,O),b(n,he),_.update(N,ee,he?.[0]??0);let I=j.update(n.position,!!he?.length);he?.length?e.tabby&&!w&&!oe&&!be&&X():be=!1,K(he);let G=L(),te=A.update(N,fe,he?.length?n.position:null),ae=te&&!f.has(te.index)?te:null;C.update(!we.equals(n.matrixWorld),!!ae,d.has(te?.index)||I),we.copy(n.matrixWorld),s.dataset.waitingRoom=ae?String(ae.index):"",s.dataset.roomFailed=String(ae?.state==="failed"),s.dataset.progress=String(N),s.dataset.renderer="three-village",s.dataset.ready="true",s.dataset.calls=String(G),s.dataset.cameraEye=JSON.stringify(n.position.toArray()),s.dataset.projection=JSON.stringify(n.projectionMatrix.elements);let Q=Math.round(N),ve=[];for(let _e of o.stops[Q].framing.extrema){let Ne=new F(..._e).project(n);ve.push([(Ne.x+1)*Y/2,(1-Ne.y)*ne/2])}return s.dataset.modelBounds=JSON.stringify([Math.min(...ve.map(_e=>_e[0])),Math.min(...ve.map(_e=>_e[1])),Math.max(...ve.map(_e=>_e[0])),Math.max(...ve.map(_e=>_e[1]))]),!0},pauseStreaming(){B.cancel(),K(null),A?.pause(),j.pause(),C.pause()},dispose(){a||(a=!0,A?.pause(),j.pause(),P.abort(),C.dispose(),w?.dispose(),h.forEach(N=>N.abort()),u.forEach(p),u.clear(),f.clear(),d.clear(),p(r),c?.dispose(),l.dispose(),t.dispose(),s.dataset.ready="false")}};return s.dataset.renderer="three-village",s.dataset.animations="0",s.dataset.residentModels="0",s.dataset.loadedModels="0",s.dataset.previewModels="0",s.dataset.bakedShadows="true",s.dataset.totalModels=String(e.models.length+1),s.dataset.ready="false",ie.ready=(async()=>{try{let[N,Y,ne]=await Promise.all([x(e.layout,!0),x(e.collision,!0),W("exteriors",e.exteriors)]);if(o=N,a)throw new DOMException("Disposed","AbortError");if(o.stops.length!==e.models.length)throw Error("Village/story mismatch");let Z=pl(o.walk.outline);_=_m(o,Zp(Y),ne),i.add(_.root),y=_;let ee=P0(y);e.cattatouille&&(ee=S0(ee)),e.pandacotta&&(ee=x0(ee)),e.owlfredo&&(ee=a0(ee)),e.terrimisu&&(ee=f0(ee)),b=Em(o,Z,ee);let ge=o.lighting;t.toneMappingExposure=2**ge.exposure,i.add(new bs(new Ae(...ge.sky_color),"#869956",ge.sky_strength));let he=new Ii(new Ae(...ge.sun_color),ge.sun_energy);he.position.fromArray(ge.sun_direction_y_up),i.add(he);let fe=new In;fe.background=new Ae(...ge.sky_color).multiplyScalar(ge.sky_strength);let O=new He(new Ut(400,400),new Ze({color:"#56842e"}));O.rotation.x=-Math.PI/2,O.position.y=-15,fe.add(O);let I=new Qi(t);c=I.fromScene(fe,.04),i.environment=c.texture,I.dispose(),p(O);let G=new Map([["world",null],[0,null],[R,null]]);o.stops.forEach(({id:ve},_e)=>{G.has(_e)||G.set(_e,e.previews?.[ve])}),s.dataset.openingModels=String(G.size),m();let te=G.entries();async function ae(){for(let[ve,_e]of te)await V(ve,_e),m()}if(await Promise.all(Array.from({length:Math.min(3,G.size)},ae)),a)throw new DOMException("Disposed","AbortError");let Q=new Set(o.stops.map((ve,_e)=>_e).filter(ve=>!d.has(ve)));return A=qp(o.stops,R,ve=>W(ve,e.models[ve],{streamed:!0}),()=>{a||m()},{detailedRooms:Q,previews:d}),!0}catch(N){throw ie.dispose(),N}})(),ie.ready.catch(()=>{}),ie}export{rw as createVillage,sM as mountReader};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
