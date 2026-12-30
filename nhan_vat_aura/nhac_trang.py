# nhạc cổ tích tự viết: đàn tranh (Karplus) + sáo + dàn dây nền + trống; thang âm ngũ cung Rê
import numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
S=48000;D=51.4;N=int(S*D);r=np.random.default_rng(3);L=np.zeros(N+S*6);R=L.copy()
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
# 1: mở đầu êm (0-2.3)
for i,n in enumerate([62,66,69,71,74,78]): put(tranh(n),.05+i*.13,.35,-.4+.15*i)
for t,n in((.95,81),(1.4,78),(1.85,74)): put(tranh(n),t,.3,.2)
pday([50,57,62],0,2.4,v=.7)
pday([38,39,44],2.36,2.4,v=1.0,a=.02,re=1.6,sang=700)
# 2: tối + hành quân (3.4-10.2)
pday([38,45,50],3.4,3.8,v=.8,sang=900)
for i in range(6): put(trong(.55 if i%2 else .85),4.75+i*.39,.55)
for t,n in((4.8,62),(5.55,65),(6.3,69)): put(sao(n-0,.7),t,.10,.3)
pday([38,44,50,51],7.1,3.2,v=1.25,a=.35,re=.6,sang=1100)
for i in range(12): put(trong(.6+.4*(i%3==0),70),8.15+i*.165,.5,(-1)**i*.3)
# 3: cô bé đi tới (10.2-18.4)
ml=[74,78,81,78,83,81,78,74,76,78]
for i,n in enumerate(ml): put(tranh(n),10.35+i*.31,.34,-.3+.06*i)
put(sao(78,1.0),11.6,.10,.2);put(sao(81,.9,1,78),12.6,.10,.2)
pday([50,57,64],10.2,3.4,v=.55)
pday([38,45],13.4,3.2,v=1.0,a=1.0,sang=600)
for t,n in((16.3,74),(16.62,78),(16.94,81)): put(tranh(n),t,.26)
# 4: ngàn năm (18.4-22.2): sáo buồn
pday([47,54,62],18.2,2.2,v=.75);pday([43,50,59],20.2,2.2,v=.8)
for t,n,d,a in((18.5,78,.8,None),(19.3,76,.6,78),(19.95,74,1.0,None),(21.0,71,1.2,74)): put(sao(n,d,1,a),t,.12)
# 5: dâng lên → 24.95
pday([45,52,57,61],22.2,2.8,v=1.5,a=2.3,re=.04,sang=2600)
for i in range(22): put(tranh(62+[0,2,4,7,9][i%5]+12*(i//10),1.2),22.5+2.35*(i/22)**.75,.10+.012*i,(-1)**i*.4)
for i in range(16): put(trong(.25+.05*i,58),23.1+1.8*(i/16)**.8,.4)
# ĐỈNH: hợp âm Rê trưởng rộng
ch=[(24.95,[38,50,57,62,66,69,74]),(26.95,[43,50,59,62,67,71,74]),(28.1,[45,52,57,61,64,69,73])]
for i,(t,c) in enumerate(ch): pday(c,t,[2.2,1.35,1.2][i],v=1.75,a=.03 if i==0 else .12,re=.3,sang=4200);put(trong(1.5,48),t,.9)
for t,n,d,a in((24.97,86,.95,81),(25.95,83,.45,None),(26.4,81,.55,None),(26.95,83,.55,None),(27.5,86,.55,None),(28.1,88,.85,86)): put(sao(n,d,1,a),t,.20);put(tranh(n-12,1.6),t,.4,.3)
for i in range(18): put(tranh([62,66,69,74,78,81][i%6]+(5 if 8<i<14 else 0),1.4),25.0+i*.222,.22,(-1)**i*.45)
# 6: hài: khiêng trăng (29-31.6)
for i in range(8): put(tranh([50,57][i%2],.5),29.0+i*.31,.55);put(tranh([66,69,66,71,69,66,64,62][i],.45),29.15+i*.31,.3,.3)
put(trong(1.1,75),30.62,.7)
# 7: mời chè (31.6-35)
for i,n in enumerate([74,76,78,81,83,86,83,81,78,81]): put(tranh(n),31.65+i*.32,.30,-.3+.06*i)
pday([50,57,66],31.6,3.6,v=.6)
# 8: lên trời (35-41)
pr=[(35.0,[43,50,59,66,71]),(36.5,[45,52,61,64,69]),(37.9,[47,54,62,66,74]),(39.0,[43,55,62,67,71]),(40.1,[38,50,57,66,74])]
for i,(t,c) in enumerate(pr): pday(c,t,1.75 if i<4 else 1.4,v=1.25,a=.25,re=.4,sang=3300)
for i in range(26): put(tranh([62,66,69,71,74,78,81][(i*2)%7]+(12 if i>14 else 0),1.3),35.0+i*.22,.20,(-1)**i*.4)
for t,n,d,a in((35.05,78,.9,74),(36.0,81,.5,None),(36.5,83,1.1,81),(37.9,86,1.0,83),(39.0,83,.5,None),(39.5,86,.5,None),(40.1,90,1.2,86)): put(sao(n,d,1,a),t,.15)
put(trong(1.3,48),40.1,.8)
# 9: kết (41-51.4)
for i,n in enumerate([74,78,81,78,76,74]): put(tranh(n),41.1+i*.36,.28)
put(trong(.9,80),43.15,.5)
pday([50,57,62],41,2.2,v=.55);pday([43,50,59],44.4,2.0,v=.6);pday([45,52,61],46.2,2.0,v=.6);pday([38,50,57,66],48.0,3.2,v=.8,re=1.6)
for i,n in enumerate([71,74,78,83,81,78,76,73,76,81,78]): put(tranh(n),44.65+i*.31,.28,-.3+.05*i)
for t,n,d in((48.0,81,.8),(48.8,78,.7),(49.5,74,1.6)): put(sao(n,d),t,.11)
for i,n in enumerate([62,66,69,74,78,81,86]): put(tranh(n,2.6),49.6+i*.10,.26)
x=np.stack([L,R]);t=np.arange(int(S*2.4))/S;ir=[r.normal(0,1,len(t))*np.exp(-t*2.6) for _ in(0,1)];ir=[sosfilt(butter(1,[250,6000],'band',fs=S,output='sos'),i)/np.sqrt((i**2).sum()) for i in ir]
w=np.stack([fftconvolve(x[k],ir[k])[:x.shape[1]] for k in(0,1)]);y=(x+.40*w)[:,:N];y/=np.abs(y).max()/.8;sf.write('nhac.wav',y.T,S);print('ok',np.sqrt((y**2).mean()))
