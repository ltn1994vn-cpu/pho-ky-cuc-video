from PIL import Image,ImageDraw,ImageFont
import os
F='/home/user/ngoc-ai-2d-studio-ultimate/engine/fonts/BeVietnamPro-Black.ttf';os.makedirs('pd9',exist_ok=True)
V,W='#ffd83a','#ffffff'
C=[(.15,1.55,'ĐỪNG BAO GIỜ HỎI\nÔNG TƯ XE ÔM',W),(1.55,3.05,'HỒI TRẺ ÔNG\nLÀM NGHỀ GÌ',V),(3.25,4.9,'CÓ CON RỒNG ĐEN\nBAY VỀ',V),(4.9,6.15,'CHE KÍN CẢ BẦU TRỜI',W),(6.3,7.75,'CẢ XÓM TẮT ĐÈN\nTRỐN HẾT',W),(7.75,9.45,'CHỈ CÓ ÔNG TƯ\nNGỒI UỐNG CÀ PHÊ',V),(9.68,11.4,'"NGƯƠI KHÔNG\nSỢ TA SAO?"',V),(20.42,22.3,'"ĐI ĐÂU MÀ NGÀN NĂM\nMỚI VỀ?"',V),(22.95,24.9,'HỒI TRẺ, ÔNG TƯ\nLÀ NGƯỜI CƯỠI RỒNG',W),(25.4,27.5,'BÂY GIỜ GIÀ RỒI\nÔNG VẪN CHẠY XE ÔM',W),(27.88,29.7,'"VỀ ĐÂU CON?\nMƯỜI NGÀN THÔI!"',V),(30.75,31.6,'THEO DÕI ĐI!',V),(31.6,33.3,'MAI TÔI KỂ CHUYỆN\nKHÁC CHO NGHE',W)]
for i,(a,b,t,c) in enumerate(C):
    im=Image.new('RGBA',(1080,1920));d=ImageDraw.Draw(im);L=t.split('\n');s=84
    while max(d.textlength(l,font=ImageFont.truetype(F,s)) for l in L)>900: s-=2
    f=ImageFont.truetype(F,s);y0=1470-(len(L)-1)*s*.62
    for k,l in enumerate(L):
        y=y0+k*s*1.24;d.text((540,y+6),l,font=f,anchor='mm',fill='#0a0e20',stroke_width=int(s*.12),stroke_fill='#0a0e20');d.text((540,y),l,font=f,anchor='mm',fill=c)
    im.save(f'pd9/{i}.png')
n=len(C);fc='[0:v]scale=1080:1920:flags=lanczos,unsharp=5:5:.5:5:5:0[v0];'+''.join(f"[v{i}][{i+2}:v]overlay=0:0:enable='between(t,{a},{b-.01})'[v{i+1}];" for i,(a,b,*_) in enumerate(C))+f"[v{n}]format=yuv420p[v];[1:a]aresample=192000,alimiter=limit=0.76:level=0:attack=2:release=60,aresample=48000[a]"
open('ghep9.sh','w').write("cd /home/user/aura/engine\nffmpeg -nostdin -y -v error -i out/tu.mp4 -i out/tu.wav "+' '.join(f'-i pd9/{i}.png' for i in range(n))+f' -filter_complex "{fc}" -map "[v]" -map "[a]" -t 33.7 -c:v libx264 -preset medium -crf 20 -maxrate 13000k -bufsize 26000k -c:a aac -b:a 192k -movflags +faststart out/so9_ong_tu_xe_om.mp4\n')
