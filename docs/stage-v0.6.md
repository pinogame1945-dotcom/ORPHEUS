# ORPHEUS v0.6 stage proof

Existing demo and voice evaluation paths are intentionally unchanged. This prototype adds a separate composition, ORPHEUSStage, and a data-driven layer timeline. It uses the already prepared dialogue WAVs and PSD variants.

## Run
```sh
# Existing prerequisites and prepare_cast.py per README
npm run prepareVideo
node scripts/prepare_stage.mjs episodes/stage-proof.json
npx remotion render src/stage.jsx ORPHEUSStage out/stage.mp4 --props=out/stage-timeline.json --concurrency=2
```

The stage plan has version: 1, speech (prepared line indices plus configurable gapAfterFrames), and layers. Each layer has a unique id, type (solid/image/text/portrait), x/y/width/height in 1920x1080 pixels, z, and half-open [from,to) frame interval. Endpoints can be integer frames, "end", or {"speech":1,"edge":"start","offset":0} referring to the scheduled speech array. End means audio clip end when used as an edge. Speech is sequential; overlap is not yet supported. Images are relative to public/. Portraits reference actor a/b and roleLine (a prepared episode line containing that role's PSD variant). Blink, lipSync, flip and opacity are configurable; no forced bob or speaker glow. Text layers can reference scheduled speech or contain literal text; independent intervals permit caption retention. Style and text bounds still need visual verification.

The proof uses placeholder vector fixtures and the first three existing demo speech clips; it is not a recreation of the rice video. Next: independent asset/actor registry and arbitrary PSD roles, actual backgrounds and props, semantic caption stacking, BGM/SFX mixing. No SDK or third-party art is committed here.
