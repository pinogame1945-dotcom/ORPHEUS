# ORPHEUS v0.18.0 — integration and independent review

2026-12-13 JST. Development integration, not a production-ready release.

## Source history and evidence
- main v0.17.0: 656b760713457a62be86e8083035bf31867982bf; existing V3, README, release documentation preserved.
- MOTION 734366a3289c5fc159d3c15322a380d462be4c3b: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49008819586
- MEDIA 75d2b408241ef3777df5ca470e4534f055ab76b1: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49009925715
- GRAPH/PATH e653ab5be7e84b24fb438d3e03d7602e3b68289b: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49010543328
- EFFECTS/FLOW 93e4afec02beb22557f25ad7fee5870487c55807: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49011260458
- PRODUCTION/ACCELERATION 752e331877476f43edd1edffff161eb623c5bcaf: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49011659796
All listed source proof workflows reported success before integration. Synthetic renders are not creative-quality validation. Production proof renders four seconds cold/warm/edited and separately compiles a synthetic ten-minute timeline; it does not render ten minutes of actual speech/assets.

Merge retains both histories, existing main V3 workflow and historical V2 remake branch; no force push or branch deletion, no changes to private assets repository or tokens. Package version selected as 0.18.0; old development package version was stale. Main production proof is enabled for pushes and PRs using synthetic assets only. No raw private assets are uploaded by the new proof.

## Independent review priorities (Claude)
1. Compile and render correctness: old V3 compatibility; motion boundary/pivot, hierarchy/attachment inheritance, path dependencies, parallax and camera transforms; visually verify rendered frames.
2. Media: actual alpha WebM and GIF, VFR, frame count, audio alignment/trim/loop/reverse and long clips; preprocessing resource limits, FFmpeg argument handling, safe archive and asset paths.
3. FLOW: timing bounds, parameter substitution, template recursion/expansion, generated ID collisions, scene templates and validation; no arbitrary execution.
4. Cache: all visual/audio dependency inputs, absolute time shifts, parent references, file digest and codec identity, corruption and atomicity/concurrency; compare segmented vs monolithic output including boundary frames, audio timing and perceptual fidelity. Measure on real clips; no assumed speedup.
5. Long-form: real 10+ minute speech/asset production, memory and CI budget, scene-level cache reuse. 600 utterances/200 scenes and other bounded track limits are not guarantees of feasible render time.
6. Security/license: private assets and tokens stay scoped to retrieval, no public caching of raw media, ZIP validation and renderer resource limits, third-party licenses; inspect workflow privileges and artifact contents.
7. Test quality: distinguish structural and render smoke checks from actual pixel/audio assertions. Report concrete defects with file/line, severity, reproduction and suggested fix; flag uncertain issues separately.

## Deferred / incomplete
Anchor Editor, true two-scene cross-dissolve/slide, motion blur, shape morph, animated charts and auto layout, arbitrary masks, alpha export, live editor, undo/redo, portrait/vertical layouts, static composite/proxy caches, independent chunk parallelism, cache eviction and detailed profiling. Transparent WebM native alpha path requires practical verification. V4 and another topic must validate production usability. Do not infer correctness from passing synthetic CI alone. Keep v1.0 acceptance criteria.
