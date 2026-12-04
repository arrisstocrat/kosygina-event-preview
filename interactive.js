(()=>{var T5="187";var S5=0,JW=1,j5=2;var yQ=1,_5=2,pJ=3,uJ=0,p7=1,_7=2,c6=0,xQ=1,QW=2,$W=3,ZW=4,b5=5;var lJ=100,y5=101,x5=102,h5=103,f5=104,v5=200,g5=201,m5=202,d5=203,p5=204,u5=205,l5=206,c5=207,n5=208,s5=209,o5=210,i5=211,a5=212,r5=213,t5=214,e5=0,JX=1,QX=2,KW=3,$X=4,ZX=5,KX=6,WX=7,HX=0,XX=1,GX=2,w9=0,WW=1,HW=2,XW=3,hQ=4,GW=5,UW=6,YW=7;var fQ=301,cJ=302,HZ=303,XZ=304,UX=1000,GZ=1001,YX=1002,M6=1003,qX=1004;var vQ=1005;var G9=1006,UZ=1007;var F6=1008;var V9=1009,EX=1010,NX=1011,gQ=1012,qW=1013,D6=1014,o9=1015,T9=1016,EW=1017,NW=1018,n6=1020,RX=35902,MX=35899,FX=1021,DX=1022,i9=1023,nJ=1026,O6=1027,OX=1028,RW=1029,s6=1030,MW=1031;var FW=1033,YZ=33776,qZ=33777,EZ=33778,NZ=33779,DW=35840,OW=35841,LW=35842,BW=35843,zW=36196,VW=37492,kW=37496,IW=37488,CW=37489,RZ=37490,AW=37491,PW=37808,wW=37809,TW=37810,SW=37811,jW=37812,_W=37813,bW=37814,yW=37815,xW=37816,hW=37817,fW=37818,vW=37819,gW=37820,mW=37821,dW=36492,pW=36494,uW=36495,lW=36283,cW=36284,MZ=36285,nW=36286;var sW=0,LX=1,o6="",BX="srgb",oW="srgb-linear",iW="linear",I8="srgb";var zX=512,VX=513,kX=514,aW=515,IX=516,CX=517,rW=518,tW=519;var eW="300 es",JH=2000;function kY(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function IY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function SQ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function AX(){let J=SQ("canvas");return J.style.display="block",J}var e1={},vJ=null;function QH(...J){let Q="THREE."+J.shift();if(vJ)vJ("log",Q,...J);else console.log(Q,...J)}function PX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function n0(...J){J=PX(J);let Q="THREE."+J.shift();if(vJ)vJ("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function i0(...J){J=PX(J);let Q="THREE."+J.shift();if(vJ)vJ("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function p6(...J){let Q=J.join(" ");if(Q in e1)return;e1[Q]=!0,n0(...J)}function wX(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var TX={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class a9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var O7=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],J5=1234567,AQ=Math.PI/180,gJ=180/Math.PI;function i6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(O7[J&255]+O7[J>>8&255]+O7[J>>16&255]+O7[J>>24&255]+"-"+O7[Q&255]+O7[Q>>8&255]+"-"+O7[Q>>16&15|64]+O7[Q>>24&255]+"-"+O7[$&63|128]+O7[$>>8&255]+"-"+O7[$>>16&255]+O7[$>>24&255]+O7[Z&255]+O7[Z>>8&255]+O7[Z>>16&255]+O7[Z>>24&255]).toLowerCase()}function K8(J,Q,$){return Math.max(Q,Math.min($,J))}function $H(J,Q){return(J%Q+Q)%Q}function CY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function AY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function PQ(J,Q,$){return(1-$)*J+$*Q}function PY(J,Q,$,Z){return PQ(J,Q,1-Math.exp(-$*Z))}function wY(J,Q=1){return Q-Math.abs($H(J,Q*2)-Q)}function TY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function SY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function jY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function _Y(J,Q){return J+Math.random()*(Q-J)}function bY(J){return J*(0.5-Math.random())}function yY(J){if(J!==void 0)J5=J;let Q=J5+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function xY(J){return J*AQ}function hY(J){return J*gJ}function fY(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function vY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function ZH(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function gY(J,Q,$,Z,K){let{cos:W,sin:H}=Math,X=W($/2),G=H($/2),U=W((Q+Z)/2),Y=H((Q+Z)/2),N=W((Q-Z)/2),q=H((Q-Z)/2),E=W((Z-Q)/2),F=H((Z-Q)/2);switch(K){case"XYX":J.set(X*Y,G*N,G*q,X*U);break;case"YZY":J.set(G*q,X*Y,G*N,X*U);break;case"ZXZ":J.set(G*N,G*q,X*Y,X*U);break;case"XZX":J.set(X*Y,G*F,G*E,X*U);break;case"YXY":J.set(G*E,X*Y,G*F,X*U);break;case"ZYZ":J.set(G*F,G*E,X*Y,X*U);break;default:n0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function KH(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function SX(J,Q){if(Q.constructor===Float32Array)return J;let $=KH(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function jX(J,Q){if(Q.constructor===Float32Array)return J;let $=KH(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var WH={DEG2RAD:AQ,RAD2DEG:gJ,generateUUID:i6,clamp:K8,euclideanModulo:$H,mapLinear:CY,inverseLerp:AY,lerp:PQ,damp:PY,pingpong:wY,smoothstep:TY,smootherstep:SY,randInt:jY,randFloat:_Y,randFloatSpread:bY,seededRandom:yY,degToRad:xY,radToDeg:hY,isPowerOfTwo:fY,ceilPowerOfTwo:vY,floorPowerOfTwo:ZH,setQuaternionFromProperEuler:gY,normalize:jX,denormalize:SX};class A0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=K8(this.x,J.x,Q.x),this.y=K8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=K8(this.x,J,Q),this.y=K8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(K8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(K8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class r9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,H){let X=$[Z+0],G=$[Z+1],U=$[Z+2],Y=$[Z+3],N=K[W+0],q=K[W+1],E=K[W+2],F=K[W+3];if(Y!==F||X!==N||G!==q||U!==E){let O=X*N+G*q+U*E+Y*F;if(O<0)N=-N,q=-q,E=-E,F=-F,O=-O;let R=1-H;if(O<0.9995){let M=Math.acos(O),L=Math.sin(M);R=Math.sin(R*M)/L,H=Math.sin(H*M)/L,X=X*R+N*H,G=G*R+q*H,U=U*R+E*H,Y=Y*R+F*H}else{X=X*R+N*H,G=G*R+q*H,U=U*R+E*H,Y=Y*R+F*H;let M=1/Math.sqrt(X*X+G*G+U*U+Y*Y);X*=M,G*=M,U*=M,Y*=M}}J[Q]=X,J[Q+1]=G,J[Q+2]=U,J[Q+3]=Y}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let H=$[Z],X=$[Z+1],G=$[Z+2],U=$[Z+3],Y=K[W],N=K[W+1],q=K[W+2],E=K[W+3];return J[Q]=H*E+U*Y+X*q-G*N,J[Q+1]=X*E+U*N+G*Y-H*q,J[Q+2]=G*E+U*q+H*N-X*Y,J[Q+3]=U*E-H*Y-X*N-G*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,H=Math.cos,X=Math.sin,G=H($/2),U=H(Z/2),Y=H(K/2),N=X($/2),q=X(Z/2),E=X(K/2);switch(W){case"XYZ":this._x=N*U*Y+G*q*E,this._y=G*q*Y-N*U*E,this._z=G*U*E+N*q*Y,this._w=G*U*Y-N*q*E;break;case"YXZ":this._x=N*U*Y+G*q*E,this._y=G*q*Y-N*U*E,this._z=G*U*E-N*q*Y,this._w=G*U*Y+N*q*E;break;case"ZXY":this._x=N*U*Y-G*q*E,this._y=G*q*Y+N*U*E,this._z=G*U*E+N*q*Y,this._w=G*U*Y-N*q*E;break;case"ZYX":this._x=N*U*Y-G*q*E,this._y=G*q*Y+N*U*E,this._z=G*U*E-N*q*Y,this._w=G*U*Y+N*q*E;break;case"YZX":this._x=N*U*Y+G*q*E,this._y=G*q*Y+N*U*E,this._z=G*U*E-N*q*Y,this._w=G*U*Y-N*q*E;break;case"XZY":this._x=N*U*Y-G*q*E,this._y=G*q*Y-N*U*E,this._z=G*U*E+N*q*Y,this._w=G*U*Y+N*q*E;break;default:n0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],H=Q[5],X=Q[9],G=Q[2],U=Q[6],Y=Q[10],N=$+H+Y;if(N>0){let q=0.5/Math.sqrt(N+1);this._w=0.25/q,this._x=(U-X)*q,this._y=(K-G)*q,this._z=(W-Z)*q}else if($>H&&$>Y){let q=2*Math.sqrt(1+$-H-Y);this._w=(U-X)/q,this._x=0.25*q,this._y=(Z+W)/q,this._z=(K+G)/q}else if(H>Y){let q=2*Math.sqrt(1+H-$-Y);this._w=(K-G)/q,this._x=(Z+W)/q,this._y=0.25*q,this._z=(X+U)/q}else{let q=2*Math.sqrt(1+Y-$-H);this._w=(W-Z)/q,this._x=(K+G)/q,this._y=(X+U)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(K8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,H=Q._x,X=Q._y,G=Q._z,U=Q._w;return this._x=$*U+W*H+Z*G-K*X,this._y=Z*U+W*X+K*H-$*G,this._z=K*U+W*G+$*X-Z*H,this._w=W*U-$*H-Z*X-K*G,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,H=this.dot(J);if(H<0)$=-$,Z=-Z,K=-K,W=-W,H=-H;let X=1-Q;if(H<0.9995){let G=Math.acos(H),U=Math.sin(G);X=Math.sin(X*G)/U,Q=Math.sin(Q*G)/U,this._x=this._x*X+$*Q,this._y=this._y*X+Z*Q,this._z=this._z*X+K*Q,this._w=this._w*X+W*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+Z*Q,this._z=this._z*X+K*Q,this._w=this._w*X+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class g{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(Q5.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(Q5.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,H=J.z,X=J.w,G=2*(W*Z-H*$),U=2*(H*Q-K*Z),Y=2*(K*$-W*Q);return this.x=Q+X*G+W*Y-H*U,this.y=$+X*U+H*G-K*Y,this.z=Z+X*Y+K*U-W*G,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=K8(this.x,J.x,Q.x),this.y=K8(this.y,J.y,Q.y),this.z=K8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=K8(this.x,J,Q),this.y=K8(this.y,J,Q),this.z=K8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(K8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,H=Q.y,X=Q.z;return this.x=Z*X-K*H,this.y=K*W-$*X,this.z=$*H-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return TK.copy(this).projectOnVector(J),this.sub(TK)}reflect(J){return this.sub(TK.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(K8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var TK=new g,Q5=new r9;class r0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,H,X,G){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,H,X,G)}set(J,Q,$,Z,K,W,H,X,G){let U=this.elements;return U[0]=J,U[1]=Z,U[2]=H,U[3]=Q,U[4]=K,U[5]=X,U[6]=$,U[7]=W,U[8]=G,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],H=$[3],X=$[6],G=$[1],U=$[4],Y=$[7],N=$[2],q=$[5],E=$[8],F=Z[0],O=Z[3],R=Z[6],M=Z[1],L=Z[4],z=Z[7],B=Z[2],k=Z[5],A=Z[8];return K[0]=W*F+H*M+X*B,K[3]=W*O+H*L+X*k,K[6]=W*R+H*z+X*A,K[1]=G*F+U*M+Y*B,K[4]=G*O+U*L+Y*k,K[7]=G*R+U*z+Y*A,K[2]=N*F+q*M+E*B,K[5]=N*O+q*L+E*k,K[8]=N*R+q*z+E*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],X=J[6],G=J[7],U=J[8];return Q*W*U-Q*H*G-$*K*U+$*H*X+Z*K*G-Z*W*X}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],X=J[6],G=J[7],U=J[8],Y=U*W-H*G,N=H*X-U*K,q=G*K-W*X,E=Q*Y+$*N+Z*q;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/E;return J[0]=Y*F,J[1]=(Z*G-U*$)*F,J[2]=(H*$-Z*W)*F,J[3]=N*F,J[4]=(U*Q-Z*X)*F,J[5]=(Z*K-H*Q)*F,J[6]=q*F,J[7]=($*X-G*Q)*F,J[8]=(W*Q-$*K)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,H){let X=Math.cos(K),G=Math.sin(K);return this.set($*X,$*G,-$*(X*W+G*H)+W+J,-Z*G,Z*X,-Z*(-G*W+X*H)+H+Q,0,0,1),this}scale(J,Q){return p6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(SK.makeScale(J,Q)),this}rotate(J){return p6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(SK.makeRotation(-J)),this}translate(J,Q){return p6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(SK.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var SK=new r0,$5=new r0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Z5=new r0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function mY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,H){if(this.enabled===!1||W===H||!W||!H)return K;if(this.spaces[W].transfer==="srgb")K.r=c9(K.r),K.g=c9(K.g),K.b=c9(K.b);if(this.spaces[W].primaries!==this.spaces[H].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")K.r=fJ(K.r),K.g=fJ(K.g),K.b=fJ(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,H){return K.copy(this.spaces[H].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:$5,fromXYZ:Z5,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:$5,fromXYZ:Z5,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var q8=mY();function c9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function fJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var IJ;class HH{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(IJ===void 0)IJ=SQ("canvas");IJ.width=J.width,IJ.height=J.height;let Z=IJ.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=IJ}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=SQ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=c9(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(c9(Q[$]/255)*255);else Q[$]=c9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return n0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var dY=0;class mQ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dY++}),this.uuid=i6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,H=Z.length;W<H;W++)if(Z[W].isDataTexture)K.push(jK(Z[W].image));else K.push(jK(Z[W]))}else K=jK(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function jK(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return HH.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return n0("Texture: Unable to serialize Texture."),{}}var pY=0,_K=new g;class B7 extends a9{constructor(J=B7.DEFAULT_IMAGE,Q=B7.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,H=1023,X=1009,G=B7.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:pY++}),this.uuid=i6(),this.name="",this.source=new mQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=G,this.format=H,this.internalFormat=null,this.type=X,this.offset=new A0(0,0),this.repeat=new A0(1,1),this.center=new A0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new r0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_K).x}get height(){return this.source.getSize(_K).y}get depth(){return this.source.getSize(_K).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){n0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){n0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}B7.DEFAULT_IMAGE=null;B7.DEFAULT_MAPPING=300;B7.DEFAULT_ANISOTROPY=1;class h8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,H=0.1,X=J.elements,G=X[0],U=X[4],Y=X[8],N=X[1],q=X[5],E=X[9],F=X[2],O=X[6],R=X[10];if(Math.abs(U-N)<0.01&&Math.abs(Y-F)<0.01&&Math.abs(E-O)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(Y+F)<0.1&&Math.abs(E+O)<0.1&&Math.abs(G+q+R-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(G+1)/2,z=(q+1)/2,B=(R+1)/2,k=(U+N)/4,A=(Y+F)/4,D=(E+O)/4;if(L>z&&L>B)if(L<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(L),Z=k/$,K=A/$;else if(z>B)if(z<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(z),$=k/Z,K=D/Z;else if(B<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(B),$=A/K,Z=D/K;return this.set($,Z,K,Q),this}let M=Math.sqrt((O-E)*(O-E)+(Y-F)*(Y-F)+(N-U)*(N-U));if(Math.abs(M)<0.001)M=1;return this.x=(O-E)/M,this.y=(Y-F)/M,this.z=(N-U)/M,this.w=Math.acos((G+q+R-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=K8(this.x,J.x,Q.x),this.y=K8(this.y,J.y,Q.y),this.z=K8(this.z,J.z,Q.z),this.w=K8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=K8(this.x,J,Q),this.y=K8(this.y,J,Q),this.z=K8(this.z,J,Q),this.w=K8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(K8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class XH extends a9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new h8(0,0,J,Q),this.scissorTest=!1,this.viewport=new h8(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new B7({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)if(this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$,this.textures[Z].isData3DTexture!==!0)this.textures[Z].isArrayTexture=this.textures[Z].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new mQ(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class U9 extends XH{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class FZ extends B7{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class GH extends B7{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class j8{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,H,X,G,U,Y,N,q,E,F,O){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,H,X,G,U,Y,N,q,E,F,O)}set(J,Q,$,Z,K,W,H,X,G,U,Y,N,q,E,F,O){let R=this.elements;return R[0]=J,R[4]=Q,R[8]=$,R[12]=Z,R[1]=K,R[5]=W,R[9]=H,R[13]=X,R[2]=G,R[6]=U,R[10]=Y,R[14]=N,R[3]=q,R[7]=E,R[11]=F,R[15]=O,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new j8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/CJ.setFromMatrixColumn(J,0).length(),K=1/CJ.setFromMatrixColumn(J,1).length(),W=1/CJ.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),H=Math.sin($),X=Math.cos(Z),G=Math.sin(Z),U=Math.cos(K),Y=Math.sin(K);if(J.order==="XYZ"){let N=W*U,q=W*Y,E=H*U,F=H*Y;Q[0]=X*U,Q[4]=-X*Y,Q[8]=G,Q[1]=q+E*G,Q[5]=N-F*G,Q[9]=-H*X,Q[2]=F-N*G,Q[6]=E+q*G,Q[10]=W*X}else if(J.order==="YXZ"){let N=X*U,q=X*Y,E=G*U,F=G*Y;Q[0]=N+F*H,Q[4]=E*H-q,Q[8]=W*G,Q[1]=W*Y,Q[5]=W*U,Q[9]=-H,Q[2]=q*H-E,Q[6]=F+N*H,Q[10]=W*X}else if(J.order==="ZXY"){let N=X*U,q=X*Y,E=G*U,F=G*Y;Q[0]=N-F*H,Q[4]=-W*Y,Q[8]=E+q*H,Q[1]=q+E*H,Q[5]=W*U,Q[9]=F-N*H,Q[2]=-W*G,Q[6]=H,Q[10]=W*X}else if(J.order==="ZYX"){let N=W*U,q=W*Y,E=H*U,F=H*Y;Q[0]=X*U,Q[4]=E*G-q,Q[8]=N*G+F,Q[1]=X*Y,Q[5]=F*G+N,Q[9]=q*G-E,Q[2]=-G,Q[6]=H*X,Q[10]=W*X}else if(J.order==="YZX"){let N=W*X,q=W*G,E=H*X,F=H*G;Q[0]=X*U,Q[4]=F-N*Y,Q[8]=E*Y+q,Q[1]=Y,Q[5]=W*U,Q[9]=-H*U,Q[2]=-G*U,Q[6]=q*Y+E,Q[10]=N-F*Y}else if(J.order==="XZY"){let N=W*X,q=W*G,E=H*X,F=H*G;Q[0]=X*U,Q[4]=-Y,Q[8]=G*U,Q[1]=N*Y+F,Q[5]=W*U,Q[9]=q*Y-E,Q[2]=E*Y-q,Q[6]=H*U,Q[10]=F*Y+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(uY,J,lY)}lookAt(J,Q,$){let Z=this.elements;if(a7.subVectors(J,Q),a7.lengthSq()===0)a7.z=1;if(a7.normalize(),Y6.crossVectors($,a7),Y6.lengthSq()===0){if(Math.abs($.z)===1)a7.x+=0.0001;else a7.z+=0.0001;a7.normalize(),Y6.crossVectors($,a7)}return Y6.normalize(),f$.crossVectors(a7,Y6),Z[0]=Y6.x,Z[4]=f$.x,Z[8]=a7.x,Z[1]=Y6.y,Z[5]=f$.y,Z[9]=a7.y,Z[2]=Y6.z,Z[6]=f$.z,Z[10]=a7.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],H=$[4],X=$[8],G=$[12],U=$[1],Y=$[5],N=$[9],q=$[13],E=$[2],F=$[6],O=$[10],R=$[14],M=$[3],L=$[7],z=$[11],B=$[15],k=Z[0],A=Z[4],D=Z[8],V=Z[12],P=Z[1],S=Z[5],_=Z[9],y=Z[13],o=Z[2],j=Z[6],l=Z[10],n=Z[14],h=Z[3],$0=Z[7],c=Z[11],T=Z[15];return K[0]=W*k+H*P+X*o+G*h,K[4]=W*A+H*S+X*j+G*$0,K[8]=W*D+H*_+X*l+G*c,K[12]=W*V+H*y+X*n+G*T,K[1]=U*k+Y*P+N*o+q*h,K[5]=U*A+Y*S+N*j+q*$0,K[9]=U*D+Y*_+N*l+q*c,K[13]=U*V+Y*y+N*n+q*T,K[2]=E*k+F*P+O*o+R*h,K[6]=E*A+F*S+O*j+R*$0,K[10]=E*D+F*_+O*l+R*c,K[14]=E*V+F*y+O*n+R*T,K[3]=M*k+L*P+z*o+B*h,K[7]=M*A+L*S+z*j+B*$0,K[11]=M*D+L*_+z*l+B*c,K[15]=M*V+L*y+z*n+B*T,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],H=J[5],X=J[9],G=J[13],U=J[2],Y=J[6],N=J[10],q=J[14],E=J[3],F=J[7],O=J[11],R=J[15],M=X*q-G*N,L=H*q-G*Y,z=H*N-X*Y,B=W*q-G*U,k=W*N-X*U,A=W*Y-H*U;return Q*(F*M-O*L+R*z)-$*(E*M-O*B+R*k)+Z*(E*L-F*B+R*A)-K*(E*z-F*k+O*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],H=J[9],X=J[2],G=J[6],U=J[10];return Q*(W*U-H*G)-$*(K*U-H*X)+Z*(K*G-W*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],X=J[6],G=J[7],U=J[8],Y=J[9],N=J[10],q=J[11],E=J[12],F=J[13],O=J[14],R=J[15],M=Q*H-$*W,L=Q*X-Z*W,z=Q*G-K*W,B=$*X-Z*H,k=$*G-K*H,A=Z*G-K*X,D=U*F-Y*E,V=U*O-N*E,P=U*R-q*E,S=Y*O-N*F,_=Y*R-q*F,y=N*R-q*O,o=M*y-L*_+z*S+B*P-k*V+A*D;if(o===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/o;return J[0]=(H*y-X*_+G*S)*j,J[1]=(Z*_-$*y-K*S)*j,J[2]=(F*A-O*k+R*B)*j,J[3]=(N*k-Y*A-q*B)*j,J[4]=(X*P-W*y-G*V)*j,J[5]=(Q*y-Z*P+K*V)*j,J[6]=(O*z-E*A-R*L)*j,J[7]=(U*A-N*z+q*L)*j,J[8]=(W*_-H*P+G*D)*j,J[9]=($*P-Q*_-K*D)*j,J[10]=(E*k-F*z+R*M)*j,J[11]=(Y*z-U*k-q*M)*j,J[12]=(H*V-W*S-X*D)*j,J[13]=(Q*S-$*V+Z*D)*j,J[14]=(F*L-E*B-O*M)*j,J[15]=(U*B-Y*L+N*M)*j,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,H=J.y,X=J.z,G=K*W,U=K*H;return this.set(G*W+$,G*H-Z*X,G*X+Z*H,0,G*H+Z*X,U*H+$,U*X-Z*W,0,G*X-Z*H,U*X+Z*W,K*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,H=Q._z,X=Q._w,G=K+K,U=W+W,Y=H+H,N=K*G,q=K*U,E=K*Y,F=W*U,O=W*Y,R=H*Y,M=X*G,L=X*U,z=X*Y,B=$.x,k=$.y,A=$.z;return Z[0]=(1-(F+R))*B,Z[1]=(q+z)*B,Z[2]=(E-L)*B,Z[3]=0,Z[4]=(q-z)*k,Z[5]=(1-(N+R))*k,Z[6]=(O+M)*k,Z[7]=0,Z[8]=(E+L)*A,Z[9]=(O-M)*A,Z[10]=(1-(N+F))*A,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=CJ.set(Z[0],Z[1],Z[2]).length(),H=CJ.set(Z[4],Z[5],Z[6]).length(),X=CJ.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;L9.copy(this);let G=1/W,U=1/H,Y=1/X;return L9.elements[0]*=G,L9.elements[1]*=G,L9.elements[2]*=G,L9.elements[4]*=U,L9.elements[5]*=U,L9.elements[6]*=U,L9.elements[8]*=Y,L9.elements[9]*=Y,L9.elements[10]*=Y,Q.setFromRotationMatrix(L9),$.x=W,$.y=H,$.z=X,this}makePerspective(J,Q,$,Z,K,W,H=2000,X=!1){let G=this.elements,U=2*K/(Q-J),Y=2*K/($-Z),N=(Q+J)/(Q-J),q=($+Z)/($-Z),E,F;if(X)E=K/(W-K),F=W*K/(W-K);else if(H===2000)E=-(W+K)/(W-K),F=-2*W*K/(W-K);else if(H===2001)E=-W/(W-K),F=-W*K/(W-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return G[0]=U,G[4]=0,G[8]=N,G[12]=0,G[1]=0,G[5]=Y,G[9]=q,G[13]=0,G[2]=0,G[6]=0,G[10]=E,G[14]=F,G[3]=0,G[7]=0,G[11]=-1,G[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,H=2000,X=!1){let G=this.elements,U=2/(Q-J),Y=2/($-Z),N=-(Q+J)/(Q-J),q=-($+Z)/($-Z),E,F;if(X)E=1/(W-K),F=W/(W-K);else if(H===2000)E=-2/(W-K),F=-(W+K)/(W-K);else if(H===2001)E=-1/(W-K),F=-K/(W-K);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return G[0]=U,G[4]=0,G[8]=0,G[12]=N,G[1]=0,G[5]=Y,G[9]=0,G[13]=q,G[2]=0,G[6]=0,G[10]=E,G[14]=F,G[3]=0,G[7]=0,G[11]=0,G[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var CJ=new g,L9=new j8,uY=new g(0,0,0),lY=new g(1,1,1),Y6=new g,f$=new g,a7=new g,K5=new j8,W5=new r9;class s9{constructor(J=0,Q=0,$=0,Z=s9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],H=Z[8],X=Z[1],G=Z[5],U=Z[9],Y=Z[2],N=Z[6],q=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(K8(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,q),this._z=Math.atan2(-W,K);else this._x=Math.atan2(N,G),this._z=0;break;case"YXZ":if(this._x=Math.asin(-K8(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,q),this._z=Math.atan2(X,G);else this._y=Math.atan2(-Y,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(K8(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-Y,q),this._z=Math.atan2(-W,G);else this._y=0,this._z=Math.atan2(X,K);break;case"ZYX":if(this._y=Math.asin(-K8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(N,q),this._z=Math.atan2(X,K);else this._x=0,this._z=Math.atan2(-W,G);break;case"YZX":if(this._z=Math.asin(K8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,G),this._y=Math.atan2(-Y,K);else this._x=0,this._y=Math.atan2(H,q);break;case"XZY":if(this._z=Math.asin(-K8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(N,G),this._y=Math.atan2(H,K);else this._x=Math.atan2(-U,q),this._y=0;break;default:n0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return K5.makeRotationFromQuaternion(J),this.setFromRotationMatrix(K5,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return W5.setFromEuler(this),this.setFromQuaternion(W5,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}s9.DEFAULT_ORDER="XYZ";class DZ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var cY=0,H5=new g,AJ=new r9,m9=new j8,v$=new g,zQ=new g,nY=new g,sY=new r9,X5=new g(1,0,0),G5=new g(0,1,0),U5=new g(0,0,1),Y5={type:"added"},oY={type:"removed"},PJ={type:"childadded",child:null},bK={type:"childremoved",child:null};class X7 extends a9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:cY++}),this.uuid=i6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=X7.DEFAULT_UP.clone();let J=new g,Q=new s9,$=new r9,Z=new g(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new j8},normalMatrix:{value:new r0}}),this.matrix=new j8,this.matrixWorld=new j8,this.matrixAutoUpdate=X7.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=X7.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new DZ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return AJ.setFromAxisAngle(J,Q),this.quaternion.multiply(AJ),this}rotateOnWorldAxis(J,Q){return AJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(AJ),this}rotateX(J){return this.rotateOnAxis(X5,J)}rotateY(J){return this.rotateOnAxis(G5,J)}rotateZ(J){return this.rotateOnAxis(U5,J)}translateOnAxis(J,Q){return H5.copy(J).applyQuaternion(this.quaternion),this.position.add(H5.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(X5,J)}translateY(J){return this.translateOnAxis(G5,J)}translateZ(J){return this.translateOnAxis(U5,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(m9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)v$.copy(J);else v$.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),zQ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)m9.lookAt(zQ,v$,this.up);else m9.lookAt(v$,zQ,this.up);if(this.quaternion.setFromRotationMatrix(m9),Z)m9.extractRotation(Z.matrixWorld),AJ.setFromRotationMatrix(m9),this.quaternion.premultiply(AJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return i0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(Y5),PJ.child=J,this.dispatchEvent(PJ),PJ.child=null;else i0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(oY),bK.child=J,this.dispatchEvent(bK),bK.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),m9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),m9.multiply(J.parent.matrixWorld);return J.applyMatrix4(m9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(Y5),PJ.child=J,this.dispatchEvent(PJ),PJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zQ,J,nY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zQ,sY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,H=K.length;W<H;W++)K[W].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((H)=>({...H})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(H,X){if(H[X.uuid]===void 0)H[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let X=H.shapes;if(Array.isArray(X))for(let G=0,U=X.length;G<U;G++){let Y=X[G];K(J.shapes,Y)}else K(J.shapes,X)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let X=0,G=this.material.length;X<G;X++)H.push(K(J.materials,this.material[X]));Z.material=H}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let H=0;H<this.children.length;H++)Z.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let H=0;H<this.animations.length;H++){let X=this.animations[H];Z.animations.push(K(J.animations,X))}}if(Q){let H=W(J.geometries),X=W(J.materials),G=W(J.textures),U=W(J.images),Y=W(J.shapes),N=W(J.skeletons),q=W(J.animations),E=W(J.nodes);if(H.length>0)$.geometries=H;if(X.length>0)$.materials=X;if(G.length>0)$.textures=G;if(U.length>0)$.images=U;if(Y.length>0)$.shapes=Y;if(N.length>0)$.skeletons=N;if(q.length>0)$.animations=q;if(E.length>0)$.nodes=E}return $.object=Z,$;function W(H){let X=[];for(let G in H){let U=H[G];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}X7.DEFAULT_UP=new g(0,1,0);X7.DEFAULT_MATRIX_AUTO_UPDATE=!0;X7.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class P9 extends X7{constructor(){super();this.isGroup=!0,this.type="Group"}}var iY={type:"move"};class dQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new P9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new P9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new g,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new g;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new P9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new g,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new g,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,H=this._targetRay,X=this._grip,G=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(G&&J.hand){W=!0;for(let F of J.hand.values()){let O=Q.getJointPose(F,$),R=this._getHandJoint(G,F);if(O!==null)R.matrix.fromArray(O.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.matrixWorldNeedsUpdate=!0,R.jointRadius=O.radius;R.visible=O!==null}let U=G.joints["index-finger-tip"],Y=G.joints["thumb-tip"],N=U.position.distanceTo(Y.position),q=0.02,E=0.005;if(G.inputState.pinching&&N>q+E)G.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!G.inputState.pinching&&N<=q-E)G.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(H.matrix.fromArray(Z.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,Z.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(Z.linearVelocity);else H.hasLinearVelocity=!1;if(Z.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(Z.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(iY)}}}if(H!==null)H.visible=Z!==null;if(X!==null)X.visible=K!==null;if(G!==null)G.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new P9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var _X={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},q6={h:0,s:0,l:0},g$={h:0,s:0,l:0};function yK(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class e0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,q8.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=q8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,q8.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=q8.workingColorSpace){if(J=$H(J,1),Q=K8(Q,0,1),$=K8($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=yK(W,K,J+0.3333333333333333),this.g=yK(W,K,J),this.b=yK(W,K,J-0.3333333333333333)}return q8.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)n0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],H=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:n0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else n0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=_X[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else n0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=c9(J.r),this.g=c9(J.g),this.b=c9(J.b),this}copyLinearToSRGB(J){return this.r=fJ(J.r),this.g=fJ(J.g),this.b=fJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return q8.workingToColorSpace(L7.copy(this),J),Math.round(K8(L7.r*255,0,255))*65536+Math.round(K8(L7.g*255,0,255))*256+Math.round(K8(L7.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=q8.workingColorSpace){q8.workingToColorSpace(L7.copy(this),Q);let{r:$,g:Z,b:K}=L7,W=Math.max($,Z,K),H=Math.min($,Z,K),X,G,U=(H+W)/2;if(H===W)X=0,G=0;else{let Y=W-H;switch(G=U<=0.5?Y/(W+H):Y/(2-W-H),W){case $:X=(Z-K)/Y+(Z<K?6:0);break;case Z:X=(K-$)/Y+2;break;case K:X=($-Z)/Y+4;break}X/=6}return J.h=X,J.s=G,J.l=U,J}getRGB(J,Q=q8.workingColorSpace){return q8.workingToColorSpace(L7.copy(this),Q),J.r=L7.r,J.g=L7.g,J.b=L7.b,J}getStyle(J="srgb"){q8.workingToColorSpace(L7.copy(this),J);let{r:Q,g:$,b:Z}=L7;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(q6),this.setHSL(q6.h+J,q6.s+Q,q6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(q6),J.getHSL(g$);let $=PQ(q6.h,g$.h,Q),Z=PQ(q6.s,g$.s,Q),K=PQ(q6.l,g$.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var L7=new e0;e0.NAMES=_X;class pQ extends X7{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new s9,this.environmentIntensity=1,this.environmentRotation=new s9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var B9=new g,d9=new g,xK=new g,p9=new g,wJ=new g,TJ=new g,q5=new g,hK=new g,fK=new g,vK=new g,gK=new h8,mK=new h8,dK=new h8;class X9{constructor(J=new g,Q=new g,$=new g){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),B9.subVectors(J,Q),Z.cross(B9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){B9.subVectors(Z,Q),d9.subVectors($,Q),xK.subVectors(J,Q);let W=B9.dot(B9),H=B9.dot(d9),X=B9.dot(xK),G=d9.dot(d9),U=d9.dot(xK),Y=W*G-H*H;if(Y===0)return K.set(0,0,0),null;let N=1/Y,q=(G*X-H*U)*N,E=(W*U-H*X)*N;return K.set(1-q-E,E,q)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,p9)===null)return!1;return p9.x>=0&&p9.y>=0&&p9.x+p9.y<=1}static getInterpolation(J,Q,$,Z,K,W,H,X){if(this.getBarycoord(J,Q,$,Z,p9)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(K,p9.x),X.addScaledVector(W,p9.y),X.addScaledVector(H,p9.z),X}static getInterpolatedAttribute(J,Q,$,Z,K,W){return gK.setScalar(0),mK.setScalar(0),dK.setScalar(0),gK.fromBufferAttribute(J,Q),mK.fromBufferAttribute(J,$),dK.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(gK,K.x),W.addScaledVector(mK,K.y),W.addScaledVector(dK,K.z),W}static isFrontFacing(J,Q,$,Z){return B9.subVectors($,Q),d9.subVectors(J,Q),B9.cross(d9).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return B9.subVectors(this.c,this.b),d9.subVectors(this.a,this.b),B9.cross(d9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return X9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return X9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return X9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return X9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return X9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,H;wJ.subVectors(Z,$),TJ.subVectors(K,$),hK.subVectors(J,$);let X=wJ.dot(hK),G=TJ.dot(hK);if(X<=0&&G<=0)return Q.copy($);fK.subVectors(J,Z);let U=wJ.dot(fK),Y=TJ.dot(fK);if(U>=0&&Y<=U)return Q.copy(Z);let N=X*Y-U*G;if(N<=0&&X>=0&&U<=0&&X-U>0)return W=X/(X-U),Q.copy($).addScaledVector(wJ,W);vK.subVectors(J,K);let q=wJ.dot(vK),E=TJ.dot(vK);if(E>=0&&q<=E)return Q.copy(K);let F=q*G-X*E;if(F<=0&&G>=0&&E<=0)return H=G/(G-E),Q.copy($).addScaledVector(TJ,H);let O=U*E-q*Y;if(O<=0&&Y-U>=0&&q-E>=0)return q5.subVectors(K,Z),H=(Y-U)/(Y-U+(q-E)),Q.copy(Z).addScaledVector(q5,H);let R=1/(O+F+N);return W=F*R,H=N*R,Q.copy($).addScaledVector(wJ,W).addScaledVector(TJ,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class a6{constructor(J=new g(1/0,1/0,1/0),Q=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(z9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(z9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=z9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,H=K.count;W<H;W++){if(J.isMesh===!0)J.getVertexPosition(W,z9);else z9.fromBufferAttribute(K,W);z9.applyMatrix4(J.matrixWorld),this.expandByPoint(z9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();m$.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();m$.copy($.boundingBox)}m$.applyMatrix4(J.matrixWorld),this.union(m$)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,z9),z9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(VQ),d$.subVectors(this.max,VQ),SJ.subVectors(J.a,VQ),jJ.subVectors(J.b,VQ),_J.subVectors(J.c,VQ),E6.subVectors(jJ,SJ),N6.subVectors(_J,jJ),f6.subVectors(SJ,_J);let Q=[0,-E6.z,E6.y,0,-N6.z,N6.y,0,-f6.z,f6.y,E6.z,0,-E6.x,N6.z,0,-N6.x,f6.z,0,-f6.x,-E6.y,E6.x,0,-N6.y,N6.x,0,-f6.y,f6.x,0];if(!pK(Q,SJ,jJ,_J,d$))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!pK(Q,SJ,jJ,_J,d$))return!1;return p$.crossVectors(E6,N6),Q=[p$.x,p$.y,p$.z],pK(Q,SJ,jJ,_J,d$)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,z9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(z9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return u9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),u9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),u9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),u9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),u9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),u9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),u9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),u9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(u9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var u9=[new g,new g,new g,new g,new g,new g,new g,new g],z9=new g,m$=new a6,SJ=new g,jJ=new g,_J=new g,E6=new g,N6=new g,f6=new g,VQ=new g,d$=new g,p$=new g,v6=new g;function pK(J,Q,$,Z,K){for(let W=0,H=J.length-3;W<=H;W+=3){v6.fromArray(J,W);let X=K.x*Math.abs(v6.x)+K.y*Math.abs(v6.y)+K.z*Math.abs(v6.z),G=Q.dot(v6),U=$.dot(v6),Y=Z.dot(v6);if(Math.max(-Math.max(G,U,Y),Math.min(G,U,Y))>X)return!1}return!0}var i8=new g,u$=new A0,aY=0;class n9 extends a9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?KH(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)u$.fromBufferAttribute(this,Q),u$.applyMatrix3(J),this.setXY(Q,u$.x,u$.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)i8.fromBufferAttribute(this,Q),i8.applyMatrix3(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)i8.fromBufferAttribute(this,Q),i8.applyMatrix4(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)i8.fromBufferAttribute(this,Q),i8.applyNormalMatrix(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)i8.fromBufferAttribute(this,Q),i8.transformDirection(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):SX(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):jX(J,this.array)}}class OZ extends n9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class LZ extends n9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class _8 extends n9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var rY=new a6,kQ=new g,uK=new g;class uQ{constructor(J=new g,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else rY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;kQ.subVectors(J,this.center);let Q=kQ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(kQ,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else uK.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(kQ.copy(J.center).add(uK)),this.expandByPoint(kQ.copy(J.center).sub(uK));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var tY=0,H9=new j8,lK=new X7,bJ=new g,r7=new a6,IQ=new a6,H7=new g;class t7 extends a9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tY++}),this.uuid=i6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((kY(J))?LZ:OZ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new r0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return H9.makeRotationFromQuaternion(J),this.applyMatrix4(H9),this}rotateX(J){return H9.makeRotationX(J),this.applyMatrix4(H9),this}rotateY(J){return H9.makeRotationY(J),this.applyMatrix4(H9),this}rotateZ(J){return H9.makeRotationZ(J),this.applyMatrix4(H9),this}translate(J,Q,$){return H9.makeTranslation(J,Q,$),this.applyMatrix4(H9),this}scale(J,Q,$){return H9.makeScale(J,Q,$),this.applyMatrix4(H9),this}lookAt(J){return lK.lookAt(J),lK.updateMatrix(),this.applyMatrix4(lK.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bJ).negate(),this.translate(bJ.x,bJ.y,bJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new _8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)n0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new a6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){i0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(r7.setFromBufferAttribute(K),this.morphTargetsRelative)H7.addVectors(this.boundingBox.min,r7.min),this.boundingBox.expandByPoint(H7),H7.addVectors(this.boundingBox.max,r7.max),this.boundingBox.expandByPoint(H7);else this.boundingBox.expandByPoint(r7.min),this.boundingBox.expandByPoint(r7.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))i0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new uQ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){i0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(J){let $=this.boundingSphere.center;if(r7.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K];if(IQ.setFromBufferAttribute(H),this.morphTargetsRelative)H7.addVectors(r7.min,IQ.min),r7.expandByPoint(H7),H7.addVectors(r7.max,IQ.max),r7.expandByPoint(H7);else r7.expandByPoint(IQ.min),r7.expandByPoint(IQ.max)}r7.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)H7.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(H7));if(Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K],X=this.morphTargetsRelative;for(let G=0,U=H.count;G<U;G++){if(H7.fromBufferAttribute(H,G),X)bJ.fromBufferAttribute(J,G),H7.add(bJ);Z=Math.max(Z,$.distanceToSquared(H7))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))i0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){i0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new n9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let H=[],X=[],G=new Uint8Array($.count);for(let V=0;V<$.count;V++)H[V]=new g,X[V]=new g;let U=new g,Y=new g,N=new g,q=new A0,E=new A0,F=new A0,O=new g,R=new g;function M(V,P,S){G[V]=G[P]=G[S]=1,U.fromBufferAttribute($,V),Y.fromBufferAttribute($,P),N.fromBufferAttribute($,S),q.fromBufferAttribute(K,V),E.fromBufferAttribute(K,P),F.fromBufferAttribute(K,S),Y.sub(U),N.sub(U),E.sub(q),F.sub(q);let _=1/(E.x*F.y-F.x*E.y);if(!isFinite(_))return;O.copy(Y).multiplyScalar(F.y).addScaledVector(N,-E.y).multiplyScalar(_),R.copy(N).multiplyScalar(E.x).addScaledVector(Y,-F.x).multiplyScalar(_),H[V].add(O),H[P].add(O),H[S].add(O),X[V].add(R),X[P].add(R),X[S].add(R)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let V=0,P=L.length;V<P;++V){let S=L[V],_=S.start,y=S.count;for(let o=_,j=_+y;o<j;o+=3)M(J.getX(o+0),J.getX(o+1),J.getX(o+2))}let z=new g,B=new g,k=new g,A=new g;function D(V){k.fromBufferAttribute(Z,V),A.copy(k);let P=H[V];z.copy(P),z.sub(k.multiplyScalar(k.dot(P))).normalize(),B.crossVectors(A,P);let _=B.dot(X[V])<0?-1:1;W.setXYZW(V,z.x,z.y,z.z,_)}for(let V=0,P=$.count;V<P;++V)if(G[V])D(V);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new n9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,q=$.count;N<q;N++)$.setXYZ(N,0,0,0);let Z=new g,K=new g,W=new g,H=new g,X=new g,G=new g,U=new g,Y=new g;if(J)for(let N=0,q=J.count;N<q;N+=3){let E=J.getX(N+0),F=J.getX(N+1),O=J.getX(N+2);Z.fromBufferAttribute(Q,E),K.fromBufferAttribute(Q,F),W.fromBufferAttribute(Q,O),U.subVectors(W,K),Y.subVectors(Z,K),U.cross(Y),H.fromBufferAttribute($,E),X.fromBufferAttribute($,F),G.fromBufferAttribute($,O),H.add(U),X.add(U),G.add(U),$.setXYZ(E,H.x,H.y,H.z),$.setXYZ(F,X.x,X.y,X.z),$.setXYZ(O,G.x,G.y,G.z)}else for(let N=0,q=Q.count;N<q;N+=3)Z.fromBufferAttribute(Q,N+0),K.fromBufferAttribute(Q,N+1),W.fromBufferAttribute(Q,N+2),U.subVectors(W,K),Y.subVectors(Z,K),U.cross(Y),$.setXYZ(N+0,U.x,U.y,U.z),$.setXYZ(N+1,U.x,U.y,U.z),$.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)H7.fromBufferAttribute(J,Q),H7.normalize(),J.setXYZ(Q,H7.x,H7.y,H7.z)}toNonIndexed(){function J(H,X){let{array:G,itemSize:U,normalized:Y}=H,N=new G.constructor(X.length*U),q=0,E=0;for(let F=0,O=X.length;F<O;F++){if(H.isInterleavedBufferAttribute)q=X[F]*H.data.stride+H.offset;else q=X[F]*U;for(let R=0;R<U;R++)N[E++]=G[q++]}return new n9(N,U,Y)}if(this.index===null)return n0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new t7,$=this.index.array,Z=this.attributes;for(let H in Z){let X=Z[H],G=J(X,$);Q.setAttribute(H,G)}let K=this.morphAttributes;for(let H in K){let X=[],G=K[H];for(let U=0,Y=G.length;U<Y;U++){let N=G[U],q=J(N,$);X.push(q)}Q.morphAttributes[H]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let H=0,X=W.length;H<X;H++){let G=W[H];Q.addGroup(G.start,G.count,G.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let G in X)if(X[G]!==void 0)J[G]=X[G];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let G=$[X];J.data.attributes[X]=G.toJSON(J.data)}let Z={},K=!1;for(let X in this.morphAttributes){let G=this.morphAttributes[X],U=[];for(let Y=0,N=G.length;Y<N;Y++){let q=G[Y];U.push(q.toJSON(J.data))}if(U.length>0)Z[X]=U,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let G in Z){let U=Z[G];this.setAttribute(G,U.clone(Q))}let K=J.morphAttributes;for(let G in K){let U=[],Y=K[G];for(let N=0,q=Y.length;N<q;N++)U.push(Y[N].clone(Q));this.morphAttributes[G]=U}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let G=0,U=W.length;G<U;G++){let Y=W[G];this.addGroup(Y.start,Y.count,Y.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var cK=new g,eY=new g,Jq=new r0;class A9{constructor(J=new g(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=cK.subVectors($,Q).cross(eY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(cK),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||Jq.getNormalMatrix(J),Z=this.coplanarPoint(cK).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var Qq=0;class r6 extends a9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qq++}),this.uuid=i6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new e0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){n0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){n0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let H in K){let X=K[H];delete X.metadata,W.push(X)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new e0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new A9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new A0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new A0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var l9=new g,nK=new g,l$=new g,c$=new g;class UH{constructor(J=new g,Q=new g(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,l9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=l9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return l9.copy(this.origin).addScaledVector(this.direction,Q),l9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){nK.copy(J).add(Q).multiplyScalar(0.5),l$.copy(Q).sub(J).normalize(),c$.copy(this.origin).sub(nK);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(l$),H=c$.dot(this.direction),X=-c$.dot(l$),G=c$.lengthSq(),U=Math.abs(1-W*W),Y,N,q,E;if(U>0)if(Y=W*X-H,N=W*H-X,E=K*U,Y>=0)if(N>=-E)if(N<=E){let F=1/U;Y*=F,N*=F,q=Y*(Y+W*N+2*H)+N*(W*Y+N+2*X)+G}else N=K,Y=Math.max(0,-(W*N+H)),q=-Y*Y+N*(N+2*X)+G;else N=-K,Y=Math.max(0,-(W*N+H)),q=-Y*Y+N*(N+2*X)+G;else if(N<=-E)Y=Math.max(0,-(-W*K+H)),N=Y>0?-K:Math.min(Math.max(-K,-X),K),q=-Y*Y+N*(N+2*X)+G;else if(N<=E)Y=0,N=Math.min(Math.max(-K,-X),K),q=N*(N+2*X)+G;else Y=Math.max(0,-(W*K+H)),N=Y>0?K:Math.min(Math.max(-K,-X),K),q=-Y*Y+N*(N+2*X)+G;else N=W>0?-K:K,Y=Math.max(0,-(W*N+H)),q=-Y*Y+N*(N+2*X)+G;if($)$.copy(this.origin).addScaledVector(this.direction,Y);if(Z)Z.copy(nK).addScaledVector(l$,N);return q}intersectSphere(J,Q){if(J.radius<0)return null;l9.subVectors(J.center,this.origin);let $=l9.dot(this.direction),Z=l9.dot(l9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),H=$-W,X=$+W;if(X<0)return null;if(H<0)return this.at(X,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,H,X,G=1/this.direction.x,U=1/this.direction.y,Y=1/this.direction.z,N=this.origin;if(G>=0)$=(J.min.x-N.x)*G,Z=(J.max.x-N.x)*G;else $=(J.max.x-N.x)*G,Z=(J.min.x-N.x)*G;if(U>=0)K=(J.min.y-N.y)*U,W=(J.max.y-N.y)*U;else K=(J.max.y-N.y)*U,W=(J.min.y-N.y)*U;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(Y>=0)H=(J.min.z-N.z)*Y,X=(J.max.z-N.z)*Y;else H=(J.max.z-N.z)*Y,X=(J.min.z-N.z)*Y;if($>X||H>Z)return null;if(H>$||$!==$)$=H;if(X<Z||Z!==Z)Z=X;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,l9)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,H=this.direction,X=H.x,G=H.y,U=H.z,Y=J.x-W.x,N=J.y-W.y,q=J.z-W.z,E=Q.x-W.x,F=Q.y-W.y,O=Q.z-W.z,R=$.x-W.x,M=$.y-W.y,L=$.z-W.z,z=Math.abs(X),B=Math.abs(G),k=Math.abs(U),A,D,V,P,S,_,y,o,j,l,n,h;if(z>=B&&z>=k)if(V=X,_=Y,j=E,h=R,X>=0)A=G,D=U,P=N,S=q,y=F,o=O,l=M,n=L;else A=U,D=G,P=q,S=N,y=O,o=F,l=L,n=M;else if(B>=k)if(V=G,_=N,j=F,h=M,G>=0)A=U,D=X,P=q,S=Y,y=O,o=E,l=L,n=R;else A=X,D=U,P=Y,S=q,y=E,o=O,l=R,n=L;else if(V=U,_=q,j=O,h=L,U>=0)A=X,D=G,P=Y,S=N,y=E,o=F,l=R,n=M;else A=G,D=X,P=N,S=Y,y=F,o=E,l=M,n=R;if(V===0)return null;let $0=A/V,c=D/V,T=1/V,Z0=P-$0*_,z0=S-c*_,t=y-$0*j,W0=o-c*j,V0=l-$0*h,j0=n-c*h,P0=V0*W0-j0*t,O0=Z0*j0-z0*V0,l0=t*z0-W0*Z0;if(Z){if(P0<0||O0<0||l0<0)return null}else if((P0<0||O0<0||l0<0)&&(P0>0||O0>0||l0>0))return null;let s0=P0+O0+l0;if(s0===0)return null;let _0=T*(P0*_+O0*j+l0*h);if(s0>0?_0<0:_0>0)return null;return this.at(_0/s0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lQ extends r6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new e0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var E5=new j8,g6=new UH,n$=new uQ,N5=new g,s$=new g,o$=new g,i$=new g,sK=new g,a$=new g,R5=new g,r$=new g;class G7 extends X7{constructor(J=new t7,Q=new lQ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let H=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,W=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let H=this.morphTargetInfluences;if(K&&H){a$.set(0,0,0);for(let X=0,G=K.length;X<G;X++){let U=H[X],Y=K[X];if(U===0)continue;if(sK.fromBufferAttribute(Y,J),W)a$.addScaledVector(sK,U);else a$.addScaledVector(sK.sub(Q),U)}Q.add(a$)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(n$.copy($.boundingSphere),n$.applyMatrix4(K),g6.copy(J.ray).recast(J.near),n$.containsPoint(g6.origin)===!1){if(g6.intersectSphere(n$,N5)===null)return;if(g6.origin.distanceToSquared(N5)>(J.far-J.near)**2)return}if(E5.copy(K).invert(),g6.copy(J.ray).applyMatrix4(E5),$.boundingBox!==null){if(g6.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,g6)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,H=K.index,X=K.attributes.position,G=K.attributes.uv,U=K.attributes.uv1,Y=K.attributes.normal,N=K.groups,q=K.drawRange;if(H!==null)if(Array.isArray(W))for(let E=0,F=N.length;E<F;E++){let O=N[E],R=W[O.materialIndex],M=Math.max(O.start,q.start),L=Math.min(H.count,Math.min(O.start+O.count,q.start+q.count));for(let z=M,B=L;z<B;z+=3){let k=H.getX(z),A=H.getX(z+1),D=H.getX(z+2);if(Z=t$(this,R,J,$,G,U,Y,k,A,D),Z)Z.faceIndex=Math.floor(z/3),Z.face.materialIndex=O.materialIndex,Q.push(Z)}}else{let E=Math.max(0,q.start),F=Math.min(H.count,q.start+q.count);for(let O=E,R=F;O<R;O+=3){let M=H.getX(O),L=H.getX(O+1),z=H.getX(O+2);if(Z=t$(this,W,J,$,G,U,Y,M,L,z),Z)Z.faceIndex=Math.floor(O/3),Q.push(Z)}}else if(X!==void 0)if(Array.isArray(W))for(let E=0,F=N.length;E<F;E++){let O=N[E],R=W[O.materialIndex],M=Math.max(O.start,q.start),L=Math.min(X.count,Math.min(O.start+O.count,q.start+q.count));for(let z=M,B=L;z<B;z+=3){let k=z,A=z+1,D=z+2;if(Z=t$(this,R,J,$,G,U,Y,k,A,D),Z)Z.faceIndex=Math.floor(z/3),Z.face.materialIndex=O.materialIndex,Q.push(Z)}}else{let E=Math.max(0,q.start),F=Math.min(X.count,q.start+q.count);for(let O=E,R=F;O<R;O+=3){let M=O,L=O+1,z=O+2;if(Z=t$(this,W,J,$,G,U,Y,M,L,z),Z)Z.faceIndex=Math.floor(O/3),Q.push(Z)}}}}function $q(J,Q,$,Z,K,W,H,X){let G;if(Q.side===1)G=Z.intersectTriangle(H,W,K,!0,X);else G=Z.intersectTriangle(K,W,H,Q.side===0,X);if(G===null)return null;r$.copy(X),r$.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(r$);if(U<$.near||U>$.far)return null;return{distance:U,point:r$.clone(),object:J}}function t$(J,Q,$,Z,K,W,H,X,G,U){J.getVertexPosition(X,s$),J.getVertexPosition(G,o$),J.getVertexPosition(U,i$);let Y=$q(J,Q,$,Z,s$,o$,i$,R5);if(Y){let N=new g;if(X9.getBarycoord(R5,s$,o$,i$,N),K)Y.uv=X9.getInterpolatedAttribute(K,X,G,U,N,new A0);if(W)Y.uv1=X9.getInterpolatedAttribute(W,X,G,U,N,new A0);if(H){if(Y.normal=X9.getInterpolatedAttribute(H,X,G,U,N,new g),Y.normal.dot(Z.direction)>0)Y.normal.multiplyScalar(-1)}let q={a:X,b:G,c:U,normal:new g,materialIndex:0};X9.getNormal(s$,o$,i$,q.normal),Y.face=q,Y.barycoord=N}return Y}class YH extends B7{constructor(J=null,Q=1,$=1,Z,K,W,H,X,G=1003,U=1003,Y,N){super(null,W,H,X,G,U,Z,K,Y,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var m6=new uQ,Zq=new A0(0.5,0.5),e$=new g;class u6{constructor(J=new A9,Q=new A9,$=new A9,Z=new A9,K=new A9,W=new A9){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(Z),H[4].copy(K),H[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],H=K[1],X=K[2],G=K[3],U=K[4],Y=K[5],N=K[6],q=K[7],E=K[8],F=K[9],O=K[10],R=K[11],M=K[12],L=K[13],z=K[14],B=K[15];if(Z[0].setComponents(G-W,q-U,R-E,B-M).normalize(),Z[1].setComponents(G+W,q+U,R+E,B+M).normalize(),Z[2].setComponents(G+H,q+Y,R+F,B+L).normalize(),Z[3].setComponents(G-H,q-Y,R-F,B-L).normalize(),$)Z[4].setComponents(X,N,O,z).normalize(),Z[5].setComponents(G-X,q-N,R-O,B-z).normalize();else if(Z[4].setComponents(G-X,q-N,R-O,B-z).normalize(),Q===2000)Z[5].setComponents(G+X,q+N,R+O,B+z).normalize();else if(Q===2001)Z[5].setComponents(X,N,O,z).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();m6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();m6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(m6)}intersectsSprite(J){m6.center.set(0,0,0);let Q=Zq.distanceTo(J.center);return m6.radius=0.7071067811865476+Q,m6.applyMatrix4(J.matrixWorld),this.intersectsSphere(m6)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(e$.x=Z.normal.x>0?J.max.x:J.min.x,e$.y=Z.normal.y>0?J.max.y:J.min.y,e$.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(e$)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var M5=new j8;class BZ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(M5.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new u6;$[Z].setFromProjectionMatrix(M5,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new u6;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new BZ().copy(this)}}class zZ extends B7{constructor(J=[],Q=301,$,Z,K,W,H,X,G,U){super(J,Q,$,Z,K,W,H,X,G,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class L6 extends B7{constructor(J,Q,$=1014,Z,K,W,H=1003,X=1003,G,U=1026,Y=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:Y};super(N,Z,K,W,H,X,U,$,G);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new mQ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class VZ extends L6{constructor(J,Q=1014,$=301,Z,K,W=1003,H=1003,X,G=1026){let U={width:J,height:J,depth:1},Y=[U,U,U,U,U,U];super(J,J,Q,$,Z,K,W,H,X,G);this.image=Y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class kZ extends B7{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class sJ extends t7{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let H=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let X=[],G=[],U=[],Y=[],N=0,q=0;E("z","y","x",-1,-1,$,Q,J,W,K,0),E("z","y","x",1,-1,$,Q,-J,W,K,1),E("x","z","y",1,1,J,$,Q,Z,W,2),E("x","z","y",1,-1,J,$,-Q,Z,W,3),E("x","y","z",1,-1,J,Q,$,Z,K,4),E("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(X),this.setAttribute("position",new _8(G,3)),this.setAttribute("normal",new _8(U,3)),this.setAttribute("uv",new _8(Y,2));function E(F,O,R,M,L,z,B,k,A,D,V){let P=z/A,S=B/D,_=z/2,y=B/2,o=k/2,j=A+1,l=D+1,n=0,h=0,$0=new g;for(let c=0;c<l;c++){let T=c*S-y;for(let Z0=0;Z0<j;Z0++){let z0=Z0*P-_;$0[F]=z0*M,$0[O]=T*L,$0[R]=o,G.push($0.x,$0.y,$0.z),$0[F]=0,$0[O]=0,$0[R]=k>0?1:-1,U.push($0.x,$0.y,$0.z),Y.push(Z0/A),Y.push(1-c/D),n+=1}}for(let c=0;c<D;c++)for(let T=0;T<A;T++){let Z0=N+T+j*c,z0=N+T+j*(c+1),t=N+(T+1)+j*(c+1),W0=N+(T+1)+j*c;X.push(Z0,z0,W0),X.push(z0,t,W0),h+=6}H.addGroup(q,h,V),q+=h,N+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new sJ(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class IZ extends t7{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(H(Z),G($),U(),this.setAttribute("position",new _8(K,3)),this.setAttribute("normal",new _8(K.slice(),3)),this.setAttribute("uv",new _8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function H(M){let L=new g,z=new g,B=new g;for(let k=0;k<Q.length;k+=3)q(Q[k+0],L),q(Q[k+1],z),q(Q[k+2],B),X(L,z,B,M)}function X(M,L,z,B){let k=B+1,A=[];for(let D=0;D<=k;D++){A[D]=[];let V=M.clone().lerp(z,D/k),P=L.clone().lerp(z,D/k),S=k-D;for(let _=0;_<=S;_++)if(_===0&&D===k)A[D][_]=V;else A[D][_]=V.clone().lerp(P,_/S)}for(let D=0;D<k;D++)for(let V=0;V<2*(k-D)-1;V++){let P=Math.floor(V/2);if(V%2===0)N(A[D][P+1]),N(A[D+1][P]),N(A[D][P]);else N(A[D][P+1]),N(A[D+1][P+1]),N(A[D+1][P])}}function G(M){let L=new g;for(let z=0;z<K.length;z+=3)L.x=K[z+0],L.y=K[z+1],L.z=K[z+2],L.normalize().multiplyScalar(M),K[z+0]=L.x,K[z+1]=L.y,K[z+2]=L.z}function U(){let M=new g;for(let L=0;L<K.length;L+=3){M.x=K[L+0],M.y=K[L+1],M.z=K[L+2];let z=O(M)/2/Math.PI+0.5,B=R(M)/Math.PI+0.5;W.push(z,1-B)}E(),Y()}function Y(){for(let M=0;M<W.length;M+=6){let L=W[M+0],z=W[M+2],B=W[M+4],k=Math.max(L,z,B),A=Math.min(L,z,B);if(k>0.9&&A<0.1){if(L<0.2)W[M+0]+=1;if(z<0.2)W[M+2]+=1;if(B<0.2)W[M+4]+=1}}}function N(M){K.push(M.x,M.y,M.z)}function q(M,L){let z=M*3;L.x=J[z+0],L.y=J[z+1],L.z=J[z+2]}function E(){let M=new g,L=new g,z=new g,B=new g,k=new A0,A=new A0,D=new A0;for(let V=0,P=0;V<K.length;V+=9,P+=6){M.set(K[V+0],K[V+1],K[V+2]),L.set(K[V+3],K[V+4],K[V+5]),z.set(K[V+6],K[V+7],K[V+8]),k.set(W[P+0],W[P+1]),A.set(W[P+2],W[P+3]),D.set(W[P+4],W[P+5]),B.copy(M).add(L).add(z).divideScalar(3);let S=O(B);F(k,P+0,M,S),F(A,P+2,L,S),F(D,P+4,z,S)}}function F(M,L,z,B){if(B<0&&M.x===1)W[L]=M.x-1;if(z.x===0&&z.z===0)W[L]=B/2/Math.PI+0.5}function O(M){return Math.atan2(M.z,-M.x)}function R(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new IZ(J.vertices,J.indices,J.radius,J.detail)}}class Y9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){n0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,W;if(Q)W=Q;else W=J*$[K-1];let H=0,X=K-1,G;while(H<=X)if(Z=Math.floor(H+(X-H)/2),G=$[Z]-W,G<0)H=Z+1;else if(G>0)X=Z-1;else{X=Z;break}if(Z=X,$[Z]===W)return Z/(K-1);let U=$[Z],N=$[Z+1]-U,q=(W-U)/N;return(Z+q)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let W=this.getPoint(Z),H=this.getPoint(K),X=Q||(W.isVector2?new A0:new g);return X.copy(H).sub(W).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new g,Z=[],K=[],W=[],H=new g,X=new j8;for(let q=0;q<=J;q++){let E=q/J;Z[q]=this.getTangentAt(E,new g)}K[0]=new g,W[0]=new g;let G=Number.MAX_VALUE,U=Math.abs(Z[0].x),Y=Math.abs(Z[0].y),N=Math.abs(Z[0].z);if(U<=G)G=U,$.set(1,0,0);if(Y<=G)G=Y,$.set(0,1,0);if(N<=G)$.set(0,0,1);H.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],H),W[0].crossVectors(Z[0],K[0]);for(let q=1;q<=J;q++){if(K[q]=K[q-1].clone(),W[q]=W[q-1].clone(),H.crossVectors(Z[q-1],Z[q]),H.length()>Number.EPSILON){H.normalize();let E=Math.acos(K8(Z[q-1].dot(Z[q]),-1,1));K[q].applyMatrix4(X.makeRotationAxis(H,E))}W[q].crossVectors(Z[q],K[q])}if(Q===!0){let q=Math.acos(K8(K[0].dot(K[J]),-1,1));if(q/=J,Z[0].dot(H.crossVectors(K[0],K[J]))>0)q=-q;for(let E=1;E<=J;E++)K[E].applyMatrix4(X.makeRotationAxis(Z[E],q*E)),W[E].crossVectors(Z[E],K[E])}return{tangents:Z,normals:K,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class cQ extends Y9{constructor(J=0,Q=0,$=1,Z=1,K=0,W=Math.PI*2,H=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=W,this.aClockwise=H,this.aRotation=X}getPoint(J,Q=new A0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,W=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(W)K=0;else K=Z;if(this.aClockwise===!0&&!W)if(K===Z)K=-Z;else K=K-Z;let H=this.aStartAngle+J*K,X=this.aX+this.xRadius*Math.cos(H),G=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),Y=Math.sin(this.aRotation),N=X-this.aX,q=G-this.aY;X=N*U-q*Y+this.aX,G=N*Y+q*U+this.aY}return $.set(X,G)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class qH extends cQ{constructor(J,Q,$,Z,K,W){super(J,Q,$,$,Z,K,W);this.isArcCurve=!0,this.type="ArcCurve"}}function EH(){let J=0,Q=0,$=0,Z=0;function K(W,H,X,G){J=W,Q=X,$=-3*W+3*H-2*X-G,Z=2*W-2*H+X+G}return{initCatmullRom:function(W,H,X,G,U){K(H,X,U*(X-W),U*(G-H))},initNonuniformCatmullRom:function(W,H,X,G,U,Y,N){let q=(H-W)/U-(X-W)/(U+Y)+(X-H)/Y,E=(X-H)/Y-(G-H)/(Y+N)+(G-X)/N;q*=Y,E*=Y,K(H,X,q,E)},calc:function(W){let H=W*W,X=H*W;return J+Q*W+$*H+Z*X}}}var F5=new g,D5=new g,oK=new EH,iK=new EH,aK=new EH;class nQ extends Y9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new g){let $=Q,Z=this.points,K=Z.length,W=(K-(this.closed?0:1))*J,H=Math.floor(W),X=W-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/K)+1)*K;else if(X===0&&H===K-1)H=K-2,X=1;let G,U;if(this.closed||H>0)G=Z[(H-1)%K];else D5.subVectors(Z[0],Z[1]).add(Z[0]),G=D5;let Y=Z[H%K],N=Z[(H+1)%K];if(this.closed||H+2<K)U=Z[(H+2)%K];else F5.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),U=F5;if(this.curveType==="centripetal"||this.curveType==="chordal"){let q=this.curveType==="chordal"?0.5:0.25,E=Math.pow(G.distanceToSquared(Y),q),F=Math.pow(Y.distanceToSquared(N),q),O=Math.pow(N.distanceToSquared(U),q);if(F<0.0001)F=1;if(E<0.0001)E=F;if(O<0.0001)O=F;oK.initNonuniformCatmullRom(G.x,Y.x,N.x,U.x,E,F,O),iK.initNonuniformCatmullRom(G.y,Y.y,N.y,U.y,E,F,O),aK.initNonuniformCatmullRom(G.z,Y.z,N.z,U.z,E,F,O)}else if(this.curveType==="catmullrom")oK.initCatmullRom(G.x,Y.x,N.x,U.x,this.tension),iK.initCatmullRom(G.y,Y.y,N.y,U.y,this.tension),aK.initCatmullRom(G.z,Y.z,N.z,U.z,this.tension);return $.set(oK.calc(X),iK.calc(X),aK.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new g().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function O5(J,Q,$,Z,K){let W=(Z-Q)*0.5,H=(K-$)*0.5,X=J*J,G=J*X;return(2*$-2*Z+W+H)*G+(-3*$+3*Z-2*W-H)*X+W*J+$}function Kq(J,Q){let $=1-J;return $*$*Q}function Wq(J,Q){return 2*(1-J)*J*Q}function Hq(J,Q){return J*J*Q}function wQ(J,Q,$,Z){return Kq(J,Q)+Wq(J,$)+Hq(J,Z)}function Xq(J,Q){let $=1-J;return $*$*$*Q}function Gq(J,Q){let $=1-J;return 3*$*$*J*Q}function Uq(J,Q){return 3*(1-J)*J*J*Q}function Yq(J,Q){return J*J*J*Q}function TQ(J,Q,$,Z,K){return Xq(J,Q)+Gq(J,$)+Uq(J,Z)+Yq(J,K)}class CZ extends Y9{constructor(J=new A0,Q=new A0,$=new A0,Z=new A0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new A0){let $=Q,Z=this.v0,K=this.v1,W=this.v2,H=this.v3;return $.set(TQ(J,Z.x,K.x,W.x,H.x),TQ(J,Z.y,K.y,W.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class NH extends Y9{constructor(J=new g,Q=new g,$=new g,Z=new g){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new g){let $=Q,Z=this.v0,K=this.v1,W=this.v2,H=this.v3;return $.set(TQ(J,Z.x,K.x,W.x,H.x),TQ(J,Z.y,K.y,W.y,H.y),TQ(J,Z.z,K.z,W.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class AZ extends Y9{constructor(J=new A0,Q=new A0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new A0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class RH extends Y9{constructor(J=new g,Q=new g){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new g){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new g){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class PZ extends Y9{constructor(J=new A0,Q=new A0,$=new A0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A0){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(wQ(J,Z.x,K.x,W.x),wQ(J,Z.y,K.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class wZ extends Y9{constructor(J=new g,Q=new g,$=new g){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new g){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(wQ(J,Z.x,K.x,W.x),wQ(J,Z.y,K.y,W.y),wQ(J,Z.z,K.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class TZ extends Y9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new A0){let $=Q,Z=this.points,K=(Z.length-1)*J,W=Math.floor(K),H=K-W,X=Z[W===0?W:W-1],G=Z[W],U=Z[W>Z.length-2?Z.length-1:W+1],Y=Z[W>Z.length-3?Z.length-1:W+2];return $.set(O5(H,X.x,G.x,U.x,Y.x),O5(H,X.y,G.y,U.y,Y.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new A0().fromArray(Z))}return this}}var WZ=Object.freeze({__proto__:null,ArcCurve:qH,CatmullRomCurve3:nQ,CubicBezierCurve:CZ,CubicBezierCurve3:NH,EllipseCurve:cQ,LineCurve:AZ,LineCurve3:RH,QuadraticBezierCurve:PZ,QuadraticBezierCurve3:wZ,SplineCurve:TZ});class MH extends Y9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new WZ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let W=Z[K]-$,H=this.curves[K],X=H.getLength(),G=X===0?0:1-W/X;return H.getPointAt(G,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let W=K[Z],H=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,X=W.getPoints(H);for(let G=0;G<X.length;G++){let U=X[G];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new WZ[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class mJ extends MH{constructor(J){super();if(this.type="Path",this.currentPoint=new A0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new AZ(this.currentPoint.clone(),new A0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new PZ(this.currentPoint.clone(),new A0(J,Q),new A0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,W){let H=new CZ(this.currentPoint.clone(),new A0(J,Q),new A0($,Z),new A0(K,W));return this.curves.push(H),this.currentPoint.set(K,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new TZ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,W){let H=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+H,Q+X,$,Z,K,W),this}absarc(J,Q,$,Z,K,W){return this.absellipse(J,Q,$,$,Z,K,W),this}ellipse(J,Q,$,Z,K,W,H,X){let G=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+G,Q+U,$,Z,K,W,H,X),this}absellipse(J,Q,$,Z,K,W,H,X){let G=new cQ(J,Q,$,Z,K,W,H,X);if(this.curves.length>0){let Y=G.getPoint(0);if(!Y.equals(this.currentPoint))this.lineTo(Y.x,Y.y)}this.curves.push(G);let U=G.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class t6 extends mJ{constructor(J){super(J);this.uuid=i6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new mJ().fromJSON(Z))}return this}}function qq(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,W=bX(J,0,K,$,!0),H=[];if(!W||W.next===W.prev)return H;let X,G,U;if(Z)W=Fq(J,Q,W,$);if(J.length>80*$){X=J[0],G=J[1];let Y=X,N=G;for(let q=$;q<K;q+=$){let E=J[q],F=J[q+1];if(E<X)X=E;if(F<G)G=F;if(E>Y)Y=E;if(F>N)N=F}U=Math.max(Y-X,N-G),U=U!==0?32767/U:0}return jQ(W,H,$,X,G,U,0),H}function bX(J,Q,$,Z,K){let W;if(K===Pq(J,Q,$,Z)>0)for(let H=Q;H<$;H+=Z)W=L5(H/Z|0,J[H],J[H+1],W);else for(let H=$-Z;H>=Q;H-=Z)W=L5(H/Z|0,J[H],J[H+1],W);if(W&&dJ(W,W.next))bQ(W),W=W.next;return W}function l6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(dJ($,$.next)||x8($.prev,$,$.next)===0)){if(bQ($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function jQ(J,Q,$,Z,K,W,H){if(!J)return;if(!H&&W)zq(J,Z,K,W);let X=J;while(J.prev!==J.next){let{prev:G,next:U}=J;if(W?Nq(J,Z,K,W):Eq(J)){Q.push(G.i,J.i,U.i),bQ(J),J=U.next,X=U.next;continue}if(J=U,J===X){if(!H)jQ(l6(J),Q,$,Z,K,W,1);else if(H===1)J=Rq(l6(J),Q),jQ(J,Q,$,Z,K,W,2);else if(H===2)Mq(J,Q,$,Z,K,W);break}}}function Eq(J){let Q=J.prev,$=J,Z=J.next;if(x8(Q,$,Z)>=0)return!1;let K=Q.x,W=$.x,H=Z.x,X=Q.y,G=$.y,U=Z.y,Y=Math.min(K,W,H),N=Math.min(X,G,U),q=Math.max(K,W,H),E=Math.max(X,G,U),F=Z.next;while(F!==Q){if(F.x>=Y&&F.x<=q&&F.y>=N&&F.y<=E&&CQ(K,X,W,G,H,U,F.x,F.y)&&x8(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function Nq(J,Q,$,Z){let K=J.prev,W=J,H=J.next;if(x8(K,W,H)>=0)return!1;let X=K.x,G=W.x,U=H.x,Y=K.y,N=W.y,q=H.y,E=Math.min(X,G,U),F=Math.min(Y,N,q),O=Math.max(X,G,U),R=Math.max(Y,N,q),M=tK(E,F,Q,$,Z),L=tK(O,R,Q,$,Z),z=J.prevZ,B=J.nextZ;while(z&&z.z>=M&&B&&B.z<=L){if(z.x>=E&&z.x<=O&&z.y>=F&&z.y<=R&&z!==K&&z!==H&&CQ(X,Y,G,N,U,q,z.x,z.y)&&x8(z.prev,z,z.next)>=0)return!1;if(z=z.prevZ,B.x>=E&&B.x<=O&&B.y>=F&&B.y<=R&&B!==K&&B!==H&&CQ(X,Y,G,N,U,q,B.x,B.y)&&x8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}while(z&&z.z>=M){if(z.x>=E&&z.x<=O&&z.y>=F&&z.y<=R&&z!==K&&z!==H&&CQ(X,Y,G,N,U,q,z.x,z.y)&&x8(z.prev,z,z.next)>=0)return!1;z=z.prevZ}while(B&&B.z<=L){if(B.x>=E&&B.x<=O&&B.y>=F&&B.y<=R&&B!==K&&B!==H&&CQ(X,Y,G,N,U,q,B.x,B.y)&&x8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function Rq(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!dJ(Z,K)&&xX(Z,$,$.next,K)&&_Q(Z,K)&&_Q(K,Z))Q.push(Z.i,$.i,K.i),bQ($),bQ($.next),$=J=K;$=$.next}while($!==J);return l6($)}function Mq(J,Q,$,Z,K,W){let H=J;do{let X=H.next.next;while(X!==H.prev){if(H.i!==X.i&&Iq(H,X)){let G=hX(H,X);H=l6(H,H.next),G=l6(G,G.next),jQ(H,Q,$,Z,K,W,0),jQ(G,Q,$,Z,K,W,0);return}X=X.next}H=H.next}while(H!==J)}function Fq(J,Q,$,Z){let K=[];for(let W=0,H=Q.length;W<H;W++){let X=Q[W]*Z,G=W<H-1?Q[W+1]*Z:J.length,U=bX(J,X,G,Z,!1);if(U===U.next)U.steiner=!0;K.push(kq(U))}K.sort(Dq);for(let W=0;W<K.length;W++)$=Oq(K[W],$);return $}function Dq(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function Oq(J,Q){let $=Lq(J,Q);if(!$)return Q;let Z=hX($,J);return l6(Z,Z.next),l6($,$.next)}function Lq(J,Q){let $=Q,Z=J.x,K=J.y,W=-1/0,H;if(dJ(J,$))return $;do{if(dJ(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let N=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=Z&&N>W){if(W=N,H=$.x<$.next.x?$:$.next,N===Z)return H}}$=$.next}while($!==Q);if(!H)return null;let X=H,G=H.x,U=H.y,Y=1/0;$=H;do{if(Z>=$.x&&$.x>=G&&Z!==$.x&&yX(K<U?Z:W,K,G,U,K<U?W:Z,K,$.x,$.y)){let N=Math.abs(K-$.y)/(Z-$.x);if(_Q($,J)&&(N<Y||N===Y&&($.x>H.x||$.x===H.x&&Bq(H,$))))H=$,Y=N}$=$.next}while($!==X);return H}function Bq(J,Q){return x8(J.prev,J,Q.prev)<0&&x8(Q.next,J,J.next)<0}function zq(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=tK(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,Vq(K)}function Vq(J){let Q,$=1;do{let Z=J,K;J=null;let W=null;Q=0;while(Z){Q++;let H=Z,X=0;for(let U=0;U<$;U++)if(X++,H=H.nextZ,!H)break;let G=$;while(X>0||G>0&&H){if(X!==0&&(G===0||!H||Z.z<=H.z))K=Z,Z=Z.nextZ,X--;else K=H,H=H.nextZ,G--;if(W)W.nextZ=K;else J=K;K.prevZ=W,W=K}Z=H}W.nextZ=null,$*=2}while(Q>1);return J}function tK(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function kq(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function yX(J,Q,$,Z,K,W,H,X){return(K-H)*(Q-X)>=(J-H)*(W-X)&&(J-H)*(Z-X)>=($-H)*(Q-X)&&($-H)*(W-X)>=(K-H)*(Z-X)}function CQ(J,Q,$,Z,K,W,H,X){return!(J===H&&Q===X)&&yX(J,Q,$,Z,K,W,H,X)}function Iq(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!Cq(J,Q)&&(_Q(J,Q)&&_Q(Q,J)&&Aq(J,Q)&&(x8(J.prev,J,Q.prev)||x8(J,Q.prev,Q))||dJ(J,Q)&&x8(J.prev,J,J.next)>0&&x8(Q.prev,Q,Q.next)>0)}function x8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function dJ(J,Q){return J.x===Q.x&&J.y===Q.y}function xX(J,Q,$,Z){let K=QZ(x8(J,Q,$)),W=QZ(x8(J,Q,Z)),H=QZ(x8($,Z,J)),X=QZ(x8($,Z,Q));if(K!==W&&H!==X)return!0;if(K===0&&JZ(J,$,Q))return!0;if(W===0&&JZ(J,Z,Q))return!0;if(H===0&&JZ($,J,Z))return!0;if(X===0&&JZ($,Q,Z))return!0;return!1}function JZ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function QZ(J){return J>0?1:J<0?-1:0}function Cq(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&xX($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function _Q(J,Q){return x8(J.prev,J,J.next)<0?x8(J,Q,J.next)>=0&&x8(J,J.prev,Q)>=0:x8(J,Q,J.prev)<0||x8(J,J.next,Q)<0}function Aq(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&K<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function hX(J,Q){let $=eK(J.i,J.x,J.y),Z=eK(Q.i,Q.x,Q.y),K=J.next,W=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,W.next=Z,Z.prev=W,Z}function L5(J,Q,$,Z){let K=eK(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function bQ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function eK(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pq(J,Q,$,Z){let K=0;for(let W=Q,H=$-Z;W<$;W+=Z)K+=(J[H]-J[W])*(J[W+1]+J[H+1]),H=W;return K}class fX{static triangulate(J,Q,$=2){return qq(J,Q,$)}}class d6{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return d6.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];B5(J),z5($,J);let W=J.length;Q.forEach(B5);for(let X=0;X<Q.length;X++)Z.push(W),W+=Q[X].length,z5($,Q[X]);let H=fX.triangulate($,Z);for(let X=0;X<H.length;X+=3)K.push(H.slice(X,X+3));return K}}function B5(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function z5(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class sQ extends t7{constructor(J=new t6([new A0(0.5,0.5),new A0(-0.5,0.5),new A0(-0.5,-0.5),new A0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let H=0,X=J.length;H<X;H++){let G=J[H];W(G)}this.setAttribute("position",new _8(Z,3)),this.setAttribute("uv",new _8(K,2)),this.computeVertexNormals();function W(H){let X=[],G=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,Y=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,q=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,E=Q.bevelSize!==void 0?Q.bevelSize:q-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,O=Q.bevelSegments!==void 0?Q.bevelSegments:3,R=Q.extrudePath,M=Q.UVGenerator!==void 0?Q.UVGenerator:wq,L,z=!1,B,k,A,D;if(R){L=R.getSpacedPoints(U),z=!0,N=!1;let i=R.isCatmullRomCurve3?R.closed:!1;B=R.computeFrenetFrames(U,i),k=new g,A=new g,D=new g}if(!N)O=0,q=0,E=0,F=0;let V=H.extractPoints(G),P=V.shape,S=V.holes;if(!d6.isClockWise(P)){P=P.reverse();for(let i=0,H0=S.length;i<H0;i++){let q0=S[i];if(d6.isClockWise(q0))S[i]=q0.reverse()}}function y(i){let k0=i[0];for(let v=1;v<=i.length;v++){let b0=v%i.length,y0=i[b0],o0=y0.x-k0.x,m0=y0.y-k0.y,J8=o0*o0+m0*m0,f=Math.max(Math.abs(y0.x),Math.abs(y0.y),Math.abs(k0.x),Math.abs(k0.y)),z8=0.000000000000000000010000000000000001*f*f;if(J8<=z8){i.splice(b0,1),v--;continue}k0=y0}}y(P),S.forEach(y);let o=S.length,j=P;for(let i=0;i<o;i++){let H0=S[i];P=P.concat(H0)}function l(i,H0,q0){if(!H0)i0("ExtrudeGeometry: vec does not exist");return i.clone().addScaledVector(H0,q0)}let n=P.length;function h(i,H0,q0){let k0,v,b0,y0=i.x-H0.x,o0=i.y-H0.y,m0=q0.x-i.x,J8=q0.y-i.y,f=y0*y0+o0*o0,z8=y0*J8-o0*m0;if(Math.abs(z8)>Number.EPSILON){let d0=Math.sqrt(f),F8=Math.sqrt(m0*m0+J8*J8),Y0=H0.x-o0/d0,Q8=H0.y+y0/d0,x0=q0.x-J8/F8,u0=q0.y+m0/F8,w8=((x0-Y0)*J8-(u0-Q8)*m0)/(y0*J8-o0*m0);k0=Y0+y0*w8-i.x,v=Q8+o0*w8-i.y;let w=k0*k0+v*v;if(w<=2)return new A0(k0,v);else b0=Math.sqrt(w/2)}else{let d0=!1;if(y0>Number.EPSILON){if(m0>Number.EPSILON)d0=!0}else if(y0<-Number.EPSILON){if(m0<-Number.EPSILON)d0=!0}else if(Math.sign(o0)===Math.sign(J8))d0=!0;if(d0)k0=-o0,v=y0,b0=Math.sqrt(f);else k0=y0,v=o0,b0=Math.sqrt(f/2)}return new A0(k0/b0,v/b0)}let $0=[];for(let i=0,H0=j.length,q0=H0-1,k0=i+1;i<H0;i++,q0++,k0++){if(q0===H0)q0=0;if(k0===H0)k0=0;$0[i]=h(j[i],j[q0],j[k0])}let c=[],T,Z0=$0.concat();for(let i=0,H0=o;i<H0;i++){let q0=S[i];T=[];for(let k0=0,v=q0.length,b0=v-1,y0=k0+1;k0<v;k0++,b0++,y0++){if(b0===v)b0=0;if(y0===v)y0=0;T[k0]=h(q0[k0],q0[b0],q0[y0])}c.push(T),Z0=Z0.concat(T)}let z0;if(O===0)z0=d6.triangulateShape(j,S);else{let i=[],H0=[];for(let q0=0;q0<O;q0++){let k0=q0/O,v=q*Math.cos(k0*Math.PI/2),b0=E*Math.sin(k0*Math.PI/2)+F;for(let y0=0,o0=j.length;y0<o0;y0++){let m0=l(j[y0],$0[y0],b0);if(O0(m0.x,m0.y,-v),k0===0)i.push(m0)}for(let y0=0,o0=o;y0<o0;y0++){let m0=S[y0];T=c[y0];let J8=[];for(let f=0,z8=m0.length;f<z8;f++){let d0=l(m0[f],T[f],b0);if(O0(d0.x,d0.y,-v),k0===0)J8.push(d0)}if(k0===0)H0.push(J8)}}z0=d6.triangulateShape(i,H0)}let t=z0.length,W0=E+F;for(let i=0;i<n;i++){let H0=N?l(P[i],Z0[i],W0):P[i];if(!z)O0(H0.x,H0.y,0);else A.copy(B.normals[0]).multiplyScalar(H0.x),k.copy(B.binormals[0]).multiplyScalar(H0.y),D.copy(L[0]).add(A).add(k),O0(D.x,D.y,D.z)}for(let i=1;i<=U;i++)for(let H0=0;H0<n;H0++){let q0=N?l(P[H0],Z0[H0],W0):P[H0];if(!z)O0(q0.x,q0.y,Y/U*i);else A.copy(B.normals[i]).multiplyScalar(q0.x),k.copy(B.binormals[i]).multiplyScalar(q0.y),D.copy(L[i]).add(A).add(k),O0(D.x,D.y,D.z)}for(let i=O-1;i>=0;i--){let H0=i/O,q0=q*Math.cos(H0*Math.PI/2),k0=E*Math.sin(H0*Math.PI/2)+F;for(let v=0,b0=j.length;v<b0;v++){let y0=l(j[v],$0[v],k0);O0(y0.x,y0.y,Y+q0)}for(let v=0,b0=S.length;v<b0;v++){let y0=S[v];T=c[v];for(let o0=0,m0=y0.length;o0<m0;o0++){let J8=l(y0[o0],T[o0],k0);if(!z)O0(J8.x,J8.y,Y+q0);else O0(J8.x,J8.y+L[U-1].y,L[U-1].x+q0)}}}V0(),j0();function V0(){let i=Z.length/3;if(N){let H0=0,q0=n*H0;for(let k0=0;k0<t;k0++){let v=z0[k0];l0(v[2]+q0,v[1]+q0,v[0]+q0)}H0=U+O*2,q0=n*H0;for(let k0=0;k0<t;k0++){let v=z0[k0];l0(v[0]+q0,v[1]+q0,v[2]+q0)}}else{for(let H0=0;H0<t;H0++){let q0=z0[H0];l0(q0[2],q0[1],q0[0])}for(let H0=0;H0<t;H0++){let q0=z0[H0];l0(q0[0]+n*U,q0[1]+n*U,q0[2]+n*U)}}$.addGroup(i,Z.length/3-i,0)}function j0(){let i=Z.length/3,H0=0;P0(j,H0),H0+=j.length;for(let q0=0,k0=S.length;q0<k0;q0++){let v=S[q0];P0(v,H0),H0+=v.length}$.addGroup(i,Z.length/3-i,1)}function P0(i,H0){let q0=i.length;while(--q0>=0){let k0=q0,v=q0-1;if(v<0)v=i.length-1;for(let b0=0,y0=U+O*2;b0<y0;b0++){let o0=n*b0,m0=n*(b0+1),J8=H0+k0+o0,f=H0+v+o0,z8=H0+v+m0,d0=H0+k0+m0;s0(J8,f,z8,d0)}}}function O0(i,H0,q0){X.push(i),X.push(H0),X.push(q0)}function l0(i,H0,q0){_0(i),_0(H0),_0(q0);let k0=Z.length/3,v=M.generateTopUV($,Z,k0-3,k0-2,k0-1);c0(v[0]),c0(v[1]),c0(v[2])}function s0(i,H0,q0,k0){_0(i),_0(H0),_0(k0),_0(H0),_0(q0),_0(k0);let v=Z.length/3,b0=M.generateSideWallUV($,Z,v-6,v-3,v-2,v-1);c0(b0[0]),c0(b0[1]),c0(b0[3]),c0(b0[1]),c0(b0[2]),c0(b0[3])}function _0(i){Z.push(X[i*3+0]),Z.push(X[i*3+1]),Z.push(X[i*3+2])}function c0(i){K.push(i.x),K.push(i.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return Tq(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,W=J.shapes.length;K<W;K++){let H=Q[J.shapes[K]];$.push(H)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new WZ[Z.type]().fromJSON(Z);return new sQ($,J.options)}}var wq={generateTopUV:function(J,Q,$,Z,K){let W=Q[$*3],H=Q[$*3+1],X=Q[Z*3],G=Q[Z*3+1],U=Q[K*3],Y=Q[K*3+1];return[new A0(W,H),new A0(X,G),new A0(U,Y)]},generateSideWallUV:function(J,Q,$,Z,K,W){let H=Q[$*3],X=Q[$*3+1],G=Q[$*3+2],U=Q[Z*3],Y=Q[Z*3+1],N=Q[Z*3+2],q=Q[K*3],E=Q[K*3+1],F=Q[K*3+2],O=Q[W*3],R=Q[W*3+1],M=Q[W*3+2];if(Math.abs(X-Y)<Math.abs(H-U))return[new A0(H,1-G),new A0(U,1-N),new A0(q,1-F),new A0(O,1-M)];else return[new A0(X,1-G),new A0(Y,1-N),new A0(E,1-F),new A0(R,1-M)]}};function Tq(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class oJ extends IZ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new oJ(J.radius,J.detail)}}class e6 extends t7{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,H=Math.floor($),X=Math.floor(Z),G=H+1,U=X+1,Y=J/H,N=Q/X,q=[],E=[],F=[],O=[];for(let R=0;R<U;R++){let M=R*N-W;for(let L=0;L<G;L++){let z=L*Y-K;E.push(z,-M,0),F.push(0,0,1),O.push(L/H),O.push(1-R/X)}}for(let R=0;R<X;R++)for(let M=0;M<H;M++){let L=M+G*R,z=M+G*(R+1),B=M+1+G*(R+1),k=M+1+G*R;q.push(L,z,k),q.push(z,B,k)}this.setIndex(q),this.setAttribute("position",new _8(E,3)),this.setAttribute("normal",new _8(F,3)),this.setAttribute("uv",new _8(O,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new e6(J.width,J.height,J.widthSegments,J.heightSegments)}}class oQ extends t7{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(W+H,Math.PI),G=0,U=[],Y=new g,N=new g,q=[],E=[],F=[],O=[];for(let R=0;R<=$;R++){let M=[],L=R/$,z=W+L*H,B=J*Math.cos(z),k=Math.sqrt(J*J-B*B),A=0;if(R===0&&W===0)A=0.5/Q;else if(R===$&&X===Math.PI)A=-0.5/Q;for(let D=0;D<=Q;D++){let V=D/Q,P=Z+V*K;Y.x=-k*Math.cos(P),Y.y=B,Y.z=k*Math.sin(P),E.push(Y.x,Y.y,Y.z),N.copy(Y).normalize(),F.push(N.x,N.y,N.z),O.push(V+A,1-L),M.push(G++)}U.push(M)}for(let R=0;R<$;R++)for(let M=0;M<Q;M++){let L=U[R][M+1],z=U[R][M],B=U[R+1][M],k=U[R+1][M+1];if(R!==0||W>0)q.push(L,z,k);if(R!==$-1||X<Math.PI)q.push(z,B,k)}this.setIndex(q),this.setAttribute("position",new _8(E,3)),this.setAttribute("normal",new _8(F,3)),this.setAttribute("uv",new _8(O,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new oQ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class iJ extends t7{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:H},$=Math.floor($),Z=Math.floor(Z);let X=[],G=[],U=[],Y=[],N=new g,q=new g,E=new g;for(let F=0;F<=$;F++){let O=W+F/$*H;for(let R=0;R<=Z;R++){let M=R/Z*K;q.x=(J+Q*Math.cos(O))*Math.cos(M),q.y=(J+Q*Math.cos(O))*Math.sin(M),q.z=Q*Math.sin(O),G.push(q.x,q.y,q.z),N.x=J*Math.cos(M),N.y=J*Math.sin(M),E.subVectors(q,N).normalize(),U.push(E.x,E.y,E.z),Y.push(R/Z),Y.push(F/$)}}for(let F=1;F<=$;F++)for(let O=1;O<=Z;O++){let R=(Z+1)*F+O-1,M=(Z+1)*(F-1)+O-1,L=(Z+1)*(F-1)+O,z=(Z+1)*F+O;X.push(R,M,z),X.push(M,L,z)}this.setIndex(X),this.setAttribute("position",new _8(G,3)),this.setAttribute("normal",new _8(U,3)),this.setAttribute("uv",new _8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new iJ(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class iQ extends t7{constructor(J=new wZ(new g(-1,-1,0),new g(-1,1,0),new g(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let W=J.computeFrenetFrames(Q,K);this.tangents=W.tangents,this.normals=W.normals,this.binormals=W.binormals;let H=new g,X=new g,G=new A0,U=new g,Y=[],N=[],q=[],E=[];F(),this.setIndex(E),this.setAttribute("position",new _8(Y,3)),this.setAttribute("normal",new _8(N,3)),this.setAttribute("uv",new _8(q,2));function F(){for(let L=0;L<Q;L++)O(L);O(K===!1?Q:0),M(),R()}function O(L){U=J.getPointAt(L/Q,U);let z=W.normals[L],B=W.binormals[L];for(let k=0;k<=Z;k++){let A=k/Z*Math.PI*2,D=Math.sin(A),V=-Math.cos(A);X.x=V*z.x+D*B.x,X.y=V*z.y+D*B.y,X.z=V*z.z+D*B.z,X.normalize(),N.push(X.x,X.y,X.z),H.x=U.x+$*X.x,H.y=U.y+$*X.y,H.z=U.z+$*X.z,Y.push(H.x,H.y,H.z)}}function R(){for(let L=1;L<=Q;L++)for(let z=1;z<=Z;z++){let B=(Z+1)*(L-1)+(z-1),k=(Z+1)*L+(z-1),A=(Z+1)*L+z,D=(Z+1)*(L-1)+z;E.push(B,k,D),E.push(k,A,D)}}function M(){for(let L=0;L<=Q;L++)for(let z=0;z<=Z;z++)G.x=L/Q,G.y=z/Z,q.push(G.x,G.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new iQ(new WZ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function JJ(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(V5(K))if(K.isRenderTargetTexture)n0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(V5(K[0])){let W=[];for(let H=0,X=K.length;H<X;H++)W[H]=K[H].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function z7(J){let Q={};for(let $=0;$<J.length;$++){let Z=JJ(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function V5(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function Sq(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function FH(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return q8.workingColorSpace}var vX={clone:JJ,merge:z7},jq=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_q=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class t9 extends r6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jq,this.fragmentShader=_q,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=JJ(J.uniforms),this.uniformsGroups=Sq(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new e0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new A0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new g().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new h8().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new r0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new j8().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class DH extends t9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class aQ extends r6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new e0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new e0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new A0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class QJ extends aQ{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new A0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return K8(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new e0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new e0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new e0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return p6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){p6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class OH extends r6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class LH extends r6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function yJ(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function $Z(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class $J{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let H=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let H=Q[1];if(J<H)$=2,K=H;for(let X=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let H=$+W>>>1;if(J<Q[H])W=H;else $=H+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class BH extends $J{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,H=Z[K],X=Z[W];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,H=2*Q-$;break;case 2402:K=Z.length-2,H=Q+Z[K]-Z[K+1];break;default:K=J,H=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,X=2*$-Q;break;case 2402:W=1,X=$+Z[1]-Z[0];break;default:W=J-1,X=Q}let G=($-Q)*0.5,U=this.valueSize;this._weightPrev=G/(Q-H),this._weightNext=G/(X-$),this._offsetPrev=K*U,this._offsetNext=W*U}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,X=J*H,G=X-H,U=this._offsetPrev,Y=this._offsetNext,N=this._weightPrev,q=this._weightNext,E=($-Q)/(Z-Q),F=E*E,O=F*E,R=-N*O+2*N*F-N*E,M=(1+N)*O+(-1.5-2*N)*F+(-0.5+N)*E+1,L=(-1-q)*O+(1.5+q)*F+0.5*E,z=q*O-q*F;for(let B=0;B!==H;++B)K[B]=R*W[U+B]+M*W[G+B]+L*W[X+B]+z*W[Y+B];return K}}class zH extends $J{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,X=J*H,G=X-H,U=($-Q)/(Z-Q),Y=1-U;for(let N=0;N!==H;++N)K[N]=W[G+N]*Y+W[X+N]*U;return K}}class VH extends $J{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class kH extends $J{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,X=J*H,G=X-H,U=this.inTangents,Y=this.outTangents;if(!U||!Y){let E=($-Q)/(Z-Q),F=1-E;for(let O=0;O!==H;++O)K[O]=W[G+O]*F+W[X+O]*E;return K}let N=H*2,q=J-1;for(let E=0;E!==H;++E){let F=W[G+E],O=W[X+E],R=q*N+E*2,M=Y[R],L=Y[R+1],z=J*N+E*2,B=U[z],k=U[z+1],A=yq($,Q,M,B,Z);K[E]=gX(A,F,L,k,O)}return K}}function gX(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function bq(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function yq(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let H=0;H<8;H++){let X=gX(W,Q,$,Z,K)-J;if(Math.abs(X)<0.0000000001)break;let G=bq(W,Q,$,Z,K);if(Math.abs(G)<0.0000000001)break;W=Math.max(0,Math.min(1,W-X/G))}return W}class q9{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=yJ(Q,this.TimeBufferType),this.values=yJ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:yJ(J.times,Array),values:yJ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if($Z(J.settings))$.settings={inTangents:yJ(J.settings.inTangents,Array),outTangents:yJ(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new VH(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new zH(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new BH(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new kH(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return n0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if($Z(this.settings))k5(this.settings.inTangents,J),k5(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if($Z(this.settings))I5(this.settings.inTangents,J),I5(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let H=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*H,W*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)i0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)i0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let H=0;H!==K;H++){let X=$[H];if(typeof X==="number"&&isNaN(X)){i0("KeyframeTrack: Time is not a valid number.",this,H,X),J=!1;break}if(W!==null&&W>X){i0("KeyframeTrack: Out of order keys.",this,H,X,W),J=!1;break}W=X}if(Z!==void 0){if(IY(Z))for(let H=0,X=Z.length;H!==X;++H){let G=Z[H];if(isNaN(G)){i0("KeyframeTrack: Value is not a valid number.",this,H,G),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let H=1;H<K;++H){let X=!1,G=J[H],U=J[H+1];if(G!==U&&(H!==1||G!==J[0]))if(!Z){let Y=H*$,N=Y-$,q=Y+$;for(let E=0;E!==$;++E){let F=Q[Y+E];if(F!==Q[N+E]||F!==Q[q+E]){X=!0;break}}}else X=!0;if(X){if(H!==W){J[W]=J[H];let Y=H*$,N=W*$;for(let q=0;q!==$;++q)Q[N+q]=Q[Y+q]}++W}}if(K>0){J[W]=J[K];for(let H=K*$,X=W*$,G=0;G!==$;++G)Q[X+G]=Q[H+G];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,$Z(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function k5(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function I5(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}q9.prototype.ValueTypeName="";q9.prototype.TimeBufferType=Float32Array;q9.prototype.ValueBufferType=Float32Array;q9.prototype.DefaultInterpolation=2301;class ZJ extends q9{constructor(J,Q,$){super(J,Q,$)}}ZJ.prototype.ValueTypeName="bool";ZJ.prototype.ValueBufferType=Array;ZJ.prototype.DefaultInterpolation=2300;ZJ.prototype.InterpolantFactoryMethodLinear=void 0;ZJ.prototype.InterpolantFactoryMethodSmooth=void 0;class IH extends q9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}IH.prototype.ValueTypeName="color";class CH extends q9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}CH.prototype.ValueTypeName="number";class AH extends $J{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,X=($-Q)/(Z-Q),G=J*H;for(let U=G+H;G!==U;G+=4)r9.slerpFlat(K,0,W,G-H,W,G,X);return K}}class SZ extends q9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new AH(this.times,this.values,this.getValueSize(),J)}}SZ.prototype.ValueTypeName="quaternion";SZ.prototype.InterpolantFactoryMethodSmooth=void 0;class KJ extends q9{constructor(J,Q,$){super(J,Q,$)}}KJ.prototype.ValueTypeName="string";KJ.prototype.ValueBufferType=Array;KJ.prototype.DefaultInterpolation=2300;KJ.prototype.InterpolantFactoryMethodLinear=void 0;KJ.prototype.InterpolantFactoryMethodSmooth=void 0;class PH extends q9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}PH.prototype.ValueTypeName="vector";class wH{constructor(J,Q,$){let Z=this,K=!1,W=0,H=0,X=void 0,G=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,K===!1){if(Z.onStart!==void 0)Z.onStart(U,W,H)}K=!0},this.itemEnd=function(U){if(W++,Z.onProgress!==void 0)Z.onProgress(U,W,H);if(W===H){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(U){if(Z.onError!==void 0)Z.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,Y){return G.push(U,Y),this},this.removeHandler=function(U){let Y=G.indexOf(U);if(Y!==-1)G.splice(Y,2);return this},this.getHandler=function(U){for(let Y=0,N=G.length;Y<N;Y+=2){let q=G[Y],E=G[Y+1];if(q.global)q.lastIndex=0;if(q.test(U))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var mX=new wH;class TH{constructor(J){if(this.manager=J!==void 0?J:mX,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}TH.DEFAULT_MATERIAL_NAME="__DEFAULT";class jZ extends X7{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new e0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class _Z extends jZ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(X7.DEFAULT_UP),this.updateMatrix(),this.groundColor=new e0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var rK=new j8,C5=new g,A5=new g;class SH{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new A0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new j8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new u6,this._frameExtents=new A0(1,1),this._viewportCount=1,this._viewports=[new h8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;C5.setFromMatrixPosition(J.matrixWorld),Q.position.copy(C5),A5.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(A5),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){rK.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(rK,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,H=Z?Z.w/K.y:1,X=Z?Z.x/K.x:0,G=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+X,0,0.5*H,0,0.5*H+G,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+X,0,0.5*H,0,0.5*H+G,0,0,0.5,0.5,0,0,0,1);Q.multiply(rK)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var ZZ=new g,KZ=new r9,C9=new g;class bZ extends X7{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new j8,this.projectionMatrix=new j8,this.projectionMatrixInverse=new j8,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(ZZ,KZ,C9),C9.x===1&&C9.y===1&&C9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ZZ,KZ,C9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(ZZ,KZ,C9),C9.x===1&&C9.y===1&&C9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ZZ,KZ,C9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var R6=new g,P5=new A0,w5=new A0;class d7 extends bZ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=gJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(AQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return gJ*2*Math.atan(Math.tan(AQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){R6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(R6.x,R6.y).multiplyScalar(-J/R6.z),R6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(R6.x,R6.y).multiplyScalar(-J/R6.z)}getViewSize(J,Q){return this.getViewBounds(J,P5,w5),Q.subVectors(w5,P5)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(AQ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:G}=W;K+=W.offsetX*Z/X,Q-=W.offsetY*$/G,Z*=W.width/X,$*=W.height/G}let H=this.filmOffset;if(H!==0)K+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class yZ extends bZ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,H=Z+Q,X=Z-Q;if(this.view!==null&&this.view.enabled){let G=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=G*this.view.offsetX,W=K+G*this.view.width,H-=U*this.view.offsetY,X=H-U*this.view.height}this.projectionMatrix.makeOrthographic(K,W,H,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class dX extends SH{constructor(){super(new yZ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class xZ extends jZ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(X7.DEFAULT_UP),this.updateMatrix(),this.target=new X7,this.shadow=new dX}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var xJ=-90,hJ=1;class rQ extends X7{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new d7(xJ,hJ,J,Q);Z.layers=this.layers,this.add(Z);let K=new d7(xJ,hJ,J,Q);K.layers=this.layers,this.add(K);let W=new d7(xJ,hJ,J,Q);W.layers=this.layers,this.add(W);let H=new d7(xJ,hJ,J,Q);H.layers=this.layers,this.add(H);let X=new d7(xJ,hJ,J,Q);X.layers=this.layers,this.add(X);let G=new d7(xJ,hJ,J,Q);G.layers=this.layers,this.add(G)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,H,X]=Q;for(let G of Q)this.remove(G);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let G of Q)this.add(G),G.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,H,X,G,U]=this.children,Y=J.getRenderTarget(),N=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let O=!1;if(J.isWebGLRenderer===!0)O=J.state.buffers.depth.getReversed();else O=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),O&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),O&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),O&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,Z),O&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,4,Z),O&&J.autoClear===!1)J.clearDepth();if(J.render(Q,G),$.texture.mipmapsAutoUpdate=F,J.setRenderTarget($,5,Z),O&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(Y,N,q),J.xr.enabled=E,$.texture.needsPMREMUpdate=!0}}class jH extends d7{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var _H="\\[\\]\\.:\\/",xq=new RegExp("["+_H+"]","g"),bH="[^"+_H+"]",hq="[^"+_H.replace("\\.","")+"]",fq=/((?:WC+[\/:])*)/.source.replace("WC",bH),vq=/(WCOD+)?/.source.replace("WCOD",hq),gq=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bH),mq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bH),dq=new RegExp("^"+fq+vq+gq+mq+"$"),pq=["material","materials","bones","map"];class pX{constructor(J,Q,$){let Z=$||O8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class O8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||O8.parseTrackName(Q),this.node=O8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new O8(J,Q,$);else return new O8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(xq,"")}static parseTrackName(J){let Q=dq.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(pq.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let H=K[W];if(H.name===Q||H.uuid===Q)return H;let X=$(H.children);if(X)return X}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=O8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){n0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let G=Q.objectIndex;switch($){case"materials":if(!J.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){i0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){i0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===G){G=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){i0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){i0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(G!==void 0){if(J[G]===void 0){i0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[G]}}let W=J[Z];if(W===void 0){let G=Q.nodeName;i0("PropertyBinding: Trying to update property for track: "+G+"."+Z+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}X=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))X=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}O8.Composite=pX;O8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};O8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};O8.prototype.GetterByBindingType=[O8.prototype._getValue_direct,O8.prototype._getValue_array,O8.prototype._getValue_arrayElement,O8.prototype._getValue_toArray];O8.prototype.SetterByBindingTypeAndVersioning=[[O8.prototype._setValue_direct,O8.prototype._setValue_direct_setNeedsUpdate,O8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[O8.prototype._setValue_array,O8.prototype._setValue_array_setNeedsUpdate,O8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[O8.prototype._setValue_arrayElement,O8.prototype._setValue_arrayElement_setNeedsUpdate,O8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[O8.prototype._setValue_fromArray,O8.prototype._setValue_fromArray_setNeedsUpdate,O8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dO=new Float32Array(1);class uX{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}function yH(J,Q,$,Z){let K=uq(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function uq(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)n0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function qG(){let J=null,Q=!1,$=null,Z=null;function K(W,H){Z=J.requestAnimationFrame(K),$(W,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function lq(J){let Q=new WeakMap;function $(X,G){let{array:U,usage:Y}=X,N=U.byteLength,q=J.createBuffer();J.bindBuffer(G,q),J.bufferData(G,U,Y),X.onUploadCallback();let E;if(U instanceof Float32Array)E=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)E=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(X.isFloat16BufferAttribute)E=J.HALF_FLOAT;else E=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)E=J.SHORT;else if(U instanceof Uint32Array)E=J.UNSIGNED_INT;else if(U instanceof Int32Array)E=J.INT;else if(U instanceof Int8Array)E=J.BYTE;else if(U instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:q,type:E,bytesPerElement:U.BYTES_PER_ELEMENT,version:X.version,size:N}}function Z(X,G,U){let{array:Y,updateRanges:N}=G;if(J.bindBuffer(U,X),N.length===0)J.bufferSubData(U,0,Y);else{N.sort((E,F)=>E.start-F.start);let q=0;for(let E=1;E<N.length;E++){let F=N[q],O=N[E];if(O.start<=F.start+F.count+1)F.count=Math.max(F.count,O.start+O.count-F.start);else++q,N[q]=O}N.length=q+1;for(let E=0,F=N.length;E<F;E++){let O=N[E];J.bufferSubData(U,O.start*Y.BYTES_PER_ELEMENT,Y,O.start,O.count)}G.clearUpdateRanges()}G.onUploadCallback()}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;let G=Q.get(X);if(G)J.deleteBuffer(G.buffer),Q.delete(X)}function H(X,G){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let Y=Q.get(X);if(!Y||Y.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let U=Q.get(X);if(U===void 0)Q.set(X,$(X,G));else if(U.version<X.version){if(U.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(U.buffer,X,G),U.version=X.version}}return{get:K,remove:W,update:H}}var cq=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nq=`#ifdef USE_ALPHAHASH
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
#endif`,sq=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oq=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iq=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aq=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rq=`#ifdef USE_AOMAP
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
#endif`,tq=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eq=`#ifdef USE_BATCHING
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
#endif`,JE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$E=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ZE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KE=`#ifdef USE_IRIDESCENCE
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
#endif`,WE=`#ifdef USE_BUMPMAP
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
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,EE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,NE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RE=`#define PI 3.141592653589793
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
} // validated`,ME=`vec3 transformedNormal = objectNormal;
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
#endif`,FE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,DE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BE="gl_FragColor = linearToOutputTexel( gl_FragColor );",zE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VE=`#ifdef USE_ENVMAP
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
#endif`,kE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,CE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AE=`#ifdef USE_ENVMAP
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
#endif`,PE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jE=`#ifdef USE_GRADIENTMAP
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
}`,_E=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hE=`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,fE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dE=`PhysicalMaterial material;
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
#endif`,pE=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,uE=`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,cE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,sE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JN=`#if defined( USE_POINTS_UV )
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
#endif`,QN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$N=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KN=`#if defined( USE_MORPHCOLORS )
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
#endif`,WN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HN=`#ifdef USE_MORPHTARGETS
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
#endif`,XN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NN=`#ifdef USE_NORMALMAP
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
#endif`,RN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ON=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,TN=`float getShadowMask() {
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
}`,SN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jN=`#ifdef USE_SKINNING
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
#endif`,_N=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bN=`#ifdef USE_SKINNING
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
#endif`,yN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vN=`#ifdef USE_TRANSMISSION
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
#endif`,gN=`#ifdef USE_TRANSMISSION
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
#endif`,mN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cN=`uniform sampler2D t2D;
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
}`,nN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sN=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aN=`#include <common>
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
}`,rN=`#if DEPTH_PACKING == 3200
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
}`,tN=`#define DISTANCE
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
}`,eN=`#define DISTANCE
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
}`,JR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$R=`uniform float scale;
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
}`,ZR=`uniform vec3 diffuse;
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
}`,KR=`#include <common>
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
}`,WR=`uniform vec3 diffuse;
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
}`,HR=`#define LAMBERT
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
}`,XR=`#define LAMBERT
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
}`,GR=`#define MATCAP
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
}`,UR=`#define MATCAP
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
}`,YR=`#define NORMAL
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
}`,qR=`#define NORMAL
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
}`,ER=`#define PHONG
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
}`,NR=`#define PHONG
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
}`,RR=`#define STANDARD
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
}`,MR=`#define STANDARD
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
}`,FR=`#define TOON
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
}`,DR=`#define TOON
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
}`,OR=`uniform float size;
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
}`,LR=`uniform vec3 diffuse;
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
}`,BR=`#include <common>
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
}`,zR=`uniform vec3 color;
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
}`,VR=`uniform float rotation;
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
}`,kR=`uniform vec3 diffuse;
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
}`,$8={alphahash_fragment:cq,alphahash_pars_fragment:nq,alphamap_fragment:sq,alphamap_pars_fragment:oq,alphatest_fragment:iq,alphatest_pars_fragment:aq,aomap_fragment:rq,aomap_pars_fragment:tq,batching_pars_vertex:eq,batching_vertex:JE,begin_vertex:QE,beginnormal_vertex:$E,bsdfs:ZE,iridescence_fragment:KE,bumpmap_pars_fragment:WE,clipping_planes_fragment:HE,clipping_planes_pars_fragment:XE,clipping_planes_pars_vertex:GE,clipping_planes_vertex:UE,color_fragment:YE,color_pars_fragment:qE,color_pars_vertex:EE,color_vertex:NE,common:RE,defaultnormal_vertex:ME,displacementmap_pars_vertex:FE,displacementmap_vertex:DE,emissivemap_fragment:OE,emissivemap_pars_fragment:LE,colorspace_fragment:BE,colorspace_pars_fragment:zE,envmap_fragment:VE,envmap_common_pars_fragment:kE,envmap_pars_fragment:IE,envmap_pars_vertex:CE,envmap_physical_pars_fragment:hE,envmap_vertex:AE,fog_vertex:PE,fog_pars_vertex:wE,fog_fragment:TE,fog_pars_fragment:SE,gradientmap_pars_fragment:jE,lightmap_pars_fragment:_E,lights_lambert_fragment:bE,lights_lambert_pars_fragment:yE,lights_pars_begin:xE,lights_toon_fragment:fE,lights_toon_pars_fragment:vE,lights_phong_fragment:gE,lights_phong_pars_fragment:mE,lights_physical_fragment:dE,lights_physical_pars_fragment:pE,lights_fragment_begin:uE,lights_fragment_maps:lE,lights_fragment_end:cE,lightprobes_pars_fragment:nE,logdepthbuf_fragment:sE,logdepthbuf_pars_fragment:oE,logdepthbuf_pars_vertex:iE,logdepthbuf_vertex:aE,map_fragment:rE,map_pars_fragment:tE,map_particle_fragment:eE,map_particle_pars_fragment:JN,metalnessmap_fragment:QN,metalnessmap_pars_fragment:$N,morphinstance_vertex:ZN,morphcolor_vertex:KN,morphnormal_vertex:WN,morphtarget_pars_vertex:HN,morphtarget_vertex:XN,normal_fragment_begin:GN,normal_fragment_maps:UN,normal_pars_fragment:YN,normal_pars_vertex:qN,normal_vertex:EN,normalmap_pars_fragment:NN,clearcoat_normal_fragment_begin:RN,clearcoat_normal_fragment_maps:MN,clearcoat_pars_fragment:FN,iridescence_pars_fragment:DN,opaque_fragment:ON,packing:LN,premultiplied_alpha_fragment:BN,project_vertex:zN,dithering_fragment:VN,dithering_pars_fragment:kN,roughnessmap_fragment:IN,roughnessmap_pars_fragment:CN,shadowmap_pars_fragment:AN,shadowmap_pars_vertex:PN,shadowmap_vertex:wN,shadowmask_pars_fragment:TN,skinbase_vertex:SN,skinning_pars_vertex:jN,skinning_vertex:_N,skinnormal_vertex:bN,specularmap_fragment:yN,specularmap_pars_fragment:xN,tonemapping_fragment:hN,tonemapping_pars_fragment:fN,transmission_fragment:vN,transmission_pars_fragment:gN,uv_pars_fragment:mN,uv_pars_vertex:dN,uv_vertex:pN,worldpos_vertex:uN,background_vert:lN,background_frag:cN,backgroundCube_vert:nN,backgroundCube_frag:sN,cube_vert:oN,cube_frag:iN,depth_vert:aN,depth_frag:rN,distance_vert:tN,distance_frag:eN,equirect_vert:JR,equirect_frag:QR,linedashed_vert:$R,linedashed_frag:ZR,meshbasic_vert:KR,meshbasic_frag:WR,meshlambert_vert:HR,meshlambert_frag:XR,meshmatcap_vert:GR,meshmatcap_frag:UR,meshnormal_vert:YR,meshnormal_frag:qR,meshphong_vert:ER,meshphong_frag:NR,meshphysical_vert:RR,meshphysical_frag:MR,meshtoon_vert:FR,meshtoon_frag:DR,points_vert:OR,points_frag:LR,shadow_vert:BR,shadow_frag:zR,sprite_vert:VR,sprite_frag:kR},w0={common:{diffuse:{value:new e0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new r0}},envmap:{envMap:{value:null},envMapRotation:{value:new r0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new r0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new r0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new r0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new r0},normalScale:{value:new A0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new r0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new r0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new r0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new r0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new e0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new e0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0},uvTransform:{value:new r0}},sprite:{diffuse:{value:new e0(16777215)},opacity:{value:1},center:{value:new A0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}}},j9={basic:{uniforms:z7([w0.common,w0.specularmap,w0.envmap,w0.aomap,w0.lightmap,w0.fog]),vertexShader:$8.meshbasic_vert,fragmentShader:$8.meshbasic_frag},lambert:{uniforms:z7([w0.common,w0.specularmap,w0.envmap,w0.aomap,w0.lightmap,w0.emissivemap,w0.bumpmap,w0.normalmap,w0.displacementmap,w0.fog,w0.lights,{emissive:{value:new e0(0)},envMapIntensity:{value:1}}]),vertexShader:$8.meshlambert_vert,fragmentShader:$8.meshlambert_frag},phong:{uniforms:z7([w0.common,w0.specularmap,w0.envmap,w0.aomap,w0.lightmap,w0.emissivemap,w0.bumpmap,w0.normalmap,w0.displacementmap,w0.fog,w0.lights,{emissive:{value:new e0(0)},specular:{value:new e0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$8.meshphong_vert,fragmentShader:$8.meshphong_frag},standard:{uniforms:z7([w0.common,w0.envmap,w0.aomap,w0.lightmap,w0.emissivemap,w0.bumpmap,w0.normalmap,w0.displacementmap,w0.roughnessmap,w0.metalnessmap,w0.fog,w0.lights,{emissive:{value:new e0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$8.meshphysical_vert,fragmentShader:$8.meshphysical_frag},toon:{uniforms:z7([w0.common,w0.aomap,w0.lightmap,w0.emissivemap,w0.bumpmap,w0.normalmap,w0.displacementmap,w0.gradientmap,w0.fog,w0.lights,{emissive:{value:new e0(0)}}]),vertexShader:$8.meshtoon_vert,fragmentShader:$8.meshtoon_frag},matcap:{uniforms:z7([w0.common,w0.bumpmap,w0.normalmap,w0.displacementmap,w0.fog,{matcap:{value:null}}]),vertexShader:$8.meshmatcap_vert,fragmentShader:$8.meshmatcap_frag},points:{uniforms:z7([w0.points,w0.fog]),vertexShader:$8.points_vert,fragmentShader:$8.points_frag},dashed:{uniforms:z7([w0.common,w0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$8.linedashed_vert,fragmentShader:$8.linedashed_frag},depth:{uniforms:z7([w0.common,w0.displacementmap]),vertexShader:$8.depth_vert,fragmentShader:$8.depth_frag},normal:{uniforms:z7([w0.common,w0.bumpmap,w0.normalmap,w0.displacementmap,{opacity:{value:1}}]),vertexShader:$8.meshnormal_vert,fragmentShader:$8.meshnormal_frag},sprite:{uniforms:z7([w0.sprite,w0.fog]),vertexShader:$8.sprite_vert,fragmentShader:$8.sprite_frag},background:{uniforms:{uvTransform:{value:new r0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$8.background_vert,fragmentShader:$8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new r0}},vertexShader:$8.backgroundCube_vert,fragmentShader:$8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$8.cube_vert,fragmentShader:$8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$8.equirect_vert,fragmentShader:$8.equirect_frag},distance:{uniforms:z7([w0.common,w0.displacementmap,{referencePosition:{value:new g},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:$8.distance_vert,fragmentShader:$8.distance_frag},shadow:{uniforms:z7([w0.lights,w0.fog,{color:{value:new e0(0)},opacity:{value:1}}]),vertexShader:$8.shadow_vert,fragmentShader:$8.shadow_frag}};j9.physical={uniforms:z7([j9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new r0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new r0},clearcoatNormalScale:{value:new A0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new r0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new r0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new r0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new r0},sheen:{value:0},sheenColor:{value:new e0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new r0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new r0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new r0},transmissionSamplerSize:{value:new A0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new r0},attenuationDistance:{value:0},attenuationColor:{value:new e0(0)},specularColor:{value:new e0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new r0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new r0},anisotropyVector:{value:new A0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new r0}}]),vertexShader:$8.meshphysical_vert,fragmentShader:$8.meshphysical_frag};var hZ={r:0,b:0,g:0},IR=new j8,EG=new r0;EG.set(-1,0,0,0,1,0,0,0,1);function CR(J,Q,$,Z,K,W){let H=new e0(0),X=K===!0?0:1,G,U,Y=null,N=0,q=null;function E(L){let z=L.isScene===!0?L.background:null;if(z&&z.isTexture){let B=L.backgroundBlurriness>0;z=Q.get(z,B)}return z}function F(L){let z=!1,B=E(L);if(B===null)R(H,X);else if(B&&B.isColor)R(B,1),z=!0;let k=J.xr.getEnvironmentBlendMode();if(k==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(k==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||z)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function O(L,z){let B=E(z);if(B&&B.isCubeTexture){if(U===void 0)U=new G7(new sJ(1,1,1),new t9({name:"BackgroundCubeMaterial",uniforms:JJ(j9.backgroundCube.uniforms),vertexShader:j9.backgroundCube.vertexShader,fragmentShader:j9.backgroundCube.fragmentShader,side:p7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(k,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(U);if(U.material.uniforms.envMap.value=B,U.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(IR.makeRotationFromEuler(z.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(EG);if(U.material.toneMapped=q8.getTransfer(B.colorSpace)!==I8,Y!==B||N!==B.version||q!==J.toneMapping)U.material.needsUpdate=!0,Y=B,N=B.version,q=J.toneMapping;U.layers.enableAll(),L.unshift(U,U.geometry,U.material,0,0,null)}else if(B&&B.isTexture){if(G===void 0)G=new G7(new e6(2,2),new t9({name:"BackgroundMaterial",uniforms:JJ(j9.background.uniforms),vertexShader:j9.background.vertexShader,fragmentShader:j9.background.fragmentShader,side:uJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),Object.defineProperty(G.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(G);if(G.material.uniforms.t2D.value=B,G.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,G.material.toneMapped=q8.getTransfer(B.colorSpace)!==I8,B.matrixAutoUpdate===!0)B.updateMatrix();if(G.material.uniforms.uvTransform.value.copy(B.matrix),Y!==B||N!==B.version||q!==J.toneMapping)G.material.needsUpdate=!0,Y=B,N=B.version,q=J.toneMapping;G.layers.enableAll(),L.unshift(G,G.geometry,G.material,0,0,null)}}function R(L,z){L.getRGB(hZ,FH(J)),$.buffers.color.setClear(hZ.r,hZ.g,hZ.b,z,W)}function M(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0}return{getClearColor:function(){return H},setClearColor:function(L,z=1){H.set(L),X=z,R(H,X)},getClearAlpha:function(){return X},setClearAlpha:function(L){X=L,R(H,X)},render:F,addToRenderList:O,dispose:M}}function AR(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=q(null),W=K,H=!1;function X(_,y,o,j,l){let n=!1,h=N(_,j,o,y);if(W!==h)W=h,U(W.object);if(n=E(_,j,o,l),n)F(_,j,o,l);if(l!==null)Q.update(l,J.ELEMENT_ARRAY_BUFFER);if(n||H){if(H=!1,B(_,y,o,j),l!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(l).buffer)}}function G(){return J.createVertexArray()}function U(_){return J.bindVertexArray(_)}function Y(_){return J.deleteVertexArray(_)}function N(_,y,o,j){let l=j.wireframe===!0,n=Z[y.id];if(n===void 0)n={},Z[y.id]=n;let h=_.isInstancedMesh===!0?_.id:0,$0=n[h];if($0===void 0)$0={},n[h]=$0;let c=$0[o.id];if(c===void 0)c={},$0[o.id]=c;let T=c[l];if(T===void 0)T=q(G()),c[l]=T;return T}function q(_){let y=[],o=[],j=[];for(let l=0;l<$;l++)y[l]=0,o[l]=0,j[l]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:o,attributeDivisors:j,object:_,attributes:{},index:null}}function E(_,y,o,j){let l=W.attributes,n=y.attributes,h=0,$0=o.getAttributes();for(let c in $0)if($0[c].location>=0){let Z0=l[c],z0=n[c];if(z0===void 0){if(c==="instanceMatrix"&&_.instanceMatrix)z0=_.instanceMatrix;if(c==="instanceColor"&&_.instanceColor)z0=_.instanceColor}if(Z0===void 0)return!0;if(Z0.attribute!==z0)return!0;if(z0&&Z0.data!==z0.data)return!0;h++}if(W.attributesNum!==h)return!0;if(W.index!==j)return!0;return!1}function F(_,y,o,j){let l={},n=y.attributes,h=0,$0=o.getAttributes();for(let c in $0)if($0[c].location>=0){let Z0=n[c];if(Z0===void 0){if(c==="instanceMatrix"&&_.instanceMatrix)Z0=_.instanceMatrix;if(c==="instanceColor"&&_.instanceColor)Z0=_.instanceColor}let z0={};if(z0.attribute=Z0,Z0&&Z0.data)z0.data=Z0.data;l[c]=z0,h++}W.attributes=l,W.attributesNum=h,W.index=j}function O(){let _=W.newAttributes;for(let y=0,o=_.length;y<o;y++)_[y]=0}function R(_){M(_,0)}function M(_,y){let{newAttributes:o,enabledAttributes:j,attributeDivisors:l}=W;if(o[_]=1,j[_]===0)J.enableVertexAttribArray(_),j[_]=1;if(l[_]!==y)J.vertexAttribDivisor(_,y),l[_]=y}function L(){let{newAttributes:_,enabledAttributes:y}=W;for(let o=0,j=y.length;o<j;o++)if(y[o]!==_[o])J.disableVertexAttribArray(o),y[o]=0}function z(_,y,o,j,l,n,h){if(h===!0)J.vertexAttribIPointer(_,y,o,l,n);else J.vertexAttribPointer(_,y,o,j,l,n)}function B(_,y,o,j){O();let l=j.attributes,n=o.getAttributes(),h=y.defaultAttributeValues;for(let $0 in n){let c=n[$0];if(c.location>=0){let T=l[$0];if(T===void 0){if($0==="instanceMatrix"&&_.instanceMatrix)T=_.instanceMatrix;if($0==="instanceColor"&&_.instanceColor)T=_.instanceColor}if(T!==void 0){let{normalized:Z0,itemSize:z0}=T,t=Q.get(T);if(t===void 0)continue;let{buffer:W0,type:V0,bytesPerElement:j0}=t,P0=V0===J.INT||V0===J.UNSIGNED_INT||T.gpuType===qW;if(T.isInterleavedBufferAttribute){let O0=T.data,l0=O0.isInterleavedBuffer===!0?O0.stride:O0.itemSize,s0=T.offset;if(O0.isInstancedInterleavedBuffer||O0.isInstancedBufferAttribute){for(let _0=0;_0<c.locationSize;_0++)M(c.location+_0,O0.meshPerAttribute);if(_.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=O0.meshPerAttribute*O0.count}else for(let _0=0;_0<c.locationSize;_0++)R(c.location+_0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let _0=0;_0<c.locationSize;_0++)z(c.location+_0,z0/c.locationSize,V0,Z0,l0*j0,(s0+z0/c.locationSize*_0)*j0,P0)}else{if(T.isInstancedBufferAttribute){for(let O0=0;O0<c.locationSize;O0++)M(c.location+O0,T.meshPerAttribute);if(_.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=T.meshPerAttribute*T.count}else for(let O0=0;O0<c.locationSize;O0++)R(c.location+O0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let O0=0;O0<c.locationSize;O0++)z(c.location+O0,z0/c.locationSize,V0,Z0,z0*j0,z0/c.locationSize*O0*j0,P0)}}else if(h!==void 0){let Z0=h[$0];if(Z0!==void 0)switch(Z0.length){case 2:J.vertexAttrib2fv(c.location,Z0);break;case 3:J.vertexAttrib3fv(c.location,Z0);break;case 4:J.vertexAttrib4fv(c.location,Z0);break;default:J.vertexAttrib1fv(c.location,Z0)}}}}L()}function k(){P();for(let _ in Z){let y=Z[_];for(let o in y){let j=y[o];for(let l in j){let n=j[l];for(let h in n)Y(n[h].object),delete n[h];delete j[l]}}delete Z[_]}}function A(_){if(Z[_.id]===void 0)return;let y=Z[_.id];for(let o in y){let j=y[o];for(let l in j){let n=j[l];for(let h in n)Y(n[h].object),delete n[h];delete j[l]}}delete Z[_.id]}function D(_){for(let y in Z){let o=Z[y];for(let j in o){let l=o[j];if(l[_.id]===void 0)continue;let n=l[_.id];for(let h in n)Y(n[h].object),delete n[h];delete l[_.id]}}}function V(_){for(let y in Z){let o=Z[y],j=_.isInstancedMesh===!0?_.id:0,l=o[j];if(l===void 0)continue;for(let n in l){let h=l[n];for(let $0 in h)Y(h[$0].object),delete h[$0];delete l[n]}if(delete o[j],Object.keys(o).length===0)delete Z[y]}}function P(){if(S(),H=!0,W===K)return;W=K,U(W.object)}function S(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:X,reset:P,resetDefaultState:S,dispose:k,releaseStatesOfGeometry:A,releaseStatesOfObject:V,releaseStatesOfProgram:D,initAttributes:O,enableAttribute:R,disableUnusedAttributes:L}}function PR(J,Q,$){let Z;function K(G){Z=G}function W(G,U){J.drawArrays(Z,G,U),$.update(U,Z,1)}function H(G,U,Y){if(Y===0)return;J.drawArraysInstanced(Z,G,U,Y),$.update(U,Z,Y)}function X(G,U,Y){if(Y===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,G,0,U,0,Y);let q=0;for(let E=0;E<Y;E++)q+=U[E];$.update(q,Z,1)}this.setMode=K,this.render=W,this.renderInstances=H,this.renderMultiDraw=X}function wR(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let D=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function H(D){if(D!==i9&&Z.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(D){let V=D===T9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(D!==V9&&D!==o9&&!V&&Z.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function G(D){if(D==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",Y=G(U);if(Y!==U)n0("WebGLRenderer:",U,"not supported, using",Y,"instead."),U=Y;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)n0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)n0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_TEXTURE_SIZE),R=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),M=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),z=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:G,textureFormatReadable:H,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:q,reversedDepthBuffer:N,maxTextures:E,maxVertexTextures:F,maxTextureSize:O,maxCubemapSize:R,maxAttributes:M,maxVertexUniforms:L,maxVaryings:z,maxFragmentUniforms:B,maxSamples:k,samples:A}}function TR(J){let Q=this,$=null,Z=0,K=!1,W=!1,H=new A9,X=new r0,G={value:null,needsUpdate:!1};this.uniform=G,this.numPlanes=0,this.numIntersection=0,this.init=function(N,q){let E=N.length!==0||q||Z!==0||K;return K=q,Z=N.length,E},this.beginShadows=function(){W=!0,Y(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(N,q){$=Y(N,q,0)},this.setState=function(N,q,E){let{clippingPlanes:F,clipIntersection:O,clipShadows:R}=N,M=J.get(N);if(!K||F===null||F.length===0||W&&!R)if(W)Y(null);else U();else{let L=W?0:Z,z=L*4,B=M.clippingState||null;G.value=B,B=Y(F,q,z,E);for(let k=0;k!==z;++k)B[k]=$[k];M.clippingState=B,this.numIntersection=O?this.numPlanes:0,this.numPlanes+=L}};function U(){if(G.value!==$)G.value=$,G.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function Y(N,q,E,F){let O=N!==null?N.length:0,R=null;if(O!==0){if(R=G.value,F!==!0||R===null){let M=E+O*4,L=q.matrixWorldInverse;if(X.getNormalMatrix(L),R===null||R.length<M)R=new Float32Array(M);for(let z=0,B=E;z!==O;++z,B+=4)H.copy(N[z]).applyMatrix4(L,X),H.normal.toArray(R,B),R[B+3]=H.constant}G.value=R,G.needsUpdate=!0}return Q.numPlanes=O,Q.numIntersection=0,R}}class vZ extends U9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new zZ(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new sJ(5,5,5),K=new t9({name:"CubemapFromEquirect",uniforms:JJ($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:p7,blending:c6});K.uniforms.tEquirect.value=Q;let W=new G7(Z,K),H=Q.minFilter;if(Q.minFilter===F6)Q.minFilter=G9;return new rQ(1,10,this).update(J,W),Q.minFilter=H,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}var lX=256,SR=3,jR=20,NG=256,RG=16,_R=3,bR=new g,yR=new e0;class aJ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rQ(1,10,null),this._boxMesh=new G7(new sJ(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:H=bR}=K,X=this._renderer;this._setSize(W);let G=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:Y,autoClearColor:N,autoClearDepth:q,autoClearStencil:E}=X,F=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,F===null)J.background=X.getClearColor(yR);let O=new rQ($,Z,U);if(O.position.copy(H),O.update(X,J),X.autoClear=Y,X.autoClearColor=N,X.autoClearDepth=q,X.autoClearStencil=E,J.background=F,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(G,Q);return this._applyPMREM(G),G}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=sX(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=nX(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(lX,ZH(J))}_fromTexture(J,Q){if(J.mapping===fQ||J.mapping===cJ)this._setSize(J.image.length===0?lX:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=cX(J,!1,!1),$=Math.log2(J)-SR;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=cX(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===fQ||J.mapping===cJ){if(this._cubemapMaterial===null)this._cubemapMaterial=sX();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=nX();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=xR(),this._integrationMaterial=hR();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/RG);for(let W=0;W<=$;W++){let H=aJ.lodToRoughness(W,$);if(W>$-_R)K.roughness.value=H,this._renderCube(J,W,this._integrationMaterial);else{let X=H>0?Math.log2(Q)+0.5*Math.log2(6/(NG*Math.pow(H,4)))+0.5:0;Z.roughness.value=H,Z.lodBias.value=X,this._renderCube(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=fR();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._renderCube(J,0,$),Z.envMap.value=J.texture,this._renderCube(K,0,$)}}function cX(J,Q,$){return new vZ(J,{minFilter:F6,generateMipmaps:Q,type:T9,colorSpace:oW,depthBuffer:$})}function Q$(J,Q,$){return new t9({name:J,uniforms:Q,vertexShader:$8.cube_vert,fragmentShader:$,side:p7,blending:c6,depthTest:!1,depthWrite:!1})}function xR(){return Q$("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${NG}u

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
	`)}function hR(){return Q$("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:RG}},`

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
	`)}function fR(){return Q$("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jR}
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
	`)}function nX(){return Q$("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sX(){return Q$("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vR(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(q,E=!1){if(q===null||q===void 0)return null;if(E)return H(q);return W(q)}function W(q){if(q&&q.isTexture){let E=q.mapping;if(E===HZ||E===XZ)if(Q.has(q)){let F=Q.get(q).texture;return X(F,q.mapping)}else{let F=q.image;if(F&&F.height>0){let O=new vZ(F.height);return O.fromEquirectangularTexture(J,q),Q.set(q,O),q.addEventListener("dispose",U),X(O.texture,q.mapping)}else return null}}return q}function H(q){if(q&&q.isTexture&&q.isPMREMTexture!==!0){let E=q.mapping,F=E===HZ||E===XZ,O=E===fQ||E===cJ;if(F||O){let R=$.get(q),M=R!==void 0?R.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==M){if(Z===null)Z=new aJ(J);return R=F?Z.fromEquirectangular(q,R):Z.fromCubemap(q,R),R.texture.pmremVersion=q.pmremVersion,$.set(q,R),R.texture}else if(R!==void 0)return R.texture;else{let L=q.image;if(F&&L&&L.height>0||O&&L&&G(L)){if(Z===null)Z=new aJ(J);return R=F?Z.fromEquirectangular(q):Z.fromCubemap(q),R.texture.pmremVersion=q.pmremVersion,$.set(q,R),q.addEventListener("dispose",Y),R.texture}else return null}}}return q}function X(q,E){if(E===HZ)q.mapping=fQ;else if(E===XZ)q.mapping=cJ;return q}function G(q){let E=0,F=6;for(let O=0;O<F;O++)if(q[O]!==void 0)E++;return E===F}function U(q){let E=q.target;E.removeEventListener("dispose",U);let F=Q.get(E);if(F!==void 0)Q.delete(E),F.dispose()}function Y(q){let E=q.target;E.removeEventListener("dispose",Y);let F=$.get(E);if(F!==void 0)$.delete(E),F.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:N}}function gR(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)p6("WebGLRenderer: "+Z+" extension not supported.");return K}}}function mR(J,Q,$,Z){let K={},W=new WeakMap,H=new FinalizationRegistry((F)=>delete K[F]);function X(F){G(F.target)}function G(F){if(F.index!==null)Q.remove(F.index);for(let R in F.attributes)Q.remove(F.attributes[R]);F.removeEventListener("dispose",X),delete K[F.id],H.unregister(F);let O=W.get(F);if(O)Q.remove(O),W.delete(F);if(Z.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;$.memory.geometries--}function U(F,O){if(K[O.id]!==void 0)return O;return O.addEventListener("dispose",X),K[O.id]=new WeakRef(O),H.register(O,O.id,O),$.memory.geometries++,O}function Y(F){let O=F.attributes;for(let R in O)Q.update(O[R],J.ARRAY_BUFFER)}function N(F){let O=F.index,R=F.attributes.position,M=0;if(R===void 0)return;let L=O!==null?O.array.length:R.array.length/3-1,B=new(R.count>=65535?LZ:OZ)(Math.ceil(L/3)*6,1),k=B.array;if(O!==null){let D=O.array;M=O.version;for(let V=0,P=0;V<L;V+=3){let S=D[V+0],_=D[V+1],y=D[V+2];k[P++]=S,k[P++]=_,k[P++]=_,k[P++]=y,k[P++]=y,k[P++]=S}}else{M=R.version;for(let D=0,V=0;D<L;D+=3){let P=D+0,S=D+1,_=D+2;k[V++]=P,k[V++]=S,k[V++]=S,k[V++]=_,k[V++]=_,k[V++]=P}}B.version=M;let A=W.get(F);if(A)Q.remove(A);W.set(F,B)}function q(F){let O=W.get(F);if(O){let R=F.index;if(R!==null){if(O.version<R.version)N(F)}}else N(F);return W.get(F)}function E(){for(let F in K){let O=K[F].deref();if(O!==void 0)G(O)}}return{get:U,update:Y,getWireframeAttribute:q,dispose:E}}function dR(J,Q,$){let Z;function K(N){Z=N}let W,H;function X(N){W=N.type,H=N.bytesPerElement}function G(N,q){J.drawElements(Z,q,W,N*H),$.update(q,Z,1)}function U(N,q,E){if(E===0)return;J.drawElementsInstanced(Z,q,W,N*H,E),$.update(q,Z,E)}function Y(N,q,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,q,0,W,N,0,E);let O=0;for(let R=0;R<E;R++)O+=q[R];$.update(O,Z,1)}this.setMode=K,this.setIndex=X,this.render=G,this.renderInstances=U,this.renderMultiDraw=Y}function pR(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,H,X){switch($.calls++,H){case J.TRIANGLES:$.triangles+=X*(W/3);break;case J.LINES:$.lines+=X*(W/2);break;case J.LINE_STRIP:$.lines+=X*(W-1);break;case J.LINE_LOOP:$.lines+=X*W;break;case J.POINTS:$.points+=X*W;break;default:i0("WebGLInfo: Unknown draw mode:",H);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function uR(J,Q,$){let Z=new WeakMap,K=new h8;function W(H,X,G){let U=H.morphTargetInfluences,Y=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,N=Y!==void 0?Y.length:0,q=Z.get(X);if(q===void 0||q.count!==N){let P=function(){D.dispose(),Z.delete(X),X.removeEventListener("dispose",P)};if(q!==void 0)q.texture.dispose();let E=X.morphAttributes.position!==void 0,F=X.morphAttributes.normal!==void 0,O=X.morphAttributes.color!==void 0,R=X.morphAttributes.position||[],M=X.morphAttributes.normal||[],L=X.morphAttributes.color||[],z=0;if(E===!0)z=1;if(F===!0)z=2;if(O===!0)z=3;let B=X.attributes.position.count*z,k=1;if(B>Q.maxTextureSize)k=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let A=new Float32Array(B*k*4*N),D=new FZ(A,B,k,N);D.type=o9,D.needsUpdate=!0;let V=z*4;for(let S=0;S<N;S++){let _=R[S],y=M[S],o=L[S],j=B*k*4*S;for(let l=0;l<_.count;l++){let n=l*V;if(E===!0)K.fromBufferAttribute(_,l),A[j+n+0]=K.x,A[j+n+1]=K.y,A[j+n+2]=K.z,A[j+n+3]=0;if(F===!0)K.fromBufferAttribute(y,l),A[j+n+4]=K.x,A[j+n+5]=K.y,A[j+n+6]=K.z,A[j+n+7]=0;if(O===!0)K.fromBufferAttribute(o,l),A[j+n+8]=K.x,A[j+n+9]=K.y,A[j+n+10]=K.z,A[j+n+11]=o.itemSize===4?K.w:1}}q={count:N,texture:D,size:new A0(B,k)},Z.set(X,q),X.addEventListener("dispose",P)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)G.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let E=0;for(let O=0;O<U.length;O++)E+=U[O];let F=X.morphTargetsRelative?1:1-E;G.getUniforms().setValue(J,"morphTargetBaseInfluence",F),G.getUniforms().setValue(J,"morphTargetInfluences",U)}G.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),G.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:W}}function lR(J,Q,$,Z,K){let W=new WeakMap;function H(U){let Y=K.render.frame,N=U.geometry,q=Q.get(U,N);if(W.get(q)!==Y)Q.update(q),W.set(q,Y);if(U.isInstancedMesh){if(U.hasEventListener("dispose",G)===!1)U.addEventListener("dispose",G);if(W.get(U)!==Y){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);W.set(U,Y)}}if(U.isSkinnedMesh){let E=U.skeleton;if(W.get(E)!==Y)E.update(),W.set(E,Y)}return q}function X(){W=new WeakMap}function G(U){let Y=U.target;if(Y.removeEventListener("dispose",G),Z.releaseStatesOfObject(Y),$.remove(Y.instanceMatrix),Y.instanceColor!==null)$.remove(Y.instanceColor)}return{update:H,dispose:X}}var cR={[WW]:"LINEAR_TONE_MAPPING",[HW]:"REINHARD_TONE_MAPPING",[XW]:"CINEON_TONE_MAPPING",[hQ]:"ACES_FILMIC_TONE_MAPPING",[UW]:"AGX_TONE_MAPPING",[YW]:"NEUTRAL_TONE_MAPPING",[GW]:"CUSTOM_TONE_MAPPING"};function nR(J,Q,$,Z,K,W){let H=new U9(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,G=null,U=null,Y=new t7;Y.setAttribute("position",new _8([-1,3,0,-1,-1,0,3,-1,0],3)),Y.setAttribute("uv",new _8([0,2,0,0,2,0],2));let N=new DH({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new G7(Y,N),E=new yZ(-1,1,1,-1,0,1),F=null,O=null,R=!1,M,L=null,z=[],B=!1;this.setSize=function(k,A){if(H.setSize(k,A),X!==null)X.setSize(k,A);if(G!==null)G.setSize(k,A);for(let D=0;D<z.length;D++){let V=z[D];if(V.setSize)V.setSize(k,A)}},this.setEffects=function(k){z=k,B=z.length>0&&z[0].isRenderPass===!0;let{width:A,height:D}=H;if(z.length>0&&X===null)X=new U9(A,D,{type:T9,depthBuffer:!1,stencilBuffer:!1}),G=new U9(A,D,{type:T9,depthBuffer:!1,stencilBuffer:!1});let V=K===!0&&z.some((P)=>P.needsDepthTexture===!0);if(V!==(H.depthTexture!==null)){if(V===!0&&U===null){if(U=new L6(A,D),W===!0)U.format=O6,U.type=n6}H.dispose(),H.depthTexture=V?U:null,H.resolveDepthBuffer=V,H.storeMultisampledDepthBuffer=V}for(let P=0;P<z.length;P++){let S=z[P];if(S.setSize)S.setSize(A,D);if(V&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(U)}},this.begin=function(k,A){if(R)return!1;if(k.toneMapping===w9&&z.length===0)return!1;if(L=A,A!==null){let{width:D,height:V}=A;if(H.width!==D||H.height!==V)this.setSize(D,V)}if(B===!1)k.setRenderTarget(H);return M=k.toneMapping,k.toneMapping=w9,!0},this.hasRenderPass=function(){return B},this.end=function(k,A){k.toneMapping=M,R=!0;let D=H,V=X;for(let P=0;P<z.length;P++){let S=z[P];if(S.enabled===!1)continue;if(S.render(k,V,D,A),S.needsSwap!==!1)D=V,V=V===X?G:X}if(F!==k.outputColorSpace||O!==k.toneMapping){if(F=k.outputColorSpace,O=k.toneMapping,N.defines={},q8.getTransfer(F)===I8)N.defines.SRGB_TRANSFER="";let P=cR[O];if(P)N.defines[P]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=D.texture,k.setRenderTarget(L),k.render(q,E),L=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){if(H.dispose(),X!==null)X.dispose();if(G!==null)G.dispose();Y.dispose(),N.dispose()}}var MG=new B7,FG=new L6(1,1),DG=new VZ(1),OG=new FZ,LG=new GH,BG=new zZ,oX=[],iX=[],aX=new Float32Array(16),rX=new Float32Array(9),tX=new Float32Array(4);function rJ(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=oX[K];if(W===void 0)W=new Float32Array(K),oX[K]=W;if(Q!==0){Z.toArray(W,0);for(let H=1,X=0;H!==Q;++H)X+=$,J[H].toArray(W,X)}return W}function e8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function J7(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function gZ(J,Q){let $=iX[Q];if($===void 0)$=new Int32Array(Q),iX[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function sR(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function oR(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(e8($,Q))return;J.uniform2fv(this.addr,Q),J7($,Q)}}function iR(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(e8($,Q))return;J.uniform3fv(this.addr,Q),J7($,Q)}}function aR(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(e8($,Q))return;J.uniform4fv(this.addr,Q),J7($,Q)}}function rR(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(e8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),J7($,Q)}else{if(e8($,Z))return;tX.set(Z),J.uniformMatrix2fv(this.addr,!1,tX),J7($,Z)}}function tR(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(e8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),J7($,Q)}else{if(e8($,Z))return;rX.set(Z),J.uniformMatrix3fv(this.addr,!1,rX),J7($,Z)}}function eR(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(e8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),J7($,Q)}else{if(e8($,Z))return;aX.set(Z),J.uniformMatrix4fv(this.addr,!1,aX),J7($,Z)}}function JM(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function QM(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(e8($,Q))return;J.uniform2iv(this.addr,Q),J7($,Q)}}function $M(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(e8($,Q))return;J.uniform3iv(this.addr,Q),J7($,Q)}}function ZM(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(e8($,Q))return;J.uniform4iv(this.addr,Q),J7($,Q)}}function KM(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function WM(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(e8($,Q))return;J.uniform2uiv(this.addr,Q),J7($,Q)}}function HM(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(e8($,Q))return;J.uniform3uiv(this.addr,Q),J7($,Q)}}function XM(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(e8($,Q))return;J.uniform4uiv(this.addr,Q),J7($,Q)}}function mZ(J){if(J.version===0)J.compareFunction=tW,J.needsUpdate=!0;return J}function GM(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=mZ(FG);else W=MG;$.setTexture2D(Q||W,K)}function UM(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||LG,K)}function YM(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=mZ(DG);else W=BG;$.setTextureCube(Q||W,K)}function qM(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||OG,K)}function EM(J){switch(J){case 5126:return sR;case 35664:return oR;case 35665:return iR;case 35666:return aR;case 35674:return rR;case 35675:return tR;case 35676:return eR;case 5124:case 35670:return JM;case 35667:case 35671:return QM;case 35668:case 35672:return $M;case 35669:case 35673:return ZM;case 5125:return KM;case 36294:return WM;case 36295:return HM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return qM}}function NM(J,Q){J.uniform1fv(this.addr,Q)}function RM(J,Q){let $=rJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function MM(J,Q){let $=rJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function FM(J,Q){let $=rJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function DM(J,Q){let $=rJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function OM(J,Q){let $=rJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function LM(J,Q){let $=rJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function BM(J,Q){J.uniform1iv(this.addr,Q)}function zM(J,Q){J.uniform2iv(this.addr,Q)}function VM(J,Q){J.uniform3iv(this.addr,Q)}function kM(J,Q){J.uniform4iv(this.addr,Q)}function IM(J,Q){J.uniform1uiv(this.addr,Q)}function CM(J,Q){J.uniform2uiv(this.addr,Q)}function AM(J,Q){J.uniform3uiv(this.addr,Q)}function PM(J,Q){J.uniform4uiv(this.addr,Q)}function wM(J,Q,$){let Z=this.cache,K=Q.length,W=gZ($,K);if(!e8(Z,W))J.uniform1iv(this.addr,W),J7(Z,W);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=mZ(FG);else H=MG;for(let X=0;X!==K;++X)$.setTexture2D(Q[X]||H,W[X])}function TM(J,Q,$){let Z=this.cache,K=Q.length,W=gZ($,K);if(!e8(Z,W))J.uniform1iv(this.addr,W),J7(Z,W);for(let H=0;H!==K;++H)$.setTexture3D(Q[H]||LG,W[H])}function SM(J,Q,$){let Z=this.cache,K=Q.length,W=gZ($,K);if(!e8(Z,W))J.uniform1iv(this.addr,W),J7(Z,W);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=mZ(DG);else H=BG;for(let X=0;X!==K;++X)$.setTextureCube(Q[X]||H,W[X])}function jM(J,Q,$){let Z=this.cache,K=Q.length,W=gZ($,K);if(!e8(Z,W))J.uniform1iv(this.addr,W),J7(Z,W);for(let H=0;H!==K;++H)$.setTexture2DArray(Q[H]||OG,W[H])}function _M(J){switch(J){case 5126:return NM;case 35664:return RM;case 35665:return MM;case 35666:return FM;case 35674:return DM;case 35675:return OM;case 35676:return LM;case 5124:case 35670:return BM;case 35667:case 35671:return zM;case 35668:case 35672:return VM;case 35669:case 35673:return kM;case 5125:return IM;case 36294:return CM;case 36295:return AM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return jM}}class zG{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=EM(Q.type)}}class VG{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=_M(Q.type)}}class kG{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let H=Z[K];H.setValue(J,Q[H.id],$)}}}var xH=/(\w+)(\])?(\[|\.)?/g;function eX(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function bM(J,Q,$){let Z=J.name,K=Z.length;xH.lastIndex=0;while(!0){let W=xH.exec(Z),H=xH.lastIndex,X=W[1],G=W[2]==="]",U=W[3];if(G)X=X|0;if(U===void 0||U==="["&&H+2===K){eX($,U===void 0?new zG(X,J,Q):new VG(X,J,Q));break}else{let N=$.map[X];if(N===void 0)N=new kG(X),eX($,N);$=N}}}class J${constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let H=J.getActiveUniform(Q,W),X=J.getUniformLocation(Q,H.name);bM(H,X,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let H=Q[K],X=$[H.id];if(X.needsUpdate!==!1)H.setValue(J,X.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function JG(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var yM=37297,xM=0;function hM(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let H=K;H<W;H++){let X=H+1;Z.push(`${X===Q?">":" "} ${X}: ${$[H]}`)}return Z.join(`
`)}var QG=new r0;function fM(J){q8._getMatrix(QG,q8.workingColorSpace,J);let Q=`mat3( ${QG.elements.map(($)=>$.toFixed(4))} )`;switch(q8.getTransfer(J)){case iW:return[Q,"LinearTransferOETF"];case I8:return[Q,"sRGBTransferOETF"];default:return n0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function $G(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let H=/ERROR: 0:(\d+)/.exec(W);if(H){let X=parseInt(H[1]);return $.toUpperCase()+`

`+W+`

`+hM(J.getShaderSource(Q),X)}else return W}function vM(J,Q){let $=fM(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gM={[WW]:"Linear",[HW]:"Reinhard",[XW]:"Cineon",[hQ]:"ACESFilmic",[UW]:"AgX",[YW]:"Neutral",[GW]:"Custom"};function mM(J,Q){let $=gM[Q];if($===void 0)return n0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var fZ=new g;function dM(){q8.getLuminanceCoefficients(fZ);let J=fZ.x.toFixed(4),Q=fZ.y.toFixed(4),$=fZ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function pM(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eQ).join(`
`)}function uM(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function lM(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),H=W.name,X=1;if(W.type===J.FLOAT_MAT2)X=2;if(W.type===J.FLOAT_MAT3)X=3;if(W.type===J.FLOAT_MAT4)X=4;$[H]={type:W.type,location:J.getAttribLocation(Q,H),locationSize:X}}return $}function eQ(J){return J!==""}function ZG(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function KG(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function fH(J){return J.replace(cM,nM)}function nM(J,Q){let $=$8[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return fH($)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function WG(J){return J.replace(sM,oM)}function oM(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function HG(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var iM={[yQ]:"SHADOWMAP_TYPE_PCF",[pJ]:"SHADOWMAP_TYPE_VSM"};function aM(J){return iM[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rM={[cJ]:"ENVMAP_MODE_REFRACTION"};function tM(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return rM[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eM={[HX]:"ENVMAP_BLENDING_MULTIPLY",[XX]:"ENVMAP_BLENDING_MIX",[GX]:"ENVMAP_BLENDING_ADD"};function JF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return eM[J.combine]||"ENVMAP_BLENDING_NONE"}function QF(J,Q,$,Z){let K=J.getContext(),W=$.defines,H=$.vertexShader,X=$.fragmentShader,G=aM($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",Y=tM($),N=JF($),q=pM($),E=uM(W),F=K.createProgram(),O,R,M=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E].filter(eQ).join(`
`),O.length>0)O+=`
`;if(R=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E].filter(eQ).join(`
`),R.length>0)R+=`
`}else O=[HG($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+Y:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+G:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(eQ).join(`
`),R=[HG($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,E,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+Y:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+G:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==w9?"#define TONE_MAPPING":"",$.toneMapping!==w9?$8.tonemapping_pars_fragment:"",$.toneMapping!==w9?mM("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",$8.colorspace_pars_fragment,vM("linearToOutputTexel",$.outputColorSpace),dM(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(eQ).join(`
`);if(H=fH(H),H=ZG(H,$),H=KG(H,$),X=fH(X),X=ZG(X,$),X=KG(X,$),H=WG(H),X=WG(X),$.isRawShaderMaterial!==!0)M=`#version 300 es
`,O=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,R=["#define varying in",$.glslVersion===eW?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===eW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R;let L=M+O+H,z=M+R+X,B=JG(K,K.VERTEX_SHADER,L),k=JG(K,K.FRAGMENT_SHADER,z);if(K.attachShader(F,B),K.attachShader(F,k),$.index0AttributeName!==void 0)K.bindAttribLocation(F,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(F,0,"position");K.linkProgram(F);function A(S){if(J.debug.checkShaderErrors){let _=K.getProgramInfoLog(F)||"",y=K.getShaderInfoLog(B)||"",o=K.getShaderInfoLog(k)||"",j=_.trim(),l=y.trim(),n=o.trim(),h=!0,$0=!0;if(K.getProgramParameter(F,K.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,F,B,k);else{let c=$G(K,B,"vertex"),T=$G(K,k,"fragment");i0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(F,K.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+j+`
`+c+`
`+T)}else if(j!=="")n0("WebGLProgram: Program Info Log:",j);else if(l===""||n==="")$0=!1;if($0)S.diagnostics={runnable:h,programLog:j,vertexShader:{log:l,prefix:O},fragmentShader:{log:n,prefix:R}}}K.deleteShader(B),K.deleteShader(k),D=new J$(K,F),V=lM(K,F)}let D;this.getUniforms=function(){if(D===void 0)A(this);return D};let V;this.getAttributes=function(){if(V===void 0)A(this);return V};let P=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=K.getProgramParameter(F,yM);return P},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(F),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=xM++,this.cacheKey=Q,this.usedTimes=1,this.program=F,this.vertexShader=B,this.fragmentShader=k,this}var $F=0;class IG{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new CG(J),Q.set(J,$);return $}}class CG{constructor(J){this.id=$F++,this.code=J,this.usedTimes=0}}function ZF(J){return J===s6||J===RZ||J===MZ}function KF(J,Q,$,Z,K,W){let H=new DZ,X=new IG,G=new Set,U=[],Y=new Map,N=Z.logarithmicDepthBuffer,q={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(D){if(G.add(D),D===0)return"uv";return`uv${D}`}function F(D,V,P,S,_,y){let o=S.fog,j=_.geometry,l=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?S.environment:null,n=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,h=Q.get(D.envMap||l,n),$0=q[D.type],c=Z.precision;if(D.precision!==null){if(c=Z.getMaxPrecision(D.precision),c!==D.precision)n0("WebGLProgram.getParameters:",D.precision,"not supported, using",c,"instead.")}let T=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Z0=T!==void 0?T.length:0,z0=0;if(j.morphAttributes.position!==void 0)z0=1;if(j.morphAttributes.normal!==void 0)z0=2;if(j.morphAttributes.color!==void 0)z0=3;let t,W0,V0,j0;if($0){let Q0=j9[$0];t=Q0.vertexShader,W0=Q0.fragmentShader}else{t=D.vertexShader,W0=D.fragmentShader;let Q0=X.getVertexShaderStage(D),S0=X.getFragmentShaderStage(D);X.update(D,Q0,S0),V0=Q0.id,j0=S0.id}let P0=J.getRenderTarget(),O0=J.state.buffers.depth.getReversed(),l0=_.isInstancedMesh===!0,s0=_.isBatchedMesh===!0,_0=!!D.map,c0=!!D.matcap,i=!!h,H0=i&&h.isPMREMTexture===!0,q0=!!D.aoMap,k0=!!D.lightMap,v=!!D.bumpMap&&D.wireframe===!1,b0=!!D.normalMap,y0=!!D.displacementMap,o0=!!D.emissiveMap,m0=!!D.metalnessMap,J8=!!D.roughnessMap,f=D.anisotropy>0,z8=D.clearcoat>0,d0=D.diffuseRoughness>0,F8=D.dispersion>0,Y0=D.retroreflectivity>0,Q8=D.iridescence>0,x0=D.sheen>0,u0=D.transmission>0,w8=f&&!!D.anisotropyMap,w=z8&&!!D.clearcoatMap,I=z8&&!!D.clearcoatNormalMap,d=z8&&!!D.clearcoatRoughnessMap,U0=d0&&!!D.diffuseRoughnessMap,K0=Q8&&!!D.iridescenceMap,F0=Q8&&!!D.iridescenceThicknessMap,D0=x0&&!!D.sheenColorMap,m=x0&&!!D.sheenRoughnessMap,e=!!D.specularMap,M0=!!D.specularColorMap,b=!!D.specularIntensityMap,r=u0&&!!D.transmissionMap,a=u0&&!!D.thicknessMap,N0=!!D.gradientMap,R0=!!D.alphaMap,L0=D.alphaTest>0,E0=!!D.alphaHash,X0=!!D.extensions,G0=w9;if(D.toneMapped){if(P0===null||P0.isXRRenderTarget===!0)G0=J.toneMapping}let J0=H0?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,B0={shaderID:$0,shaderType:D.type,shaderName:D.name,vertexShader:t,fragmentShader:W0,defines:D.defines,customVertexShaderID:V0,customFragmentShaderID:j0,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:c,batching:s0,batchingColor:s0&&_._colorsTexture!==null,instancing:l0,instancingColor:l0&&_.instanceColor!==null,instancingMorph:l0&&_.morphTexture!==null,outputColorSpace:P0===null?J.outputColorSpace:P0.isXRRenderTarget===!0?P0.texture.colorSpace:q8.workingColorSpace,alphaToCoverage:!!D.alphaToCoverage,map:_0,matcap:c0,envMap:i,envMapMode:i&&h.mapping,envMapPMREM:H0,envMapMaxLod:H0?J0.length-1:null,envMapSize:H0?J0[0].width:null,aoMap:q0,lightMap:k0,bumpMap:v,normalMap:b0,displacementMap:y0,emissiveMap:o0,normalMapObjectSpace:b0&&D.normalMapType===LX,normalMapTangentSpace:b0&&D.normalMapType===sW,packedNormalMap:b0&&D.normalMapType===sW&&ZF(D.normalMap.format),metalnessMap:m0,roughnessMap:J8,anisotropy:f,anisotropyMap:w8,clearcoat:z8,clearcoatMap:w,clearcoatNormalMap:I,clearcoatRoughnessMap:d,diffuseRoughness:d0,diffuseRoughnessMap:U0,dispersion:F8,retroreflection:Y0,iridescence:Q8,iridescenceMap:K0,iridescenceThicknessMap:F0,sheen:x0,sheenColorMap:D0,sheenRoughnessMap:m,specularMap:e,specularColorMap:M0,specularIntensityMap:b,transmission:u0,transmissionMap:r,thicknessMap:a,gradientMap:N0,opaque:D.transparent===!1&&D.blending===xQ&&D.alphaToCoverage===!1,alphaMap:R0,alphaTest:L0,alphaHash:E0,combine:D.combine,mapUv:_0&&E(D.map.channel),aoMapUv:q0&&E(D.aoMap.channel),lightMapUv:k0&&E(D.lightMap.channel),bumpMapUv:v&&E(D.bumpMap.channel),normalMapUv:b0&&E(D.normalMap.channel),displacementMapUv:y0&&E(D.displacementMap.channel),emissiveMapUv:o0&&E(D.emissiveMap.channel),metalnessMapUv:m0&&E(D.metalnessMap.channel),roughnessMapUv:J8&&E(D.roughnessMap.channel),anisotropyMapUv:w8&&E(D.anisotropyMap.channel),clearcoatMapUv:w&&E(D.clearcoatMap.channel),clearcoatNormalMapUv:I&&E(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:d&&E(D.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U0&&E(D.diffuseRoughnessMap.channel),iridescenceMapUv:K0&&E(D.iridescenceMap.channel),iridescenceThicknessMapUv:F0&&E(D.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&E(D.sheenColorMap.channel),sheenRoughnessMapUv:m&&E(D.sheenRoughnessMap.channel),specularMapUv:e&&E(D.specularMap.channel),specularColorMapUv:M0&&E(D.specularColorMap.channel),specularIntensityMapUv:b&&E(D.specularIntensityMap.channel),transmissionMapUv:r&&E(D.transmissionMap.channel),thicknessMapUv:a&&E(D.thicknessMap.channel),alphaMapUv:R0&&E(D.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(b0||f),vertexNormals:!!j.attributes.normal,vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!j.attributes.uv&&(_0||R0),fog:!!o,useFog:D.fog===!0,fogExp2:!!o&&o.isFogExp2,flatShading:D.wireframe===!1&&(D.flatShading===!0||j.attributes.normal===void 0&&b0===!1&&(D.isMeshLambertMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isMeshPhysicalMaterial)),sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:O0,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Z0,morphTextureStride:z0,numSunLights:V.sun.length,numDirLights:V.directional.length,numPointLights:V.point.length,numSpotLights:V.spot.length,numSpotLightMaps:V.spotLightMap.length,numRectAreaLights:V.rectArea.length,numHemiLights:V.hemi.length,numSunLightShadows:V.sunShadowMap.length,numDirLightShadows:V.directionalShadowMap.length,numPointLightShadows:V.pointShadowMap.length,numSpotLightShadows:V.spotShadowMap.length,numSpotLightShadowsWithMaps:V.numSpotLightShadowsWithMaps,numLightProbes:V.numLightProbes,numLightProbeGrids:y.filter((Q0)=>Q0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:D.dithering,shadowMapEnabled:J.shadowMap.enabled&&P.length>0,shadowMapType:J.shadowMap.type,toneMapping:G0,decodeVideoTexture:_0&&D.map.isVideoTexture===!0&&q8.getTransfer(D.map.colorSpace)===I8,decodeVideoTextureEmissive:o0&&D.emissiveMap.isVideoTexture===!0&&q8.getTransfer(D.emissiveMap.colorSpace)===I8,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===_7,flipSided:D.side===p7,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:X0&&D.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X0&&D.extensions.multiDraw===!0||s0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return B0.vertexUv1s=G.has(1),B0.vertexUv2s=G.has(2),B0.vertexUv3s=G.has(3),G.clear(),B0}function O(D){let V=[];if(D.shaderID)V.push(D.shaderID);else V.push(D.customVertexShaderID),V.push(D.customFragmentShaderID);if(D.defines!==void 0)for(let P in D.defines)V.push(P),V.push(D.defines[P]);if(D.isRawShaderMaterial===!1)R(V,D),M(V,D),V.push(J.outputColorSpace);return V.push(D.customProgramCacheKey),V.join()}function R(D,V){D.push(V.precision),D.push(V.outputColorSpace),D.push(V.envMapMode),D.push(V.envMapPMREM),D.push(V.envMapMaxLod),D.push(V.envMapSize),D.push(V.mapUv),D.push(V.alphaMapUv),D.push(V.lightMapUv),D.push(V.aoMapUv),D.push(V.bumpMapUv),D.push(V.normalMapUv),D.push(V.displacementMapUv),D.push(V.emissiveMapUv),D.push(V.metalnessMapUv),D.push(V.roughnessMapUv),D.push(V.anisotropyMapUv),D.push(V.clearcoatMapUv),D.push(V.clearcoatNormalMapUv),D.push(V.clearcoatRoughnessMapUv),D.push(V.diffuseRoughnessMapUv),D.push(V.iridescenceMapUv),D.push(V.iridescenceThicknessMapUv),D.push(V.sheenColorMapUv),D.push(V.sheenRoughnessMapUv),D.push(V.specularMapUv),D.push(V.specularColorMapUv),D.push(V.specularIntensityMapUv),D.push(V.transmissionMapUv),D.push(V.thicknessMapUv),D.push(V.combine),D.push(V.fogExp2),D.push(V.sizeAttenuation),D.push(V.morphTargetsCount),D.push(V.numSunLights),D.push(V.numDirLights),D.push(V.numPointLights),D.push(V.numSpotLights),D.push(V.numSpotLightMaps),D.push(V.numHemiLights),D.push(V.numRectAreaLights),D.push(V.numSunLightShadows),D.push(V.numDirLightShadows),D.push(V.numPointLightShadows),D.push(V.numSpotLightShadows),D.push(V.numSpotLightShadowsWithMaps),D.push(V.numLightProbes),D.push(V.numLightProbeGrids),D.push(V.shadowMapType),D.push(V.toneMapping),D.push(V.numClippingPlanes),D.push(V.numClipIntersection),D.push(V.depthPacking)}function M(D,V){if(H.disableAll(),V.instancing)H.enable(0);if(V.instancingColor)H.enable(1);if(V.instancingMorph)H.enable(2);if(V.matcap)H.enable(3);if(V.envMap)H.enable(4);if(V.normalMapObjectSpace)H.enable(5);if(V.normalMapTangentSpace)H.enable(6);if(V.clearcoat)H.enable(7);if(V.iridescence)H.enable(8);if(V.alphaTest)H.enable(9);if(V.vertexColors)H.enable(10);if(V.vertexAlphas)H.enable(11);if(V.vertexUv1s)H.enable(12);if(V.vertexUv2s)H.enable(13);if(V.vertexUv3s)H.enable(14);if(V.vertexTangents)H.enable(15);if(V.anisotropy)H.enable(16);if(V.alphaHash)H.enable(17);if(V.batching)H.enable(18);if(V.dispersion)H.enable(19);if(V.retroreflection)H.enable(24);if(V.diffuseRoughness)H.enable(25);if(V.batchingColor)H.enable(20);if(V.gradientMap)H.enable(21);if(V.packedNormalMap)H.enable(22);if(V.vertexNormals)H.enable(23);if(D.push(H.mask),H.disableAll(),V.fog)H.enable(0);if(V.useFog)H.enable(1);if(V.flatShading)H.enable(2);if(V.logarithmicDepthBuffer)H.enable(3);if(V.reversedDepthBuffer)H.enable(4);if(V.skinning)H.enable(5);if(V.morphTargets)H.enable(6);if(V.morphNormals)H.enable(7);if(V.morphColors)H.enable(8);if(V.premultipliedAlpha)H.enable(9);if(V.shadowMapEnabled)H.enable(10);if(V.doubleSided)H.enable(11);if(V.flipSided)H.enable(12);if(V.useDepthPacking)H.enable(13);if(V.dithering)H.enable(14);if(V.transmission)H.enable(15);if(V.sheen)H.enable(16);if(V.opaque)H.enable(17);if(V.pointsUvs)H.enable(18);if(V.decodeVideoTexture)H.enable(19);if(V.decodeVideoTextureEmissive)H.enable(20);if(V.alphaToCoverage)H.enable(21);if(V.numLightProbeGrids>0)H.enable(22);if(V.hasPositionAttribute)H.enable(23);D.push(H.mask)}function L(D){let V=q[D.type],P;if(V){let S=j9[V];P=vX.clone(S.uniforms)}else P=D.uniforms;return P}function z(D,V){let P=Y.get(V);if(P!==void 0)++P.usedTimes;else P=new QF(J,V,D,K),U.push(P),Y.set(V,P);return P}function B(D){if(--D.usedTimes===0){let V=U.indexOf(D);U[V]=U[U.length-1],U.pop(),Y.delete(D.cacheKey),D.destroy()}}function k(D){X.remove(D)}function A(){X.dispose()}return{getParameters:F,getProgramCacheKey:O,getUniforms:L,acquireProgram:z,releaseProgram:B,releaseShaderCache:k,programs:U,dispose:A}}function WF(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let X=J.get(H);if(X===void 0)X={},J.set(H,X);return X}function Z(H){J.delete(H)}function K(H,X,G){J.get(H)[X]=G}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function HF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function XG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function GG(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function H(q){let E=0;if(q.isInstancedMesh)E+=2;if(q.isSkinnedMesh)E+=1;return E}function X(q,E,F,O,R,M){let L=J[Q];if(L===void 0)L={id:q.id,object:q,geometry:E,material:F,materialVariant:H(q),groupOrder:O,renderOrder:q.renderOrder,z:R,group:M},J[Q]=L;else L.id=q.id,L.object=q,L.geometry=E,L.material=F,L.materialVariant=H(q),L.groupOrder=O,L.renderOrder=q.renderOrder,L.z=R,L.group=M;return Q++,L}function G(q,E,F,O,R,M,L){if(L.reversedDepth===!0)R=-R;let z=X(q,E,F,O,R,M);if(F.transmission>0)Z.push(z);else if(F.transparent===!0)K.push(z);else $.push(z)}function U(q,E,F,O,R,M){let L=X(q,E,F,O,R,M);if(F.transmission>0)Z.unshift(L);else if(F.transparent===!0)K.unshift(L);else $.unshift(L)}function Y(q,E){if($.length>1)$.sort(q||HF);if(Z.length>1)Z.sort(E||XG);if(K.length>1)K.sort(E||XG)}function N(){for(let q=Q,E=J.length;q<E;q++){let F=J[q];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:G,unshift:U,finish:N,sort:Y}}function XF(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),H;if(W===void 0)H=new GG,J.set(Z,[H]);else if(K>=W.length)H=new GG,W.push(H);else H=W[K];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function GF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new g,color:new e0};break;case"SpotLight":$={position:new g,direction:new g,color:new e0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new g,color:new e0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new g,skyColor:new e0,groundColor:new e0};break;case"RectAreaLight":$={color:new e0,position:new g,halfWidth:new g,halfHeight:new g};break}return J[Q.id]=$,$}}}function UF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var YF=0;function qF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function EF(J){let Q=new GF,$=UF(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)Z.probe.push(new g);let K=new g,W=new j8,H=new j8;function X(U){let Y=0,N=0,q=0;for(let y=0;y<9;y++)Z.probe[y].set(0,0,0);let E=0,F=0,O=0,R=0,M=0,L=0,z=0,B=0,k=0,A=0,D=0,V=0,P=0,S=0;U.sort(qF);for(let y=0,o=U.length;y<o;y++){let j=U[y],l=j.color,n=j.intensity,h=j.distance,$0=null;if(j.shadow&&j.shadow.map)if(j.shadow.map.texture.format===s6)$0=j.shadow.map.texture;else $0=j.shadow.map.depthTexture||j.shadow.map.texture;if(j.isAmbientLight)Y+=l.r*n,N+=l.g*n,q+=l.b*n;else if(j.isLightProbe){for(let c=0;c<9;c++)Z.probe[c].addScaledVector(j.sh.coefficients[c],n);S++}else if(j.isSunLight){let c=Q.get(j);if(c.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let T=j.shadow,Z0=$.get(j);Z0.shadowIntensity=T.intensity,Z0.shadowBias=T.bias,Z0.shadowNormalBias=T.normalBias,Z0.shadowRadius=T.radius,Z0.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),Z.sunShadow[F]=Z0,Z.sunShadowMap[F]=$0;let z0=T.getViewportCount();for(let t=0;t<z0;t++)Z.sunShadowMatrix[O+t]=T.getMatrix(t),Z.sunShadowCascade[O+t]=T._cascadeData[t];O+=z0,F++}Z.sun[E]=c,E++}else if(j.isDirectionalLight){let c=Q.get(j);if(c.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let T=j.shadow,Z0=$.get(j);Z0.shadowIntensity=T.intensity,Z0.shadowBias=T.bias,Z0.shadowNormalBias=T.normalBias,Z0.shadowRadius=T.radius,Z0.shadowMapSize=T.mapSize,Z.directionalShadow[R]=Z0,Z.directionalShadowMap[R]=$0,Z.directionalShadowMatrix[R]=j.shadow.matrix,k++}Z.directional[R]=c,R++}else if(j.isSpotLight){let c=Q.get(j);c.position.setFromMatrixPosition(j.matrixWorld),c.color.copy(l).multiplyScalar(n),c.distance=h,c.coneCos=Math.cos(j.angle),c.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),c.decay=j.decay,Z.spot[L]=c;let T=j.shadow;if(j.map){if(Z.spotLightMap[V]=j.map,V++,T.updateMatrices(j),j.castShadow)P++}if(Z.spotLightMatrix[L]=T.matrix,j.castShadow){let Z0=$.get(j);Z0.shadowIntensity=T.intensity,Z0.shadowBias=T.bias,Z0.shadowNormalBias=T.normalBias,Z0.shadowRadius=T.radius,Z0.shadowMapSize=T.mapSize,Z.spotShadow[L]=Z0,Z.spotShadowMap[L]=$0,D++}L++}else if(j.isRectAreaLight){let c=Q.get(j);c.color.copy(l).multiplyScalar(n),c.halfWidth.set(j.width*0.5,0,0),c.halfHeight.set(0,j.height*0.5,0),Z.rectArea[z]=c,z++}else if(j.isPointLight){let c=Q.get(j);if(c.color.copy(j.color).multiplyScalar(j.intensity),c.distance=j.distance,c.decay=j.decay,j.castShadow){let T=j.shadow,Z0=$.get(j);Z0.shadowIntensity=T.intensity,Z0.shadowBias=T.bias,Z0.shadowNormalBias=T.normalBias,Z0.shadowRadius=T.radius,Z0.shadowMapSize=T.mapSize,Z0.shadowCameraNear=T.camera.near,Z0.shadowCameraFar=T.camera.far,Z.pointShadow[M]=Z0,Z.pointShadowMap[M]=$0,Z.pointShadowMatrix[M]=j.shadow.matrix,A++}Z.point[M]=c,M++}else if(j.isHemisphereLight){let c=Q.get(j);c.skyColor.copy(j.color).multiplyScalar(n),c.groundColor.copy(j.groundColor).multiplyScalar(n),Z.hemi[B]=c,B++}}if(z>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=w0.LTC_FLOAT_1,Z.rectAreaLTC2=w0.LTC_FLOAT_2;else Z.rectAreaLTC1=w0.LTC_HALF_1,Z.rectAreaLTC2=w0.LTC_HALF_2;Z.ambient[0]=Y,Z.ambient[1]=N,Z.ambient[2]=q;let _=Z.hash;if(_.sunLength!==E||_.directionalLength!==R||_.pointLength!==M||_.spotLength!==L||_.rectAreaLength!==z||_.hemiLength!==B||_.numSunShadows!==F||_.numDirectionalShadows!==k||_.numPointShadows!==A||_.numSpotShadows!==D||_.numSpotMaps!==V||_.numLightProbes!==S)Z.sun.length=E,Z.directional.length=R,Z.spot.length=L,Z.rectArea.length=z,Z.point.length=M,Z.hemi.length=B,Z.sunShadow.length=F,Z.sunShadowMap.length=F,Z.sunShadowMatrix.length=O,Z.sunShadowCascade.length=O,Z.directionalShadow.length=k,Z.directionalShadowMap.length=k,Z.directionalShadowMatrix.length=k,Z.pointShadow.length=A,Z.pointShadowMap.length=A,Z.pointShadowMatrix.length=A,Z.spotShadow.length=D,Z.spotShadowMap.length=D,Z.spotLightMatrix.length=D+V-P,Z.spotLightMap.length=V,Z.numSpotLightShadowsWithMaps=P,Z.numLightProbes=S,_.sunLength=E,_.directionalLength=R,_.pointLength=M,_.spotLength=L,_.rectAreaLength=z,_.hemiLength=B,_.numSunShadows=F,_.numDirectionalShadows=k,_.numPointShadows=A,_.numSpotShadows=D,_.numSpotMaps=V,_.numLightProbes=S,Z.version=YF++}function G(U,Y){let N=0,q=0,E=0,F=0,O=0,R=0,M=Y.matrixWorldInverse;for(let L=0,z=U.length;L<z;L++){let B=U[L];if(B.isSunLight){let k=Z.sun[N];k.direction.setFromMatrixPosition(B.matrixWorld),k.direction.transformDirection(M),N++}else if(B.isDirectionalLight){let k=Z.directional[q];k.direction.setFromMatrixPosition(B.matrixWorld),K.setFromMatrixPosition(B.target.matrixWorld),k.direction.sub(K),k.direction.transformDirection(M),q++}else if(B.isSpotLight){let k=Z.spot[F];k.position.setFromMatrixPosition(B.matrixWorld),k.position.applyMatrix4(M),k.direction.setFromMatrixPosition(B.matrixWorld),K.setFromMatrixPosition(B.target.matrixWorld),k.direction.sub(K),k.direction.transformDirection(M),F++}else if(B.isRectAreaLight){let k=Z.rectArea[O];k.position.setFromMatrixPosition(B.matrixWorld),k.position.applyMatrix4(M),H.identity(),W.copy(B.matrixWorld),W.premultiply(M),H.extractRotation(W),k.halfWidth.set(B.width*0.5,0,0),k.halfHeight.set(0,B.height*0.5,0),k.halfWidth.applyMatrix4(H),k.halfHeight.applyMatrix4(H),O++}else if(B.isPointLight){let k=Z.point[E];k.position.setFromMatrixPosition(B.matrixWorld),k.position.applyMatrix4(M),E++}else if(B.isHemisphereLight){let k=Z.hemi[R];k.direction.setFromMatrixPosition(B.matrixWorld),k.direction.transformDirection(M),R++}}}return{setup:X,setupView:G,state:Z}}function UG(J){let Q=new EF(J),$=[],Z=[],K=[];function W(N){Y.camera=N,$.length=0,Z.length=0,K.length=0}function H(N){if(N.isLightProbeGrid)K.push(N);else $.push(N)}function X(N){Z.push(N)}function G(){Q.setup($),K.sort((N,q)=>N.priority-q.priority||N.id-q.id)}function U(N){Q.setupView($,N)}let Y={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:Y,setupLights:G,setupLightsView:U,pushLight:H,pushShadow:X}}function NF(J){let Q=new WeakMap;function $(K,W=0){let H=Q.get(K),X;if(H===void 0)X=new UG(J),Q.set(K,[X]);else if(W>=H.length)X=new UG(J),H.push(X);else X=H[W];return X}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var RF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MF=`uniform sampler2D shadow_pass;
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
}`,FF=[new g(1,0,0),new g(-1,0,0),new g(0,1,0),new g(0,-1,0),new g(0,0,1),new g(0,0,-1)],DF=[new g(0,-1,0),new g(0,-1,0),new g(0,0,1),new g(0,0,-1),new g(0,-1,0),new g(0,-1,0)],YG=new j8,tQ=new g,hH=new g;function OF(J,Q,$){let Z=new u6,K=new A0,W=new A0,H=new h8,X=new OH,G=new LH,U={},Y=$.maxTextureSize,N={[uJ]:p7,[p7]:uJ,[_7]:_7},q=new t9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new A0},radius:{value:4}},vertexShader:RF,fragmentShader:MF}),E=q.clone();E.defines.HORIZONTAL_PASS=1;let F=new t7;F.setAttribute("position",new n9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let O=new G7(F,q),R=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yQ;let M=this.type;this.render=function(A,D,V){if(R.enabled===!1)return;if(R.autoUpdate===!1&&R.needsUpdate===!1)return;if(A.length===0)return;if(this.type===_5)n0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yQ;let P=J.getRenderTarget(),S=J.getActiveCubeFace(),_=J.getActiveMipmapLevel(),y=J.state;if(y.setBlending(c6),y.buffers.depth.getReversed()===!0)y.buffers.color.setClear(0,0,0,0);else y.buffers.color.setClear(1,1,1,1);y.buffers.depth.setTest(!0),y.setScissorTest(!1);let o=M!==this.type;if(o)D.traverse(function(j){if(j.material)if(Array.isArray(j.material))j.material.forEach((l)=>l.needsUpdate=!0);else j.material.needsUpdate=!0});for(let j=0,l=A.length;j<l;j++){let n=A[j],h=n.shadow;if(h===void 0){n0("WebGLShadowMap:",n,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;K.copy(h.mapSize);let $0=h.getFrameExtents();if(K.multiply($0),W.copy(h.mapSize),K.x>Y||K.y>Y){if(K.x>Y)W.x=Math.floor(Y/$0.x),K.x=W.x*$0.x,h.mapSize.x=W.x;if(K.y>Y)W.y=Math.floor(Y/$0.y),K.y=W.y*$0.y,h.mapSize.y=W.y}let c=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=c,h.map===null||o===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===pJ){if(n.isPointLight){n0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new U9(K.x,K.y,{format:s6,type:T9,minFilter:G9,magFilter:G9,generateMipmaps:!1}),h.map.texture.name=n.name+".shadowMap",h.map.depthTexture=new L6(K.x,K.y,o9),h.map.depthTexture.name=n.name+".shadowMapDepth",h.map.depthTexture.format=nJ,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=M6,h.map.depthTexture.magFilter=M6}else{if(n.isPointLight)h.map=new vZ(K.x),h.map.depthTexture=new VZ(K.x,D6);else h.map=new U9(K.x,K.y),h.map.depthTexture=new L6(K.x,K.y,D6);if(h.map.depthTexture.name=n.name+".shadowMap",h.map.depthTexture.format=nJ,this.type===yQ)h.map.depthTexture.compareFunction=c?rW:aW,h.map.depthTexture.minFilter=G9,h.map.depthTexture.magFilter=G9;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=M6,h.map.depthTexture.magFilter=M6}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==K.x||h.map.height!==K.y))h.map.setSize(K.x,K.y);let T=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(n.isPointLight!==!0)h.updateMatrices(n,V);let Z0=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:V.layers;for(let z0=0;z0<T;z0++){let t=h.getCamera(z0);if(n.isPointLight){let{camera:W0,matrix:V0}=h,j0=n.distance||W0.far;if(j0!==W0.far)W0.far=j0,W0.updateProjectionMatrix();tQ.setFromMatrixPosition(n.matrixWorld),W0.position.copy(tQ),hH.copy(W0.position),hH.add(FF[z0]),W0.up.copy(DF[z0]),W0.lookAt(hH),W0.updateMatrixWorld(),V0.makeTranslation(-tQ.x,-tQ.y,-tQ.z),YG.multiplyMatrices(W0.projectionMatrix,W0.matrixWorldInverse),h._frustum.setFromProjectionMatrix(YG,W0.coordinateSystem,W0.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,z0),J.clear();else{if(z0===0)J.setRenderTarget(h.map),J.clear();let W0=h.getViewport(z0);H.set(W.x*W0.x,W.y*W0.y,W.x*W0.z,W.y*W0.w),y.viewport(H)}Z=h.getFrustum(z0),B(D,V,t,n,Z0,this.type)}if(h.isPointLightShadow!==!0&&this.type===pJ)L(h,V);h.needsUpdate=!1}M=this.type,R.needsUpdate=!1,J.setRenderTarget(P,S,_)};function L(A,D){let V=Q.update(O);if(q.defines.VSM_SAMPLES!==A.blurSamples)q.defines.VSM_SAMPLES=A.blurSamples,E.defines.VSM_SAMPLES=A.blurSamples,q.needsUpdate=!0,E.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new U9(K.x,K.y,{format:s6,type:T9});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);q.uniforms.shadow_pass.value=A.map.depthTexture,q.uniforms.resolution.value.set(A.map.width,A.map.height),q.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(D,null,V,q,O,null),E.uniforms.shadow_pass.value=A.mapPass.texture,E.uniforms.resolution.value.set(A.map.width,A.map.height),E.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(D,null,V,E,O,null)}function z(A,D,V,P){let S=null,_=V.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(_!==void 0)S=_;else if(S=V.isPointLight===!0?G:X,J.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let y=S.uuid,o=D.uuid,j=U[y];if(j===void 0)j={},U[y]=j;let l=j[o];if(l===void 0)l=S.clone(),j[o]=l,D.addEventListener("dispose",k);S=l}if(S.visible=D.visible,S.wireframe=D.wireframe,P===pJ)S.side=D.shadowSide!==null?D.shadowSide:D.side;else S.side=D.shadowSide!==null?D.shadowSide:N[D.side];if(S.alphaMap=D.alphaMap,S.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,S.map=D.map,S.clipShadows=D.clipShadows,S.clippingPlanes=D.clippingPlanes,S.clipIntersection=D.clipIntersection,S.displacementMap=D.displacementMap,S.displacementScale=D.displacementScale,S.displacementBias=D.displacementBias,S.wireframeLinewidth=D.wireframeLinewidth,S.linewidth=D.linewidth,V.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let y=J.properties.get(S);y.light=V}return S}function B(A,D,V,P,S,_){if(A.visible===!1)return;if(A.layers.test(S)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&_===pJ)&&(!A.frustumCulled||A.intersectsFrustum(Z))){A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld);let j=Q.update(A),l=A.material;if(Array.isArray(l)){let n=j.groups;for(let h=0,$0=n.length;h<$0;h++){let c=n[h],T=l[c.materialIndex];if(T&&T.visible){let Z0=z(A,T,P,_);A.onBeforeShadow(J,A,D,V,j,Z0,c),J.renderBufferDirect(V,null,j,Z0,A,c),A.onAfterShadow(J,A,D,V,j,Z0,c)}}}else if(l.visible){let n=z(A,l,P,_);A.onBeforeShadow(J,A,D,V,j,n,null),J.renderBufferDirect(V,null,j,n,A,null),A.onAfterShadow(J,A,D,V,j,n,null)}}}let o=A.children;for(let j=0,l=o.length;j<l;j++)B(o[j],D,V,P,S,_)}function k(A){A.target.removeEventListener("dispose",k);for(let V in U){let P=U[V],S=A.target.uuid;if(S in P)P[S].dispose(),delete P[S]}}}function LF(J,Q){function $(){let b=!1,r=new h8,a=null,N0=new h8(0,0,0,0);return{setMask:function(R0){if(a!==R0&&!b)J.colorMask(R0,R0,R0,R0),a=R0},setLocked:function(R0){b=R0},setClear:function(R0,L0,E0,X0,G0){if(G0===!0)R0*=X0,L0*=X0,E0*=X0;if(r.set(R0,L0,E0,X0),N0.equals(r)===!1)J.clearColor(R0,L0,E0,X0),N0.copy(r)},reset:function(){b=!1,a=null,N0.set(-1,0,0,0)}}}function Z(){let b=!1,r=!1,a=null,N0=null,R0=null;return{setReversed:function(L0){if(r!==L0){let E0=Q.get("EXT_clip_control");if(L0)E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.ZERO_TO_ONE_EXT);else E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.NEGATIVE_ONE_TO_ONE_EXT);r=L0;let X0=R0;R0=null,this.setClear(X0)}},getReversed:function(){return r},setTest:function(L0){if(L0)O0(J.DEPTH_TEST);else l0(J.DEPTH_TEST)},setMask:function(L0){if(a!==L0&&!b)J.depthMask(L0),a=L0},setFunc:function(L0){if(r)L0=TX[L0];if(N0!==L0){switch(L0){case e5:J.depthFunc(J.NEVER);break;case JX:J.depthFunc(J.ALWAYS);break;case QX:J.depthFunc(J.LESS);break;case KW:J.depthFunc(J.LEQUAL);break;case $X:J.depthFunc(J.EQUAL);break;case ZX:J.depthFunc(J.GEQUAL);break;case KX:J.depthFunc(J.GREATER);break;case WX:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}N0=L0}},setLocked:function(L0){b=L0},setClear:function(L0){if(R0!==L0){if(R0=L0,r)L0=1-L0;J.clearDepth(L0)}},reset:function(){b=!1,a=null,N0=null,R0=null,r=!1}}}function K(){let b=!1,r=null,a=null,N0=null,R0=null,L0=null,E0=null,X0=null,G0=null;return{setTest:function(J0){if(!b)if(J0)O0(J.STENCIL_TEST);else l0(J.STENCIL_TEST)},setMask:function(J0){if(r!==J0&&!b)J.stencilMask(J0),r=J0},setFunc:function(J0,B0,Q0){if(a!==J0||N0!==B0||R0!==Q0)J.stencilFunc(J0,B0,Q0),a=J0,N0=B0,R0=Q0},setOp:function(J0,B0,Q0){if(L0!==J0||E0!==B0||X0!==Q0)J.stencilOp(J0,B0,Q0),L0=J0,E0=B0,X0=Q0},setLocked:function(J0){b=J0},setClear:function(J0){if(G0!==J0)J.clearStencil(J0),G0=J0},reset:function(){b=!1,r=null,a=null,N0=null,R0=null,L0=null,E0=null,X0=null,G0=null}}}let W=new $,H=new Z,X=new K,G={},U=new WeakMap,Y={},N={},q={},E=new WeakMap,F=[],O=null,R=!1,M=null,L=null,z=null,B=null,k=null,A=null,D=null,V=new e0(0,0,0),P=0,S=!1,_=null,y=null,o=null,j=null,l=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,$0=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)$0=parseFloat(/^WebGL (\d)/.exec(c)[1]),h=$0>=1;else if(c.indexOf("OpenGL ES")!==-1)$0=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),h=$0>=2;let T=null,Z0={},z0=J.getParameter(J.SCISSOR_BOX),t=J.getParameter(J.VIEWPORT),W0=new h8().fromArray(z0),V0=new h8().fromArray(t);function j0(b,r,a,N0){let R0=new Uint8Array(4),L0=J.createTexture();J.bindTexture(b,L0),J.texParameteri(b,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(b,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let E0=0;E0<a;E0++)if(b===J.TEXTURE_3D||b===J.TEXTURE_2D_ARRAY)J.texImage3D(r,0,J.RGBA,1,1,N0,0,J.RGBA,J.UNSIGNED_BYTE,R0);else J.texImage2D(r+E0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,R0);return L0}let P0={};P0[J.TEXTURE_2D]=j0(J.TEXTURE_2D,J.TEXTURE_2D,1),P0[J.TEXTURE_CUBE_MAP]=j0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),P0[J.TEXTURE_2D_ARRAY]=j0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),P0[J.TEXTURE_3D]=j0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),H.setClear(1),X.setClear(0),O0(J.DEPTH_TEST),H.setFunc(KW),v(!1),b0(JW),O0(J.CULL_FACE),q0(c6);function O0(b){if(Y[b]!==!0)J.enable(b),Y[b]=!0}function l0(b){if(Y[b]!==!1)J.disable(b),Y[b]=!1}function s0(b,r){if(q[b]!==r){if(J.bindFramebuffer(b,r),q[b]=r,b===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=r;if(b===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=r;return!0}return!1}function _0(b,r){let a=F,N0=!1;if(b){if(a=E.get(r),a===void 0)a=[],E.set(r,a);let R0=b.textures;if(a.length!==R0.length||a[0]!==J.COLOR_ATTACHMENT0){for(let L0=0,E0=R0.length;L0<E0;L0++)a[L0]=J.COLOR_ATTACHMENT0+L0;a.length=R0.length,N0=!0}}else if(a[0]!==J.BACK)a[0]=J.BACK,N0=!0;if(N0)J.drawBuffers(a)}function c0(b){if(O!==b)return J.useProgram(b),O=b,!0;return!1}let i={[lJ]:J.FUNC_ADD,[y5]:J.FUNC_SUBTRACT,[x5]:J.FUNC_REVERSE_SUBTRACT};i[h5]=J.MIN,i[f5]=J.MAX;let H0={[v5]:J.ZERO,[g5]:J.ONE,[m5]:J.SRC_COLOR,[p5]:J.SRC_ALPHA,[o5]:J.SRC_ALPHA_SATURATE,[n5]:J.DST_COLOR,[l5]:J.DST_ALPHA,[d5]:J.ONE_MINUS_SRC_COLOR,[u5]:J.ONE_MINUS_SRC_ALPHA,[s5]:J.ONE_MINUS_DST_COLOR,[c5]:J.ONE_MINUS_DST_ALPHA,[i5]:J.CONSTANT_COLOR,[a5]:J.ONE_MINUS_CONSTANT_COLOR,[r5]:J.CONSTANT_ALPHA,[t5]:J.ONE_MINUS_CONSTANT_ALPHA};function q0(b,r,a,N0,R0,L0,E0,X0,G0,J0){if(b===c6){if(R===!0)l0(J.BLEND),R=!1;return}if(R===!1)O0(J.BLEND),R=!0;if(b!==b5){if(b!==M||J0!==S){if(L!==lJ||k!==lJ)J.blendEquation(J.FUNC_ADD),L=lJ,k=lJ;if(J0)switch(b){case xQ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case QW:J.blendFunc(J.ONE,J.ONE);break;case $W:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case ZW:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:i0("WebGLState: Invalid blending: ",b);break}else switch(b){case xQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case QW:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case $W:i0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ZW:i0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:i0("WebGLState: Invalid blending: ",b);break}z=null,B=null,A=null,D=null,V.set(0,0,0),P=0,M=b,S=J0}return}if(R0=R0||r,L0=L0||a,E0=E0||N0,r!==L||R0!==k)J.blendEquationSeparate(i[r],i[R0]),L=r,k=R0;if(a!==z||N0!==B||L0!==A||E0!==D)J.blendFuncSeparate(H0[a],H0[N0],H0[L0],H0[E0]),z=a,B=N0,A=L0,D=E0;if(X0.equals(V)===!1||G0!==P)J.blendColor(X0.r,X0.g,X0.b,G0),V.copy(X0),P=G0;M=b,S=!1}function k0(b,r){b.side===_7?l0(J.CULL_FACE):O0(J.CULL_FACE);let a=b.side===p7;if(r)a=!a;v(a),b.blending===xQ&&b.transparent===!1?q0(c6):q0(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),H.setFunc(b.depthFunc),H.setTest(b.depthTest),H.setMask(b.depthWrite),W.setMask(b.colorWrite);let N0=b.stencilWrite;if(X.setTest(N0),N0)X.setMask(b.stencilWriteMask),X.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),X.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass);o0(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?O0(J.SAMPLE_ALPHA_TO_COVERAGE):l0(J.SAMPLE_ALPHA_TO_COVERAGE)}function v(b){if(_!==b){if(b)J.frontFace(J.CW);else J.frontFace(J.CCW);_=b}}function b0(b){if(b!==S5){if(O0(J.CULL_FACE),b!==y)if(b===JW)J.cullFace(J.BACK);else if(b===j5)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else l0(J.CULL_FACE);y=b}function y0(b){if(b!==o){if(h)J.lineWidth(b);o=b}}function o0(b,r,a){if(b){if(O0(J.POLYGON_OFFSET_FILL),j!==r||l!==a){if(j=r,l=a,H.getReversed())r=-r,a=-a;J.polygonOffset(r,a)}}else l0(J.POLYGON_OFFSET_FILL)}function m0(b){if(b)O0(J.SCISSOR_TEST);else l0(J.SCISSOR_TEST)}function J8(b){if(b===void 0)b=J.TEXTURE0+n-1;if(T!==b)J.activeTexture(b),T=b}function f(b,r,a){if(a===void 0)if(T===null)a=J.TEXTURE0+n-1;else a=T;let N0=Z0[a];if(N0===void 0)N0={type:void 0,texture:void 0},Z0[a]=N0;if(N0.type!==b||N0.texture!==r){if(T!==a)J.activeTexture(a),T=a;J.bindTexture(b,r||P0[b]),N0.type=b,N0.texture=r}}function z8(){let b=Z0[T];if(b!==void 0&&b.type!==void 0)J.bindTexture(b.type,null),b.type=void 0,b.texture=void 0}function d0(){try{J.compressedTexImage2D(...arguments)}catch(b){i0("WebGLState:",b)}}function F8(){try{J.compressedTexImage3D(...arguments)}catch(b){i0("WebGLState:",b)}}function Y0(){try{J.texSubImage2D(...arguments)}catch(b){i0("WebGLState:",b)}}function Q8(){try{J.texSubImage3D(...arguments)}catch(b){i0("WebGLState:",b)}}function x0(){try{J.compressedTexSubImage2D(...arguments)}catch(b){i0("WebGLState:",b)}}function u0(){try{J.compressedTexSubImage3D(...arguments)}catch(b){i0("WebGLState:",b)}}function w8(){try{J.texStorage2D(...arguments)}catch(b){i0("WebGLState:",b)}}function w(){try{J.texStorage3D(...arguments)}catch(b){i0("WebGLState:",b)}}function I(){try{J.texImage2D(...arguments)}catch(b){i0("WebGLState:",b)}}function d(){try{J.texImage3D(...arguments)}catch(b){i0("WebGLState:",b)}}function U0(b){if(N[b]!==void 0)return N[b];else return J.getParameter(b)}function K0(b,r){if(N[b]!==r)J.pixelStorei(b,r),N[b]=r}function F0(b){if(W0.equals(b)===!1)J.scissor(b.x,b.y,b.z,b.w),W0.copy(b)}function D0(b){if(V0.equals(b)===!1)J.viewport(b.x,b.y,b.z,b.w),V0.copy(b)}function m(b,r){let a=U.get(r);if(a===void 0)a=new WeakMap,U.set(r,a);let N0=a.get(b);if(N0===void 0)N0=J.getUniformBlockIndex(r,b.name),J.uniformBlockBinding(r,N0,N0),a.set(b,N0)}function e(b,r,a){let R0=U.get(r).get(b);if(G[R0]!==a)J.bindBufferBase(J.UNIFORM_BUFFER,R0,a),G[R0]=a}function M0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),Y={},N={},T=null,Z0={},q={},G={},E=new WeakMap,F=[],O=null,R=!1,M=null,L=null,z=null,B=null,k=null,A=null,D=null,V=new e0(0,0,0),P=0,S=!1,_=null,y=null,o=null,j=null,l=null,W0.set(0,0,J.canvas.width,J.canvas.height),V0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),H.reset(),X.reset()}return{buffers:{color:W,depth:H,stencil:X},enable:O0,disable:l0,bindFramebuffer:s0,drawBuffers:_0,useProgram:c0,setBlending:q0,setMaterial:k0,setFlipSided:v,setCullFace:b0,setLineWidth:y0,setPolygonOffset:o0,setScissorTest:m0,activeTexture:J8,bindTexture:f,unbindTexture:z8,compressedTexImage2D:d0,compressedTexImage3D:F8,texImage2D:I,texImage3D:d,pixelStorei:K0,getParameter:U0,updateUBOMapping:m,uniformBlockBinding:e,texStorage2D:w8,texStorage3D:w,texSubImage2D:Y0,texSubImage3D:Q8,compressedTexSubImage2D:x0,compressedTexSubImage3D:u0,scissor:F0,viewport:D0,reset:M0}}function BF(J,Q,$,Z,K,W,H){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,G=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new A0,Y=new WeakMap,N=new Set,q,E=new WeakMap,F=new Set,O=new FinalizationRegistry((w)=>F.delete(w)),R=!1;try{R=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function M(w,I){return R?new OffscreenCanvas(w,I):SQ("canvas")}function L(w,I,d){let U0=1,K0=w8(w);if(K0.width>d||K0.height>d)U0=d/Math.max(K0.width,K0.height);if(U0<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let F0=Math.floor(U0*K0.width),D0=Math.floor(U0*K0.height);if(q===void 0)q=M(F0,D0);let m=I?M(F0,D0):q;return m.width=F0,m.height=D0,m.getContext("2d").drawImage(w,0,0,F0,D0),n0("WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+F0+"x"+D0+")."),m}else{if("data"in w)n0("WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return w}return w}function z(w){return w.generateMipmaps}function B(w){J.generateMipmap(w)}function k(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(w,I,d,U0,K0,F0=!1){if(w!==null){if(J[w]!==void 0)return J[w];n0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let D0;if(U0){if(D0=Q.get("EXT_texture_norm16"),!D0)n0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let m=I;if(I===J.RED){if(d===J.FLOAT)m=J.R32F;if(d===J.HALF_FLOAT)m=J.R16F;if(d===J.UNSIGNED_BYTE)m=J.R8;if(d===J.UNSIGNED_SHORT&&D0)m=D0.R16_EXT;if(d===J.SHORT&&D0)m=D0.R16_SNORM_EXT}if(I===J.RED_INTEGER){if(d===J.UNSIGNED_BYTE)m=J.R8UI;if(d===J.UNSIGNED_SHORT)m=J.R16UI;if(d===J.UNSIGNED_INT)m=J.R32UI;if(d===J.BYTE)m=J.R8I;if(d===J.SHORT)m=J.R16I;if(d===J.INT)m=J.R32I}if(I===J.RG){if(d===J.FLOAT)m=J.RG32F;if(d===J.HALF_FLOAT)m=J.RG16F;if(d===J.UNSIGNED_BYTE)m=J.RG8;if(d===J.UNSIGNED_SHORT&&D0)m=D0.RG16_EXT;if(d===J.SHORT&&D0)m=D0.RG16_SNORM_EXT}if(I===J.RG_INTEGER){if(d===J.UNSIGNED_BYTE)m=J.RG8UI;if(d===J.UNSIGNED_SHORT)m=J.RG16UI;if(d===J.UNSIGNED_INT)m=J.RG32UI;if(d===J.BYTE)m=J.RG8I;if(d===J.SHORT)m=J.RG16I;if(d===J.INT)m=J.RG32I}if(I===J.RGB_INTEGER){if(d===J.UNSIGNED_BYTE)m=J.RGB8UI;if(d===J.UNSIGNED_SHORT)m=J.RGB16UI;if(d===J.UNSIGNED_INT)m=J.RGB32UI;if(d===J.BYTE)m=J.RGB8I;if(d===J.SHORT)m=J.RGB16I;if(d===J.INT)m=J.RGB32I}if(I===J.RGBA_INTEGER){if(d===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(d===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(d===J.UNSIGNED_INT)m=J.RGBA32UI;if(d===J.BYTE)m=J.RGBA8I;if(d===J.SHORT)m=J.RGBA16I;if(d===J.INT)m=J.RGBA32I}if(I===J.RGB){if(d===J.UNSIGNED_SHORT&&D0)m=D0.RGB16_EXT;if(d===J.SHORT&&D0)m=D0.RGB16_SNORM_EXT;if(d===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(d===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(I===J.RGBA){let e=F0?iW:q8.getTransfer(K0);if(d===J.FLOAT)m=J.RGBA32F;if(d===J.HALF_FLOAT)m=J.RGBA16F;if(d===J.UNSIGNED_BYTE)m=e===I8?J.SRGB8_ALPHA8:J.RGBA8;if(d===J.UNSIGNED_SHORT&&D0)m=D0.RGBA16_EXT;if(d===J.SHORT&&D0)m=D0.RGBA16_SNORM_EXT;if(d===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(d===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function D(w,I){let d;if(w){if(I===null||I===D6||I===n6)d=J.DEPTH24_STENCIL8;else if(I===o9)d=J.DEPTH32F_STENCIL8;else if(I===gQ)d=J.DEPTH24_STENCIL8,n0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===D6||I===n6)d=J.DEPTH_COMPONENT24;else if(I===o9)d=J.DEPTH_COMPONENT32F;else if(I===gQ)d=J.DEPTH_COMPONENT16;return d}function V(w,I){if(z(w)===!0||w.isFramebufferTexture&&w.minFilter!==M6&&w.minFilter!==G9)return Math.log2(Math.max(I.width,I.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return I.mipmaps.length;else return 1}function P(w){let I=new WeakRef(w);Z.get(w).__ref=I,F.add(I),O.register(w,I,I)}function S(w){let I=Z.get(w).__ref;if(I===void 0)return;F.delete(I),O.unregister(I)}function _(w){o(w.target)}function y(w){j(w.target)}function o(w){if(w.removeEventListener("dispose",_),S(w),n(w),w.isVideoTexture)Y.delete(w);if(w.isHTMLTexture)N.delete(w)}function j(w){w.removeEventListener("dispose",y),S(w),$0(w)}function l(){for(let w of F){let I=w.deref();if(I===void 0)continue;if(I.isRenderTarget===!0)j(I);else o(I)}F.clear(),N.clear()}function n(w){let I=Z.get(w);if(I.__webglInit===void 0)return;let d=w.source,U0=E.get(d);if(U0){let K0=U0[I.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)h(w);if(Object.keys(U0).length===0)E.delete(d)}Z.remove(w)}function h(w){let I=Z.get(w);J.deleteTexture(I.__webglTexture);let d=w.source,U0=E.get(d);delete U0[I.__cacheKey],H.memory.textures--}function $0(w){let I=Z.get(w);if(I.__depthDisposeCallback)I.__depthDisposeCallback();let d=w.depthTexture;if(d&&d.renderTarget===w)o(d);if(w.isWebGLCubeRenderTarget)for(let K0=0;K0<6;K0++){if(Array.isArray(I.__webglFramebuffer[K0]))for(let F0=0;F0<I.__webglFramebuffer[K0].length;F0++)J.deleteFramebuffer(I.__webglFramebuffer[K0][F0]);else J.deleteFramebuffer(I.__webglFramebuffer[K0]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[K0])}else{if(Array.isArray(I.__webglFramebuffer))for(let K0=0;K0<I.__webglFramebuffer.length;K0++)J.deleteFramebuffer(I.__webglFramebuffer[K0]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let K0=0;K0<I.__webglColorRenderbuffer.length;K0++)if(I.__webglColorRenderbuffer[K0])J.deleteRenderbuffer(I.__webglColorRenderbuffer[K0])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let U0=w.textures;for(let K0=0,F0=U0.length;K0<F0;K0++){let D0=Z.get(U0[K0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),H.memory.textures--;Z.remove(U0[K0])}Z.remove(w)}let c=0;function T(){c=0}function Z0(){return c}function z0(w){c=w}function t(){let w=c;if(w>=K.maxTextures)n0("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+K.maxTextures);return c+=1,w}function W0(w){let I=[];return I.push(w.wrapS),I.push(w.wrapT),I.push(w.wrapR||0),I.push(w.magFilter),I.push(w.minFilter),I.push(w.anisotropy),I.push(w.internalFormat),I.push(w.format),I.push(w.type),I.push(w.generateMipmaps),I.push(w.mipmapsAutoUpdate),I.push(w.premultiplyAlpha),I.push(w.flipY),I.push(w.unpackAlignment),I.push(w.colorSpace),I.join()}function V0(w,I){let d=Z.get(w);if(w.isVideoTexture)x0(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&d.__version!==w.version){let U0=w.image;if(U0===null)n0("WebGLRenderer: Texture marked for update but no image data found.");else if(U0.complete===!1)n0("WebGLRenderer: Texture marked for update but image is incomplete");else{k0(d,w,I);return}}else if(w.isExternalTexture)d.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,d.__webglTexture,J.TEXTURE0+I)}function j0(w,I){let d=Z.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&d.__version!==w.version){k0(d,w,I);return}else if(w.isExternalTexture)d.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,d.__webglTexture,J.TEXTURE0+I)}function P0(w,I){let d=Z.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&d.__version!==w.version){k0(d,w,I);return}$.bindTexture(J.TEXTURE_3D,d.__webglTexture,J.TEXTURE0+I)}function O0(w,I){let d=Z.get(w);if(w.version>0&&d.__version!==w.version){v(d,w,I);return}$.bindTexture(J.TEXTURE_CUBE_MAP,d.__webglTexture,J.TEXTURE0+I)}let l0={[UX]:J.REPEAT,[GZ]:J.CLAMP_TO_EDGE,[YX]:J.MIRRORED_REPEAT},s0={[M6]:J.NEAREST,[qX]:J.NEAREST_MIPMAP_NEAREST,[vQ]:J.NEAREST_MIPMAP_LINEAR,[G9]:J.LINEAR,[UZ]:J.LINEAR_MIPMAP_NEAREST,[F6]:J.LINEAR_MIPMAP_LINEAR},_0={[zX]:J.NEVER,[tW]:J.ALWAYS,[VX]:J.LESS,[aW]:J.LEQUAL,[kX]:J.EQUAL,[rW]:J.GEQUAL,[IX]:J.GREATER,[CX]:J.NOTEQUAL};function c0(w,I){if(I.type===o9&&Q.has("OES_texture_float_linear")===!1&&(I.magFilter===G9||I.magFilter===UZ||I.magFilter===vQ||I.magFilter===F6||I.minFilter===G9||I.minFilter===UZ||I.minFilter===vQ||I.minFilter===F6))n0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(w,J.TEXTURE_WRAP_S,l0[I.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,l0[I.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,l0[I.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,s0[I.magFilter]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,s0[I.minFilter]),I.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,_0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===M6)return;if(I.minFilter!==vQ&&I.minFilter!==F6)return;if(I.type===o9&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||Z.get(I).__currentAnisotropy){let d=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(w,d.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,K.getMaxAnisotropy())),Z.get(I).__currentAnisotropy=I.anisotropy}}}function i(w,I){let d=!1;if(w.__webglInit===void 0)w.__webglInit=!0,I.addEventListener("dispose",_),P(I);let U0=I.source,K0=E.get(U0);if(K0===void 0)K0={},E.set(U0,K0);let F0=W0(I);if(F0!==w.__cacheKey){if(K0[F0]===void 0)K0[F0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,d=!0;K0[F0].usedTimes++;let D0=K0[w.__cacheKey];if(D0!==void 0){if(K0[w.__cacheKey].usedTimes--,D0.usedTimes===0)h(I)}w.__cacheKey=F0,w.__webglTexture=K0[F0].texture}return d}function H0(w,I,d){return Math.floor(Math.floor(w/d)/I)}function q0(w,I,d,U0){let F0=w.updateRanges;if(F0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,I.width,I.height,d,U0,I.data);else{F0.sort((b,r)=>b.start-r.start);let D0=0;for(let b=1;b<F0.length;b++){let r=F0[D0],a=F0[b],N0=r.start+r.count,R0=H0(a.start,I.width,4),L0=H0(r.start,I.width,4);if(a.start<=N0+1&&R0===L0&&H0(a.start+a.count-1,I.width,4)===R0)r.count=Math.max(r.count,a.start+a.count-r.start);else++D0,F0[D0]=a}F0.length=D0+1;let m=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),M0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,I.width);for(let b=0,r=F0.length;b<r;b++){let a=F0[b],N0=Math.floor(a.start/4),R0=Math.ceil(a.count/4),L0=N0%I.width,E0=Math.floor(N0/I.width),X0=R0,G0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,L0),$.pixelStorei(J.UNPACK_SKIP_ROWS,E0),$.texSubImage2D(J.TEXTURE_2D,0,L0,E0,X0,1,d,U0,I.data)}w.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,m),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,M0)}}function k0(w,I,d){let U0=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)U0=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)U0=J.TEXTURE_3D;let K0=i(w,I),F0=I.source;$.bindTexture(U0,w.__webglTexture,J.TEXTURE0+d);let D0=Z.get(F0);if(F0.version!==D0.__version||K0===!0){if($.activeTexture(J.TEXTURE0+d),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let G0=q8.getPrimaries(q8.workingColorSpace),J0=I.colorSpace===o6?null:q8.getPrimaries(I.colorSpace),B0=I.colorSpace===o6||G0===J0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,B0)}$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let e=L(I.image,!1,K.maxTextureSize);e=u0(I,e);let M0=W.convert(I.format,I.colorSpace),b=W.convert(I.type),r=A(I.internalFormat,M0,b,I.normalized,I.colorSpace,I.isVideoTexture);c0(U0,I);let a,N0=I.mipmaps,R0=I.isVideoTexture!==!0,L0=D0.__version===void 0||K0===!0,E0=F0.dataReady,X0=V(I,e);if(I.isDepthTexture){if(r=D(I.format===O6,I.type),L0)if(R0)$.texStorage2D(J.TEXTURE_2D,1,r,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,r,e.width,e.height,0,M0,b,null)}else if(I.isDataTexture)if(N0.length>0){if(R0&&L0)$.texStorage2D(J.TEXTURE_2D,X0,r,N0[0].width,N0[0].height);for(let G0=0,J0=N0.length;G0<J0;G0++)if(a=N0[G0],R0){if(E0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,a.width,a.height,M0,b,a.data)}else $.texImage2D(J.TEXTURE_2D,G0,r,a.width,a.height,0,M0,b,a.data);I.generateMipmaps=!1}else if(R0){if(L0)$.texStorage2D(J.TEXTURE_2D,X0,r,e.width,e.height);if(E0)q0(I,e,M0,b)}else $.texImage2D(J.TEXTURE_2D,0,r,e.width,e.height,0,M0,b,e.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(R0&&L0)$.texStorage3D(J.TEXTURE_2D_ARRAY,X0,r,N0[0].width,N0[0].height,e.depth);for(let G0=0,J0=N0.length;G0<J0;G0++)if(a=N0[G0],I.format!==i9)if(M0!==null)if(R0){if(E0)if(I.layerUpdates.size>0){let B0=yH(a.width,a.height,I.format,I.type);for(let Q0 of I.layerUpdates){let S0=a.data.subarray(Q0*B0/a.data.BYTES_PER_ELEMENT,(Q0+1)*B0/a.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,Q0,a.width,a.height,1,M0,S0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,a.width,a.height,e.depth,M0,a.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,G0,r,a.width,a.height,e.depth,0,a.data,0,0);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R0){if(E0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,a.width,a.height,e.depth,M0,b,a.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,G0,r,a.width,a.height,e.depth,0,M0,b,a.data);if(I.layerUpdates.size>0)I.clearLayerUpdates()}else{if(R0&&L0)$.texStorage2D(J.TEXTURE_2D,X0,r,N0[0].width,N0[0].height);for(let G0=0,J0=N0.length;G0<J0;G0++)if(a=N0[G0],I.format!==i9)if(M0!==null)if(R0){if(E0)$.compressedTexSubImage2D(J.TEXTURE_2D,G0,0,0,a.width,a.height,M0,a.data)}else $.compressedTexImage2D(J.TEXTURE_2D,G0,r,a.width,a.height,0,a.data);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(R0){if(E0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,a.width,a.height,M0,b,a.data)}else $.texImage2D(J.TEXTURE_2D,G0,r,a.width,a.height,0,M0,b,a.data)}else if(I.isDataArrayTexture)if(R0){if(L0)$.texStorage3D(J.TEXTURE_2D_ARRAY,X0,r,e.width,e.height,e.depth);if(E0)if(I.layerUpdates.size>0){let G0=yH(e.width,e.height,I.format,I.type);for(let J0 of I.layerUpdates){let B0=e.data.subarray(J0*G0/e.data.BYTES_PER_ELEMENT,(J0+1)*G0/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,J0,e.width,e.height,1,M0,b,B0)}I.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,M0,b,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,r,e.width,e.height,e.depth,0,M0,b,e.data);else if(I.isData3DTexture)if(R0){if(L0)$.texStorage3D(J.TEXTURE_3D,X0,r,e.width,e.height,e.depth);if(E0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,M0,b,e.data)}else $.texImage3D(J.TEXTURE_3D,0,r,e.width,e.height,e.depth,0,M0,b,e.data);else if(I.isFramebufferTexture){if(L0)if(R0)$.texStorage2D(J.TEXTURE_2D,X0,r,e.width,e.height);else{let{width:G0,height:J0}=e;for(let B0=0;B0<X0;B0++)$.texImage2D(J.TEXTURE_2D,B0,r,G0,J0,0,M0,b,null),G0>>=1,J0>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in J){let G0=J.canvas;if(!G0.hasAttribute("layoutsubtree"))G0.setAttribute("layoutsubtree","true");if(e.parentNode!==G0){G0.appendChild(e),N.add(I),G0.onpaint=(J0)=>{let B0=J0.changedElements;for(let Q0 of N)if(B0.includes(Q0.image))Q0.needsUpdate=!0},G0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,e);else{let{RGBA:B0,RGBA:Q0,UNSIGNED_BYTE:S0}=J;J.texElementImage2D(J.TEXTURE_2D,0,B0,Q0,S0,e)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(N0.length>0){if(R0&&L0){let G0=w8(N0[0]);$.texStorage2D(J.TEXTURE_2D,X0,r,G0.width,G0.height)}for(let G0=0,J0=N0.length;G0<J0;G0++)if(a=N0[G0],R0){if(E0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,M0,b,a)}else $.texImage2D(J.TEXTURE_2D,G0,r,M0,b,a);I.generateMipmaps=!1}else if(R0){if(L0){let G0=w8(e);$.texStorage2D(J.TEXTURE_2D,X0,r,G0.width,G0.height)}if(E0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,M0,b,e)}else $.texImage2D(J.TEXTURE_2D,0,r,M0,b,e);if(z(I)&&I.mipmapsAutoUpdate===!0)B(U0);if(D0.__version=F0.version,I.onUpdate)I.onUpdate(I)}w.__version=I.version}function v(w,I,d){if(I.image.length!==6)return;let U0=i(w,I),K0=I.source;$.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+d);let F0=Z.get(K0);if(K0.version!==F0.__version||U0===!0){$.activeTexture(J.TEXTURE0+d);let D0=q8.getPrimaries(q8.workingColorSpace),m=I.colorSpace===o6?null:q8.getPrimaries(I.colorSpace),e=I.colorSpace===o6||D0===m?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let M0=I.isCompressedTexture||I.image[0].isCompressedTexture,b=I.image[0]&&I.image[0].isDataTexture,r=[];for(let Q0=0;Q0<6;Q0++){if(!M0&&!b)r[Q0]=L(I.image[Q0],!0,K.maxCubemapSize);else r[Q0]=b?I.image[Q0].image:I.image[Q0];r[Q0]=u0(I,r[Q0])}let a=r[0],N0=W.convert(I.format,I.colorSpace),R0=W.convert(I.type),L0=A(I.internalFormat,N0,R0,I.normalized,I.colorSpace),E0=I.isVideoTexture!==!0,X0=F0.__version===void 0||U0===!0,G0=K0.dataReady,J0=V(I,a);c0(J.TEXTURE_CUBE_MAP,I);let B0;if(I.isDepthTexture){if(L0=D(I.format===O6,I.type),X0)if(E0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,L0,a.width,a.height);else for(let Q0=0;Q0<6;Q0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,0,L0,a.width,a.height,0,N0,R0,null)}else if(M0){if(E0&&X0)$.texStorage2D(J.TEXTURE_CUBE_MAP,J0,L0,a.width,a.height);for(let Q0=0;Q0<6;Q0++){B0=r[Q0].mipmaps;for(let S0=0;S0<B0.length;S0++){let G8=B0[S0];if(I.format!==i9)if(N0!==null)if(E0){if(G0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0,0,0,G8.width,G8.height,N0,G8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0,L0,G8.width,G8.height,0,G8.data);else n0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(E0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0,0,0,G8.width,G8.height,N0,R0,G8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0,L0,G8.width,G8.height,0,N0,R0,G8.data)}}}else{if(B0=I.mipmaps,E0&&X0){if(B0.length>0)J0++;let Q0=w8(r[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,J0,L0,Q0.width,Q0.height)}for(let Q0=0;Q0<6;Q0++)if(b){if(E0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,0,0,0,r[Q0].width,r[Q0].height,N0,R0,r[Q0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,0,L0,r[Q0].width,r[Q0].height,0,N0,R0,r[Q0].data);for(let S0=0;S0<B0.length;S0++){let a0=B0[S0].image[Q0].image;if(E0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0+1,0,0,a0.width,a0.height,N0,R0,a0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0+1,L0,a0.width,a0.height,0,N0,R0,a0.data)}}else{if(E0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,0,0,0,N0,R0,r[Q0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,0,L0,N0,R0,r[Q0]);for(let S0=0;S0<B0.length;S0++){let G8=B0[S0];if(E0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0+1,0,0,N0,R0,G8.image[Q0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Q0,S0+1,L0,N0,R0,G8.image[Q0])}}}if(z(I)&&I.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(F0.__version=K0.version,I.onUpdate)I.onUpdate(I)}w.__version=I.version}function b0(w,I,d,U0,K0,F0){let D0=W.convert(d.format,d.colorSpace),m=W.convert(d.type),e=A(d.internalFormat,D0,m,d.normalized,d.colorSpace),M0=Z.get(I),b=Z.get(d);if(b.__renderTarget=I,!M0.__hasExternalTextures){let r=Math.max(1,I.width>>F0),a=Math.max(1,I.height>>F0);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)$.texImage3D(K0,F0,e,r,a,I.depth,0,D0,m,null);else $.texImage2D(K0,F0,e,r,a,0,D0,m,null)}if($.bindFramebuffer(J.FRAMEBUFFER,w),Q8(I))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,K0,b.__webglTexture,0,Y0(I));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,U0,K0,b.__webglTexture,F0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function y0(w,I,d){if(J.bindRenderbuffer(J.RENDERBUFFER,w),I.depthBuffer){let U0=I.depthTexture,K0=U0&&U0.isDepthTexture?U0.type:null,F0=D(I.stencilBuffer,K0),D0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(Q8(I))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,Y0(I),F0,I.width,I.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,Y0(I),F0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,F0,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,w)}else{let U0=I.textures;for(let K0=0;K0<U0.length;K0++){let F0=U0[K0],D0=W.convert(F0.format,F0.colorSpace),m=W.convert(F0.type),e=A(F0.internalFormat,D0,m,F0.normalized,F0.colorSpace);if(Q8(I))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,Y0(I),e,I.width,I.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,Y0(I),e,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,e,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function o0(w,I,d){let U0=I.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,w),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K0=Z.get(I.depthTexture);K0.__renderTarget=I;let F0=U0?I.depthTexture.image[0]:I.depthTexture.image;if(!K0.__webglTexture||F0.width!==I.width||F0.height!==I.height)F0.width=I.width,F0.height=I.height,I.depthTexture.needsUpdate=!0;if(U0)O0(I.depthTexture,0);else V0(I.depthTexture,0);let D0=K0.__webglTexture,m=Y0(I),e=U0?J.TEXTURE_CUBE_MAP_POSITIVE_X+d:J.TEXTURE_2D,M0=I.depthTexture.format===O6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I.depthTexture.format===nJ)if(Q8(I))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,M0,e,D0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,M0,e,D0,0);else if(I.depthTexture.format===O6)if(Q8(I))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,M0,e,D0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,M0,e,D0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function m0(w){let I=Z.get(w),d=w.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==w.depthTexture){let U0=w.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if(U0){let K0=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,U0.removeEventListener("dispose",K0)};U0.addEventListener("dispose",K0),I.__depthDisposeCallback=K0}I.__boundDepthTexture=U0}if(w.depthTexture&&!I.__autoAllocateDepthBuffer)if(d)for(let U0=0;U0<6;U0++)o0(I.__webglFramebuffer[U0],w,U0);else if(w.texture.mipmaps.length>0)o0(I.__webglFramebuffer[0],w,0);else o0(I.__webglFramebuffer,w,0);else if(d){I.__webglDepthbuffer=[];for(let U0=0;U0<6;U0++)if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[U0]),I.__webglDepthbuffer[U0]===void 0)I.__webglDepthbuffer[U0]=J.createRenderbuffer(),y0(I.__webglDepthbuffer[U0],w,!1);else{let K0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=I.__webglDepthbuffer[U0];J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,F0)}}else{if(w.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer);if(I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),y0(I.__webglDepthbuffer,w,!1);else{let K0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,F0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function J8(w,I,d){let U0=Z.get(w);if(I!==void 0)b0(U0.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(d!==void 0)m0(w)}function f(w){let I=w.texture,d=Z.get(w),U0=Z.get(I);w.addEventListener("dispose",y),P(w);let K0=w.textures,F0=w.isWebGLCubeRenderTarget===!0,D0=K0.length>1;if(!D0){if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture();U0.__version=I.version,H.memory.textures++}if(F0){d.__webglFramebuffer=[];for(let m=0;m<6;m++)if(I.mipmaps.length>0){d.__webglFramebuffer[m]=[];for(let e=0;e<I.mipmaps.length;e++)d.__webglFramebuffer[m][e]=J.createFramebuffer()}else d.__webglFramebuffer[m]=J.createFramebuffer()}else{if(I.mipmaps.length>0){d.__webglFramebuffer=[];for(let m=0;m<I.mipmaps.length;m++)d.__webglFramebuffer[m]=J.createFramebuffer()}else d.__webglFramebuffer=J.createFramebuffer();if(D0)for(let m=0,e=K0.length;m<e;m++){let M0=Z.get(K0[m]);if(M0.__webglTexture===void 0)M0.__webglTexture=J.createTexture(),H.memory.textures++}if(w.samples>0&&Q8(w)===!1){d.__webglMultisampledFramebuffer=J.createFramebuffer(),d.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,d.__webglMultisampledFramebuffer);for(let m=0;m<K0.length;m++){let e=K0[m];d.__webglColorRenderbuffer[m]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,d.__webglColorRenderbuffer[m]);let M0=W.convert(e.format,e.colorSpace),b=W.convert(e.type),r=A(e.internalFormat,M0,b,e.normalized,e.colorSpace,w.isXRRenderTarget===!0),a=Y0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,a,r,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+m,J.RENDERBUFFER,d.__webglColorRenderbuffer[m])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)d.__webglDepthRenderbuffer=J.createRenderbuffer(),y0(d.__webglDepthRenderbuffer,w,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(F0){$.bindTexture(J.TEXTURE_CUBE_MAP,U0.__webglTexture),c0(J.TEXTURE_CUBE_MAP,I);for(let m=0;m<6;m++)if(I.mipmaps.length>0)for(let e=0;e<I.mipmaps.length;e++)b0(d.__webglFramebuffer[m][e],w,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,e);else b0(d.__webglFramebuffer[m],w,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,0);if(z(I))B(J.TEXTURE_CUBE_MAP);else if(I.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let m=0,e=K0.length;m<e;m++){let M0=K0[m],b=Z.get(M0),r=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)r=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(r,b.__webglTexture),c0(r,M0),b0(d.__webglFramebuffer,w,M0,J.COLOR_ATTACHMENT0+m,r,0),z(M0))B(r)}$.unbindTexture()}else{let m=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)m=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(m,U0.__webglTexture),c0(m,I),I.mipmaps.length>0)for(let e=0;e<I.mipmaps.length;e++)b0(d.__webglFramebuffer[e],w,I,J.COLOR_ATTACHMENT0,m,e);else b0(d.__webglFramebuffer,w,I,J.COLOR_ATTACHMENT0,m,0);if(z(I))B(m);else if(I.mipmaps.length>0)J.texParameteri(m,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}if(w.depthBuffer)m0(w)}function z8(w){let I=w.textures;for(let d=0,U0=I.length;d<U0;d++){let K0=I[d];if(z(K0)&&K0.mipmapsAutoUpdate===!0){let F0=k(w),D0=Z.get(K0).__webglTexture;$.bindTexture(F0,D0),B(F0),$.unbindTexture()}}}let d0=[];function F8(w){if(w.samples>0){if(Q8(w)===!1){let{textures:I,width:d,height:U0}=w,K0=J.COLOR_BUFFER_BIT,F0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=Z.get(w),m=I.length>1;if(m)for(let M0=0;M0<I.length;M0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let M0=0;M0<I.length;M0++){if(w.resolveDepthBuffer){if(w.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(m){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[M0]);let b=Z.get(I[M0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,b,0)}if(J.blitFramebuffer(0,0,d,U0,0,0,d,U0,K0,J.NEAREST),G===!0){if(d0.length=0,d0.push(J.COLOR_ATTACHMENT0+M0),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)d0.push(F0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,d0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),m)for(let M0=0;M0<I.length;M0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[M0]);let b=Z.get(I[M0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.TEXTURE_2D,b,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&G){let I=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function Y0(w){return Math.min(K.maxSamples,w.samples)}function Q8(w){let I=Z.get(w);return w.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function x0(w){let I=H.render.frame;if(Y.get(w)!==I)Y.set(w,I),w.update()}function u0(w,I){let{colorSpace:d,format:U0,type:K0}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return I;if(d!==oW&&d!==o6)if(q8.getTransfer(d)===I8){if(U0!==i9||K0!==V9)n0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else i0("WebGLTextures: Unsupported texture color space:",d);return I}function w8(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)U.width=w.naturalWidth||w.width,U.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)U.width=w.displayWidth,U.height=w.displayHeight;else U.width=w.width,U.height=w.height;return U}this.allocateTextureUnit=t,this.resetTextureUnits=T,this.getTextureUnits=Z0,this.setTextureUnits=z0,this.setTexture2D=V0,this.setTexture2DArray=j0,this.setTexture3D=P0,this.setTextureCube=O0,this.rebindTextures=J8,this.setupRenderTarget=f,this.updateRenderTargetMipmap=z8,this.updateMultisampleRenderTarget=F8,this.setupDepthRenderbuffer=m0,this.setupFrameBufferTexture=b0,this.useMultisampledRTT=Q8,this.dispose=l}function zF(J,Q){function $(Z,K=o6){let W,H=q8.getTransfer(K);if(Z===V9)return J.UNSIGNED_BYTE;if(Z===EW)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===NW)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===RX)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===MX)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===EX)return J.BYTE;if(Z===NX)return J.SHORT;if(Z===gQ)return J.UNSIGNED_SHORT;if(Z===qW)return J.INT;if(Z===D6)return J.UNSIGNED_INT;if(Z===o9)return J.FLOAT;if(Z===T9)return J.HALF_FLOAT;if(Z===FX)return J.ALPHA;if(Z===DX)return J.RGB;if(Z===i9)return J.RGBA;if(Z===nJ)return J.DEPTH_COMPONENT;if(Z===O6)return J.DEPTH_STENCIL;if(Z===OX)return J.RED;if(Z===RW)return J.RED_INTEGER;if(Z===s6)return J.RG;if(Z===MW)return J.RG_INTEGER;if(Z===FW)return J.RGBA_INTEGER;if(Z===YZ||Z===qZ||Z===EZ||Z===NZ)if(H===I8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===YZ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===qZ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===EZ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===NZ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===YZ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===qZ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===EZ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===NZ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===DW||Z===OW||Z===LW||Z===BW)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===DW)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===OW)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===LW)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===BW)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===zW||Z===VW||Z===kW||Z===IW||Z===CW||Z===RZ||Z===AW)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===zW||Z===VW)return H===I8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===kW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===IW)return W.COMPRESSED_R11_EAC;if(Z===CW)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===RZ)return W.COMPRESSED_RG11_EAC;if(Z===AW)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===PW||Z===wW||Z===TW||Z===SW||Z===jW||Z===_W||Z===bW||Z===yW||Z===xW||Z===hW||Z===fW||Z===vW||Z===gW||Z===mW)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===PW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===wW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===TW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===SW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===jW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===_W)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===bW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===yW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===xW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===hW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===fW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===vW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===gW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===mW)return H===I8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===dW||Z===pW||Z===uW)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===dW)return H===I8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===pW)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===uW)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===lW||Z===cW||Z===MZ||Z===nW)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===lW)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===cW)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===MZ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===nW)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===n6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var VF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kF=`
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

}`;class AG{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new kZ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new t9({vertexShader:VF,fragmentShader:kF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new G7(new e6(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PG extends a9{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,H="local-floor",X=1,G=null,U=null,Y=null,N=null,q=null,E=null,F=typeof XRWebGLBinding<"u",O=new AG,R={},M=Q.getContextAttributes(),L=null,z=null,B=[],k=[],A=new A0,D=null,V=null,P=new d7;P.viewport=new h8;let S=new d7;S.viewport=new h8;let _=[P,S],y=new jH,o=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let W0=B[t];if(W0===void 0)W0=new dQ,B[t]=W0;return W0.getTargetRaySpace()},this.getControllerGrip=function(t){let W0=B[t];if(W0===void 0)W0=new dQ,B[t]=W0;return W0.getGripSpace()},this.getHand=function(t){let W0=B[t];if(W0===void 0)W0=new dQ,B[t]=W0;return W0.getHandSpace()};function l(t){let W0=k.indexOf(t.inputSource);if(W0===-1)return;let V0=B[W0];if(V0!==void 0)V0.update(t.inputSource,t.frame,G||W),V0.dispatchEvent({type:t.type,data:t.inputSource})}function n(){Z.removeEventListener("select",l),Z.removeEventListener("selectstart",l),Z.removeEventListener("selectend",l),Z.removeEventListener("squeeze",l),Z.removeEventListener("squeezestart",l),Z.removeEventListener("squeezeend",l),Z.removeEventListener("end",n),Z.removeEventListener("inputsourceschange",h);for(let t=0;t<B.length;t++){let W0=k[t];if(W0===null)continue;k[t]=null,B[t].disconnect(W0)}o=null,j=null,O.reset();for(let t in R)delete R[t];if(J.setRenderTarget(L),q=null,N=null,Y=null,Z=null,z=null,z0.stop(),$.isPresenting=!1,J.setPixelRatio(D),J.setSize(A.width,A.height,!1),V!==null){let t=V.camera;t.fov=V.fov,t.zoom=V.zoom,t.updateProjectionMatrix(),V=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(t){if(K=t,$.isPresenting===!0)n0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){if(H=t,$.isPresenting===!0)n0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return G||W},this.setReferenceSpace=function(t){G=t},this.getBaseLayer=function(){return N!==null?N:q},this.getBinding=function(){if(Y===null&&F)Y=new XRWebGLBinding(Z,Q);return Y},this.getFrame=function(){return E},this.getSession=function(){return Z},this.setSession=async function(t){if(Z=t,Z!==null){if(L=J.getRenderTarget(),Z.addEventListener("select",l),Z.addEventListener("selectstart",l),Z.addEventListener("selectend",l),Z.addEventListener("squeeze",l),Z.addEventListener("squeezestart",l),Z.addEventListener("squeezeend",l),Z.addEventListener("end",n),Z.addEventListener("inputsourceschange",h),M.xrCompatible!==!0)await Q.makeXRCompatible();if(D=J.getPixelRatio(),J.getSize(A),!(F&&("createProjectionLayer"in XRWebGLBinding.prototype))){let V0={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:K};q=new XRWebGLLayer(Z,Q,V0),Z.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),z=new U9(q.framebufferWidth,q.framebufferHeight,{format:i9,type:V9,colorSpace:J.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let V0=null,j0=null,P0=null;if(M.depth)P0=M.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,V0=M.stencil?O6:nJ,j0=M.stencil?n6:D6;let O0={colorFormat:Q.RGBA8,depthFormat:P0,scaleFactor:K};Y=this.getBinding(),N=Y.createProjectionLayer(O0),Z.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),z=new U9(N.textureWidth,N.textureHeight,{format:i9,type:V9,depthTexture:new L6(N.textureWidth,N.textureHeight,j0,void 0,void 0,void 0,void 0,void 0,void 0,V0),stencilBuffer:M.stencil,colorSpace:J.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(X),G=null,W=await Z.requestReferenceSpace(H),z0.setContext(Z),z0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return O.getDepthTexture()};function h(t){for(let W0=0;W0<t.removed.length;W0++){let V0=t.removed[W0],j0=k.indexOf(V0);if(j0>=0)k[j0]=null,B[j0].disconnect(V0)}for(let W0=0;W0<t.added.length;W0++){let V0=t.added[W0],j0=k.indexOf(V0);if(j0===-1){for(let O0=0;O0<B.length;O0++)if(O0>=k.length){k.push(V0),j0=O0;break}else if(k[O0]===null){k[O0]=V0,j0=O0;break}if(j0===-1)break}let P0=B[j0];if(P0)P0.connect(V0)}}function $0(t,W0){if(W0===null)t.matrixWorld.copy(t.matrix);else t.matrixWorld.multiplyMatrices(W0.matrixWorld,t.matrix);t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(Z===null)return;let{near:W0,far:V0}=t;if(O.texture!==null){if(O.depthNear>0)W0=O.depthNear;if(O.depthFar>0)V0=O.depthFar}if(y.near=S.near=P.near=W0,y.far=S.far=P.far=V0,o!==y.near||j!==y.far)Z.updateRenderState({depthNear:y.near,depthFar:y.far}),o=y.near,j=y.far;y.layers.mask=t.layers.mask|6,P.layers.mask=y.layers.mask&-5,S.layers.mask=y.layers.mask&-3;let j0=t.parent,P0=y.cameras;$0(y,j0);for(let O0=0;O0<P0.length;O0++)$0(P0[O0],j0);if(y.projectionMatrix.copy(P.projectionMatrix),y.projectionMatrixInverse.copy(P.projectionMatrixInverse),V===null&&t.isPerspectiveCamera)V={camera:t,fov:t.fov,zoom:t.zoom};c(t,y,j0)};function c(t,W0,V0){if(V0===null)t.matrix.copy(W0.matrixWorld);else t.matrix.copy(V0.matrixWorld),t.matrix.invert(),t.matrix.multiply(W0.matrixWorld);if(t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(W0.projectionMatrix),t.projectionMatrixInverse.copy(W0.projectionMatrixInverse),t.isPerspectiveCamera)t.fov=gJ*2*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(N===null&&q===null)return;return X},this.setFoveation=function(t){if(X=t,N!==null)N.fixedFoveation=t;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=t},this.hasDepthSensing=function(){return O.texture!==null},this.getDepthSensingMesh=function(){return O.getMesh(y)},this.getCameraTexture=function(t){return R[t]};let T=null;function Z0(t,W0){if(U=W0.getViewerPose(G||W),E=W0,U!==null){let V0=U.views;if(q!==null)J.setRenderTargetFramebuffer(z,q.framebuffer),J.setRenderTarget(z);let j0=!1;if(V0.length!==y.cameras.length)y.cameras.length=0,j0=!0;for(let s0=0;s0<V0.length;s0++){let _0=V0[s0],c0=null;if(q!==null)c0=q.getViewport(_0);else{let H0=Y.getViewSubImage(N,_0);if(c0=H0.viewport,s0===0)J.setRenderTargetTextures(z,H0.colorTexture,H0.depthStencilTexture),J.setRenderTarget(z)}let i=_[s0];if(i===void 0)i=new d7,i.layers.enable(s0),i.viewport=new h8,_[s0]=i;if(i.matrix.fromArray(_0.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.projectionMatrix.fromArray(_0.projectionMatrix),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.viewport.set(c0.x,c0.y,c0.width,c0.height),s0===0)y.matrix.copy(i.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(j0===!0)y.cameras.push(i)}let P0=Z.enabledFeatures;if(P0&&P0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&F){Y=$.getBinding();let s0=Y.getDepthInformation(V0[0]);if(s0&&s0.isValid&&s0.texture)O.init(s0,Z.renderState)}if(P0&&P0.includes("camera-access")&&F){J.state.unbindTexture(),Y=$.getBinding();for(let s0=0;s0<V0.length;s0++){let _0=V0[s0].camera;if(_0){let c0=R[_0];if(!c0)c0=new kZ,R[_0]=c0;let i=Y.getCameraImage(_0);c0.sourceTexture=i}}}}for(let V0=0;V0<B.length;V0++){let j0=k[V0],P0=B[V0];if(j0!==null&&P0!==void 0)P0.update(j0,W0,G||W)}if(T)T(t,W0);if(W0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:W0});E=null}let z0=new qG;z0.setAnimationLoop(Z0),this.setAnimationLoop=function(t){T=t},this.dispose=function(){}}}var IF=new j8,wG=new r0;wG.set(-1,0,0,0,1,0,0,0,1);function CF(J,Q){function $(R,M){if(R.matrixAutoUpdate===!0)R.updateMatrix();M.value.copy(R.matrix)}function Z(R,M){if(M.color.getRGB(R.fogColor.value,FH(J)),M.isFog)R.fogNear.value=M.near,R.fogFar.value=M.far;else if(M.isFogExp2)R.fogDensity.value=M.density}function K(R,M,L,z,B){if(M.isNodeMaterial)M.uniformsNeedUpdate=!1;else if(M.isMeshBasicMaterial)W(R,M);else if(M.isMeshLambertMaterial){if(W(R,M),M.envMap)R.envMapIntensity.value=M.envMapIntensity}else if(M.isMeshToonMaterial)W(R,M),N(R,M);else if(M.isMeshPhongMaterial){if(W(R,M),Y(R,M),M.envMap)R.envMapIntensity.value=M.envMapIntensity}else if(M.isMeshStandardMaterial){if(W(R,M),q(R,M),M.isMeshPhysicalMaterial)E(R,M,B)}else if(M.isMeshMatcapMaterial)W(R,M),F(R,M);else if(M.isMeshDepthMaterial)W(R,M);else if(M.isMeshDistanceMaterial)W(R,M),O(R,M);else if(M.isMeshNormalMaterial)W(R,M);else if(M.isLineBasicMaterial){if(H(R,M),M.isLineDashedMaterial)X(R,M)}else if(M.isPointsMaterial)G(R,M,L,z);else if(M.isSpriteMaterial)U(R,M);else if(M.isShadowMaterial)R.color.value.copy(M.color),R.opacity.value=M.opacity;else if(M.isShaderMaterial)M.uniformsNeedUpdate=!1}function W(R,M){if(R.opacity.value=M.opacity,M.color)R.diffuse.value.copy(M.color);if(M.emissive)R.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity);if(M.map)R.map.value=M.map,$(M.map,R.mapTransform);if(M.alphaMap)R.alphaMap.value=M.alphaMap,$(M.alphaMap,R.alphaMapTransform);if(M.bumpMap){if(R.bumpMap.value=M.bumpMap,$(M.bumpMap,R.bumpMapTransform),R.bumpScale.value=M.bumpScale,M.side===p7)R.bumpScale.value*=-1}if(M.normalMap){if(R.normalMap.value=M.normalMap,$(M.normalMap,R.normalMapTransform),R.normalScale.value.copy(M.normalScale),M.side===p7)R.normalScale.value.negate()}if(M.displacementMap)R.displacementMap.value=M.displacementMap,$(M.displacementMap,R.displacementMapTransform),R.displacementScale.value=M.displacementScale,R.displacementBias.value=M.displacementBias;if(M.emissiveMap)R.emissiveMap.value=M.emissiveMap,$(M.emissiveMap,R.emissiveMapTransform);if(M.specularMap)R.specularMap.value=M.specularMap,$(M.specularMap,R.specularMapTransform);if(M.alphaTest>0)R.alphaTest.value=M.alphaTest;let L=Q.get(M),z=L.envMap,B=L.envMapRotation;if(z){if(R.envMap.value=z,R.envMapRotation.value.setFromMatrix4(IF.makeRotationFromEuler(B)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1)R.envMapRotation.value.premultiply(wG);R.reflectivity.value=M.reflectivity,R.ior.value=M.ior,R.refractionRatio.value=M.refractionRatio}if(M.lightMap)R.lightMap.value=M.lightMap,R.lightMapIntensity.value=M.lightMapIntensity,$(M.lightMap,R.lightMapTransform);if(M.aoMap)R.aoMap.value=M.aoMap,R.aoMapIntensity.value=M.aoMapIntensity,$(M.aoMap,R.aoMapTransform)}function H(R,M){if(R.diffuse.value.copy(M.color),R.opacity.value=M.opacity,M.map)R.map.value=M.map,$(M.map,R.mapTransform)}function X(R,M){R.dashSize.value=M.dashSize,R.totalSize.value=M.dashSize+M.gapSize,R.scale.value=M.scale}function G(R,M,L,z){if(R.diffuse.value.copy(M.color),R.opacity.value=M.opacity,R.size.value=M.size*L,R.scale.value=z*0.5,M.map)R.map.value=M.map,$(M.map,R.uvTransform);if(M.alphaMap)R.alphaMap.value=M.alphaMap,$(M.alphaMap,R.alphaMapTransform);if(M.alphaTest>0)R.alphaTest.value=M.alphaTest}function U(R,M){if(R.diffuse.value.copy(M.color),R.opacity.value=M.opacity,R.rotation.value=M.rotation,M.map)R.map.value=M.map,$(M.map,R.mapTransform);if(M.alphaMap)R.alphaMap.value=M.alphaMap,$(M.alphaMap,R.alphaMapTransform);if(M.alphaTest>0)R.alphaTest.value=M.alphaTest}function Y(R,M){R.specular.value.copy(M.specular),R.shininess.value=Math.max(M.shininess,0.0001)}function N(R,M){if(M.gradientMap)R.gradientMap.value=M.gradientMap}function q(R,M){if(R.metalness.value=M.metalness,M.metalnessMap)R.metalnessMap.value=M.metalnessMap,$(M.metalnessMap,R.metalnessMapTransform);if(R.roughness.value=M.roughness,M.roughnessMap)R.roughnessMap.value=M.roughnessMap,$(M.roughnessMap,R.roughnessMapTransform);if(M.envMap)R.envMapIntensity.value=M.envMapIntensity}function E(R,M,L){if(R.ior.value=M.ior,M.diffuseRoughness>0){if(R.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap)R.diffuseRoughnessMap.value=M.diffuseRoughnessMap,$(M.diffuseRoughnessMap,R.diffuseRoughnessMapTransform)}if(M.sheen>0){if(R.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),R.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap)R.sheenColorMap.value=M.sheenColorMap,$(M.sheenColorMap,R.sheenColorMapTransform);if(M.sheenRoughnessMap)R.sheenRoughnessMap.value=M.sheenRoughnessMap,$(M.sheenRoughnessMap,R.sheenRoughnessMapTransform)}if(M.clearcoat>0){if(R.clearcoat.value=M.clearcoat,R.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap)R.clearcoatMap.value=M.clearcoatMap,$(M.clearcoatMap,R.clearcoatMapTransform);if(M.clearcoatRoughnessMap)R.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,$(M.clearcoatRoughnessMap,R.clearcoatRoughnessMapTransform);if(M.clearcoatNormalMap){if(R.clearcoatNormalMap.value=M.clearcoatNormalMap,$(M.clearcoatNormalMap,R.clearcoatNormalMapTransform),R.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===p7)R.clearcoatNormalScale.value.negate()}}if(M.dispersion>0)R.dispersion.value=M.dispersion;if(M.retroreflectivity>0)R.retroreflectivity.value=M.retroreflectivity;if(M.iridescence>0){if(R.iridescence.value=M.iridescence,R.iridescenceIOR.value=M.iridescenceIOR,R.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,R.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap)R.iridescenceMap.value=M.iridescenceMap,$(M.iridescenceMap,R.iridescenceMapTransform);if(M.iridescenceThicknessMap)R.iridescenceThicknessMap.value=M.iridescenceThicknessMap,$(M.iridescenceThicknessMap,R.iridescenceThicknessMapTransform)}if(M.transmission>0){if(R.transmission.value=M.transmission,R.transmissionSamplerMap.value=L.texture,R.transmissionSamplerSize.value.set(L.width,L.height),M.transmissionMap)R.transmissionMap.value=M.transmissionMap,$(M.transmissionMap,R.transmissionMapTransform);if(R.thickness.value=M.thickness,M.thicknessMap)R.thicknessMap.value=M.thicknessMap,$(M.thicknessMap,R.thicknessMapTransform);R.attenuationDistance.value=M.attenuationDistance,R.attenuationColor.value.copy(M.attenuationColor)}if(M.anisotropy>0){if(R.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap)R.anisotropyMap.value=M.anisotropyMap,$(M.anisotropyMap,R.anisotropyMapTransform)}if(R.specularIntensity.value=M.specularIntensity,R.specularColor.value.copy(M.specularColor),M.specularColorMap)R.specularColorMap.value=M.specularColorMap,$(M.specularColorMap,R.specularColorMapTransform);if(M.specularIntensityMap)R.specularIntensityMap.value=M.specularIntensityMap,$(M.specularIntensityMap,R.specularIntensityMapTransform)}function F(R,M){if(M.matcap)R.matcap.value=M.matcap}function O(R,M){let L=Q.get(M).light;R.referencePosition.value.setFromMatrixPosition(L.matrixWorld),R.nearDistance.value=L.shadow.camera.near,R.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function AF(J,Q,$,Z){let K={},W={};function H(L,z){let B=z.program;Z.uniformBlockBinding(L,B,K[L.id])}function X(L,z){let B=K[L.id];if(B===void 0)F(L),B=G(L),K[L.id]=B,L.addEventListener("dispose",R);let k=z.program;Z.updateUBOMapping(L,k);let A=Q.render.frame;if(W[L.id]!==A)U(L),W[L.id]=A}function G(L){let z=J.createBuffer(),B=L.__size,k=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,B,k),J.bindBuffer(J.UNIFORM_BUFFER,null),z}function U(L){let z=K[L.id],B=L.uniforms,k=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,z);for(let A=0,D=B.length;A<D;A++){let V=B[A];if(Array.isArray(V))for(let P=0,S=V.length;P<S;P++)Y(V[P],A,P,k);else Y(V,A,0,k)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function Y(L,z,B,k){if(q(L,z,B,k)===!0){let{__offset:A,value:D}=L;if(Array.isArray(D)){let V=0;for(let P=0;P<D.length;P++){let S=D[P],_=O(S,!0);N(S,L.__data,V),V+=_.storage/Float32Array.BYTES_PER_ELEMENT}}else N(D,L.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,L.__data)}}function N(L,z,B){if(typeof L==="number"||typeof L==="boolean")z[B]=L;else if(L.isMatrix3)z[B]=L.elements[0],z[B+1]=L.elements[1],z[B+2]=L.elements[2],z[B+3]=0,z[B+4]=L.elements[3],z[B+5]=L.elements[4],z[B+6]=L.elements[5],z[B+7]=0,z[B+8]=L.elements[6],z[B+9]=L.elements[7],z[B+10]=L.elements[8],z[B+11]=0;else if(ArrayBuffer.isView(L))z.set(L.subarray(0,z.length-B),B);else L.toArray(z,B)}function q(L,z,B,k){let A=L.value,D=z+"_"+B;if(Array.isArray(A)){if(k[D]===void 0)k[D]=[];let V=k[D],P=!1;for(let S=0;S<A.length;S++)if(E(A[S],V,S)===!0)P=!0;return P}return E(A,k,D)}function E(L,z,B){if(z[B]===void 0){if(typeof L==="number"||typeof L==="boolean")z[B]=L;else if(ArrayBuffer.isView(L))z[B]=L.slice();else z[B]=L.clone();return!0}else{let k=z[B];if(typeof L==="number"||typeof L==="boolean"){if(k!==L)return z[B]=L,!0}else if(ArrayBuffer.isView(L))return!0;else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function F(L){let z=L.uniforms,B=0,k=16;for(let D=0,V=z.length;D<V;D++){let P=Array.isArray(z[D])?z[D]:[z[D]];for(let S=0,_=P.length;S<_;S++){let y=P[S],o=Array.isArray(y.value)?y.value:[y.value],j=Array.isArray(z[D])||Array.isArray(y.value),l=B;for(let h=0,$0=o.length;h<$0;h++){let c=o[h],T=O(c,j),Z0=B%k,z0=Z0%T.boundary,t=Z0+z0;if(B+=z0,t!==0&&k-t<T.storage)B+=k-t;if(h===0)l=B;B+=T.storage}let n=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new n((B-l)/Float32Array.BYTES_PER_ELEMENT),y.__offset=l}}let A=B%k;if(A>0)B+=k-A;return L.__size=B,L.__cache={},this}function O(L,z){let B={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")B.boundary=4,B.storage=4;else if(L.isVector2)B.boundary=8,B.storage=8;else if(L.isVector3||L.isColor)B.boundary=16,B.storage=12;else if(L.isVector4)B.boundary=16,B.storage=16;else if(L.isMatrix3)B.boundary=16,B.storage=48;else if(L.isMatrix4)B.boundary=16,B.storage=64;else if(L.isTexture)n0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(L))B.boundary=16,B.storage=L.byteLength;else n0("WebGLRenderer: Unsupported uniform value type.",L);if(z===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function R(L){let z=L.target;z.removeEventListener("dispose",R),J.deleteBuffer(K[z.id]),delete K[z.id],delete W[z.id]}function M(){for(let L in K)J.deleteBuffer(K[L]);K={},W={}}return{bind:H,update:X,dispose:M}}var PF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S9=null;function wF(){if(S9===null)S9=new YH(PF,16,16,s6,T9),S9.name="DFG_LUT",S9.minFilter=G9,S9.magFilter=G9,S9.wrapS=GZ,S9.wrapT=GZ,S9.generateMipmaps=!1,S9.needsUpdate=!0;return S9}class vH{constructor(J={}){let{canvas:Q=AX(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:H=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:G=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:Y=!1,reversedDepthBuffer:N=!1,outputBufferType:q=V9}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=W;let F=q,O=new Set([FW,MW,RW]),R=new Set([V9,D6,gQ,n6,EW,NW]),M=new Uint32Array(4),L=new Int32Array(4),z={textures:[],min:[],max:[],resolution:[]},B=null,k=null,A=[],D=[],V=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=w9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,S=!1,_=null,y=null,o=null,j=null;this._outputColorSpace=BX;let l=0,n=0,h=null,$0=-1,c=null,T=new h8,Z0=new h8,z0=null,t=new e0(0),W0=0,V0=Q.width,j0=Q.height,P0=1,O0=null,l0=null,s0=new h8(0,0,V0,j0),_0=new h8(0,0,V0,j0),c0=!1,i=new u6,H0=new BZ,q0=!1,k0=!1,v=new j8,b0=new g,y0=new h8,o0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},m0=!1;function J8(){return h===null?P0:1}let f=$;function z8(C,x){return Q.getContext(C,x)}let d0,F8,Y0,Q8,x0,u0,w8,w,I,d,U0,K0,F0,D0,m,e,M0,b,r,a,N0,R0,L0;try{let C={alpha:!0,depth:Z,stencil:K,antialias:H,premultipliedAlpha:X,preserveDrawingBuffer:G,powerPreference:U,failIfMajorPerformanceCaveat:Y};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${T5}`);if(Q.addEventListener("webglcontextlost",G0,!1),Q.addEventListener("webglcontextrestored",J0,!1),Q.addEventListener("webglcontextcreationerror",B0,!1),f===null){if(f=z8("webgl2",C),f===null)if(z8("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}E0()}catch(C){throw Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",J0,!1),Q.removeEventListener("webglcontextcreationerror",B0,!1),i0("WebGLRenderer: "+C.message),C}function E0(){if(d0=new gR(f),d0.init(),N0=new zF(f,d0),F8=new wR(f,d0,J,N0),Y0=new LF(f,d0),F8.reversedDepthBuffer&&N)Y0.buffers.depth.setReversed(!0);y=f.createFramebuffer(),o=f.createFramebuffer(),j=f.createFramebuffer(),Q8=new pR(f),x0=new WF,u0=new BF(f,d0,Y0,x0,F8,N0,Q8),w8=new vR(P),w=new lq(f),R0=new AR(f,w),I=new mR(f,w,Q8,R0),d=new lR(f,I,w,R0,Q8),b=new uR(f,F8,u0),m=new TR(x0),U0=new KF(P,w8,d0,F8,R0,m),K0=new CF(P,x0),F0=new XF,D0=new NF(d0),M0=new CR(P,w8,Y0,d,E,X),e=new OF(P,d,F8),L0=new AF(f,Q8,F8,Y0),r=new PR(f,d0,Q8),a=new dR(f,d0,Q8),Q8.programs=U0.programs,P.capabilities=F8,P.extensions=d0,P.properties=x0,P.renderLists=F0,P.shadowMap=e,P.state=Y0,P.info=Q8}if(F!==V9)V=new nR(F,Q.width,Q.height,H,Z,K);let X0=new PG(P,f);this.xr=X0,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let C=d0.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=d0.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return P0},this.setPixelRatio=function(C){if(C===void 0)return;P0=C,this.setSize(V0,j0,!1)},this.getSize=function(C){return C.set(V0,j0)},this.setSize=function(C,x,s=!0){if(X0.isPresenting){n0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(V0=C,j0=x,Q.width=Math.floor(C*P0),Q.height=Math.floor(x*P0),s===!0)Q.style.width=C+"px",Q.style.height=x+"px";if(V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,C,x)},this.getDrawingBufferSize=function(C){return C.set(V0*P0,j0*P0).floor()},this.setDrawingBufferSize=function(C,x,s){V0=C,j0=x,P0=s,Q.width=Math.floor(C*s),Q.height=Math.floor(x*s),this.setViewport(0,0,C,x)},this.setEffects=function(C){if(F===V9){i0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let x=0;x<C.length;x++)if(C[x].isOutputPass===!0){n0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(s0)},this.setViewport=function(C,x,s,p){if(C.isVector4)s0.set(C.x,C.y,C.z,C.w);else s0.set(C,x,s,p);Y0.viewport(T.copy(s0).multiplyScalar(J8()).round())},this.getScissor=function(C){return C.copy(_0)},this.setScissor=function(C,x,s,p){if(C.isVector4)_0.set(C.x,C.y,C.z,C.w);else _0.set(C,x,s,p);Y0.scissor(Z0.copy(_0).multiplyScalar(J8()).round())},this.getScissorTest=function(){return c0},this.setScissorTest=function(C){Y0.setScissorTest(c0=C)},this.setOpaqueSort=function(C){O0=C},this.setTransparentSort=function(C){l0=C},this.getClearColor=function(C){return C.copy(M0.getClearColor())},this.setClearColor=function(){M0.setClearColor(...arguments)},this.getClearAlpha=function(){return M0.getClearAlpha()},this.setClearAlpha=function(){M0.setClearAlpha(...arguments)},this.clear=function(C=!0,x=!0,s=!0){let p=0;if(C){let u=!1;if(h!==null){let C0=h.texture.format;u=O.has(C0)}if(u){let C0=h.texture.type,f0=R.has(C0),I0=M0.getClearColor(),T0=M0.getClearAlpha(),p0=I0.r,t0=I0.g,U8=I0.b;if(f0)M[0]=p0,M[1]=t0,M[2]=U8,M[3]=T0,f.clearBufferuiv(f.COLOR,0,M);else L[0]=p0,L[1]=t0,L[2]=U8,L[3]=T0,f.clearBufferiv(f.COLOR,0,L)}else p|=f.COLOR_BUFFER_BIT}if(x)p|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(s)p|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(p!==0)f.clear(p)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),_=C},this.dispose=function(){Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",J0,!1),Q.removeEventListener("webglcontextcreationerror",B0,!1),M0.dispose(),F0.dispose(),D0.dispose(),u0.dispose(),x0.dispose(),w8.dispose(),d.dispose(),I.dispose(),R0.dispose(),L0.dispose(),U0.dispose(),X0.dispose(),X0.removeEventListener("sessionstart",S8),X0.removeEventListener("sessionend",V8),E8.stop()};function G0(C){C.preventDefault(),QH("WebGLRenderer: Context Lost."),S=!0}function J0(){QH("WebGLRenderer: Context Restored."),S=!1;let C=Q8.autoReset,x=e.enabled,s=e.autoUpdate,p=e.needsUpdate,u=e.type;E0(),Q8.autoReset=C,e.enabled=x,e.autoUpdate=s,e.needsUpdate=p,e.type=u}function B0(C){i0("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q0(C){let x=C.target;x.removeEventListener("dispose",Q0),S0(x)}function S0(C){G8(C),x0.remove(C)}function G8(C){let x=x0.get(C).programs;if(x!==void 0){if(x.forEach(function(s){U0.releaseProgram(s)}),C.isShaderMaterial)U0.releaseShaderCache(C)}}this.renderBufferDirect=function(C,x,s,p,u,C0){if(x===null)x=o0;let f0=u.isMesh&&u.matrixWorld.determinantAffine()<0,I0=l8(C,x,s,p,u);Y0.setMaterial(p,f0);let T0=s.index,p0=1;if(p.wireframe===!0){if(T0=I.getWireframeAttribute(s),T0===void 0)return;p0=2}let t0=s.drawRange,U8=s.attributes.position,v0=t0.start*p0,Y8=(t0.start+t0.count)*p0;if(C0!==null)v0=Math.max(v0,C0.start*p0),Y8=Math.min(Y8,(C0.start+C0.count)*p0);if(T0!==null)v0=Math.max(v0,0),Y8=Math.min(Y8,T0.count);else if(U8!==void 0&&U8!==null)v0=Math.max(v0,0),Y8=Math.min(Y8,U8.count);let o8=Y8-v0;if(o8<0||o8===1/0)return;R0.setup(u,p,I0,s,T0);let P8,k8=r;if(T0!==null)P8=w.get(T0),k8=a,k8.setIndex(P8);if(u.isMesh)if(p.wireframe===!0)Y0.setLineWidth(p.wireframeLinewidth*J8()),k8.setMode(f.LINES);else k8.setMode(f.TRIANGLES);else if(u.isLine){let F7=p.linewidth;if(F7===void 0)F7=1;if(Y0.setLineWidth(F7*J8()),u.isLineSegments)k8.setMode(f.LINES);else if(u.isLineLoop)k8.setMode(f.LINE_LOOP);else k8.setMode(f.LINE_STRIP)}else if(u.isPoints)k8.setMode(f.POINTS);else if(u.isSprite)k8.setMode(f.TRIANGLES);if(u.isBatchedMesh)if(!d0.get("WEBGL_multi_draw")){let{_multiDrawStarts:F7,_multiDrawCounts:g0,_multiDrawCount:j7}=u,M8=T0?w.get(T0).bytesPerElement:1,x6=x0.get(p).currentProgram.getUniforms();for(let D7=0;D7<j7;D7++)x6.setValue(f,"_gl_DrawID",D7),k8.render(F7[D7]/M8,g0[D7])}else k8.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)k8.renderInstances(v0,o8,u.count);else if(s.isInstancedBufferGeometry){let F7=s._maxInstanceCount!==void 0?s._maxInstanceCount:1/0,g0=Math.min(s.instanceCount,F7);k8.renderInstances(v0,o8,g0)}else k8.render(v0,o8)};function a0(C,x,s,p){if(_!==null&&C.isNodeMaterial)_.setObject(p,C);if(q0===!0)m.setState(C,s,!1);if(C.transparent===!0&&C.side===_7&&C.forceSinglePass===!1)C.side=p7,C.needsUpdate=!0,m8(C,x,p),C.side=uJ,C.needsUpdate=!0,m8(C,x,p),C.side=_7;else m8(C,x,p)}this.compile=function(C,x,s=null){if(s===null)s=C;if(_!==null)_.renderStart(C,x,s);if(k=D0.get(s),k.init(x),D.push(k),s.traverseVisible(function(u){if(u.isLight&&u.layers.test(x.layers)){if(k.pushLight(u),u.castShadow)k.pushShadow(u)}}),C!==s)C.traverseVisible(function(u){if(u.isLight&&u.layers.test(x.layers)){if(k.pushLight(u),u.castShadow)k.pushShadow(u)}});if(k.setupLights(),_!==null)_.updateLights(k.state.lightsArray);if(k0=this.localClippingEnabled,q0=m.init(this.clippingPlanes,k0),q0===!0)m.setGlobalState(this.clippingPlanes,x);if(_!==null)e.render(k.state.shadowsArray,s,x);let p=new Set;if(C.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let C0=u.material;if(C0)if(Array.isArray(C0))for(let f0=0;f0<C0.length;f0++){let I0=C0[f0];a0(I0,s,x,u),p.add(I0)}else a0(C0,s,x,u),p.add(C0)}),k=D.pop(),_!==null)_.renderEnd();return p},this.compileAsync=function(C,x,s=null){let p=this.compile(C,x,s);return new Promise((u)=>{function C0(){if(p.forEach(function(f0){let T0=x0.get(f0).currentProgram;if(T0===void 0||T0.isReady())p.delete(f0)}),p.size===0){u(C);return}setTimeout(C0,10)}if(d0.get("KHR_parallel_shader_compile")!==null)C0();else setTimeout(C0,10)})};let T8=null;function K7(C){if(T8)T8(C)}function S8(){E8.stop()}function V8(){E8.start()}let E8=new qG;if(E8.setAnimationLoop(K7),typeof self<"u")E8.setContext(self);this.setAnimationLoop=function(C){T8=C,X0.setAnimationLoop(C),C===null?E8.stop():E8.start()},X0.addEventListener("sessionstart",S8),X0.addEventListener("sessionend",V8),this.render=function(C,x){if(x!==void 0&&x.isCamera!==!0){i0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(_!==null)_.renderStart(C,x);let s=X0.enabled===!0&&X0.isPresenting===!0,p=V!==null&&(h===null||s)&&V.begin(P,h);if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(x.parent===null&&x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(X0.enabled===!0&&X0.isPresenting===!0&&(V===null||V.isCompositing()===!1)){if(X0.cameraAutoUpdate===!0)X0.updateCamera(x);x=X0.getCamera()}if(C.isScene===!0)C.onBeforeRender(P,C,x,h);if(k=D0.get(C,D.length),k.init(x),k.state.textureUnits=u0.getTextureUnits(),D.push(k),v.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),x.isArrayCamera)H0.setFromArrayCamera(x);else i.setFromProjectionMatrix(v,JH,x.reversedDepth);if(k0=this.localClippingEnabled,q0=m.init(this.clippingPlanes,k0),B=F0.get(C,A.length),B.init(),A.push(B),this.info.render.frame++,X0.enabled===!0&&X0.isPresenting===!0){let f0=P.xr.getDepthSensingMesh();if(f0!==null)T7(f0,x,-1/0,P.sortObjects)}if(T7(C,x,0,P.sortObjects),B.finish(),_!==null)_.updateLights(k.state.lightsArray);if(P.sortObjects===!0)B.sort(O0,l0);if(m0=X0.enabled===!1||X0.isPresenting===!1||X0.hasDepthSensing()===!1,m0)M0.addToRenderList(B,C);if(this.info.autoReset===!0)this.info.reset();if(q0===!0)m.beginShadows();let u=k.state.shadowsArray;if(e.render(u,C,x),q0===!0)m.endShadows();if((p&&V.hasRenderPass())===!1){let{opaque:f0,transmissive:I0}=B;if(k.setupLights(),x.isArrayCamera){let T0=x.cameras;if(I0.length>0)for(let p0=0,t0=T0.length;p0<t0;p0++){let U8=T0[p0];M7(f0,I0,C,U8)}if(m0)M0.render(C);for(let p0=0,t0=T0.length;p0<t0;p0++){let U8=T0[p0];A8(B,C,U8,U8.viewport)}}else{if(I0.length>0)M7(f0,I0,C,x);if(m0)M0.render(C);A8(B,C,x)}}if(h!==null&&n===0)u0.updateMultisampleRenderTarget(h),u0.updateRenderTargetMipmap(h);if(p)V.end(P);if(C.isScene===!0)C.onAfterRender(P,C,x);if(R0.resetDefaultState(),$0=-1,c=null,D.pop(),D.length>0){if(k=D[D.length-1],u0.setTextureUnits(k.state.textureUnits),q0===!0)m.setGlobalState(P.clippingPlanes,k.state.camera)}else k=null;if(A.pop(),A.length>0)B=A[A.length-1];else B=null;if(_!==null)_.renderEnd()};function T7(C,x,s,p){if(C.visible===!1)return;if(C.layers.test(x.layers)){if(C.isGroup)s=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(x)}else if(C.isLight){if(k.pushLight(C),C.castShadow)k.pushShadow(C)}else if(C.isSprite){let f0=x.isArrayCamera?H0:i;if(!C.frustumCulled||C.intersectsFrustum(f0)){if(p)y0.setFromMatrixPosition(C.matrixWorld).applyMatrix4(v);let I0=d.update(C),T0=C.material;if(T0.visible)B.push(C,I0,T0,s,y0.z,null,x)}}else if(C.isMesh||C.isLine||C.isPoints){let f0=x.isArrayCamera?H0:i;if(!C.frustumCulled||C.intersectsFrustum(f0)){let I0=d.update(C),T0=C.material;if(p){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();y0.copy(C.boundingSphere.center)}else{if(I0.boundingSphere===null)I0.computeBoundingSphere();y0.copy(I0.boundingSphere.center)}y0.applyMatrix4(C.matrixWorld).applyMatrix4(v)}if(Array.isArray(T0)){let p0=I0.groups;for(let t0=0,U8=p0.length;t0<U8;t0++){let v0=p0[t0],Y8=T0[v0.materialIndex];if(Y8&&Y8.visible)B.push(C,I0,Y8,s,y0.z,v0,x)}}else if(T0.visible)B.push(C,I0,T0,s,y0.z,null,x)}}}let C0=C.children;for(let f0=0,I0=C0.length;f0<I0;f0++)T7(C0[f0],x,s,p)}function A8(C,x,s,p){let{opaque:u,transmissive:C0,transparent:f0}=C;if(k.setupLightsView(s),q0===!0)m.setGlobalState(P.clippingPlanes,s);if(p)Y0.viewport(T.copy(p));if(u.length>0)S7(u,x,s);if(C0.length>0)S7(C0,x,s);if(f0.length>0)S7(f0,x,s);Y0.buffers.depth.setTest(!0),Y0.buffers.depth.setMask(!0),Y0.buffers.color.setMask(!0),Y0.setPolygonOffset(!1)}function M7(C,x,s,p){if((s.isScene===!0?s.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[p.id]===void 0){let v0=d0.has("EXT_color_buffer_half_float")||d0.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[p.id]=new U9(1,1,{generateMipmaps:!0,type:v0?T9:V9,minFilter:F6,samples:Math.max(4,F8.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q8.workingColorSpace})}let C0=k.state.transmissionRenderTarget[p.id],f0=p.viewport||T;C0.setSize(f0.z*P.transmissionResolutionScale,f0.w*P.transmissionResolutionScale);let I0=P.getRenderTarget(),T0=P.getActiveCubeFace(),p0=P.getActiveMipmapLevel();if(P.setRenderTarget(C0),P.getClearColor(t),W0=P.getClearAlpha(),W0<1)P.setClearColor(16777215,0.5);if(P.clear(),m0)M0.render(s);let t0=P.toneMapping;P.toneMapping=w9;let U8=p.viewport;if(p.viewport!==void 0)p.viewport=void 0;if(k.setupLightsView(p),q0===!0)m.setGlobalState(P.clippingPlanes,p);if(S7(C,s,p),u0.updateMultisampleRenderTarget(C0),u0.updateRenderTargetMipmap(C0),d0.has("WEBGL_multisampled_render_to_texture")===!1){let v0=!1;for(let Y8=0,o8=x.length;Y8<o8;Y8++){let P8=x[Y8],{object:k8,geometry:F7,material:g0,group:j7}=P8;if(g0.side===_7&&k8.layers.test(p.layers)){let M8=g0.side;g0.side=p7,g0.needsUpdate=!0,n8(k8,s,p,F7,g0,j7),g0.side=M8,g0.needsUpdate=!0,v0=!0}}if(v0===!0)u0.updateMultisampleRenderTarget(C0),u0.updateRenderTargetMipmap(C0)}if(P.setRenderTarget(I0,T0,p0),P.setClearColor(t,W0),U8!==void 0)p.viewport=U8;P.toneMapping=t0}function S7(C,x,s){let p=x.isScene===!0?x.overrideMaterial:null;for(let u=0,C0=C.length;u<C0;u++){let f0=C[u],{object:I0,geometry:T0,group:p0}=f0,t0=f0.material;if(t0.allowOverride===!0&&p!==null)t0=p;if(I0.layers.test(s.layers))n8(I0,x,s,T0,t0,p0)}}function n8(C,x,s,p,u,C0){if(_!==null&&u.isNodeMaterial)_.setObject(C,u);if(C.onBeforeRender(P,x,s,p,u,C0),C.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),u.onBeforeRender(P,x,s,p,C,C0),u.transparent===!0&&u.side===_7&&u.forceSinglePass===!1)u.side=p7,u.needsUpdate=!0,P.renderBufferDirect(s,x,p,u,C,C0),u.side=uJ,u.needsUpdate=!0,P.renderBufferDirect(s,x,p,u,C,C0),u.side=_7;else P.renderBufferDirect(s,x,p,u,C,C0);C.onAfterRender(P,x,s,p,u,C0)}function s8(C){let x=0;for(let s of C)if(s.texture!==null)x++;return x}function m8(C,x,s){if(x.isScene!==!0)x=o0;let p=x0.get(C),u=k.state.lights,C0=k.state.shadowsArray,f0=u.state.version,I0=U0.getParameters(C,u.state,C0,x,s,k.state.lightProbeGridArray),T0=U0.getProgramCacheKey(I0),p0=p.programs;p.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?x.environment:null,p.fog=x.fog;let t0=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;if(p.envMap=w8.get(C.envMap||p.environment,t0),p.envMapRotation=p.environment!==null&&C.envMap===null?x.environmentRotation:C.envMapRotation,p0===void 0)C.addEventListener("dispose",Q0),p0=new Map,p.programs=p0,p.programVariants=new Map;let U8=p0.get(T0);if(U8!==void 0){if(p.currentProgram===U8&&p.lightsStateVersion===f0)return t8(C,I0),U8}else{if(I0.uniforms=U0.getUniforms(C),_!==null&&C.isNodeMaterial)_.build(C,s,I0);C.onBeforeCompile(I0,P),U8=U0.acquireProgram(I0,T0),p0.set(T0,U8),p.uniforms=I0.uniforms}let v0=p.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)v0.clippingPlanes=m.uniform;if(t8(C,I0),p.needsLights=LQ(C),p.lightsStateVersion=f0,p.needsLights)v0.ambientLightColor.value=u.state.ambient,v0.lightProbe.value=u.state.probe,v0.sunLights.value=u.state.sun,v0.sunLightShadows.value=u.state.sunShadow,v0.directionalLights.value=u.state.directional,v0.directionalLightShadows.value=u.state.directionalShadow,v0.spotLights.value=u.state.spot,v0.spotLightShadows.value=u.state.spotShadow,v0.rectAreaLights.value=u.state.rectArea,v0.ltc_1.value=u.state.rectAreaLTC1,v0.ltc_2.value=u.state.rectAreaLTC2,v0.pointLights.value=u.state.point,v0.pointLightShadows.value=u.state.pointShadow,v0.hemisphereLights.value=u.state.hemi,v0.sunShadowMatrix.value=u.state.sunShadowMatrix,v0.sunShadowCascade.value=u.state.sunShadowCascade,v0.directionalShadowMatrix.value=u.state.directionalShadowMatrix,v0.spotLightMatrix.value=u.state.spotLightMatrix,v0.spotLightMap.value=u.state.spotLightMap,v0.pointShadowMatrix.value=u.state.pointShadowMatrix;return p.numLightProbeGrids=s8(k.state.lightProbeGridArray),p.currentProgram=U8,p.uniformsList=null,U8}function v9(C,x,s,p,u){let C0=x0.get(C),f0=C0.currentProgram.id+","+p+","+u,I0=C0.programVariants.get(f0);if(I0===void 0)I0=m8(C,x,s),C0.programVariants.set(f0,I0);else C0.currentProgram=I0,C0.uniformsList=null,C0.outputColorSpace=p,C0.toneMapping=u;return I0}function y6(C){if(C.uniformsList===null){let x=C.currentProgram.getUniforms();C.uniformsList=J$.seqWithValue(x.seq,C.uniforms)}return C.uniformsList}function t8(C,x){let s=x0.get(C);s.outputColorSpace=x.outputColorSpace,s.batching=x.batching,s.batchingColor=x.batchingColor,s.instancing=x.instancing,s.instancingColor=x.instancingColor,s.instancingMorph=x.instancingMorph,s.skinning=x.skinning,s.morphTargets=x.morphTargets,s.morphNormals=x.morphNormals,s.morphColors=x.morphColors,s.morphTargetsCount=x.morphTargetsCount,s.numClippingPlanes=x.numClippingPlanes,s.numIntersection=x.numClipIntersection,s.vertexAlphas=x.vertexAlphas,s.vertexTangents=x.vertexTangents,s.toneMapping=x.toneMapping}function l8(C,x,s,p,u){if(x.isScene!==!0)x=o0;u0.resetTextureUnits();let C0=x.fog,f0=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?x.environment:null,I0=h===null?P.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:q8.workingColorSpace,T0=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,p0=w8.get(p.envMap||f0,T0),t0=p.vertexColors===!0&&!!s.attributes.color&&s.attributes.color.itemSize===4,U8=!!s.attributes.tangent&&(!!p.normalMap||p.anisotropy>0),v0=!!s.morphAttributes.position,Y8=!!s.morphAttributes.normal,o8=!!s.morphAttributes.color,P8=w9;if(p.toneMapped){if(h===null||h.isXRRenderTarget===!0)P8=P.toneMapping}let k8=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,F7=k8!==void 0?k8.length:0,g0=x0.get(p),j7=k.state.lights;if(q0===!0){if(k0===!0||C!==c){let y8=C===c&&p.id===$0;m.setState(p,C,y8)}}let M8=!1,x6=!1;if(p.version===g0.__version){if(g0.needsLights&&g0.lightsStateVersion!==j7.state.version)M8=!0;else if(u.isBatchedMesh&&g0.batching===!1)M8=!0;else if(!u.isBatchedMesh&&g0.batching===!0)M8=!0;else if(u.isBatchedMesh&&g0.batchingColor===!0&&u._colorsTexture===null)M8=!0;else if(u.isBatchedMesh&&g0.batchingColor===!1&&u._colorsTexture!==null)M8=!0;else if(u.isInstancedMesh&&g0.instancing===!1)M8=!0;else if(!u.isInstancedMesh&&g0.instancing===!0)M8=!0;else if(u.isSkinnedMesh&&g0.skinning===!1)M8=!0;else if(!u.isSkinnedMesh&&g0.skinning===!0)M8=!0;else if(u.isInstancedMesh&&g0.instancingColor===!0&&u.instanceColor===null)M8=!0;else if(u.isInstancedMesh&&g0.instancingColor===!1&&u.instanceColor!==null)M8=!0;else if(u.isInstancedMesh&&g0.instancingMorph===!0&&u.morphTexture===null)M8=!0;else if(u.isInstancedMesh&&g0.instancingMorph===!1&&u.morphTexture!==null)M8=!0;else if(g0.envMap!==p0)M8=!0;else if(p.fog===!0&&g0.fog!==C0)M8=!0;else if(g0.numClippingPlanes!==void 0&&(g0.numClippingPlanes!==m.numPlanes||g0.numIntersection!==m.numIntersection))M8=!0;else if(g0.vertexAlphas!==t0)M8=!0;else if(g0.vertexTangents!==U8)M8=!0;else if(g0.morphTargets!==v0)M8=!0;else if(g0.morphNormals!==Y8)M8=!0;else if(g0.morphColors!==o8)M8=!0;else if(g0.morphTargetsCount!==F7)M8=!0;else if(g0.numLightProbeGrids!==s8(k.state.lightProbeGridArray))M8=!0;else if(g0.outputColorSpace!==I0||g0.toneMapping!==P8)x6=!0}else M8=!0,g0.__version=p.version;let D7=g0.currentProgram;if(M8===!0||x6===!0){if(D7=x6===!0?v9(p,x,u,I0,P8):m8(p,x,u),_&&p.isNodeMaterial)_.onUpdateProgram(p,D7,g0)}let h$=!1,U6=!1,h6=!1,R8=D7.getUniforms(),q7=g0.uniforms;if(Y0.useProgram(D7.program))h$=!0,U6=!0,h6=!0;if(p.id!==$0)$0=p.id,U6=!0;if(h$||c!==C){if(Y0.buffers.depth.getReversed()&&C.reversedDepth!==!0)C._reversedDepth=!0,C.updateProjectionMatrix();R8.setValue(f,"projectionMatrix",C.projectionMatrix),R8.setValue(f,"viewMatrix",C.matrixWorldInverse);let W7=R8.map.cameraPosition;if(W7!==void 0)W7.setValue(f,b0.setFromMatrixPosition(C.matrixWorld));if(F8.logarithmicDepthBuffer)R8.setValue(f,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(p.isMeshPhongMaterial||p.isMeshToonMaterial||p.isMeshLambertMaterial||p.isMeshBasicMaterial||p.isMeshStandardMaterial||p.isShaderMaterial)R8.setValue(f,"isOrthographic",C.isOrthographicCamera===!0);if(c!==C)c=C,U6=!0,h6=!0}if(g0.needsLights){if(j7.state.sunShadowMap.length>0)R8.setValue(f,"sunShadowMap",j7.state.sunShadowMap,u0);if(j7.state.directionalShadowMap.length>0)R8.setValue(f,"directionalShadowMap",j7.state.directionalShadowMap,u0);if(j7.state.spotShadowMap.length>0)R8.setValue(f,"spotShadowMap",j7.state.spotShadowMap,u0);if(j7.state.pointShadowMap.length>0)R8.setValue(f,"pointShadowMap",j7.state.pointShadowMap,u0)}if(u.isSkinnedMesh){R8.setOptional(f,u,"bindMatrix"),R8.setOptional(f,u,"bindMatrixInverse");let y8=u.skeleton;if(y8){if(y8.boneTexture===null)y8.computeBoneTexture();R8.setValue(f,"boneTexture",y8.boneTexture,u0)}}if(u.isBatchedMesh){if(R8.setOptional(f,u,"batchingTexture"),R8.setValue(f,"batchingTexture",u._matricesTexture,u0),R8.setOptional(f,u,"batchingIdTexture"),R8.setValue(f,"batchingIdTexture",u._indirectTexture,u0),R8.setOptional(f,u,"batchingColorTexture"),u._colorsTexture!==null)R8.setValue(f,"batchingColorTexture",u._colorsTexture,u0)}let O9=s.morphAttributes;if(O9.position!==void 0||O9.normal!==void 0||O9.color!==void 0)b.update(u,s,D7);if(U6||g0.receiveShadow!==u.receiveShadow)g0.receiveShadow=u.receiveShadow,R8.setValue(f,"receiveShadow",u.receiveShadow);if((p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial)&&p.envMap===null&&x.environment!==null)q7.envMapIntensity.value=x.environmentIntensity;if(q7.dfgLUT!==void 0)q7.dfgLUT.value=wF();if(U6){if(R8.setValue(f,"toneMappingExposure",P.toneMappingExposure),g0.needsLights)W9(q7,h6);if(C0&&p.fog===!0)K0.refreshFogUniforms(q7,C0);if(K0.refreshMaterialUniforms(q7,p,P0,j0,k.state.transmissionRenderTarget[C.id]),g0.needsLights&&g0.numLightProbeGrids>0){let y8=z,W7=0;for(let g9 of k.state.lightProbeGridArray){if(g9.texture===null)continue;y8.textures[W7]=g9.texture,y8.min[W7]=g9.boundingBox.min,y8.max[W7]=g9.boundingBox.max,y8.resolution[W7]=g9.resolution,W7++}for(let g9 in y8)y8[g9].length=W7;q7.probesSH.value=y8.textures,q7.probesMin.value=y8.min,q7.probesMax.value=y8.max,q7.probesResolution.value=y8.resolution}J$.upload(f,y6(g0),q7,u0)}if(p.isShaderMaterial&&p.uniformsNeedUpdate===!0)J$.upload(f,y6(g0),q7,u0),p.uniformsNeedUpdate=!1;if(p.isSpriteMaterial)R8.setValue(f,"center",u.center);if(R8.setValue(f,"modelViewMatrix",u.modelViewMatrix),R8.setValue(f,"normalMatrix",u.normalMatrix),R8.setValue(f,"modelMatrix",u.matrixWorld),p.uniformsGroups!==void 0){let y8=p.uniformsGroups;for(let W7=0,g9=y8.length;W7<g9;W7++){let t1=y8[W7];L0.update(t1,D7),L0.bind(t1,D7)}}return D7}function W9(C,x){C.ambientLightColor.needsUpdate=x,C.lightProbe.needsUpdate=x,C.sunLights.needsUpdate=x,C.sunLightShadows.needsUpdate=x,C.directionalLights.needsUpdate=x,C.directionalLightShadows.needsUpdate=x,C.pointLights.needsUpdate=x,C.pointLightShadows.needsUpdate=x,C.spotLights.needsUpdate=x,C.spotLightShadows.needsUpdate=x,C.rectAreaLights.needsUpdate=x,C.hemisphereLights.needsUpdate=x}function LQ(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return l},this.getActiveMipmapLevel=function(){return n},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(C,x,s){let p=x0.get(C);if(p.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,p.__autoAllocateDepthBuffer===!1)p.__useRenderToTexture=!1;x0.get(C.texture).__webglTexture=x,x0.get(C.depthTexture).__webglTexture=p.__autoAllocateDepthBuffer?void 0:s,p.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,x){let s=x0.get(C);s.__webglFramebuffer=x,s.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(C,x=0,s=0){h=C,l=x,n=s;let p=null,u=!1,C0=!1;if(C){let I0=x0.get(C);if(I0.__useDefaultFramebuffer!==void 0){Y0.bindFramebuffer(f.FRAMEBUFFER,I0.__webglFramebuffer),T.copy(C.viewport),Z0.copy(C.scissor),z0=C.scissorTest,Y0.viewport(T),Y0.scissor(Z0),Y0.setScissorTest(z0),$0=-1;return}else if(I0.__webglFramebuffer===void 0)u0.setupRenderTarget(C);else if(I0.__hasExternalTextures)u0.rebindTextures(C,x0.get(C.texture).__webglTexture,x0.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let t0=C.depthTexture;if(I0.__boundDepthTexture!==t0){if(t0!==null&&x0.has(t0)&&(C.width!==t0.image.width||C.height!==t0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");u0.setupDepthRenderbuffer(C)}}let T0=C.texture;if(T0.isData3DTexture||T0.isDataArrayTexture||T0.isCompressedArrayTexture)C0=!0;let p0=x0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(p0[x]))p=p0[x][s];else p=p0[x];u=!0}else if(C.samples>0&&u0.useMultisampledRTT(C)===!1)p=x0.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(p0))p=p0[s];else p=p0;T.copy(C.viewport),Z0.copy(C.scissor),z0=C.scissorTest}else T.copy(s0).multiplyScalar(P0).floor(),Z0.copy(_0).multiplyScalar(P0).floor(),z0=c0;if(s!==0)p=y;if(Y0.bindFramebuffer(f.FRAMEBUFFER,p))Y0.drawBuffers(C,p);if(Y0.viewport(T),Y0.scissor(Z0),Y0.setScissorTest(z0),u){let I0=x0.get(C.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+x,I0.__webglTexture,s)}else if(C0){let I0=x;for(let T0=0;T0<C.textures.length;T0++){let p0=x0.get(C.textures[T0]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+T0,p0.__webglTexture,s,I0)}}else if(C!==null&&s!==0){let I0=x0.get(C.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,I0.__webglTexture,s)}$0=-1};function BQ(C){let x=x0.get(C);if(x.__readFormat!==C.format||x.__readType!==C.type)x.__readFormat=C.format,x.__readType=C.type,x.__formatReadable=F8.textureFormatReadable(C.format),x.__typeReadable=F8.textureTypeReadable(C.type);return x}if(this.readRenderTargetPixels=function(C,x,s,p,u,C0,f0,I0=0){if(!(C&&C.isWebGLRenderTarget)){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let T0=x0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&f0!==void 0){if(T0=T0[f0],Array.isArray(T0))T0=T0[0]}if(T0){Y0.bindFramebuffer(f.FRAMEBUFFER,T0);try{let p0=C.textures[I0],t0=p0.format,U8=p0.type;if(C.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+I0);let v0=BQ(p0);if(v0.__formatReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(v0.__typeReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(x>=0&&x<=C.width-p&&(s>=0&&s<=C.height-u))f.readPixels(x,s,p,u,N0.convert(t0),N0.convert(U8),C0)}finally{let p0=h!==null?x0.get(h).__webglFramebuffer:null;Y0.bindFramebuffer(f.FRAMEBUFFER,p0)}}},this.readRenderTargetPixelsAsync=async function(C,x,s,p,u,C0,f0,I0=0){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let T0=x0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&f0!==void 0){if(T0=T0[f0],Array.isArray(T0))T0=T0[0]}if(T0)if(x>=0&&x<=C.width-p&&(s>=0&&s<=C.height-u)){Y0.bindFramebuffer(f.FRAMEBUFFER,T0);let p0=C.textures[I0],t0=p0.format,U8=p0.type;if(C.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+I0);let v0=BQ(p0);if(v0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(v0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Y8=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,Y8),f.bufferData(f.PIXEL_PACK_BUFFER,C0.byteLength,f.STREAM_READ),f.readPixels(x,s,p,u,N0.convert(t0),N0.convert(U8),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null);let o8=h!==null?x0.get(h).__webglFramebuffer:null;Y0.bindFramebuffer(f.FRAMEBUFFER,o8);let P8=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await wX(f,P8,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,Y8),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,C0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer(Y8),f.deleteSync(P8),C0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,x=null,s=0){let p=Math.pow(2,-s),u=Math.floor(C.image.width*p),C0=Math.floor(C.image.height*p),f0=x!==null?x.x:0,I0=x!==null?x.y:0;u0.setTexture2D(C,0),f.copyTexSubImage2D(f.TEXTURE_2D,s,0,0,f0,I0,u,C0),Y0.unbindTexture()},this.copyTextureToTexture=function(C,x,s=null,p=null,u=0,C0=0){let f0,I0,T0,p0,t0,U8,v0,Y8,o8,P8=C.isCompressedTexture?C.mipmaps[C0]:C.image;if(s!==null)f0=s.max.x-s.min.x,I0=s.max.y-s.min.y,T0=s.isBox3?s.max.z-s.min.z:1,p0=s.min.x,t0=s.min.y,U8=s.isBox3?s.min.z:0;else{let R8=Math.pow(2,-u);if(f0=Math.floor(P8.width*R8),I0=Math.floor(P8.height*R8),C.isDataArrayTexture)T0=P8.depth;else if(C.isData3DTexture)T0=Math.floor(P8.depth*R8);else T0=1;p0=0,t0=0,U8=0}if(p!==null)v0=p.x,Y8=p.y,o8=p.z;else v0=0,Y8=0,o8=0;let k8=N0.convert(x.format),F7=N0.convert(x.type),g0;if(x.isData3DTexture)u0.setTexture3D(x,0),g0=f.TEXTURE_3D;else if(x.isDataArrayTexture||x.isCompressedArrayTexture)u0.setTexture2DArray(x,0),g0=f.TEXTURE_2D_ARRAY;else u0.setTexture2D(x,0),g0=f.TEXTURE_2D;Y0.activeTexture(f.TEXTURE0),Y0.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,x.flipY),Y0.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),Y0.pixelStorei(f.UNPACK_ALIGNMENT,x.unpackAlignment);let j7=Y0.getParameter(f.UNPACK_ROW_LENGTH),M8=Y0.getParameter(f.UNPACK_IMAGE_HEIGHT),x6=Y0.getParameter(f.UNPACK_SKIP_PIXELS),D7=Y0.getParameter(f.UNPACK_SKIP_ROWS),h$=Y0.getParameter(f.UNPACK_SKIP_IMAGES);Y0.pixelStorei(f.UNPACK_ROW_LENGTH,P8.width),Y0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,P8.height),Y0.pixelStorei(f.UNPACK_SKIP_PIXELS,p0),Y0.pixelStorei(f.UNPACK_SKIP_ROWS,t0),Y0.pixelStorei(f.UNPACK_SKIP_IMAGES,U8);let U6=C.isDataArrayTexture||C.isData3DTexture,h6=x.isDataArrayTexture||x.isData3DTexture;if(C.isDepthTexture){let R8=x0.get(C),q7=x0.get(x),O9=x0.get(R8.__renderTarget),y8=x0.get(q7.__renderTarget);Y0.bindFramebuffer(f.READ_FRAMEBUFFER,O9.__webglFramebuffer),Y0.bindFramebuffer(f.DRAW_FRAMEBUFFER,y8.__webglFramebuffer);for(let W7=0;W7<T0;W7++){if(U6)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,x0.get(C).__webglTexture,u,U8+W7),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,x0.get(x).__webglTexture,C0,o8+W7);f.blitFramebuffer(p0,t0,p0+f0,t0+I0,v0,Y8,v0+f0,Y8+I0,f.DEPTH_BUFFER_BIT,f.NEAREST)}Y0.bindFramebuffer(f.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(u!==0||C.isRenderTargetTexture||x0.has(C)){let R8=x0.get(C),q7=x0.get(x);Y0.bindFramebuffer(f.READ_FRAMEBUFFER,o),Y0.bindFramebuffer(f.DRAW_FRAMEBUFFER,j);for(let O9=0;O9<T0;O9++){if(U6)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,R8.__webglTexture,u,U8+O9);else f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,R8.__webglTexture,u);if(h6)f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,q7.__webglTexture,C0,o8+O9);else f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,q7.__webglTexture,C0);if(u!==0)f.blitFramebuffer(p0,t0,p0+f0,t0+I0,v0,Y8,v0+f0,Y8+I0,f.COLOR_BUFFER_BIT,f.NEAREST);else if(h6)f.copyTexSubImage3D(g0,C0,v0,Y8,o8+O9,p0,t0,f0,I0);else f.copyTexSubImage2D(g0,C0,v0,Y8,p0,t0,f0,I0)}Y0.bindFramebuffer(f.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(h6)if(C.isDataTexture||C.isData3DTexture)f.texSubImage3D(g0,C0,v0,Y8,o8,f0,I0,T0,k8,F7,P8.data);else if(x.isCompressedArrayTexture)f.compressedTexSubImage3D(g0,C0,v0,Y8,o8,f0,I0,T0,k8,P8.data);else f.texSubImage3D(g0,C0,v0,Y8,o8,f0,I0,T0,k8,F7,P8);else if(C.isDataTexture)f.texSubImage2D(f.TEXTURE_2D,C0,v0,Y8,f0,I0,k8,F7,P8.data);else if(C.isCompressedTexture)f.compressedTexSubImage2D(f.TEXTURE_2D,C0,v0,Y8,P8.width,P8.height,k8,P8.data);else f.texSubImage2D(f.TEXTURE_2D,C0,v0,Y8,f0,I0,k8,F7,P8);if(Y0.pixelStorei(f.UNPACK_ROW_LENGTH,j7),Y0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,M8),Y0.pixelStorei(f.UNPACK_SKIP_PIXELS,x6),Y0.pixelStorei(f.UNPACK_SKIP_ROWS,D7),Y0.pixelStorei(f.UNPACK_SKIP_IMAGES,h$),C0===0&&x.generateMipmaps===!0&&x.mipmapsAutoUpdate===!0)f.generateMipmap(g0);Y0.unbindTexture()},this.initRenderTarget=function(C){if(x0.get(C).__webglFramebuffer===void 0)u0.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)u0.setTextureCube(C,0);else if(C.isData3DTexture)u0.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)u0.setTexture2DArray(C,0);else u0.setTexture2D(C,0);Y0.unbindTexture()},this.resetState=function(){l=0,n=0,h=null,Y0.reset(),R0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return JH}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=q8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=q8._getUnpackColorSpace()}}function e9(J){if(J===void 0)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return J}function fG(J,Q){J.prototype=Object.create(Q.prototype),J.prototype.constructor=J,J.__proto__=Q}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var n7={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},X$={duration:0.5,overwrite:!1,delay:0},J1,E7,b8,N9=1e8,B8=1/N9,nH=Math.PI*2,SF=nH/4,jF=0,vG=Math.sqrt,_F=Math.cos,bF=Math.sin,Q7=function(Q){return typeof Q==="string"},d8=function(Q){return typeof Q==="function"},Q6=function(Q){return typeof Q==="number"},tZ=function(Q){return typeof Q>"u"},y9=function(Q){return typeof Q==="object"},c7=function(Q){return Q!==!1},Q1=function(){return typeof window<"u"},dZ=function(Q){return d8(Q)||Q7(Q)},gG=typeof ArrayBuffer==="function"&&ArrayBuffer.isView||function(){},k7=Array.isArray,yF=/random\([^)]+\)/g,xF=/,\s*/g,TG=/(?:-?\.?\d|\.)+/gi,$1=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,GJ=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,gH=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Z1=/[+-]=-?[.\d]+/,hF=/[^,'"\[\]\s]+/gi,fF=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,v8,_9,sH,K1,J9={},cZ={},mG,dG=function(Q){return(cZ=eJ(Q,J9))&&I7},eZ=function(Q,$){return console.warn("Invalid property",Q,"set to",$,"Missing plugin? gsap.registerPlugin()")},G$=function(Q,$){return!$&&console.warn(Q)},pG=function(Q,$){return Q&&(J9[Q]=$)&&cZ&&(cZ[Q]=$)||J9},U$=function(){return 0},vF={suppressEvents:!0,isStart:!0,kill:!1},pZ={suppressEvents:!0,kill:!1},gF={suppressEvents:!0},W1={},z6=[],oH={},uG,u7={},mH={},SG=30,uZ=[],H1="",X1=function(Q){var $=Q[0],Z,K;if(y9($)||d8($)||(Q=[Q]),!(Z=($._gsap||{}).harness)){K=uZ.length;while(K--&&!uZ[K].targetTest($));Z=uZ[K]}K=Q.length;while(K--)Q[K]&&(Q[K]._gsap||(Q[K]._gsap=new q1(Q[K],Z)))||Q.splice(K,1);return Q},V6=function(Q){return Q._gsap||X1(R9(Q))[0]._gsap},G1=function(Q,$,Z){return(Z=Q[$])&&d8(Z)?Q[$]():tZ(Z)&&Q.getAttribute&&Q.getAttribute($)||Z},b7=function(Q,$){return(Q=Q.split(",")).forEach($)||Q},p8=function(Q){return Math.round(Q*1e5)/1e5||0},f8=function(Q){return Math.round(Q*1e7)/1e7||0},UJ=function(Q,$){var Z=$.charAt(0),K=parseFloat($.substr(2));return Q=parseFloat(Q),Z==="+"?Q+K:Z==="-"?Q-K:Z==="*"?Q*K:Q/K},mF=function(Q,$){var Z=$.length,K=0;for(;Q.indexOf($[K])<0&&++K<Z;);return K<Z},nZ=function(){var Q=z6.length,$=z6.slice(0),Z,K;oH={},z6.length=0;for(Z=0;Z<Q;Z++)K=$[Z],K&&K._lazy&&(K.render(K._lazy[0],K._lazy[1],!0)._lazy=0)},U1=function(Q){return!!(Q._initted||Q._startAt||Q.add)},lG=function(Q,$,Z,K){z6.length&&!E7&&nZ(),Q.render($,Z,K||!!(E7&&$<0&&U1(Q))),z6.length&&!E7&&nZ()},cG=function(Q){var $=parseFloat(Q);return($||$===0)&&(Q+"").match(hF).length<2?$:Q7(Q)?Q.trim():Q},nG=function(Q){return Q},s7=function(Q,$){for(var Z in $)Z in Q||(Q[Z]=$[Z]);return Q},dF=function(Q){return function($,Z){for(var K in Z)K in $||K==="duration"&&Q||K==="ease"||($[K]=Z[K])}},eJ=function(Q,$){for(var Z in $)Q[Z]=$[Z];return Q},jG=function J(Q,$){for(var Z in $)Z!=="__proto__"&&Z!=="constructor"&&Z!=="prototype"&&(Q[Z]=y9($[Z])?J(Q[Z]||(Q[Z]={}),$[Z]):$[Z]);return Q},sZ=function(Q,$){var Z={},K;for(K in Q)K in $||(Z[K]=Q[K]);return Z},K$=function(Q){var $=Q.parent||v8,Z=Q.keyframes?dF(k7(Q.keyframes)):s7;if(c7(Q.inherit))while($)Z(Q,$.vars.defaults),$=$.parent||$._dp;return Q},pF=function(Q,$){var Z=Q.length,K=Z===$.length;while(K&&Z--&&Q[Z]===$[Z]);return Z<0},sG=function(Q,$,Z,K,W){if(Z===void 0)Z="_first";if(K===void 0)K="_last";var H=Q[K],X;if(W){X=$[W];while(H&&H[W]>X)H=H._prev}if(H)$._next=H._next,H._next=$;else $._next=Q[Z],Q[Z]=$;if($._next)$._next._prev=$;else Q[K]=$;return $._prev=H,$.parent=$._dp=Q,$},N$=function(Q,$,Z,K){if(Z===void 0)Z="_first";if(K===void 0)K="_last";var{_prev:W,_next:H}=$;if(W)W._next=H;else if(Q[Z]===$)Q[Z]=H;if(H)H._prev=W;else if(Q[K]===$)Q[K]=W;$._next=$._prev=$.parent=null},k6=function(Q,$){Q.parent&&(!$||Q.parent.autoRemoveChildren)&&Q.parent.remove&&Q.parent.remove(Q),Q._act=0},WJ=function(Q,$){if(Q&&(!$||$._end>Q._dur||$._start<0)){var Z=Q;while(Z)Z._dirty=1,Z=Z.parent}return Q},uF=function(Q){var $=Q.parent;while($&&$.parent)$._dirty=1,$.totalDuration(),$=$.parent;return Q},iH=function(Q,$,Z,K){return Q._startAt&&(E7?Q._startAt.revert(pZ):Q.vars.immediateRender&&!Q.vars.autoRevert||Q._startAt.render($,!0,K))},lF=function J(Q){return!Q||Q._ts&&J(Q.parent)},_G=function(Q){return Q._repeat?JQ(Q._tTime,Q=Q.duration()+Q._rDelay)*Q:0},JQ=function(Q,$){var Z=Math.floor(Q=f8(Q/$));return Q&&Z===Q?Z-1:Z},oZ=function(Q,$){return(Q-$._start)*$._ts+($._ts>=0?0:$._dirty?$.totalDuration():$._tDur)},JK=function(Q){return Q._end=f8(Q._start+(Q._tDur/Math.abs(Q._ts||Q._rts||B8)||0))},QK=function(Q,$){var Z=Q._dp;if(Z&&Z.smoothChildTiming&&Q._ts)Q._start=f8(Z._time-(Q._ts>0?$/Q._ts:((Q._dirty?Q.totalDuration():Q._tDur)-$)/-Q._ts)),JK(Q),Z._dirty||WJ(Z,Q);return Q},oG=function(Q,$){var Z;if($._time||!$._dur&&$._initted||$._start<Q._time&&($._dur||!$.add)){if(Z=oZ(Q.rawTime(),$),!$._dur||R$(0,$.totalDuration(),Z)-$._tTime>B8)$.render(Z,!0)}if(WJ(Q,$)._dp&&Q._initted&&Q._time>=Q._dur&&Q._ts){if(Q._dur<Q.duration()){Z=Q;while(Z._dp)Z.rawTime()>=0&&Z.totalTime(Z._tTime),Z=Z._dp}Q._zTime=-B8}},b9=function(Q,$,Z,K){return $.parent&&k6($),$._start=f8((Q6(Z)?Z:!Z&&iZ($)&&(!Q._last||Q._last._start>=Q._time)?Q._last?Q._last._start:Q._time:Z||Q!==v8?E9(Q,Z,$):Q._time)+$._delay),$._end=f8($._start+($.totalDuration()/Math.abs($.timeScale())||0)),sG(Q,$,"_first","_last",Q._sort?"_start":0),iZ($)||(Q._recent=$),K||oG(Q,$),Q._ts<0&&QK(Q,Q._tTime),Q},iG=function(Q,$){return(J9.ScrollTrigger||eZ("scrollTrigger",$))&&J9.ScrollTrigger.create($,Q)},aG=function(Q,$,Z,K,W){if(R1(Q,$,W),!Q._initted)return 1;if(!Z&&Q._pt&&!E7&&(Q._dur&&Q.vars.lazy!==!1||!Q._dur&&Q.vars.lazy)&&uG!==l7.frame)return z6.push(Q),Q._lazy=[W,K],1},cF=function J(Q){var $=Q.parent;return $&&$._ts&&$._initted&&!$._lock&&($.rawTime()<0||J($))},iZ=function(Q){var $=Q.data;return $==="isFromStart"||$==="isStart"},nF=function(Q,$,Z,K){var W=Q.ratio,H=$<0||!$&&(!Q._start&&cF(Q)&&!(!Q._initted&&iZ(Q))||(Q._ts<0||Q._dp._ts<0)&&!iZ(Q))?0:1,X=Q._rDelay,G=0,U,Y,N;if(X&&Q._repeat){if(G=R$(0,Q._tDur,$),Y=JQ(G,X),Q._yoyo&&Y&1&&(H=1-H),Y!==JQ(Q._tTime,X))W=1-H,Q.vars.repeatRefresh&&Q._initted&&Q.invalidate()}if(H!==W||E7||K||Q._zTime===B8||!$&&Q._zTime){if(!Q._initted&&aG(Q,$,K,Z,G))return;N=Q._zTime,Q._zTime=$||(Z?B8:0),Z||(Z=$&&!N),Q.ratio=H,Q._from&&(H=1-H),Q._time=0,Q._tTime=G,U=Q._pt;while(U)U.r(H,U.d),U=U._next;if($<0&&iH(Q,$,Z,!0),Q._onUpdate&&!Z&&e7(Q,"onUpdate"),G&&Q._repeat&&!Z&&Q.parent&&e7(Q,"onRepeat"),($>=Q._tDur||$<0)&&Q.ratio===H){if(H&&k6(Q,1),!Z&&!E7)e7(Q,H?"onComplete":"onReverseComplete",!0),Q._prom&&Q._prom()}}else if(!Q._zTime)Q._zTime=$},sF=function(Q,$,Z){var K;if(Z>$){K=Q._first;while(K&&K._start<=Z){if(K.data==="isPause"&&K._start>$)return K;K=K._next}}else{K=Q._last;while(K&&K._start>=Z){if(K.data==="isPause"&&K._start<$)return K;K=K._prev}}},QQ=function(Q,$,Z,K){var W=Q._repeat,H=f8($)||0,X=Q._tTime/Q._tDur;return X&&!K&&(Q._time*=H/Q._dur),Q._dur=H,Q._tDur=!W?H:W<0?10000000000:f8(H*(W+1)+Q._rDelay*W),X>0&&!K&&QK(Q,Q._tTime=Q._tDur*X),Q.parent&&JK(Q),Z||WJ(Q.parent,Q),Q},bG=function(Q){return Q instanceof V7?WJ(Q):QQ(Q,Q._dur)},oF={_start:0,endTime:U$,totalDuration:U$},E9=function J(Q,$,Z){var K=Q.labels,W=Q._recent||oF,H=Q.duration()>=N9?W.endTime(!1):Q._dur,X,G,U;if(Q7($)&&(isNaN($)||($ in K))){if(G=$.charAt(0),U=$.substr(-1)==="%",X=$.indexOf("="),G==="<"||G===">")return X>=0&&($=$.replace(/=/,"")),(G==="<"?W._start:W.endTime(W._repeat>=0))+(parseFloat($.substr(1))||0)*(U?(X<0?W:Z).totalDuration()/100:1);if(X<0)return $ in K||(K[$]=H),K[$];if(G=parseFloat($.charAt(X-1)+$.substr(X+1)),U&&Z)G=G/100*(k7(Z)?Z[0]:Z).totalDuration();return X>1?J(Q,$.substr(0,X-1),Z)+G:H+G}return $==null?H:+$},W$=function(Q,$,Z){var K=Q6($[1]),W=(K?2:1)+(Q<2?0:1),H=$[W],X,G;if(K&&(H.duration=$[1]),H.parent=Z,Q){X=H,G=Z;while(G&&!("immediateRender"in X))X=G.vars.defaults||{},G=c7(G.vars.inherit)&&G.parent;H.immediateRender=c7(X.immediateRender),Q<2?H.runBackwards=1:H.startAt=$[W-1]}return new c8($[0],H,$[W+1])},I6=function(Q,$){return Q||Q===0?$(Q):$},R$=function(Q,$,Z){return Z<Q?Q:Z>$?$:Z},N7=function(Q,$){return!Q7(Q)||!($=fF.exec(Q))?"":$[1]},iF=function(Q,$,Z){return I6(Z,function(K){return R$(Q,$,K)})},aH=[].slice,rG=function(Q,$){return Q&&y9(Q)&&"length"in Q&&(!$&&!Q.length||(Q.length-1 in Q)&&y9(Q[0]))&&!Q.nodeType&&Q!==_9},aF=function(Q,$,Z){if(Z===void 0)Z=[];return Q.forEach(function(K){var W;return Q7(K)&&!$||rG(K,1)?(W=Z).push.apply(W,R9(K)):Z.push(K)})||Z},R9=function(Q,$,Z){return b8&&!$&&b8.selector?b8.selector(Q):Q7(Q)&&!Z&&(sH||!$Q())?aH.call(($||K1).querySelectorAll(Q),0):k7(Q)?aF(Q,Z):rG(Q)?aH.call(Q,0):Q?[Q]:[]},rH=function(Q){return Q=R9(Q)[0]||G$("Invalid scope")||{},function($){var Z=Q.current||Q.nativeElement||Q;return R9($,Z.querySelectorAll?Z:Z===Q?G$("Invalid scope")||K1.createElement("div"):Q)}},tG=function(Q){return Q.sort(function(){return 0.5-Math.random()})},eG=function(Q){if(d8(Q))return Q;var $=y9(Q)?Q:{each:Q},Z=HJ($.ease),K=$.from||0,W=parseFloat($.base)||0,H={},X=K>0&&K<1,G=isNaN(K)||X,U=$.axis,Y=K,N=K;if(Q7(K))Y=N={center:0.5,edges:0.5,end:1}[K]||0;else if(!X&&G)Y=K[0],N=K[1];return function(q,E,F){var O=(F||$).length,R=H[O],M,L,z,B,k,A,D,V,P;if(!R){if(P=$.grid==="auto"?0:($.grid||[1,N9])[1],!P){D=-N9;while(D<(D=F[P++].getBoundingClientRect().left)&&P<O);P<O&&P--}R=H[O]=[],M=G?Math.min(P,O)*Y-0.5:K%P,L=P===N9?0:G?O*N/P-0.5:K/P|0,D=0,V=N9;for(A=0;A<O;A++)z=A%P-M,B=L-(A/P|0),R[A]=k=!U?vG(z*z+B*B):Math.abs(U==="y"?B:z),k>D&&(D=k),k<V&&(V=k);K==="random"&&tG(R),R.max=D-V,R.min=V,R.v=O=(parseFloat($.amount)||parseFloat($.each)*(P>O?O-1:!U?Math.max(P,O/P):U==="y"?O/P:P)||0)*(K==="edges"?-1:1),R.b=O<0?W-O:W,R.u=N7($.amount||$.each)||0,Z=Z&&O<0?UD(Z):Z}return O=(R[q]-R.min)/R.max||0,f8(R.b+(Z?Z(O):O)*R.v)+R.u}},tH=function(Q){var $=Math.pow(10,((Q+"").split(".")[1]||"").length);return function(Z){var K=f8(Math.round(parseFloat(Z)/Q)*Q*$);return(K-K%1)/$+(Q6(Z)?0:N7(Z))}},JU=function(Q,$){var Z=k7(Q),K,W;if(!Z&&y9(Q))if(K=Z=Q.radius||N9,Q.values){if(Q=R9(Q.values),W=!Q6(Q[0]))K*=K}else Q=tH(Q.increment);return I6($,!Z?tH(Q):d8(Q)?function(H){return W=Q(H),Math.abs(W-H)<=K?W:H}:function(H){var X=parseFloat(W?H.x:H),G=parseFloat(W?H.y:0),U=N9,Y=0,N=Q.length,q,E;while(N--){if(W)q=Q[N].x-X,E=Q[N].y-G,q=q*q+E*E;else q=Math.abs(Q[N]-X);if(q<U)U=q,Y=N}return Y=!K||U<=K?Q[Y]:H,W||Y===H||Q6(H)?Y:Y+N7(H)})},QU=function(Q,$,Z,K){return I6(k7(Q)?!$:Z===!0?!!(Z=0):!K,function(){return k7(Q)?Q[~~(Math.random()*Q.length)]:(Z=Z||0.00001)&&(K=Z<1?Math.pow(10,(Z+"").length-2):1)&&Math.floor(Math.round((Q-Z/2+Math.random()*($-Q+Z*0.99))/Z)*Z*K)/K})},rF=function(){for(var Q=arguments.length,$=Array(Q),Z=0;Z<Q;Z++)$[Z]=arguments[Z];return function(K){return $.reduce(function(W,H){return H(W)},K)}},tF=function(Q,$){return function(Z){return Q(parseFloat(Z))+($||N7(Z))}},eF=function(Q,$,Z){return ZU(Q,$,0,1,Z)},$U=function(Q,$,Z){return I6(Z,function(K){return Q[~~$(K)]})},JD=function J(Q,$,Z){var K=$-Q;return k7(Q)?$U(Q,J(0,Q.length),$):I6(Z,function(W){return(K+(W-Q)%K)%K+Q})},QD=function J(Q,$,Z){var K=$-Q,W=K*2;return k7(Q)?$U(Q,J(0,Q.length-1),$):I6(Z,function(H){return H=(W+(H-Q)%W)%W||0,Q+(H>K?W-H:H)})},ZQ=function(Q){return Q.replace(yF,function($){var Z=$.indexOf("[")+1,K=$.substring(Z||7,Z?$.indexOf("]"):$.length-1).split(xF);return QU(Z?K:+K[0],Z?0:+K[1],+K[2]||0.00001)})},ZU=function(Q,$,Z,K,W){var H=$-Q,X=K-Z;return I6(W,function(G){return Z+((G-Q)/H*X||0)})},$D=function J(Q,$,Z,K){var W=isNaN(Q+$)?0:function(E){return(1-E)*Q+E*$};if(!W){var H=Q7(Q),X={},G,U,Y,N,q;if(Z===!0&&(K=1)&&(Z=null),H)Q={p:Q},$={p:$};else if(k7(Q)&&!k7($)){Y=[],N=Q.length,q=N-2;for(U=1;U<N;U++)Y.push(J(Q[U-1],Q[U]));N--,W=function(F){F*=N;var O=Math.min(q,~~F);return Y[O](F-O)},Z=$}else if(!K)Q=eJ(k7(Q)?[]:{},Q);if(!Y){for(G in $)E1.call(X,Q,G,"get",$[G]);W=function(F){return D1(F,X)||(H?Q.p:Q)}}}return I6(Z,W)},yG=function(Q,$,Z){var K=Q.labels,W=N9,H,X,G;for(H in K)if(X=K[H]-$,X<0===!!Z&&X&&W>(X=Math.abs(X)))G=H,W=X;return G},e7=function(Q,$,Z){var K=Q.vars,W=K[$],H=b8,X=Q._ctx,G,U,Y;if(!W)return;return G=K[$+"Params"],U=K.callbackScope||Q,Z&&z6.length&&nZ(),X&&(b8=X),Y=G?W.apply(U,G):W.call(U),b8=H,Y},$$=function(Q){return k6(Q),Q.scrollTrigger&&Q.scrollTrigger.kill(!!E7),Q.progress()<1&&e7(Q,"onInterrupt"),Q},tJ,KU=[],WU=function(Q){if(!Q)return;if(Q=!Q.name&&Q.default||Q,Q1()||Q.headless){var $=Q.name,Z=d8(Q),K=$&&!Z&&Q.init?function(){this._props=[]}:Q,W={init:U$,render:D1,add:E1,kill:LD,modifier:OD,rawVars:0},H={targetTest:0,get:0,getSetter:$K,aliases:{},register:0};if($Q(),Q!==K){if(u7[$])return;if(s7(K,s7(sZ(Q,W),H)),eJ(K.prototype,eJ(W,sZ(Q,H))),u7[K.prop=$]=K,Q.targetTest)uZ.push(K),W1[$]=1;$=($==="css"?"CSS":$.charAt(0).toUpperCase()+$.substr(1))+"Plugin"}pG($,K),Q.register&&Q.register(I7,K,y7)}else KU.push(Q)},C8=255,Z$={aqua:[0,C8,C8],lime:[0,C8,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,C8],navy:[0,0,128],white:[C8,C8,C8],olive:[128,128,0],yellow:[C8,C8,0],orange:[C8,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[C8,0,0],pink:[C8,192,203],cyan:[0,C8,C8],transparent:[C8,C8,C8,0]},dH=function(Q,$,Z){return Q+=Q<0?1:Q>1?-1:0,(Q*6<1?$+(Z-$)*Q*6:Q<0.5?Z:Q*3<2?$+(Z-$)*(0.6666666666666666-Q)*6:$)*C8+0.5|0},HU=function(Q,$,Z){var K=!Q?Z$.black:Q6(Q)?[Q>>16,Q>>8&C8,Q&C8]:0,W,H,X,G,U,Y,N,q,E,F;if(!K){if(Q.substr(-1)===",")Q=Q.substr(0,Q.length-1);if(Z$[Q])K=Z$[Q];else if(Q.charAt(0)==="#"){if(Q.length<6)W=Q.charAt(1),H=Q.charAt(2),X=Q.charAt(3),Q="#"+W+W+H+H+X+X+(Q.length===5?Q.charAt(4)+Q.charAt(4):"");if(Q.length===9)return K=parseInt(Q.substr(1,6),16),[K>>16,K>>8&C8,K&C8,parseInt(Q.substr(7),16)/255];Q=parseInt(Q.substr(1),16),K=[Q>>16,Q>>8&C8,Q&C8]}else if(Q.substr(0,3)==="hsl"){if(K=F=Q.match(TG),!$)G=+K[0]%360/360,U=+K[1]/100,Y=+K[2]/100,H=Y<=0.5?Y*(U+1):Y+U-Y*U,W=Y*2-H,K.length>3&&(K[3]*=1),K[0]=dH(G+0.3333333333333333,W,H),K[1]=dH(G,W,H),K[2]=dH(G-0.3333333333333333,W,H);else if(~Q.indexOf("="))return K=Q.match($1),Z&&K.length<4&&(K[3]=1),K}else K=Q.match(TG)||Z$.transparent;K=K.map(Number)}if($&&!F){if(W=K[0]/C8,H=K[1]/C8,X=K[2]/C8,N=Math.max(W,H,X),q=Math.min(W,H,X),Y=(N+q)/2,N===q)G=U=0;else E=N-q,U=Y>0.5?E/(2-N-q):E/(N+q),G=N===W?(H-X)/E+(H<X?6:0):N===H?(X-W)/E+2:(W-H)/E+4,G*=60;K[0]=~~(G+0.5),K[1]=~~(U*100+0.5),K[2]=~~(Y*100+0.5)}return Z&&K.length<4&&(K[3]=1),K},XU=function(Q){var $=[],Z=[],K=-1;return Q.split(J6).forEach(function(W){var H=W.match(GJ)||[];$.push.apply($,H),Z.push(K+=H.length+1)}),$.c=Z,$},xG=function(Q,$,Z){var K="",W=(Q+K).match(J6),H=$?"hsla(":"rgba(",X=0,G,U,Y,N;if(!W)return Q;if(W=W.map(function(q){return(q=HU(q,$,1))&&H+($?q[0]+","+q[1]+"%,"+q[2]+"%,"+q[3]:q.join(","))+")"}),Z){if(Y=XU(Q),G=Z.c,G.join(K)!==Y.c.join(K)){U=Q.replace(J6,"1").split(GJ),N=U.length-1;for(;X<N;X++)K+=U[X]+(~G.indexOf(X)?W.shift()||H+"0,0,0,0)":(Y.length?Y:W.length?W:Z).shift())}}if(!U){U=Q.split(J6),N=U.length-1;for(;X<N;X++)K+=U[X]+W[X]}return K+U[N]},J6=function(){var J="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",Q;for(Q in Z$)J+="|"+Q+"\\b";return new RegExp(J+")","gi")}(),ZD=/hsl[a]?\(/,Y1=function(Q){var $=Q.join(" "),Z;if(J6.lastIndex=0,J6.test($))return Z=ZD.test($),Q[1]=xG(Q[1],Z),Q[0]=xG(Q[0],Z,XU(Q[1])),!0},Y$,l7=function(){var J=Date.now,Q=500,$=33,Z=J(),K=Z,W=4.166666666666667,H=W,X=[],G,U,Y,N,q,E,F=function O(R){var M=J()-K,L=R===!0,z,B,k,A;if((M>Q||M<0)&&(Z+=M-$),K+=M,k=K-Z,z=k-H,z>0||L)A=++N.frame,q=k-N.time*1000,N.time=k=k/1000,H+=z+(z>=W?0:W-z),B=1;if(L||(G=U(O)),B)for(E=0;E<X.length;E++)X[E](k,q,A,R)};return N={time:0,frame:0,tick:function(){F(!0)},deltaRatio:function(R){return q/(1000/(R||60))},wake:function(){if(mG){if(!sH&&Q1())_9=sH=window,K1=_9.document||{},J9.gsap=I7,(_9.gsapVersions||(_9.gsapVersions=[])).push(I7.version),dG(cZ||_9.GreenSockGlobals||!_9.gsap&&_9||{}),KU.forEach(WU);Y=typeof requestAnimationFrame<"u"&&requestAnimationFrame,G&&N.sleep(),U=Y||function(R){return setTimeout(R,H-N.time*1000+1|0)},Y$=1,F(2)}},sleep:function(){(Y?cancelAnimationFrame:clearTimeout)(G),Y$=0,U=U$},lagSmoothing:function(R,M){Q=R||1/0,$=Math.min(M||33,Q)},fps:function(R){W=1000/(R||240),H=N.time*1000+W},add:function(R,M,L){var z=M?function(B,k,A,D){R(B,k,A,D),N.remove(z)}:R;return N.remove(R),X[L?"unshift":"push"](z),$Q(),z},remove:function(R,M){~(M=X.indexOf(R))&&X.splice(M,1)&&E>=M&&E--},_listeners:X},N}(),$Q=function(){return!Y$&&l7.wake()},N8={},KD=/^[\d.\-M][\d.\-,\s]/,WD=/["']/g,HD=function(Q){var $={},Z=Q.substr(1,Q.length-3).split(":"),K=Z[0],W=1,H=Z.length,X,G,U;for(;W<H;W++)G=Z[W],X=W!==H-1?G.lastIndexOf(","):G.length,U=G.substr(0,X),$[K]=isNaN(U)?U.replace(WD,"").trim():+U,K=G.substr(X+1).trim();return $},XD=function(Q){var $=Q.indexOf("(")+1,Z=Q.indexOf(")"),K=Q.indexOf("(",$);return Q.substring($,~K&&K<Z?Q.indexOf(")",Z+1):Z)},GD=function(Q){var $=(Q+"").split("("),Z=N8[$[0]];return Z&&$.length>1&&Z.config?Z.config.apply(null,~Q.indexOf("{")?[HD($[1])]:XD(Q).split(",").map(cG)):N8._CE&&KD.test(Q)?N8._CE("",Q):Z},UD=function(Q){return function($){return 1-Q(1-$)}},HJ=function(Q,$){return!Q?$:(d8(Q)?Q:N8[Q]||GD(Q))||$},YJ=function(Q,$,Z,K){if(Z===void 0)Z=function(G){return 1-$(1-G)};if(K===void 0)K=function(G){return G<0.5?$(G*2)/2:1-$((1-G)*2)/2};var W={easeIn:$,easeOut:Z,easeInOut:K},H;return b7(Q,function(X){N8[X]=J9[X]=W,N8[H=X.toLowerCase()]=Z;for(var G in W)N8[H+(G==="easeIn"?".in":G==="easeOut"?".out":".inOut")]=N8[X+"."+G]=W[G]}),W},GU=function(Q){return function($){return $<0.5?(1-Q(1-$*2))/2:0.5+Q(($-0.5)*2)/2}},pH=function J(Q,$,Z){var K=$>=1?$:1,W=(Z||(Q?0.3:0.45))/($<1?$:1),H=W/nH*(Math.asin(1/K)||0),X=function(Y){return Y===1?1:K*Math.pow(2,-10*Y)*bF((Y-H)*W)+1},G=Q==="out"?X:Q==="in"?function(U){return 1-X(1-U)}:GU(X);return W=nH/W,G.config=function(U,Y){return J(Q,U,Y)},G},uH=function J(Q,$){if($===void 0)$=1.70158;var Z=function(H){return H?--H*H*(($+1)*H+$)+1:0},K=Q==="out"?Z:Q==="in"?function(W){return 1-Z(1-W)}:GU(Z);return K.config=function(W){return J(Q,W)},K};b7("Linear,Quad,Cubic,Quart,Quint,Strong",function(J,Q){var $=Q<5?Q+1:Q;YJ(J+",Power"+($-1),Q?function(Z){return Math.pow(Z,$)}:function(Z){return Z},function(Z){return 1-Math.pow(1-Z,$)},function(Z){return Z<0.5?Math.pow(Z*2,$)/2:1-Math.pow((1-Z)*2,$)/2})});N8.Linear.easeNone=N8.none=N8.Linear.easeIn;YJ("Elastic",pH("in"),pH("out"),pH());(function(J,Q){var $=1/Q,Z=2*$,K=2.5*$,W=function(X){return X<$?J*X*X:X<Z?J*Math.pow(X-1.5/Q,2)+0.75:X<K?J*(X-=2.25/Q)*X+0.9375:J*Math.pow(X-2.625/Q,2)+0.984375};YJ("Bounce",function(H){return 1-W(1-H)},W)})(7.5625,2.75);YJ("Expo",function(J){return Math.pow(2,10*(J-1))*J+J*J*J*J*J*J*(1-J)});YJ("Circ",function(J){return-(vG(1-J*J)-1)});YJ("Sine",function(J){return J===1?1:-_F(J*SF)+1});YJ("Back",uH("in"),uH("out"),uH());N8.SteppedEase=N8.steps=J9.SteppedEase={config:function(Q,$){if(Q===void 0)Q=1;var Z=1/Q,K=Q+($?0:1),W=$?1:0,H=1-B8;return function(X){return((K*R$(0,H,X)|0)+W)*Z}}};X$.ease=N8["quad.out"];b7("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(J){return H1+=J+","+J+"Params,"});var q1=function(Q,$){this.id=jF++,Q._gsap=this,this.target=Q,this.harness=$,this.get=$?$.get:G1,this.set=$?$.getSetter:$K},q$=function(){function J($){if(this.vars=$,this._delay=+$.delay||0,this._repeat=$.repeat===1/0?-2:$.repeat||0)this._rDelay=$.repeatDelay||0,this._yoyo=!!$.yoyo||!!$.yoyoEase;if(this._ts=1,QQ(this,+$.duration,1,1),this.data=$.data,b8)this._ctx=b8,b8.data.push(this);Y$||l7.wake()}var Q=J.prototype;return Q.delay=function(Z){if(Z||Z===0)return this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+Z-this._delay),this._delay=Z,this;return this._delay},Q.duration=function(Z){return arguments.length?this.totalDuration(this._repeat>0?Z+(Z+this._rDelay)*this._repeat:Z):this.totalDuration()&&this._dur},Q.totalDuration=function(Z){if(!arguments.length)return this._tDur;return this._dirty=0,QQ(this,this._repeat<0?Z:(Z-this._repeat*this._rDelay)/(this._repeat+1))},Q.totalTime=function(Z,K){if($Q(),!arguments.length)return this._tTime;var W=this._dp;if(W&&W.smoothChildTiming&&this._ts){QK(this,Z),!W._dp||W.parent||oG(W,this);while(W&&W.parent){if(W.parent._time!==W._start+(W._ts>=0?W._tTime/W._ts:(W.totalDuration()-W._tTime)/-W._ts))W.totalTime(W._tTime,!0);W=W.parent}if(!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&Z<this._tDur||this._ts<0&&Z>0||!this._tDur&&!Z))b9(this._dp,this,this._start-this._delay)}if(this._tTime!==Z||!this._dur&&!K||this._initted&&Math.abs(this._zTime)===B8||!this._initted&&this._dur&&Z||!Z&&!this._initted&&(this.add||this._ptLookup))this._ts||(this._pTime=Z),lG(this,Z,K);return this},Q.time=function(Z,K){return arguments.length?this.totalTime(Math.min(this.totalDuration(),Z+_G(this))%(this._dur+this._rDelay)||(Z?this._dur:0),K):this._time},Q.totalProgress=function(Z,K){return arguments.length?this.totalTime(this.totalDuration()*Z,K):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},Q.progress=function(Z,K){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-Z:Z)+_G(this),K):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},Q.iteration=function(Z,K){var W=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(Z-1)*W,K):this._repeat?JQ(this._tTime,W)+1:1},Q.timeScale=function(Z,K){if(!arguments.length)return this._rts===-B8?0:this._rts;if(this._rts===Z)return this;var W=this.parent&&this._ts?oZ(this.parent._time,this):this._tTime,H=this._rts<0;this._rts=+Z||0,this._ts=this._ps||Z===-B8?0:this._rts;var X=this.totalDuration();if(H!==this._rts<0||W>0&&W<X)this.totalTime(R$(-Math.abs(this._delay),X,W),K!==!1);return JK(this),uF(this)},Q.paused=function(Z){if(!arguments.length)return this._ps;if(this._ps!==Z)if(this._ps=Z,Z)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{$Q(),this._ts=this._rts;var K=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,W=this.progress()===1&&Math.abs(this._zTime)!==B8,H;if(W){this._tTime-=B8,H=this._first;while(H){if(!H._dur&&H._zTime<0&&H._ts&&H._start<=K+B8){W=!1;break}H=H._next}}this.totalTime(K,W)}return this},Q.startTime=function(Z){if(arguments.length){this._start=f8(Z);var K=this.parent||this._dp;return K&&(K._sort||!this.parent)&&b9(K,this,this._start-this._delay),this}return this._start},Q.endTime=function(Z){return this._start+(c7(Z)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},Q.rawTime=function(Z){var K=this.parent||this._dp;return!K?this._tTime:Z&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):!this._ts?this._tTime:oZ(K.rawTime(Z),this)},Q.revert=function(Z){if(Z===void 0)Z=gF;var K=E7;if(E7=Z,U1(this))this.timeline&&this.timeline.revert(Z),this.totalTime(-0.01,Z.suppressEvents);return this.data!=="nested"&&Z.kill!==!1&&this.kill(),E7=K,this},Q.globalTime=function(Z){var K=this,W=arguments.length?Z:K.rawTime();while(K)W=K._start+W/(Math.abs(K._ts)||1),K=K._dp;return!this.parent&&this._sat?this._sat.globalTime(Z):W},Q.repeat=function(Z){if(arguments.length)return this._repeat=Z===1/0?-2:Z,bG(this);return this._repeat===-2?1/0:this._repeat},Q.repeatDelay=function(Z){if(arguments.length){var K=this._time;return this._rDelay=Z,bG(this),K?this.time(K):this}return this._rDelay},Q.yoyo=function(Z){if(arguments.length)return this._yoyo=Z,this;return this._yoyo},Q.seek=function(Z,K){return this.totalTime(E9(this,Z),c7(K))},Q.restart=function(Z,K){return this.play().totalTime(Z?-this._delay:0,c7(K)),this._dur||(this._zTime=-B8),this},Q.play=function(Z,K){return Z!=null&&this.seek(Z,K),this.reversed(!1).paused(!1)},Q.reverse=function(Z,K){return Z!=null&&this.seek(Z||this.totalDuration(),K),this.reversed(!0).paused(!1)},Q.pause=function(Z,K){return Z!=null&&this.seek(Z,K),this.paused(!0)},Q.resume=function(){return this.paused(!1)},Q.reversed=function(Z){if(arguments.length)return!!Z!==this.reversed()&&this.timeScale(-this._rts||(Z?-B8:0)),this;return this._rts<0},Q.invalidate=function(){return this._initted=this._act=0,this._zTime=-B8,this},Q.isActive=function(){var Z=this.parent||this._dp,K=this._start,W;return!!(!Z||this._ts&&this._initted&&Z.isActive()&&(W=Z.rawTime(!0))>=K&&W<this.endTime(!0)-B8)},Q.eventCallback=function(Z,K,W){var H=this.vars;if(arguments.length>1){if(!K)delete H[Z];else H[Z]=K,W&&(H[Z+"Params"]=W),Z==="onUpdate"&&(this._onUpdate=K);return this}return H[Z]},Q.then=function(Z){var K=this,W=K._prom;return new Promise(function(H){var X=d8(Z)?Z:nG,G=function(){var Y=K.then;K.then=null,W&&W(),d8(X)&&(X=X(K))&&(X.then||X===K)&&(K.then=Y),H(X),K.then=Y};if(K._initted&&K.totalProgress()===1&&K._ts>=0||!K._tTime&&K._ts<0)G();else K._prom=G})},Q.kill=function(){$$(this)},J}();s7(q$.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-B8,_prom:0,_ps:!1,_rts:1});var V7=function(J){fG(Q,J);function Q(Z,K){var W;if(Z===void 0)Z={};return W=J.call(this,Z)||this,W.labels={},W.smoothChildTiming=!!Z.smoothChildTiming,W.autoRemoveChildren=!!Z.autoRemoveChildren,W._sort=c7(Z.sortChildren),v8&&b9(Z.parent||v8,e9(W),K),Z.reversed&&W.reverse(),Z.paused&&W.paused(!0),Z.scrollTrigger&&iG(e9(W),Z.scrollTrigger),W}var $=Q.prototype;return $.to=function(K,W,H){return W$(0,arguments,this),this},$.from=function(K,W,H){return W$(1,arguments,this),this},$.fromTo=function(K,W,H,X){return W$(2,arguments,this),this},$.set=function(K,W,H){return W.duration=0,W.parent=this,K$(W).repeatDelay||(W.repeat=0),W.immediateRender=!!W.immediateRender,new c8(K,W,E9(this,H),1),this},$.call=function(K,W,H){return b9(this,c8.delayedCall(0,K,W),H)},$.staggerTo=function(K,W,H,X,G,U,Y){return H.duration=W,H.stagger=H.stagger||X,H.onComplete=U,H.onCompleteParams=Y,H.parent=this,new c8(K,H,E9(this,G)),this},$.staggerFrom=function(K,W,H,X,G,U,Y){return H.runBackwards=1,K$(H).immediateRender=c7(H.immediateRender),this.staggerTo(K,W,H,X,G,U,Y)},$.staggerFromTo=function(K,W,H,X,G,U,Y,N){return X.startAt=H,K$(X).immediateRender=c7(X.immediateRender),this.staggerTo(K,W,X,G,U,Y,N)},$.render=function(K,W,H){var X=this._time,G=this._dirty?this.totalDuration():this._tDur,U=this._dur,Y=K<=0?0:f8(K),N=this._zTime<0!==K<0&&(this._initted||!U),q,E,F,O,R,M,L,z,B,k,A,D;if(this!==v8&&Y>G&&K>=0&&(Y=G),Y!==this._tTime||H||N){if(X!==this._time&&U)Y+=this._time-X,K+=this._time-X;if(q=Y,B=this._start,z=this._ts,M=!z,N)U||(X=this._zTime),(K||!W)&&(this._zTime=K);if(this._repeat){if(A=this._yoyo,R=U+this._rDelay,this._repeat<-1&&K<0)return this.totalTime(R*100+K,W,H);if(q=f8(Y%R),Y===G)O=this._repeat,q=U;else{if(k=f8(Y/R),O=~~k,O&&O===k)q=U,O--;q>U&&(q=U)}if(k=JQ(this._tTime,R),!X&&this._tTime&&k!==O&&this._tTime-k*R-this._dur<=0&&(k=O),A&&O&1)q=U-q,D=1;if(O!==k&&!this._lock){var V=A&&k&1,P=V===(A&&O&1);if(O<k&&(V=!V),X=V?0:Y%U?U:Y,this._lock=1,this.render(X||(D?0:f8(O*R)),W,!U)._lock=0,this._tTime=Y,!W&&this.parent&&e7(this,"onRepeat"),this.vars.repeatRefresh&&!D)this.invalidate()._lock=1,k=O;if(X&&X!==this._time||M!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(U=this._dur,G=this._tDur,P)this._lock=2,X=V?U:-0.0001,this.render(X,!0),this.vars.repeatRefresh&&!D&&this.invalidate();if(this._lock=0,!this._ts&&!M)return this}}if(this._hasPause&&!this._forcing&&this._lock<2){if(L=sF(this,f8(X),f8(q)),L)Y-=q-(q=L._start)}if(this._tTime=Y,this._time=q,this._act=!!z,!this._initted)this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=K,X=0;if(!X&&Y&&U&&!W&&!k){if(e7(this,"onStart"),this._tTime!==Y)return this}if(q>=X&&K>=0){E=this._first;while(E){if(F=E._next,(E._act||q>=E._start)&&E._ts&&L!==E){if(E.parent!==this)return this.render(K,W,H);if(E.render(E._ts>0?(q-E._start)*E._ts:(E._dirty?E.totalDuration():E._tDur)+(q-E._start)*E._ts,W,H),q!==this._time||!this._ts&&!M){L=0,F&&(Y+=this._zTime=-B8);break}}E=F}}else{E=this._last;var S=K<0?K:q;while(E){if(F=E._prev,(E._act||S<=E._end)&&E._ts&&L!==E){if(E.parent!==this)return this.render(K,W,H);if(E.render(E._ts>0?(S-E._start)*E._ts:(E._dirty?E.totalDuration():E._tDur)+(S-E._start)*E._ts,W,H||E7&&U1(E)),q!==this._time||!this._ts&&!M){L=0,F&&(Y+=this._zTime=S?-B8:B8);break}}E=F}}if(L&&!W){if(this.pause(),L.render(q>=X?0:-B8)._zTime=q>=X?1:-1,this._ts)return this._start=B,JK(this),this.render(K,W,H)}if(this._onUpdate&&!W&&e7(this,"onUpdate",!0),Y===G&&this._tTime>=this.totalDuration()||!Y&&X){if(B===this._start||Math.abs(z)!==Math.abs(this._ts)){if(!this._lock){if((K||!U)&&(Y===G&&this._ts>0||!Y&&this._ts<0)&&k6(this,1),!W&&!(K<0&&!X)&&(Y||X||!G))e7(this,Y===G&&K>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(Y<G&&this.timeScale()>0)&&this._prom()}}}}return this},$.add=function(K,W){var H=this;if(Q6(W)||(W=E9(this,W,K)),!(K instanceof q$)){if(k7(K))return K.forEach(function(X){return H.add(X,W)}),this;if(Q7(K))return this.addLabel(K,W);if(d8(K))K=c8.delayedCall(0,K);else return this}return this!==K?b9(this,K,W):this},$.getChildren=function(K,W,H,X){if(K===void 0)K=!0;if(W===void 0)W=!0;if(H===void 0)H=!0;if(X===void 0)X=-N9;var G=[],U=this._first;while(U){if(U._start>=X)if(U instanceof c8)W&&G.push(U);else H&&G.push(U),K&&G.push.apply(G,U.getChildren(!0,W,H));U=U._next}return G},$.getById=function(K){var W=this.getChildren(1,1,1),H=W.length;while(H--)if(W[H].vars.id===K)return W[H]},$.remove=function(K){if(Q7(K))return this.removeLabel(K);if(d8(K))return this.killTweensOf(K);if(K.parent===this&&N$(this,K),K===this._recent)this._recent=this._last;return WJ(this)},$.totalTime=function(K,W){if(!arguments.length)return this._tTime;if(this._forcing=1,!this._dp&&this._ts)this._start=f8(l7.time-(this._ts>0?K/this._ts:(this.totalDuration()-K)/-this._ts));return J.prototype.totalTime.call(this,K,W),this._forcing=0,this},$.addLabel=function(K,W){return this.labels[K]=E9(this,W),this},$.removeLabel=function(K){return delete this.labels[K],this},$.addPause=function(K,W,H){var X=c8.delayedCall(0,W||U$,H);return X.data="isPause",this._hasPause=1,b9(this,X,E9(this,K))},$.removePause=function(K){var W=this._first;K=E9(this,K);while(W){if(W._start===K&&W.data==="isPause")k6(W);W=W._next}},$.killTweensOf=function(K,W,H){var X=this.getTweensOf(K,H),G=X.length;while(G--)B6!==X[G]&&X[G].kill(K,W);return this},$.getTweensOf=function(K,W){var H=[],X=R9(K),G=this._first,U=Q6(W),Y;while(G){if(G instanceof c8){if(mF(G._targets,X)&&(U?(!B6||G._initted&&G._ts)&&G.globalTime(0)<=W&&G.globalTime(G.totalDuration())>W:!W||G.isActive()))H.push(G)}else if((Y=G.getTweensOf(X,W)).length)H.push.apply(H,Y);G=G._next}return H},$.tweenTo=function(K,W){W=W||{};var H=this,X=E9(H,K),G=W,U=G.startAt,Y=G.onStart,N=G.onStartParams,q=G.immediateRender,E,F=c8.to(H,s7({ease:W.ease||"none",lazy:!1,immediateRender:!1,time:X,overwrite:"auto",duration:W.duration||Math.abs((X-(U&&"time"in U?U.time:H._time))/H.timeScale())||B8,onStart:function(){if(H.pause(),!E){var R=W.duration||Math.abs((X-(U&&"time"in U?U.time:H._time))/H.timeScale());F._dur!==R&&QQ(F,R,0,1).render(F._time,!0,!0),E=1}Y&&Y.apply(F,N||[])}},W));return q?F.render(0):F},$.tweenFromTo=function(K,W,H){return this.tweenTo(W,s7({startAt:{time:E9(this,K)}},H))},$.recent=function(){return this._recent},$.nextLabel=function(K){if(K===void 0)K=this._time;return yG(this,E9(this,K))},$.previousLabel=function(K){if(K===void 0)K=this._time;return yG(this,E9(this,K),1)},$.currentLabel=function(K){return arguments.length?this.seek(K,!0):this.previousLabel(this._time+B8)},$.shiftChildren=function(K,W,H){if(H===void 0)H=0;var X=this._first,G=this.labels,U;K=f8(K);while(X){if(X._start>=H)X._start+=K,X._end+=K;X=X._next}if(W){for(U in G)if(G[U]>=H)G[U]+=K}return WJ(this)},$.invalidate=function(K){var W=this._first;this._lock=0;while(W)W.invalidate(K),W=W._next;return J.prototype.invalidate.call(this,K)},$.clear=function(K){if(K===void 0)K=!0;var W=this._first,H;while(W)H=W._next,this.remove(W),W=H;return this._dp&&(this._time=this._tTime=this._pTime=0),K&&(this.labels={}),WJ(this)},$.totalDuration=function(K){var W=0,H=this,X=H._last,G=N9,U,Y,N;if(arguments.length)return H.timeScale((H._repeat<0?H.duration():H.totalDuration())/(H.reversed()?-K:K));if(H._dirty){N=H.parent;while(X){if(U=X._prev,X._dirty&&X.totalDuration(),Y=X._start,Y>G&&H._sort&&X._ts&&!H._lock)H._lock=1,b9(H,X,Y-X._delay,1)._lock=0;else G=Y;if(Y<0&&X._ts){if(W-=Y,!N&&!H._dp||N&&N.smoothChildTiming)H._start+=f8(Y/H._ts),H._time-=Y,H._tTime-=Y;H.shiftChildren(-Y,!1,-1/0),G=0}X._end>W&&X._ts&&(W=X._end),X=U}QQ(H,H===v8&&H._time>W?H._time:W,1,1),H._dirty=0}return H._tDur},Q.updateRoot=function(K){if(v8._ts)lG(v8,oZ(K,v8)),uG=l7.frame;if(l7.frame>=SG){SG+=n7.autoSleep||120;var W=v8._first;if(!W||!W._ts){if(n7.autoSleep&&l7._listeners.length<2){while(W&&!W._ts)W=W._next;W||l7.sleep()}}}},Q}(q$);s7(V7.prototype,{_lock:0,_hasPause:0,_forcing:0});var YD=function(Q,$,Z,K,W,H,X){var G=new y7(this._pt,Q,$,0,1,F1,null,W),U=0,Y=0,N,q,E,F,O,R,M,L;if(G.b=Z,G.e=K,Z+="",K+="",M=~K.indexOf("random("))K=ZQ(K);if(H)L=[Z,K],H(L,Q,$),Z=L[0],K=L[1];q=Z.match(gH)||[];while(N=gH.exec(K)){if(F=N[0],O=K.substring(U,N.index),E)E=(E+1)%5;else if(O.substr(-5)==="rgba(")E=1;if(F!==q[Y++])R=parseFloat(q[Y-1])||0,G._pt={_next:G._pt,p:O||Y===1?O:",",s:R,c:F.charAt(1)==="="?UJ(R,F)-R:parseFloat(F)-R,m:E&&E<4?Math.round:0},U=gH.lastIndex}if(G.c=U<K.length?K.substring(U,K.length):"",G.fp=X,Z1.test(K)||M)G.e=0;return this._pt=G,G},E1=function(Q,$,Z,K,W,H,X,G,U,Y){d8(K)&&(K=K(W||0,Q,H));var N=Q[$],q=Z!=="get"?Z:!d8(N)?N:U?Q[$.indexOf("set")||!d8(Q["get"+$.substr(3)])?$:"get"+$.substr(3)](U):Q[$](),E=!d8(N)?M1:U?MD:YU,F;if(Q7(K)){if(~K.indexOf("random("))K=ZQ(K);if(K.charAt(1)==="="){if(F=UJ(q,K)+(N7(q)||0),F||F===0)K=F}}if(!Y||q!==K||eH){if(!isNaN(q*K)&&K!=="")return F=new y7(this._pt,Q,$,+q||0,K-(q||0),typeof N==="boolean"?DD:qU,0,E),U&&(F.fp=U),X&&F.modifier(X,this,Q),this._pt=F;return!N&&!($ in Q)&&eZ($,K),YD.call(this,Q,$,q,K,E,G||n7.stringFilter,U)}},qD=function(Q,$,Z,K,W){if(d8(Q)&&(Q=H$(Q,W,$,Z,K)),!y9(Q)||Q.style&&Q.nodeType||k7(Q)||gG(Q))return Q7(Q)?H$(Q,W,$,Z,K):Q;var H={},X;for(X in Q)H[X]=H$(Q[X],W,$,Z,K);return H},N1=function(Q,$,Z,K,W,H){var X,G,U,Y;if(u7[Q]&&(X=new u7[Q]).init(W,X.rawVars?$[Q]:qD($[Q],K,W,H,Z),Z,K,H)!==!1){if(Z._pt=G=new y7(Z._pt,W,Q,0,1,X.render,X,0,X.priority),Z!==tJ){U=Z._ptLookup[Z._targets.indexOf(W)],Y=X._props.length;while(Y--)U[X._props[Y]]=G}}return X},B6,eH,R1=function J(Q,$,Z){var K=Q.vars,W=K.ease,H=K.startAt,X=K.immediateRender,G=K.lazy,U=K.onUpdate,Y=K.runBackwards,N=K.yoyoEase,q=K.keyframes,E=K.autoRevert,F=Q._dur,O=Q._startAt,R=Q._targets,M=Q.parent,L=M&&M.data==="nested"?M.vars.targets:R,z=Q._overwrite==="auto"&&!J1,B=Q.timeline,k=K.easeReverse||N,A,D,V,P,S,_,y,o,j,l,n,h,$0;if(B&&(!q||!W)&&(W="none"),Q._ease=HJ(W,X$.ease),Q._rEase=k&&(HJ(k)||Q._ease),Q._from=!B&&!!K.runBackwards,Q._from)Q.ratio=1;if(!B||q&&!K.stagger){if(o=R[0]?V6(R[0]).harness:0,h=o&&K[o.prop],A=sZ(K,W1),O)O._zTime<0&&O.progress(1),$<0&&Y&&X&&!E?O.render(-1,!0):O.revert(Y&&F?pZ:vF),O._lazy=0;if(H){if(k6(Q._startAt=c8.set(R,s7({data:"isStart",overwrite:!1,parent:M,immediateRender:!0,lazy:!O&&c7(G),startAt:null,delay:0,onUpdate:U&&function(){return e7(Q,"onUpdate")},stagger:0},H))),Q._startAt._dp=0,Q._startAt._sat=Q,$<0&&(E7||!X&&!E)&&Q._startAt.revert(pZ),X){if(F&&$<=0&&Z<=0){$&&(Q._zTime=$);return}}}else if(Y&&F){if(!O){if($&&(X=!1),V=s7({overwrite:!1,data:"isFromStart",lazy:X&&!O&&c7(G),immediateRender:X,stagger:0,parent:M},A),h&&(V[o.prop]=h),k6(Q._startAt=c8.set(R,V)),Q._startAt._dp=0,Q._startAt._sat=Q,$<0&&(E7?Q._startAt.revert(pZ):Q._startAt.render(-1,!0)),Q._zTime=$,!X)J(Q._startAt,B8,B8);else if(!$)return}}Q._pt=Q._ptCache=0,G=F&&c7(G)||G&&!F;for(D=0;D<R.length;D++){if(S=R[D],y=S._gsap||X1(R)[D]._gsap,Q._ptLookup[D]=l={},oH[y.id]&&z6.length&&nZ(),n=L===R?D:L.indexOf(S),o&&(j=new o).init(S,h||A,Q,n,L)!==!1)Q._pt=P=new y7(Q._pt,S,j.name,0,1,j.render,j,0,j.priority),j._props.forEach(function(c){l[c]=P}),j.priority&&(_=1);if(!o||h)for(V in A)if(u7[V]&&(j=N1(V,A,Q,n,S,L)))j.priority&&(_=1);else l[V]=P=E1.call(Q,S,V,"get",A[V],n,L,0,K.stringFilter);if(Q._op&&Q._op[D]&&Q.kill(S,Q._op[D]),z&&Q._pt)B6=Q,v8.killTweensOf(S,l,Q.globalTime($)),$0=!Q.parent,B6=0;Q._pt&&G&&(oH[y.id]=1)}_&&O1(Q),Q._onInit&&Q._onInit(Q)}Q._onUpdate=U,Q._initted=(!Q._op||Q._pt)&&!$0,q&&$<=0&&B.render(N9,!0,!0)},ED=function(Q,$,Z,K,W,H,X,G){var U=(Q._pt&&Q._ptCache||(Q._ptCache={}))[$],Y,N,q,E;if(!U){U=Q._ptCache[$]=[],q=Q._ptLookup,E=Q._targets.length;while(E--){if(Y=q[E][$],Y&&Y.d&&Y.d._pt){Y=Y.d._pt;while(Y&&Y.p!==$&&Y.fp!==$)Y=Y._next}if(!Y)return eH=1,Q.vars[$]="+=0",R1(Q,X),eH=0,G?G$($+" not eligible for reset. Try splitting into individual properties"):1;U.push(Y)}}E=U.length;while(E--)N=U[E],Y=N._pt||N,Y.s=(K||K===0)&&!W?K:Y.s+(K||0)+H*Y.c,Y.c=Z-Y.s,N.e&&(N.e=p8(Z)+N7(N.e)),N.b&&(N.b=Y.s+N7(N.b))},ND=function(Q,$){var Z=Q[0]?V6(Q[0]).harness:0,K=Z&&Z.aliases,W,H,X,G;if(!K)return $;W=eJ({},$);for(H in K)if(H in W){G=K[H].split(","),X=G.length;while(X--)W[G[X]]=W[H]}return W},RD=function(Q,$,Z,K){var W=$.ease||K||"power1.inOut",H,X;if(k7($))X=Z[Q]||(Z[Q]=[]),$.forEach(function(G,U){return X.push({t:U/($.length-1)*100,v:G,e:W})});else for(H in $)X=Z[H]||(Z[H]=[]),H==="ease"||X.push({t:parseFloat(Q),v:$[H],e:W})},H$=function(Q,$,Z,K,W){return d8(Q)?Q.call($,Z,K,W):Q7(Q)&&~Q.indexOf("random(")?ZQ(Q):Q},aZ=H1+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",UU={};b7(aZ+",id,stagger,delay,duration,paused,scrollTrigger",function(J){return UU[J]=1});aZ=aZ.split(",");var c8=function(J){fG(Q,J);function Q(Z,K,W,H){var X;if(typeof K==="number")W.duration=K,K=W,W=null;X=J.call(this,H?K:K$(K))||this;var G=X.vars,U=G.duration,Y=G.delay,N=G.immediateRender,q=G.stagger,E=G.overwrite,F=G.keyframes,O=G.defaults,R=G.scrollTrigger,M=K.parent||v8,L=(k7(Z)||gG(Z)?Q6(Z[0]):("length"in K))?[Z]:R9(Z),z,B,k,A,D,V,P,S;if(X._targets=L.length?X1(L):G$("GSAP target "+Z+" not found. https://gsap.com",!n7.nullTargetWarn)||[],X._ptLookup=[],X._overwrite=E,F||q||dZ(U)||dZ(Y)){K=X.vars;var _=K.easeReverse||K.yoyoEase;if(z=X.timeline=new V7({data:"nested",defaults:O||{},targets:M&&M.data==="nested"?M.vars.targets:L}),z.kill(),z.parent=z._dp=e9(X),z._start=0,q||dZ(U)||dZ(Y)){if(A=L.length,P=q&&eG(q),y9(q)){for(D in q)if(~aZ.indexOf(D))S||(S={}),S[D]=q[D]}for(B=0;B<A;B++){if(k=sZ(K,UU),k.stagger=0,_&&(k.easeReverse=_),S&&eJ(k,S),V=L[B],k.duration=+H$(U,e9(X),B,V,L),k.delay=(+H$(Y,e9(X),B,V,L)||0)-X._delay,!q&&A===1&&k.delay)X._delay=Y=k.delay,X._start+=Y,k.delay=0;z.to(V,k,P?P(B,V,L):0),z._ease=N8.none}z.duration()?U=Y=0:X.timeline=0}else if(F){K$(s7(z.vars.defaults,{ease:"none"})),z._ease=HJ(F.ease||K.ease||"none");var y=0,o,j,l;if(k7(F))F.forEach(function(n){return z.to(L,n,">")}),z.duration();else{k={};for(D in F)D==="ease"||D==="easeEach"||RD(D,F[D],k,F.easeEach);for(D in k){o=k[D].sort(function(n,h){return n.t-h.t}),y=0;for(B=0;B<o.length;B++)j=o[B],l={ease:j.e,duration:(j.t-(B?o[B-1].t:0))/100*U},l[D]=j.v,z.to(L,l,y),y+=l.duration}z.duration()<U&&z.to({},{duration:U-z.duration()})}}U||X.duration(U=z.duration())}else X.timeline=0;if(E===!0&&!J1)B6=e9(X),v8.killTweensOf(L),B6=0;if(b9(M,e9(X),W),K.reversed&&X.reverse(),K.paused&&X.paused(!0),N||!U&&!F&&X._start===f8(M._time)&&c7(N)&&lF(e9(X))&&M.data!=="nested")X._tTime=-B8,X.render(Math.max(0,-Y)||0);return R&&iG(e9(X),R),X}var $=Q.prototype;return $.render=function(K,W,H){var X=this._time,G=this._tDur,U=this._dur,Y=K<0,N=K>G-B8&&!Y?G:K<B8?0:K,q,E,F,O,R,M,L,z;if(!U)nF(this,K,W,H);else if(N!==this._tTime||!K||H||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==Y||this._lazy){if(q=N,z=this.timeline,this._repeat){if(O=U+this._rDelay,this._repeat<-1&&Y)return this.totalTime(O*100+K,W,H);if(q=f8(N%O),N===G)F=this._repeat,q=U;else if(R=f8(N/O),F=~~R,F&&F===R)q=U,F--;else if(q>U)q=U;if(M=this._yoyo&&F&1,M)q=U-q;if(R=JQ(this._tTime,O),q===X&&!H&&this._initted&&F===R)return this._tTime=N,this;if(F!==R){if(this.vars.repeatRefresh&&!M&&!this._lock&&q!==O&&this._initted)this._lock=H=1,this.render(f8(O*F),!0).invalidate()._lock=0}}if(!this._initted){if(aG(this,Y?K:q,H,W,N))return this._tTime=0,this;if(X!==this._time&&!(H&&this.vars.repeatRefresh&&F!==R))return this;if(U!==this._dur)return this.render(K,W,H)}if(this._rEase){var B=q<X;if(B!==this._inv){var k=B?X:U-X;if(this._inv=B,this._from)this.ratio=1-this.ratio;this._invRatio=this.ratio,this._invTime=X,this._invRecip=k?(B?-1:1)/k:0,this._invScale=B?-this.ratio:1-this.ratio,this._invEase=B?this._rEase:this._ease}this.ratio=L=this._invRatio+this._invScale*this._invEase((q-this._invTime)*this._invRecip)}else this.ratio=L=this._ease(q/U);if(this._from)this.ratio=L=1-L;if(this._tTime=N,this._time=q,!this._act&&this._ts)this._act=1,this._lazy=0;if(!X&&N&&!W&&!R){if(e7(this,"onStart"),this._tTime!==N)return this}E=this._pt;while(E)E.r(L,E.d),E=E._next;if(z&&z.render(K<0?K:z._dur*z._ease(q/this._dur),W,H)||this._startAt&&(this._zTime=K),this._onUpdate&&!W)Y&&iH(this,K,W,H),e7(this,"onUpdate");if(this._repeat&&F!==R&&this.vars.onRepeat&&!W&&this.parent&&e7(this,"onRepeat"),(N===this._tDur||!N)&&this._tTime===N){if(Y&&!this._onUpdate&&iH(this,K,!0,!0),(K||!U)&&(N===this._tDur&&this._ts>0||!N&&this._ts<0)&&k6(this,1),!W&&!(Y&&!X)&&(N||X||M))e7(this,N===G?"onComplete":"onReverseComplete",!0),this._prom&&!(N<G&&this.timeScale()>0)&&this._prom()}}return this},$.targets=function(){return this._targets},$.invalidate=function(K){return(!K||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(K),J.prototype.invalidate.call(this,K)},$.resetTo=function(K,W,H,X,G){Y$||l7.wake(),this._ts||this.play();var U=Math.min(this._dur,(this._dp._time-this._start)*this._ts),Y;if(this._initted||R1(this,U),Y=this._ease(U/this._dur),ED(this,K,W,H,X,Y,U,G))return this.resetTo(K,W,H,X,1);return QK(this,0),this.parent||sG(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0)},$.kill=function(K,W){if(W===void 0)W="all";if(!K&&(!W||W==="all"))return this._lazy=this._pt=0,this.parent?$$(this):this.scrollTrigger&&this.scrollTrigger.kill(!!E7),this;if(this.timeline){var H=this.timeline.totalDuration();return this.timeline.killTweensOf(K,W,B6&&B6.vars.overwrite!==!0)._first||$$(this),this.parent&&H!==this.timeline.totalDuration()&&QQ(this,this._dur*this.timeline._tDur/H,0,1),this}var X=this._targets,G=K?R9(K):X,U=this._ptLookup,Y=this._pt,N,q,E,F,O,R,M;if((!W||W==="all")&&pF(X,G))return W==="all"&&(this._pt=0),$$(this);if(N=this._op=this._op||[],W!=="all"){if(Q7(W))O={},b7(W,function(L){return O[L]=1}),W=O;W=ND(X,W)}M=X.length;while(M--)if(~G.indexOf(X[M])){if(q=U[M],W==="all")N[M]=W,F=q,E={};else E=N[M]=N[M]||{},F=W;for(O in F){if(R=q&&q[O],R){if(!("kill"in R.d)||R.d.kill(O)===!0)N$(this,R,"_pt");delete q[O]}if(E!=="all")E[O]=1}}return this._initted&&!this._pt&&Y&&$$(this),this},Q.to=function(K,W){return new Q(K,W,arguments[2])},Q.from=function(K,W){return W$(1,arguments)},Q.delayedCall=function(K,W,H,X){return new Q(W,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:K,onComplete:W,onReverseComplete:W,onCompleteParams:H,onReverseCompleteParams:H,callbackScope:X})},Q.fromTo=function(K,W,H){return W$(2,arguments)},Q.set=function(K,W){return W.duration=0,W.repeatDelay||(W.repeat=0),new Q(K,W)},Q.killTweensOf=function(K,W,H){return v8.killTweensOf(K,W,H)},Q}(q$);s7(c8.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});b7("staggerTo,staggerFrom,staggerFromTo",function(J){c8[J]=function(){var Q=new V7,$=aH.call(arguments,0);return $.splice(J==="staggerFromTo"?5:4,0,0),Q[J].apply(Q,$)}});var M1=function(Q,$,Z){return Q[$]=Z},YU=function(Q,$,Z){return Q[$](Z)},MD=function(Q,$,Z,K){return Q[$](K.fp,Z)},FD=function(Q,$,Z){return Q.setAttribute($,Z)},$K=function(Q,$){return d8(Q[$])?YU:tZ(Q[$])&&Q.setAttribute?FD:M1},qU=function(Q,$){return $.set($.t,$.p,Math.round(($.s+$.c*Q)*1e6)/1e6,$)},DD=function(Q,$){return $.set($.t,$.p,!!($.s+$.c*Q),$)},F1=function(Q,$){var Z=$._pt,K="";if(!Q&&$.b)K=$.b;else if(Q===1&&$.e)K=$.e;else{while(Z)K=Z.p+(Z.m?Z.m(Z.s+Z.c*Q):Math.round((Z.s+Z.c*Q)*1e4)/1e4)+K,Z=Z._next;K+=$.c}$.set($.t,$.p,K,$)},D1=function(Q,$){var Z=$._pt;while(Z)Z.r(Q,Z.d),Z=Z._next},OD=function(Q,$,Z,K){var W=this._pt,H;while(W)H=W._next,W.p===K&&W.modifier(Q,$,Z),W=H},LD=function(Q){var $=this._pt,Z,K;while($){if(K=$._next,$.p===Q&&!$.op||$.op===Q)N$(this,$,"_pt");else if(!$.dep)Z=1;$=K}return!Z},BD=function(Q,$,Z,K){K.mSet(Q,$,K.m.call(K.tween,Z,K.mt),K)},O1=function(Q){var $=Q._pt,Z,K,W,H;while($){Z=$._next,K=W;while(K&&K.pr>$.pr)K=K._next;if($._prev=K?K._prev:H)$._prev._next=$;else W=$;if($._next=K)K._prev=$;else H=$;$=Z}Q._pt=W},y7=function(){function J($,Z,K,W,H,X,G,U,Y){if(this.t=Z,this.s=W,this.c=H,this.p=K,this.r=X||qU,this.d=G||this,this.set=U||M1,this.pr=Y||0,this._next=$,$)$._prev=this}var Q=J.prototype;return Q.modifier=function(Z,K,W){this.mSet=this.mSet||this.set,this.set=BD,this.m=Z,this.mt=W,this.tween=K},J}();b7(H1+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(J){return W1[J]=1});J9.TweenMax=J9.TweenLite=c8;J9.TimelineLite=J9.TimelineMax=V7;v8=new V7({sortChildren:!1,defaults:X$,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});n7.stringFilter=Y1;var XJ=[],lZ={},zD=[],hG=0,VD=0,lH=function(Q){return(lZ[Q]||zD).map(function($){return $()})},E$=function(){var Q=Date.now(),$=[];if(Q-hG>2)lH("matchMediaInit"),XJ.forEach(function(Z){var{queries:K,conditions:W}=Z,H,X,G,U;for(X in K)if(H=_9.matchMedia(K[X]).matches,H&&(G=1),H!==W[X])W[X]=H,U=1;if(U)Z.revert(),G&&$.push(Z)}),lH("matchMediaRevert"),$.forEach(function(Z){return Z.onMatch(Z,function(K){return Z.add(null,K)})}),hG=Q,lH("matchMedia")},EU=function(){function J($,Z){this.selector=Z&&rH(Z),this.data=[],this._r=[],this.isReverted=!1,this.id=VD++,$&&this.add($)}var Q=J.prototype;return Q.add=function(Z,K,W){if(d8(Z))W=K,K=Z,Z=d8;var H=this,X=function(){var U=b8,Y=H.selector,N;return U&&U!==H&&U.data.push(H),W&&(H.selector=rH(W)),b8=H,N=K.apply(H,arguments),d8(N)&&H._r.push(N),b8=U,H.selector=Y,H.isReverted=!1,N};return H.last=X,Z===d8?X(H,function(G){return H.add(null,G)}):Z?H[Z]=X:X},Q.ignore=function(Z){var K=b8;b8=null,Z(this),b8=K},Q.getTweens=function(){var Z=[];return this.data.forEach(function(K){return K instanceof J?Z.push.apply(Z,K.getTweens()):K instanceof c8&&!(K.parent&&K.parent.data==="nested")&&Z.push(K)}),Z},Q.clear=function(){this._r.length=this.data.length=0},Q.kill=function(Z,K){var W=this;if(Z)(function(){var X=W.getTweens(),G=W.data.length,U;while(G--)if(U=W.data[G],U.data==="isFlip")U.revert(),U.getChildren(!0,!0,!1).forEach(function(Y){return X.splice(X.indexOf(Y),1)});X.map(function(Y){return{g:Y._dur||Y._delay||Y._sat&&!Y._sat.vars.immediateRender?Y.globalTime(0):-1/0,t:Y}}).sort(function(Y,N){return N.g-Y.g||-1/0}).forEach(function(Y){return Y.t.revert(Z)}),G=W.data.length;while(G--)if(U=W.data[G],U instanceof V7){if(U.data!=="nested")U.scrollTrigger&&U.scrollTrigger.revert(),U.kill()}else!(U instanceof c8)&&U.revert&&U.revert(Z);W._r.forEach(function(Y){return Y(Z,W)}),W.isReverted=!0})();else this.data.forEach(function(X){return X.kill&&X.kill()});if(this.clear(),K){var H=XJ.length;while(H--)XJ[H].id===this.id&&XJ.splice(H,1);this._mqs&&this._mqs.forEach(function(X){return X.removeListener?X.removeListener(E$):X.removeEventListener("change",E$)}),this._mqs=null}},Q.revert=function(Z){this.kill(Z||{})},J}(),kD=function(){function J($){this.contexts=[],this.scope=$,b8&&b8.data.push(this)}var Q=J.prototype;return Q.add=function(Z,K,W){y9(Z)||(Z={matches:Z});var H=new EU(0,W||this.scope),X=H.conditions={},G,U,Y;b8&&!H.selector&&(H.selector=b8.selector),this.contexts.push(H),K=H.add("onMatch",K),H.queries=Z;for(U in Z)if(U==="all")Y=1;else if(G=_9.matchMedia(Z[U]),G)XJ.indexOf(H)<0&&XJ.push(H),(X[U]=G.matches)&&(Y=1),G.addListener?G.addListener(E$):G.addEventListener("change",E$),(H._mqs||(H._mqs=[])).push(G);return Y&&K(H,function(N){return H.add(null,N)}),this},Q.revert=function(Z){this.kill(Z||{})},Q.kill=function(Z){this.contexts.forEach(function(K){return K.kill(Z,!0)})},J}(),rZ={registerPlugin:function(){for(var Q=arguments.length,$=Array(Q),Z=0;Z<Q;Z++)$[Z]=arguments[Z];$.forEach(function(K){return WU(K)})},timeline:function(Q){return new V7(Q)},getTweensOf:function(Q,$){return v8.getTweensOf(Q,$)},getProperty:function(Q,$,Z,K){Q7(Q)&&(Q=R9(Q)[0]);var W=V6(Q||{}).get,H=Z?nG:cG;return Z==="native"&&(Z=""),!Q?Q:!$?function(X,G,U){return H((u7[X]&&u7[X].get||W)(Q,X,G,U))}:H((u7[$]&&u7[$].get||W)(Q,$,Z,K))},quickSetter:function(Q,$,Z){if(Q=R9(Q),Q.length>1){var K=Q.map(function(Y){return I7.quickSetter(Y,$,Z)}),W=K.length;return function(Y){var N=W;while(N--)K[N](Y)}}Q=Q[0]||{};var H=u7[$],X=V6(Q),G=X.harness&&(X.harness.aliases||{})[$]||$,U=H?function(Y){var N=new H;tJ._pt=0,N.init(Q,Z?Y+Z:Y,tJ,0,[Q]),N.render(1,N),tJ._pt&&D1(1,tJ)}:X.set(Q,G);return H?U:function(Y){return U(Q,G,Z?Y+Z:Y,X,1)}},quickTo:function(Q,$,Z){var K,W=I7.to(Q,s7((K={},K[$]="+=0.1",K.paused=!0,K.stagger=0,K),Z||{})),H=function(G,U,Y){return W.resetTo($,G,U,Y)};return H.tween=W,H},isTweening:function(Q){return v8.getTweensOf(Q,!0).length>0},defaults:function(Q){return Q&&Q.ease&&(Q.ease=HJ(Q.ease,X$.ease)),jG(X$,Q||{})},config:function(Q){return jG(n7,Q||{})},registerEffect:function(Q){var{name:$,effect:Z,plugins:K,defaults:W,extendTimeline:H}=Q;if((K||"").split(",").forEach(function(X){return X&&!u7[X]&&!J9[X]&&G$($+" effect requires "+X+" plugin.")}),mH[$]=function(X,G,U){return Z(R9(X),s7(G||{},W),U)},H)V7.prototype[$]=function(X,G,U){return this.add(mH[$](X,y9(G)?G:(U=G)&&{},this),U)}},registerEase:function(Q,$){N8[Q]=HJ($)},parseEase:function(Q,$){return arguments.length?HJ(Q,$):N8},getById:function(Q){return v8.getById(Q)},exportRoot:function(Q,$){if(Q===void 0)Q={};var Z=new V7(Q),K,W;Z.smoothChildTiming=c7(Q.smoothChildTiming),v8.remove(Z),Z._dp=0,Z._time=Z._tTime=v8._time,K=v8._first;while(K){if(W=K._next,$||!(!K._dur&&K instanceof c8&&K.vars.onComplete===K._targets[0]))b9(Z,K,K._start-K._delay);K=W}return b9(v8,Z,0),Z},context:function(Q,$){return Q?new EU(Q,$):b8},matchMedia:function(Q){return new kD(Q)},matchMediaRefresh:function(){return XJ.forEach(function(Q){var $=Q.conditions,Z,K;for(K in $)if($[K])$[K]=!1,Z=1;Z&&Q.revert()})||E$()},addEventListener:function(Q,$){var Z=lZ[Q]||(lZ[Q]=[]);~Z.indexOf($)||Z.push($)},removeEventListener:function(Q,$){var Z=lZ[Q],K=Z&&Z.indexOf($);K>=0&&Z.splice(K,1)},utils:{wrap:JD,wrapYoyo:QD,distribute:eG,random:QU,snap:JU,normalize:eF,getUnit:N7,clamp:iF,splitColor:HU,toArray:R9,selector:rH,mapRange:ZU,pipe:rF,unitize:tF,interpolate:$D,shuffle:tG},install:dG,effects:mH,ticker:l7,updateRoot:V7.updateRoot,plugins:u7,globalTimeline:v8,core:{PropTween:y7,globals:pG,Tween:c8,Timeline:V7,Animation:q$,getCache:V6,_removeLinkedListItem:N$,reverting:function(){return E7},context:function(Q){if(Q&&b8)b8.data.push(Q),Q._ctx=b8;return b8},suppressOverwrites:function(Q){return J1=Q}}};b7("to,from,fromTo,delayedCall,set,killTweensOf",function(J){return rZ[J]=c8[J]});l7.add(V7.updateRoot);tJ=rZ.to({},{duration:0});var ID=function(Q,$){var Z=Q._pt;while(Z&&Z.p!==$&&Z.op!==$&&Z.fp!==$)Z=Z._next;return Z},CD=function(Q,$){var Z=Q._targets,K,W,H;for(K in $){W=Z.length;while(W--)if(H=Q._ptLookup[W][K],H&&(H=H.d)){if(H._pt)H=ID(H,K);H&&H.modifier&&H.modifier($[K],Q,Z[W],K)}}},cH=function(Q,$){return{name:Q,headless:1,rawVars:1,init:function(K,W,H){H._onInit=function(X){var G,U;if(Q7(W))G={},b7(W,function(Y){return G[Y]=1}),W=G;if($){G={};for(U in W)G[U]=$(W[U]);W=G}CD(X,W)}}}},I7=rZ.registerPlugin({name:"attr",init:function(Q,$,Z,K,W){var H,X,G;this.tween=Z;for(H in $)G=Q.getAttribute(H)||"",X=this.add(Q,"setAttribute",(G||0)+"",$[H],K,W,0,0,H),X.op=H,X.b=G,this._props.push(H)},render:function(Q,$){var Z=$._pt;while(Z)E7?Z.set(Z.t,Z.p,Z.b,Z):Z.r(Q,Z.d),Z=Z._next}},{name:"endArray",headless:1,init:function(Q,$){var Z=$.length;while(Z--)this.add(Q,Z,Q[Z]||0,$[Z],0,0,0,0,0,1)}},cH("roundProps",tH),cH("modifiers"),cH("snap",JU))||rZ;c8.version=V7.version=I7.version="3.15.1";mG=1;Q1()&&$Q();var{Power0:AD,Power1:PD,Power2:wD,Power3:TD,Power4:SD,Linear:jD,Quad:_D,Cubic:bD,Quart:yD,Quint:xD,Strong:hD,Elastic:fD,Back:vD,SteppedEase:gD,Bounce:mD,Sine:dD,Expo:pD,Circ:uD}=N8;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var NU,C6,WQ,I1,RJ,lD,RU,C1,cD=function(){return typeof window<"u"},Z6={},NJ=180/Math.PI,HQ=Math.PI/180,KQ=Math.atan2,MU=1e8,A1=/([A-Z])/g,nD=/(left|right|width|margin|padding|x)/i,sD=/[\s,\(]\S/,x9={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},B1=function(Q,$){return $.set($.t,$.p,Math.round(($.s+$.c*Q)*1e4)/1e4+$.u,$)},oD=function(Q,$){return $.set($.t,$.p,Q===1?$.e:Math.round(($.s+$.c*Q)*1e4)/1e4+$.u,$)},iD=function(Q,$){return $.set($.t,$.p,Q?Math.round(($.s+$.c*Q)*1e4)/1e4+$.u:$.b,$)},aD=function(Q,$){return $.set($.t,$.p,Q===1?$.e:Q?Math.round(($.s+$.c*Q)*1e4)/1e4+$.u:$.b,$)},rD=function(Q,$){var Z=$.s+$.c*Q;$.set($.t,$.p,~~(Z+(Z<0?-0.5:0.5))+$.u,$)},kU=function(Q,$){return $.set($.t,$.p,Q?$.e:$.b,$)},IU=function(Q,$){return $.set($.t,$.p,Q!==1?$.b:$.e,$)},tD=function(Q,$,Z){return Q.style[$]=Z},eD=function(Q,$,Z){return Q.style.setProperty($,Z)},JO=function(Q,$,Z){return Q._gsap[$]=Z},QO=function(Q,$,Z){return Q._gsap.scaleX=Q._gsap.scaleY=Z},$O=function(Q,$,Z,K,W){var H=Q._gsap;H.scaleX=H.scaleY=Z,H.renderTransform(W,H)},ZO=function(Q,$,Z,K,W){var H=Q._gsap;H[$]=Z,H.renderTransform(W,H)},g8="transform",o7=g8+"Origin",KO=function J(Q,$){var Z=this,K=this.target,W=K.style,H=K._gsap;if(Q in Z6&&W){if(this.tfm=this.tfm||{},Q!=="transform")Q=x9[Q]||Q,~Q.indexOf(",")?Q.split(",").forEach(function(X){return Z.tfm[X]=$6(K,X)}):this.tfm[Q]=H.x?H[Q]:$6(K,Q),Q===o7&&(this.tfm.zOrigin=H.zOrigin);else return x9.transform.split(",").forEach(function(X){return J.call(Z,X,$)});if(this.props.indexOf(g8)>=0)return;if(H.svg)this.svgo=K.getAttribute("data-svg-origin"),this.props.push(o7,$,"");Q=g8}(W||$)&&this.props.push(Q,$,W[Q])},CU=function(Q){if(Q.translate)Q.removeProperty("translate"),Q.removeProperty("scale"),Q.removeProperty("rotate")},WO=function(){var Q=this.props,$=this.target,Z=$.style,K=$._gsap,W,H;for(W=0;W<Q.length;W+=3)if(!Q[W+1])Q[W+2]?Z[Q[W]]=Q[W+2]:Z.removeProperty(Q[W].substr(0,2)==="--"?Q[W]:Q[W].replace(A1,"-$1").toLowerCase());else if(Q[W+1]===2)$[Q[W]](Q[W+2]);else $[Q[W]]=Q[W+2];if(this.tfm){for(H in this.tfm)K[H]=this.tfm[H];if(K.svg)K.renderTransform(),$.setAttribute("data-svg-origin",this.svgo||"");if(W=C1(),(!W||!W.isStart)&&!Z[g8]){if(CU(Z),K.zOrigin&&Z[o7])Z[o7]+=" "+K.zOrigin+"px",K.zOrigin=0,K.renderTransform();K.uncache=1}}},AU=function(Q,$){var Z={target:Q,props:[],revert:WO,save:KO};return Q._gsap||I7.core.getCache(Q),$&&Q.style&&Q.nodeType&&$.split(",").forEach(function(K){return Z.save(K)}),Z},PU,z1=function(Q,$){var Z=C6.createElementNS?C6.createElementNS(($||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),Q):C6.createElement(Q);return Z&&Z.style?Z:C6.createElement(Q)},Q9=function J(Q,$,Z){var K=getComputedStyle(Q);return K[$]||K.getPropertyValue($.replace(A1,"-$1").toLowerCase())||K.getPropertyValue($)||!Z&&J(Q,XQ($)||$,1)||""},FU="O,Moz,ms,Ms,Webkit".split(","),XQ=function(Q,$,Z){var K=$||RJ,W=K.style,H=5;if(Q in W&&!Z)return Q;Q=Q.charAt(0).toUpperCase()+Q.substr(1);while(H--&&!(FU[H]+Q in W));return H<0?null:(H===3?"ms":H>=0?FU[H]:"")+Q},V1=function(){if(cD()&&window.document)NU=window,C6=NU.document,WQ=C6.documentElement,RJ=z1("div")||{style:{}},lD=z1("div"),g8=XQ(g8),o7=g8+"Origin",RJ.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",PU=!!XQ("perspective"),C1=I7.core.reverting,I1=1},DU=function(Q){var $=Q.ownerSVGElement,Z=z1("svg",$&&$.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),K=Q.cloneNode(!0),W;K.style.display="block",Z.appendChild(K),WQ.appendChild(Z);try{W=K.getBBox()}catch(H){}return Z.removeChild(K),WQ.removeChild(Z),W},OU=function(Q,$){var Z=$.length;while(Z--)if(Q.hasAttribute($[Z]))return Q.getAttribute($[Z])},wU=function(Q){var $,Z;try{$=Q.getBBox()}catch(K){$=DU(Q),Z=1}return $&&($.width||$.height)||Z||($=DU(Q)),$&&!$.width&&!$.x&&!$.y?{x:+OU(Q,["x","cx","x1"])||0,y:+OU(Q,["y","cy","y1"])||0,width:0,height:0}:$},TU=function(Q){return!!(Q.getCTM&&(!Q.parentNode||Q.ownerSVGElement)&&wU(Q))},P6=function(Q,$){if($){var Z=Q.style,K;if($ in Z6&&$!==o7)$=g8;if(Z.removeProperty){if(K=$.substr(0,2),K==="ms"||$.substr(0,6)==="webkit")$="-"+$;Z.removeProperty(K==="--"?$:$.replace(A1,"-$1").toLowerCase())}else Z.removeAttribute($)}},A6=function(Q,$,Z,K,W,H){var X=new y7(Q._pt,$,Z,0,1,H?IU:kU);return Q._pt=X,X.b=K,X.e=W,Q._props.push(Z),X},LU={deg:1,rad:1,turn:1},HO={grid:1,flex:1},w6=function J(Q,$,Z,K){var W=parseFloat(Z)||0,H=(Z+"").trim().substr((W+"").length)||"px",X=RJ.style,G=nD.test($),U=Q.tagName.toLowerCase()==="svg",Y=(U?"client":"offset")+(G?"Width":"Height"),N=100,q=K==="px",E=K==="%",F,O,R,M;if(K===H||!W||LU[K]||LU[H])return W;if(H!=="px"&&!q&&(W=J(Q,$,Z,"px")),M=Q.getCTM&&TU(Q),(E||H==="%")&&(Z6[$]||~$.indexOf("adius")))return F=M?Q.getBBox()[G?"width":"height"]:Q[Y],p8(E?W/F*N:W/100*F);if(X[G?"width":"height"]=N+(q?H:K),O=K!=="rem"&&~$.indexOf("adius")||K==="em"&&Q.appendChild&&!U?Q:Q.parentNode,M)O=(Q.ownerSVGElement||{}).parentNode;if(!O||O===C6||!O.appendChild)O=C6.body;if(R=O._gsap,R&&E&&R.width&&G&&R.time===l7.time&&!R.uncache)return p8(W/R.width*N);else{if(E&&($==="height"||$==="width")){var L=Q.style[$];Q.style[$]=N+K,F=Q[Y],L?Q.style[$]=L:P6(Q,$)}else(E||H==="%")&&!HO[Q9(O,"display")]&&(X.position=Q9(Q,"position")),O===Q&&(X.position="static"),O.appendChild(RJ),F=RJ[Y],O.removeChild(RJ),X.position="absolute";if(G&&E)R=V6(O),R.time=l7.time,R.width=O[Y]}return p8(q?F*W/N:F&&W?N/F*W:0)},$6=function(Q,$,Z,K){var W;if(I1||V1(),$ in x9&&$!=="transform"){if($=x9[$],~$.indexOf(","))$=$.split(",")[0]}if(Z6[$]&&$!=="transform")W=D$(Q,K),W=$!=="transformOrigin"?W[$]:W.svg?W.origin:KK(Q9(Q,o7))+" "+W.zOrigin+"px";else if(W=Q.style[$],!W||W==="auto"||K||~(W+"").indexOf("calc("))W=ZK[$]&&ZK[$](Q,$,Z)||Q9(Q,$)||G1(Q,$)||($==="opacity"?1:0);return Z&&!~(W+"").trim().indexOf(" ")?w6(Q,$,W,Z)+Z:W},XO=function(Q,$,Z,K){if(!Z||Z==="none"){var W=XQ($,Q,1),H=W&&Q9(Q,W,1);if(H&&H!==Z)$=W,Z=H;else if($==="borderColor")Z=Q9(Q,"borderTopColor")}var X=new y7(this._pt,Q.style,$,0,1,F1),G=0,U=0,Y,N,q,E,F,O,R,M,L,z,B,k;if(X.b=Z,X.e=K,Z+="",K+="",K.substring(0,6)==="var(--")K=Q9(Q,K.substring(4,K.indexOf(")")));if(K==="auto")O=Q.style[$],Q.style[$]=K,K=Q9(Q,$)||K,O?Q.style[$]=O:P6(Q,$);if(Y=[Z,K],Y1(Y),Z=Y[0],K=Y[1],q=Z.match(GJ)||[],k=K.match(GJ)||[],k.length){while(N=GJ.exec(K)){if(R=N[0],L=K.substring(G,N.index),F)F=(F+1)%5;else if(L.substr(-5)==="rgba("||L.substr(-5)==="hsla(")F=1;if(R!==(O=q[U++]||"")){if(E=parseFloat(O)||0,B=O.substr((E+"").length),R.charAt(1)==="="&&(R=UJ(E,R)+B),M=parseFloat(R),z=R.substr((M+"").length),G=GJ.lastIndex-z.length,!z){if(z=z||n7.units[$]||B,G===K.length)K+=z,X.e+=z}if(B!==z)E=w6(Q,$,O,z)||0;X._pt={_next:X._pt,p:L||U===1?L:",",s:E,c:M-E,m:F&&F<4||$==="zIndex"?Math.round:0}}}X.c=G<K.length?K.substring(G,K.length):""}else X.r=$==="display"&&K==="none"?IU:kU;return Z1.test(K)&&(X.e=0),this._pt=X,X},BU={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},GO=function(Q){var $=Q.split(" "),Z=$[0],K=$[1]||"50%";if(Z==="top"||Z==="bottom"||K==="left"||K==="right")Q=Z,Z=K,K=Q;return $[0]=BU[Z]||Z,$[1]=BU[K]||K,$.join(" ")},UO=function(Q,$){if($.tween&&$.tween._time===$.tween._dur){var Z=$.t,K=Z.style,W=$.u,H=Z._gsap,X,G,U;if(W==="all"||W===!0)K.cssText="",G=1;else{W=W.split(","),U=W.length;while(--U>-1){if(X=W[U],Z6[X])G=1,X=X==="transformOrigin"?o7:g8;P6(Z,X)}}if(G){if(P6(Z,g8),H)H.svg&&Z.removeAttribute("transform"),K.scale=K.rotate=K.translate="none",D$(Z,1),H.uncache=1,CU(K)}}},ZK={clearProps:function(Q,$,Z,K,W){if(W.data!=="isFromStart"){var H=Q._pt=new y7(Q._pt,$,Z,0,0,UO);return H.u=K,H.pr=-10,H.tween=W,Q._props.push(Z),1}}},F$=[1,0,0,1,0,0],SU={},jU=function(Q){return Q==="matrix(1, 0, 0, 1, 0, 0)"||Q==="none"||!Q},zU=function(Q){var $=Q9(Q,g8);return jU($)?F$:$.substr(7).match($1).map(p8)},P1=function(Q,$){var Z=Q._gsap||V6(Q),K=Q.style,W=zU(Q),H,X,G,U;if(Z.svg&&Q.getAttribute("transform"))return G=Q.transform.baseVal.consolidate().matrix,W=[G.a,G.b,G.c,G.d,G.e,G.f],W.join(",")==="1,0,0,1,0,0"?F$:W;else if(W===F$&&!Q.offsetParent&&Q!==WQ&&!Z.svg){if(G=K.display,K.display="block",H=Q.parentNode,!H||!Q.offsetParent&&!Q.getBoundingClientRect().width)U=1,X=Q.nextElementSibling,WQ.appendChild(Q);if(W=zU(Q),G?K.display=G:P6(Q,"display"),U)X?H.insertBefore(Q,X):H?H.appendChild(Q):WQ.removeChild(Q)}return $&&W.length>6?[W[0],W[1],W[4],W[5],W[12],W[13]]:W},k1=function(Q,$,Z,K,W,H){var X=Q._gsap,G=W||P1(Q,!0),U=X.xOrigin||0,Y=X.yOrigin||0,N=X.xOffset||0,q=X.yOffset||0,E=G[0],F=G[1],O=G[2],R=G[3],M=G[4],L=G[5],z=$.split(" "),B=parseFloat(z[0])||0,k=parseFloat(z[1])||0,A,D,V,P;if(!Z)A=wU(Q),B=A.x+(~z[0].indexOf("%")?B/100*A.width:B),k=A.y+(~(z[1]||z[0]).indexOf("%")?k/100*A.height:k);else if(G!==F$&&(D=E*R-F*O))V=B*(R/D)+k*(-O/D)+(O*L-R*M)/D,P=B*(-F/D)+k*(E/D)-(E*L-F*M)/D,B=V,k=P;if(K||K!==!1&&X.smooth)M=B-U,L=k-Y,X.xOffset=N+(M*E+L*O)-M,X.yOffset=q+(M*F+L*R)-L;else X.xOffset=X.yOffset=0;if(X.xOrigin=B,X.yOrigin=k,X.smooth=!!K,X.origin=$,X.originIsAbsolute=!!Z,Q.style[o7]="0px 0px",H)A6(H,X,"xOrigin",U,B),A6(H,X,"yOrigin",Y,k),A6(H,X,"xOffset",N,X.xOffset),A6(H,X,"yOffset",q,X.yOffset);Q.setAttribute("data-svg-origin",B+" "+k)},D$=function(Q,$){var Z=Q._gsap||new q1(Q);if("x"in Z&&!$&&!Z.uncache)return Z;var K=Q.style,W=Z.scaleX<0,H="px",X="deg",G=getComputedStyle(Q),U=Q9(Q,o7)||"0",Y,N,q,E,F,O,R,M,L,z,B,k,A,D,V,P,S,_,y,o,j,l,n,h,$0,c,T,Z0,z0,t,W0,V0;if(Y=N=q=O=R=M=L=z=B=0,E=F=1,Z.svg=!!(Q.getCTM&&TU(Q)),G.translate){if(G.translate!=="none"||G.scale!=="none"||G.rotate!=="none")K[g8]=(G.translate!=="none"?"translate3d("+(G.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(G.rotate!=="none"?"rotate("+G.rotate+") ":"")+(G.scale!=="none"?"scale("+G.scale.split(" ").join(",")+") ":"")+(G[g8]!=="none"?G[g8]:"");K.scale=K.rotate=K.translate="none"}if(D=P1(Q,Z.svg),Z.svg){if(Z.uncache)$0=Q.getBBox(),U=Z.xOrigin-$0.x+"px "+(Z.yOrigin-$0.y)+"px",h="";else h=!$&&Q.getAttribute("data-svg-origin");k1(Q,h||U,!!h||Z.originIsAbsolute,Z.smooth!==!1,D)}if(k=Z.xOrigin||0,A=Z.yOrigin||0,D!==F$){if(_=D[0],y=D[1],o=D[2],j=D[3],Y=l=D[4],N=n=D[5],D.length===6){if(E=Math.sqrt(_*_+y*y),F=Math.sqrt(j*j+o*o),O=_||y?KQ(y,_)*NJ:0,L=o||j?KQ(o,j)*NJ+O:0,L&&(F*=Math.abs(Math.cos(L*HQ))),Z.svg)Y-=k-(k*_+A*o),N-=A-(k*y+A*j)}else{if(V0=D[6],t=D[7],T=D[8],Z0=D[9],z0=D[10],W0=D[11],Y=D[12],N=D[13],q=D[14],V=KQ(V0,z0),R=V*NJ,V)P=Math.cos(-V),S=Math.sin(-V),h=l*P+T*S,$0=n*P+Z0*S,c=V0*P+z0*S,T=l*-S+T*P,Z0=n*-S+Z0*P,z0=V0*-S+z0*P,W0=t*-S+W0*P,l=h,n=$0,V0=c;if(V=KQ(-o,z0),M=V*NJ,V)P=Math.cos(-V),S=Math.sin(-V),h=_*P-T*S,$0=y*P-Z0*S,c=o*P-z0*S,W0=j*S+W0*P,_=h,y=$0,o=c;if(V=KQ(y,_),O=V*NJ,V)P=Math.cos(V),S=Math.sin(V),h=_*P+y*S,$0=l*P+n*S,y=y*P-_*S,n=n*P-l*S,_=h,l=$0;if(R&&Math.abs(R)+Math.abs(O)>359.9)R=O=0,M=180-M;E=p8(Math.sqrt(_*_+y*y+o*o)),F=p8(Math.sqrt(n*n+V0*V0)),V=KQ(l,n),L=Math.abs(V)>0.0002?V*NJ:0,B=W0?1/(W0<0?-W0:W0):0}if(Z.svg)h=Q.getAttribute("transform"),Z.forceCSS=Q.setAttribute("transform","")||!jU(Q9(Q,g8)),h&&Q.setAttribute("transform",h)}if(Math.abs(L)>90&&Math.abs(L)<270)if(W)E*=-1,L+=O<=0?180:-180,O+=O<=0?180:-180;else F*=-1,L+=L<=0?180:-180;if($=$||Z.uncache,Z.x=Y-((Z.xPercent=Y&&(!$&&Z.xPercent||(Math.round(Q.offsetWidth/2)===Math.round(-Y)?-50:0)))?Q.offsetWidth*Z.xPercent/100:0)+H,Z.y=N-((Z.yPercent=N&&(!$&&Z.yPercent||(Math.round(Q.offsetHeight/2)===Math.round(-N)?-50:0)))?Q.offsetHeight*Z.yPercent/100:0)+H,Z.z=q+H,Z.scaleX=p8(E),Z.scaleY=p8(F),Z.rotation=p8(O)+X,Z.rotationX=p8(R)+X,Z.rotationY=p8(M)+X,Z.skewX=L+X,Z.skewY=z+X,Z.transformPerspective=B+H,Z.zOrigin=parseFloat(U.split(" ")[2])||!$&&Z.zOrigin||0)K[o7]=KK(U);return Z.xOffset=Z.yOffset=0,Z.force3D=n7.force3D,Z.renderTransform=Z.svg?qO:PU?_U:YO,Z.uncache=0,Z},KK=function(Q){return(Q=Q.split(" "))[0]+" "+Q[1]},L1=function(Q,$,Z){var K=N7($);return p8(parseFloat($)+parseFloat(w6(Q,"x",Z+"px",K)))+K},YO=function(Q,$){$.z="0px",$.rotationY=$.rotationX="0deg",$.force3D=0,_U(Q,$)},qJ="0deg",M$="0px",EJ=") ",_U=function(Q,$){var Z=$||this,K=Z.xPercent,W=Z.yPercent,H=Z.x,X=Z.y,G=Z.z,U=Z.rotation,Y=Z.rotationY,N=Z.rotationX,q=Z.skewX,E=Z.skewY,F=Z.scaleX,O=Z.scaleY,R=Z.transformPerspective,M=Z.force3D,L=Z.target,z=Z.zOrigin,B="",k=M==="auto"&&Q&&Q!==1||M===!0;if(z&&(N!==qJ||Y!==qJ)){var A=parseFloat(Y)*HQ,D=Math.sin(A),V=Math.cos(A),P;A=parseFloat(N)*HQ,P=Math.cos(A),H=L1(L,H,D*P*-z),X=L1(L,X,-Math.sin(A)*-z),G=L1(L,G,V*P*-z+z)}if(R!==M$)B+="perspective("+R+EJ;if(K||W)B+="translate("+K+"%, "+W+"%) ";if(k||H!==M$||X!==M$||G!==M$)B+=G!==M$||k?"translate3d("+H+", "+X+", "+G+") ":"translate("+H+", "+X+EJ;if(U!==qJ)B+="rotate("+U+EJ;if(Y!==qJ)B+="rotateY("+Y+EJ;if(N!==qJ)B+="rotateX("+N+EJ;if(q!==qJ||E!==qJ)B+="skew("+q+", "+E+EJ;if(F!==1||O!==1)B+="scale("+F+", "+O+EJ;L.style[g8]=B||"translate(0, 0)"},qO=function(Q,$){var Z=$||this,K=Z.xPercent,W=Z.yPercent,H=Z.x,X=Z.y,G=Z.rotation,U=Z.skewX,Y=Z.skewY,N=Z.scaleX,q=Z.scaleY,E=Z.target,F=Z.xOrigin,O=Z.yOrigin,R=Z.xOffset,M=Z.yOffset,L=Z.forceCSS,z=parseFloat(H),B=parseFloat(X),k,A,D,V,P;if(G=parseFloat(G),U=parseFloat(U),Y=parseFloat(Y),Y)Y=parseFloat(Y),U+=Y,G+=Y;if(G||U){if(G*=HQ,U*=HQ,k=Math.cos(G)*N,A=Math.sin(G)*N,D=Math.sin(G-U)*-q,V=Math.cos(G-U)*q,U){if(Y*=HQ,P=Math.tan(U-Y),P=Math.sqrt(1+P*P),D*=P,V*=P,Y)P=Math.tan(Y),P=Math.sqrt(1+P*P),k*=P,A*=P}k=p8(k),A=p8(A),D=p8(D),V=p8(V)}else k=N,V=q,A=D=0;if(z&&!~(H+"").indexOf("px")||B&&!~(X+"").indexOf("px"))z=w6(E,"x",H,"px"),B=w6(E,"y",X,"px");if(F||O||R||M)z=p8(z+F-(F*k+O*D)+R),B=p8(B+O-(F*A+O*V)+M);if(K||W)P=E.getBBox(),z=p8(z+K/100*P.width),B=p8(B+W/100*P.height);P="matrix("+k+","+A+","+D+","+V+","+z+","+B+")",E.setAttribute("transform",P),L&&(E.style[g8]=P)},EO=function(Q,$,Z,K,W){var H=360,X=Q7(W),G=parseFloat(W)*(X&&~W.indexOf("rad")?NJ:1),U=G-K,Y=K+U+"deg",N,q;if(X){if(N=W.split("_")[1],N==="short"){if(U%=H,U!==U%(H/2))U+=U<0?H:-H}if(N==="cw"&&U<0)U=(U+H*MU)%H-~~(U/H)*H;else if(N==="ccw"&&U>0)U=(U-H*MU)%H-~~(U/H)*H}return Q._pt=q=new y7(Q._pt,$,Z,K,U,oD),q.e=Y,q.u="deg",Q._props.push(Z),q},VU=function(Q,$){for(var Z in $)Q[Z]=$[Z];return Q},NO=function(Q,$,Z){var K=VU({},Z._gsap),W="perspective,force3D,transformOrigin,svgOrigin",H=Z.style,X,G,U,Y,N,q,E,F;if(K.svg)U=Z.getAttribute("transform"),Z.setAttribute("transform",""),H[g8]=$,X=D$(Z,1),P6(Z,g8),Z.setAttribute("transform",U);else U=getComputedStyle(Z)[g8],H[g8]=$,X=D$(Z,1),H[g8]=U;for(G in Z6)if(U=K[G],Y=X[G],U!==Y&&W.indexOf(G)<0)E=N7(U),F=N7(Y),N=E!==F?w6(Z,G,U,F):parseFloat(U),q=parseFloat(Y),Q._pt=new y7(Q._pt,X,G,N,q-N,B1),Q._pt.u=F||0,Q._props.push(G);VU(X,K)};b7("padding,margin,Width,Radius",function(J,Q){var $="Top",Z="Right",K="Bottom",W="Left",H=(Q<3?[$,Z,K,W]:[$+W,$+Z,K+Z,K+W]).map(function(X){return Q<2?J+X:"border"+X+J});ZK[Q>1?"border"+J:J]=function(X,G,U,Y,N){var q,E;if(arguments.length<4)return q=H.map(function(F){return $6(X,F,U)}),E=q.join(" "),E.split(q[0]).length===5?q[0]:E;q=(Y+"").split(" "),E={},H.forEach(function(F,O){return E[F]=q[O]=q[O]||q[(O-1)/2|0]}),X.init(G,E,N)}});var w1={name:"css",register:V1,targetTest:function(Q){return Q.style&&Q.nodeType},init:function(Q,$,Z,K,W){var H=this._props,X=Q.style,G=Z.vars.startAt,U,Y,N,q,E,F,O,R,M,L,z,B,k,A,D,V,P;I1||V1(),this.styles=this.styles||AU(Q),V=this.styles.props,this.tween=Z;for(O in $){if(O==="autoRound")continue;if(Y=$[O],u7[O]&&N1(O,$,Z,K,Q,W))continue;if(E=typeof Y,F=ZK[O],E==="function")Y=Y.call(Z,K,Q,W),E=typeof Y;if(E==="string"&&~Y.indexOf("random("))Y=ZQ(Y);if(F)F(this,Q,O,Y,Z)&&(D=1);else if(O.substr(0,2)==="--"){if(U=(getComputedStyle(Q).getPropertyValue(O)+"").trim(),Y+="",J6.lastIndex=0,!J6.test(U))R=N7(U),M=N7(Y),M?R!==M&&(U=w6(Q,O,U,M)+M):R&&(Y+=R);this.add(X,"setProperty",U,Y,K,W,0,0,O),H.push(O),V.push(O,0,X[O])}else if(E!=="undefined"){if(G&&O in G)U=typeof G[O]==="function"?G[O].call(Z,K,Q,W):G[O],Q7(U)&&~U.indexOf("random(")&&(U=ZQ(U)),N7(U+"")||U==="auto"||(U+=n7.units[O]||N7($6(Q,O))||""),(U+"").charAt(1)==="="&&(U=$6(Q,O));else U=$6(Q,O);if(q=parseFloat(U),L=E==="string"&&Y.charAt(1)==="="&&Y.substr(0,2),L&&(Y=Y.substr(2)),N=parseFloat(Y),O in x9){if(O==="autoAlpha"){if(q===1&&$6(Q,"visibility")==="hidden"&&N)q=0;V.push("visibility",0,X.visibility),A6(this,X,"visibility",q?"inherit":"hidden",N?"inherit":"hidden",!N)}if(O!=="scale"&&O!=="transform")O=x9[O],~O.indexOf(",")&&(O=O.split(",")[0])}if(z=O in Z6,z){if(this.styles.save(O),P=Y,E==="string"&&Y.substring(0,6)==="var(--"){if(Y=Q9(Q,Y.substring(4,Y.indexOf(")"))),Y.substring(0,5)==="calc("){var S=Q.style.perspective;Q.style.perspective=Y,Y=Q9(Q,"perspective"),S?Q.style.perspective=S:P6(Q,"perspective")}N=parseFloat(Y)}if(!B)k=Q._gsap,k.renderTransform&&!$.parseTransform||D$(Q,$.parseTransform),A=$.smoothOrigin!==!1&&k.smooth,B=this._pt=new y7(this._pt,X,g8,0,1,k.renderTransform,k,0,-1),B.dep=1;if(O==="scale")this._pt=new y7(this._pt,k,"scaleY",k.scaleY,(L?UJ(k.scaleY,L+N):N)-k.scaleY||0,B1),this._pt.u=0,H.push("scaleY",O),O+="X";else if(O==="transformOrigin"){if(V.push(o7,0,X[o7]),Y=GO(Y),k.svg)k1(Q,Y,0,A,0,this);else M=parseFloat(Y.split(" ")[2])||0,M!==k.zOrigin&&A6(this,k,"zOrigin",k.zOrigin,M),A6(this,X,O,KK(U),KK(Y));continue}else if(O==="svgOrigin"){k1(Q,Y,1,A,0,this);continue}else if(O in SU){EO(this,k,O,q,L?UJ(q,L+Y):Y);continue}else if(O==="smoothOrigin"){A6(this,k,"smooth",k.smooth,Y);continue}else if(O==="force3D"){k[O]=Y;continue}else if(O==="transform"){NO(this,Y,Q);continue}}else if(!(O in X))O=XQ(O)||O;if(z||(N||N===0)&&(q||q===0)&&!sD.test(Y)&&O in X){if(R=(U+"").substr((q+"").length),N||(N=0),M=N7(Y)||(O in n7.units?n7.units[O]:R),R!==M&&(q=w6(Q,O,U,M)),this._pt=new y7(this._pt,z?k:X,O,q,(L?UJ(q,L+N):N)-q,!z&&(M==="px"||O==="zIndex")&&$.autoRound!==!1?rD:B1),this._pt.u=M||0,z&&P!==Y)this._pt.b=U,this._pt.e=P,this._pt.r=aD;else if(R!==M&&M!=="%")this._pt.b=U,this._pt.r=iD}else if(!(O in X)){if(O in Q)this.add(Q,O,U||Q[O],L?L+Y:Y,K,W);else if(O!=="parseTransform"){eZ(O,Y);continue}}else XO.call(this,Q,O,U,L?L+Y:Y);z||(O in X?V.push(O,0,X[O]):typeof Q[O]==="function"?V.push(O,2,Q[O]()):V.push(O,1,U||Q[O])),H.push(O)}}D&&O1(this)},render:function(Q,$){if($.tween._time||!C1()){var Z=$._pt;while(Z)Z.r(Q,Z.d),Z=Z._next}else $.styles.revert()},get:$6,aliases:x9,getSetter:function(Q,$,Z){var K=x9[$];return K&&K.indexOf(",")<0&&($=K),$ in Z6&&$!==o7&&(Q._gsap.x||$6(Q,"x"))?Z&&RU===Z?$==="scale"?QO:JO:(RU=Z||{})&&($==="scale"?$O:ZO):Q.style&&!tZ(Q.style[$])?tD:~$.indexOf("-")?eD:$K(Q,$)},core:{_removeProperty:P6,_getMatrix:P1}};I7.utils.checkPrefix=XQ;I7.core.getStyleSaver=AU;(function(J,Q,$,Z){var K=b7(J+","+Q+","+$,function(W){Z6[W]=1});b7(Q,function(W){n7.units[W]="deg",SU[W]=1}),x9[K[13]]=J+","+Q,b7(Z,function(W){var H=W.split(":");x9[H[1]]=K[H[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");b7("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(J){n7.units[J]="px"});I7.registerPlugin(w1);var O$=I7.registerPlugin(w1)||I7,zV=O$.core.Tween;function bU(J,Q){for(var $=0;$<Q.length;$++){var Z=Q[$];if(Z.enumerable=Z.enumerable||!1,Z.configurable=!0,"value"in Z)Z.writable=!0;Object.defineProperty(J,Z.key,Z)}}function RO(J,Q,$){if(Q)bU(J.prototype,Q);if($)bU(J,$);return J}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var R7,XK,MO,i7,T6,S6,UQ,xU,MJ,YQ,hU,K6,k9,fU,vU=function(){return R7||typeof window<"u"&&(R7=window.gsap)&&R7.registerPlugin&&R7},gU=1,GQ=[],Z8=[],I9=[],B$=Date.now,T1=function(Q,$){return $},FO=function(){var Q=YQ.core,$=Q.bridge||{},Z=Q._scrollers,K=Q._proxies;Z.push.apply(Z,Z8),K.push.apply(K,I9),Z8=Z,I9=K,T1=function(H,X){return $[H](X)}},H6=function(Q,$){return~I9.indexOf(Q)&&I9[I9.indexOf(Q)+1][$]},z$=function(Q){return!!~hU.indexOf(Q)},h7=function(Q,$,Z,K,W){return Q.addEventListener($,Z,{passive:K!==!1,capture:!!W})},x7=function(Q,$,Z,K){return Q.removeEventListener($,Z,!!K)},WK="scrollLeft",HK="scrollTop",S1=function(){return K6&&K6.isPressed||Z8.cache++},GK=function(Q,$){var Z=function K(W){if(W||W===0){gU&&i7.history.scrollRestoration!=="manual"&&(i7.history.scrollRestoration="manual");var H=K6&&K6.isPressed;W=K.v=Math.round(W)||(K6&&K6.iOS?1:0),Q(W),K.cacheID=Z8.cache,H&&T1("ss",W)}else if($||Z8.cache!==K.cacheID||T1("ref"))K.cacheID=Z8.cache,K.v=Q();return K.v+K.offset};return Z.offset=0,Q&&Z},C7={s:WK,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:GK(function(J){return arguments.length?i7.scrollTo(J,a8.sc()):i7.pageXOffset||T6[WK]||S6[WK]||UQ[WK]||0})},a8={s:HK,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:C7,sc:GK(function(J){return arguments.length?i7.scrollTo(C7.sc(),J):i7.pageYOffset||T6[HK]||S6[HK]||UQ[HK]||0})},f7=function(Q,$){return($&&$._ctx&&$._ctx.selector||R7.utils.toArray)(Q)[0]||(typeof Q==="string"&&R7.config().nullTargetWarn!==!1?console.warn("Element not found:",Q):null)},DO=function(Q,$){var Z=$.length;while(Z--)if($[Z]===Q||$[Z].contains(Q))return!0;return!1},W6=function(Q,$){var{s:Z,sc:K}=$;z$(Q)&&(Q=T6.scrollingElement||S6);var W=Z8.indexOf(Q),H=K===a8.sc?1:2;!~W&&(W=Z8.push(Q)-1),Z8[W+H]||h7(Q,"scroll",S1);var X=Z8[W+H],G=X||(Z8[W+H]=GK(H6(Q,Z),!0)||(z$(Q)?K:GK(function(U){return arguments.length?Q[Z]=U:Q[Z]})));return G.target=Q,X||(G.smooth=R7.getProperty(Q,"scrollBehavior")==="smooth"),G},UK=function(Q,$,Z){var K=Q,W=Q,H=B$(),X=H,G=$||50,U=Math.max(500,G*3),Y=function(F,O){var R=B$();if(O||R-H>G)W=K,K=F,X=H,H=R;else if(Z)K+=F;else K=W+(F-W)/(R-X)*(H-X)},N=function(){W=K=Z?0:K,X=H=0},q=function(F){var O=X,R=W,M=B$();return(F||F===0)&&F!==K&&Y(F),H===X||M-X>U?0:(K+(Z?R:-R))/((Z?M:H)-O)*1000};return{update:Y,reset:N,getVelocity:q}},L$=function(Q,$){return $&&!Q._gsapAllow&&Q.cancelable!==!1&&Q.preventDefault(),Q.changedTouches?Q.changedTouches[0]:Q},yU=function(Q){var $=Math.max.apply(Math,Q),Z=Math.min.apply(Math,Q);return Math.abs($)>=Math.abs(Z)?$:Z},mU=function(){YQ=R7.core.globals().ScrollTrigger,YQ&&YQ.core&&FO()},dU=function(Q){if(R7=Q||vU(),!XK&&R7&&typeof document<"u"&&document.body)i7=window,T6=document,S6=T6.documentElement,UQ=T6.body,hU=[i7,T6,S6,UQ],MO=R7.utils.clamp,fU=R7.core.context||function(){},MJ="onpointerenter"in UQ?"pointer":"mouse",xU=u8.isTouch=i7.matchMedia&&i7.matchMedia("(hover: none), (pointer: coarse)").matches?1:("ontouchstart"in i7)||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,k9=u8.eventTypes=("ontouchstart"in S6?"touchstart,touchmove,touchcancel,touchend":!("onpointerdown"in S6)?"mousedown,mousemove,mouseup,mouseup":"pointerdown,pointermove,pointercancel,pointerup").split(","),setTimeout(function(){return gU=0},500),XK=1;return YQ||mU(),XK};C7.op=a8;Z8.cache=0;var u8=function(){function J($){this.init($)}var Q=J.prototype;return Q.init=function(Z){XK||dU(R7)||console.warn("Please gsap.registerPlugin(Observer)"),YQ||mU();var{tolerance:K,dragMinimum:W,type:H,target:X,lineHeight:G,debounce:U,preventDefault:Y,onStop:N,onStopDelay:q,ignore:E,wheelSpeed:F,event:O,onDragStart:R,onDragEnd:M,onDrag:L,onPress:z,onRelease:B,onRight:k,onLeft:A,onUp:D,onDown:V,onChangeX:P,onChangeY:S,onChange:_,onToggleX:y,onToggleY:o,onHover:j,onHoverEnd:l,onMove:n,ignoreCheck:h,isNormalizer:$0,onGestureStart:c,onGestureEnd:T,onWheel:Z0,onEnable:z0,onDisable:t,onClick:W0,scrollSpeed:V0,capture:j0,allowClicks:P0,lockAxis:O0,onLockAxis:l0}=Z;this.target=X=f7(X)||S6,this.vars=Z,E&&(E=R7.utils.toArray(E)),K=K||0.000000001,W=W||0,F=F||1,V0=V0||1,H=H||"wheel,touch,pointer",U=U!==!1,G||(G=parseFloat(i7.getComputedStyle(UQ).lineHeight)||22);var s0,_0,c0,i,H0,q0,k0,v=this,b0=0,y0=0,o0=Z.passive||!Y&&Z.passive!==!1,m0=W6(X,C7),J8=W6(X,a8),f=m0(),z8=J8(),d0=~H.indexOf("touch")&&!~H.indexOf("pointer")&&k9[0]==="pointerdown",F8=z$(X),Y0=X.ownerDocument||T6,Q8=[0,0,0],x0=[0,0,0],u0=0,w8=function(){return u0=B$()},w=function(X0,G0){return(v.event=X0)&&E&&DO(X0.target,E)||G0&&d0&&X0.pointerType!=="touch"||h&&h(X0,G0)},I=function(){v._vx.reset(),v._vy.reset(),_0.pause(),N&&N(v)},d=function(){var X0=v.deltaX=yU(Q8),G0=v.deltaY=yU(x0),J0=Math.abs(X0)>=K,B0=Math.abs(G0)>=K;if(_&&(J0||B0)&&_(v,X0,G0,Q8,x0),J0)k&&v.deltaX>0&&k(v),A&&v.deltaX<0&&A(v),P&&P(v),y&&v.deltaX<0!==b0<0&&y(v),b0=v.deltaX,Q8[0]=Q8[1]=Q8[2]=0;if(B0)V&&v.deltaY>0&&V(v),D&&v.deltaY<0&&D(v),S&&S(v),o&&v.deltaY<0!==y0<0&&o(v),y0=v.deltaY,x0[0]=x0[1]=x0[2]=0;if(i||c0){if(n&&n(v),c0)R&&c0===1&&R(v),L&&L(v),c0=0;i=!1}if(q0&&!(q0=!1)&&l0&&l0(v),H0)Z0(v),H0=!1;s0=0},U0=function(X0,G0,J0){Q8[J0]+=X0,x0[J0]+=G0,v._vx.update(X0),v._vy.update(G0),U?s0||(s0=requestAnimationFrame(d)):d()},K0=function(X0,G0){if(O0&&!k0)v.axis=k0=Math.abs(X0)>Math.abs(G0)?"x":"y",q0=!0;if(k0!=="y")Q8[2]+=X0,v._vx.update(X0,!0);if(k0!=="x")x0[2]+=G0,v._vy.update(G0,!0);U?s0||(s0=requestAnimationFrame(d)):d()},F0=function(X0){if(w(X0,1))return;X0=L$(X0,Y);var{clientX:G0,clientY:J0}=X0,B0=G0-v.x,Q0=J0-v.y,S0=v.isDragging;if(v.x=G0,v.y=J0,S0||(B0||Q0)&&(Math.abs(v.startX-G0)>=W||Math.abs(v.startY-J0)>=W))c0||(c0=S0?2:1),S0||(v.isDragging=!0),K0(B0,Q0)},D0=v.onPress=function(E0){if(w(E0,1)||E0&&E0.button)return;v.axis=k0=null,_0.pause(),v.isPressed=!0,E0=L$(E0),b0=y0=0,v.startX=v.x=E0.clientX,v.startY=v.y=E0.clientY,v._vx.reset(),v._vy.reset(),h7($0?X:Y0,k9[1],F0,o0,!0),v.deltaX=v.deltaY=0,z&&z(v)},m=v.onRelease=function(E0){if(w(E0,1))return;x7($0?X:Y0,k9[1],F0,!0);var X0=!isNaN(v.y-v.startY),G0=v.isDragging,J0=G0&&(Math.abs(v.x-v.startX)>3||Math.abs(v.y-v.startY)>3),B0=L$(E0);if(!J0&&X0){if(v._vx.reset(),v._vy.reset(),Y&&P0)R7.delayedCall(0.08,function(){if(B$()-u0>300&&!E0.defaultPrevented){if(E0.target.click)E0.target.click();else if(Y0.createEvent){var Q0=Y0.createEvent("MouseEvents");Q0.initMouseEvent("click",!0,!0,i7,1,B0.screenX,B0.screenY,B0.clientX,B0.clientY,!1,!1,!1,!1,0,null),E0.target.dispatchEvent(Q0)}}})}v.isDragging=v.isGesturing=v.isPressed=!1,N&&G0&&!$0&&_0.restart(!0),c0&&d(),M&&G0&&M(v),B&&B(v,J0)},e=function(X0){return X0.touches&&X0.touches.length>1&&(v.isGesturing=!0)&&c(X0,v.isDragging)},M0=function(){return(v.isGesturing=!1)||T(v)},b=function(X0){if(w(X0))return;var G0=m0(),J0=J8();U0((G0-f)*V0,(J0-z8)*V0,1),f=G0,z8=J0,N&&_0.restart(!0)},r=function(X0){if(w(X0))return;X0=L$(X0,Y),Z0&&(H0=!0);var G0=(X0.deltaMode===1?G:X0.deltaMode===2?i7.innerHeight:1)*F;U0(X0.deltaX*G0,X0.deltaY*G0,0),N&&!$0&&_0.restart(!0)},a=function(X0){if(w(X0))return;var{clientX:G0,clientY:J0}=X0,B0=G0-v.x,Q0=J0-v.y;v.x=G0,v.y=J0,i=!0,N&&_0.restart(!0),(B0||Q0)&&K0(B0,Q0)},N0=function(X0){v.event=X0,j(v)},R0=function(X0){v.event=X0,l(v)},L0=function(X0){return w(X0)||L$(X0,Y)&&W0(v)};_0=v._dc=R7.delayedCall(q||0.25,I).pause(),v.deltaX=v.deltaY=0,v._vx=UK(0,50,!0),v._vy=UK(0,50,!0),v.scrollX=m0,v.scrollY=J8,v.isDragging=v.isGesturing=v.isPressed=!1,fU(this),v.enable=function(E0){if(!v.isEnabled){if(h7(F8?Y0:X,"scroll",S1),H.indexOf("scroll")>=0&&h7(F8?Y0:X,"scroll",b,o0,j0),H.indexOf("wheel")>=0&&h7(X,"wheel",r,o0,j0),H.indexOf("touch")>=0&&xU||H.indexOf("pointer")>=0)h7(X,k9[0],D0,o0,j0),h7(Y0,k9[2],m),h7(Y0,k9[3],m),P0&&h7(X,"click",w8,!0,!0),W0&&h7(X,"click",L0),c&&h7(Y0,"gesturestart",e),T&&h7(Y0,"gestureend",M0),j&&h7(X,MJ+"enter",N0),l&&h7(X,MJ+"leave",R0),n&&h7(X,MJ+"move",a);v.isEnabled=!0,v.isDragging=v.isGesturing=v.isPressed=i=c0=!1,v._vx.reset(),v._vy.reset(),f=m0(),z8=J8(),E0&&E0.type&&D0(E0),z0&&z0(v)}return v},v.disable=function(){if(v.isEnabled){if(GQ.filter(function(E0){return E0!==v&&z$(E0.target)}).length||x7(F8?Y0:X,"scroll",S1),v.isPressed)v._vx.reset(),v._vy.reset(),x7($0?X:Y0,k9[1],F0,!0);x7(F8?Y0:X,"scroll",b,j0),x7(X,"wheel",r,j0),x7(X,k9[0],D0,j0),x7(Y0,k9[2],m),x7(Y0,k9[3],m),x7(X,"click",w8,!0),x7(X,"click",L0),x7(Y0,"gesturestart",e),x7(Y0,"gestureend",M0),x7(X,MJ+"enter",N0),x7(X,MJ+"leave",R0),x7(X,MJ+"move",a),v.isEnabled=v.isPressed=v.isDragging=!1,t&&t(v)}},v.kill=v.revert=function(){v.disable();var E0=GQ.indexOf(v);E0>=0&&GQ.splice(E0,1),K6===v&&(K6=0)},GQ.push(v),$0&&z$(X)&&(K6=v),v.enable(O)},RO(J,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),J}();u8.version="3.15.1";u8.create=function(J){return new u8(J)};u8.register=dU;u8.getAll=function(){return GQ.slice()};u8.getById=function(J){return GQ.filter(function(Q){return Q.vars.id===J})[0]};vU()&&R7.registerPlugin(u8);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var h0,RQ,H8,L8,K9,D8,l1,CK,y$,w$,k$,YK,A7,wK,f1,g7,pU,uU,MQ,WY,j1,HY,v7,v1,XY,GY,j6,g1,c1,FQ,n1,_6,m1,_1,qK=1,P7=Date.now,b1=P7(),D9=0,I$=0,lU=function(Q,$,Z){var K=Z9(Q)&&(Q.substr(0,6)==="clamp("||Q.indexOf("max")>-1);return Z["_"+$+"Clamp"]=K,K?Q.substr(6,Q.length-7):Q},cU=function(Q,$){return $&&(!Z9(Q)||Q.substr(0,6)!=="clamp(")?"clamp("+Q+")":Q},OO=function J(){return I$&&requestAnimationFrame(J)},nU=function(){return wK=1},sU=function(){return wK=0},h9=function(Q){return Q},C$=function(Q){return Math.round(Q*1e5)/1e5||0},UY=function(){return typeof window<"u"},YY=function(){return h0||UY()&&(h0=window.gsap)&&h0.registerPlugin&&h0},zJ=function(Q){return!!~l1.indexOf(Q)},qY=function(Q){return(Q==="Height"?n1:H8["inner"+Q])||K9["client"+Q]||D8["client"+Q]},EY=function(Q){return H6(Q,"getBoundingClientRect")||(zJ(Q)?function(){return IK.width=H8.innerWidth,IK.height=n1,IK}:function(){return X6(Q)})},LO=function(Q,$,Z){var{d:K,d2:W,a:H}=Z;return(H=H6(Q,"getBoundingClientRect"))?function(){return H()[K]}:function(){return($?qY(W):Q["client"+W])||0}},BO=function(Q,$){return!$||~I9.indexOf(Q)?EY(Q):function(){return IK}},f9=function(Q,$){var{s:Z,d2:K,d:W,a:H}=$;return Math.max(0,(Z="scroll"+K)&&(H=H6(Q,Z))?H()-EY(Q)()[W]:zJ(Q)?(K9[Z]||D8[Z])-qY(K):Q[Z]-Q["offset"+K])},EK=function(Q,$){for(var Z=0;Z<MQ.length;Z+=3)(!$||~$.indexOf(MQ[Z+1]))&&Q(MQ[Z],MQ[Z+1],MQ[Z+2])},Z9=function(Q){return typeof Q==="string"},w7=function(Q){return typeof Q==="function"},A$=function(Q){return typeof Q==="number"},FJ=function(Q){return typeof Q==="object"},V$=function(Q,$,Z){return Q&&Q.progress($?0:1)&&Z&&Q.pause()},qQ=function(Q,$,Z){if(Q.enabled){var K=Q._ctx?Q._ctx.add(function(){return $(Q,Z)}):$(Q,Z);K&&K.totalTime&&(Q.callbackAnimation=K)}},EQ=Math.abs,NY="left",RY="top",s1="right",o1="bottom",OJ="width",LJ="height",T$="Right",S$="Left",j$="Top",_$="Bottom",r8="padding",M9="margin",OQ="Width",i1="Height",$7="px",F9=function(Q){return H8.getComputedStyle(Q.nodeType===Node.DOCUMENT_NODE?Q.scrollingElement:Q)},zO=function(Q){var $=F9(Q).position;Q.style.position=$==="absolute"||$==="fixed"?$:"relative"},oU=function(Q,$){for(var Z in $)Z in Q||(Q[Z]=$[Z]);return Q},X6=function(Q,$){var Z=$&&F9(Q)[f1]!=="matrix(1, 0, 0, 1, 0, 0)"&&h0.to(Q,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),K=Q.getBoundingClientRect?Q.getBoundingClientRect():Q.scrollingElement.getBoundingClientRect();return Z&&Z.progress(0).kill(),K},AK=function(Q,$){var Z=$.d2;return Q["offset"+Z]||Q["client"+Z]||0},MY=function(Q){var $=[],Z=Q.labels,K=Q.duration(),W;for(W in Z)$.push(Z[W]/K);return $},VO=function(Q){return function($){return h0.utils.snap(MY(Q),$)}},a1=function(Q){var $=h0.utils.snap(Q),Z=Array.isArray(Q)&&Q.slice(0).sort(function(K,W){return K-W});return Z?function(K,W,H){if(H===void 0)H=0.001;var X;if(!W)return $(K);if(W>0){K-=H;for(X=0;X<Z.length;X++)if(Z[X]>=K)return Z[X];return Z[X-1]}else{X=Z.length,K+=H;while(X--)if(Z[X]<=K)return Z[X]}return Z[0]}:function(K,W,H){if(H===void 0)H=0.001;var X=$(K);return!W||Math.abs(X-K)<H||X-K<0===W<0?X:$(W<0?K-Q:K+Q)}},kO=function(Q){return function($,Z){return a1(MY(Q))($,Z.direction)}},NK=function(Q,$,Z,K){return Z.split(",").forEach(function(W){return Q($,W,K)})},Y7=function(Q,$,Z,K,W){return Q.addEventListener($,Z,{passive:!K,capture:!!W})},U7=function(Q,$,Z,K){return Q.removeEventListener($,Z,!!K)},RK=function(Q,$,Z){if(Z=Z&&Z.wheelHandler,Z)Q($,"wheel",Z),Q($,"touchmove",Z)},iU={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},MK={toggleActions:"play",anticipatePin:0},PK={top:0,left:0,center:0.5,bottom:1,right:1},BK=function(Q,$){if(Z9(Q)){var Z=Q.indexOf("="),K=~Z?+(Q.charAt(Z-1)+1)*parseFloat(Q.substr(Z+1)):0;if(~Z)Q.indexOf("%")>Z&&(K*=$/100),Q=Q.substr(0,Z-1);Q=K+(Q in PK?PK[Q]*$:~Q.indexOf("%")?parseFloat(Q)*$/100:parseFloat(Q)||0)}return Q},FK=function(Q,$,Z,K,W,H,X,G){var{startColor:U,endColor:Y,fontSize:N,indent:q,fontWeight:E}=W,F=L8.createElement("div"),O=zJ(Z)||H6(Z,"pinType")==="fixed",R=Q.indexOf("scroller")!==-1,M=O?D8:Z.tagName==="IFRAME"?Z.contentDocument.body:Z,L=Q.indexOf("start")!==-1,z=L?U:Y,B="border-color:"+z+";font-size:"+N+";color:"+z+";font-weight:"+E+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return B+="position:"+((R||G)&&O?"fixed;":"absolute;"),(R||G||!O)&&(B+=(K===a8?s1:o1)+":"+(H+parseFloat(q))+"px;"),X&&(B+="box-sizing:border-box;text-align:left;width:"+X.offsetWidth+"px;"),F._isStart=L,F.setAttribute("class","gsap-marker-"+Q+($?" marker-"+$:"")),F.style.cssText=B,F.innerText=$||$===0?Q+"-"+$:Q,M.children[0]?M.insertBefore(F,M.children[0]):M.appendChild(F),F._offset=F["offset"+K.op.d2],zK(F,0,K,L),F},zK=function(Q,$,Z,K){var W={display:"block"},H=Z[K?"os2":"p2"],X=Z[K?"p2":"os2"];Q._isFlipped=K,W[Z.a+"Percent"]=K?-100:0,W[Z.a]=K?"1px":0,W["border"+H+OQ]=1,W["border"+X+OQ]=0,W[Z.p]=$+"px",h0.set(Q,W)},W8=[],d1={},x$,aU=function(){return P7()-D9>34&&(x$||(x$=requestAnimationFrame(G6)))},NQ=function(){if(!v7||!v7.isPressed||v7.startX>D8.clientWidth){if(Z8.cache++,v7)x$||(x$=requestAnimationFrame(G6));else G6();D9||kJ("scrollStart"),D9=P7()}},y1=function(){GY=H8.innerWidth,XY=H8.innerHeight},P$=function(Q){Z8.cache++,(Q===!0||!A7&&!HY&&!L8.fullscreenElement&&!L8.webkitFullscreenElement&&(!v1||GY!==H8.innerWidth||Math.abs(H8.innerHeight-XY)>H8.innerHeight*0.25))&&CK.restart(!0)},VJ={},IO=[],FY=function J(){return U7(X8,"scrollEnd",J)||DJ(!0)},kJ=function(Q){return VJ[Q]&&VJ[Q].map(function($){return $()})||IO},$9=[],DY=function(Q){for(var $=0;$<$9.length;$+=5)if(!Q||$9[$+4]&&$9[$+4].query===Q)$9[$].style.cssText=$9[$+1],$9[$].getBBox&&$9[$].setAttribute("transform",$9[$+2]||""),$9[$+3].uncache=1},OY=function(){Z8.cache++,Z8.forEach(function(Q){return w7(Q)&&(Q.rec=Q())})},r1=function(Q,$){var Z;for(g7=0;g7<W8.length;g7++)if(Z=W8[g7],Z&&(!$||Z._ctx===$))if(Q)Z.kill(1);else Z.revert(!0,!0);_6=!0,$&&DY($),$||kJ("revert")},LY=function(Q,$){if(Z8.cache++,($||!m7)&&Z8.forEach(function(Z){return w7(Z)&&Z.cacheID++&&(Z.rec=0)}),Z9(Q))c1=Q,H8.history.scrollRestoration!==Q&&(H8.history.scrollRestoration=Q)},m7,BJ=0,rU,CO=function(){if(rU!==BJ){var Q=rU=BJ;requestAnimationFrame(function(){return Q===BJ&&DJ(!0)})}},BY=function(){D8.appendChild(FQ),n1=!v7&&FQ.offsetHeight||H8.innerHeight,D8.removeChild(FQ)},tU=function(Q){return y$(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function($){return $.style.display=Q?"none":"block"})},DJ=function(Q,$){if(K9=L8.documentElement,D8=L8.body,l1=[H8,L8,K9,D8],D9&&!Q&&!_6){Y7(X8,"scrollEnd",FY);return}BY(),m7=X8.isRefreshing=!0,_6||OY();var Z=kJ("refreshInit");WY&&X8.sort(),$||r1(),Z8.forEach(function(K){if(w7(K))K.smooth&&(K.target.style.scrollBehavior="auto"),K(0)}),W8.slice(0).forEach(function(K){return K.refresh()}),_6=!1,W8.forEach(function(K){if(K._subPinOffset&&K.pin){var W=K.vars.horizontal?"offsetWidth":"offsetHeight",H=K.pin[W];K.revert(!0,1),K.adjustPinSpacing(K.pin[W]-H),K.refresh()}}),m1=1,tU(!0),W8.forEach(function(K){var W=f9(K.scroller,K._dir),H=K.vars.end==="max"||K._endClamp&&K.end>W,X=K._startClamp&&K.start>=W;(H||X)&&K.setPositions(X?W-1:K.start,H?Math.max(X?W:K.start+1,W):K.end,!0)}),tU(!1),m1=0,Z.forEach(function(K){return K&&K.render&&K.render(-1)}),Z8.forEach(function(K){if(w7(K))K.smooth&&requestAnimationFrame(function(){return K.target.style.scrollBehavior="smooth"}),K.rec&&K(K.rec)}),LY(c1,1),CK.pause(),BJ++,m7=2,G6(2),W8.forEach(function(K){return w7(K.vars.onRefresh)&&K.vars.onRefresh(K)}),m7=X8.isRefreshing=!1,kJ("refresh")},p1=0,VK=1,b$,G6=function(Q){if(Q===2||!m7&&!_6){X8.isUpdating=!0,b$&&b$.update(0);var $=W8.length,Z=P7(),K=Z-b1>=50,W=$&&W8[0].scroll();if(VK=p1>W?-1:1,m7||(p1=W),K){if(D9&&!wK&&Z-D9>200)D9=0,kJ("scrollEnd");k$=b1,b1=Z}if(VK<0){g7=$;while(g7-- >0)W8[g7]&&W8[g7].update(0,K);VK=1}else for(g7=0;g7<$;g7++)W8[g7]&&W8[g7].update(0,K);X8.isUpdating=!1}x$=0},u1=[NY,RY,o1,s1,M9+_$,M9+T$,M9+j$,M9+S$,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],kK=u1.concat([OJ,LJ,"boxSizing","max"+OQ,"max"+i1,"position",M9,r8,r8+j$,r8+T$,r8+_$,r8+S$]),AO=function(Q,$,Z){DQ(Z);var K=Q._gsap;if(K.spacerIsNative)DQ(K.spacerState);else if(Q._gsap.swappedIn){var W=$.parentNode;if(W)W.insertBefore(Q,$),W.removeChild($)}Q._gsap.swappedIn=!1},x1=function(Q,$,Z,K){if(!Q._gsap.swappedIn){var W=u1.length,H=$.style,X=Q.style,G;while(W--)G=u1[W],H[G]=Z[G];if(H.position=Z.position==="absolute"?"absolute":"relative",Z.display==="inline"&&(H.display="inline-block"),X[o1]=X[s1]="auto",H.flexBasis=Z.flexBasis||"auto",H.overflow="visible",H.boxSizing="border-box",H[OJ]=AK(Q,C7)+$7,H[LJ]=AK(Q,a8)+$7,H[r8]=X[M9]=X[RY]=X[NY]="0",DQ(K),X[OJ]=X["max"+OQ]=Z[OJ],X[LJ]=X["max"+i1]=Z[LJ],X[r8]=Z[r8],Q.parentNode!==$)Q.parentNode.insertBefore($,Q),$.appendChild(Q);Q._gsap.swappedIn=!0}},PO=/([A-Z])/g,DQ=function(Q){if(Q){var $=Q.t.style,Z=Q.length,K=0,W,H;(Q.t._gsap||h0.core.getCache(Q.t)).uncache=1;for(;K<Z;K+=2)if(H=Q[K+1],W=Q[K],H)$[W]=H;else if($[W])$.removeProperty(W.replace(PO,"-$1").toLowerCase())}},DK=function(Q){var $=kK.length,Z=Q.style,K=[],W=0;for(;W<$;W++)K.push(kK[W],Z[kK[W]]);return K.t=Q,K},wO=function(Q,$,Z){var K=[],W=Q.length,H=Z?8:0,X;for(;H<W;H+=2)X=Q[H],K.push(X,X in $?$[X]:Q[H+1]);return K.t=Q.t,K},IK={left:0,top:0},eU=function(Q,$,Z,K,W,H,X,G,U,Y,N,q,E,F){if(w7(Q)&&(Q=Q(G)),Z9(Q)&&Q.substr(0,3)==="max")Q=q+(Q.charAt(4)==="="?BK("0"+Q.substr(3),Z):0);var O=E?E.time():0,R,M,L;if(E&&E.seek(0),isNaN(Q)||(Q=+Q),!A$(Q)){w7($)&&($=$(G));var z=(Q||"0").split(" "),B,k,A,D;if(L=f7($,G)||D8,B=X6(L)||{},(!B||!B.left&&!B.top)&&F9(L).display==="none")D=L.style.display,L.style.display="block",B=X6(L),D?L.style.display=D:L.style.removeProperty("display");k=BK(z[0],B[K.d]),A=BK(z[1]||"0",Z),Q=B[K.p]-U[K.p]-Y+k+W-A,X&&zK(X,A,K,Z-A<20||X._isStart&&A>20),Z-=Z-A}else E&&(Q=h0.utils.mapRange(E.scrollTrigger.start,E.scrollTrigger.end,0,q,Q)),X&&zK(X,Z,K,!0);if(F)G[F]=Q||-0.001,Q<0&&(Q=0);if(H){var V=Q+Z,P=H._isStart;if(R="scroll"+K.d2,zK(H,V,K,P&&V>20||!P&&(N?Math.max(D8[R],K9[R]):H.parentNode[R])<=V+1),N)U=X6(X),N&&(H.style[K.op.p]=U[K.op.p]-K.op.m-H._offset+$7)}if(E&&L)R=X6(L),E.seek(q),M=X6(L),E._caScrollDist=R[K.p]-M[K.p],Q=Q/E._caScrollDist*q;return E&&E.seek(O),E?Q:Math.round(Q)},TO=/(webkit|moz|length|cssText|inset)/i,JY=function(Q,$,Z,K){if(Q.parentNode!==$){var W=Q.style,H,X;if($===D8){Q._stOrig=W.cssText,X=F9(Q);for(H in X)if(!+H&&!TO.test(H)&&X[H]&&typeof W[H]==="string"&&H!=="0")W[H]=X[H];W.top=Z,W.left=K}else W.cssText=Q._stOrig;h0.core.getCache(Q).uncache=1,$.appendChild(Q)}},zY=function(Q,$,Z){var K=$,W=K;return function(H){var X=Math.round(Q());if(X!==K&&X!==W&&Math.abs(X-K)>3&&Math.abs(X-W)>3)H=X,Z&&Z();return W=K,K=Math.round(H),K}},OK=function(Q,$,Z){var K={};K[$.p]="+="+Z,h0.set(Q,K)},QY=function(Q,$){var Z=W6(Q,$),K="_scroll"+$.p2,W=function H(X,G,U,Y,N){var q=H.tween,E=G.onComplete,F={};U=U||Z();var O=zY(Z,U,function(){q.kill(),H.tween=0});return N=Y&&N||0,Y=Y||X-U,q&&q.kill(),G[K]=X,G.inherit=!1,G.modifiers=F,F[K]=function(){return O(U+Y*q.ratio+N*q.ratio*q.ratio)},G.onUpdate=function(){Z8.cache++,H.tween&&G6()},G.onComplete=function(){H.tween=0,E&&E.call(q)},q=H.tween=h0.to(Q,G),q};return Q[K]=Z,Z.wheelHandler=function(){return W.tween&&W.tween.kill()&&(W.tween=0)},Y7(Q,"wheel",Z.wheelHandler),X8.isTouch&&Y7(Q,"touchmove",Z.wheelHandler),W},X8=function(){function J($,Z){RQ||J.register(h0)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),g1(this),this.init($,Z)}var Q=J.prototype;return Q.init=function(Z,K){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!I$){this.update=this.refresh=this.kill=h9;return}Z=oU(Z9(Z)||A$(Z)||Z.nodeType?{trigger:Z}:Z,MK);var W=Z,H=W.onUpdate,X=W.toggleClass,G=W.id,U=W.onToggle,Y=W.onRefresh,N=W.scrub,q=W.trigger,E=W.pin,F=W.pinSpacing,O=W.invalidateOnRefresh,R=W.anticipatePin,M=W.onScrubComplete,L=W.onSnapComplete,z=W.once,B=W.snap,k=W.pinReparent,A=W.pinSpacer,D=W.containerAnimation,V=W.fastScrollEnd,P=W.preventOverlaps,S=Z.horizontal||Z.containerAnimation&&Z.horizontal!==!1?C7:a8,_=!N&&N!==0,y=f7(Z.scroller||H8),o=h0.core.getCache(y),j=zJ(y),l=("pinType"in Z?Z.pinType:H6(y,"pinType")||j&&"fixed")==="fixed",n=[Z.onEnter,Z.onLeave,Z.onEnterBack,Z.onLeaveBack],h=_&&Z.toggleActions.split(" "),$0="markers"in Z?Z.markers:MK.markers,c=j?0:parseFloat(F9(y)["border"+S.p2+OQ])||0,T=this,Z0=Z.onRefreshInit&&function(){return Z.onRefreshInit(T)},z0=LO(y,j,S),t=BO(y,j),W0=0,V0=0,j0=0,P0=W6(y,S),O0,l0,s0,_0,c0,i,H0,q0,k0,v,b0,y0,o0,m0,J8,f,z8,d0,F8,Y0,Q8,x0,u0,w8,w,I,d,U0,K0,F0,D0,m,e,M0,b,r,a,N0,R0;if(T._startClamp=T._endClamp=!1,T._dir=S,R*=45,T.scroller=y,T.scroll=D?D.time.bind(D):P0,_0=P0(),_6&&P0.rec==null&&(P0.rec=_0),T.vars=Z,K=K||Z.animation,"refreshPriority"in Z)WY=1,Z.refreshPriority===-9999&&(b$=T);if(o.tweenScroll=o.tweenScroll||{top:QY(y,a8),left:QY(y,C7)},T.tweenTo=O0=o.tweenScroll[S.p],T.scrubDuration=function(J0){if(e=A$(J0)&&J0,!e)m&&m.progress(1).kill(),m=0;else m?m.duration(J0):m=h0.to(K,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:e,paused:!0,onComplete:function(){return M&&M(T)}})},K)K.vars.lazy=!1,K._initted&&!T.isReverted||K.vars.immediateRender!==!1&&Z.immediateRender!==!1&&K.duration()&&K.render(0,!0,!0),T.animation=K.pause(),K.scrollTrigger=T,T.scrubDuration(N),F0=0,G||(G=K.vars.id);if(B){if(!FJ(B)||B.push)B={snapTo:B};"scrollBehavior"in D8.style&&h0.set(j?[D8,K9]:y,{scrollBehavior:"auto"}),Z8.forEach(function(J0){return w7(J0)&&J0.target===(j?L8.scrollingElement||K9:y)&&(J0.smooth=!1)}),s0=w7(B.snapTo)?B.snapTo:B.snapTo==="labels"?VO(K):B.snapTo==="labelsDirectional"?kO(K):B.directional!==!1?function(J0,B0){return a1(B.snapTo)(J0,P7()-V0<500?0:B0.direction)}:h0.utils.snap(B.snapTo),M0=B.duration||{min:0.1,max:2},M0=FJ(M0)?w$(M0.min,M0.max):w$(M0,M0),b=h0.delayedCall(B.delay||e/2||0.1,function(){var J0=P0(),B0=P7()-V0<500,Q0=O0.tween;if((B0||Math.abs(T.getVelocity())<10)&&!Q0&&!wK&&W0!==J0){var S0=(J0-i)/m0,G8=K&&!_?K.totalProgress():S0,a0=B0?0:(G8-D0)/(P7()-k$)*1000||0,T8=h0.utils.clamp(-S0,1-S0,EQ(a0/2)*a0/0.185),K7=S0+(B.inertia===!1?0:T8),S8,V8,E8=B,T7=E8.onStart,A8=E8.onInterrupt,M7=E8.onComplete;if(S8=s0(K7,T),A$(S8)||(S8=K7),V8=Math.max(0,Math.round(i+S8*m0)),J0<=H0&&J0>=i&&V8!==J0){if(Q0&&!Q0._initted&&Q0.data<=EQ(V8-J0))return;if(B.inertia===!1)T8=S8-S0;O0(V8,{duration:M0(EQ(Math.max(EQ(K7-G8),EQ(S8-G8))*0.185/a0/0.05||0)),ease:B.ease||"power3",data:EQ(V8-J0),onInterrupt:function(){return b.restart(!0)&&A8&&qQ(T,A8)},onComplete:function(){if(T.update(),W0=P0(),K&&!_)m?m.resetTo("totalProgress",S8,K._tTime/K._tDur):K.progress(S8);F0=D0=K&&!_?K.totalProgress():T.progress,L&&L(T),M7&&qQ(T,M7)}},J0,T8*m0,V8-J0-T8*m0),T7&&qQ(T,T7,O0.tween)}}else if(T.isActive&&W0!==J0)b.restart(!0)}).pause()}if(G&&(d1[G]=T),q=T.trigger=f7(q||E!==!0&&E),R0=q&&q._gsap&&q._gsap.stRevert,R0&&(R0=R0(T)),E=E===!0?q:f7(E),Z9(X)&&(X={targets:q,className:X}),E){if(F===!1||F===M9||(F=!F&&E.parentNode&&E.parentNode.style&&F9(E.parentNode).display==="flex"?!1:r8),T.pin=E,l0=h0.core.getCache(E),!l0.spacer){if(A)A=f7(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),l0.spacerIsNative=!!A,A&&(l0.spacerState=DK(A));l0.spacer=d0=A||L8.createElement("div"),d0.classList.add("pin-spacer"),G&&d0.classList.add("pin-spacer-"+G),l0.pinState=J8=DK(E)}else J8=l0.pinState;Z.force3D!==!1&&h0.set(E,{force3D:!0}),T.spacer=d0=l0.spacer,K0=F9(E),w8=K0[F+S.os2],Y0=h0.getProperty(E),Q8=h0.quickSetter(E,S.a,$7),x1(E,d0,K0),z8=DK(E)}if($0){y0=FJ($0)?oU($0,iU):iU,v=FK("scroller-start",G,y,S,y0,0),b0=FK("scroller-end",G,y,S,y0,0,v),F8=v["offset"+S.op.d2];var L0=f7(H6(y,"content")||y);if(q0=this.markerStart=FK("start",G,L0,S,y0,F8,0,D),k0=this.markerEnd=FK("end",G,L0,S,y0,F8,0,D),D&&(N0=h0.quickSetter([q0,k0],S.a,$7)),!l&&!(I9.length&&H6(y,"fixedMarkers")===!0))zO(j?D8:y),h0.set([v,b0],{force3D:!0}),I=h0.quickSetter(v,S.a,$7),U0=h0.quickSetter(b0,S.a,$7)}if(D){var E0=D.vars.onUpdate,X0=D.vars.onUpdateParams;D.eventCallback("onUpdate",function(){T.update(0,0,1),E0&&E0.apply(D,X0||[])})}if(T.previous=function(){return W8[W8.indexOf(T)-1]},T.next=function(){return W8[W8.indexOf(T)+1]},T.revert=function(J0,B0){if(!B0)return T.kill(!0);var Q0=J0!==!1||!T.enabled,S0=A7;if(Q0!==T.isReverted){if(Q0)r=Math.max(P0(),T.scroll.rec||0),j0=T.progress,a=K&&K.progress();if(q0&&[q0,k0,v,b0].forEach(function(G8){return G8.style.display=Q0?"none":"block"}),Q0)A7=T,T.update(Q0);if(E&&(!k||!T.isActive))if(Q0)AO(E,d0,J8);else x1(E,d0,F9(E),w);Q0||T.update(Q0),A7=S0,T.isReverted=Q0}},T.refresh=function(J0,B0,Q0,S0){if((A7||!T.enabled)&&!B0)return;if(E&&J0&&D9){Y7(J,"scrollEnd",FY);return}if(!m7&&Z0&&Z0(T),A7=T,O0.tween&&!Q0)O0.tween.kill(),O0.tween=0;if(m&&m.pause(),O&&K)K.revert({kill:!1}).invalidate(),K.getChildren?K.getChildren(!0,!0,!1).forEach(function(u){return u.vars.immediateRender&&u.render(0,!0,!0)}):K.vars.immediateRender&&K.render(0,!0,!0);T.isReverted||T.revert(!0,!0),T._subPinOffset=!1;var G8=z0(),a0=t(),T8=D?D.duration():f9(y,S),K7=m0<=0.01||!m0,S8=0,V8=S0||0,E8=FJ(Q0)?Q0.end:Z.end,T7=Z.endTrigger||q,A8=FJ(Q0)?Q0.start:Z.start||(Z.start===0||!q?0:E?"0 0":"0 100%"),M7=T.pinnedContainer=Z.pinnedContainer&&f7(Z.pinnedContainer,T),S7=q&&Math.max(0,W8.indexOf(T))||0,n8=S7,s8,m8,v9,y6,t8,l8,W9,LQ,BQ,C,x,s,p;if($0&&FJ(Q0))s=h0.getProperty(v,S.p),p=h0.getProperty(b0,S.p);while(n8-- >0){if(l8=W8[n8],l8.end||l8.refresh(0,1)||(A7=T),W9=l8.pin,W9&&(W9===q||W9===E||W9===M7)&&!l8.isReverted)C||(C=[]),C.unshift(l8),l8.revert(!0,!0);if(l8!==W8[n8])S7--,n8--}if(w7(A8)&&(A8=A8(T)),A8=lU(A8,"start",T),i=eU(A8,q,G8,S,P0(),q0,v,T,a0,c,l,T8,D,T._startClamp&&"_startClamp")||(E?-0.001:0),w7(E8)&&(E8=E8(T)),Z9(E8)&&!E8.indexOf("+="))if(~E8.indexOf(" "))E8=(Z9(A8)?A8.split(" ")[0]:"")+E8;else S8=BK(E8.substr(2),G8),E8=Z9(A8)?A8:(D?h0.utils.mapRange(0,D.duration(),D.scrollTrigger.start,D.scrollTrigger.end,i):i)+S8,T7=q;E8=lU(E8,"end",T),H0=Math.max(i,eU(E8||(T7?"100% 0":T8),T7,G8,S,P0()+S8,k0,b0,T,a0,c,l,T8,D,T._endClamp&&"_endClamp"))||-0.001,S8=0,n8=S7;while(n8--)if(l8=W8[n8]||{},W9=l8.pin,W9&&l8.start-l8._pinPush<=i&&!D&&l8.end>0){if(s8=l8.end-(T._startClamp?Math.max(0,l8.start):l8.start),(W9===q&&l8.start-l8._pinPush<i||W9===M7)&&isNaN(A8))S8+=s8*(1-l8.progress);W9===E&&(V8+=s8)}if(i+=S8,H0+=S8,T._startClamp&&(T._startClamp+=S8),T._endClamp&&!m7)T._endClamp=H0||-0.001,H0=Math.min(H0,f9(y,S));if(m0=H0-i||(i-=0.01)&&0.001,K7)j0=h0.utils.clamp(0,1,h0.utils.normalize(i,H0,r));if(T._pinPush=V8,q0&&S8)s8={},s8[S.a]="+="+S8,M7&&(s8[S.p]="-="+P0()),h0.set([q0,k0],s8);if(E&&!(m1&&T.end>=f9(y,S))){if(s8=F9(E),y6=S===a8,v9=P0(),x0=parseFloat(Y0(S.a))+V8,!T8&&H0>1){if(x=(j?L8.scrollingElement||K9:y).style,x={style:x,value:x["overflow"+S.a.toUpperCase()]},j&&F9(D8)["overflow"+S.a.toUpperCase()]!=="scroll")x.style["overflow"+S.a.toUpperCase()]="scroll"}if(x1(E,d0,s8),z8=DK(E),m8=X6(E,!0),LQ=l&&W6(y,y6?C7:a8)(),F){if(w=[F+S.os2,m0+V8+$7],w.t=d0,n8=F===r8?AK(E,S)+m0+V8:0,n8)w.push(S.d,n8+$7),d0.style.flexBasis!=="auto"&&(d0.style.flexBasis=n8+$7);if(DQ(w),M7)W8.forEach(function(u){if(u.pin===M7&&u.vars.pinSpacing!==!1)u._subPinOffset=!0});l&&P0(r)}else n8=AK(E,S),n8&&d0.style.flexBasis!=="auto"&&(d0.style.flexBasis=n8+$7);if(l)t8={top:m8.top+(y6?v9-i:LQ)+$7,left:m8.left+(y6?LQ:v9-i)+$7,boxSizing:"border-box",position:"fixed"},t8[OJ]=t8["max"+OQ]=Math.ceil(m8.width)+$7,t8[LJ]=t8["max"+i1]=Math.ceil(m8.height)+$7,t8[M9]=t8[M9+j$]=t8[M9+T$]=t8[M9+_$]=t8[M9+S$]="0",t8[r8]=s8[r8],t8[r8+j$]=s8[r8+j$],t8[r8+T$]=s8[r8+T$],t8[r8+_$]=s8[r8+_$],t8[r8+S$]=s8[r8+S$],f=wO(J8,t8,k),m7&&P0(0);if(K)BQ=K._initted,j1(1),K.render(K.duration(),!0,!0),u0=Y0(S.a)-x0+m0+V8,d=Math.abs(m0-u0)>1,l&&d&&f.splice(f.length-2,2),K.render(0,!0,!0),BQ||K.invalidate(!0),K.parent||K.totalTime(K.totalTime()),j1(0);else u0=m0;x&&(x.value?x.style["overflow"+S.a.toUpperCase()]=x.value:x.style.removeProperty("overflow-"+S.a))}else if(q&&P0()&&!D){m8=q.parentNode;while(m8&&m8!==D8){if(m8._pinOffset)i-=m8._pinOffset,H0-=m8._pinOffset;m8=m8.parentNode}}if(C&&C.forEach(function(u){return u.revert(!1,!0)}),T.start=i,T.end=H0,_0=c0=m7?r:P0(),!D&&!m7&&!_6)_0<r&&P0(r),T.scroll.rec=0;if(T.revert(!1,!0),V0=P7(),b)W0=-1,b.restart(!0);if(A7=0,K&&_&&(K._initted||a)&&K.progress()!==a&&K.progress(a||0,!0).render(K.time(),!0,!0),K7||j0!==T.progress||D||O||K&&!K._initted)K&&!_&&(K._initted||j0||K.vars.immediateRender!==!1)&&K.totalProgress(D&&i<-0.001&&!j0?h0.utils.normalize(i,H0,0):j0,!0),T.progress=K7||(_0-i)/m0===j0?0:j0;if(E&&F&&(d0._pinOffset=Math.round(T.progress*u0)),m&&m.invalidate(),!isNaN(s))s-=h0.getProperty(v,S.p),p-=h0.getProperty(b0,S.p),OK(v,S,s),OK(q0,S,s-(S0||0)),OK(b0,S,p),OK(k0,S,p-(S0||0));if(K7&&!m7&&T.update(),Y&&!m7&&!o0)o0=!0,Y(T),o0=!1},T.getVelocity=function(){return(P0()-c0)/(P7()-k$)*1000||0},T.endAnimation=function(){if(V$(T.callbackAnimation),K)m?m.progress(1):!K.paused()?V$(K,K.reversed()):_||V$(K,T.direction<0,1)},T.labelToScroll=function(J0){return K&&K.labels&&(i||T.refresh()||i)+K.labels[J0]/K.duration()*m0||0},T.getTrailing=function(J0){var B0=W8.indexOf(T),Q0=T.direction>0?W8.slice(0,B0).reverse():W8.slice(B0+1);return(Z9(J0)?Q0.filter(function(S0){return S0.vars.preventOverlaps===J0}):Q0).filter(function(S0){return T.direction>0?S0.end<=i:S0.start>=H0})},T.update=function(J0,B0,Q0){if(D&&!Q0&&!J0)return;var S0=m7===!0?r:T.scroll(),G8=J0?0:(S0-i)/m0,a0=G8<0?0:G8>1?1:G8||0,T8=T.progress,K7,S8,V8,E8,T7,A8,M7,S7;if(B0){if(c0=_0,_0=D?P0():S0,B)D0=F0,F0=K&&!_?K.totalProgress():a0}if(R&&E&&!A7&&!qK&&D9){if(!a0&&i<S0+(S0-c0)/(P7()-k$)*R)a0=0.0001;else if(a0===1&&H0>S0+(S0-c0)/(P7()-k$)*R)a0=0.9999}if(a0!==T8&&T.enabled){if(K7=T.isActive=!!a0&&a0<1,S8=!!T8&&T8<1,A8=K7!==S8,T7=A8||!!a0!==!!T8,T.direction=a0>T8?1:-1,T.progress=a0,T7&&!A7){if(V8=a0&&!T8?0:a0===1?1:T8===1?2:3,_)E8=!A8&&h[V8+1]!=="none"&&h[V8+1]||h[V8],S7=K&&(E8==="complete"||E8==="reset"||(E8 in K))}if(P&&(A8||S7)&&(S7||N||!K)&&(w7(P)?P(T):T.getTrailing(P).forEach(function(v9){return v9.endAnimation()})),!_){if(m&&!A7&&!qK)if(m._dp._time-m._start!==m._time&&m.render(m._dp._time-m._start),m.resetTo)m.resetTo("totalProgress",a0,K._tTime/K._tDur);else m.vars.totalProgress=a0,m.invalidate().restart();else if(K)K.totalProgress(a0,!!(A7&&(V0||J0)))}if(E){if(J0&&F&&(d0.style[F+S.os2]=w8),!l)Q8(C$(x0+u0*a0));else if(T7){if(M7=!J0&&a0>T8&&H0+1>S0&&S0+1>=f9(y,S),k)if(!J0&&(K7||M7)){var n8=X6(E,!0),s8=S0-i;JY(E,D8,n8.top+(S===a8?s8:0)+$7,n8.left+(S===a8?0:s8)+$7)}else JY(E,d0);DQ(K7||M7?f:z8),d&&a0<1&&K7||Q8(x0+(a0===1&&!M7?u0:0))}}if(B&&!O0.tween&&!A7&&!qK&&b.restart(!0),X&&(A8||z&&a0&&(a0<1||!_1))&&y$(X.targets).forEach(function(v9){return v9.classList[K7||z?"add":"remove"](X.className)}),H&&!_&&!J0&&H(T),T7&&!A7){if(_){if(S7)if(E8==="complete")K.pause().totalProgress(1);else if(E8==="reset")K.restart(!0).pause();else if(E8==="restart")K.restart(!0);else K[E8]();H&&H(T)}if(A8||!_1){if(U&&A8&&qQ(T,U),n[V8]&&qQ(T,n[V8]),z&&(a0===1?T.kill(!1,1):n[V8]=0),!A8)V8=a0===1?1:3,n[V8]&&qQ(T,n[V8])}if(V&&!K7&&Math.abs(T.getVelocity())>(A$(V)?V:2500))V$(T.callbackAnimation),m?m.progress(1):V$(K,E8==="reverse"?1:!a0,1)}else if(_&&H&&!A7)H(T)}if(U0){var m8=D?S0/D.duration()*(D._caScrollDist||0):S0;I(m8+(v._isFlipped?1:0)),U0(m8)}N0&&N0(-S0/D.duration()*(D._caScrollDist||0))},T.enable=function(J0,B0){if(!T.enabled){if(T.enabled=!0,Y7(y,"resize",P$),j||Y7(y,"scroll",NQ),Z0&&Y7(J,"refreshInit",Z0),J0!==!1)T.progress=j0=0,_0=c0=W0=P0();B0!==!1&&T.refresh()}},T.getTween=function(J0){return J0&&O0?O0.tween:m},T.setPositions=function(J0,B0,Q0,S0){if(D){var G8=D.scrollTrigger,a0=D.duration(),T8=G8.end-G8.start;J0=G8.start+T8*J0/a0,B0=G8.start+T8*B0/a0}T.refresh(!1,!1,{start:cU(J0,Q0&&!!T._startClamp),end:cU(B0,Q0&&!!T._endClamp)},S0),T.update()},T.adjustPinSpacing=function(J0){if(w&&J0){var B0=w.indexOf(S.d)+1;w[B0]=parseFloat(w[B0])+J0+$7,w[1]=parseFloat(w[1])+J0+$7,DQ(w)}},T.disable=function(J0,B0){if(J0!==!1&&T.revert(!0,!0),T.enabled){if(T.enabled=T.isActive=!1,B0||m&&m.pause(),r=0,l0&&(l0.uncache=1),Z0&&U7(J,"refreshInit",Z0),b)b.pause(),O0.tween&&O0.tween.kill()&&(O0.tween=0);if(!j){var Q0=W8.length;while(Q0--)if(W8[Q0].scroller===y&&W8[Q0]!==T)return;U7(y,"resize",P$),j||U7(y,"scroll",NQ)}}},T.kill=function(J0,B0){T.disable(J0,B0),m&&!B0&&m.kill(),G&&delete d1[G];var Q0=W8.indexOf(T);if(Q0>=0&&W8.splice(Q0,1),Q0===g7&&VK>0&&g7--,Q0=0,W8.forEach(function(S0){return S0.scroller===T.scroller&&(Q0=1)}),Q0||m7||_6||(T.scroll.rec=0),K)K.scrollTrigger=null,J0&&K.revert({kill:!1}),B0||K.kill();if(q0&&[q0,k0,v,b0].forEach(function(S0){return S0.parentNode&&S0.parentNode.removeChild(S0)}),b$===T&&(b$=0),E)l0&&(l0.uncache=1),Q0=0,W8.forEach(function(S0){return S0.pin===E&&Q0++}),Q0||(l0.spacer=0);Z.onKill&&Z.onKill(T)},W8.push(T),T.enable(!1,!1),R0&&R0(T),K&&K.add&&!m0){var G0=T.update;T.update=function(){T.update=G0,Z8.cache++,i||H0||T.refresh()},h0.delayedCall(0.01,T.update),m0=0.01,i=H0=0}else T.refresh();E&&CO()},J.register=function(Z){if(!RQ)h0=Z||YY(),UY()&&window.document&&J.enable(),RQ=I$;return RQ},J.defaults=function(Z){if(Z)for(var K in Z)MK[K]=Z[K];return MK},J.disable=function(Z,K){I$=0,W8.forEach(function(H){return H[K?"kill":"disable"](Z)}),U7(H8,"wheel",NQ),U7(L8,"scroll",NQ),clearInterval(YK),U7(L8,"touchcancel",h9),U7(D8,"touchstart",h9),NK(U7,L8,"pointerdown,touchstart,mousedown",nU),NK(U7,L8,"pointerup,touchend,mouseup",sU),CK.kill(),EK(U7);for(var W=0;W<Z8.length;W+=3)RK(U7,Z8[W],Z8[W+1]),RK(U7,Z8[W],Z8[W+2])},J.enable=function(){if(H8=window,L8=document,K9=L8.documentElement,D8=L8.body,h0){if(y$=h0.utils.toArray,w$=h0.utils.clamp,g1=h0.core.context||h9,j1=h0.core.suppressOverwrites||h9,c1=H8.history.scrollRestoration||"auto",p1=H8.pageYOffset||0,h0.core.globals("ScrollTrigger",J),D8){if(I$=1,FQ=document.createElement("div"),FQ.style.height="100vh",FQ.style.position="absolute",BY(),OO(),u8.register(h0),J.isTouch=u8.isTouch,j6=u8.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),v1=u8.isTouch===1,Y7(H8,"wheel",NQ),l1=[H8,L8,K9,D8],h0.matchMedia)J.matchMedia=function(Y){var N=h0.matchMedia(),q;for(q in Y)N.add(q,Y[q]);return N},h0.addEventListener("matchMediaInit",function(){OY(),r1()}),h0.addEventListener("matchMediaRevert",function(){return DY()}),h0.addEventListener("matchMedia",function(){DJ(0,1),kJ("matchMedia")}),h0.matchMedia().add("(orientation: portrait)",function(){return y1(),y1});else console.warn("Requires GSAP 3.11.0 or later");y1(),Y7(L8,"scroll",NQ);var Z=D8.hasAttribute("style"),K=D8.style,W=K.borderTopStyle,H=h0.core.Animation.prototype,X,G;if(H.revert||Object.defineProperty(H,"revert",{value:function(){return this.time(-0.01,!0)}}),K.borderTopStyle="solid",X=X6(D8),a8.m=Math.round(X.top+a8.sc())||0,C7.m=Math.round(X.left+C7.sc())||0,W?K.borderTopStyle=W:K.removeProperty("border-top-style"),!Z)D8.setAttribute("style",""),D8.removeAttribute("style");YK=setInterval(aU,250),h0.delayedCall(0.5,function(){return qK=0}),Y7(L8,"touchcancel",h9),Y7(D8,"touchstart",h9),NK(Y7,L8,"pointerdown,touchstart,mousedown",nU),NK(Y7,L8,"pointerup,touchend,mouseup",sU),f1=h0.utils.checkPrefix("transform"),kK.push(f1),RQ=P7(),CK=h0.delayedCall(0.2,DJ).pause(),MQ=[L8,"visibilitychange",function(){var{innerWidth:Y,innerHeight:N}=H8;if(L8.hidden)pU=Y,uU=N;else if(pU!==Y||uU!==N)P$()},L8,"DOMContentLoaded",DJ,H8,"load",DJ,H8,"resize",P$],EK(Y7),W8.forEach(function(Y){return Y.enable(0,1)});for(G=0;G<Z8.length;G+=3)RK(U7,Z8[G],Z8[G+1]),RK(U7,Z8[G],Z8[G+2])}else if(L8){var U=function Y(){J.enable(),L8.removeEventListener("DOMContentLoaded",Y)};L8.addEventListener("DOMContentLoaded",U)}}},J.config=function(Z){"limitCallbacks"in Z&&(_1=!!Z.limitCallbacks);var K=Z.syncInterval;if(K&&clearInterval(YK)||(YK=K)&&setInterval(aU,K),"ignoreMobileResize"in Z&&(v1=J.isTouch===1&&Z.ignoreMobileResize),"autoRefreshEvents"in Z)EK(U7)||EK(Y7,Z.autoRefreshEvents||"none"),HY=(Z.autoRefreshEvents+"").indexOf("resize")===-1},J.scrollerProxy=function(Z,K){var W=f7(Z),H=Z8.indexOf(W),X=zJ(W);if(~H)Z8.splice(H,X?6:2);if(K)X?I9.unshift(H8,K,D8,K,K9,K):I9.unshift(W,K)},J.clearMatchMedia=function(Z){W8.forEach(function(K){return K._ctx&&K._ctx.query===Z&&K._ctx.kill(!0,!0)})},J.isInViewport=function(Z,K,W){var H=(Z9(Z)?f7(Z):Z).getBoundingClientRect(),X=H[W?OJ:LJ]*K||0;return W?H.right-X>0&&H.left+X<H8.innerWidth:H.bottom-X>0&&H.top+X<H8.innerHeight},J.positionInViewport=function(Z,K,W){Z9(Z)&&(Z=f7(Z));var H=Z.getBoundingClientRect(),X=H[W?OJ:LJ],G=K==null?X/2:(K in PK)?PK[K]*X:~K.indexOf("%")?parseFloat(K)*X/100:parseFloat(K)||0;return W?(H.left+G)/H8.innerWidth:(H.top+G)/H8.innerHeight},J.killAll=function(Z){if(W8.slice(0).forEach(function(W){return W.vars.id!=="ScrollSmoother"&&W.kill()}),Z!==!0){var K=VJ.killAll||[];VJ={},K.forEach(function(W){return W()})}},J}();X8.version="3.15.1";X8.saveStyles=function(J){return J?y$(J).forEach(function(Q){if(Q&&Q.style){var $=$9.indexOf(Q);$>=0&&$9.splice($,5),$9.push(Q,Q.style.cssText,Q.getBBox&&Q.getAttribute("transform"),h0.core.getCache(Q),g1())}}):$9};X8.revert=function(J,Q){return r1(!J,Q)};X8.create=function(J,Q){return new X8(J,Q)};X8.refresh=function(J){return J?P$(!0):(RQ||X8.register())&&DJ(!0)};X8.update=function(J){return++Z8.cache&&G6(J===!0?2:0)};X8.clearScrollMemory=LY;X8.maxScroll=function(J,Q){return f9(J,Q?C7:a8)};X8.getScrollFunc=function(J,Q){return W6(f7(J),Q?C7:a8)};X8.getById=function(J){return d1[J]};X8.getAll=function(){return W8.filter(function(J){return J.vars.id!=="ScrollSmoother"})};X8.isScrolling=function(){return!!D9};X8.snapDirectional=a1;X8.addEventListener=function(J,Q){var $=VJ[J]||(VJ[J]=[]);~$.indexOf(Q)||$.push(Q)};X8.removeEventListener=function(J,Q){var $=VJ[J],Z=$&&$.indexOf(Q);Z>=0&&$.splice(Z,1)};X8.batch=function(J,Q){var $=[],Z={},K=Q.interval||0.016,W=Q.batchMax||1e9,H=function(U,Y){var N=[],q=[],E=h0.delayedCall(K,function(){Y(N,q),N=[],q=[]}).pause();return function(F){N.length||E.restart(!0),N.push(F.trigger),q.push(F),W<=N.length&&E.progress(1)}},X;for(X in Q)Z[X]=X.substr(0,2)==="on"&&w7(Q[X])&&X!=="onRefreshInit"?H(X,Q[X]):Q[X];if(w7(W))W=W(),Y7(X8,"refresh",function(){return W=Q.batchMax()});return y$(J).forEach(function(G){var U={};for(X in Z)U[X]=Z[X];U.trigger=G,$.push(X8.create(U))}),$};var $Y=function(Q,$,Z,K){return $>K?Q(K):$<0&&Q(0),Z>K?(K-$)/(Z-$):Z<0?$/($-Z):1},h1=function J(Q,$){if($===!0)Q.style.removeProperty("touch-action");else Q.style.touchAction=$===!0?"auto":$?"pan-"+$+(u8.isTouch?" pinch-zoom":""):"none";Q===K9&&J(D8,$)},LK={auto:1,scroll:1},SO=function(Q){var{event:$,target:Z,axis:K}=Q,W=($.changedTouches?$.changedTouches[0]:$).target,H=W._gsap||h0.core.getCache(W),X=P7(),G;if(!H._isScrollT||X-H._isScrollT>2000){while(W&&W!==D8&&(W.scrollHeight<=W.clientHeight&&W.scrollWidth<=W.clientWidth||!(LK[(G=F9(W)).overflowY]||LK[G.overflowX])))W=W.parentNode;H._isScroll=W&&W!==Z&&!zJ(W)&&(LK[(G=F9(W)).overflowY]||LK[G.overflowX]),H._isScrollT=X}if(H._isScroll||K==="x")$.stopPropagation(),$._gsapAllow=!0},VY=function(Q,$,Z,K){return u8.create({target:Q,capture:!0,debounce:!1,lockAxis:!0,type:$,onWheel:K=K&&SO,onPress:K,onDrag:K,onScroll:K,onEnable:function(){return Z&&Y7(L8,u8.eventTypes[0],KY,!1,!0)},onDisable:function(){return U7(L8,u8.eventTypes[0],KY,!0)}})},jO=/(input|label|select|textarea)/i,ZY,KY=function(Q){var $=jO.test(Q.target.tagName);if($||ZY)Q._gsapAllow=!0,ZY=$},_O=function(Q){FJ(Q)||(Q={}),Q.preventDefault=Q.isNormalizer=Q.allowClicks=!0,Q.type||(Q.type="wheel,touch"),Q.debounce=!!Q.debounce,Q.id=Q.id||"normalizer";var $=Q,Z=$.normalizeScrollX,K=$.momentum,W=$.allowNestedScroll,H=$.onRelease,X,G,U=f7(Q.target)||K9,Y=h0.core.globals().ScrollSmoother,N=Y&&Y.get(),q=j6&&(Q.content&&f7(Q.content)||N&&Q.content!==!1&&!N.smooth()&&N.content()),E=W6(U,a8),F=W6(U,C7),O=1,R=(u8.isTouch&&H8.visualViewport?H8.visualViewport.scale*H8.visualViewport.width:H8.outerWidth)/H8.innerWidth,M=0,L=w7(K)?function(){return K(X)}:function(){return K||2.8},z,B,k=VY(U,Q.type,!0,W),A=function(){return B=!1},D=h9,V=h9,P=function(){G=f9(U,a8),V=w$(j6?1:0,G),Z&&(D=w$(0,f9(U,C7))),z=BJ},S=function(){q._gsap.y=C$(parseFloat(q._gsap.y)+E.offset)+"px",q.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(q._gsap.y)+", 0, 1)",E.offset=E.cacheID=0},_=function(){if(B){requestAnimationFrame(A);var $0=C$(X.deltaY/2),c=V(E.v-$0);if(q&&c!==E.v+E.offset){E.offset=c-E.v;var T=C$((parseFloat(q&&q._gsap.y)||0)-E.offset);q.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+T+", 0, 1)",q._gsap.y=T+"px",E.cacheID=Z8.cache,G6()}return!0}E.offset&&S(),B=!0},y,o,j,l,n=function(){if(P(),y.isActive()&&y.vars.scrollY>G)E()>G?y.progress(1)&&E(G):y.resetTo("scrollY",G)};return q&&h0.set(q,{y:"+=0"}),Q.ignoreCheck=function(h){return j6&&h.type==="touchmove"&&_(h)||O>1.05&&h.type!=="touchstart"||X.isGesturing||h.touches&&h.touches.length>1},Q.onPress=function(){B=!1;var h=O;O=C$((H8.visualViewport&&H8.visualViewport.scale||1)/R),y.pause(),h!==O&&h1(U,O>1.01?!0:Z?!1:"x"),o=F(),j=E(),P(),z=BJ},Q.onRelease=Q.onGestureStart=function(h,$0){if(E.offset&&S(),!$0)l.restart(!0);else{Z8.cache++;var c=L(),T,Z0;if(Z)T=F(),Z0=T+c*0.05*-h.velocityX/0.227,c*=$Y(F,T,Z0,f9(U,C7)),y.vars.scrollX=D(Z0);if(T=E(),Z0=T+c*0.05*-h.velocityY/0.227,c*=$Y(E,T,Z0,f9(U,a8)),y.vars.scrollY=V(Z0),y.invalidate().duration(c).play(0.01),j6&&y.vars.scrollY>=G||T>=G-1)h0.to({},{onUpdate:n,duration:c})}H&&H(h)},Q.onWheel=function(){if(y._ts&&y.pause(),P7()-M>1000)z=0,M=P7()},Q.onChange=function(h,$0,c,T,Z0){if(BJ!==z&&P(),$0&&Z&&F(D(T[2]===$0?o+(h.startX-h.x):F()+$0-T[1])),c){E.offset&&S();var z0=Z0[2]===c,t=z0?j+h.startY-h.y:E()+c-Z0[1],W0=V(t);z0&&t!==W0&&(j+=W0-t),E(W0)}(c||$0)&&G6()},Q.onEnable=function(){if(h1(U,Z?!1:"x"),X8.addEventListener("refresh",n),Y7(H8,"resize",n),E.smooth)E.target.style.scrollBehavior="auto",E.smooth=F.smooth=!1;k.enable()},Q.onDisable=function(){h1(U,!0),U7(H8,"resize",n),X8.removeEventListener("refresh",n),k.kill()},Q.lockAxis=Q.lockAxis!==!1,X=new u8(Q),X.iOS=j6,j6&&!E()&&E(1),j6&&h0.ticker.add(h9),l=X._dc,y=h0.to(X,{ease:"power4",paused:!0,inherit:!1,scrollX:Z?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:zY(E,E(),function(){return y.pause()})},onUpdate:G6,onComplete:l.vars.onComplete}),X};X8.sort=function(J){if(w7(J))return W8.sort(J);var Q=H8.pageYOffset||0;return X8.getAll().forEach(function($){return $._sortY=$.trigger?Q+$.trigger.getBoundingClientRect().top:$.start+H8.innerHeight}),W8.sort(J||function($,Z){return($.vars.refreshPriority||0)*-1e6+($.vars.containerAnimation?1e6:$._sortY)-((Z.vars.containerAnimation?1e6:Z._sortY)+(Z.vars.refreshPriority||0)*-1e6)})};X8.observe=function(J){return new u8(J)};X8.normalizeScroll=function(J){if(typeof J>"u")return v7;if(J===!0&&v7)return v7.enable();if(J===!1){v7&&v7.kill(),v7=J;return}var Q=J instanceof u8?J:_O(J);return v7&&v7.target===Q.target&&v7.kill(),zJ(Q.target)&&(v7=Q),Q};X8.core={_getVelocityProp:UK,_inputObserver:VY,_scrollers:Z8,_proxies:I9,bridge:{ss:function(){D9||kJ("scrollStart"),D9=P7()},ref:function(){return A7}}};YY()&&h0.registerPlugin(X8);var b6=matchMedia("(prefers-reduced-motion: reduce)").matches,Z7=(J)=>document.getElementById(J);O$.registerPlugin(X8);function bO(){if(b6)return;document.documentElement.classList.add("enhanced"),O$.from(".hero-content > *, .hero-footer",{y:23,opacity:0,duration:0.85,ease:"power3.out",stagger:0.075,clearProps:"all"}),document.querySelectorAll(".reveal").forEach((J)=>{O$.to(J,{opacity:1,y:0,duration:0.8,ease:"power3.out",scrollTrigger:{trigger:J,start:"top 96%",once:!0},onComplete:()=>J.classList.add("visible")})})}function yO(){let J=document.querySelector(".header"),Q=document.querySelector(".menu-toggle");function $(){J.classList.remove("open"),Q.setAttribute("aria-expanded","false"),Q.setAttribute("aria-label","Открыть меню")}Q.addEventListener("click",()=>{let W=J.classList.toggle("open");Q.setAttribute("aria-expanded",String(W)),Q.setAttribute("aria-label",W?"Закрыть меню":"Открыть меню")}),J.querySelectorAll("nav a").forEach((W)=>W.addEventListener("click",$)),document.addEventListener("keydown",(W)=>{if(W.key==="Escape")$()});let Z=document.querySelector(".ticker"),K=document.querySelector(".ticker-pause");K.addEventListener("click",()=>{let W=Z.classList.toggle("paused");K.setAttribute("aria-pressed",String(W)),K.setAttribute("aria-label",W?"Продолжить бегущую строку":"Приостановить бегущую строку"),K.querySelector(".icon").dataset.icon=W?"play":"pause"})}function xO(){let J=new Date("2026-12-24T00:00:00+03:00").getTime(),Q=Object.fromEntries([...document.querySelectorAll("[data-unit]")].map((Z)=>[Z.dataset.unit,Z]));function $(){let Z=Math.max(0,Math.ceil((J-Date.now())/1000)),K=Math.floor(Z/86400);Z%=86400;let W=Math.floor(Z/3600),H=Math.floor(Z%3600/60),X=Z%60;for(let[G,U]of Object.entries({days:K,hours:W,minutes:H,seconds:X})){let Y=String(U).padStart(2,"0"),N=Q[G];if(N.textContent===Y)continue;if(N.textContent=Y,!b6)N.classList.remove("tick"),requestAnimationFrame(()=>N.classList.add("tick"))}}$(),setInterval($,1000)}function hO(){let J=Z7("pixel-canvas"),Q=J.getContext("2d"),$=0,Z=0,K=!0,W=0.55,H=0.4,X=W,G=H,U=0,N=[[43,24,57],[73,32,89],[124,46,113],[179,67,140],[224,116,172],[246,186,213],[250,229,226]].map((R)=>"rgb("+R.join(",")+")");function q(){$=J.clientWidth,Z=J.clientHeight,J.width=$,J.height=Z,E(0)}function E(R){if(!$||!Z)return;let M=b6?1:R/1650;X+=(W-X)*0.045,G+=(H-G)*0.045,Q.fillStyle="#21172d",Q.fillRect(0,0,$,Z);let L=$>600?8:6,z=Math.ceil($/L),B=Math.ceil(Z/L);for(let k=0;k<z;k++){let A=k/z;for(let D=0;D<B;D++){let V=D/B,P=Math.sin(A*15-M*1.15+Math.sin(V*7+M*0.6)*2.2),S=Math.cos(V*13+A*8+M*0.85+Math.sin(A*8-M)*1.5),_=Math.exp(-((A-X)**2*11+(V-G)**2*9)),y=Math.max(0,Math.min(6,Math.floor(2.6+P*1.8+S*1.55+_*1.3)));Q.fillStyle=N[y],Q.fillRect(k*L+1,D*L+1,L-2,L-2)}}}function F(R){if(K&&!document.hidden&&U++%2===0)E(R);requestAnimationFrame(F)}let O=J.parentElement;if(O.addEventListener("pointermove",(R)=>{let M=O.getBoundingClientRect();W=(R.clientX-M.left)/M.width,H=(R.clientY-M.top)/M.height}),O.addEventListener("pointerleave",()=>{W=0.55,H=0.4}),new ResizeObserver(q).observe(O),new IntersectionObserver(([R])=>{K=R.isIntersecting}).observe(O),q(),!b6)requestAnimationFrame(F)}function fO(){let J=new P9,Q=new QJ({color:13351135,metalness:0.86,roughness:0.21,clearcoat:0.65,clearcoatRoughness:0.15,side:_7}),$=new QJ({color:15326447,metalness:0.94,roughness:0.18,clearcoat:0.8,side:_7}),Z=new QJ({color:8213132,metalness:0.8,roughness:0.28,clearcoat:0.6,side:_7}),K=new aQ({color:3220536,metalness:0.55,roughness:0.32}),W=new QJ({color:14992351,metalness:0.3,roughness:0.12,clearcoat:1,emissive:6958448,emissiveIntensity:0.16});function H(q,E){return 0.35-0.137*q*q-0.046*E*E+0.24*Math.exp(-q*q*4.7-(E+0.14)**2*3)}function X(q,E,F=0.12,O=0,R=0.035){let M=new sQ(q,{depth:F,bevelEnabled:!0,bevelSize:R,bevelThickness:R,bevelSegments:3,steps:1,curveSegments:34}),L=M.attributes.position;for(let B=0;B<L.count;B++)L.setZ(B,L.getZ(B)+H(L.getX(B),L.getY(B))+O);L.needsUpdate=!0,M.computeVertexNormals();let z=new G7(M,E);return J.add(z),z}let G=new t6;G.moveTo(0,1.08),G.bezierCurveTo(0.26,0.64,0.5,0.92,0.79,1.13),G.bezierCurveTo(1.11,1.37,1.58,1.19,2.1,1.83),G.bezierCurveTo(2.25,1.08,2.42,0.58,2.06,0.08),G.bezierCurveTo(1.82,-0.26,1.67,-0.79,1.1,-1.02),G.bezierCurveTo(0.68,-0.85,0.49,-0.41,0.29,-0.45),G.bezierCurveTo(0.2,-0.61,0.12,-0.93,0,-1.1),G.bezierCurveTo(-0.12,-0.93,-0.2,-0.61,-0.29,-0.45),G.bezierCurveTo(-0.49,-0.41,-0.68,-0.85,-1.1,-1.02),G.bezierCurveTo(-1.67,-0.79,-1.82,-0.26,-2.06,0.08),G.bezierCurveTo(-2.42,0.58,-2.25,1.08,-2.1,1.83),G.bezierCurveTo(-1.58,1.19,-1.11,1.37,-0.79,1.13),G.bezierCurveTo(-0.5,0.92,-0.26,0.64,0,1.08);for(let q of[-1,1]){let E=new mJ;E.moveTo(q*0.27,0.1),E.bezierCurveTo(q*0.46,0.68,q*1.12,0.87,q*1.65,0.53),E.bezierCurveTo(q*1.45,0.06,q*0.84,-0.25,q*0.27,0.1),G.holes.push(E)}X(G,Q,0.15,0,0.06);function U(q,E,F){let O=new nQ(q.map(([R,M,L])=>new g(R,M,H(R,M)+L)));J.add(new G7(new iQ(O,44,E,8,!1),F))}for(let q of[-1,1]){let E=new t6,F=(L)=>L*q;E.moveTo(F(0.17),0.54),E.bezierCurveTo(F(0.59),1.08,F(1.15),1.12,F(2.1),1.75),E.bezierCurveTo(F(1.71),0.91,F(1.99),0.35,F(1.47),-0.32),E.bezierCurveTo(F(1.23),-0.57,F(1.13),-0.73,F(1.09),-0.92),E.bezierCurveTo(F(1.06),-0.65,F(1.17),-0.22,F(1.51),0.21),E.bezierCurveTo(F(1.77),0.61,F(0.93),1,F(0.17),0.54),X(E,Z,0.075,0.14,0.04),U([[F(0.29),0.14,0.2],[F(0.6),0.63,0.24],[F(1.08),0.72,0.24],[F(1.59),0.55,0.2]],0.036,$),U([[F(0.31),0.08,0.17],[F(0.65),-0.13,0.19],[F(1.16),-0.04,0.19],[F(1.59),0.31,0.18]],0.023,$),U([[F(0.46),-0.36,0.19],[F(0.75),-0.54,0.23],[F(1.1),-0.79,0.19],[F(1.43),-0.55,0.18],[F(1.81),-0.09,0.16]],0.028,$),U([[F(1.84),0.55,0.2],[F(2),0.9,0.2],[F(2.1),1.3,0.16],[F(2.07),1.66,0.14]],0.025,$);for(let L=0;L<6;L++){let z=F(1.1+L*0.12),B=-0.68+L*0.105,k=new G7(new oQ(0.038,14,8),$);k.position.set(z,B,H(z,B)+0.22),J.add(k)}let O=new G7(new iJ(0.105,0.025,10,26),K);O.position.set(F(2.03),0.17,H(F(2.03),0.17)+0.18),J.add(O);let R=new P9;for(let L=0;L<7;L++){let z=new G7(new iJ(0.073,0.012,6,14),$);z.position.set(F(2.02-L*0.037),0.035-L*0.116,-0.43+Math.sin(L*0.65)*0.065),z.rotation.y=L%2?0.95:0,z.rotation.z=q*0.16,R.add(z)}let M=new G7(new oJ(0.13,0),W);M.scale.y=1.65,M.position.set(F(1.79),-0.88,-0.43),R.add(M),J.add(R)}let Y=new t6;Y.moveTo(0,1.06),Y.bezierCurveTo(0.2,0.49,0.21,0.24,0.14,-0.17),Y.lineTo(0,-0.96),Y.lineTo(-0.14,-0.17),Y.bezierCurveTo(-0.21,0.24,-0.2,0.49,0,1.06),X(Y,$,0.1,0.17,0.025);let N=new G7(new oJ(0.16,0),W);return N.scale.set(0.78,1.5,0.58),N.position.set(0,0.61,H(0,0.61)+0.39),J.add(N),J.position.y=-0.13,J}function vO(){let J=Z7("model"),Q=Z7("model-canvas");if(!Q||!J)return;let $;try{$=new vH({canvas:Q,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{document.querySelector(".model-controls").hidden=!0;return}$.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),$.toneMapping=hQ,$.toneMappingExposure=1.25;let Z=new pQ,K=new d7(34,1,0.1,70);K.position.set(0,0,9.3);let W=new pQ;W.background=new e0(5917289);let H=(S,_,y,o,j,l,n,h=0,$0=0)=>{let c=new G7(new e6(S,_),new lQ({color:new e0(y).multiplyScalar(o),side:_7}));c.position.set(j,l,n),c.rotation.set(h,$0,0),W.add(c)};H(7,3,16771071,4,0,4,0,Math.PI/2,0),H(2.3,9,12627455,3.8,-5,0,1,0,Math.PI/2),H(4,8,16755397,4.6,5,0,1,0,-Math.PI/2),H(6,4,14606331,1.9,0,0,5);let G=new aJ($).fromScene(W,0.045);Z.environment=G.texture,Z.add(new _Z(16771062,4337742,2.1));function U(S,_,y,o,j){let l=new xZ(S,_);l.position.set(y,o,j),Z.add(l)}U(15064319,3.5,-4,4,6),U(16426968,3,4,3,-2),U(14337788,1.5,0,-4,3);let Y=fO(),N=new P9;N.add(Y),Z.add(N);let q=-0.06,E=-0.22,F=-0.06,O=q,R=E,M=F,L=null,z=0,B=!0,k=-1e4;function A(){let S=Math.max(1,J.clientWidth),_=Math.max(1,J.clientHeight);$.setSize(S,_,!1),K.aspect=S/_,K.position.z=Math.max(8.7,8.8/K.aspect),K.updateProjectionMatrix(),$.render(Z,K)}function D(){J.classList.add("loaded")}new ResizeObserver(A).observe(J),new IntersectionObserver(([S])=>{B=S.isIntersecting}).observe(J),J.addEventListener("pointerdown",(S)=>{L={x:S.clientX,y:S.clientY,id:S.pointerId},J.setPointerCapture(S.pointerId),k=performance.now(),z=0}),J.addEventListener("pointermove",(S)=>{if(!L){if(S.pointerType==="mouse"){let o=J.getBoundingClientRect();O=-(S.clientY-o.top-o.height*0.5)/o.height*0.24,k=performance.now()}return}let _=S.clientX-L.x,y=S.clientY-L.y;R+=_*0.009,O=WH.clamp(O+y*0.004,-0.55,0.55),z=_*0.0019,L.x=S.clientX,L.y=S.clientY,k=performance.now()});let V=()=>{L=null,k=performance.now()};J.addEventListener("pointerup",V),J.addEventListener("pointercancel",V),J.addEventListener("lostpointercapture",V),Z7("rotate-left").addEventListener("click",()=>{R-=Math.PI/4,z=0,k=performance.now()}),Z7("rotate-right").addEventListener("click",()=>{R+=Math.PI/4,z=0,k=performance.now()});function P(S){if(B&&!document.hidden){if(!b6&&!L&&S-k>2800)O=Math.sin(S*0.00055)*0.055-0.04,R+=0.0031,M=Math.sin(S*0.00043)*0.04-0.06;if(!L&&!b6)R+=z,z*=0.94;let _=b6?1:0.065;q+=(O-q)*_,E+=(R-E)*_,F+=(M-F)*_,N.rotation.set(q,E,F),N.position.y=b6?0:Math.sin(S*0.00115)*0.055,$.render(Z,K)}requestAnimationFrame(P)}A(),D(),requestAnimationFrame(P),Q.addEventListener("webglcontextlost",()=>{J.classList.remove("loaded")})}function gO(){let J=Z7("audio"),Q=Z7("player-toggle"),$=Z7("music-player"),Z=Z7("audio-progress"),K=[{title:"Backstage",file:"backstage.wav"},{title:"Silver Hour",file:"silver-hour.wav"},{title:"Afterimage",file:"afterimage.wav"}],W=0;J.volume=0.65;let H=(Y)=>Number.isFinite(Y)?Math.floor(Y/60)+":"+String(Math.floor(Y%60)).padStart(2,"0"):"0:00",X=()=>{Z.value=J.duration?J.currentTime/J.duration*100:0,Z7("current-time").textContent=H(J.currentTime),Z7("total-time").textContent=H(J.duration)};async function G(){try{await J.play()}catch{Q.setAttribute("aria-label","Не удалось воспроизвести. Попробовать снова")}}function U(Y,N){if(W=(Y+K.length)%K.length,J.src=""+K[W].file,Z7("track-title").textContent=K[W].title,Z7("track-artist").textContent="Демо-саундтрек / "+String(W+1).padStart(2,"0"),J.load(),X(),N)G()}Q.addEventListener("click",()=>{if(J.paused)G();else J.pause()}),Z7("player-next").addEventListener("click",()=>U(W+1,!J.paused)),Z7("player-prev").addEventListener("click",()=>U(W-1,!J.paused)),J.addEventListener("play",()=>{$.classList.add("playing"),Q.querySelector(".icon").dataset.icon="pause",Q.setAttribute("aria-label","Приостановить музыку")}),J.addEventListener("pause",()=>{$.classList.remove("playing"),Q.querySelector(".icon").dataset.icon="play",Q.setAttribute("aria-label","Воспроизвести музыку")}),J.addEventListener("timeupdate",X),J.addEventListener("loadedmetadata",X),J.addEventListener("ended",()=>U(W+1,!0)),Z.addEventListener("input",()=>{if(J.duration)J.currentTime=J.duration*Z.value/100})}function mO(){let J=Z7("map-art"),Q=J.getContext("2d");function $(){let{clientWidth:H,clientHeight:X}=J;J.width=H,J.height=X,Q.fillStyle="#322d41",Q.fillRect(0,0,H,X),Q.save(),Q.translate(H/2,X/2),Q.rotate(-0.3),Q.translate(-H/2,-X/2);for(let G=-X;G<X*2;G+=52)for(let U=-H;U<H*2;U+=77)Q.fillStyle=Math.abs(Math.floor(U/77)+Math.floor(G/52))%4===0?"#423b51":"#3c354c",Q.fillRect(U+4,G+4,65,41),Q.fillStyle="#4b435b",Q.fillRect(U+11,G+9,20,27),Q.fillRect(U+37,G+12,24,13);Q.strokeStyle="#6b5b79",Q.lineWidth=7;for(let G=-H;G<H*2;G+=154)Q.beginPath(),Q.moveTo(G,-X),Q.lineTo(G,X*2),Q.stroke();Q.strokeStyle="#5e516b",Q.lineWidth=5;for(let G=-X;G<X*2;G+=104)Q.beginPath(),Q.moveTo(-H,G),Q.lineTo(H*2,G),Q.stroke();Q.restore(),Q.strokeStyle="#90819e",Q.lineWidth=10,Q.beginPath(),Q.moveTo(-10,X*0.77),Q.bezierCurveTo(H*0.24,X*0.35,H*0.53,X*1.15,H+10,X*0.12),Q.stroke(),Q.strokeStyle="#676d90",Q.lineWidth=17,Q.beginPath(),Q.moveTo(H*0.12,-15),Q.bezierCurveTo(H*0.4,X*0.35,H*0.31,X*0.8,H*0.8,X+15),Q.stroke(),Q.strokeStyle="#8084a6",Q.lineWidth=2,Q.stroke()}new ResizeObserver($).observe(J.parentElement),$();let Z=Z7("load-map"),K=Z7("map-frame"),W=Z7("close-map");Z.addEventListener("click",()=>{K.src="https://yandex.ru/map-widget/v1/?ll=37.617635%2C55.755814&z=11&theme=dark",K.hidden=!1,W.hidden=!1,Z.setAttribute("aria-expanded","true"),W.focus()}),W.addEventListener("click",()=>{K.hidden=!0,K.removeAttribute("src"),W.hidden=!0,Z.setAttribute("aria-expanded","false"),Z.focus()})}yO();xO();bO();gO();mO();hO();vO();})();
