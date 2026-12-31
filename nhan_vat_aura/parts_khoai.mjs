// NỬA CỦ KHOAI: cậu bé Khoai + con thú củ. node bake.mjs v
import {abs,min,max,sqrt,sin,cos,hypot,PI,pow,atan2,exp,cl,mix,ss,U,S,I,sph,ell,box,cap,tor,cyl,pn,rot,noise} from "./sdf.mjs";
export default function(P,T){const{part,multi,headS}=T;
const HG=[.17,.095,.055,1],HG2=[.10,.052,.030,1],SK=[.60,.37,.26,5],DEN=[.2,.1,.05,1];
const bodyT=(x,y,z)=>{const w=mix(1.98,1.60,ss(-.3,4.4,y)),dp=mix(1.36,1.06,ss(-.3,4,y));const p=pow(pow(abs(x)/w,3.6)+pow(abs(z)/dp,3.6),1/3.6);return I((p-1)*mix(dp,w,.35),y-(4.9-.12*x*x),.7)*.85};
multi("vBody",.036,[-2.7,-1.5,-2.0],[2.7,5.6,2.1],(x,y,z)=>{const b0=bodyT(x,y,z),ax=abs(x);const w=.06*sin(x*4.2+sin(y))*ss(1.6,-1,y);const b=max(b0-.06-w,-1.15-y+.12*cos(x*1.6));const r=pn(x,z*1.03,2.6);
 const L=[[b,HG],[max(abs(r-1.24)-.10,abs(y-4.90)-.20)-.04,HG2],[max(abs(b0-w-.07)-.06,abs(y+.98-.12*cos(x*1.6))-.12)-.02,HG2]];
 if(z>0){L.push([max(abs(b0-.09)-.04,abs(x+.10)-.10,-y-.9,y-4.8)-.02,HG2]);for(const k of[3.6,2.0,.5])L.push([ell(x+.10,y-k,b0-.13,.10,.10,.07),HG2]);
  // miếng vá + hai túi
  L.push([max(abs(b0-w-.10)-.035,abs(x-1.0)-.42,abs(y-.55+.1*x)-.40)-.02,[.13,.20,.27,1]],[max(abs(b0-w-.10)-.03,abs(x+1.05)-.42,abs(y-.55)-.42)-.02,HG2])}return L});
multi("vUpper",.034,[-1.4,-3.1,-1.5],[1.9,1.4,1.5],(x,y,z)=>{const w=.03*sin(y*4.2+z*2.4+x)*ss(.3,-1,y),a=ell(x-.05,y+.20,z,.92,1.0,.95),b=cap(x,y,z,.2,-.6,0,.4,-2.0,0,.76,.80);return[[U(a,b,.4)-w,HG]]});
multi("vFore",.032,[-1.3,-2.7,-1.3],[1.3,1.0,1.3],(x,y,z)=>[[max(cap(x,y,z,0,0,0,-.04,-1.5,0,.76,.92),-1.55-y),HG],[tor(x+.04,y+1.50,z,.86,.10),HG2],[cap(x,y,z,-.03,-1.0,0,-.04,-1.8,0,.50,.46),SK]]);
// tóc bù xù con trai: chỏm sau xoáy
part("vHair",.030,[-2.4,-.3,-2.2],[2.4,4.2,1.9],(x,y,z)=>{let d=max(headS(x,y,z,1.36,1.42,.55),-headS(x,y,z,1.17));const an=atan2(x,-z);d-=.055*pow(abs(sin(an*9+y*.9)),.6);const lo=mix(.35,1.72,ss(-.6,.62,z))-.55*ss(.85,1.2,abs(x))*ss(.2,.9,z)+.22*abs(sin(x*3.1+.6));d=max(d,lo-y);for(const[a,b,c,e,f,g,r]of[[.1,2.6,-.3,.55,3.55,-.9,.34],[-.3,2.6,-.1,-.75,3.35,-.2,.30],[.5,2.55,.3,1.05,3.05,.35,.28],[-.9,2.3,-.7,-1.55,2.75,-1.0,.27]])d=U(d,cap(x,y,z,a,b,c,e,f,g,r,.05),.22);return d});
// ---------- CON THÚ CỦ: nửa trên (có mắt, sừng), nửa dưới (hàm, bụng), chân, tai. Bản lề y=0, đất y=-6.2, mặt +z
const DA=[.150,.098,.070,5],DA2=[.225,.150,.100,5],RE=[.060,.115,.045,5],MO=[.34,.060,.085,4],MO2=[.11,.012,.030,4],LO=[.27,.115,.105,5],SU=[.46,.38,.26,5];
const da=(x,y,z)=>.50*noise(x*.62,y*.62,z*.62)+.22*noise(x*1.6,y*1.6,z*1.6)+.10*noise(x*3.6,y*3.6,z*3.6);
const nep=(x,y,z)=>.09*pow(abs(sin(y*2.1+.9*noise(x*.5,y*.5,z*.5)*3)),6);
multi("vTren",.105,[-8,-1.0,-7.6],[8,10.2,7.8],(x,y,z)=>{const n=da(x,y,z);let h=ell(x,y-.5,z,6.1+.25*sin(y*.8),6.1,5.9);h=U(h,ell(x+1.6,y-3.9,z+1.2,4.0,3.6,3.8),1.8);h=U(h,ell(x+2.35,y-3.5,z-4.0,2.35,2.0,2.0),.9);h=U(h,ell(x-2.45,y-3.0,z-4.3,1.75,1.55,1.6),.8);h=U(h,ell(x-.05,y-1.75,z-5.7,1.25,.85,.95),.6);h-=n*.75;h+=nep(x,y,z);
 h=S(h,ell(x+2.35,y-3.35,z-5.6,1.62,1.45,1.6),.25);h=S(h,ell(x-2.45,y-2.95,z-5.75,1.10,1.0,1.25),.2);h=S(h,ell(abs(x-.05)-.45,y-1.75,z-6.75,.24,.20,.5),.12);
 const inn=ell(x,y+.2,z-.4,4.9,2.7,4.9);h=S(h,inn,.25);h=max(h,-y-.10*sin(x*1.7));
 const li=hypot(ell(x,y*.02,z-.05,5.75,8,5.6),y-.22)-.44-.09*sin(atan2(x,z)*15)-n*.18;
 // một sừng cong, một sừng gãy
 let su=cap(x,y,z,-3.6,5.6,-.6,-5.0,8.0,-1.0,.72,.45);su=U(su,cap(x,y,z,-5.0,8.0,-1.0,-4.4,9.8,-.6,.45,.10),.15);su=U(su,cap(x,y,z,3.3,5.2,-.4,4.3,6.7,-.7,.66,.52),.1);su+=.05*sin(y*9);
 const col=inn<.35&&y<2.7?(z<0?MO2:MO):n>.24&&y>3.2?RE:n<-.14?DA2:DA;return[[h,col],[z>-2.5?li:9,LO],[su,SU]]});
multi("vDuoi",.105,[-7.4,-5.8,-7.4],[7.4,1.6,7.6],(x,y,z)=>{const n=da(x,y+30,z);let h=ell(x,y+.4,z+.1,5.95,4.6,5.75)-n*.6+nep(x,y,z);const inn=ell(x,y-.3,z-.4,4.6,2.7,4.7);h=S(h,inn,.25);h=max(h,y+.10);const li=hypot(ell(x,y*.02,z+.0,5.6,8,5.5),y+.25)-.42-.08*sin(atan2(x,z)*13+1)-n*.18;let lu=ell(x-.5,y+1.35,z-1.2,2.4,.62,3.6)+.16*exp(-(x-.5)*(x-.5)*4);
 return[[h,inn<.35?(z<0?MO2:MO):n<-.12?DA2:DA],[z>-2.5?li:9,LO],[lu,[.60,.13,.17,4]]]});
multi("vChan",.075,[-2.2,-3.6,-2.2],[2.2,1.8,3.2],(x,y,z)=>{const n=da(x+9,y,z)*.35;let d=cap(x,y,z,0,.4,0,0,-2.0,.1,1.45,1.15);d=U(d,ell(x,y+2.35,z-.45,1.45,.85,1.85),.4);d=max(d,-y-3.0);let mg=9;for(const u of[-.85,0,.85])mg=min(mg,cap(x,y,z,u,-2.55,1.9-.2*abs(u),u*1.1,-2.85,2.55-.2*abs(u),.32,.09));return[[d-n*.5,n>.08?DA2:DA],[mg,SU]]});
// tai rủ: gốc (0,0,0), rủ xuống -y
multi("vTai",.06,[-1.9,-5.4,-1.2],[1.9,1.2,1.2],(x,y,z)=>{const u=cl(-y/4.6);let d=ell(x,y+2.3,z-.25*sin(u*3),1.05+.45*u,2.8,.42);d=U(d,ell(x,y,z,.6,.7,.5),.4)-.05*noise(x*2,y*2,z*2);return[[d,z>.12?[.33,.15,.13,5]:DA]]});
}