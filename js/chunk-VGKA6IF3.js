import{Aa as W,C as at,Ca as bt,Ea as wn,Ia as ee,J as Oe,K as Ce,Ka as bn,L as xn,M as Tn,Ma as ne,N as Jt,O as ht,P as xt,Pa as Vt,Rb as Q,S as wt,Ta as _n,U as gn,V as vn,Va as ze,Vb as G,W as An,Wa as Ue,X as Qt,Xa as Ve,Y as te,Za as He,c as bi,f as Le,g as yn,h as hn,ha as et,ja as N,sa as Z,za as lt}from"./chunk-QJRCL6VO.js";G();var _t=Math.pow(2,-24),Ht=Symbol("SKIP_GENERATION"),ie={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ht]:!1};G();G();var J=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,o=-1/0;for(let r=0,s=t.length;r<s;r++){let c=t[r][e];n=c<n?c:n,o=c>o?c:o}this.min=n,this.max=o}setFromPoints(t,e){let n=1/0,o=-1/0;for(let r=0,s=e.length;r<s;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,o=c>o?c:o}this.min=n,this.max=o}isSeparated(t){return this.min>t.max||t.min>this.max}};J.prototype.setFromBox=(function(){let i=new N;return function(e,n){let o=n.min,r=n.max,s=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let p=0;p<=1;p++)for(let u=0;u<=1;u++){i.x=o.x*c+r.x*(1-c),i.y=o.y*p+r.y*(1-p),i.z=o.z*u+r.z*(1-u);let f=e.dot(i);s=Math.min(f,s),a=Math.max(f,a)}this.min=s,this.max=a}})();G();G();var _i=(function(){let i=new N,t=new N,e=new N;return function(o,r,s){let a=o.start,c=i,p=r.start,u=t;e.subVectors(a,p),i.subVectors(o.end,o.start),t.subVectors(r.end,r.start);let f=e.dot(u),l=u.dot(c),d=u.dot(u),T=e.dot(c),g=c.dot(c)*d-l*l,v,m;g!==0?v=(f*l-T*d)/g:v=0,m=(f+v*l)/d,s.x=v,s.y=m}})(),kt=(function(){let i=new et,t=new N,e=new N;return function(o,r,s,a){_i(o,r,i);let c=i.x,p=i.y;if(c>=0&&c<=1&&p>=0&&p<=1){o.at(c,s),r.at(p,a);return}else if(c>=0&&c<=1){p<0?r.at(0,a):r.at(1,a),o.closestPointToPoint(a,!0,s);return}else if(p>=0&&p<=1){c<0?o.at(0,s):o.at(1,s),r.closestPointToPoint(s,!0,a);return}else{let u;c<0?u=o.start:u=o.end;let f;p<0?f=r.start:f=r.end;let l=t,d=e;if(o.closestPointToPoint(f,!0,t),r.closestPointToPoint(u,!0,e),l.distanceToSquared(f)<=d.distanceToSquared(u)){s.copy(l),a.copy(f);return}else{s.copy(u),a.copy(d);return}}}})(),Bn=(function(){let i=new N,t=new N,e=new ee,n=new Q;return function(r,s){let{radius:a,center:c}=r,{a:p,b:u,c:f}=s;if(n.start=p,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=p,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let A=s.getPlane(e);if(Math.abs(A.distanceToPoint(c))<=a){let v=A.projectPoint(c,t);if(s.containsPoint(v))return!0}return!1}})();var Bi=["x","y","z"],rt=1e-15,Sn=rt*rt;function tt(i){return Math.abs(i)<rt}var X=class extends lt{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new J),this.points=[this.a,this.b,this.c],this.plane=new ee,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Q,this.needsUpdate=!0}intersectsSphere(t){return Bn(t,this)}update(){let t=this.a,e=this.b,n=this.c,o=this.points,r=this.satAxes,s=this.satBounds,a=r[0],c=s[0];this.getNormal(a),c.setFromPoints(a,o);let p=r[1],u=s[1];p.subVectors(t,e),u.setFromPoints(p,o);let f=r[2],l=s[2];f.subVectors(e,n),l.setFromPoints(f,o);let d=r[3],T=s[3];d.subVectors(n,t),T.setFromPoints(d,o);let A=p.length(),g=f.length(),v=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,A<rt?g<rt||v<rt?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<rt?v<rt?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):v<rt&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};X.prototype.closestPointToSegment=(function(){let i=new N,t=new N,e=new Q;return function(o,r=null,s=null){this.needsUpdate&&this.update();let{start:a,end:c}=o,p=this.points,u,f=1/0,l=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(c);if(l*d<0&&this.plane.intersectLine(o,i)!==null&&this.containsPoint(i))return r&&r.copy(i),s&&s.copy(i),0;for(let T=0;T<3;T++){let A=(T+1)%3;e.start.copy(p[T]),e.end.copy(p[A]),kt(e,o,i,t),u=i.distanceToSquared(t),u<f&&(f=u,r&&r.copy(i),s&&s.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),s&&s.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),s&&s.copy(c)),Math.sqrt(f)}})();X.prototype.intersectsTriangle=(function(){let i=new X,t=new J,e=new J,n=new N,o=new N,r=new N,s=new N,a=new Q,c=new Q,p=new N,u=new et,f=new et;function l(h,y,x,S){let _=n;!h.isDegenerateIntoPoint&&!h.isDegenerateIntoSegment?_.copy(h.plane.normal):_.copy(y.plane.normal);let B=h.satBounds,I=h.satAxes;for(let b=1;b<4;b++){let E=B[b],D=I[b];if(t.setFromPoints(D,y.points),E.isSeparated(t)||(s.copy(_).cross(D),t.setFromPoints(s,h.points),e.setFromPoints(s,y.points),t.isSeparated(e)))return!1}let w=y.satBounds,P=y.satAxes;for(let b=1;b<4;b++){let E=w[b],D=P[b];if(t.setFromPoints(D,h.points),E.isSeparated(t)||(s.crossVectors(_,D),t.setFromPoints(s,h.points),e.setFromPoints(s,y.points),t.isSeparated(e)))return!1}return x&&(S||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),x.start.set(0,0,0),x.end.set(0,0,0)),!0}function d(h,y,x,S,_,B,I,w,P,b,E){let D=I/(I-w);b.x=S+(_-S)*D,E.start.subVectors(y,h).multiplyScalar(D).add(h),D=I/(I-P),b.y=S+(B-S)*D,E.end.subVectors(x,h).multiplyScalar(D).add(h)}function T(h,y,x,S,_,B,I,w,P,b,E){if(_>0)d(h.c,h.a,h.b,S,y,x,P,I,w,b,E);else if(B>0)d(h.b,h.a,h.c,x,y,S,w,I,P,b,E);else if(w*P>0||I!=0)d(h.a,h.b,h.c,y,x,S,I,w,P,b,E);else if(w!=0)d(h.b,h.a,h.c,x,y,S,w,I,P,b,E);else if(P!=0)d(h.c,h.a,h.b,S,y,x,P,I,w,b,E);else return!0;return!1}function A(h,y,x,S){let _=y.degenerateSegment,B=h.plane.distanceToPoint(_.start),I=h.plane.distanceToPoint(_.end);return tt(B)?tt(I)?l(h,y,x,S):(x&&(x.start.copy(_.start),x.end.copy(_.start)),h.containsPoint(_.start)):tt(I)?(x&&(x.start.copy(_.end),x.end.copy(_.end)),h.containsPoint(_.end)):h.plane.intersectLine(_,n)!=null?(x&&(x.start.copy(n),x.end.copy(n)),h.containsPoint(n)):!1}function g(h,y,x){let S=y.a;return tt(h.plane.distanceToPoint(S))&&h.containsPoint(S)?(x&&(x.start.copy(S),x.end.copy(S)),!0):!1}function v(h,y,x){let S=h.degenerateSegment,_=y.a;return S.closestPointToPoint(_,!0,n),_.distanceToSquared(n)<Sn?(x&&(x.start.copy(_),x.end.copy(_)),!0):!1}function m(h,y,x,S){if(h.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let _=h.degenerateSegment,B=y.degenerateSegment,I=o,w=r;_.delta(I),B.delta(w);let P=n.subVectors(B.start,_.start),b=I.x*w.y-I.y*w.x;if(tt(b))return!1;let E=(P.x*w.y-P.y*w.x)/b,D=-(I.x*P.y-I.y*P.x)/b;if(E<0||E>1||D<0||D>1)return!1;let F=_.start.z+I.z*E,U=B.start.z+w.z*D;return tt(F-U)?(x&&(x.start.copy(_.start).addScaledVector(I,E),x.end.copy(_.start).addScaledVector(I,E)),!0):!1}else return y.isDegenerateIntoPoint?v(h,y,x):A(y,h,x,S);else{if(h.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(h.a)<Sn?(x&&(x.start.copy(h.a),x.end.copy(h.a)),!0):!1:y.isDegenerateIntoSegment?v(y,h,x):g(y,h,x);if(y.isDegenerateIntoPoint)return g(h,y,x);if(y.isDegenerateIntoSegment)return A(h,y,x,S)}}return function(y,x=null,S=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(i.copy(y),i.update(),y=i);let _=m(this,y,x,S);if(_!==void 0)return _;let B=this.plane,I=y.plane,w=I.distanceToPoint(this.a),P=I.distanceToPoint(this.b),b=I.distanceToPoint(this.c);tt(w)&&(w=0),tt(P)&&(P=0),tt(b)&&(b=0);let E=w*P,D=w*b;if(E>0&&D>0)return!1;let F=B.distanceToPoint(y.a),U=B.distanceToPoint(y.b),ct=B.distanceToPoint(y.c);tt(F)&&(F=0),tt(U)&&(U=0),tt(ct)&&(ct=0);let zt=F*U,Ut=F*ct;if(zt>0&&Ut>0)return!1;o.copy(B.normal),r.copy(I.normal);let Ne=o.cross(r),Fe=0,Me=Math.abs(Ne.x),mn=Math.abs(Ne.y);mn>Me&&(Me=mn,Fe=1),Math.abs(Ne.z)>Me&&(Fe=2);let At=Bi[Fe],xi=this.a[At],Ti=this.b[At],gi=this.c[At],vi=y.a[At],Ai=y.b[At],wi=y.c[At];if(T(this,xi,Ti,gi,E,D,w,P,b,u,a))return l(this,y,x,S);if(T(y,vi,Ai,wi,zt,Ut,F,U,ct,f,c))return l(this,y,x,S);if(u.y<u.x){let Re=u.y;u.y=u.x,u.x=Re,p.copy(a.start),a.start.copy(a.end),a.end.copy(p)}if(f.y<f.x){let Re=f.y;f.y=f.x,f.x=Re,p.copy(c.start),c.start.copy(c.end),c.end.copy(p)}return u.y<f.x||f.y<u.x?!1:(x&&(f.x>u.x?x.start.copy(c.start):x.start.copy(a.start),f.y<u.y?x.end.copy(c.end):x.end.copy(a.end)),!0)}})();X.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();X.prototype.distanceToTriangle=(function(){let i=new N,t=new N,e=["a","b","c"],n=new Q,o=new Q;return function(s,a=null,c=null){let p=a||c?n:null;if(this.intersectsTriangle(s,p,!0))return(a||c)&&(a&&p.getCenter(a),c&&p.getCenter(c)),0;let u=1/0;for(let f=0;f<3;f++){let l,d=e[f],T=s[d];this.closestPointToPoint(T,i),l=T.distanceToSquared(i),l<u&&(u=l,a&&a.copy(i),c&&c.copy(T));let A=this[d];s.closestPointToPoint(A,i),l=A.distanceToSquared(i),l<u&&(u=l,a&&a.copy(A),c&&c.copy(i))}for(let f=0;f<3;f++){let l=e[f],d=e[(f+1)%3];n.set(this[l],this[d]);for(let T=0;T<3;T++){let A=e[T],g=e[(T+1)%3];o.set(s[A],s[g]),kt(n,o,i,t);let v=i.distanceToSquared(t);v<u&&(u=v,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var k=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new Z,this.invMatrix=new Z,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new J),this.alignedSatBounds=new Array(3).fill().map(()=>new J),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};k.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,o=this.points;for(let p=0;p<=1;p++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let l=1*p|2*u|4*f,d=o[l];d.x=p?n.x:e.x,d.y=u?n.y:e.y,d.z=f?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,s=this.satAxes,a=o[0];for(let p=0;p<3;p++){let u=s[p],f=r[p],l=1<<p,d=o[l];u.subVectors(a,d),f.setFromPoints(u,o)}let c=this.alignedSatBounds;c[0].setFromPointsField(o,"x"),c[1].setFromPointsField(o,"y"),c[2].setFromPointsField(o,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();k.prototype.intersectsBox=(function(){let i=new J;return function(e){this.needsUpdate&&this.update();let n=e.min,o=e.max,r=this.satBounds,s=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=o.x,a[0].isSeparated(i)||(i.min=n.y,i.max=o.y,a[1].isSeparated(i))||(i.min=n.z,i.max=o.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let p=s[c],u=r[c];if(i.setFromBox(p,e),u.isSeparated(i))return!1}return!0}})();k.prototype.intersectsTriangle=(function(){let i=new X,t=new Array(3),e=new J,n=new J,o=new N;return function(s){this.needsUpdate&&this.update(),s.isExtendedTriangle?s.needsUpdate&&s.update():(i.copy(s),i.update(),s=i);let a=this.satBounds,c=this.satAxes;t[0]=s.a,t[1]=s.b,t[2]=s.c;for(let l=0;l<3;l++){let d=a[l],T=c[l];if(e.setFromPoints(T,t),d.isSeparated(e))return!1}let p=s.satBounds,u=s.satAxes,f=this.points;for(let l=0;l<3;l++){let d=p[l],T=u[l];if(e.setFromPoints(T,f),d.isSeparated(e))return!1}for(let l=0;l<3;l++){let d=c[l];for(let T=0;T<4;T++){let A=u[T];if(o.crossVectors(d,A),e.setFromPoints(o,t),n.setFromPoints(o,f),e.isSeparated(n))return!1}}return!0}})();k.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();k.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();k.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Q),e=new Array(12).fill().map(()=>new Q),n=new N,o=new N;return function(s,a=0,c=null,p=null){if(this.needsUpdate&&this.update(),this.intersectsBox(s))return(c||p)&&(s.getCenter(o),this.closestPointToPoint(o,n),s.clampPoint(n,o),c&&c.copy(n),p&&p.copy(o)),0;let u=a*a,f=s.min,l=s.max,d=this.points,T=1/0;for(let g=0;g<8;g++){let v=d[g];o.copy(v).clamp(f,l);let m=v.distanceToSquared(o);if(m<T&&(T=m,c&&c.copy(v),p&&p.copy(o),m<u))return Math.sqrt(m)}let A=0;for(let g=0;g<3;g++)for(let v=0;v<=1;v++)for(let m=0;m<=1;m++){let h=(g+1)%3,y=(g+2)%3,x=v<<h|m<<y,S=1<<g|v<<h|m<<y,_=d[x],B=d[S];t[A].set(_,B);let w=i[g],P=i[h],b=i[y],E=e[A],D=E.start,F=E.end;D[w]=f[w],D[P]=v?f[P]:l[P],D[b]=m?f[b]:l[b],F[w]=l[w],F[P]=v?f[P]:l[P],F[b]=m?f[b]:l[b],A++}for(let g=0;g<=1;g++)for(let v=0;v<=1;v++)for(let m=0;m<=1;m++){o.x=g?l.x:f.x,o.y=v?l.y:f.y,o.z=m?l.z:f.z,this.closestPointToPoint(o,n);let h=o.distanceToSquared(n);if(h<T&&(T=h,c&&c.copy(n),p&&p.copy(o),h<u))return Math.sqrt(h)}for(let g=0;g<12;g++){let v=t[g];for(let m=0;m<12;m++){let h=e[m];kt(v,h,n,o);let y=n.distanceToSquared(o);if(y<T&&(T=y,c&&c.copy(n),p&&p.copy(o),y<u))return Math.sqrt(y)}}return Math.sqrt(T)}})();var ft=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var ke=class extends ft{constructor(){super(()=>new X)}},$=new ke;G();var qt=new N,qe=new N;function In(i,t,e={},n=0,o=1/0){let r=n*n,s=o*o,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(qt.copy(t).clamp(u.min,u.max),qt.distanceToSquared(t)),intersectsBounds:(u,f,l)=>l<a&&l<s,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,qt);let l=t.distanceToSquared(qt);return l<a&&(qe.copy(qt),a=l,c=f),l<r}}),a===1/0)return null;let p=Math.sqrt(a);return e.point?e.point.copy(qe):e.point=qe.clone(),e.distance=p,e.faceIndex=c,e}function R(i,t){return t[i+15]===65535}function L(i,t){return t[i+6]}function z(i,t){return t[i+14]}function O(i){return i+8}function C(i,t){let e=t[i+6];return i+e*8}function ut(i,t){return t[i+7]}G();var oe=parseInt("187")>=169,Ii=parseInt("187")<=161,Tt=new N,gt=new N,vt=new N,se=new et,re=new et,ce=new et,Pn=new N,En=new N,Dn=new N,Gt=new N;function Pi(i,t,e,n,o,r,s,a){let c;if(r===yn?c=i.intersectTriangle(n,e,t,!0,o):c=i.intersectTriangle(t,e,n,r!==hn,o),c===null)return null;let p=i.origin.distanceTo(o);return p<s||p>a?null:{distance:p,point:o.clone()}}function Nn(i,t,e,n,o,r,s,a,c,p,u){Tt.fromBufferAttribute(t,r),gt.fromBufferAttribute(t,s),vt.fromBufferAttribute(t,a);let f=Pi(i,Tt,gt,vt,Gt,c,p,u);if(f){if(n){se.fromBufferAttribute(n,r),re.fromBufferAttribute(n,s),ce.fromBufferAttribute(n,a),f.uv=new et;let d=lt.getInterpolation(Gt,Tt,gt,vt,se,re,ce,f.uv);oe||(f.uv=d)}if(o){se.fromBufferAttribute(o,r),re.fromBufferAttribute(o,s),ce.fromBufferAttribute(o,a),f.uv1=new et;let d=lt.getInterpolation(Gt,Tt,gt,vt,se,re,ce,f.uv1);oe||(f.uv1=d),Ii&&(f.uv2=f.uv1)}if(e){Pn.fromBufferAttribute(e,r),En.fromBufferAttribute(e,s),Dn.fromBufferAttribute(e,a),f.normal=new N;let d=lt.getInterpolation(Gt,Tt,gt,vt,Pn,En,Dn,f.normal);f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1),oe||(f.normal=d)}let l={a:r,b:s,c:a,normal:new N,materialIndex:0};if(lt.getNormal(Tt,gt,vt,l.normal),f.face=l,f.faceIndex=r,oe){let d=new N;lt.getBarycoord(Gt,Tt,gt,vt,d),f.barycoord=d}}return f}function Fn(i){return i&&i.isMaterial?i.side:i}function Bt(i,t,e,n,o,r,s){let a=n*3,c=a+0,p=a+1,u=a+2,{index:f,groups:l}=i;i.index&&(c=f.getX(c),p=f.getX(p),u=f.getX(u));let{position:d,normal:T,uv:A,uv1:g}=i.attributes;if(Array.isArray(t)){let v=n*3;for(let m=0,h=l.length;m<h;m++){let{start:y,count:x,materialIndex:S}=l[m];if(v>=y&&v<y+x){let _=Fn(t[S]),B=Nn(e,d,T,A,g,c,p,u,_,r,s);if(B)if(B.faceIndex=n,B.face.materialIndex=S,o)o.push(B);else return B}}}else{let v=Fn(t),m=Nn(e,d,T,A,g,c,p,u,v,r,s);if(m)if(m.faceIndex=n,m.face.materialIndex=0,o)o.push(m);else return m}return null}function H(i,t,e,n){let o=i.a,r=i.b,s=i.c,a=t,c=t+1,p=t+2;e&&(a=e.getX(a),c=e.getX(c),p=e.getX(p)),o.x=n.getX(a),o.y=n.getY(a),o.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),s.x=n.getX(p),s.y=n.getY(p),s.z=n.getZ(p)}function Mn(i,t,e,n,o,r,s,a){let{geometry:c,_indirectBuffer:p}=i;for(let u=n,f=n+o;u<f;u++)Bt(c,t,e,u,r,s,a)}function Rn(i,t,e,n,o,r,s){let{geometry:a,_indirectBuffer:c}=i,p=1/0,u=null;for(let f=n,l=n+o;f<l;f++){let d;d=Bt(a,t,e,f,null,r,s),d&&d.distance<p&&(u=d,p=d.distance)}return u}function Ln(i,t,e,n,o,r,s){let{geometry:a}=e,{index:c}=a,p=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let l;if(l=u,H(s,l*3,c,p),s.needsUpdate=!0,n(s,l,o,r))return!0}return!1}function On(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,o=e.attributes.position,r,s,a,c,p=0,u=i._roots;for(let l=0,d=u.length;l<d;l++)r=u[l],s=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,p),p+=r.byteLength;function f(l,d,T=!1){let A=l*2;if(R(A,a)){let g=L(l,s),v=z(A,a),m=1/0,h=1/0,y=1/0,x=-1/0,S=-1/0,_=-1/0;for(let B=3*g,I=3*(g+v);B<I;B++){let w=n[B],P=o.getX(w),b=o.getY(w),E=o.getZ(w);P<m&&(m=P),P>x&&(x=P),b<h&&(h=b),b>S&&(S=b),E<y&&(y=E),E>_&&(_=E)}return c[l+0]!==m||c[l+1]!==h||c[l+2]!==y||c[l+3]!==x||c[l+4]!==S||c[l+5]!==_?(c[l+0]=m,c[l+1]=h,c[l+2]=y,c[l+3]=x,c[l+4]=S,c[l+5]=_,!0):!1}else{let g=O(l),v=C(l,s),m=T,h=!1,y=!1;if(t){if(!m){let w=g/8+d/32,P=v/8+d/32;h=t.has(w),y=t.has(P),m=!h&&!y}}else h=!0,y=!0;let x=m||h,S=m||y,_=!1;x&&(_=f(g,d,m));let B=!1;S&&(B=f(v,d,m));let I=_||B;if(I)for(let w=0;w<3;w++){let P=g+w,b=v+w,E=c[P],D=c[P+3],F=c[b],U=c[b+3];c[l+w]=E<F?E:F,c[l+w+3]=D>U?D:U}return I}}}function K(i,t,e,n,o){let r,s,a,c,p,u,f=1/e.direction.x,l=1/e.direction.y,d=1/e.direction.z,T=e.origin.x,A=e.origin.y,g=e.origin.z,v=t[i],m=t[i+3],h=t[i+1],y=t[i+3+1],x=t[i+2],S=t[i+3+2];return f>=0?(r=(v-T)*f,s=(m-T)*f):(r=(m-T)*f,s=(v-T)*f),l>=0?(a=(h-A)*l,c=(y-A)*l):(a=(y-A)*l,c=(h-A)*l),r>c||a>s||((a>r||isNaN(r))&&(r=a),(c<s||isNaN(s))&&(s=c),d>=0?(p=(x-g)*d,u=(S-g)*d):(p=(S-g)*d,u=(x-g)*d),r>u||p>s)?!1:((p>r||r!==r)&&(r=p),(u<s||s!==s)&&(s=u),r<=o&&s>=n)}var Ge=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},M=new Ge;function Cn(i,t,e,n,o,r,s,a){let{geometry:c,_indirectBuffer:p}=i;for(let u=n,f=n+o;u<f;u++){let l=p?p[u]:u;Bt(c,t,e,l,r,s,a)}}function zn(i,t,e,n,o,r,s){let{geometry:a,_indirectBuffer:c}=i,p=1/0,u=null;for(let f=n,l=n+o;f<l;f++){let d;d=Bt(a,t,e,c?c[f]:f,null,r,s),d&&d.distance<p&&(u=d,p=d.distance)}return u}function Un(i,t,e,n,o,r,s){let{geometry:a}=e,{index:c}=a,p=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let l;if(l=e.resolveTriangleIndex(u),H(s,l*3,c,p),s.needsUpdate=!0,n(s,l,o,r))return!0}return!1}function Vn(i,t,e,n,o,r,s){M.setBuffer(i._roots[t]),K(0,M.float32Array,n,r,s)&&Xe(0,i,e,n,o,r,s),M.clearBuffer()}function Xe(i,t,e,n,o,r,s){let{float32Array:a,uint16Array:c,uint32Array:p}=M,u=i*2;if(R(u,c)){let l=L(i,p),d=z(u,c);Mn(t,e,n,l,d,o,r,s)}else{let l=O(i);K(l,a,n,r,s)&&Xe(l,t,e,n,o,r,s);let d=C(i,p);K(d,a,n,r,s)&&Xe(d,t,e,n,o,r,s)}}var Ei=["x","y","z"];function Hn(i,t,e,n,o,r){M.setBuffer(i._roots[t]);let s=null;return K(0,M.float32Array,n,o,r)&&(s=Ye(0,i,e,n,o,r)),M.clearBuffer(),s}function Ye(i,t,e,n,o,r){let{float32Array:s,uint16Array:a,uint32Array:c}=M,p=i*2;if(R(p,a)){let f=L(i,c),l=z(p,a);return Rn(t,e,n,f,l,o,r)}else{let f=ut(i,c),l=Ei[f],T=n.direction[l]>=0,A,g;T?(A=O(i),g=C(i,c)):(A=C(i,c),g=O(i));let m=K(A,s,n,o,r)?Ye(A,t,e,n,o,r):null;if(m){let x=m.point[l];if(T?x<=s[g+f]:x>=s[g+f+3])return m}let y=K(g,s,n,o,r)?Ye(g,t,e,n,o,r):null;return m&&y?m.distance<=y.distance?m:y:m||y||null}}G();function V(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Xt(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let o=i[n+3]-i[n];o>e&&(e=o,t=n)}return t}function We(i,t,e){for(let n=0;n<3;n++){let o=t[i+2*n],r=t[i+2*n+1],s=o-r,a=o+r;s<e[n]&&(e[n]=s),a>e[n+3]&&(e[n+3]=a)}}function le(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}G();function Yt(i){return i.index?i.index.count:i.attributes.position.count}function pt(i){return Yt(i)/3}function Ke(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function kn(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,o=Ke(e,n);i.setIndex(new bt(o,1));for(let r=0;r<e;r++)o[r]=r}}function Di(i,t,e){let n=Yt(i)/e,o=t||i.drawRange,r=o.start/e,s=(o.start+o.count)/e,a=Math.max(0,r),c=Math.min(n,s)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function Ni(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Ze(i,t,e){let n=Di(i,t,e),o=Ni(i,e);if(!o.length)return[n];let r=[],s=n.offset,a=n.offset+n.count,c=Yt(i)/e,p=[];for(let l of o){let{offset:d,count:T}=l,A=d,g=isFinite(T)?T:c-d,v=d+g;A<a&&v>s&&(p.push({pos:Math.max(s,A),isStart:!0}),p.push({pos:Math.min(a,v),isStart:!1}))}p.sort((l,d)=>l.pos!==d.pos?l.pos-d.pos:l.type==="end"?-1:1);let u=0,f=null;for(let l of p){let d=l.pos;u!==0&&d!==f&&r.push({offset:f,count:d-f}),u+=l.isStart?1:-1,f=d}return r}var fe=new W,St=new X,It=new X,Wt=new Z,qn=new k,ue=new k;function Gn(i,t,e,n){M.setBuffer(i._roots[t]);let o=$e(0,i,e,n);return M.clearBuffer(),o}function $e(i,t,e,n,o=null){let{float32Array:r,uint16Array:s,uint32Array:a}=M,c=i*2;if(o===null&&(e.boundingBox||e.computeBoundingBox(),qn.set(e.boundingBox.min,e.boundingBox.max,n),o=qn),R(c,s)){let u=t.geometry,f=u.index,l=u.attributes.position,d=e.index,T=e.attributes.position,A=L(i,a),g=z(c,s);if(Wt.copy(n).invert(),e.boundsTree)return V(i,r,ue),ue.matrix.copy(Wt),ue.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:m=>ue.intersectsBox(m),intersectsTriangle:m=>{m.a.applyMatrix4(n),m.b.applyMatrix4(n),m.c.applyMatrix4(n),m.needsUpdate=!0;for(let h=A*3,y=(g+A)*3;h<y;h+=3)if(H(It,h,f,l),It.needsUpdate=!0,m.intersectsTriangle(It))return!0;return!1}});{let v=pt(e);for(let m=A*3,h=(g+A)*3;m<h;m+=3){H(St,m,f,l),St.a.applyMatrix4(Wt),St.b.applyMatrix4(Wt),St.c.applyMatrix4(Wt),St.needsUpdate=!0;for(let y=0,x=v*3;y<x;y+=3)if(H(It,y,d,T),It.needsUpdate=!0,St.intersectsTriangle(It))return!0}}}else{let u=O(i),f=C(i,a);return V(u,r,fe),!!(o.intersectsBox(fe)&&$e(u,t,e,n,o)||(V(f,r,fe),o.intersectsBox(fe)&&$e(f,t,e,n,o)))}}G();var de=new Z,je=new k,Kt=new k,Fi=new N,Mi=new N,Ri=new N,Li=new N;function Xn(i,t,e,n={},o={},r=0,s=1/0){t.boundingBox||t.computeBoundingBox(),je.set(t.boundingBox.min,t.boundingBox.max,e),je.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,p=a.index,u=t.attributes.position,f=t.index,l=$.getPrimitive(),d=$.getPrimitive(),T=Fi,A=Mi,g=null,v=null;o&&(g=Ri,v=Li);let m=1/0,h=null,y=null;return de.copy(e).invert(),Kt.matrix.copy(de),i.shapecast({boundsTraverseOrder:x=>je.distanceToBox(x),intersectsBounds:(x,S,_)=>_<m&&_<s?(S&&(Kt.min.copy(x.min),Kt.max.copy(x.max),Kt.needsUpdate=!0),!0):!1,intersectsRange:(x,S)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:B=>Kt.distanceToBox(B),intersectsBounds:(B,I,w)=>w<m&&w<s,intersectsRange:(B,I)=>{for(let w=B,P=B+I;w<P;w++){H(d,3*w,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=x,E=x+S;b<E;b++){H(l,3*b,p,c),l.needsUpdate=!0;let D=l.distanceToTriangle(d,T,g);if(D<m&&(A.copy(T),v&&v.copy(g),m=D,h=b,y=w),D<r)return!0}}}});{let _=pt(t);for(let B=0,I=_;B<I;B++){H(d,3*B,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let w=x,P=x+S;w<P;w++){H(l,3*w,p,c),l.needsUpdate=!0;let b=l.distanceToTriangle(d,T,g);if(b<m&&(A.copy(T),v&&v.copy(g),m=b,h=w,y=B),b<r)return!0}}}}}),$.releasePrimitive(l),$.releasePrimitive(d),m===1/0?null:(n.point?n.point.copy(A):n.point=A.clone(),n.distance=m,n.faceIndex=h,o&&(o.point?o.point.copy(v):o.point=v.clone(),o.point.applyMatrix4(de),A.applyMatrix4(de),o.distance=A.sub(o.point).length(),o.faceIndex=y),n)}function Yn(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,o=e.attributes.position,r,s,a,c,p=0,u=i._roots;for(let l=0,d=u.length;l<d;l++)r=u[l],s=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,p),p+=r.byteLength;function f(l,d,T=!1){let A=l*2;if(R(A,a)){let g=L(l,s),v=z(A,a),m=1/0,h=1/0,y=1/0,x=-1/0,S=-1/0,_=-1/0;for(let B=g,I=g+v;B<I;B++){let w=3*i.resolveTriangleIndex(B);for(let P=0;P<3;P++){let b=w+P;b=n?n[b]:b;let E=o.getX(b),D=o.getY(b),F=o.getZ(b);E<m&&(m=E),E>x&&(x=E),D<h&&(h=D),D>S&&(S=D),F<y&&(y=F),F>_&&(_=F)}}return c[l+0]!==m||c[l+1]!==h||c[l+2]!==y||c[l+3]!==x||c[l+4]!==S||c[l+5]!==_?(c[l+0]=m,c[l+1]=h,c[l+2]=y,c[l+3]=x,c[l+4]=S,c[l+5]=_,!0):!1}else{let g=O(l),v=C(l,s),m=T,h=!1,y=!1;if(t){if(!m){let w=g/8+d/32,P=v/8+d/32;h=t.has(w),y=t.has(P),m=!h&&!y}}else h=!0,y=!0;let x=m||h,S=m||y,_=!1;x&&(_=f(g,d,m));let B=!1;S&&(B=f(v,d,m));let I=_||B;if(I)for(let w=0;w<3;w++){let P=g+w,b=v+w,E=c[P],D=c[P+3],F=c[b],U=c[b+3];c[l+w]=E<F?E:F,c[l+w+3]=D>U?D:U}return I}}}function Wn(i,t,e,n,o,r,s){M.setBuffer(i._roots[t]),K(0,M.float32Array,n,r,s)&&Je(0,i,e,n,o,r,s),M.clearBuffer()}function Je(i,t,e,n,o,r,s){let{float32Array:a,uint16Array:c,uint32Array:p}=M,u=i*2;if(R(u,c)){let l=L(i,p),d=z(u,c);Cn(t,e,n,l,d,o,r,s)}else{let l=O(i);K(l,a,n,r,s)&&Je(l,t,e,n,o,r,s);let d=C(i,p);K(d,a,n,r,s)&&Je(d,t,e,n,o,r,s)}}var Oi=["x","y","z"];function Kn(i,t,e,n,o,r){M.setBuffer(i._roots[t]);let s=null;return K(0,M.float32Array,n,o,r)&&(s=Qe(0,i,e,n,o,r)),M.clearBuffer(),s}function Qe(i,t,e,n,o,r){let{float32Array:s,uint16Array:a,uint32Array:c}=M,p=i*2;if(R(p,a)){let f=L(i,c),l=z(p,a);return zn(t,e,n,f,l,o,r)}else{let f=ut(i,c),l=Oi[f],T=n.direction[l]>=0,A,g;T?(A=O(i),g=C(i,c)):(A=C(i,c),g=O(i));let m=K(A,s,n,o,r)?Qe(A,t,e,n,o,r):null;if(m){let x=m.point[l];if(T?x<=s[g+f]:x>=s[g+f+3])return m}let y=K(g,s,n,o,r)?Qe(g,t,e,n,o,r):null;return m&&y?m.distance<=y.distance?m:y:m||y||null}}G();var me=new W,Pt=new X,Et=new X,Zt=new Z,Zn=new k,ye=new k;function $n(i,t,e,n){M.setBuffer(i._roots[t]);let o=tn(0,i,e,n);return M.clearBuffer(),o}function tn(i,t,e,n,o=null){let{float32Array:r,uint16Array:s,uint32Array:a}=M,c=i*2;if(o===null&&(e.boundingBox||e.computeBoundingBox(),Zn.set(e.boundingBox.min,e.boundingBox.max,n),o=Zn),R(c,s)){let u=t.geometry,f=u.index,l=u.attributes.position,d=e.index,T=e.attributes.position,A=L(i,a),g=z(c,s);if(Zt.copy(n).invert(),e.boundsTree)return V(i,r,ye),ye.matrix.copy(Zt),ye.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:m=>ye.intersectsBox(m),intersectsTriangle:m=>{m.a.applyMatrix4(n),m.b.applyMatrix4(n),m.c.applyMatrix4(n),m.needsUpdate=!0;for(let h=A,y=g+A;h<y;h++)if(H(Et,3*t.resolveTriangleIndex(h),f,l),Et.needsUpdate=!0,m.intersectsTriangle(Et))return!0;return!1}});{let v=pt(e);for(let m=A,h=g+A;m<h;m++){let y=t.resolveTriangleIndex(m);H(Pt,3*y,f,l),Pt.a.applyMatrix4(Zt),Pt.b.applyMatrix4(Zt),Pt.c.applyMatrix4(Zt),Pt.needsUpdate=!0;for(let x=0,S=v*3;x<S;x+=3)if(H(Et,x,d,T),Et.needsUpdate=!0,Pt.intersectsTriangle(Et))return!0}}}else{let u=O(i),f=C(i,a);return V(u,r,me),!!(o.intersectsBox(me)&&tn(u,t,e,n,o)||(V(f,r,me),o.intersectsBox(me)&&tn(f,t,e,n,o)))}}G();var he=new Z,en=new k,$t=new k,Ci=new N,zi=new N,Ui=new N,Vi=new N;function jn(i,t,e,n={},o={},r=0,s=1/0){t.boundingBox||t.computeBoundingBox(),en.set(t.boundingBox.min,t.boundingBox.max,e),en.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,p=a.index,u=t.attributes.position,f=t.index,l=$.getPrimitive(),d=$.getPrimitive(),T=Ci,A=zi,g=null,v=null;o&&(g=Ui,v=Vi);let m=1/0,h=null,y=null;return he.copy(e).invert(),$t.matrix.copy(he),i.shapecast({boundsTraverseOrder:x=>en.distanceToBox(x),intersectsBounds:(x,S,_)=>_<m&&_<s?(S&&($t.min.copy(x.min),$t.max.copy(x.max),$t.needsUpdate=!0),!0):!1,intersectsRange:(x,S)=>{if(t.boundsTree){let _=t.boundsTree;return _.shapecast({boundsTraverseOrder:B=>$t.distanceToBox(B),intersectsBounds:(B,I,w)=>w<m&&w<s,intersectsRange:(B,I)=>{for(let w=B,P=B+I;w<P;w++){let b=_.resolveTriangleIndex(w);H(d,3*b,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=x,D=x+S;E<D;E++){let F=i.resolveTriangleIndex(E);H(l,3*F,p,c),l.needsUpdate=!0;let U=l.distanceToTriangle(d,T,g);if(U<m&&(A.copy(T),v&&v.copy(g),m=U,h=E,y=w),U<r)return!0}}}})}else{let _=pt(t);for(let B=0,I=_;B<I;B++){H(d,3*B,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let w=x,P=x+S;w<P;w++){let b=i.resolveTriangleIndex(w);H(l,3*b,p,c),l.needsUpdate=!0;let E=l.distanceToTriangle(d,T,g);if(E<m&&(A.copy(T),v&&v.copy(g),m=E,h=w,y=B),E<r)return!0}}}}}),$.releasePrimitive(l),$.releasePrimitive(d),m===1/0?null:(n.point?n.point.copy(A):n.point=A.clone(),n.distance=m,n.faceIndex=h,o&&(o.point?o.point.copy(v):o.point=v.clone(),o.point.applyMatrix4(he),A.applyMatrix4(he),o.distance=A.sub(o.point).length(),o.faceIndex=y),n)}function nn(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}G();function Jn(){return typeof SharedArrayBuffer<"u"}G();function xe(i,t,e,n,o){let r=1/0,s=1/0,a=1/0,c=-1/0,p=-1/0,u=-1/0,f=1/0,l=1/0,d=1/0,T=-1/0,A=-1/0,g=-1/0,v=i.offset||0;for(let m=(t-v)*6,h=(t+e-v)*6;m<h;m+=6){let y=i[m+0],x=i[m+1],S=y-x,_=y+x;S<r&&(r=S),_>c&&(c=_),y<f&&(f=y),y>T&&(T=y);let B=i[m+2],I=i[m+3],w=B-I,P=B+I;w<s&&(s=w),P>p&&(p=P),B<l&&(l=B),B>A&&(A=B);let b=i[m+4],E=i[m+5],D=b-E,F=b+E;D<a&&(a=D),F>u&&(u=F),b<d&&(d=b),b>g&&(g=b)}n[0]=r,n[1]=s,n[2]=a,n[3]=c,n[4]=p,n[5]=u,o[0]=f,o[1]=l,o[2]=d,o[3]=T,o[4]=A,o[5]=g}var st=8,sn=8,on=new Int32Array(st),ot=new Float32Array(st*6),Dt=new Float32Array(st*6),nt=new Float32Array(6),Te=new Float32Array(6),dt=new Int32Array(sn),ti=new Float32Array(sn*6);function ki(i,t,e,n){for(let o=0;o<3;o++){let r=t[i+2*o],s=t[i+2*o+1],a=r-s,c=r+s;a<e[n+o]&&(e[n+o]=a),c>e[n+o+3]&&(e[n+o+3]=c)}}function ei(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],o=i[t+5]-i[t+2];return 2*(e*n+n*o+o*e)}function ni(i,t,e,n,o,r){let s=-1,a=0;if(r===0)s=Xt(t),s!==-1&&(a=(t[s]+t[s+3])/2);else if(r===1)s=Xt(i),s!==-1&&(a=qi(e,n,o,s));else if(r===2){let c=le(i),p=1.25*o,u=e.offset||0,f=(n-u)*6,l=(n+o-u)*6;for(let d=0;d<3;d++){let T=t[d],v=(t[d+3]-T)/st;if(o<sn){for(let m=0;m<o;m++){let h=f+m*6,y=e[h+2*d],x=m;for(;x>0&&e[dt[x-1]+2*d]>y;)dt[x]=dt[x-1],x--;dt[x]=h}for(let m=0;m<3;m++)nt[m]=1/0,nt[m+3]=-1/0,Te[m]=1/0,Te[m+3]=-1/0;for(let m=o-1;m>=0;m--)We(dt[m],e,Te),ti.set(Te,m*6);for(let m=0;m<o-1;m++){We(dt[m],e,nt);let h=e[dt[m+1]+2*d];if(e[dt[m]+2*d]===h)continue;let y=m+1,x=o-y,S=le(nt)/c,_=ei(ti,y*6)/c,B=1+1.25*(S*y+_*x);B<p&&(s=d,p=B,a=h)}}else{for(let y=0;y<st;y++){on[y]=0;for(let x=0;x<3;x++)ot[y*6+x]=1/0,ot[y*6+x+3]=-1/0}for(let y=f;y<l;y+=6){let _=~~((e[y+2*d]-T)/v);_>=st&&(_=st-1),on[_]++,ki(y,e,ot,_*6)}let m=(st-1)*6;for(let y=0;y<6;y++)Dt[m+y]=ot[m+y];for(let y=st-2;y>=0;y--){let x=y*6,S=x+6;for(let _=0;_<3;_++)Dt[x+_]=Math.min(ot[x+_],Dt[S+_]),Dt[x+_+3]=Math.max(ot[x+_+3],Dt[S+_+3])}let h=0;for(let y=0;y<st-1;y++){let x=y*6,S=on[y];if(S!==0)for(let P=0;P<3;P++)h===0?(nt[P]=ot[x+P],nt[P+3]=ot[x+P+3]):(nt[P]=Math.min(nt[P],ot[x+P]),nt[P+3]=Math.max(nt[P+3],ot[x+P+3]));h+=S;let _=0,B=0;h!==0&&(_=le(nt)/c);let I=o-h;I!==0&&(B=ei(Dt,x+6)/c);let w=1+1.25*(_*h+B*I);w<p&&(s=d,p=w,a=T+v+y*v)}}}}else typeof r=="function"?{axis:s,pos:a}=r(i,t,e,n,o,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:s,pos:a}}function qi(i,t,e,n){let o=0,r=i.offset;for(let s=t,a=t+e;s<a;s++)o+=i[(s-r)*6+n*2];return o/e}function ii(i,t,e,n,o,r){let s=n,a=n+o-1,c=r.pos,p=r.axis*2,u=e.offset||0;for(;;){for(;s<=a&&e[(s-u)*6+p]<c;)s++;for(;s<=a&&e[(a-u)*6+p]>=c;)a--;if(s<a){for(let f=0;f<t;f++){let l=i[s*t+f];i[s*t+f]=i[a*t+f],i[a*t+f]=l}for(let f=0;f<6;f++){let l=s-u,d=a-u,T=e[l*6+f];e[l*6+f]=e[d*6+f],e[d*6+f]=T}s++,a--}else return s}}var Gi=Math.pow(2,32),Nt=new Float32Array(6),ge=new Float32Array(6);function Xi(i,t,e,n,o,r){let{maxDepth:s,verbose:a,targetLeafSize:c,_strictLeafSize:p=1/0,strategy:u,onProgress:f,useSharedArrayBuffer:l=!1}=o,d=i.primitiveBuffer,T=i.primitiveBufferStride,A=l?SharedArrayBuffer:ArrayBuffer,g=new A(32*Math.max(1,2*Math.ceil(n)-1)),v=new Float32Array(g),m=new Uint32Array(g),h=new Uint16Array(g),y=0,x=!1;return xe(t,e,n,Nt,ge),B(e,n,0),g.slice(0,y*32);function S(I){f&&f((I-r.offset)/r.count)}function _(I,w,P){let b=I*2;m[I+6]=w,h[b+14]=P,h[b+15]=65535,S(w+P)}function B(I,w,P){let b=y++,E=b*8;v.set(Nt,E),!x&&P>=s&&(x=!0,a&&console.warn(`BVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`));let D=w>p;if(w<=c&&!D||P>=s){_(E,I,w);return}let F=ni(Nt,ge,t,I,w,u),U=F.axis===-1?-1:ii(d,T,t,I,w,F);if(F.axis===-1||U===I||U===I+w){if(!D){_(E,I,w);return}F.axis=Math.max(0,Xt(Nt)),U=I+Math.max(1,Math.floor(w/2))}m[E+7]=F.axis;let ct=U-I;xe(t,I,ct,Nt,ge),B(I,ct,P+1);let zt=y-b;if(zt>Gi)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");m[E+6]=zt;let Ut=w-ct;xe(t,U,Ut,Nt,ge),B(U,Ut,P+1)}}function oi(i,t){let e=i.getRootRanges(t.range),n=e[0],o=e[e.length-1],r={offset:n.offset,count:o.offset+o.count-n.offset},s=new Float32Array(6*r.count);s.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,s),i._roots=e.map(a=>Xi(i,s,a.offset,a.count,t,r))}G();var mt,Mt,Ft=[],ve=new ft(()=>new W);function si(i,t,e,n,o,r){mt=ve.getPrimitive(),Mt=ve.getPrimitive(),Ft.push(mt,Mt),M.setBuffer(i._roots[t]);let s=rn(0,i.geometry,e,n,o,r);M.clearBuffer(),ve.releasePrimitive(mt),ve.releasePrimitive(Mt),Ft.pop(),Ft.pop();let a=Ft.length;return a>0&&(Mt=Ft[a-1],mt=Ft[a-2]),s}function rn(i,t,e,n,o=null,r=0,s=0){let{float32Array:a,uint16Array:c,uint32Array:p}=M,u=i*2;if(R(u,c)){let l=L(i,p),d=z(u,c);return V(i,a,mt),n(l,d,!1,s,r+i/8,mt)}else{let w=function(b){let{uint16Array:E,uint32Array:D}=M,F=b*2;for(;!R(F,E);)b=O(b),F=b*2;return L(b,D)},P=function(b){let{uint16Array:E,uint32Array:D}=M,F=b*2;for(;!R(F,E);)b=C(b,D),F=b*2;return L(b,D)+z(F,E)},l=O(i),d=C(i,p),T=l,A=d,g,v,m,h;if(o&&(m=mt,h=Mt,V(T,a,m),V(A,a,h),g=o(m),v=o(h),v<g)){T=d,A=l;let b=g;g=v,v=b,m=h}m||(m=mt,V(T,a,m));let y=R(T*2,c),x=e(m,y,g,s+1,r+T/8),S;if(x===2){let b=w(T),D=P(T)-b;S=n(b,D,!0,s+1,r+T/8,m)}else S=x&&rn(T,t,e,n,o,r,s+1);if(S)return!0;h=Mt,V(A,a,h);let _=R(A*2,c),B=e(h,_,v,s+1,r+A/8),I;if(B===2){let b=w(A),D=P(A)-b;I=n(b,D,!0,s+1,r+A/8,h)}else I=B&&rn(A,t,e,n,o,r,s+1);return!!I}}G();var jt=new M.constructor,Ae=new M.constructor,yt=new ft(()=>new W),Rt=new W,Lt=new W,cn=new W,an=new W,ln=!1;function ri(i,t,e,n){if(ln)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");ln=!0;let o=i._roots,r=t._roots,s,a=0,c=0,p=new Z().copy(e).invert();for(let u=0,f=o.length;u<f;u++){jt.setBuffer(o[u]),c=0;let l=yt.getPrimitive();V(0,jt.float32Array,l),l.applyMatrix4(p);for(let d=0,T=r.length;d<T&&(Ae.setBuffer(r[d]),s=it(0,0,e,p,n,a,c,0,0,l),Ae.clearBuffer(),c+=r[d].byteLength/32,!s);d++);if(yt.releasePrimitive(l),jt.clearBuffer(),a+=o[u].byteLength/32,s)break}return ln=!1,s}function it(i,t,e,n,o,r=0,s=0,a=0,c=0,p=null,u=!1){let f,l;u?(f=Ae,l=jt):(f=jt,l=Ae);let d=f.float32Array,T=f.uint32Array,A=f.uint16Array,g=l.float32Array,v=l.uint32Array,m=l.uint16Array,h=i*2,y=t*2,x=R(h,A),S=R(y,m),_=!1;if(S&&x)u?_=o(L(t,v),z(t*2,m),L(i,T),z(i*2,A),c,s+t/8,a,r+i/8):_=o(L(i,T),z(i*2,A),L(t,v),z(t*2,m),a,r+i/8,c,s+t/8);else if(S){let B=yt.getPrimitive();V(t,g,B),B.applyMatrix4(e);let I=O(i),w=C(i,T);V(I,d,Rt),V(w,d,Lt);let P=B.intersectsBox(Rt),b=B.intersectsBox(Lt);_=P&&it(t,I,n,e,o,s,r,c,a+1,B,!u)||b&&it(t,w,n,e,o,s,r,c,a+1,B,!u),yt.releasePrimitive(B)}else{let B=O(t),I=C(t,v);V(B,g,cn),V(I,g,an);let w=p.intersectsBox(cn),P=p.intersectsBox(an);if(w&&P)_=it(i,B,e,n,o,r,s,a,c+1,p,u)||it(i,I,e,n,o,r,s,a,c+1,p,u);else if(w)if(x)_=it(i,B,e,n,o,r,s,a,c+1,p,u);else{let b=yt.getPrimitive();b.copy(cn).applyMatrix4(e);let E=O(i),D=C(i,T);V(E,d,Rt),V(D,d,Lt);let F=b.intersectsBox(Rt),U=b.intersectsBox(Lt);_=F&&it(B,E,n,e,o,s,r,c,a+1,b,!u)||U&&it(B,D,n,e,o,s,r,c,a+1,b,!u),yt.releasePrimitive(b)}else if(P)if(x)_=it(i,I,e,n,o,r,s,a,c+1,p,u);else{let b=yt.getPrimitive();b.copy(an).applyMatrix4(e);let E=O(i),D=C(i,T);V(E,d,Rt),V(D,d,Lt);let F=b.intersectsBox(Rt),U=b.intersectsBox(Lt);_=F&&it(I,E,n,e,o,s,r,c,a+1,b,!u)||U&&it(I,D,n,e,o,s,r,c,a+1,b,!u),yt.releasePrimitive(b)}}return _}var we=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,s)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=s,this.buffer=i=r._roots[s],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let s=r*2;for(;!R(s,e);)r=O(r),s=r*2;return L(r,t)},this.getRangeEnd=r=>{let s=r*2;for(;!R(s,e);)r=C(r,t),s=r*2;return L(r,t)+z(s,e)};let o=(r,s,a)=>{let c=s*2,p=R(c,e);if(!r(a,p,s)&&!p){let f=O(s),l=C(s,t);o(r,f,a+1),o(r,l,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{o(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((s,a,c)=>{if(a){let p=c*2,u=t[c+6],f=e[p+14];return r(s,a,new Float32Array(i,c*4,6),u,f)}else{let p=ut(c,t);return r(s,a,new Float32Array(i,c*4,6),p)}})}}};var ci="0.10.0";var ai=new W,Ot=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=ci);var be=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...ie,...t},oi(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,o){let r=1/0,s=1/0,a=1/0,c=-1/0,p=-1/0,u=-1/0;for(let f=t,l=t+e;f<l;f++){this.writePrimitiveBounds(f,Ot,0);let[d,T,A,g,v,m]=Ot;d<r&&(r=d),g>c&&(c=g),T<s&&(s=T),v>p&&(p=v),A<a&&(a=A),m>u&&(u=m)}return n[o+0]=r,n[o+1]=s,n[o+2]=a,n[o+3]=c,n[o+4]=p,n[o+5]=u,n}computePrimitiveBounds(t,e,n){let o=n.offset||0;for(let r=t,s=t+e;r<s;r++){this.writePrimitiveBounds(r,Ot,0);let[a,c,p,u,f,l]=Ot,d=(a+u)/2,T=(c+f)/2,A=(p+l)/2,g=(u-a)/2,v=(f-c)/2,m=(l-p)/2,h=(r-o)*6;n[h+0]=d,n[h+1]=g+(Math.abs(d)+g)*_t,n[h+2]=T,n[h+3]=v+(Math.abs(T)+v)*_t,n[h+4]=A,n[h+5]=m+(Math.abs(A)+m)*_t}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,o=e.length;n<o;n++)e[n]+=t}else{let n=this._roots;for(let o=0;o<n.length;o++){let r=n[o],s=new Uint32Array(r),a=new Uint16Array(r),c=r.byteLength/32;for(let p=0;p<c;p++){let u=8*p,f=2*u;R(f,a)&&(s[u+6]+=t)}}}}traverse(t,e=0){we.setBVH(this,e),we.traverse(t),we.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let o=t[e],r=new Uint32Array(o),s=new Uint16Array(o),a=new Float32Array(o),c=o.byteLength/32;for(let p=c-1;p>=0;p--){let u=p*8,f=u*2;if(R(f,s)){let d=L(u,r),T=z(f,s);this.writePrimitiveRangeBounds(d,T,Ot,0),a.set(Ot,u)}else{let d=O(u),T=C(u,r);for(let A=0;A<3;A++){let g=a[d+A],v=a[d+A+3],m=a[T+A],h=a[T+A+3];a[u+A]=g<m?g:m,a[u+A+3]=v>h?v:h}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{V(0,new Float32Array(n),ai),t.union(ai)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:o,intersectsPrimitive:r,scratchPrimitive:s,iterate:a}=t;if(o&&r){let f=o;o=(l,d,T,A,g)=>f(l,d,T,A,g)?!0:a(l,d,this,r,T,A,s)}else o||(r?o=(f,l,d,T)=>a(f,l,this,r,d,T,s):o=(f,l,d)=>d);let c=!1,p=0,u=this._roots;for(let f=0,l=u.length;f<l;f++){let d=u[f];if(c=si(this,f,n,o,e,p),c)break;p+=d.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:o}=n;return ri(this,t,e,o)}};function Wi(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,o=i.reduce((p,u)=>p+u.count,0),r=n?4:2,s=t?new SharedArrayBuffer(o*r):new ArrayBuffer(o*r),a=n?new Uint32Array(s):new Uint16Array(s),c=0;for(let p=0;p<i.length;p++){let{offset:u,count:f}=i[p];for(let l=0;l<f;l++)a[c+l]=u+l;c+=f}return a}var _e=class extends be{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Jn())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...ie,...e},e[Ht]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let o=Ze(e,t.range,n),r=Wi(o,t.useSharedArrayBuffer);this._indirectBuffer=r}else kn(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new W))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Ze(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Be=new k,Se=new bn,li=new N,fi=new Z,ui=new N,fn=["getX","getY","getZ"],pi=class i extends _e{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,o=t._roots,r=t._indirectBuffer,s=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=o.map(c=>c.slice()),a.index=s?s.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=o,a.index=s?s.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:o,roots:r,indirectBuffer:s}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));let a=new i(e,{...n,[Ht]:!0});if(a._roots=r,a._indirectBuffer=s||null,n.setIndex){let p=e.getIndex();if(p===null){let u=new bt(t.index,1,!1);e.setIndex(u)}else p.array!==o&&(p.array.set(o),p.needsUpdate=!0)}return a;function c(p){for(let u=0;u<p.length;u++){let f=p[u],l=new Uint32Array(f),d=new Uint16Array(f);for(let T=0,A=f.byteLength/32;T<A;T++){let g=8*T,v=2*g;R(v,d)||(l[g+6]=l[g+6]/8-T)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let o=this.geometry,r=this._indirectBuffer,s=o.attributes.position,a=o.index?o.index.array:null,p=(r?r[t]:t)*3,u=p+0,f=p+1,l=p+2;a&&(u=a[u],f=a[f],l=a[l]);for(let d=0;d<3;d++){let T=s[fn[d]](u),A=s[fn[d]](f),g=s[fn[d]](l),v=T;A<v&&(v=A),g<v&&(v=g);let m=T;A>m&&(m=A),g>m&&(m=g),e[n+d]=v,e[n+d+3]=m}return e}computePrimitiveBounds(t,e,n){let o=this.geometry,r=this._indirectBuffer,s=o.attributes.position,a=o.index?o.index.array:null,c=s.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let p=s.array,u=s.offset||0,f=3;s.isInterleavedBufferAttribute&&(f=s.data.stride);let l=["getX","getY","getZ"],d=n.offset;for(let T=t,A=t+e;T<A;T++){let v=(r?r[T]:T)*3,m=(T-d)*6,h=v+0,y=v+1,x=v+2;a&&(h=a[h],y=a[y],x=a[x]),c||(h=h*f+u,y=y*f+u,x=x*f+u);for(let S=0;S<3;S++){let _,B,I;c?(_=s[l[S]](h),B=s[l[S]](y),I=s[l[S]](x)):(_=p[h+S],B=p[y+S],I=p[x+S]);let w=_;B<w&&(w=B),I<w&&(w=I);let P=_;B>P&&(P=B),I>P&&(P=I);let b=(P-w)/2,E=S*2;n[m+E+0]=w+b,n[m+E+1]=b+(Math.abs(w)+b)*_t}}return n}raycastObject3D(t,e,n=[]){let{material:o}=t;if(o===void 0)return;fi.copy(t.matrixWorld).invert(),Se.copy(e.ray).applyMatrix4(fi),ui.setFromMatrixScale(t.matrixWorld),li.copy(Se.direction).multiply(ui);let r=li.length(),s=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let c=this.raycastFirst(Se,o,s,a);c=nn(c,t,e),c&&n.push(c)}else{let c=this.raycast(Se,o,s,a);for(let p=0,u=c.length;p<u;p++){let f=nn(c[p],t,e);f&&n.push(f)}}return n}refit(t=null){return(this.indirect?Yn:On)(this,t)}raycast(t,e=Le,n=0,o=1/0){let r=this._roots,s=[],a=this.indirect?Wn:Vn;for(let c=0,p=r.length;c<p;c++)a(this,c,e,t,s,n,o);return s}raycastFirst(t,e=Le,n=0,o=1/0){let r=this._roots,s=null,a=this.indirect?Kn:Hn;for(let c=0,p=r.length;c<p;c++){let u=a(this,c,e,t,n,o);u!=null&&(s==null||u.distance<s.distance)&&(s=u)}return s}intersectsGeometry(t,e){let n=!1,o=this._roots,r=this.indirect?$n:Gn;for(let s=0,a=o.length;s<a&&(n=r(this,s,t,e),!n);s++);return n}shapecast(t){let e=$.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Un:Ln});return $.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:o,intersectsTriangles:r}=n,s=$.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,p=$.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position;if(r){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let l=(d,T,A,g,v,m,h,y)=>{for(let x=A,S=A+g;x<S;x++){let _=t.resolveTriangleIndex(x);H(p,_*3,u,f),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let B=d,I=d+T;B<I;B++){let w=this.resolveTriangleIndex(B);if(H(s,w*3,a,c),s.needsUpdate=!0,r(s,p,w,_,v,m,h,y))return!0}}return!1};if(o){let d=o;o=function(T,A,g,v,m,h,y,x){return d(T,A,g,v,m,h,y,x)?!0:l(T,A,g,v,m,h,y,x)}}else o=l}return super.bvhcast(t,e,{intersectsRanges:o})}intersectsBox(t,e){return Be.set(t.min,t.max,e),Be.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Be.intersectsBox(n),intersectsTriangle:n=>Be.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},o={},r=0,s=1/0){return(this.indirect?jn:Xn)(this,t,e,n,o,r,s)}closestPointToPoint(t,e={},n=0,o=1/0){return In(this,t,e,n,o)}};G();var jr=parseInt("187")>=166,Ct={Mesh:ne.prototype.raycast,Line:ze.prototype.raycast,LineSegments:Ue.prototype.raycast,LineLoop:Ve.prototype.raycast,Points:He.prototype.raycast,BatchedMesh:_n.prototype.raycast},Y=new ne,Ie=[];function Jr(i,t){if(this.isBatchedMesh)Ki.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof ne)n=Ct.Mesh;else if(this instanceof Ue)n=Ct.LineSegments;else if(this instanceof Ve)n=Ct.LineLoop;else if(this instanceof ze)n=Ct.Line;else if(this instanceof He)n=Ct.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function Ki(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,o=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Y.material=this.material,Y.geometry=this.geometry;let s=Y.geometry.boundsTree,a=Y.geometry.drawRange;Y.geometry.boundingSphere===null&&(Y.geometry.boundingSphere=new wn);for(let c=0,p=n.length;c<p;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(Y.geometry.boundsTree=e[u],this.getMatrixAt(c,Y.matrixWorld).premultiply(r),!Y.geometry.boundsTree){this.getBoundingBoxAt(u,Y.geometry.boundingBox),this.getBoundingSphereAt(u,Y.geometry.boundingSphere);let f=o[u];Y.geometry.setDrawRange(f.start,f.count)}Y.raycast(i,Ie);for(let f=0,l=Ie.length;f<l;f++){let d=Ie[f];d.object=this,d.batchId=c,t.push(d)}Ie.length=0}Y.geometry.boundsTree=s,Y.geometry.drawRange=a,Y.material=null,Y.geometry=null}else Ct.BatchedMesh.call(this,i,t)}G();G();function Zi(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function $i(i){switch(i){case 1:return gn;case 2:return An;case 3:return wt;case 4:return wt}}function di(i){switch(i){case 1:return vn;case 2:return Qt;case 3:return te;case 4:return te}}var Pe=class extends Vt{constructor(){super(),this.minFilter=at,this.magFilter=at,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,n=t.itemSize,o=t.count;if(e!==null){if(n*o%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=o*n/e}let r=t.itemSize,s=t.count,a=t.normalized,c=t.array.constructor,p=c.BYTES_PER_ELEMENT,u=this._forcedType,f=r;if(u===null)switch(c){case Float32Array:u=xt;break;case Uint8Array:case Uint16Array:case Uint32Array:u=ht;break;case Int8Array:case Int16Array:case Int32Array:u=Jt;break}let l,d,T,A,g=Zi(r);switch(u){case xt:T=1,d=$i(r),a&&p===1?(A=c,g+="8",c===Uint8Array?l=Oe:(l=Ce,g+="_SNORM")):(A=Float32Array,g+="32F",l=xt);break;case Jt:g+=p*8+"I",T=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,d=di(r),p===1?(A=Int8Array,l=Ce):p===2?(A=Int16Array,l=xn):(A=Int32Array,l=Jt);break;case ht:g+=p*8+"UI",T=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,d=di(r),p===1?(A=Uint8Array,l=Oe):p===2?(A=Uint16Array,l=Tn):(A=Uint32Array,l=ht);break}f===3&&(d===wt||d===te)&&(f=4);let v=Math.ceil(Math.sqrt(s))||1,m=f*v*v,h=new A(m),y=t.normalized;t.normalized=!1;for(let x=0;x<s;x++){let S=f*x;h[S]=t.getX(x)/T,r>=2&&(h[S+1]=t.getY(x)/T),r>=3&&(h[S+2]=t.getZ(x)/T,f===4&&(h[S+3]=1)),r>=4&&(h[S+3]=t.getW(x)/T)}t.normalized=y,this.internalFormat=g,this.format=d,this.type=l,this.image.width=v,this.image.height=v,this.image.data=h,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=o}},Ee=class extends Pe{constructor(){super(),this._forcedType=ht}};var De=class extends Pe{constructor(){super(),this._forcedType=xt}};var mi=class{constructor(){this.index=new Ee,this.position=new De,this.bvhBounds=new Vt,this.bvhContents=new Vt,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(Ji(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let o=Ke(Yt(e));this._cachedIndexAttr=new bt(o,1,!1)}ji(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:n,bvhContents:o}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),o&&o.dispose()}};function ji(i,t,e){let n=e.array,o=i.index?i.index.array:null;for(let r=0,s=t.length;r<s;r++){let a=3*r,c=3*t[r];for(let p=0;p<3;p++)n[a+p]=o?o[c+p]:c+p}}function Ji(i,t,e){let n=i._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let o=n[0],r=new Uint16Array(o),s=new Uint32Array(o),a=new Float32Array(o),c=o.byteLength/32,p=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*p*p),f=Math.ceil(Math.sqrt(c)),l=new Uint32Array(2*f*f);for(let d=0;d<c;d++){let T=d*32/4,A=T*2,g=T;for(let v=0;v<3;v++)u[8*d+0+v]=a[g+0+v],u[8*d+4+v]=a[g+3+v];if(R(A,r)){let v=z(A,r),m=L(T,s),h=-65536|v;l[d*2+0]=h,l[d*2+1]=m}else{let v=s[T+6],m=ut(T,s);l[d*2+0]=m,l[d*2+1]=v}}t.image.data=u,t.image.width=p,t.image.height=p,t.format=wt,t.type=xt,t.internalFormat="RGBA32F",t.minFilter=at,t.magFilter=at,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=l,e.image.width=f,e.image.height=f,e.format=Qt,e.type=ht,e.internalFormat="RG32UI",e.minFilter=at,e.magFilter=at,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var dn={};bi(dn,{bvh_distance_functions:()=>yi,bvh_ray_functions:()=>pn,bvh_struct_definitions:()=>hi,common_functions:()=>un});var un=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var yi=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var pn=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var hi=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var hc=`
	${un}
	${pn}
`;export{pi as a,Jr as b,Ee as c,De as d,mi as e,dn as f};
