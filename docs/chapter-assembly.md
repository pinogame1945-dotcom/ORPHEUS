# Chapter assembly

各章の完成MP4とSRTを順番に指定して、既存映像を再レンダリングせず一本に結合する。

Local: `npm run assemble -- path/to/manifest.json` (Python 3, FFmpeg, ffprobe required).

```json
{"chapters":[{"id":"ch01","title":"第一章","video":"ch01.mp4","srt":"ch01.srt"},{"id":"ch02","title":"第二章","video":"ch02.mp4","srt":"ch02.srt"}]}
```

Paths resolve relative to manifest. Output: out/assembly/assembled.mp4, SRT, VTT, chapters.txt (timestamps for video description), assembly-report.json. Existing output directories are not overwritten; choose --out for another location.

H.264 CFR 30 fps chapters with matching encoding parameters: copy video packets, align audio at exactly 1600 samples per frame at 48 kHz, encode audio once to AAC to avoid accumulating individual AAC priming/padding. Reject incompatible video settings instead of silently re-encoding. Verify total frames, chapter boundaries and decode; test decoded frame equality across a two-chapter seam.

GitHub Actions: workflow accepts ordered artifact manifest JSON (see episodes/cyber-revolution-2026/assembly-artifacts.json). Downloads only named artifacts from this repository with actions:read. Completed chapter artifacts must not be expired. The initial CI uses chapter 1 as a single-chapter real-material smoke test plus two synthetic chapters for the seam test. After workflow is on main, dispatch with both chapter artifacts. Chapter 1 currently ends with the chapter 2 title: chapter 2 should not repeat it at its start. No standalone source assets exported.
