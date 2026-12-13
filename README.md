# ORPHEUS v0.19.1 — From Knowledge to Narrative

AIと人間が脚本・演出を設計し、登録済みの素材を組み合わせて解説動画を生成する制作エンジン。2026-12-13 (JST) に v0.17 基盤と Next Generation Phase 1〜8 の中核研究成果を統合。独立レビュー後の安定化開発版。旧来の固定デモも互換性維持のため残しています。

## ASCENSION — 映像演出研究

[制作・独立レビュー入口](docs/ASCENSION.md) / [全166試作の索引](research/ascension/fixture-index.v1.json) / [再利用可能なFLOW部品](research/ascension/flow-templates.v0.1.json)。演出117試作、美術45試作、短編4本、音声付きパイロット2版、独自SVG48素材。試作には同一技法の別版を含む。既存のエンジン機能と固定試作・未実装の汎用化を区別する。最新の検証状況は索引・Actionsを参照。

## OpenVideo — 内蔵美術レンダラー

[利用ガイド・39スタイル一覧](docs/OPENVIDEO.md) / [検証台帳](research/ascension/openvideo-status.v1.json)。原典のCanvas 2D・WebGL描画コードをMITライセンス付きで内蔵し、39/43スタイルの映像生成をCI検証済み。`node scripts/render_openvideo.mjs watercolor-pastoral` で素材生成、既存stageへ取り込む。残4件は保留。旧S系試作とは別集計。原典音響・日本語化・任意脚本の自動適用は未完。

## 現在の機能

- VOICEVOX（ずんだもん・四国めたん）、AquesTalk評価経路、読み・話速・声色指定、口パク・まばたき・表情・ポーズ
- 素材パック・出典台帳・非公開保管庫連携・外部素材調達試作
- 7種類の画面構成、脚本コンパイラ、図解・グラフ、字幕・BGM・SE・各種視覚効果
- カメラカット、身体基準点、追従する小道具、縁取り字幕、8種類の任意演出プリセット
- 音声・立ち絵のローカルキャッシュ、音声並列生成、高速プレビュー、シーン差分プレビュー
- 構造・素材・音声・出力検査。美的品質は目視判断し、演出の選択は制作者に委ねる。

- MOTION / MEDIA: キーフレーム、動画・GIF素材、逆再生、透過・クロマキー
- GRAPH / PATH: 階層、動的接続、経路アニメーション、基本図形
- EFFECTS / FLOW: 粒子・フィルター・単色場面転換、引数付き演出・シーンテンプレート
- PRODUCTION / ACCELERATION: 長尺台本（最大600台詞・200シーン）、本番差分出力、SRT/VTT、フレームレビュー

## 基本の制作フロー

Node.js 22、FFmpeg/ffprobe、Noto Sans CJK JP、Docker、Remotion 対応 Chromium、Python が必要。
公開試験脚本には非公開保管庫の認証は不要。

```sh
npm ci --ignore-scripts --no-audit --no-fund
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
# 任意: 1080p差分出力（実験機能）
npm run renderFinal
npm run subtitles
npm run review -- out/stage.mp4
```

非公開素材を利用する際は、素材パックの取得・取り込みを先に行い、コンパイラとステージ準備に同じ `assets-local/library-manifest.json` を指定する。詳細は素材ライブラリ文書を参照。既存の `ORPHEUS_ASSETS_TOKEN` は取得工程だけに渡す。原素材、認証情報、生成済み立ち絵・音声キャッシュを公開リポジトリや公開CIキャッシュに保存しない。

## GitHub Actions

- ORPHEUS video proof: 旧固定デモの互換性検査
- stage / script compiler / asset library / external assets proof: 汎用エンジン実証
- production speed proof: 音声・立ち絵・差分プレビューの速度と再利用を検証（手動実行可）
- firewall V3 public render: main から手動実行、または demo/firewall-v3 への push。追加承認操作は不要。公開リポジトリの完成動画artifactは第三者が取得できる点に留意する。非公開素材保管庫を読み取り、完成動画とレポートのみを成果物にする。

- Next Generation proof: 各Phaseの独立実証は手動実行可能。production acceleration proof は main push / PR でも実行し、短い合成素材の差分出力を検証。

## ドキュメント

- [DIRECTOR'S HANDBOOK v0.4 — 映像演出・制作研究台帳](docs/ORPHEUS_DIRECTORS_HANDBOOK_v0.4.md)（知見60件・レシピ35件・比較実験計画30件。研究仮説と制作標準を区別）

- [画面設計・演出ルール](docs/visual-direction.md) / [実作品レビュー・反省点 2026-12-13](docs/production-review-20261213.md)

- [安定化対応表](docs/STABILIZATION-v0.18.1.md) / [ロードマップ](docs/ROADMAP.md) / [v0.18統合記録・レビュー論点](docs/INTEGRATION-v0.18.md)
- [MOTION](docs/motion-keyframes.md) / [MEDIA](docs/media-clips.md) / [GRAPH & PATH](docs/graph-path.md) / [EFFECTS & FLOW](docs/effects-flow.md) / [PRODUCTION & ACCELERATION](docs/production-acceleration.md)
- [SCRIPT HANDBOOK v1.0 — 脚本制作・逐次監査](docs/script/SCRIPT_HANDBOOK.md)（ST-001〜029、NOON-1事例、制作・監査手順。初版・試行運用）
- [脚本仕様](docs/script-v0.14.md) / [レイアウト](docs/layouts-v0.13.md) / [素材](docs/asset-library-v0.12.md)
- [速度・プレビュー](docs/production-speed.md) / [カメラ・アンカー](docs/production-camera.md) / [演出・差分プレビュー](docs/production-iteration.md)
- [ファイアウォール V3](docs/firewall-v3.md) / [品質検査](docs/quality-v0.16.md)
- [v0.5系の互換機能・音声評価・立ち絵取得とライセンス](docs/legacy-v0.5.md)

VOICEVOX:ずんだもん・四国めたん、立ち絵:坂本アヒル。個々の素材の利用条件と必要なクレジットは公開前に確認すること。現状は研究成果の統合版であり、Anchor Editor は未実装。最終差分出力は任意の実験機能。実素材の長尺レンダリングと画質・音声同期・速度の比較は未検証。キャラクター固有の座標校正と別題材での汎用性評価が次の課題。
