# Caption engine proof (v0.8 development)
Actor-specific styles define an anchor x/y, maxWidth, fontSize, padding, gap, lineHeight, maxLines, maxStack and colors. anchorX left/right/center controls horizontal alignment of the automatically sized caption boxes. Events have an absolute frame or speech anchor (at), actor and op REPLACE, APPEND, KEEP, CLEAR, CLEAR_ALL. REPLACE/APPEND accept either a matching scheduled speech index or explicit text, and optional highlight ranges (Unicode code point offsets, end exclusive). Other actors' captions persist unless cleared. The compiler fails on offscreen or overlapping captions, exceeded line/stack limits and invalid references. Wrapping is conservative character-count based, not semantic or browser font measurement; explicit newlines are available with text. The existing raw text layers still work.

The caption proof reuses the original shop skit, placeholder SVG art and temporary VOICEVOX clerk voice from v0.7. CI publishes ORPHEUS-v0.8-caption-demo with MP4, JSON and previews, after verification. No BGM/SFX or real reference-matching backgrounds yet. Verify visual quality manually.

Run the v0.7 prepare commands from docs/assets-v0.7.md, then:
```sh
node scripts/prepare_stage.mjs episodes/caption-proof.json assets/manifest.json
npx remotion render src/stage.jsx ORPHEUSStage out/stage.mp4 --props=out/stage-timeline.json --concurrency=2
node scripts/verify_stage.mjs
```
