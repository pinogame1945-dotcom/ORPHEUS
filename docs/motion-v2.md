# MOTION V2 (0.19.0)

New optional keyframe fields scaleX/scaleY are multipliers of the existing uniform scale (default 1). They inherit sparsely just like scale; camera retains uniform scale only. Both legacy and graph rendering support the same transform order and pivot. Existing compiled timelines without these fields default to 1.

Outgoing ease "spring" accepts spring: {mass, stiffness, damping, seconds}. Defaults 1,170,12,.6. An analytic damped oscillator is sampled deterministically; its normalized endpoint is corrected to exactly reach the next key, with the existing property bounds enforced. seconds is the oscillator simulation horizon per segment, independent of the number of frames; this is an editorial easing, not a scene-wide rigid-body physics system. No overshoot for bounded properties beyond legal limits. No new dependency.

Use assets/motion-presets.json as the external FLOW library (third positional file argument after script and manifest to compile_script.mjs), or embed it as flowTemplates. Example flow: {"from":0,"body":{"op":"call","name":"POP","args":{"target":"card","frames":18}}}. Presets: POP, JELLY, DROP, STAMP, TREMBLE, FLOAT, THROW (also dx/dy: offset from destination), ABSORB. Start the layer at its cue; hide/end an ABSORB layer at its track end to avoid identity reset. Use existing stagger/parallel for cascading and stacking. The motion track resets to identity after its interval as before; explicit follow-up hold tracks are supported.

Deferred: masks for still images, temporal blur, rig deformation, custom curves, composite-scene transitions. Visual review remains necessary.
