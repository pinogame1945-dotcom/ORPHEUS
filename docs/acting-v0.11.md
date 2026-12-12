# v0.11 acting and private audio import

Dialogue supports separate reading and display text plus bounded prosody (VOICEVOX speedScale, pitchScale, intonationScale, volumeScale, prePhonemeLength, postPhonemeLength; AquesTalk speed integer only). Reading is supplied as the synthesis input, not a phoneme-level pronunciation guarantee. Portrait acting cues use a frame or speech anchor, roleLine referring to a pre-generated legacy role, eyes auto/open/closed, mouth auto/closed/mid/open. Cues persist to the next cue or end of layer. Closed uses the existing blink variant; half-lidded eyes require existing emotion presets. Move and actor_shake target a layer and inherit onto props. No arbitrary PSD layer names or phoneme sync yet. CI uses existing fixtures only.

## User audio volume 1
Store the exact ZIP at assets-local/audio/ORPHEUS-audio-vol1.zip. Run:
```sh
python3 scripts/import_audio_vol1.py
```
It verifies SHA-256, exact archive entries, CRC and registry, copies 17 tracks to ignored public/generated/user-audio/ and writes ignored assets-local/audio-manifest.json. Replace audio asset IDs in your plan, then pass that local manifest to prepare_stage.mjs. Source URLs and credits are retained. No original audio or generated audio is committed or published by the public test workflow. Private remote retrieval is intentionally not wired yet; private storage is not an automatic license grant. Check individual usage conditions and keep assets accessible only to their authorized user. No AI training or redistributing isolated audio. The proof uses test fixtures and a temporary clerk voice, not the user audio.
