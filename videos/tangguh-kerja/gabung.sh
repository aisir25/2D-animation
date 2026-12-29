#!/usr/bin/env bash
# Gabung gambar yang dirender dengan suara, muzik dan bunyi: bash gabung.sh gambar.mp4
cd "$(dirname "$0")" && mkdir -p siap
ffmpeg -v error -y -i "$1" -i assets/audio/suara-B.mp3 -i assets/audio/muzik-bunyi.wav -filter_complex "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=-0.8dB[v];[2:a]volume=-0.8dB[m];[v][m]amix=inputs=2:normalize=0:duration=longest,atrim=0:42.5,aresample=192000,alimiter=limit=0.8:attack=3:release=60:level=false,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -t 42.5 siap/kenapa-kita-tangguh-kerja.mp4
