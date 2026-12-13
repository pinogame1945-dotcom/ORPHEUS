#!/usr/bin/env bash
# From the repository root, in a fresh checkout. Keep source materials outside Git.
set -euo pipefail
p=productions/noon
test -f public/shop.png
test -f out/noon-dialogue.flac
test -f pickup/noon-dialogue.flac
if test -e out/conform/000.mp4; then
  echo 'Use a fresh output directory. The 5-line blocks are reused by filename.' >&2
  exit 1
fi
node "$p/book.mjs"
python3 "$p/portraits.py"
mkdir -p public/noon
for type in light dim night; do
 case "$type" in
  light) f='gblur=sigma=2' ;;
  dim) f='gblur=sigma=8,eq=brightness=-0.14:saturation=0.78' ;;
  night) f='gblur=sigma=6,eq=brightness=-0.31:saturation=0.49,colorbalance=bs=.23:bm=.18' ;;
 esac
 ffmpeg -v error -i public/shop.png -vf "scale=2112:1188,$f" -frames:v 1 -y "public/noon/$type.png"
done
node "$p/stage.mjs"
python3 "$p/art.py"
ffmpeg -v error -i out/noon-dialogue.flac -f s16le -y out/dialogue.pcm
python3 "$p/retake.py"
python3 "$p/score.py"
node "$p/lips.mjs"
node scripts/prepare_stage.mjs out/noon-stage.json out/noon-manifest.json
node "$p/timing.mjs"
node scripts/export_subtitles.mjs
python3 "$p/film.py" preview
python3 "$p/film.py" render
python3 "$p/mix.py"
python3 "$p/finish.py"
node scripts/verify_stage.mjs
OPENBLAS_NUM_THREADS=1 python3 "$p/audit.py"
