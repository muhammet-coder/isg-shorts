#!/bin/bash
# Kullanım: bash run.sh   (bu klasörde; gerekli: ffmpeg, python3 numpy opencv pillow)
set -e
cd "$(dirname "$0")"
python3 -I build29.py                       # scene.mp4 (masada üç avatar, ekranlar, alt bant)
ffmpeg -v error -y -i assets/I2.mp4 -i scene.mp4 -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.3:offset=15.7[v]" -map "[v]" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p main.mp4
python3 -I fin29.py                         # altyazı + üst bant + bitiş kartı + ses -> isgpro_bulten_14aralik_v5.mp4
