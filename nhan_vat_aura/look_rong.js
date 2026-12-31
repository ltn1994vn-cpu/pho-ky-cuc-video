import{library}from"./library.js";import{mood,THREE,V3,G,mix,sin,cos,PI}from"./setup.js";import{tu,xe,ban,ghe,rong,tuong,bien}from"./rong.js";
export async function build(F){const X=await library(F),{add,camAt}=X,A=X.own("tu",tu()),E=X.own("xe",xe()),B=X.own("ban",ban()),H=X.own("ghe",ghe()),R=X.own("rong",rong()),W=X.own("tuong",tuong());
 const base=(...o)=>{X.base(X.CB,"none",...o)};
 const goc=(i)=>[0,.7,PI*.5,PI][i%4];
 for(let i=0;i<3;i++)add(i,i+1,{cast:[A],N:16,R:20,skyR:30,mood:X.CB,pose:(s,ts,q)=>{base(A,H,B,E);H.position.set(0,0,-.2);B.position.set(-3.6,0,-2.6);E.position.set(6.4,0,3);E.rotation.y=PI+.6;A.root.rotation.y=PI;if(i<2)A.ngoi(ts,i);else{A.idle(ts);A.non.visible=false;H.visible=B.visible=false}A.expr({eye:.6});return{...camAt([1,6.5,0],[.5,.5],32,[0,.6,-.5][i],.0,38,.05),focus:V3(0,6,0)}}});
 for(let i=0;i<4;i++)add(5+i,6+i,{N:16,R:40,skyR:60,mood:X.CB,pose:(s,ts,q)=>{base(R);R.dat(ts,[[0,20,0],[0,18,14],[10,26,40],[-30,40,70],[30,60,100],[-40,50,150],[0,60,220]],{s:1.4,dau:[0,PI+[0,.7,1.5,0][i],0]});R.expr(ts,{ha:[0,1,.5,.1][i],hien:i===3?1:0,gian:i===3?0:1});return{...camAt([0,22,-4],[.5,.5],i===3?34:48,0,[-.05,0,0,.2][i],44,.02),focus:V3(0,20,0)}}});
 add(10,11,{N:16,R:120,skyR:120,mood:X.CB,pose:(s,ts,q)=>{base(R);R.dat(ts,[[0,50,40],[0,60,70],[50,70,110],[-50,90,140],[60,120,180],[-80,130,230],[0,120,320]],{s:3.4,dau:[.2,PI,0]});R.expr(ts,{ha:.7,gian:1});return{...camAt([0,70,100],[.5,.5],150,0,.05,52,.02),focus:V3(0,50,40)}}});
 add(11,12,{cast:[W],N:16,R:30,skyR:40,mood:X.CB,pose:(s,ts,q)=>{base(W);W.root.rotation.y=PI;W.dung(ts);W.U.uF.value.set(-3,3,0,0);return{...camAt([0,8,0],[.5,.5],36,.2,-.02,40,.02),focus:V3(0,8,0)}}});
 X.S.sort((a,b)=>a.t0-b.t0);return{shots:X.S,enter(){},overlay:null}}
