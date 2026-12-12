# EFFECTS & FLOW — Phase 5/6 core

All features are opt-in, deterministic and compiled onto the existing frame timeline. Existing PERFORMANCE shorthand remains supported.

## Visual effects
Stage visualEffects or script extraVisualEffects. Each effect has a unique id, from/to (frame or speech anchor) and type. glow/shadow/blur apply CSS filters to an individual drawable target; audioPulse adjusts brightness using the active speech's existing mouth envelope (not full mixed audio); parallax scales camera offset/zoom for an isolated root layer. Particles/smoke/flame use bounded seeded geometric particles; shockwave draws an expanding ring. These are stylized effects, not fluid simulations. Screen overlays draw above the scene including captions. fadeColor, flash, wipe, slide cover/reveal with a solid color; modes in/out/through. They do not blend two independently rendered scenes. For a through transition centered on a cut use an odd number of frames with its middle at the cut. No time shift or speech overlap. True cross-dissolve, temporal motion blur, and composited-scene slide are deferred.

## Flow
Stage or script flows is an array of {from,body}. Operations:
- sequence/parallel/stagger: steps; stagger additionally stepFrames.
- repeat: count,body; wait: frames.
- cue: at (absolute frame or existing speech anchor),body. Cannot rewind past current cursor.
- motion/effect/visual/audio: frames,data. Data contains the existing action settings without from,to,id. IDs generated for non-motion actions; downstream compilers validate all targets and intervals. No arbitrary code execution.
- call: name,args. flowTemplates is a dictionary of {params:[...],body:{...}}. Substitute only objects of the form {"$arg":"name"}; values retain their JSON type. Compose calls; cyclic calls and excessive expansion rejected. Asset IDs refer to registered assets. No implicit hold of motion after its interval.
- sceneTemplates: dictionary of {params,body}, where body is one ordinary script scene. In scenes use {"template":"NAME","args":{...}}. Materialized scene IDs must be unique. This is scene data reuse, not arbitrary code execution.

External JSON: node scripts/compile_script.mjs SCRIPT MANIFEST FLOW_LIBRARY SCENE_LIBRARY. Last two are optional; use inline libraries as well; duplicate names rejected. For a scene library without an external flow library, pass an empty JSON object file as the third argument. See assets/flow-templates.example.json for working examples. Flow timing is resolved after speech preparation; static script compilation does not claim all timings are valid before speech durations are available.

Proof workflow renders synthetic geometry/audio, verifies 180 frames and media decoding, uploads sampled stills. Unit tests cover expansion, time boundaries, template reuse, seed determinism and visual cache invalidation. No new npm dependencies. Actual performance and creative quality still need review.
