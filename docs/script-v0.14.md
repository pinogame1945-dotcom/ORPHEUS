# v0.14 Script compiler
Write a JSON script (see episodes/script-proof.json) with title, version:1 and scenes. Each scene specifies layout, background, actors by preset slot, optional label/media/comments/props and BGM, then dialogue. A line specifies actor, text, optional reading/prosody, emotion/pose/eyes/mouth, reactions on another visible PSD actor, gapFrames/gain, caption operation (default REPLACE), captionText/highlight/clear, se and fx. Expressions persist within a scene and reset at a new scene. Named actor slots can use strings or configuration objects. Narration and comparison specify narrator and media. BGM continues without restarting across adjacent scenes with identical settings; omission or null stops it. SE may be a string ID if the catalog has measured duration, otherwise specify frames; timing is checked against actual speech timeline. Effects use frame durations and optional offsets relative to speech starts; actor effects target a layout slot. Raw extraLayers/extraEffects/extraAudio provide low-level overrides. JSON avoids adding a YAML dependency. All frame units at 30 FPS.
 
```sh
node scripts/compile_script.mjs episodes/script-proof.json assets/manifest.json
python scripts/prepare_cast.py out/script-dialogue.json
npm run prepareVideo -- out/script-dialogue.json
python3 scripts/generate_audio_fixtures.py
node scripts/prepare_stage.mjs out/script-stage.json assets/manifest.json
npx remotion render src/stage.jsx ORPHEUSStage out/stage.mp4 --props=out/stage-timeline.json --concurrency=2
node scripts/verify_stage.mjs
```
Use the same manifest for compilation and preparation (local imported library manifest for private production assets). Existing PSD roles and legacy dialogue limits (2–40 lines, 46 chars per line) remain; long-form chunking is future work. Actual duration-dependent timing, overflow, and asset presence are checked after synthesis by the existing stage compiler. Static actors cannot use PSD-specific acting. No automatic editorial decision or material collection. CI uses fixture assets only, with its own demo workflow. This is a feature demonstration; aesthetic tuning is deferred.
