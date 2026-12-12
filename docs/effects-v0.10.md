# v0.10 effects proof
Optional effects array uses the same half-open frame intervals and speech-relative anchors as audio and layers. Supported types: fade (target layer, start/end opacity), zoom (target layer, start/end scale), shake (whole stage, amplitude/frequency, damped), dim (color/opacity), spotlight (screen-space rectangular cutout), radial (procedural concentration lines), time_skip (full-screen text card), comments (sequential rows with bounded viewport and oldest-row removal). Overlay z determines their order relative to visual layers. Target fade/zoom transform attached props with the parent. hold retains final fade/zoom values after the interval; default false. Easing is linear or smoothstep. Effects do not alter speech timing. Comments use stepwise scrolling, not smooth animation. No chart-specific animation yet; image overlays and zoom are reusable. Validation rejects invalid bounds, missing targets, duplicate IDs and malformed effects. The demo deliberately showcases multiple effects using the existing original shop skit, not a finished editorial sequence. All artwork/audio remain existing fixtures.

Prepare the v0.9 assets and audio, then:
```sh
node scripts/prepare_stage.mjs episodes/effects-proof.json assets/manifest.json
npx remotion render src/stage.jsx ORPHEUSStage out/stage.mp4 --props=out/stage-timeline.json --concurrency=2
node scripts/verify_stage.mjs
```
CI publishes ORPHEUS-v0.10-effects-demo after verification. Visual judgment still requires reviewing the MP4.
