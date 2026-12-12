# v0.7 asset and actor proof
Use a separate manifest with version 1, assets (id, kind, path relative to public/, source, license, credit), actors (id, kind static/portrait, asset or portrait a/b, speaker). Metadata is recorded, not legal verification. Images can reference an asset ID instead of a raw src. Actor layers use named actor IDs; speech can bind to an actor separately from the synthesized voice. Static actors need no PSD or lip sync. Props attach to a named layer using x/y/width/height fractions of its rectangular display box; by default inherit interval, appear above it, and mirror with it. This is box-relative placement, not automatic hand tracking. Different poses can require different anchors; no automatic collision handling. Existing v0.6 raw paths remain supported.
 
Run after preparing the episode's speech and portraits:
```sh
python scripts/prepare_cast.py episodes/assets-dialogue.json
npm run prepareVideo -- episodes/assets-dialogue.json
node scripts/prepare_stage.mjs episodes/assets-proof.json assets/manifest.json
npx remotion render src/stage.jsx ORPHEUSStage out/stage.mp4 --props=out/stage-timeline.json --concurrency=2
node scripts/verify_stage.mjs
```
The proof is a short original shop skit, with authored placeholder SVGs and temporary VOICEVOX b voice for the shopkeeper. Actual background/prop art, voice selection, automatic caption stacking, and BGM/SFX remain future work. No outside art is added to Git. PSD credits still follow the existing project workflow.
