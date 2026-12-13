# JOURNAL CAST v0.3 (research)

This is an independent ORPHEUS Remotion composition, not a new TTS engine or native Live2D model. It reuses scripts/prepare.mjs, VOICEVOX speaker presets, audio timing, mouthAt and blinkAt from ORPHEUS. The hand-calibrated transparent PNG layers remain in the private asset store. No binary assets or credentials are committed here. The prototype uses whole-character bob/rotation plus independent eye/mouth layers; gaze, independent hair/arm rigs and general automatic rigging are not implemented.

Run from engine root after acquiring the two authorized research files:

    python research/journal-cast/prepare_rig.py /path/to/assets public/generated/journal-cast
    npm run prepareVideo -- episodes/journal-cast-v03.json
    node -e "const fs=require('fs');fs.writeFileSync('out/journal-props.json',JSON.stringify({timeline:JSON.parse(fs.readFileSync('out/timeline.json'))}))"
    npx remotion render src/journal_cast.jsx JournalCastV03 out/journal-cast-v03.mp4 --props=out/journal-props.json --concurrency=2

Keep trial output in the private Actions repository. Validate before integration or publication. Character-specific masks and minor inpainting artifacts remain; background is a provisional vector studio, not final reference artwork.

## v0.4
Same artwork, layout and dialogue as v0.3. Soften Zundamon's eyebrow geometry on the original rig; use one parametric mouth shape for Metan with smoothed ORPHEUS speech envelope and reconstructed skin. Public ORPHEUS workflow reads pinned private rig sources with the existing read-only asset token and uploads only final video and quality metadata. Facial mask calibration remains character-specific. No change to main.

## v0.5
Fix visible eyebrow-removal scars at hair boundaries using locally directional interpolation from unmodified pixels. Same source art, new eyebrow geometry, Metan mouth, dialogue and studio as v0.4. Local enlarged still reviewed; final video requires CI and visual inspection.

## v0.6
Remove the exposed dark-green head ribbon from Zundamon by an antialiased silhouette alpha mask on the existing face_base layer. No redrawn artwork is used in the video. Preserve RGB, facial rig, approved brows, clothing, Metan, studio and dialogue; assertions protect the face/torso and lower costume. Hair edge remains manually calibrated and needs visual review in the final video. Public workflow, private source assets, main untouched.

## v0.7
Preserve v0.6 source art and facial repair. Stage role cues control modest iris-region gaze warps, eyelid openness, separately rendered Zundamon eyebrows, Metan mouth mood, listener nods and localized ear/hand deformation. Gaze and limb positions are precomputed bounded states, not native Live2D or a new pose system; no independent Metan hair, large arm pose change or automatic rigging. Original neutral limb composite and stationary pixels are checked in Python. Same studio and dialogue; only stage directions change. Public render with private assets, main untouched.
