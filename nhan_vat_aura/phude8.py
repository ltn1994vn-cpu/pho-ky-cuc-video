from PIL import Image,ImageDraw,ImageFont
import os
F='/home/user/ngoc-ai-2d-studio-ultimate/engine/fonts/BeVietnamPro-Black.ttf';os.makedirs('pd8',exist_ok=True)
V,W='#ffd83a','#ffffff'
C=[(.12,1.15,'NGÀY XỬA NGÀY XƯA',W),(1.15,3.0,'CÓ CON QUÁI NUỐT\nMẤT MẶT TRĂNG!',V),(3.5,4.4,'CẢ LÀNG TỐI ĐEN',W),(4.4,5.75,'VUA SAI MỘT TRĂM\nVỊ TƯỚNG',V),(5.75,7.0,'ĐI ĐÒI TRĂNG VỀ',W),(8.15,9.05,'VỪA THẤY NÓ',W),(9.05,10.2,'AI CŨNG BỎ CHẠY!',V),(10.45,11.95,'CHỈ CÒN MỘT CÔ BÉ\nBÁN CHÈ',V),(11.95,13.35,'QUẨY GÁNH ĐI TỚI',W),(14.55,15.9,'"ĐÓI... ĐÓI LẮM..."',V),(17.0,18.35,'"ÔNG ĐÓI HẢ?"',V),(19.1,20.15,'MỘT NGÀN NĂM RỒI',W),(20.15,21.9,'CHƯA AI HỎI NÓ\nCÂU ĐÓ',V),(29.1,29.95,'TRĂNG NẶNG QUÁ',W),(29.95,31.5,'TRĂM VỊ TƯỚNG\nKHIÊNG KHÔNG NỔI',V),(31.75,33.05,'CÔ BÉ MỜI TRĂNG\nCHÉN CHÈ',W),(33.05,34.9,'TRĂNG NHỎ LẠI\nNẰM GỌN TRONG GÁNH',V),(35.3,36.5,'RỒI CÔ BÉ GÁNH TRĂNG',W),(36.5,38.2,'VỀ TRẢ CHO TRỜI',V),(41.1,42.6,'TỪ ĐÓ, ĐÊM NÀO\nTRĂNG KHUYẾT',W),(42.6,44.5,'LÀ CON QUÁI XIN\nCẮN MỘT MIẾNG',V),(44.75,45.9,'ĐÊM NÀO TRĂNG TRÒN',W),(45.9,47.8,'LÀ CÔ BÉ VỪA NẤU\nNỒI CHÈ MỚI',V),(48.2,49.1,'THEO DÕI ĐI!',V),(49.1,51.0,'MAI TÔI KỂ CHUYỆN\nKHÁC CHO NGHE',W)]
for i,(a,b,t,c) in enumerate(C):
    im=Image.new('RGBA',(1080,1920));d=ImageDraw.Draw(im);L=t.split('\n');s=84
    while max(d.textlength(l,font=ImageFont.truetype(F,s)) for l in L)>900: s-=2
    f=ImageFont.truetype(F,s);y0=1440-(len(L)-1)*s*.62
    for k,l in enumerate(L):
        y=y0+k*s*1.24;d.text((540,y+6),l,font=f,anchor='mm',fill='#0a0e20',stroke_width=int(s*.12),stroke_fill='#0a0e20');d.text((540,y),l,font=f,anchor='mm',fill=c)
    im.save(f'pd8/{i}.png')
n=len(C);fc='[0:v]scale=1080:1920:flags=lanczos,unsharp=5:5:.5:5:5:0[v0];'+''.join(f"[v{i}][{i+2}:v]overlay=0:0:enable='between(t,{a},{b-.01})'[v{i+1}];" for i,(a,b,*_) in enumerate(C))+f"[v{n}]format=yuv420p[v];[1:a]aresample=192000,alimiter=limit=0.76:level=0:attack=2:release=60,aresample=48000[a]"
open('ghep8.sh','w').write("cd /home/user/aura/engine\nffmpeg -nostdin -y -v error -i out/trang.mp4 -i out/trang.wav "+' '.join(f'-i pd8/{i}.png' for i in range(n))+f' -filter_complex "{fc}" -map "[v]" -map "[a]" -t 51.4 -c:v libx264 -preset medium -crf 20 -maxrate 13000k -bufsize 26000k -c:a aac -b:a 192k -movflags +faststart out/so8_co_be_ganh_trang.mp4\n')
