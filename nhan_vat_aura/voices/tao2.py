import re,sys,os,json,numpy as np,soundfile as sf
sys.path.insert(0,'/home/user/ngoc-ai-2d-studio-ultimate/scripts')
from ngoc import voice as v
L=[('m1','Đoan Trang','Ồn quá nha! Má đếm tới ba nè!',1.0,0),('m2','Đoan Trang','Một nè!',.9,0),('m3','Đoan Trang','Hai nè!',.9,0),('m4','Đoan Trang','Đi quét nhà đi con!',1.0,0)]
R={}
for k,vo,t,r,s in L:
    best=None
    for i in range(4):
        y=np.asarray(v.tts().infer(t,voice=vo,temperature=.7+.1*i),'float64').ravel();y=v.tighten(y);y=v.shape(y,r,s,os.path.join('/home/user/aura/voices','_'));h=v.hear(y)
        ht=h if isinstance(h,str) else ' '.join(w[0] if isinstance(w,(tuple,list)) else str(w.get('w',w)) for w in (h[0] if isinstance(h,tuple) else h)) if not isinstance(h,str) else h
        e=v.wer(re.sub(r'[^\w ]','',t.lower()).split(),ht.split())
        if best is None or e<best[0]: best=(e,y,ht)
        if e<=.01: break
    sf.write(k+'.wav',best[1],v.SR);R[k]=dict(d=round(len(best[1])/v.SR,2),nghe=str(best[2])[:120],sai=round(float(best[0]),2));print(k,R[k],flush=True)
json.dump(R,open('kq2.json','w'),ensure_ascii=False)
