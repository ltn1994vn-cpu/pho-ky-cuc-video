// ÔNG TƯ XE ÔM + RỒNG ĐEN. node bake.mjs z
import {abs,min,max,sqrt,sin,cos,hypot,PI,pow,atan2,exp,cl,mix,ss,U,S,I,sph,ell,box,cap,tor,cyl,pn,rot,noise} from "./sdf.mjs";
export default function(P,T){const{part,multi,headS}=T;
const AO=[.115,.150,.105,1],AO2=[.070,.092,.066,1],SM=[.62,.60,.54,1],SK=[.52,.33,.24,5],KE=[.62,.52,.30,2];
const bodyT=(x,y,z)=>{const w=mix(2.02,1.92,ss(-.3,4.4,y))-.08*exp(-pow((y-1.6)/1.0,2)),dp=mix(1.36,1.16,ss(-.3,4,y));const p=pow(pow(abs(x)/w,3.8)+pow(abs(z)/dp,3.8),1/3.8);return I((p-1)*mix(dp,w,.35),y-(4.9-.12*x*x),.7)*.85};
multi("zBody",.036,[-2.8,-1.5,-2.1],[2.8,5.7,2.2],(x,y,z)=>{const b0=bodyT(x,y,z),ax=abs(x),w=.05*sin(x*3.6+sin(y*1.3))*ss(2.4,-1,y)+.03*sin(y*5+x*2)*ss(1,4,y);const b=max(b0-.09-w,-1.05-y);const r=pn(x,z*1.03,2.6);
 const vo=.16+.20*max(0,y-2.6);const L=[[z>0&&ax<vo?max(b,.0+(b0-w-.0)):b,AO],[max(abs(b0-w-.10)-.09,abs(y+.86)-.22)-.03-.025*sin(atan2(x,z)*40),AO2]];
 // áo thun trong + cổ áo bẻ
 L.push([max(abs(b0-.03)-.08,ax-vo-.06,z>0?-9:9,2.3-y,y-4.9),SM]);L.push([max(abs(r-1.36)-.14,abs(y-4.92-.10*(z<0?1:-1))-.34-.05*sin(atan2(x,z)*2),z>.3&&ax<.42?9:-9)-.05,AO2]);
 if(z>0){L.push([max(abs(b0-w-.11)-.05,abs(ax-vo-.04)-.06,-y-.7,y-4.7)-.02,KE]);for(const s of[-1,1])L.push([max(abs(b0-w-.13)-.05,abs(x-s*1.12)-.46,abs(y-3.15)-.40)-.03,AO2],[max(abs(b0-w-.17)-.05,abs(x-s*1.12)-.48,abs(y-3.50+.12*(.4-abs(x-s*1.12)))-.13)-.03,AO]);L.push([max(abs(b0-w-.12)-.035,abs(x-1.15)-.42,abs(y-.75-.1*x)-.38)-.02,[.24,.15,.09,1]])}return L});
multi("zUpper",.034,[-1.5,-3.1,-1.6],[2.0,1.5,1.6],(x,y,z)=>{const w=.05*sin(y*4.6+z*2.4+x)*ss(.5,-1.2,y),a=ell(x-.08,y+.22,z,1.04,1.10,1.06),b=cap(x,y,z,.24,-.6,0,.4,-2.0,0,.84,.84);return[[U(a,b,.4)-w,AO]]});
multi("zFore",.032,[-1.3,-2.7,-1.3],[1.3,1.0,1.3],(x,y,z)=>{const w=.045*sin(y*5+x*2+z);return[[max(cap(x,y,z,0,0,0,-.04,-1.35,0,.82,.78)-w,-1.60-y),AO],[tor(x+.04,y+1.55,z,.68,.13),AO2],[cap(x,y,z,-.03,-1.0,0,-.04,-1.8,0,.54,.48),SK]]});
// ---------- RỒNG (đơn vị riêng): đầu nhìn về +z, đường miệng y=0
const DE=[.030,.040,.062,4],DE2=[.060,.085,.120,4],VG=[.70,.42,.09,3],DO=[.34,.035,.030,4],DO2=[.10,.010,.016,4],SU=[.62,.50,.30,5];
const vay=(u,v)=>{const a=u-Math.floor(u)-.5,r=Math.floor(u);const vv=v+(r&1)*.5,b=vv-Math.floor(vv);return max(0,1-hypot(a*1.7,b*.9))};
multi("zSo",.095,[-6,-1.0,-13],[6,13.2,11],(x,y,z)=>{const ax=abs(x);let h=ell(x,y-2.0,z+1.2,3.7,3.0,4.4);h=U(h,ell(x,y-1.35,z-4.6,2.55,1.55,5.0),1.3);h=U(h,ell(ax-1.05,y-2.35,z-8.2,1.05,.95,1.15),.7);h=U(h,cap(ax,y,z,2.9,4.1,-.6,1.15,3.0,4.6,1.05,.55),.55);h=U(h,ell(ax-3.0,y-1.3,z+.2,1.3,1.5,2.6),.9);
 // sống mũi có gai, vảy
 for(let i=0;i<4;i++)h=U(h,cap(x,y,z,0,2.9-.12*i,5.8-1.5*i,0,4.0+.25*i,4.9-1.5*i,.42,.07),.25);
 const sc=vay(atan2(x,y-1)*3.2,z*.62);h-=.16*sc*ss(5.5,2,z)*ss(.6,1.4,y);h-=.10*noise(x*1.4,y*1.4,z*1.4);
 h=S(h,ell(ax-2.65,y-3.0,z-2.0,1.12,1.0,1.35),.2);h=S(h,ell(ax-1.05,y-2.75,z-9.2,.42,.38,.75),.2);
 const inn=ell(x,y+.2,z-2.6,2.25,1.7,6.6);h=S(h,inn,.2);h=max(h,-y-.10*sin(z*1.6)-.03);
 const li=max(hypot(ell(x,y*.02,z-3.5,2.75,3,6.4),y-.30)-.21,-z-1.0);
 // gạc nai
 let g=cap(ax,y,z,1.7,4.0,-2.6,2.5,6.6,-5.4,.66,.52);g=U(g,cap(ax,y,z,2.5,6.6,-5.4,3.6,10.6,-7.4,.52,.10),.2);g=U(g,cap(ax,y,z,2.45,6.4,-5.2,4.7,8.6,-4.6,.40,.09),.2);g=U(g,cap(ax,y,z,2.9,8.2,-6.2,2.3,10.8,-8.8,.36,.08),.2);g-=.06*sin((y-z)*4);
 return[[h,inn<.4?(z<-1?DO2:DO):sc>.35&&z<4?DE2:y>2.7&&ax<.5?DE2:DE],[li,VG],[g,SU]]});
multi("zHam",.095,[-5,-5,-6],[5,1.6,10.5],(x,y,z)=>{const ax=abs(x);let h=ell(x,y+.5,z-2.9,2.45,1.45,5.9);h=U(h,ell(ax-2.2,y+.2,z+1.2,1.3,1.6,2.0),.8);h=U(h,ell(x,y+1.5,z-7.0,1.2,.8,1.5),.6);h-=.10*noise(x*1.4,y*1.4+9,z*1.4);const inn=ell(x,y-.35,z-2.6,2.05,1.35,5.9);h=S(h,inn,.2);h=max(h,y+.05);const li=max(hypot(ell(x,y*.02,z-3.2,2.55,3,6.1),y+.22)-.20,-z-1.0);const lu=ell(x,y+.55-.02*z*z*.2,z-2.6,1.15,.36,4.6)+.10*exp(-x*x*8);return[[h,inn<.4?DO2:y<-1.1?VG:DE],[li,VG],[lu,[.55,.08,.10,4]]]});
// một khúc thân, trục z, bán kính 3
multi("zKhuc",.12,[-4.2,-4.2,-3.2],[4.2,6.6,3.2],(x,y,z)=>{const a=atan2(x,y),r=hypot(x,y);let h=ell(x,y,z,3.0,3.0,2.9);const bg=ss(2.05,2.35,abs(a));const sc=vay(a*3.5,z*.62+.25);h-=.24*sc*(1-bg);h-=.20*bg*pow(abs(cos(z*1.45)),.5);const v=ell(x,y-3.5+.35*z,z+.4,.30,1.9,1.25)*.7;return[[h,bg>.5?VG:sc>.42?DE2:DE],[v,DO]]});
// chân rồng: gốc ở vai, vuốt hướng −y +z
multi("zChan",.10,[-3.6,-8.4,-3.4],[3.6,2.2,5.4],(x,y,z)=>{let d=cap(x,y,z,0,0,0,0,-3.2,-1.6,1.7,1.05);d=U(d,cap(x,y,z,0,-3.2,-1.6,0,-6.0,.4,.95,.75),.4);d=U(d,ell(x,y+6.3,z-1.0,1.35,.75,1.3),.4);d-=.10*vay(x*1.3,y*.8);let c=9;for(const u of[-1,0,1]){d=U(d,cap(x,y,z,u*.7,-6.4,1.6,u*1.5,-6.1,3.0-.3*abs(u),.52,.42),.2);c=min(c,cap(x,y,z,u*1.5,-6.1,3.0-.3*abs(u),u*1.75,-7.3,4.2-.3*abs(u),.36,.04))}return[[d,DE],[c,SU]]});
}
