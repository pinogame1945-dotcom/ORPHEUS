#!/bin/bash
# Run from a newly extracted production package. No cloud rendering required.
set -euo pipefail
D=productions/noon3
mkdir -p public/generated out delivery
cp "$D/session.json" out/noon.json
if [[ ! -f public/generated/cast/a-happy-raise-eyes-open.png ]]; then python "$D/portraits.py"; fi
python "$D/retake.py"
node "$D/take.mjs"
python "$D/style.py"
node "$D/take.mjs"
python "$D/film.py" render 0 49
OPENBLAS_NUM_THREADS=1 python "$D/sound.py"
cp out/NOON-3.{srt,vtt} delivery/
cp "$D/NOON-3.md" delivery/
ffmpeg -v error -y -i assets/key.png -vf scale=1920:1080:flags=lanczos -q:v 2 -frames:v 1 delivery/NOON-3.jpg
bash "$D/join.sh"
python "$D/audit.py"
