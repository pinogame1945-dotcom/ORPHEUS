# ASCENSION priority-five proof v0.1
2026-12-13 / base 73f0568fa5316e69e65812f445a4b60163552a9e

Six independent clips (crash zoom has two variants), original geometric placeholders, no external source assets. Research branch only. No engine changes.

## Source studies
- [Card Stack](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/card-stack.md)
- [Bezier Converge](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/bezier-source-converge-merge.md)
- [Crash Zoom](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/crash-zoom-punch.md)
- [Multiplane](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/depth-layer-moves.md)
- [Beat Cut](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/beat-cut-moves.md)

## Actual validation
The base source modules were loaded from the pinned GitHub commit and compileStage/graphAt/motionAt/cameraFor/transitionCoverage logic executed in a JavaScript test harness. Initial Bezier test failed on floating-point interpolation of scale 0.05 (slightly below allowed minimum); explicit floor fixed it. No Remotion render, pixel review, sound output review, performance benchmark, or full npm test yet. Stage preflight is intentionally not used for silent geometric fixtures. No production-ready certification.

| Fixture | Frames | Layers | Tracks | State checks | Path checks | Audio clips | Result |
|---|---:|---:|---:|---:|---:|---:|---|
| card-stack | 150 | 57 | 11 | 8550 | 0 | 0 | PASS |
| bezier-converge | 168 | 104 | 6 | 3071 | 528 | 0 | PASS |
| crash-rebound | 132 | 14 | 1 | 1848 | 0 | 0 | PASS |
| crash-impact | 126 | 14 | 1 | 1764 | 0 | 0 | PASS |
| multiplane | 165 | 24 | 3 | 3960 | 0 | 0 | PASS |
| beat-cut | 140 | 4 | 1 | 560 | 0 | 3 | PASS |

## Run
```sh
node scripts/ascension_proof.mjs
npx remotion render src/stage.jsx ORPHEUSStage out/ascension/card-stack.mp4 --props=out/ascension/card-stack.json --scale=0.5 --concurrency=2
```
Repeat for bezier-converge, crash-rebound, crash-impact, multiplane, beat-cut. All isolated output under out/ascension and public/ascension; no generated production audio overwritten. The saved wrapper has not been run in a full checkout yet.

## Known gaps
- Card: external pivot emulated by affine translation, sampled spring at 2-frame intervals, no motion blur/sheens.
- Bezier: source movement uses native path sampling and sampled easing, data packets use pathFollow, path erasure is per-frame temporary polyline, min scale + opacity used for disappearance. No continuous reverse path trim primitive.
- Crash: geometric zoom and shake, no temporal multisampling/motion blur or original 3D tilt.
- Multiplane: native parallax factors and blur, approximate layers; no continuous variable filter or original UI source.
- Beat: explicitly placed synthetic click/flash/cut, no automatic beat detection or audio listening validation.

Next: render these exact stage files, inspect each clip with director, then decide which common primitives to extend. Not a mandatory aesthetic gate.
