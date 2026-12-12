# Optional performance shorthand and differential preview

Use a dialogue field such as `"performance":"IDEA"` or `"performance":{"id":"REVEAL","text":"新しい情報"}`. Supported: IDEA, PANIC, TSUKKOMI, DESPAIR, REVEAL, SHOCK, TIME_SKIP, AWKWARD. Manual emotion, pose, camera, gap and SE override defaults. Optional symbol and sound assets are used only if registered. Set performance.camera/effects/asset/se to false to omit that part, or override anchor, offset and size. This is a starting point, not a quality gate.

After normal preparation, `npm run diffPreview` creates `out/stage-diff-preview.mp4` (default 540p). Optional --scale=0.25|0.5|0.75|1 and --concurrency=1..8. Ordinary preview and final render remain unchanged.

The local cache uses actual scene frame ranges (or fixed 300-frame chunks without scene metadata), current render source/dependency identity, relevant layer/acting/effect/camera data, and the bytes of referenced image assets. Absolute timing is intentionally retained: shifting later scene starts invalidates them. Audio is mixed once for the complete timeline via ORPHEUSAudio, independently cached from the visuals. Video-only H.264 chunks are concatenated without video re-encoding and muxed with the continuous mix. Cache hits are checked by checksum and media metadata. Cold generation may be slower than ordinary preview due to separate rendering per scene. Use the benchmark before claiming speedup. Change ORPHEUS_RENDER_CACHE_NAMESPACE if renderer/font environment changes. Local cache is not uploaded to a public Actions cache.

Not a replacement for final full-resolution render/verification; cross-run private-media caching and true frame-equivalent final differential rendering remain future work.
