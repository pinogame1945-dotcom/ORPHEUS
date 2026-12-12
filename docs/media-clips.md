# MEDIA: reusable video / GIF layers

Register video (MP4/WebM) or gif in the asset pack (measured duration, hasAudio). Example stage layer:
```json
{"id":"clip","type":"media","asset":"video-id","x":100,"y":100,"width":800,"height":450,"media":{"start":0.5,"end":2,"speed":1.5,"loop":true,"reverse":false,"volume":0.2}}
```
Layout media slots accept the same asset ID and optional media object. Video/GIF backgrounds accept backgroundMedia. Default audio muted; explicit volume enables a separately normalized track. Audio and video share the 30fps cycle length; nonloop holds last image and pads audio with silence. Reverse reverses both streams. speed .5–2. Keyframes and existing camera/effects apply. Mask is rectangular percentage insets (top/right/bottom/left); key is chroma key {color,similarity,blend}. Alpha or GIF uses lossless RGBA PNG cycle frames; alpha WebM VP8/VP9 explicitly decoded with libvpx. Opaque clips normalized to silent H.264 and rendered with OffthreadVideo. No new npm dependencies.

Limits: 60s output cycle, 120s layer, reverse source <=10s, alpha/GIF cycle <=600 frames; alpha/reverse scaled down to fit 960x540; ordinary clip <=1920x1080. Native alpha preservation requires supported source codec; alpha output video export, arbitrary shaped masks and audio fades/ducking on clip audio are deferred. GIF duration and VFR are normalized to frame boundaries. Normalization is repeated on preparation; later optimize cache after measurement. Files stay local, raw sources and individual alpha frames not uploaded by proof workflow.

CI: npm tests, pack regression, synthetic MP4/GIF/chroma fixture render, stream/frame count and decode. Visually inspect proof stills; transparent WebM and unusual codecs need separate verification. No changes to main.
