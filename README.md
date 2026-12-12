# ORPHEUS v0.17.0 — From Knowledge to Narrative

AIと人間が脚本・演出を設計し、登録済みの素材を組み合わせて解説動画を生成する制作エンジン。2026-12-13 (JST) に v0.6〜v0.17 の研究成果を統合。旧来の固定デモも互換性維持のため残しています。

## 現在の機能

- VOICEVOX（ずんだもん・四国めたん）、AquesTalk評価経路、読み・話速・声色指定、口パク・まばたき・表情・ポーズ
- 素材パック・出典台帳・非公開保管庫連携・外部素材調達試作
- 7種類の画面構成、脚本コンパイラ、図解・グラフ、字幕・BGM・SE・各種視覚効果
- カメラカット、身体基準点、追従する小道具、縁取り字幕、8種類の任意演出プリセット
- 音声・立ち絵のローカルキャッシュ、音声並列生成、高速プレビュー、シーン差分プレビュー
- 構造・素材・音声・出力検査。美的品質は目視判断し、演出の選択は制作者に委ねる。

## 基本の制作フロー

Node.js 22、FFmpeg/ffprobe、Noto Sans CJK JP、Docker、Remotion 対応 Chromium、Python が必要。
公開試験脚本には非公開保管庫の認証は不要。

```sh
npm install --no-audit --no-fund
npm test
python3 -m venv .venv
.venv/bin/pip install psd-tools==1.10.8
docker run -d --name orpheus-voicevox -p 127.0.0.1:50021:50021 ghcr.io/voicevox/voicevox_engine:cpu-0.26.2
# VOICEVOX の /version が応答してから実行
node scripts/compile_script.mjs episodes/script-proof.json assets/manifest.json
.venv/bin/python scripts/prepare_cast.py out/script-dialogue.json
npm run prepareVideo -- out/script-dialogue.json
python3 scripts/generate_audio_fixtures.py
node scripts/prepare_stage.mjs out/script-stage.json assets/manifest.json
# 任意のプレビュー
npm run previewStage
npm run diffPreview
# 本番の1080p/30fpsレンダー
npx remotion render src/stage.jsx ORPHEUSStage out/stage.mp4 --props=out/stage-timeline.json --concurrency=2
node scripts/verify_stage.mjs
```

非公開素材を利用する際は、素材パックの取得・取り込みを先に行い、コンパイラとステージ準備に同じ `assets-local/library-manifest.json` を指定する。詳細は素材ライブラリ文書を参照。既存の `ORPHEUS_ASSETS_TOKEN` は取得工程だけに渡す。原素材、認証情報、生成済み立ち絵・音声キャッシュを公開リポジトリや公開CIキャッシュに保存しない。

## GitHub Actions

- ORPHEUS video proof: 旧固定デモの互換性検査
- stage / script compiler / asset library / external assets proof: 汎用エンジン実証
- production speed proof: 音声・立ち絵・差分プレビューの速度と再利用を検証（手動実行可）
- firewall V3 public render: main から手動実行、または demo/firewall-v3 への push。非公開素材保管庫を読み取り、完成動画とレポートのみを成果物にする。

## ドキュメント

- [ロードマップ](docs/ROADMAP.md)
- [脚本仕様](docs/script-v0.14.md) / [レイアウト](docs/layouts-v0.13.md) / [素材](docs/asset-library-v0.12.md)
- [速度・プレビュー](docs/production-speed.md) / [カメラ・アンカー](docs/production-camera.md) / [演出・差分プレビュー](docs/production-iteration.md)
- [ファイアウォール V3](docs/firewall-v3.md) / [品質検査](docs/quality-v0.16.md)
- [v0.5系の互換機能・音声評価・立ち絵取得とライセンス](docs/legacy-v0.5.md)

VOICEVOX:ずんだもん・四国めたん、立ち絵:坂本アヒル。個々の素材の利用条件と必要なクレジットは公開前に確認すること。現状は研究成果の統合版であり、Anchor Editor は未実装。シーン差分はプレビュー向け、最終出力は従来方式。キャラクター固有の座標校正と別題材での汎用性評価が次の課題。
