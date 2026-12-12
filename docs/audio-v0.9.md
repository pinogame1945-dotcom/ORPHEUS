# Audio engine proof (v0.9 development)

The optional stage audio array schedules independent music and SFX clips using asset IDs and absolute frame or speech-relative from/to anchors. Gain is linear 0..1. Fade in/out are frame counts, loop is optional. Music ducking uses relative gain and attack/release frames around scheduled speech clips, not voice activity detection. Each speech entry can have its own gain. Existing speech gapAfterFrames still controls pauses. The compiler validates asset kinds, clip bounds and gain/fade settings. Preparation decodes or repeats audio sources to finite-length stereo PCM WAVs; missing or too-short non-looping assets fail. Remotion mixes the prepared clips and speech. Output verification detects full-scale samples in a decoded mono 8 kHz check, not true-peak clipping or LUFS normalization. Tune levels by listening.

Use the v0.7 dialogue and portrait preparation, then:
```sh
python3 scripts/generate_audio_fixtures.py
node scripts/prepare_stage.mjs episodes/audio-proof.json assets/manifest.json
npx remotion render src/stage.jsx ORPHEUSStage out/stage.mp4 --props=out/stage-timeline.json --concurrency=2
node scripts/verify_stage.mjs
```

Fixtures are procedural tones for testing only; actual music and SFX are supplied separately by the user. No external audio downloaded. This does not yet implement per-utterance synthesis prosody, automatic loudness leveling or sophisticated seamless loops. The CI publishes a separate MP4 after verification.
