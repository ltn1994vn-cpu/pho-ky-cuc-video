#!/bin/bash
# chup.sh film.js outdir S Q J giay...
cd /home/user/aura/engine
export SHELL_EXE=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
M=./$1 S=$3 Q=$4 J=$5 GPU=1 node render.mjs still out/$2 "${@:6}"
