// CÔ BÉ GÁNH TRĂNG: cô bé bán chè + con quái núi. node bake.mjs t
import {abs,min,max,sqrt,sin,cos,hypot,PI,pow,atan2,exp,cl,mix,ss,U,S,I,sph,ell,box,cap,tor,cyl,pn,rot,noise} from "./sdf.mjs";
export default function(P,T){const{part,multi,headS}=T;
const HG=[.62,.095,.135,1],HG2=[.40,.045,.075,1],SK=[.66,.42,.31,5],DEN=[.75,.55,.20,4];
const bodyT=(x,y,z)=>{const w=mix(1.98,1.60,ss(-.3,4.4,y)),dp=mix(1.36,1.06,ss(-.3,4,y));const p=pow(pow(abs(x)/w,3.6)+pow(abs(z)/dp,3.6),1/3.6);return I((p-1)*mix(dp,w,.35),y-(4.9-.12*x*x),.7)*.85};
multi("tBody",.036,[-2.7,-1.5,-2.0],[2.7,5.6,2.1],(x,y,z)=>{const b0=bodyT(x,y,z),ax=abs(x);const w=.06*sin(x*4.2+sin(y))*ss(1.6,-1,y);const b=max(b0-.06-w,-1.15-y+.12*cos(x*1.6));const r=pn(x,z*1.03,2.6);
 const L=[[b,HG],[max(abs(r-1.24)-.10,abs(y-4.90)-.20)-.04,HG2],[max(abs(b0-w-.07)-.06,abs(y+.98-.12*cos(x*1.6))-.12)-.02,HG2]];
 if(z>0){L.push([max(abs(b0-.09)-.04,abs(x+.10)-.10,-y-.9,y-4.8)-.02,HG2]);for(const k of[4.1,3.0,1.9,.8])L.push([ell(x+.10,y-k,b0-.16,.13,.13,.09),DEN]);
  // miếng vá + hai túi
  L.push([max(abs(b0-w-.10)-.035,abs(x-1.0)-.42,abs(y-.55+.1*x)-.40)-.02,[.20,.26,.42,1]],[max(abs(b0-w-.10)-.03,abs(x+1.05)-.42,abs(y-.55)-.42)-.02,HG2])}return L});
multi("tUpper",.034,[-1.4,-3.1,-1.5],[1.9,1.4,1.5],(x,y,z)=>{const w=.03*sin(y*4.2+z*2.4+x)*ss(.3,-1,y),a=ell(x-.05,y+.20,z,.92,1.0,.95),b=cap(x,y,z,.2,-.6,0,.4,-2.0,0,.76,.80);return[[U(a,b,.4)-w,HG]]});
multi("tFore",.032,[-1.3,-2.7,-1.3],[1.3,1.0,1.3],(x,y,z)=>[[max(cap(x,y,z,0,0,0,-.04,-1.5,0,.76,.92),-1.55-y),HG],[tor(x+.04,y+1.50,z,.86,.10),HG2],[cap(x,y,z,-.03,-1.0,0,-.04,-1.8,0,.50,.46),SK]]);
multi("tChan",.032,[-1.3,-1.4,-1.2],[1.3,1.3,2.5],(x,y,z)=>{let d=ell(x,y+.70,z-.62,.80,.46,1.26);d=U(d,cap(x,y,z,0,-.55,-.12,0,.6,-.02,.62,.50),.4);d=max(d,-y-1.03);for(let i=0;i<5;i++){const u=-.55+.275*i;d=U(d,ell(x-u,y+.84,z-(1.72-.16*u-.30*u*u),.165,.17,.24),.07)}return[[d,SK]]});
// tóc: mái ngố, hai trái đào
part("tHair",.032,[-2.5,-.3,-2.1],[2.5,4.0,1.9],(x,y,z)=>{let d=max(headS(x,y,z,1.36,1.42,.55),-headS(x,y,z,1.17));const an=atan2(x,-z);d-=.030*pow(abs(sin(an*11+y*.4)),.6);const lo=mix(.02,1.86,ss(-.6,.62,z))-.95*ss(.80,1.2,abs(x))*ss(.2,.9,z)+.07*abs(sin(x*5));d=max(d,lo-y);
 for(const s of[-1,1]){const bx=x-s*1.22,by=y-2.95,bz=z+.10,br=hypot(bx,bz),ba=atan2(bx,bz);d=U(d,ell(bx,by,bz,.74,.66,.74)-.045*pow(abs(sin(br*7+ba+by*2.5)),.7),.10);d=U(d,cap(x,y,z,s*1.32,1.5,.66,s*1.40,.42,.80,.15,.04),.08)}return d});
// ---------- QUÁI NÚI (đơn vị riêng, phóng to 6 lần): sọ trên, hàm dưới, thân núi, bàn tay
const DA=[.105,.110,.150,5],DA2=[.165,.160,.200,5],RE=[.045,.105,.075,5],MO=[.30,.050,.075,4],MO2=[.12,.012,.030,4],LO=[.20,.085,.105,5];
const da=(x,y,z)=>.50*(noise(x*.55,y*.55,z*.55))+.20*noise(x*1.5,y*1.5,z*1.5);
multi("tSo",.17,[-12,-1.6,-12],[12,14,10],(x,y,z)=>{const n=da(x,y,z),ax=abs(x);let h=ell(x,y-2.0,z+1.5,10,8.4,9.6);h=U(h,ell(ax-3.9,y-7.2,z-3.0,3.4,2.4,3.4),1.4);h=U(h,ell(x,y-3.0,z-6.4,4.2,2.3,2.6),1.6);h-=n*.9;
 // hốc mắt, lỗ mũi
 h=S(h,ell(ax-3.9,y-6.9,z-6.1,2.15,1.9,2.2),.35);h=S(h,ell(ax-1.35,y-3.4,z-8.9,.60,.42,.9),.3);
 // miệng: khoét rỗng
 const inn=ell(x,y+.4,z+1.2,8.3,4.6,8.6);h=S(h,inn,.3);h=max(h,-y-.10*sin(x*2)-.05);
 const li=hypot(ell(x,y*.02,z+1.4,9.35,8,9.05),y-.35)-.86-.16*sin(atan2(x,z)*17)-n*.35;
 // sừng như hai mỏm núi
 for(const s of[1]){h=U(h,cap(ax,y,z,6.4,7.4,-2,9.6,11.6,-3.4,1.7,.35)-n*.3,.9)}
 const col=inn<.5&&y<4.4?(z<-2?MO2:MO):n>.20&&y>5.5+ax*.1?RE:n<-.12?DA2:DA;return[[h,col],[z>-4?li:9,LO]]});
multi("tHam",.17,[-11,-8,-12],[11,2.4,10],(x,y,z)=>{const n=da(x,y+20,z);let h=ell(x,y+.4,z+1.6,9.4,6.6,9.2)-n*.7;h=U(h,ell(x,y+4.2,z-5.0,4.0,2.2,3.0),1.4);const inn=ell(x,y-.6,z+1.2,7.7,4.4,8.0);h=S(h,inn,.3);h=max(h,y+.15);const li=hypot(ell(x,y*.02,z+1.6,8.9,8,8.7),y+.35)-.78-.15*sin(atan2(x,z)*15+1)-n*.35;const lu=ell(x,y+2.6-.03*z*z*.3,z-.5,4.2,1.1,6.6)+.25*exp(-x*x*3);return[[h,inn<.5?(z<-2?MO2:MO):n<-.1?DA2:DA],[z>-4?li:9,LO],[lu,[.55,.10,.14,4]]]});
multi("tThan",.42,[-30,-22,-26],[30,12,12],(x,y,z)=>{const n=da(x*.5,y*.5,z*.5)*1.6,ax=abs(x);let d=ell(x,y+10,z+12,20,15,11.5);d=U(d,ell(ax-15,y+8,z+10,8.5,9.5,8),4);d=U(d,ell(x,y+20,z+8,26,10,13),4);d=U(d,cap(ax,y,z,17,-6,-6,19,-22,3,5.6,5.2),2.5);return[[d-n,n>.35?RE:n<-.25?DA2:DA]]});
// bàn tay: lòng bàn tay hướng −y, ngón +z
multi("tTay",.16,[-6,-3,-6],[6,3.6,8.5],(x,y,z)=>{const n=da(x,y,z)*.6;let d=ell(x,y,z+1,4.2,1.7,4.0);const V=[.62,.52,.34,5];let cg=9;for(let i=0;i<4;i++){const u=(i-1.5)*2.15,k=1-.10*abs(i-1.5);d=U(d,cap(x,y,z,u*.9,0,1.5,u*1.18,.35,4.6*k,1.15,1.0),.6);d=U(d,cap(x,y,z,u*1.18,.35,4.6*k,u*1.22,-.5,6.2*k,.98,.8),.3);cg=min(cg,cap(x,y,z,u*1.22,-.35,6.5*k,u*1.24,-1.2,7.7*k,.52,.06))}return[[d-n*.6,n>.12?DA2:DA],[cg,V]]});
}
