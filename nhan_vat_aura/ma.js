// MÁ, CON QUÁI MIỆNG VÒNG RĂNG, đồ đạc xóm mình
import{THREE,V3,mat,M,grp,geo}from"./gl.js";import{nz}from"./rig.js";import{merge}from"./chars.js";import{Drape,Swing}from"./nphys.js";import{body,cloth,toy,legCaps}from"./cast.js";import{board,townMat}from"./town.js";
const{sin,cos,PI,abs,min,max,pow,hypot}=Math,mix=(a,b,t)=>a+(b-a)*t;const T4=(p,r=[0,0,0],s=[1,1,1])=>new THREE.Matrix4().compose(V3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),V3(...s));
export function ma(){const skin=[.62,.40,.30],H=body({},{skin,sx:2.46,up:"mUpper",fo:"mFore",hs:1.06,pants:[.030,.034,.070],boot:"mChan"});H.name="ma";
 M("mBody",toy(),null,H.torso);H.face=mat(2,{vc:1,cA:skin,kA:1,kB:0,uF:[0,.5,0,0],uE:[0,0,1,-1]});M("head",H.face,null,H.head);H.tocM=mat(3,{cA:[.030,.022,.024]});M("mHair",H.tocM,null,H.head);
 // đôi đũa cài búi tóc
 for(const s of[-1,1]){const g=grp([0,3.25,-.55],H.head);g.rotation.set(.15,.3*s,s*1.12);M(new THREE.CylinderGeometry(.045,.075,2.9,12),mat(9,{cA:s<0?[.60,.05,.035]:[.55,.30,.10],kA:.35}),null,g)}
 // bông tai
 H.tai=[-1,1].map(s=>{const g=grp([s*1.30,.62,.42],H.head);M(new THREE.TorusGeometry(.13,.035,8,24),mat(5,{cA:[.8,.5,.14],kA:.25}),[0,-.14,0],g);H.soft.push(new Swing(g,{rest:[s*.05,-1,.05],f:2.4,z:.10,grav:.8,L:.5,wind:.4}));return g});
 H.miem=null;{const g=new THREE.PlaneGeometry(2.1,2.1,24,24),p=g.attributes.position.array;for(let i=0;i<p.length;i+=3)p[i+2]=-.18*p[i]*p[i];g.computeVertexNormals();H.mieng=M(g,mat(25),[0,.42,1.27],H.head);H.mieng.visible=false}
 H.noi=m=>{H.mieng.visible=m>.06;H.mieng.scale.set(.30+.06*m,.05+.22*m,1);H.mieng.position.y=.50-.10*m};
 // tà tạp dề
 const top=[],out=[];for(let i=0;i<13;i++){const u=i/12*2-1;top.push([-u*1.28,.52,1.42-.10*u*u]);out.push([-u*.10,0,1])}
 H.vay=new Drape({anchor:H.torso,top,out,len:3.5,flare:.10,nv:10,g:60,drag:1.0,sg:-1,th:.09,caps:()=>[...legCaps(H),[H.hips,[-1,-.2,0],H.hips,[1,-.2,0],1.24]],m:cloth({paint:`float hm=min(min(q.x,1.-q.x)*2.6,(1.-q.y)*3.5);s.a=vec3(.66,.52,.33)*(.70+.5*n)*(.93+.14*vn(o*55.));float dt=smoothstep(.02,.0,abs(hm-.20)-.03);s.a=mix(s.a,vec3(.42,.28,.14),dt*.8);vec2 c=fract(q*vec2(5.,6.5)+vec2(step(.5,fract(q.y*3.25))*.5,0.))-.5;s.a=mix(s.a,vec3(.50,.10,.06),smoothstep(.13,.10,length(c))*.75);`})});H.soft.push(H.vay);
 // dép đang mang, dép cầm tay
 H.depC=H.leg.map(l=>M("mDepChan",toy(),null,l.ank));H.dep=grp(null,H.root);H.depM=M("mDepTay",toy(),null,H.dep,{s:1.18});H.dep.visible=false;
 H.tay={hong:()=>{for(const i of[0,1]){H.arm[i].ik([2.62,1.02,.55],{pole:[1,.15,-.55],f:[-.55,-.62,.55],p:[-.55,.35,-.75]});H.arm[i].setHand("relax")}}};
 H.idle=(ts,o={})=>{H.stand(ts,o.k??1,o);H.headPose((o.hx??.02)+.02*sin(ts*1.7),(o.hy??0)+.03*nz(ts*.5,2),(o.hz??0)+.02*nz(ts*.4,3));H.arm.forEach(a=>{a.hand.visible=true;a.hand.scale.setScalar(1.06)});H.tay.hong();H.depC.forEach(d=>d.visible=true);H.dep.visible=false};
 H.idle(0);H.expr({eye:.6,smile:0});return H}
// QUÁI. expr({ha 0-1, xoay, cang 0-1, mat 0-1, so 0-1}), gốc toạ độ = tâm miệng
export function quai(){const root=grp(),Q={root,name:"quai"};Q.o=grp(null,root);M("qDau",toy(),null,Q.o);
 // năm vòng răng, mỗi vòng xoay riêng
 Q.vong=[];const rm=mat(9,{cA:[.80,.70,.50],kA:.32,kB:.25,kC:4});for(let k=0;k<6;k++){const g=grp([0,0,4.55-1.28*k],Q.o),n=30-4*k,r=3.86-.50*k,L=[];for(let i=0;i<n;i++){const a=2*PI*(i+.5*(k%2))/n,s=(1.02-.09*k)*(1+.26*sin(i*7.3+k*3));const m=new THREE.Matrix4().makeRotationZ(a+PI/2).multiply(T4([0,-r,0],[ .62-.10*k,0,.18*sin(i*5.1)],[s*1.0,s*.92,s*1.0]));L.push([geo("qRang"),m,[1,1,1,1]])}M(merge(L),rm,null,g);Q.vong.push(g)}
 // bốn càng cong quanh miệng
 const cm=toy();Q.cang=[];{const q=geo("qCang").clone(),n=q.attributes.position.count,p=q.attributes.position,a=new Float32Array(n*4);for(let i=0;i<n;i++){const u=min(1,max(0,p.getY(i)/5));a.set([mix(.06,.55,u*u),mix(.045,.36,u*u),mix(.07,.20,u*u),4],i*4)}q.setAttribute("col",new THREE.BufferAttribute(a,4));for(let i=0;i<4;i++){const g=grp(null,Q.o);g.rotation.z=PI/4+i*PI/2+(i%2?.12:-.12);const h=grp([0,4.55,2.6],g);M(q,cm,null,h,{s:1.05,r:[0,PI/2*0-PI/2,0]});Q.cang.push(h)}}
 // chùm mắt vàng phía trên miệng
 Q.mat=[];Q.mm=mat(21,{code:`{vec3 n=normalize(vN);float f=pow(max(0.,dot(n,V)),1.);vec2 q=o.xy-uE.xy;float r=length(q);float sl=length(vec2(q.x*uF.x,q.y));vec3 c=mix(vec3(1.9,.95,.12),vec3(.9,.18,.03),smoothstep(.2,.95,r));c=mix(c,vec3(.01),smoothstep(.30,.25,sl));c*=kA;if(o.y>uF.y)c=vec3(.05,.035,.06)*(.4+f);c+=vec3(1.2)*smoothstep(.16,.10,length(o.xy-vec2(-.28,.34)))*step(o.y,uF.y);oC=vec4(c,1);return;}`,kA:1,uF:[4,2,0,0],uE:[0,0,0,0]});
 [[-1.7,5.0,2.9,.74],[1.7,5.0,2.9,.74],[-.55,5.75,2.5,.50],[.62,5.7,2.5,.52],[-3.2,4.2,2.6,.46],[3.2,4.2,2.6,.46],[-2.75,5.35,1.8,.34],[2.8,5.3,1.8,.34]].forEach(([x,y,z,r])=>Q.mat.push(M(new THREE.SphereGeometry(1,28,20),Q.mm,[x,y,z],Q.o,{s:r,r:[-.35,.12*x,0]})));
 Q.expr=(ts,o={})=>{const h=o.ha??.5,s=o.so??0;Q.vong.forEach((g,k)=>{g.rotation.z=(k%2?-1:1)*(o.xoay??ts*1.1)*(1-.08*k);const e=mix(.80,1.03,h);g.scale.set(e,e,1);g.position.z=4.55-1.28*k+.35*h*sin(ts*9+k)});Q.cang.forEach((c,i)=>c.rotation.x=mix(.95,-.42,o.cang??h)+.05*sin(ts*7+i*2));Q.mm.U.uF.value.set(mix(3.6,1.1,s),o.mi??2,0,0);Q.mm.U.kA.value=o.mat??1;Q.mm.U.uE.value.set(o.lk?.[0]??0,o.lk?.[1]??0,0,0);Q.o.scale.set(1+.03*sin(ts*2.2),1+.03*sin(ts*2.2+2),1)};Q.expr(0);return Q}
// XÓM: dây điện chằng chịt, bảng hiệu tiếng Việt, xe hủ tiếu, ghế nhựa, dây phơi
export function xom(){const g=grp(),L=[],bx=(p,s,c,r)=>L.push([new THREE.BoxGeometry(...s),T4(p,r),c]),cy=(p,a,b,h,c,n=14,r)=>L.push([new THREE.CylinderGeometry(a,b,h,n),T4(p,r),c]);
 const thanh=(a,b,r,c)=>{const A=V3(...a),B=V3(...b),d=B.clone().sub(A);L.push([new THREE.CylinderGeometry(r,r,d.length(),5),new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize()),V3(1,1,1)),c])};
 const day=(a,b,s,r=.07,c=[.018,.018,.022,5],n=12)=>{let p=a;for(let i=1;i<=n;i++){const u=i/n,q=[mix(a[0],b[0],u),mix(a[1],b[1],u)-s*4*u*(1-u),mix(a[2],b[2],u)];thanh(p,q,r,c);p=q}};
 // cột điện + dây rối
 const cot=[[-18.8,12],[18.8,30],[-18.8,52],[18.8,76],[-18.8,100]];cot.forEach(([x,z],i)=>{cy([x,16,z],.42,.62,32,[.20,.19,.18,5]);bx([x,28.5,z],[5,.4,.4],[.12,.09,.06,1]);bx([x,26,z],[4,.4,.4],[.12,.09,.06,1]);bx([x+.2,21,z],[1.6,2.2,1.2],[.14,.15,.17,3]);for(let k=0;k<5;k++)L.push([new THREE.TorusGeometry(1.0+.18*k,.06,6,22),T4([x-.7*Math.sign(x)+.2*k,23.5-.2*k,z-.6],[.2*k,.3,0]),[.02,.02,.024,5]])});
 for(let i=0;i<cot.length-1;i++){const[a,b]=[cot[i],cot[i+1]];for(let k=0;k<7;k++)day([a[0]+(k-3)*.6,28.4-(k%3)*1.1,a[1]],[b[0]+(k-3)*.6,28.4-(k%4)*.9,b[1]],2.2+.7*(k%4),.055+.02*(k%2))}
 for(const[z,y]of[[20,24],[42,27],[64,25]])day([-19,y,z],[19,y+1.5,z+6],3.5,.05);
 // dây phơi đồ
 day([-18.5,17,36],[18.5,18,38],2.4,.06,[.5,.5,.5,5]);[[-9,.50,.10,.08],[-4.6,.12,.34,.55],[0,.70,.62,.48],[4.4,.65,.40,.06],[8.6,.10,.32,.20]].forEach(([x,...c],i)=>{const y=17.5-2.4*4*((x+18.5)/37)*(1-(x+18.5)/37)-1.7;bx([x,y,37],[2.6,3.2,.18],[...c,2]);bx([x-1.7,y+.9,37],[1.3,1.2,.18],[...c,2],[0,0,.4]);bx([x+1.7,y+.9,37],[1.3,1.2,.18],[...c,2],[0,0,-.4])});
 M(merge(L),townMat(),null,g);
 // bảng hiệu
 const bang=(w,h,t,sz,col,p,ry)=>{const b=board(w,h,[[t,.5,.72,sz,0]],{glow:1.0,col});b.position.set(...p);b.rotation.y=ry;g.add(b);return b};g.bang=[bang(11,4,"HỦ TIẾU",250,[1.,.45,.16],[-18.6,11,30],PI-.75),bang(9,4,"PHỞ",300,[.30,1.,.55],[18.6,12.5,48],PI+.75),bang(12,3.6,"SỬA XE",240,[.35,.75,1.],[-18.6,12,74],PI-.75),bang(11,3.6,"KARAOKE",220,[1.,.30,.75],[18.6,17,24],PI+.75)];
 // vật bay được: ghế nhựa, bàn, xe hủ tiếu, chậu cây
 g.bay=[];const vat=(L2,p,ry=0)=>{const o=grp(p,g);M(merge(L2),toy(),null,o);o.rotation.y=ry;o.d={p,ry};g.bay.push(o);return o};
 const ghe=c=>{const Q=[],k=[...c,4];Q.push([new THREE.BoxGeometry(2.7,.35,2.7),T4([0,2.9,0]),k],[new THREE.BoxGeometry(2.3,.5,2.3),T4([0,2.6,0]),k]);for(const a of[-1,1])for(const b of[-1,1])Q.push([new THREE.BoxGeometry(.5,2.9,.5),T4([a*1.12,1.4,b*1.12],[b*.07,0,-a*.07]),k]);for(const a of[-1,1])Q.push([new THREE.BoxGeometry(2.2,.35,.3),T4([0,1.0,a*1.15]),k],[new THREE.BoxGeometry(.3,.35,2.2),T4([a*1.15,1.0,0]),k]);return Q};
 const do_=[.62,.035,.03],xa=[.04,.18,.60],va=[.78,.45,.05];[[-12.4,0,20,do_,.3],[-9.2,0,23.6,xa,.8],[-13.8,0,25,do_,.1],[12.2,0,15,xa,-.4],[9.6,0,41,do_,.5],[13.4,0,44,va,.2],[-10,0,47,va,.7],[11,0,60,do_,.1],[-12,0,66,xa,.4]].forEach(([x,y,z,c,r])=>vat(ghe(c),[x,y,z],r));
 {const Q=[],st=[.42,.44,.47,2],w=[.40,.05,.035,4];Q.push([new THREE.BoxGeometry(8,4,4),T4([0,3.6,0]),w],[new THREE.BoxGeometry(8.6,.35,4.6),T4([0,5.8,0]),st],[new THREE.CylinderGeometry(1.35,1.35,1.8,24),T4([-2.2,6.8,0]),st],[new THREE.CylinderGeometry(1.1,1.1,1.5,24),T4([1.2,6.6,.4]),st],[new THREE.BoxGeometry(9.4,.3,6),T4([0,12,0],[.08,0,0]),[.62,.40,.05,1]]);for(const a of[-1,1])for(const b of[-1,1])Q.push([new THREE.CylinderGeometry(.11,.11,6.4,8),T4([a*4,9,b*2]),st]);for(const a of[-1,1])Q.push([new THREE.TorusGeometry(1.3,.2,8,26),T4([a*2.8,1.4,2.2]),[.03,.03,.035,3]]);g.xe=vat(Q,[-14,0,35],PI/2-.5)}
 g.no=(u,z0=16)=>g.bay.forEach((o,i)=>{const h=n=>{const x=sin(i*12.9+n*78.2)*43758.5;return x-Math.floor(x)},{p,ry}=o.d,v=max(0,u-(p[2]-z0)/190),f=1-Math.exp(-v*2.2);o.position.set(p[0]+(h(1)-.5)*34*f,p[1]+(26+20*h(2))*f-10*v*v,p[2]+(90+60*h(3))*f);o.rotation.set(v*(3+5*h(4)),ry+v*4*(h(5)-.5),v*(h(6)-.5)*9)});
 return g}
// chổi: cán ở +y, bông chổi ở −y
export function choi(){const g=grp(),L=[];L.push([new THREE.CylinderGeometry(.16,.16,7,12),T4([0,2.4,0]),[.50,.30,.12,1]],[new THREE.TorusGeometry(.42,.09,8,20),T4([0,-1.3,0],[PI/2,0,0]),[.55,.05,.04,1]]);for(let i=0;i<46;i++){const a=i*2.4,r=.14*Math.sqrt(i)/2.2;L.push([new THREE.CylinderGeometry(.05,.075,2.9,5),T4([cos(a)*r*2.2,-2.5,sin(a)*r*2.2],[sin(a)*r*.55,0,-cos(a)*r*.55]),[.70+.1*(i%3)*.5,.46,.16,1]])}M(merge(L),toy(),null,g);return g}
