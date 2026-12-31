# nhạc cổ tích tự viết: đàn tranh (Karplus) + sáo + dàn dây nền + trống; thang âm ngũ cung Rê
import numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
S=48000;D=112.6;N=int(S*D);r=np.random.default_rng(3);L=np.zeros(N+S*6);R=L.copy()
hz=lambda n:440*2**((n-69)/12)
def put(x,t,g=1,p=0):
    i=int(t*S)
    if i>=N: return
    x=x[:len(L)-i];L[i:i+len(x)]+=x*g*np.cos((p+1)*np.pi/4)*1.2;R[i:i+len(x)]+=x*g*np.sin((p+1)*np.pi/4)*1.2
def tranh(n,d=2.2,v=1):
    f=hz(n);P=int(S/f);b=r.uniform(-1,1,P);b=np.convolve(b,[.25,.5,.25],'same');M=int(S*d);y=np.zeros(M)
    from scipy.signal import lfilter
    e=np.zeros(M);e[:P]=b;a=np.zeros(P+2);a[0]=1;a[P]=-.4985;a[P+1]=-.4985
    y=lfilter([1],a,e);t=np.arange(M)/S;return y*np.exp(-t*1.1)*v*np.minimum(1,(d-t)/.05)
def sao(n,d,v=1,n0=None):
    t=np.arange(int(S*d))/S;f=hz(n)*np.ones_like(t)
    if n0: f=hz(n0)+(hz(n)-hz(n0))*np.minimum(1,t/.12)
    vb=1+.007*np.sin(2*np.pi*5.2*t)*np.clip((t-.25)/.4,0,1);p=2*np.pi*np.cumsum(f*vb)/S
    x=np.sin(p)+.28*np.sin(2*p)+.10*np.sin(3*p);h=sosfilt(butter(2,[hz(n)*.9,min(20000,hz(n)*3)],'band',fs=S,output='sos'),r.normal(0,1,len(t)))*.10
    e=np.minimum(1,t/.07)*np.minimum(1,(d-t)/.18);return (x+h)*e*v*.5
def day(ns,d,v=1,a=.6,re=.8,sang=1800):
    t=np.arange(int(S*d))/S;y=np.zeros((2,len(t)))
    for n in ns:
        for k in range(5):
            f=hz(n)*(1+r.normal(0,.0022));y[k%2]+=2*((f*t+r.random())%1)-1
    s=butter(2,sang,fs=S,output='sos');e=np.minimum(1,t/a)*np.minimum(1,(d-t)/re);return sosfilt(s,y,axis=1)*e*v*.06
def pday(ns,t,d,**k):
    y=day(ns,d,**k);i=int(t*S);m=min(y.shape[1],len(L)-i);L[i:i+m]+=y[0][:m]+.3*y[1][:m];R[i:i+m]+=y[1][:m]+.3*y[0][:m]
def trong(v=1,f=62):
    t=np.arange(int(S*1.1))/S;return (np.sin(2*np.pi*np.cumsum(f+70*np.exp(-t*30))/S)*np.exp(-t*4.5)+.25*r.normal(0,1,len(t))*np.exp(-t*60))*v
# Rê=62 Mi Fa# La Si

def gd(ns,t0,dt,g=.32,p0=-.2,d=2.4):
    for i,n in enumerate(ns):
        if n: put(tranh(n,d),t0+i*dt,g,p0+.06*(i%7))
def hh(t,c,d,v=.7,a=.5,sang=1900): pday(c,t,d+.4,v=v,a=a,re=.8,sang=sang)
D1=[50,57,62,66];G1=[43,50,59,62];A1=[45,52,57,61];Bm=[47,54,59,62];Dm=[38,45,53,57]
ru=[74,71,69,None,71,74,69,None,66,69,71,None,69,66,64,None]   # điệu ru chính
# 1 chiều vàng 0-9.2
hh(0,D1,4.6);hh(4.6,G1,4.6)
gd(ru,.1,.575,.36);
for t,n,d,a in((.4,86,1.4,81),(2.0,83,.8,None),(3.1,81,1.4,83),(6.4,78,1.2,None),(7.8,76,1.2,78)): put(sao(n,d,1,a),t,.085,.2)
# 2 bếp lửa 9.2-14
hh(9.2,Bm,2.4,.6);hh(11.6,G1,2.6,.6);gd([71,None,69,66,None,69,None,66,64,None,62,None],9.3,.4,.28)
# 3 đêm mưa 14-27
pday([38,45],14.0,7.2,v=.9,a=1.0,sang=650);pday([38,45,53],21.0,2.7,v=.7,a=.8,sang=900)
for t in(14.35,16.6): put(trong(.8,50),t,.7)
gd([62,None,65,None,64,None,57,None,62,None,65,None,60,None,57,None],14.6,.42,.20)
for t,n,d,a in((18.3,69,1.4,None),(19.8,65,1.6,69)): put(sao(n,d,1,a),t,.09)
hh(23.6,[43,50,58,62],3.7,.6);gd([70,None,69,None,65,None,62,None],23.8,.42,.20)
# 4 cậu hỏi 27.2-37
hh(27.2,[45,52,57],2.8,.45);hh(30.0,G1,2.2,.55);gd([74,None,71,69],30.9,.28,.26)
hh(32.1,D1,3.2,.65);gd([66,69,71,74,None,71,69,None],32.3,.38,.28);hh(35.3,G1,1.0,.7);gd([69,71,74,78,81,86],36.35,.09,.30)
# 5 vui, lớn dần 37.2-53.7
for k,(t,c) in enumerate([(37.2,D1),(39.2,G1),(41.2,Bm),(43.0,A1),(45.35,D1),(47.2,G1),(49.5,D1),(51.6,[43,50,59,66])]): hh(t,c,[2,2,1.8,2.3,1.9,2.3,2.1,2.2][k],.75)
for i in range(29):
    t=37.25+i*.35;put(tranh([50,57,62,57][i%4],.8),t,.30);put(tranh([74,76,78,81,78,76,74,71,74,78,81,83][i%12],1.2),t+.175,.24,(-1)**i*.35)
    if i%2==0: put(trong(.45,85),t,.45)
for t in(40.35,41.25,42.1,43.35,44.35): put(trong(1.1,60),t,.7);gd([74,78,81],t,.05,.30)
put(trong(1.6,46),45.35,1.0);
for t,n,d,a in((45.4,86,.9,81),(46.3,83,.8,None),(47.4,81,1.0,None),(48.6,78,.8,None),(49.7,83,1.0,81),(50.8,81,.8,None)): put(sao(n,d,1,a),t,.13)
gd([74,71,69,None,66,None,69,None,71],47.5,.46,.28);gd([69,None,66,None,64,None,62],51.7,.30,.24)
# 6 đuốc 53.7-57.4
pday([38,39,45],53.6,3.7,v=1.05,a=.15,sang=900)
for i in range(11): put(trong(.55+.35*(i%2==0),66),53.7+i*.33,.6,(-1)**i*.25)
# 7 chia tay 57.4-68.2 : điệu ru buồn
hh(57.4,Bm,3.0,.75);hh(60.5,[43,50,58,62],2.8,.75);hh(63.3,Dm,2.4,.6);hh(65.8,[38,45,53],2.6,.55)
gd([74,71,69,None,71,66,None,None],57.6,.40,.26);gd([70,69,65,None,62,None],60.7,.42,.24);gd([74,None,71,None,69,None,None,None,65,None,62],63.6,.42,.20)
for t,n,d,a in((57.7,78,1.3,None),(59.1,76,1.0,78),(60.4,74,1.6,76),(62.2,70,1.4,74)): put(sao(n,d,1,a),t,.13)
put(sao(69,1.8,1,70),66.2,.08)
# 8 lũ 68.2-77.6
pday([26+12,39,45],68.2,3.2,v=1.3,a=.8,sang=750);pday([38,44,50,51],71.0,3.1,v=1.5,a=.4,sang=1200);pday([39,45,51,57],74.0,3.75,v=1.35,a=.4,re=.25,sang=1300)
for i in range(18): put(trong(.55+.04*i,54),68.5+i*.30,.6)
for i in range(18): put(trong(.4+.03*i,60),74.0+3.5*(i/18)**.85,.5)
# 9 im 77.6-82.75: chỉ vài tiếng đàn
gd([None,None,62,None,None,69],78.0,.55,.20,d=3)
pday([45,52,57,61],80.9,1.84,v=1.2,a=1.6,re=.04,sang=2400)
for i in range(16): put(tranh(62+[0,2,4,7,9][i%5]+12*(i//10),1.2),81.2+1.5*(i/16)**.75,.10+.014*i,(-1)**i*.4)
# 10 ĐỈNH 82.75
for t,c,d in((82.75,[38,50,57,62,66,69,74],1.7),(84.4,[43,50,59,62,67,71,74],1.7)): pday(c,t,d+.3,v=1.7,a=.03,re=.4,sang=4200);put(trong(1.6,46),t,1.0)
put(trong(.9,60),83.6,.6);put(trong(.9,60),85.2,.6)
for t,n,d,a in((82.77,86,1.0,81),(83.75,83,.5,None),(84.4,81,.9,83),(85.2,83,.8,None)): put(sao(n,d,1,a),t,.20);put(tranh(n-12,1.6),t,.4,.3)
# 11 khoai ơi 86-91.7
hh(86.0,G1,3.3,.18,.5);hh(89.3,D1,2.4,.95,.4,2600)
gd([74,71,69],88.0,.33,.30);gd([71,74,78,None,81,78,74],89.4,.30,.32)
for t,n,d,a in((89.4,81,1.0,78),(90.4,86,1.2,83)): put(sao(n,d,1,a),t,.14)
# 12 ba ngày ba đêm, hoá núi
for k,(t,c) in enumerate([(91.7,Bm),(93.5,G1),(95.3,D1),(97.2,A1),(99.0,G1),(101.0,D1)]): hh(t,c,[1.8,1.8,1.9,1.8,2,2][k],.85,.3,2400)
gd([71,74,78,74,71,74,76,78,74,71,67,71,74,71,69,67],91.7,.225,.24)
gd(ru[:12],95.4,.31,.34);gd([74,None,71,None,69,None,71,None,74,None,69],99.2,.36,.28)
for t,n,d,a in((95.4,86,1.4,81),(96.9,83,.8,None),(97.7,81,1.2,None),(99.3,83,1.2,81),(100.6,81,1.8,None)): put(sao(n,d,1,a),t,.13)
# 13 đêm mưa nhỏ, câu hỏi, kết
hh(103.0,Bm,2.2,.45);hh(105.2,G1,3.0,.22);gd([62,None,66,None,64,None,57,None],103.2,.48,.18)
hh(108.4,D1,4.2,.7);gd([66,69,71,None,74,None,71,69,None,66,None,62],109.0,.27,.30)
for t,n,d,a in((108.6,81,1.4,78),(110.6,78,1.6,81)): put(sao(n,d,1,a),t,.10)
x=np.stack([L,R]);t=np.arange(int(S*2.4))/S;ir=[r.normal(0,1,len(t))*np.exp(-t*2.6) for _ in(0,1)];ir=[sosfilt(butter(1,[250,6000],'band',fs=S,output='sos'),i)/np.sqrt((i**2).sum()) for i in ir]
w=np.stack([fftconvolve(x[k],ir[k])[:x.shape[1]] for k in(0,1)]);y=(x+.40*w)[:,:N];y/=np.abs(y).max()/.8;sf.write('nhac.wav',y.T,S);print('ok',np.sqrt((y**2).mean()))
