// MÁ (áo xanh, tạp dề, búi tóc, dép tổ ong) + CON QUÁI MIỆNG VÒNG RĂNG. node bake.mjs m q
import {abs,min,max,sqrt,sin,cos,hypot,PI,pow,atan2,exp,cl,mix,ss,U,S,I,sph,ell,box,cap,tor,cyl,pn,rot,noise} from "./sdf.mjs";
export default function(P,T){const{part,multi,headS}=T;
const GR=[.035,.190,.135,1],GR2=[.020,.110,.080,1],CR=[.66,.52,.33,1],CR2=[.48,.35,.20,1],SK=[.62,.40,.30,5],YE=[.86,.66,.26,5],YE2=[.62,.42,.12,5],BT=[.75,.70,.60,4],RD=[.55,.06,.05,1];
const bodyM=(x,y,z)=>{x/=1.09;z/=1.02;const w=mix(1.84,1.94,ss(1.6,4.6,y))-.10*exp(-pow((y-1.7)/1.0,2)),dp=mix(1.14,1.17,ss(0,4,y));const p=pow(pow(abs(x)/w,4)+pow(abs(z)/dp,4),1/4);return I((p-1)*mix(dp,w,.35),y-(4.93-.1*x*x),.7)*.85};
multi("mBody",.034,[-2.6,-1.3,-1.9],[2.6,5.7,2.1],(x,y,z)=>{const ax=abs(x),b0=bodyM(x,y,z),b=max(b0-.08-.022*sin(y*4+x*2)*sin(z*3-y),-1.0-y),r=pn(x,z*1.03,2.6);
 const L=[[b,GR],[max(abs(r-1.33)-.10,abs(y-4.98)-.26)-.04,GR2]];
 // dây tạp dề quàng cổ, dây lưng
 L.push([max(abs(b0-.14)-.05,abs(ax-(1.02+.07*(y-3.6)))-.16,3.3-y)-.02,CR2],[max(abs(b0-.15)-.06,abs(y-.55)-.20)-.02,CR2]);
 if(z>0){const w=mix(1.20,1.02,ss(.6,3.7,y));L.push([max(abs(b0-.16)-.05,ax-w,y-3.75-.05*cos(x*5),.35-y)-.025,CR]);const e=max(abs(ax-w+.10),-9);
  L.push([hypot(max(abs(b0-.225),0),min(y>.5&&y<3.7?abs(ax-w+.13):9,ax<w-.1?abs(y-3.60-.05*cos(x*5)):9))-.022-.03*(sin((abs(y-3.6)<.2?x:y)*16)>0?0:1),CR2]);
  // túi trái tim
  const hx=ax,hy=y-2.55,h=hypot(hx-.24,hy-.05)-.32,h2=max((hx*.80+(-hy)*.60)-.36,hy-.10);L.push([max(abs(b0-.26)-.045,min(h,h2))-.03,RD]);
  // miếng vá + kim băng
  L.push([max(abs(b0-.24)-.035,abs(x+.62)-.30,abs(y-1.35-.1*x)-.27)-.02,[.10,.24,.42,1]]);
  L.push([ell(x-1.42,y-4.05,b0-.16,.14,.14,.09),BT],[ell(x-1.44,y-3.2,b0-.14,.14,.14,.09),BT])}
 return L});
multi("mUpper",.034,[-1.5,-3.1,-1.6],[2.0,1.5,1.6],(x,y,z)=>{const w=.03*sin(y*4.2+z*2.4+x)*ss(.3,-1,y),a=ell(x-.1,y+.28,z,1.12,1.2,1.12),b=ell(x-.32,y+1.25,z,.98,.95,.98);const sl=max(U(a,b,.5)-w,-1.95-y);return[[sl,GR],[tor(x-.36,y+1.86,z,.84,.17)-.02*cos(atan2(x-.36,z)*14),GR2],[cap(x,y,z,.36,-1.5,0,.4,-2.1,0,.70,.66),SK]]});
multi("mFore",.03,[-1.2,-2.7,-1.2],[1.2,1.05,1.2],(x,y,z)=>[[U(ell(x,y+.05,z,.70,.74,.70),cap(x,y,z,0,-.4,0,-.04,-1.75,0,.66,.54),.3),SK],[tor(x+.04,y+1.42,z,.60,.075),[.10,.42,.24,4]]]);
// chân trần
multi("mChan",.032,[-1.3,-1.4,-1.2],[1.3,1.3,2.5],(x,y,z)=>{let d=ell(x,y+.70,z-.62,.84,.46,1.32);d=U(d,cap(x,y,z,0,-.55,-.12,0,.6,-.02,.66,.52),.4);d=max(d,-y-1.03);for(let i=0;i<5;i++){const u=-.58+.29*i;d=U(d,ell(x-u,y+.84,z-(1.78-.16*u-.30*u*u),.17-.012*i*(1)+.03*(i===0?0:0),.17,.25),.07)}return[[d,SK]]});
const hex=(u,v,s)=>{const b=s*1.732,a=[((u%s)+s)%s-s/2,((v%b)+b)%b-b/2],c=[(((u+s/2)%s)+s)%s-s/2,(((v+b/2)%b)+b)%b-b/2];return min(hypot(...a),hypot(...c))};
const sole=(x,z)=>{const w=mix(.80,1.05,ss(-1.4,.8,z));return (pow(pow(abs(x)/w,2.6)+pow(abs(z)/2.05,2.6),1/2.6)-1)*.9};
multi("mDepChan",.028,[-1.4,-1.5,-1.7],[1.4,.2,3.0],(x,y,z)=>{const zz=z-.68,s=max(sole(x,zz),abs(y+1.14)-.13)-.03;const st=max(abs(ell(x,y+.86,z-.80,1.00,.66,1.9))-.06,abs(z-1.02-.10*x)-.46,-y-1.08,.115-hex(x*1,z,.34))-.02;return[[s,YE],[st,YE2]]});
// dép cầm tay: nắm ở gốc (gót), mũi dép hướng +y, quai ở +z
multi("mDepTay",.028,[-1.3,-1.5,-.5],[1.3,4.1,1.3],(x,y,z)=>{const u=y-1.35,s=max(sole(x*1.0,u*.82),abs(z)-.17,.115-hex(x,y,.36)*(1)+(abs(z)<.02?0:0));const rim=max(abs(sole(x,u*.82)+.05)-.09,abs(z)-.22)-.025;const st=max(abs(ell(x,y-2.05,z-.05,1.10,1.9,.98))-.075,abs(y-2.1)-.60,-z,.12-hex(x,y,.38))-.02;const lip=max(abs(ell(x,y-2.05,z-.05,1.10,1.9,.98))-.10,abs(abs(y-2.1)-.62)-.07,-z)-.02;return[[s,YE],[rim,YE2],[st,YE2],[lip,YE]]});
// tóc búi
part("mHair",.03,[-2.0,-.3,-2.3],[2.0,4.4,1.9],(x,y,z)=>{let d=max(headS(x,y,z,1.38,1.42,.55),-headS(x,y,z,1.17));const ax=abs(x+.12);const lo=mix(.15,2.06,ss(-.75,.62,z))-1.05*ss(.75,1.25,abs(x))*ss(.3,1.0,z)-.10*ss(.0,.7,ax)*ss(.5,1,z);d=max(d,lo-y);
 const an=atan2(x,-(z+.55))*1;d-=.030*pow(abs(sin(an*9+y*.5)),.6);
 const bx=x,by=y-3.22,bz=z+.55,br=hypot(bx,bz),ba=atan2(bx,bz);let b=ell(bx,by,bz,.92,.74,.92)-.055*pow(abs(sin(br*6.5+ba*1.0+by*2.5)),.7);d=U(d,b,.16);
 // mai lòa xòa
 for(const s of[-1,1])d=U(d,cap(x,y,z,s*1.36,1.75,.62,s*1.46,.62+.12*s,.78,.17,.045),.10);d=U(d,cap(x,y,z,.25,2.45,1.22,.62,2.02,1.52,.17,.04),.10);return d});
// ---------- QUÁI: thân sâu nhiều khúc, đầu là một cái miệng tròn sâu hoắm
const Q1=[.060,.048,.085,4],Q2=[.115,.075,.120,5],Q3=[.42,.035,.045,4],Q4=[.12,.008,.014,4],Q5=[.30,.10,.10,4];
multi("qDau",.11,[-7.2,-24,-9],[7.2,7.4,7.4],(x,y,z)=>{const r=hypot(x,y),a=atan2(y,x),n=noise(x*.9,y*.9,z*.9)*.22+noise(x*2.4,y*2.4,z*2.4)*.08;
 let h=ell(x,y,z+.6,5.2,5.5,5.4);const seg=.42*pow(abs(sin((y-.55*z)*.92)),.7);let t=cap(x,y,z,0,-2,-2.2,0,-24,-4.5,4.3,5.0)-seg;h=U(h-.16*sin(a*9)*ss(0,4,z),t,1.6)-n;
 const lp=hypot(r-4.0-.18*sin(a*11),z-4.0)-(.98+.12*sin(a*11+1));let d=U(h,lp,.8);
 const R=mix(.35,3.55,cl((z+4.4)/8.4)),fn=(r-R-.12*sin(z*4+a*3))*.85;d=S(d,max(fn,-(z+4.4)),.25);
 const inn=ss(.55,.0,abs(max(fn,-(z+4.4))));const col=r<R+.7&&z<4.6&&z>-4.6?(z<.2?Q4:Q3):z>3.6&&r<4.9?Q5:n>.14?Q2:Q1;return[[d,col]]});
part("qRang",.03,[-.5,-.2,-.6],[.5,2.4,.6],(x,y,z)=>{const u=cl(y/2.2),c=.34*u*u*1.2,R=.30*pow(max(0,1-u),.75)+.012;return(hypot(x,z-c)-R)*.8+max(0,y-2.2)*.5+max(0,-y)*.8});
part("qCang",.05,[-1.2,-.8,-1.0],[3.6,6.4,1.0],(x,y,z)=>{let d=9,p=[0,0],a=.55,L=.62;for(let i=0;i<10;i++){const q=[p[0]+sin(a)*L,p[1]+cos(a)*L],r1=.72*(1-i/10.6),r2=.72*(1-(i+1)/10.6);d=U(d,cap(x,y,z,p[0],p[1],0,q[0],q[1],0,r1,r2),.05);p=q;a-=.21}return d-.03*sin(y*7)*ss(4,0,y)});
}
