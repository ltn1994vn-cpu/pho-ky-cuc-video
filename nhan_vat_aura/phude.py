from PIL import Image,ImageDraw,ImageFont
import os
F='/home/user/ngoc-ai-2d-studio-ultimate/engine/fonts/BeVietnamPro-Black.ttf';os.makedirs('pd',exist_ok=True)
V,W='#ffd83a','#ffffff'
# (từ, đến, chữ, màu, y, cỡ)
C=[(.12,.75,'Ở PHỐ TÔI...',W,1400,84),(.75,1.35,'ĐỪNG BAO GIỜ',W,1400,92),(1.35,2.2,'ĐỂ MÁ CỞI DÉP!',V,1400,104),
(4.58,5.42,'ỒN QUÁ NHA!',W,1400,104),(5.45,6.6,'MÁ ĐẾM TỚI BA NÈ!',V,1400,92),(7.0,7.95,'MỘT NÈ!',V,1400,150),(8.3,9.15,'HAI NÈ!',V,1400,150),
(13.0,14.18,'DẠ... CON XIN LỖI MÁ!',W,1560,78),(14.2,15.8,'ĐI QUÉT NHÀ ĐI CON!',V,1560,84)]
for i,(a,b,t,c,y,s) in enumerate(C):
    im=Image.new('RGBA',(1080,1920));d=ImageDraw.Draw(im);f=ImageFont.truetype(F,s)
    assert d.textlength(t,font=f)<960,(t,d.textlength(t,font=f))
    d.text((540,y+6),t,font=f,anchor='mm',fill='#120a1c',stroke_width=int(s*.12),stroke_fill='#120a1c');d.text((540,y),t,font=f,anchor='mm',fill=c);im.save(f'pd/{i}.png')
n=len(C);fc='[0:v]scale=1080:1920:flags=lanczos,unsharp=5:5:.5:5:5:0[v0];'+''.join(f"[v{i}][{i+2}:v]overlay=0:0:enable='between(t,{a},{b-.01})'[v{i+1}];" for i,(a,b,*_) in enumerate(C))
fc+=f"[v{n}]format=yuv420p[v]"
open('ghep.sh','w').write("cd /home/user/aura/engine\nffmpeg -y -v error -i out/dep.mp4 -i out/dep.wav "+' '.join(f'-i pd/{i}.png' for i in range(n))+f' -filter_complex "{fc}" -map "[v]" -map 1:a -t 15.8 -c:v libx264 -preset medium -crf 19 -c:a aac -b:a 192k -movflags +faststart out/so7_dung_de_ma_coi_dep.mp4\n')
