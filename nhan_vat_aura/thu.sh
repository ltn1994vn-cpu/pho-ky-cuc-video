#!/bin/bash
# thu.sh out S Q giay... : 4 luồng, ghép tấm ảnh out.jpg
cd /home/user/aura/engine; O=$1; S=$2; Q=$3; shift 3; T=("$@"); rm -rf out/$O; rm -f ${O}_*.log
for k in 0 1 2 3; do L=(); for ((i=k;i<${#T[@]};i+=4)); do L+=(${T[$i]}); done; [ ${#L[@]} -gt 0 ] && (setsid bash chup.sh film_dep.js $O $S $Q 1 "${L[@]}" > ${O}_$k.log 2>&1 &); done
timeout 112 bash -c "until [ \$(cat ${O}_*.log 2>/dev/null | grep -c ms\$) -ge ${#T[@]} ] || grep -qE 'ERR|LOG' ${O}_*.log; do sleep 1; done"; grep -hE "ERR|LOG" ${O}_*.log | head -3 | cut -c1-700
F=(out/$O/*.jpg); n=${#F[@]}; ffmpeg -y -v error $(printf -- '-i %s ' "${F[@]}") -filter_complex "$(for((i=0;i<n;i++));do printf '[%d]' $i;done)xstack=inputs=$n:layout=$(python3 -c "print('|'.join(('+'.join(['w0']*(i%4)) or '0')+'_'+('+'.join(['h0']*(i//4)) or '0') for i in range($n)))")" $O.jpg; echo ${F[@]##*/}
