# ASCENSION 美術再棚卸し v1
2026-12-13 / JP008・OpenVideo内部統合時点

旧S系は45試作、原典43件に対して40件専用近似、3件要拡張。原典コード内蔵は別系統で39件の生成成功、4件保留。旧近似の完全再現確認0。原典コードの生成成功は任意脚本への適用・目視同一性を保証しない。[近似台帳](style-audit.v1.json) / [内蔵台帳](openvideo-status.v1.json) / [利用ガイド](../../docs/OPENVIDEO.md)。

| 原典 | 旧近似状態 | 試作ID | 原典内蔵 | 不足・次の作業（旧近似） |
|---|---|---|---|---|
| [blueprint](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/blueprint) | approximate | reel003/S001-blueprint | render_pass | 寸法線と部品寸法の連動、詳細な工学図 |
| [chalkboard](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/chalkboard) | approximate | jp002/S007-chalkboard | render_pass | 粉チョークの筆圧、消去跡 |
| [dark-math](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/dark-math) | approximate | jp004/S016-dark-math | render_pass | 数式の変形と同期、音響・比較評価 |
| [era-media-relay](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/era-media-relay) | approximate | jp008/S036-era-media | render_pass | JP008実装と限界: 同じ鳥図形、4種の画材風表示。実筆触・木版・画材転換・時代別音色なし |
| [gold-line-dark](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/gold-line-dark) | approximate | jp003/S012-gold-line | render_pass | 連続した描線、光の減衰・余韻 |
| [iso-anatomy](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/iso-anatomy) | extension_required | — | render_pass | 正交投影・部品姿勢・遮蔽順・モデル連動読数 |
| [whiteboard](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/whiteboard) | approximate | jp002/S009-whiteboard | render_pass | 手書きの不均一さ、連続した板上の移動 |
| [watercolor-pastoral](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/watercolor-pastoral) | approximate | jp008/S037-watercolor-field | render_pass | JP008実装と限界: 淡色の層と風の位相差、粒状風図形。水彩の湿潤拡散なし |
| [cutout-jazz](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/cutout-jazz) | approximate | jp002/S010-cutout-jazz | render_pass | 紙の切断面、ジャズの楽曲・音響同期 |
| [halftone-comic](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/halftone-comic) | approximate | reel003/S002-halftone-comic, jp001/S003-comic-light | render_pass | 網点の濃度、版ずれ、アニメ作画 |
| [paper-desk-dossier](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/paper-desk-dossier) | approximate | reel003/S003-paper-dossier | deferred | 資料写真、紙物性、長い紙面上のカメラ |
| [risograph](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/risograph) | approximate | jp004/S017-risograph | render_pass | 乗算合成、インクの質感 |
| [dunhuang-mural](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/dunhuang-mural) | approximate | jp008/S038-mineral-mural | render_pass | JP008実装と限界: 鉱物色風の配色、装飾帯と花。特定史料・宗教画の再現ではない |
| [guochao-festive](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/guochao-festive) | approximate | jp008/S039-festive-print | render_pass | JP008実装と限界: 赤金・対称装飾・印章風図形。版材の質感なし |
| [ink-wash](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/ink-wash) | approximate | jp007/S033-ink-wash | render_pass | 墨の毛細管拡散、筆触、紙質 |
| [lacquer-screen](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/lacquer-screen) | approximate | jp008/S040-lacquer-screen | render_pass | JP008実装と限界: 6面の暗色屏風風図形と金線、螺鈿風の色。動的折面・反射なし |
| [shadow-puppet](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/shadow-puppet) | approximate | jp006/S030-shadow-puppet | render_pass | 実際の透過、透かし、棒と関節の連動 |
| [silhouette-papercut](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/silhouette-papercut) | approximate | jp004/S018-papercut | render_pass | 層間視差、12fps統一、切り紙の質感 |
| [tabletop-miniature](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/tabletop-miniature) | approximate | jp006/S026-tabletop-miniature | deferred | Blenderの実物照明・被写界深度・材料 |
| [archival-pan-zoom](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/archival-pan-zoom) | approximate | jp006/S027-archival | render_pass | 実資料による検証、紙・写真粒状感、叙事 |
| [visual-investigation](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/visual-investigation) | approximate | jp005/S022-investigation | render_pass | 同期する時刻・出典・3D線画 |
| [crt-terminal](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/crt-terminal) | approximate | jp002/S006-crt-terminal | render_pass | 残光・画面曲率・発光 |
| [fui-hud](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/fui-hud) | approximate | jp005/S023-fui-hud | render_pass | 読数・機構・信号の拡張と連動 |
| [pastel-ui](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/pastel-ui) | approximate | jp003/S013-pastel-ui | render_pass | 一貫した意味色、UI内部の操作・柔らかい材質 |
| [neon-step-print](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/neon-step-print) | approximate | jp007/S032-neon-step | render_pass | 時間方向の残像合成と人物演技 |
| [scratched-type](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/scratched-type) | approximate | jp005/S025-scratched-title | render_pass | 文字骨格を刮く描画、粒状・音響 |
| [symmetry-pastel](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/symmetry-pastel) | approximate | jp004/S019-symmetry-pastel | render_pass | 複数章の配色変化、甩鏡との接続 |
| [synthwave-outrun](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/synthwave-outrun) | approximate | jp003/S015-synthwave | render_pass | 動く格子、クローム文字、VHS・曲 |
| [bouncy-flat-2d](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/bouncy-flat-2d) | approximate | jp005/S021-bouncy-flat | render_pass | キャラの感情・道具との連動・演技 |
| [pixel-16bit](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/pixel-16bit) | approximate | reel003/S005-pixel-16bit, jp001/S005-retro-game-jp | render_pass | 全画面の低解像度レンダー、色数制限、転換 |
| [dark-studio-3d](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/dark-studio-3d) | extension_required | — | deferred | 実3D材質・反射・接触影・焦点。Blender等の別レンダー経路 |
| [deep-space-explainer](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/deep-space-explainer) | approximate | jp007/S031-deep-space | render_pass | 物理モデル、連続視点、物理的な光線経路 |
| [monumental-scifi](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/monumental-scifi) | approximate | jp004/S020-monumental-scifi | render_pass | 奥行き霧・実照明・実3D |
| [product-keynote](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/product-keynote) | approximate | jp006/S029-product-keynote | render_pass | 実製品素材・光沢・被写界深度 |
| [walk-in-world](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/walk-in-world) | extension_required | — | render_pass | 連続3D視点・同一投影・世界内の転換。シェーダ等の別経路 |
| [bubble-chart-story](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/bubble-chart-story) | approximate | jp005/S024-bubble-chart | render_pass | 実データ駆動・軸の定量整合・注釈 |
| [clockwork-map](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/clockwork-map) | approximate | jp007/S034-clockwork | render_pass | 組み上げ機構と機械の連動・立体地図 |
| [editorial-data](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/editorial-data) | approximate | reel003/S004-editorial-data, jp001/S001-security-editorial | render_pass | 実測データ・編集レビュー |
| [isotype](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/isotype) | approximate | jp003/S011-isotype | render_pass | 別の数量・比較条件・凡例の検証 |
| [map-explainer](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/map-explainer) | approximate | jp006/S028-map-explainer | render_pass | 標高・縮尺・地形データ・地形照明 |
| [brutalist-meme](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/brutalist-meme) | approximate | jp003/S014-brutalist-meme | deferred | 素材文脈・音楽全体との同期 |
| [swiss-grid-type](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/swiss-grid-type) | approximate | jp002/S008-swiss-grid | render_pass | 組版精度・書体・文字の動的関係 |
| [y2k-chrome](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/y2k-chrome) | approximate | jp007/S035-y2k-chrome | render_pass | 反射・液体変形・実質感 |

原典の描画技法を優先し、S系近似量産は停止。原典音響、日本語化、一般化、残4件は未完・保留。
