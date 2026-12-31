// HIỆP SĨ & CON RỒNG CUỐI CÙNG. node bake.mjs y      loại: 1 vải 2 thép 3 da 4 vàng 5 xương 6 khe lửa 7 đen rỗng
import {abs,min,max,sqrt,sin,cos,hypot,PI,pow,atan2,exp,cl,mix,ss,U,S,I,sph,ell,box,cap,tor,cyl,pn,rot,noise} from "./sdf.mjs";
export default function(P,T){const{part,multi,headS}=T;
const TH=[.50,.53,.58,2],TH2=[.30,.32,.37,2],VG=[.86,.56,.16,4],DA=[.13,.065,.035,3],LU=[.16,.17,.20,2],DEN=[.004,.004,.006,7],AO=[.07,.13,.30,1];
const bodyT=(x,y,z)=>{const w=mix(1.90,2.02,ss(-.3,4.4,y))-.16*exp(-pow((y-1.2)/.8,2)),dp=mix(1.30,1.32,ss(-.3,4,y));const p=pow(pow(abs(x)/w,3.2)+pow(abs(z)/dp,3.2),1/3.2);return I((p-1)*mix(dp,w,.35),y-(4.9-.12*x*x),.7)*.85};
const mt=(x,y,r)=>{const a=atan2(x,y),q=hypot(x,y);return[q-.40*r,max(q-(.52+.34*pow(abs(cos(a*4)),5))*r,.46*r-q)]};
const giap=(x,y,z,o=0)=>{const ax=abs(x),b0=bodyT(x,y,z);const rd=.10*exp(-ax*ax*9)*(z>0?1:0)*ss(1,3,y);const L=[];
 L.push([max(b0-.16-rd-.05*ss(3.0,3.6,y),1.45-y),TH]);L.push([max(abs(b0-.20-rd)-.06,abs(y-4.55+.10*x*x)-.09)-.02,VG]);
 L.push([max(b0-.03,-y-1.2),LU]);
 // thắt lưng
 L.push([max(abs(b0-.15)-.09,abs(y-1.42)-.20)-.03,DA],[max(box(x,y-1.42,z-1.55,.34,.30,.12,.06),-.16+min(abs(x),abs(y-1.42)))-.01,VG]);
 // tà giáp 3 lớp
 for(let j=0;j<3;j++){const y0=1.05-.55*j,f=.14+.17*j;L.push([max(abs(b0-f-.10*(y0-y))-.05,abs(y-y0+.03)-.34)-.02,j===2?TH2:TH]);L.push([max(abs(b0-f-.10*(y0-y)-.02)-.055,abs(y-y0+.33)-.035)-.01,VG])}
 // cổ giáp
 const r=pn(x,z*1.03,2.6);L.push([max(abs(r-1.34)-.10,abs(y-5.02)-.30)-.04,TH2],[max(abs(r-1.36)-.11,abs(y-5.32)-.05)-.03,VG],[max(r-1.28,abs(y-5.05)-.10),DEN]);
 // huy hiệu mặt trời
 if(z>0){const[c,ra]=mt(x,y-3.25,1.0);L.push([max(abs(b0-.26-rd)-.07,min(c,ra))-.015,VG])}return L};
multi("yBody",.034,[-2.7,-1.5,-2.1],[2.7,5.6,2.2],giap);
const cau=(x,y,z)=>{const L=[];for(let j=0;j<3;j++)L.push([max(abs(ell(x-.10-.04*j,y+.15+.42*j,z,1.34-.09*j,1.10,1.34-.09*j))-.07,-(y+.35+.42*j)-.05*cos(z*3))-.02,j?TH2:TH]);L.push([max(abs(ell(x-.1,y+.15,z,1.38,1.14,1.38))-.05,abs(y+.36+.05*cos(z*3))-.05)-.02,VG]);return L};
multi("yUpper",.036,[-1.7,-3.1,-1.7],[2.0,1.5,1.7],(x,y,z)=>[...cau(x,y,z),[U(ell(x-.05,y+.20,z,.92,.95,.95),cap(x,y,z,.2,-.6,0,.4,-2.0,0,.78,.76),.3)-.02*sin(y*22)*sin(atan2(z,x)*16),LU]]);
multi("yFore",.032,[-1.4,-2.7,-1.4],[1.4,1.1,1.4],(x,y,z)=>[[max(cap(x,y,z,0,.1,0,-.04,-1.4,0,.80,.64),-1.35-y),TH],[ell(x,y-.05,z,.98,.62,.98),TH2],[max(cap(x,y,z,0,.05,0,1.25,.1,-.1,.34,.12),-x),VG],[tor(x+.04,y+1.30,z,.62,.10),VG],[max(hypot(x,z)-.60-.18*ss(-1.3,-1.8,y),abs(y+1.52)-.22)-.03,DA],[cap(x,y,z,-.03,-1.0,0,-.04,-1.8,0,.46,.44),LU]]);
multi("yDui",.045,[-1.7,-2.9,-1.7],[1.7,1.2,1.7],(x,y,z)=>[[max(cap(x,y,z,0,.1,0,.02,-2.2,0,1.24,1.14),-y-2.0,y-.4),TH],[max(abs(hypot(x,z)-1.22)-.06,abs(y+1.92)-.08)-.02,VG]]);
multi("yOng",.045,[-1.7,-2.8,-1.7],[1.7,1.2,1.9],(x,y,z)=>[[max(cap(x,y,z,0,0,0,0,-1.9,.02,1.18,1.02),-y-1.75),TH],[ell(x,y+.05,z-.30,1.12,.80,1.12),TH2],[ell(x,y+.05,z-1.35,.32,.62,.18),VG],[max(abs(hypot(x,z)-1.10)-.07,abs(y+1.62)-.09)-.02,VG]]);
multi("yGiay",.045,[-1.7,-1.4,-1.7],[1.7,1.2,3.0],(x,y,z)=>{const d=max(U(ell(x,y+.55,z-.75,1.12,.85,1.85),cap(x,y,z,0,.5,0,0,-.4,0,1.0,1.0),.4),-y-1.2);const k=abs(sin(z*4.2));return[[d-.05*pow(k,.5)*ss(.3,.8,z),k<.25&&z>.4?TH2:TH],[max(abs(d)-.10,abs(y+1.1)-.12),DA]]});
// mũ hở mặt (chàng trai) + mũ kín (hiệp sĩ khác)
const mu=(x,y,z,kin)=>{const ax=abs(x),L=[];const o=headS(x,y,z,1.50,1.62,.80),i=headS(x,y,z,1.36,1.60,.60);let sh=max(o,-i,-.55-y);if(!kin)sh=max(sh,-max(box(ax,y-.62,z-1.4,1.17,1.52,1.3,.35)));L.push([sh,TH]);
 if(!kin){const e=box(ax,y-.62,z-1.4,1.17,1.52,1.3,.35);L.push([max(abs(o)-.07,abs(e)-.09)-.01,VG])}
 else{L.push([i+.02,DEN]);L[0][0]=max(sh,-max(abs(y-1.42)-.12,abs(ax-.62)-.44,-z),-max(abs(ax-.10)-.055,abs(y-.55)-.45,-z));L.push([max(abs(o-.02)-.07,min(max(abs(x)-.10,-z),max(abs(y-1.75)-.11,-z+.1)))-.01,VG]);for(let k=0;k<3;k++)L[0][0]=max(L[0][0],-max(hypot(ax-.62,y-.62+.32*k)-.075,-z))}
 L.push([max(abs(o-.02)-.08,abs(y+.42)-.12)-.01,TH2],[max(o-.10-.22*ss(1.6,2.6,y),abs(x)-.09,1.75-y,-z-1.3)-.03,TH2],[cyl?max(hypot(x,z+.25)-.22,abs(y-3.15)-.30):9,VG]);return L};
multi("yMu",.034,[-2.0,-1.0,-2.0],[2.0,3.8,2.0],(x,y,z)=>mu(x,y,z,0));multi("yMuK",.034,[-2.0,-1.0,-2.0],[2.0,3.8,2.0],(x,y,z)=>mu(x,y,z,1));
// bộ giáp đứng chống kiếm, nguyên khối: gốc ở đất
const ca=(x,y,z)=>{const L=giap(x,y-5.2,z);const s=x<0?-1:1,ax=abs(x);for(const c of cau(ax-2.15,y-9.2,z))L.push(c);
 L.push([cap(ax,y,z,2.35,8.7,0,2.55,7.0,.9,.72,.66),LU],[cap(ax,y,z,2.55,7.0,.9,.55,6.1,2.7,.74,.55),TH],[ell(ax-.32,y-5.95,z-2.85,.50,.55,.45),TH2]);
 L.push([cap(ax,y,z,1.05,5.2,0,1.15,3.0,.15,1.2,1.08),TH],[ell(ax-1.15,y-3.0,z-.42,1.08,.78,1.0),TH2],[cap(ax,y,z,1.15,2.9,.1,1.2,.9,0,1.08,.92),TH],[max(ell(ax-1.25,y-.55,z-.8,1.05,.85,1.9),-y),TH2]);
 for(const c of mu(x,y-10.45,z,1))L.push(c);
 L.push([max(box(x,y-2.7,z-2.95,.26,2.7,.07,.02),0),TH],[box(x,y-5.35,z-2.95,1.15,.14,.16,.05),VG],[sph(x,y-6.95,z-2.95,.27),VG],[cap(x,y,z,0,5.4,2.95,0,6.8,2.95,.15,.15),DA]);return L};
multi("yCa",.085,[-4.0,-.1,-2.2],[4.0,14.4,3.6],ca);multi("yXa",.24,[-4.0,-.1,-2.4],[4.0,14.6,3.8],ca);
// ---------- RỒNG THÉP. đầu nhìn +z, miệng y=0, cùng cỡ với rồng cũ để dùng lại răng, mắt
const V=[.135,.145,.175,2],V2=[.24,.255,.30,2],KH=[.05,.03,.03,6],SU=[.40,.35,.27,5],MO=[.30,.035,.028,8],MO2=[.09,.010,.014,8],BU=[.42,.22,.10,9];
const vay=(u,v)=>{const a=u-Math.floor(u)-.5,r=Math.floor(u);const vv=v+(r&1)*.5,b=vv-Math.floor(vv);return[max(0,1-hypot(a*1.7,(b-.1)*1.15)),b]};
multi("yDau",.095,[-7.5,-1.0,-15],[7.5,14.5,11],(x,y,z)=>{const ax=abs(x);let h=ell(x,y-2.1,z+1.2,3.6,2.9,4.6);h=U(h,ell(x,y-1.30,z-4.6,2.45,1.45,5.1),1.2);h=U(h,ell(ax-.95,y-1.75,z-8.1,.80,.62,1.3),.7);h=U(h,cap(ax,y,z,3.1,4.5,-.8,1.0,2.75,4.9,1.05,.42),.4);h=U(h,ell(ax-2.9,y-1.2,z+.4,1.25,1.4,2.4),.8);
 // sống mũi + sừng mũi
 h=U(h,cap(x,y,z,0,3.9,.6,0,2.5,8.2,.34,.26),.3);h=U(h,cap(x,y,z,0,2.6,7.6,0,4.5,7.2,.55,.06),.25);
 const[sc]=vay(atan2(x,y-1)*3.4,z*.60);const mk=ss(9.4,5.5,z)*ss(.7,1.3,y);h-=.20*sc*mk*mix(1,.55,ss(3,6,z));h-=.09*noise(x*1.4,y*1.4,z*1.4);
 h=S(h,ell(ax-2.65,y-3.0,z-2.0,1.12,1.0,1.35),.2);h=S(h,ell(ax-1.05-.25*(z-9),y-2.05,z-9.0,.20,.17,.75),.2);
 const inn=ell(x,y+.2,z-2.6,2.25,1.7,6.6);h=S(h,inn,.2);h=max(h,-y-.10*sin(z*1.6)-.03);
 // sừng lớn cong ra sau, sừng phụ, gai má
 let g=cap(ax,y,z,1.9,4.2,-2.8,3.4,7.4,-6.2,.95,.72);g=U(g,cap(ax,y,z,3.4,7.4,-6.2,4.6,9.4,-10.0,.72,.45),.25);g=U(g,cap(ax,y,z,4.6,9.4,-10.0,4.2,12.6,-13.2,.45,.06),.2);g-=.07*sin(hypot(y-4,z+2.8)*3.6);
 for(const[a,b,c,d,e,f,r]of[[3.3,2.6,-2.6,5.9,3.6,-6.4,.55],[3.2,1.0,-2.4,5.6,.7,-5.6,.45],[2.7,3.8,-2.2,4.9,5.6,-5.6,.45]])g=min(g,cap(ax,y,z,a,b,c,d,e,f,r,.05));
 const jaw=max(hypot(ell(x,y*.02,z-3.5,2.52,3,6.15),y-.30)-.26,-z-1.0);
 return[[h,inn<.4?(z<-1?MO2:MO):mk>.3&&sc<.16?KH:sc>.45&&mk>.4?V2:V],[jaw,V],[g,SU]]});
multi("yHam",.095,[-6,-5,-7],[6,1.6,10.5],(x,y,z)=>{const ax=abs(x);let h=ell(x,y+.5,z-2.9,2.35,1.35,5.9);h=U(h,ell(ax-2.2,y+.2,z+1.2,1.3,1.6,2.0),.8);h=U(h,cap(ax,y,z,1.0,-1.5,6.8,1.5,-3.2,5.6,.5,.06),.2);h=U(h,cap(ax,y,z,1.8,-1.2,3.2,2.6,-3.0,1.4,.5,.06),.2);h=U(h,cap(x,y,z,0,-1.4,7.6,0,-3.7,6.6,.55,.06),.2);h-=.10*noise(x*1.4,y*1.4+9,z*1.4);const inn=ell(x,y-.35,z-2.6,2.05,1.35,5.9);h=S(h,inn,.2);h=max(h,y+.05);const li=max(hypot(ell(x,y*.02,z-3.2,2.38,3,6.0),y+.12)-.26,-z-1.0);const lu=ell(x,y+.55-.02*z*z*.2,z-2.6,1.05,.34,4.8)+.10*exp(-x*x*8);return[[h,inn<.4?MO2:y<-1.3?BU:V],[li,V],[lu,[.50,.07,.07,8]]]});
multi("yKhuc",.12,[-4.2,-4.2,-3.4],[4.2,7.6,3.4],(x,y,z)=>{const a=atan2(x,y);let h=ell(x,y,z,3.0,3.0,2.95);const bg=ss(2.10,2.38,abs(a));const[sc]=vay(a*3.5,z*.62+.25);h-=.34*sc*(1-bg);h-=.24*bg*pow(abs(cos(z*1.45)),.5);let v=max(ell(x,y-3.2+.55*z,z+.7,.36,3.3,1.25)*.7,2-y);return[[h,bg>.5?(abs(cos(z*1.45))<.35?KH:BU):sc<.13?KH:sc>.5?V2:V],[v,SU]]});
multi("yVai",.11,[-2.6,-2.4,-2.6],[2.6,8.4,2.6],(x,y,z)=>{let d=cap(x,y,z,0,0,0,0,6,0,2.0,1.15);const[sc]=vay(atan2(x,z)*2.4,y*.6);return[[d-.22*sc,sc<.13?KH:sc>.5?V2:V]]});
multi("yBan",.08,[-3.2,-1.6,-2.4],[3.2,2.0,4.8],(x,y,z)=>{let d=ell(x,y-.1,z-.2,1.35,.95,1.5),c=9;for(const u of[-1,0,1]){d=U(d,cap(x,y,z,u*.7,0,.8,u*1.6,-.45,2.5-.3*abs(u),.62,.48),.25);c=min(c,cap(x,y,z,u*1.6,-.40,2.6-.3*abs(u),u*1.95,-1.15,4.2-.4*abs(u),.42,.05))}d=max(d-.10*vay(x*1.3,z*.8)[0],-1.2-y);c=min(c,cap(x,y,z,0,0,-1,0,-1.0,-2.1,.4,.05));return[[d,V],[c,SU]]});
}
