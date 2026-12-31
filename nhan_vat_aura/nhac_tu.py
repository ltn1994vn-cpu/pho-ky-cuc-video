# nhạc cổ tích tự viết: đàn tranh (Karplus) + sáo + dàn dây nền + trống; thang âm ngũ cung Rê
import numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
S=48000;D=33.7;N=int(S*D);r=np.random.default_rng(3);L=np.zeros(N+S*6);R=L.copy()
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

def ho(t,ns,d,v): pday(ns,t,d,v=v,a=.03,re=.3,sang=4200)
# 1 ông Tư uống cà phê: đàn lười
for i,n in enumerate([62,69,67,65,62,57,60,62]): put(tranh(n-0),.08+i*.37,.40,-.2+.05*i)
put(trong(.5,80),.08,.4);put(trong(.4,80),1.56,.4)
# 2 rồng che trời
pday([26+12,39,45],3.0,3.4,v=1.35,a=1.2,sang=700);pday([50,51,57],4.2,2.2,v=1.0,a=1.2,sang=1300)
for i in range(9): put(trong(.5+.07*i,55),3.6+i*.30,.6)
# 3 hạ đầu xuống
pday([38,44],6.2,3.4,v=1.0,a=.6,sang=650)
for i,n in enumerate([62,None,60,None,57,None,56]):
    if n: put(tranh(n),6.4+i*.40,.34)
pday([38,39,45],9.4,2.05,v=1.15,a=.2,re=.12,sang=900)
# 5 đặt ly: lặng, chỉ tiếng ngân
for t,n in((12.25,86),(12.7,81),(13.2,88)): put(tranh(n,2.0),t,.14,.3)
# 6a dâng
pday([38,45,50,57],13.6,1.82,v=1.5,a=1.6,re=.04,sang=2400)
for i in range(15): put(trong(.25+.06*i,58),14.0+1.4*(i/15)**.75,.45)
for i in range(16): put(tranh([50,57,62,65,69,74,77,81][i%8]+12*(i//8),1.0),14.0+1.4*(i/16)**.8,.10+.014*i,(-1)**i*.4)
# 6b chiến tướng: Rê thứ → Fa → Đô → Rê
for t,c in((15.4,[38,50,57,62,65,69,74]),(16.6,[41,53,57,60,65,69,77]),(17.7,[43,50,55,62,67,70,79]),(18.7,[45,52,57,61,64,69,73])): ho(t,c,1.25,1.85);put(trong(1.5,46),t,.95);put(trong(.9,70),t+.55,.6);put(trong(.7,85),t+.82,.5)
for t,n,d,a in((15.42,81,.8,74),(16.2,79,.4,None),(16.6,81,.6,None),(17.2,84,.5,None),(17.7,86,.95,84),(18.7,85,.5,None),(19.2,88,.5,85)): put(sao(n,d,1,a),t,.20);put(tranh(n-12,1.5),t,.38,.3)
# 7 ấm lại
pday([50,57,62,66],19.7,3.0,v=.85,a=.5)
for i,n in enumerate([74,78,81,78,76,74,69,74]): put(tranh(n),19.9+i*.36,.24)
put(sao(78,1.0),19.9,.10);put(sao(74,.9,1,76),21.9,.10)
# 8 vui
for i,n in enumerate([74,76,78,81,83,81,78,76]): put(tranh(n,.9),22.72+i*.31,.32,-.3+.08*i);put(tranh([50,57][i%2],.6),22.72+i*.31,.40)
# 9 bay
for i,(t,c) in enumerate([(25.2,[38,50,57,62,66,74]),(26.45,[43,50,59,62,67,74]),(27.7,[47,54,59,62,66,74]),(28.95,[45,52,57,61,64,73])]): ho(t,c,1.35,1.35);put(trong(1.2,50),t,.8);put(trong(.7,75),t+.62,.5)
for t,n,d,a in((25.2,86,.6,81),(25.8,83,.3,None),(26.1,81,.35,None),(26.45,83,.6,None),(27.05,86,.6,None),(27.7,90,.6,86),(28.95,88,1.0,85)): put(sao(n,d,1,a),t,.14)
for i in range(16): put(tranh([62,66,69,74,78,81,78,74][i%8],1.1),25.2+i*.3125,.22,(-1)**i*.4)
# 10 kết: đàn lười như đầu
for i,n in enumerate([62,69,67,66,62,57,61,62]): put(tranh(n),30.25+i*.37,.36,-.2+.05*i)
pday([50,57,62,66],30.2,3.4,v=.55,re=1.4)
x=np.stack([L,R]);t=np.arange(int(S*2.4))/S;ir=[r.normal(0,1,len(t))*np.exp(-t*2.6) for _ in(0,1)];ir=[sosfilt(butter(1,[250,6000],'band',fs=S,output='sos'),i)/np.sqrt((i**2).sum()) for i in ir]
w=np.stack([fftconvolve(x[k],ir[k])[:x.shape[1]] for k in(0,1)]);y=(x+.40*w)[:,:N];y/=np.abs(y).max()/.8;sf.write('nhac.wav',y.T,S);print('ok',np.sqrt((y**2).mean()))
