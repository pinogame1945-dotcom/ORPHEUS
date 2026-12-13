# ASCENSION — 制作・独立レビュー入口
2026-12-13 / ORPHEUS v0.19.1

ASCENSION は既存エンジンを用いた映像表現研究。mainへの統合は研究資料・実装・再現手順の統合であり、全演出を新規エンジン機能に変換するものではない。

## 最初に読む
- [現行制作エンジン](../README.md)
- [映像設計ルール](visual-direction.md)
- [演出・美術・短編の全試作索引](../research/ascension/fixture-index.v1.json): 166本（演出117、美術45、短編4）。別途パイロット原版と修正版。演出数は試作本数で、重複する技法を含む。
- [初期レシピ台帳](../research/ascension/recipes.v0.1.json): 初期20件の設計資料。検証状態は歴史的記録として保持し、最新の試作状態は fixture-index を参照。
- [制作・評価ルール](ORPHEUS_DIRECTORS_HANDBOOK_v0.4.md)
- [JP001](../research/ascension/jp001-production-notes.md) / [JP002](../research/ascension/jp002-production-notes.md) / [JP004](../research/ascension/jp004-production-notes.md)

## 内蔵美術レンダラー（OpenVideo）
[利用ガイド](OPENVIDEO.md) / [状態台帳](../research/ascension/openvideo-status.v1.json)。原典39/43スタイルの生成検証成功。旧S系近似45本とは別集計。原典コードを内蔵し、CLIで素材生成後に既存stageへ合成する。4件保留。原典音響・日本語化・任意脚本へのパラメータ化は未完。

## 実際の制作への転用
1. 脚本・各場面の視覚的な目的を定める。一画面一主役。題材や演出に応じて美術を選ぶ。
2. fixture-index の batch-qualified ID と source、line を使い、必要な実装を確認する。例: jp004/A064-speed-ramp-freeze、jp002/A046-flyline、jp003/S014-brutalist-meme。異なるバッチの S001 等は別試作。
3. 既存の脚本仕様・GRAPH/PATH・MOTION・FLOW を使い、実作品の layers、motionTracks、visualEffects、audio に移植する。固有IDと音声長に合わせた区間に調整。固定試作の座標や尺をそのまま強制しない。
4. 日本語を標準にし、字幕は原則 fitWidth:auto。図解に「人」等の文字をアイコン代わりに置かず、適切な素材を用いる。実測文字幅・日本語改行・顔との重なりを確認。
5. 既存の prepare_stage / verify_stage と目視検査で完成品質を判断する。演出の成功とコンパイル成功は別。

### 今すぐ呼出可能な共通部品
- [FLOWライブラリ](../research/ascension/flow-templates.v0.1.json): ascension_list_item / ascension_jump_cut / ascension_beat_hit の3本。既存レイヤーと登録音源が必要。[呼出例](../research/ascension/flow-example.v0.1.json)。詳細は [FLOW仕様](effects-flow.md)。
- 外部FLOWを脚本に適用: `node scripts/compile_script.mjs SCRIPT MANIFEST research/ascension/flow-templates.v0.1.json`。SCRIPT/MANIFEST は実ファイルで置換し、flows 内の call を指定。既存の同名テンプレートとの重複は禁止。実音声準備後に区間を検証。
- [ピクトグラム](../scripts/ascension_pictograms.mjs): `preparePictograms()` で public/ascension-icons に12種×4色を生成。既存マニフェストの assets に iconAssets を追加（ID重複チェック）。image layer の asset に iconAsset('person','white') 等を指定。実例は [修正版パイロット](../scripts/ascension_pilot001_v2.mjs)。外部素材不要。

## 再現と映像
Node.js 22 / npm ci / FFmpeg / Chromium / 日本語フォントを用意。研究スクリプトはリポジトリルートから実行。例:
```sh
node scripts/ascension_jp004.mjs
npx --no-install remotion render src/stage.jsx ORPHEUSStage out/ascension-jp-004/P001-last-signal.mp4 --props=out/ascension-jp-004/P001-last-signal.json --scale=0.5 --concurrency=2
```
フォント取得手順は各ワークフローを参照。既存の研究ワークフローは research/ascension-proof-v01 専用の起動条件を維持し、mainマージだけで大量レンダーを開始しない。過去のActions成果物は保持期限あり。MP4をGit履歴には収録しない。

| バッチ | 本数 | 実行履歴 |
|---|---:|---|
| proof | 6 | [49077736313](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49077736313) |
| reel002 | 10 | [49079281755](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49079281755) |
| reel003 | 25 | [49079980344](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49079980344) |
| jp001 | 15 + pilot | [49081546663](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49081546663) |
| jp002 | 15 + revised pilot | [49082516440](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49082516440) |
| jp003 | 17 | [49085161864](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49085161864) |
| jp004 | 16（SF短編含む） | [49085603370](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49085603370) |

| jp005 | 15 | [49086952254](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49086952254) |
| jp006 | 16 | [49088106213](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49088106213) |
| jp007 | 16 | [49088896106](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49088896106) |
| jp008 | 15 | [49098323879](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49098323879) |

## 独立レビューの論点
- 試作をただ増やすのではなく、脚本の目的に適した選択と再利用ができるか。
- 実装済みプリミティブと、固定試作・研究仮説・未実装能力を区別できているか。
- 2D近似、動的マスク、時間リマップ、実3D、ブレンド、可変Z順、動的ぼかし、文字幅、音楽設計の限界。
- 実際のレンダー成功・美術・可読性・音声同期を別々に評価する。意味の薄い演出を強制しない。
- 固定試作のパラメータ化、素材スロット、ID衝突防止、通常脚本からの呼出、長尺作品での検証は未完。全166本をそのまま任意の脚本から呼べるとは主張しない。
- 外部参照: [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft)、[OpenVideoHarness](https://github.com/ZLHad/OpenVideoHarness)。従来のA/S試作は独自近似であり、原典と完全一致しない。OpenVideoの内蔵コードは別系統でMIT表示と出典を保持する。外部作品の素材・音楽は転載しない。
