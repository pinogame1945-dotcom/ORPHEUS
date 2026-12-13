# ASCENSION — Recipe catalog v0.1
2026-12-13 / research branch, engine baseline 73f0568fa5316e69e65812f445a4b60163552a9e

## Scope
20 prioritized Video Shotcraft cards or selected variants, not all 167 items. Source index blob 16aeea65f9708c1d12835b7f3a6f206ac89555d1. Five cards / six independent fixtures have passed native rendering and media verification (Actions run 49077736313); director reports that all were reproduced. The other 15 are prospective classifications, not verified implementations. Individual upstream recipe documents were inspected for the first five and the ten selected next candidates except sakuga-timing-shift and error-retype (index only); no full upstream demo-code verification for the new entries. No upstream asset or source code copied in this phase.

## Files
- recipes.v0.1.json: research catalog, 20 unique IDs, 5 Tier 1 / 11 Tier 2 / 4 Tier 3.
- flow-templates.v0.1.json: native declarative flow templates (three small primitives, not complete scenes).
- flow-example.v0.1.json: example stage fragment, not a standalone stage.
- ../../docs/ASCENSION-proof-v0.1.md: prior proof results and limitations.

## Recipe record contract
| Field | Semantics |
|---|---|
| id, name, title | Stable ORPHEUS identifier, variant alias, display title |
| source | Upstream card, variant when exact, source URL, index blob SHA, license scope |
| tier | 1: straightforward native composition; 2: reusable generator/template desirable; 3: missing primitive for close reproduction |
| purpose, inputs | Semantic purpose and expected material slots |
| parameters | Named default values and types; provisional starting points, not validated ranges or exact upstream defaults |
| durationFrames, fps | Reference duration (30 fps); can be adjusted to production timing |
| nativePlan, gaps | Existing primitive mapping and limits |
| directionNote | Editorial guidance, not an automatic gate |
| verification | compile/render/visual status and evidence where available |
| implementation | Distinguishes fixed proof, research spec, and future parameterized implementation |

The catalog is metadata only: the current compiler does not directly resolve A001–A020 by name. Full scene generators, validated parameter ranges, collision-free per-instance IDs, timing relative to scene start/speech anchors, asset validation and rendering evidence must be added before a recipe is marked reusable. Existing native flowTemplates can be loaded into the stage plan. A complete recipe may additionally need layers, path geometry and asset slots; flow templates alone cannot create them.

## Native reusable primitives
Three actual JSON flow templates were checked by executing the fetched existing compileFlows, compileMotionTracks, compileVisualEffects and compileAudio modules. The test expands two item entries, a camera hard-cut track, and a synchronized flash/SFX. It checks the camera immediately before/after two cuts and flash/audio equality at f60; missing arguments and timeline overflow are rejected. No Remotion rendering of this example yet.

| Template | Use |
|---|---|
| ascension_list_item | One item entrance (A013 building block); existing target layer required; start layer at the cue, leave settled base transform after track |
| ascension_jump_cut | Camera hard-cut track (A020 building block); caller supplies ordered normalized keyframes with hold easing and exact transforms |
| ascension_beat_hit | Flash and registered SFX at the same anchor (A005 building block); no automatic beat analysis |

Template test: PASS, 3 motion tracks, 1 visual effect, 1 audio track, 2 rejected invalid examples. This is a JS module harness, not full checkout npm test or a visual test.

## Next independent preview batch
A006 marker underline; A007 line carry; A008 icon field colorize; A009 unit dot swarm; A011 scanline annotate; A012 radial wave; A013 list reveal; A017 sakuga timing shift; A018 error retype; A019 SVG trace.
Use original or licensed assets, 960x540 review copies, separate MP4s, optional concatenated reel; no changes to main or existing production outputs. Check actual media before changing verification flags. Hold A010/A014/A015/A016 for an explicit missing-primitive study; A020 has a compile-checked building block and can join a later batch. These priorities are provisional editorial choices, not mandatory acceptance criteria.

## Further work
OpenVideoHarness art styles are a separate catalog, not part of this twenty-card deliverable. Add style studies independently so motion and art direction remain composable. Study higher-fidelity motion blur, path trimming, dynamic mask, external pivot and other gaps only when the director finds the approximations inadequate. Human director remains the aesthetic decision-maker.
