#!/usr/bin/env bash
# Buang air yang melintas depan aircond: tampal jalur aircond dari gambar asal (tepi dilembutkan).
cd "$(dirname "$0")"
ffmpeg -v error -y -i asal/babak-02.mp4 -loop 1 -i ../gambar/02b-tunjuk-aircond.png -filter_complex "[1]scale=1080:1920,crop=140:236:508:0,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*min(1,min(X,139-X)/25)*min(1,(235-Y)/14)'[p];[0][p]overlay=508:0:shortest=1,format=yuv420p" -c:v libx264 -crf 14 -preset medium -an -movflags +faststart babak-02.mp4
