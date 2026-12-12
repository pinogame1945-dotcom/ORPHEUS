# MOTION — frame-addressable keyframes

Opt-in stage `motionTracks` or script `extraMotions`. Example:

```json
{"target":"packet","from":0,"to":60,"pivot":{"x":0.5,"y":0.5},"keyframes":[{"at":0,"x":0,"rotation":0,"ease":"smooth"},{"at":0.5,"x":320,"rotation":90,"scale":1.3},{"at":1,"x":640,"rotation":180,"scale":1}]}
```

- Timing: half-open frame interval or existing speech anchors, normalized key positions 0–1, endpoints included. Sparse values inherit from prior key (initial x/y/rotation=0, scale/opacity=1). Outgoing ease: linear, hold, smooth, easeIn, easeOut, back (overshoot clamped to valid bounds).
- Translation in pixels, rotation in degrees, uniform scale, opacity. Pivot is relative to target box. Legacy effects wrap the new motion; old scenes unchanged. Attached props inherit the target transform and cannot have separate motion until GRAPH.
- Repeat 1–120 and optional direction=pingpong; cycles need at least two frames. The last key is sampled on the last frame of each cycle. No overlapping tracks for the same target; after the interval return to identity unless another track starts. Multiple targets animate simultaneously.
- `@camera`: absolute x/y/scale over an interval, overrides existing camera shot, otherwise restores old shot. No rotation/opacity/pivot. HUD behavior unchanged.
- Motion data participates in visual differential cache keys; speech/audio cache is not invalidated by visual motion edits. No new packages.
- Demo: `node scripts/motion_proof.mjs` then `npx remotion render src/stage.jsx ORPHEUSStage out/motion-proof.mp4 --props=out/motion-timeline.json --concurrency=2`. Public CI uses synthetic tone and geometric shapes only. It verifies media properties and samples stills; creative review remains manual.
- Scope: core of Phase 1; no arbitrary parent hierarchy, motion paths, per-axis scaling, physical spring solver or custom graph editor yet. No speed claims without measurement.
