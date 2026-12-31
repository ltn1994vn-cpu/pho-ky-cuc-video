# nhạc tự viết theo tinh thần đoạn mẫu: rải chậm đều, Fa# thứ hoà thanh, ấm, gần như không trống trừ đoạn đánh nhau
src=open('/home/user/aura/voices/khoai/nhac.py').read().split('# Rê=62')[0].replace('D=112.6','D=101.6');exec(src)
def harp(n,d=2.6,v=1):
    f=hz(n);t=np.arange(int(S*d))/S;x=sum(a*np.sin(2*np.pi*f*k*t*(1+.0003*k*k))*np.exp(-t*(1.3+.9*k)) for k,a in((1,1),(2,.42),(3,.16),(4,.07)));return x*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.05)*v*.55
def hop(ns,t0,d,v=.5,a=.8,re=.9):   # dàn giọng "a" êm
    t=np.arange(int(S*d))/S;e=np.minimum(1,t/a)*np.minimum(1,(d-t)/re)
    for j,n in enumerate(ns):
        for q in(-1,1):
            f=hz(n)*(1+q*.0028);ph=2*np.pi*np.cumsum(f*(1+.0045*np.sin(2*np.pi*(4.7+.3*j)*t+j+q)))/S;x=np.zeros_like(t)
            for k in range(1,14):
                fk=hz(n)*k;am=(np.exp(-((fk-720)/260)**2)+.55*np.exp(-((fk-1150)/300)**2)+.16*np.exp(-((fk-2700)/500)**2)+.25*np.exp(-((fk-300)/200)**2))/k**.35
                if am>.01:x+=am*np.sin(k*ph+j)
            put(x*e*.10*v,t0,1,q*.55)
Fm=[42,49,54,57,61,66];Dm_=[38,45,50,57,62,66];Bm=[35,47,50,54,59,62];Cs=[37,49,53,56,59,65];Am=[45,52,57,61,64,69];E_=[40,47,52,56,59,64]
PT=[0,2,4,3,5,4,3,2]
def arp(t0,t1,L,st=.285,g=.22,up=12,fade=None):
    n=int((t1-t0)/st)
    for i in range(n):
        c=L[min(len(L)-1,int(i/ n*len(L)))];m=c[PT[i%8]]+up;k=1 if fade is None else fade[0]+(fade[1]-fade[0])*i/n
        put(harp(m,2.6),t0+i*st+r.normal(0,.006),g*k*(1.15 if i%4==0 else .85),(-1)**i*.28)
def nen(c,t,d,v=.6,sang=900,a=.9): pday(c[:3],t,d+.7,v=v,a=a,re=.9,sang=sang)
def cel(ns,t,g=.22):   # giai điệu trầm: [(nốt, dài)]
    for n,d in ns:
        if n: pday([n],t,d+.25,v=g*6,a=.16,re=.3,sang=1300)
        t+=d
def tim(t,v=1,f=48): put(trong(v,f),t,.75)
def hanh(t0,t1,g=1):
    t=t0;i=0
    while t<t1: tim(t,(.75 if i%2==0 else .4)*g,50);t+=.714;i+=1
# 1 đoàn quân
hanh(.1,4.4,.8);nen(Fm,0,2.3,.75);nen(Dm_,2.3,2.2,.75);arp(.05,4.4,[Fm,Dm_],g=.20);hop([54,61,66],0,2.5,.6,.5);hop([54,57,62],2.3,2.5,.6,.4)
# 2 vắng
nen(Cs,4.6,2.4,.45,500);arp(4.8,7.0,[Cs],.57,.16)
# 3-4 chàng trai, người cha : chủ đề
nen(Fm,7.1,2.4,.5);nen(Am,9.5,2.4,.5);nen(Dm_,11.95,1.8,.6);nen(Cs,13.7,1.7,.6);arp(7.1,11.9,[Fm,Am],g=.22);arp(11.95,15.3,[Dm_,Cs],g=.22)
cel([(66,.86),(69,.57),(68,.57),(66,.57),(65,1.0)],11.95,.13)
# 5 hành trình
for t,c,d in((15.35,Fm,2.4),(17.75,Bm,1.3),(19.05,Cs,1.95)): nen(c,t,d,.8,1300,.2);hop([c[2]+12,c[4]],t,d+.4,.55,.25)
arp(15.35,20.9,[Fm,Fm,Bm,Cs,Cs],.19,.20);hanh(15.35,20.9,.8)
# 6-7 hang
pday([30,37],21.0,5.8,v=.7,a=1.2,sang=420);arp(21.3,23.6,[Fm],.72,.13);pday([31,37,43],23.9,2.8,v=.9,a=.08,re=1.6,sang=800);tim(23.95,1.1,40);pday([30,37,42],26.65,3.5,v=.8,a=.5,sang=600);cel([(54,1.0),(53,1.1),(50,1.0)],27.0,.12)
# 8 rút kiếm
pday([30,42],30.05,3.0,v=.7,a=.6,sang=700);arp(30.2,33.0,[Cs],.285,.15,fade=(.5,1.3));hop([53,61],31.3,1.8,.6,1.2,.2)
# 9 đánh nhau
B=[(33.0,Fm,1.55),(34.55,Dm_,1.55),(36.1,Bm,1.2),(37.3,Cs,1.2),(38.5,Fm,1.25),(39.75,Dm_,1.25),(41.0,Am,1.3),(42.3,Cs,1.3)]
for t,c,d in B:
    pday(c[:4],t,d+.2,v=1.05,a=.05,re=.2,sang=1900);hop([c[3]+12,c[4],c[5]],t,d+.35,.85,.12,.3)
    n=int(d/.1785)
    for i in range(n): pday([c[[0,1,0,2][i%4]]+12],t+i*.1785,.17,v=.75,a=.012,re=.07,sang=1500)
    tim(t,1.2,46);tim(t+d*.5,.75,52);tim(t+d*.75,.5,56)
# 10 dừng lại
nen(Dm_,43.6,2.0,.7,900,.3);nen(Bm,45.5,2.0,.45);nen(Fm,47.5,2.1,.45);arp(43.7,49.5,[Dm_,Bm,Fm],g=.20);cel([(None,.4),(66,.86),(69,.57),(68,.57),(66,.86),(62,.9)],45.7,.10)
# 11 nhát cuối
for t,c,d in((49.6,Bm,1.75),(51.35,Cs,1.7)): pday(c[:4],t,d,v=1.0,a=.4,re=.05,sang=1700);hop([c[3]+12,c[4],c[5]],t,d,.8,.6,.06)
for i in range(15): tim(49.7+3.2*(i/15)**.8,.35+.05*i,52)
tim(53.05,1.7,38);pday([42,54,61,66],53.05,1.2,v=1.0,a=.02,re=.9,sang=2600)
# 12-14 cha
tim(54.95,1.4,36);nen(Bm,54.6,3.8,.5,500);hop([50,54,59],55.4,3.0,.45,1.2)
arp(58.35,62.3,[Fm,Dm_],.36,.22);cel([(66,.9),(69,.6),(68,.6),(66,.7),(65,1.1)],58.4,.11);nen(Dm_,60.6,1.8,.35)
for t,c,d in((62.35,Dm_,1.3),(63.65,Am,1.3),(64.95,Cs,1.4)): hop([c[2]+12,c[3]+12,c[5]],t,d+.6,.8,.4,.7);nen(c,t,d,.65,1300,.3)
arp(62.35,66.2,[Dm_,Am,Cs],g=.22)
# 15-16 giáp rỗng
for t,c,d in((66.3,Fm,2.8),(69.1,Bm,2.9),(72.0,Dm_,1.9),(73.9,Cs,1.9)): nen(c,t,d,.5)
arp(66.3,75.7,[Fm,Bm,Dm_,Cs],g=.19);hop([54,61],66.3,3.0,.35);cel([(61,1.1),(62,.86),(59,1.4)],69.1,.11);cel([(66,.86),(69,.57),(68,.86),(65,1.2)],72.1,.12)
# 17-18 lời nguyền
pday([30,37,42],75.75,5.6,v=.75,a=1.6,sang=600);arp(75.9,81.2,[Cs,Cs,Dm_],.40,.16);hop([49,53,56],77.6,3.8,.55,2.0);arp(81.3,85.1,[Dm_,Cs],.285,.20,fade=(.7,1.4));pday([37,43,49],81.3,4.0,v=.9,a=2.6,re=.2,sang=1000)
for t,c,d in((85.2,Cs,1.72),(86.95,Fm,1.4)): pday(c[:4],t,d+.2,v=1.2,a=.04,re=.5,sang=2200);hop([c[3]+12,c[4],c[5]],t,d+.3,.95,.10,.5);tim(t,1.4,42)
for i in range(8): tim(85.4+1.45*i/8,.45+.07*i,54)
# 19-20 nhiều năm sau
pday([30,37],88.3,5.0,v=.6,a=1.2,sang=450);arp(88.6,92.9,[Fm,Cs],.57,.14);nen(Bm,93.0,2.5,.4,600);nen(Cs,95.5,2.4,.45,700);arp(95.0,97.8,[Fm,Dm_],.36,.18);cel([(66,.86),(69,.57),(68,.57),(65,.9)],95.0,.10)
# 21 lại một đoàn quân (nối về đầu)
hanh(98.1,101.5,.8);nen(Dm_,97.9,1.9,.7);nen(Cs,99.8,1.4,.7);arp(97.95,101.4,[Dm_,Cs],g=.20);hop([54,57,62],97.9,2.0,.55,.4);hop([53,56,61],99.8,1.7,.55,.4,.3)
x=np.stack([L,R]);t=np.arange(int(S*2.8))/S;ir=[r.normal(0,1,len(t))*np.exp(-t*2.2) for _ in(0,1)];ir=[sosfilt(butter(1,[220,5000],'band',fs=S,output='sos'),i)/np.sqrt((i**2).sum()) for i in ir]
w=np.stack([fftconvolve(x[k],ir[k])[:x.shape[1]] for k in(0,1)]);y=(x+.45*w)[:,:N];y=sosfilt(butter(2,28,'high',fs=S,output='sos'),y,axis=1)
y=np.tanh(y/np.percentile(np.abs(y),99.7)*.8);sf.write('/home/user/aura/voices/rong2/nhac.wav',y.T*.8,S);q=np.sqrt((y**2).mean(0));print([round(20*np.log10(np.sqrt((q[i*S:(i+4)*S]**2).mean())),1) for i in range(0,100,4)])
