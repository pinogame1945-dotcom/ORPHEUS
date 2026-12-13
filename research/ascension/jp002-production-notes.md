# ASCENSION 日本語実戦パック002 / 研究記録

2026-12-13 / v0.19.1 / main 基点 73f0568fa5316e69e65812f445a4b60163552a9e

- 前回 run 49081546663: 日本語・美術15本と音声付きパイロットの両ジョブ成功。ユーザー目視指摘：字幕枠が文字幅に合わない、丸に「人」の図形は不適切。
- scripts/ascension_pictograms.mjs: 独自SVG 12種×4色。既存 asset registry の prop として利用。48ファイルはレンダー時に生成。外部アイコン・有料サービスなし。研究ブランチ内の共有部品であり、main の全体素材カタログには未統合。
- scripts/ascension_pilot001_v2.mjs: 同じ脚本と音声生成経路。fitWidth:auto と人物SVGに変更。既存の raster_caption_fonts.py が実測幅で auto のボックスを算出することを確認。元のパイロットは保存。
- scripts/ascension_jp002.mjs: 10演出＋5美術。現行の compileStage と graphAt による再検査は15/15 PASS。2402フレーム、45024レイヤー状態、14346パス状態。初回は65頂点の2パスが64頂点上限に抵触、32頂点に変更して再検査成功。SVG生成、フォント、音声、画質を含む本番CIは実行中。
- run 49082516440: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49082516440
- main、src/、既存制作ブランチを変更しない。

## 演出参照
Video Shotcraft: https://github.com/Vincentwei1021/video-shotcraft

| ID | 参照カード | 近似の範囲 |
|---|---|---|
| A014 | ui-entrance/cloner-depth-echo | 2Dオフセットと縮小で縦深 |
| A016 | rhythm/panel-grid-moves | 矩形3コマ・同じ端末の拡大率差。斜めマスクや実3D視点なし |
| A040 | interaction/autolayout-gap-dial | 同じ整数gap関数で配置と表示値を決定 |
| A041 | transition/page-turn-transitions | 左右のページを分離 |
| A042 | opening/orbit-ring-title-open | 楕円軌道と縮小。固定z順、動画カードなし |
| A043 | interaction/hashtag-to-pill-materialize | 入力、実体化、縮移、成品への切替 |
| A044 | ui-entrance/value-stagger-gradient | 高さ・色・時間の勾配と中央波 |
| A045 | ui-entrance/wall-reveal-moves | 原位置で順次点灯 |
| A046 | effects/glow-flyline-moves | 発光風の線と移動点・到達リング。近似の光表現 |
| A047 | data/chart-live-moves | 32頂点の合成波形、2フレーム刻み、実測値ではない |

## 美術参照
OpenVideoHarness: https://github.com/ZLHad/OpenVideoHarness
S006 crt-terminal / S007 chalkboard / S008 swiss-grid-type / S009 whiteboard / S010 cutout-jazz の STYLE.md を閲覧。独自の日本語構成で試作。元の動画や音楽の転載なし。CRTの残光、粉筆の物理的な質感、手書き字形、ジャズ音楽等は未再現。全体の画質や演出の適切性は目視確認が必要。

## 次の統合
研究レシピ・素材を本体の呼出可能なライブラリへ取り込む作業は別途必要。試作の成功だけを理由に未検証の機能を実装済みとしない。
