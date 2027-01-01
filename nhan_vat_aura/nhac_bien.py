# nhạc tự viết theo tinh thần đoạn mẫu: rải chậm đều, Fa# thứ hoà thanh, ấm, gần như không trống trừ đoạn đánh nhau
src=open('/home/user/aura/voices/khoai/nhac.py').read().split('# Rê=62')[0].replace('D=112.6','D=92.6');exec(src)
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
        c=L[min(len(L)-1,int(i/ n*len(L)))];m=c[PT[i%len(PT)]]+up;k=1 if fade is None else fade[0]+(fade[1]-fade[0])*i/n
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
# SỐ 12: biển. rải 6 nốt như sóng, giai điệu mới
PT=[0,2,3,5,4,3]
def song(t0,t1,L_,st=.31,g=.20,**k): arp(t0,t1,L_,st,g,**k)
def tram(t,d,n=30,v=.7,s=420,a=1.2): pday([n,n+7],t,d,v=v,a=a,sang=s)
# 1 đáy biển
tram(0,4.2);song(.1,3.9,[Fm,Dm_],g=.18);hop([54,61,66],.2,3.6,.5,.9)
# 2 ném đá, cô bé, tiếng khóc
nen(Bm,3.9,2.1,.6);nen(Cs,6.0,2.1,.6);song(3.9,8.1,[Bm,Cs],g=.20);nen(Fm,8.2,2.3,.45);cel([(61,.9),(66,.6),(65,.6),(61,1.0)],8.3,.12)
nen(Dm_,10.5,2.0,.45);nen(Am,12.5,1.9,.45);song(10.5,14.3,[Dm_,Am],.42,.16);hop([66],12.9,1.6,.40,.6,.8)
# 5-6 cưỡi rùa
for t,c,d in((14.4,Am,1.75),(16.15,E_,1.75),(17.9,Fm,.95),(18.85,Dm_,1.0)): nen(c,t,d,.6,1300,.2);hop([c[2]+12,c[4]],t,d+.4,.45,.3)
song(14.4,19.8,[Am,E_,Fm,Dm_],.22,.20);cel([(64,.85),(69,.85),(71,.55),(73,1.1),(71,.5),(69,.9)],14.6,.11)
tram(19.9,2.3,31,.7);song(19.9,21.9,[Cs],.55,.13)
# 7 hắn
tram(22.0,5.2,30,.8,600,.4);hop([54,57,61],22.0,2.8,.75,.8);hop([50,57,62],24.5,2.8,.65,.6);song(22.2,27.1,[Fm,Dm_],.42,.17);tim(22.05,1.0,40)
# 8 rút chốt
nen(Bm,27.2,2.0,.4,600);song(27.2,29.0,[Bm],.36,.16);cel([(61,.7),(62,.7),(66,1.2)],29.4,.12);nen(Cs,29.2,1.7,.45)
# 9-10 xích rơi, im lặng
tim(31.2,1.2,38);tram(31.2,2.4,30,.5);song(33.9,36.4,[Dm_],.62,.13);nen(Dm_,34.0,2.4,.3,500)
# 11 đáy biển đứng dậy
tram(36.6,4.0,30,1.0,700,2.2);tram(38.0,6.4,31,.7,800,2.2);hop([49,53,56],38.2,2.4,.7,1.6,.2);tim(40.15,1.5,38)
for t,c,d in((40.1,Dm_,2.0),(42.1,Cs,2.2)): hop([c[3]+12,c[4],c[5]],t,d+.3,.9,.4,.4);pday(c[:3],t,d+.2,v=.9,a=.3,re=.4,sang=1300)
# 13 ổ khoá
nen(Fm,44.5,1.7,.5);nen(Dm_,46.2,1.8,.6);song(44.5,47.9,[Fm,Dm_],g=.18)
# 14 nó đói
tram(48.0,2.5,30,.9,500,.8);tim(48.4,.8,40);tim(49.4,.9,40);pday([30,37,43],50.5,1.6,v=1.1,a=.06,re=.9,sang=1500);tim(50.5,1.6,38)
# 15-18 rượt đuổi, kéo
B=[(52.0,Fm,1.05),(53.05,Dm_,1.0),(54.05,Bm,1.1),(55.15,Cs,1.1),(56.25,Fm,1.25),(57.5,Am,1.25),(58.75,Dm_,1.25)]
for t,c,d in B:
    pday(c[:4],t,d+.15,v=.95,a=.05,re=.2,sang=1800);hop([c[3]+12,c[4],c[5]],t,d+.3,.75,.12,.3);n=int(d/.18)
    for i in range(n): pday([c[[0,1,0,2][i%4]]+12],t+i*.18,.17,v=.65,a=.012,re=.07,sang=1400)
    tim(t,1.1,46);tim(t+d*.5,.7,52)
nen(Bm,60.0,1.6,.6);nen(Bm,61.5,1.5,.45);nen(Cs,62.9,2.1,.7,900);song(60.0,65.0,[Bm,Bm,Cs],.31,.18,fade=(1.1,.6));cel([(66,.8),(65,.8),(62,.8),(61,1.2)],60.5,.11);tram(63.4,1.9,37,.8,700,1.4)
tim(65.75,1.7,38)
# 19 cô bé : im rồi nhẹ
song(66.2,70.0,[Dm_,Am],.36,.19);nen(Am,67.6,2.4,.5);cel([(64,.7),(69,.7),(73,1.1)],67.7,.13)
# 20 cả làng
for t,c,d in((70.05,Dm_,1.05),(71.1,Am,1.0),(72.1,Fm,1.25),(73.35,Dm_,1.25),(74.6,Cs,1.25)): nen(c,t,d,.8,1500,.15);hop([c[2]+12,c[3]+12,c[5]],t,d+.4,.8,.2,.4);tim(t,.95,48);tim(t+d*.5,.55,54)
song(70.05,75.8,[Dm_,Am,Fm,Dm_,Cs],.20,.20)
# 21 lặng
tim(75.9,1.0,38);nen(Dm_,76.0,1.8,.5);nen(Am,77.6,1.6,.5);song(76.0,78.9,[Dm_,Am],.42,.18,fade=(1.2,.8))
# 22 thuỷ triều
for t,c,d in((79.0,Am,1.15),(80.15,E_,1.1),(81.25,Fm,1.1),(82.35,Dm_,1.1)): nen(c,t,d,.55,1300,.2)
song(79.0,83.4,[Am,E_,Fm,Dm_],.24,.20);cel([(64,.8),(69,.8),(73,.55),(71,1.1),(69,.9)],79.1,.11)
# 23 ngủ
nen(Dm_,83.5,1.8,.5);nen(Am,85.3,1.7,.5);nen(E_,87.0,1.8,.5);song(83.5,88.7,[Dm_,Am,E_],.42,.18);hop([57,62,66],83.6,2.2,.45,1.0);hop([57,61,64],85.4,3.2,.45,1.0,1.4)
# 24
song(88.8,91.6,[Am],.31,.18,fade=(1,.6));nen(Am,88.8,3.0,.5);hop([57,64,69],89.6,2.7,.4,.8,1.5)
x=np.stack([L,R]);t=np.arange(int(S*2.8))/S;ir=[r.normal(0,1,len(t))*np.exp(-t*2.2) for _ in(0,1)];ir=[sosfilt(butter(1,[220,5000],'band',fs=S,output='sos'),i)/np.sqrt((i**2).sum()) for i in ir]
w=np.stack([fftconvolve(x[k],ir[k])[:x.shape[1]] for k in(0,1)]);y=(x+.45*w)[:,:N];y=sosfilt(butter(2,28,'high',fs=S,output='sos'),y,axis=1)
y=np.tanh(y/np.percentile(np.abs(y),99.7)*.8);sf.write('/home/user/aura/voices/bien/nhac.wav',y.T*.8,S);q=np.sqrt((y**2).mean(0));print([round(20*np.log10(np.sqrt((q[i*S:(i+4)*S]**2).mean())),1) for i in range(0,88,4)])
