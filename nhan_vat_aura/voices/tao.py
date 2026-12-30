import sys,os,json,numpy as np,soundfile as sf
sys.path.insert(0,'/home/user/ngoc-ai-2d-studio-ultimate/scripts')
from ngoc import voice as v
L=[('n1','Quốc Tuấn','Ở phố tôi, đừng bao giờ để má cởi dép.',1.08,3.0),('m1','Đoan Trang','Ồn quá nha! Má đếm tới ba.',1.05,0),('m2','Đoan Trang','Một!',1.0,0),('m3','Đoan Trang','Hai!',1.0,0),('q1','Thiện Minh','Dạ, con xin lỗi má!',1.0,5.5),('m4','Đoan Trang','Quét nhà đi!',1.05,0)]
R={}
for k,vo,t,r,s in L:
    best=None
    for i in range(3):
        y=np.asarray(v.tts().infer(t,voice=vo,temperature=.7+.1*i),'float64').ravel();y=v.tighten(y);y=v.shape(y,r,s,os.path.join('/home/user/aura/voices','_'));h=v.hear(y)
        ht=h if isinstance(h,str) else ' '.join(w[0] if isinstance(w,(tuple,list)) else str(w.get('w',w)) for w in (h[0] if isinstance(h,tuple) else h)) if not isinstance(h,str) else h
        e=v.wer(t,ht)
        if best is None or e<best[0]: best=(e,y,ht)
        if e<=.01: break
    sf.write(k+'.wav',best[1],v.SR);R[k]=dict(d=round(len(best[1])/v.SR,2),nghe=str(best[2])[:120],sai=round(float(best[0]),2));print(k,R[k],flush=True)
json.dump(R,open('kq.json','w'),ensure_ascii=False)
