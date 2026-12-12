# Production iteration: stage 1

- `npm run prepareVideo -- episodes/...`: VOICEVOX audio and mouth envelope cache, keyed by effective text/reading, prosody, speaker, engine version and speaker inventory. Local only by default. Two bounded workers preserve utterance order.
- `ORPHEUS_SPEECH_WORKERS=1` for a constrained CPU, or 2–8 after benchmarking. `ORPHEUS_DISABLE_SPEECH_CACHE=1` for a cold measurement. Change `ORPHEUS_SPEECH_CACHE_NAMESPACE` if the model or user dictionary changes. Custom server requires a namespace to enable caching. AquesTalk remains uncached.
- `npm run previewStage`: after normal stage preparation, make a 960×540 preview without full-output QA, leaving stage.mp4 untouched. Optional `-- --frames=0-299 --scale=0.5 --concurrency=2`. Full-resolution final render and existing QA stay unchanged.
- Low-level `move` effect now supports free-standing image/text/solid layers as well as portraits. Coordinates are relative translations in pixels, not absolute positions.
- Optional `captionStyles.*.presentation: "outline"` uses outlined text; choose color white and borderColor dark for contrast. Existing box captions remain the default.

No private assets or rendered cast are put in a public Actions cache. Stage geometry is still the author’s choice. This stage does not implement shot framing, anatomical anchors, scene-level render caching or cross-run private-media caching. Benchmark cold/warm speech and preview before claiming any speedup.
