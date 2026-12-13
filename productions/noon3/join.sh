#!/bin/bash
set -euo pipefail
mkdir -p delivery
printf "file 'cuts/%03d.mp4'\n" {0..48} > out/list.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i out/list.txt -i out/master.wav -map 0:v -map 1:a -c:v copy -bsf:v 'setts=pts=round(PTS/512)*512:dts=round(DTS/512)*512:duration=512' -video_track_timescale 15360 -c:a aac -ar 48000 -b:a 192k -movflags +faststart -metadata title="正午までに、餅を届けろ！ ランサムウェアの恐怖" -metadata comment='VOICEVOX:ずんだもん / VOICEVOX:四国めたん / 立ち絵 坂本アヒル' delivery/NOON-3.mp4
ffprobe -v error -of json -show_format -show_streams delivery/NOON-3.mp4 > out/video.json
ffmpeg -v error -y -i delivery/NOON-3.mp4 -vn -ac 1 -ar 24000 out/test.wav
