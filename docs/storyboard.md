# Storyboard preview (experimental)
After script compilation and cast preparation, run:
```sh
npm run prepareStoryboard -- assets-local/library-manifest.json
npm run storyboard -- --mode=draft --sampling=speech
```
Optional second argument for prepareStoryboard: JSON array of measured speech seconds, one per utterance. DRAFT uses approximate durations otherwise; positive anchored offsets extend estimates. No TTS or video render. EXACT uses an already prepared out/stage-timeline.json: npm run storyboard -- --mode=exact. Select --sampling=scene for a shorter review. Uses the real Stage composition, with audio disabled, and the existing measured caption rasterizer. Output under out/storyboard: composed PNGs, paginated contact sheets and index.json. Still review does not validate motion continuity or audio. Video workflows unchanged except the chapter remake branch now runs still review first. No assets/font files published individually.
