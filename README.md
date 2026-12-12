# ORPHEUS v0.2 — From Knowledge to Narrative

台本 JSON を、二人の掛け合い・字幕・アニメーション図解・レイヤー式立ち絵付きの MP4 に変換する技術実証。外部 AI や BGM はまだ不要。

GitHub Actions の **ORPHEUS video proof** を手動実行するか main に push する。成功時に ORPHEUS-demo artifact を取得できる。

ローカル: Node.js 22、FFmpeg/ffprobe、Noto Sans CJK JP、Docker、Remotion 対応 Chromium 環境。
```sh
docker run --rm -p 127.0.0.1:50021:50021 ghcr.io/voicevox/voicevox_engine:cpu-0.26.2
# 別ターミナル
npm install
npm test
npm run prepareVideo
npm run render
npm run verify
```
入力は episodes/demo.json、出力は out/demo.mp4。セリフ最大46文字、2行字幕、話者 a/b、固定5種類の図解。音声時間からフレーム単位でタイムラインを構築。1080p/30fps。検査は音声欠落・極端な無音、動画ストリーム、尺、字幕文字数、デコードの正常性。実際の字幕レイアウトや説明の正しさは目視確認が必要。v0.2では音声波形ベースの口パク、まばたき、発言者強調、5章の動的図解、進行表示、全シーンの確認用PNGを追加。台本と音声設定はv0.1から変更なし。BGM、汎用図解、AI 台本生成は次段階。依存関係はトップレベルのみ固定、lockfile 未生成。

音声クレジット: VOICEVOX:ずんだもん / VOICEVOX:四国めたん。動画内にも表示。立ち絵はコードによる独自のレイヤー式SVGイラスト（公式立ち絵ではない）であり、東方キャラクター素材は使用しない。音声利用規約: https://zunko.jp/con_ongen_kiyaku.html 。公開前に利用条件と内容を確認すること。
