# ASCENSION 美術再棚卸し v1
2026-12-13 / research/ascension-phase2

原典43件のうち35件に直接対応する試作あり（81.4%）。40試作＝35対応＋3派生＋2独自。完全再現0、近似35、未着手5、要機能拡張3。全40試作はCIレンダー成功。原典との並列目視・全STYLE.mdの精読・音響比較は未実施のため暫定評価。完了判定は保留する。

原典: [43スタイル一覧](https://github.com/ZLHad/OpenVideoHarness/blob/main/styles/README.md) (blob d88b4f45340acb8ea34ba74cf16a2e24a12088cf)。各試作の実コード、行番号、CI、根拠は [機械可読台帳](style-audit.v1.json)。未着手8件は個別STYLE.mdも確認した。拡張必要は中核を満たすには新しい投影・3D・外部レンダー経路が必要との設計判断であり、既存の動画素材機能で外部生成素材を利用することを否定しない。

| 原典 | 状態 | 試作 | 不足・次の作業 |
|---|---|---|---|
| [blueprint](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/blueprint) | 近似 | reel003/S001-blueprint | 寸法線と部品寸法の連動、詳細な工学図 |
| [chalkboard](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/chalkboard) | 近似 | jp002/S007-chalkboard | 粉チョークの筆圧、消去跡 |
| [dark-math](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/dark-math) | 近似 | jp004/S016-dark-math | 数式の変形と同期、音響・比較評価 |
| [era-media-relay](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/era-media-relay) | 未着手 | — | 同一対象の時代別描画、音色交代。CRT・ドット・線画を接続する |
| [gold-line-dark](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/gold-line-dark) | 近似 | jp003/S012-gold-line | 連続した描線、光の減衰・余韻 |
| [iso-anatomy](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/iso-anatomy) | 要機能拡張 | — | 正交投影・部品姿勢・遮蔽順・モデル連動読数 |
| [whiteboard](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/whiteboard) | 近似 | jp002/S009-whiteboard | 手書きの不均一さ、連続した板上の移動 |
| [watercolor-pastoral](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/watercolor-pastoral) | 未着手 | — | 水彩素材と層別の風。湿潤拡散は別途 |
| [cutout-jazz](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/cutout-jazz) | 近似 | jp002/S010-cutout-jazz | 紙の切断面、ジャズの楽曲・音響同期 |
| [halftone-comic](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/halftone-comic) | 近似 | reel003/S002-halftone-comic / jp001/S003-comic-light | 網点の濃度、版ずれ、アニメ作画 |
| [paper-desk-dossier](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/paper-desk-dossier) | 近似 | reel003/S003-paper-dossier | 資料写真、紙物性、長い紙面上のカメラ |
| [risograph](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/risograph) | 近似 | jp004/S017-risograph | 乗算合成、インクの質感 |
| [dunhuang-mural](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/dunhuang-mural) | 未着手 | — | 鉱物色・線描・飾り帯の軌道、文化資料の確認 |
| [guochao-festive](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/guochao-festive) | 未着手 | — | 対称構成・版ずれ・伝統模様と拍同期 |
| [ink-wash](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/ink-wash) | 近似 | jp007/S033-ink-wash | 墨の毛細管拡散、筆触、紙質 |
| [lacquer-screen](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/lacquer-screen) | 未着手 | — | 折面の投影・折面上の筆跡・螺鈿の反射 |
| [shadow-puppet](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/shadow-puppet) | 近似 | jp006/S030-shadow-puppet | 実際の透過、透かし、棒と関節の連動 |
| [silhouette-papercut](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/silhouette-papercut) | 近似 | jp004/S018-papercut | 層間視差、12fps統一、切り紙の質感 |
| [tabletop-miniature](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/tabletop-miniature) | 近似 | jp006/S026-tabletop-miniature | Blenderの実物照明・被写界深度・材料 |
| [archival-pan-zoom](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/archival-pan-zoom) | 近似 | jp006/S027-archival | 実資料による検証、紙・写真粒状感、叙事 |
| [visual-investigation](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/visual-investigation) | 近似 | jp005/S022-investigation | 同期する時刻・出典・3D線画 |
| [crt-terminal](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/crt-terminal) | 近似 | jp002/S006-crt-terminal | 残光・画面曲率・発光 |
| [fui-hud](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/fui-hud) | 近似 | jp005/S023-fui-hud | 読数・機構・信号の拡張と連動 |
| [pastel-ui](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/pastel-ui) | 近似 | jp003/S013-pastel-ui | 一貫した意味色、UI内部の操作・柔らかい材質 |
| [neon-step-print](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/neon-step-print) | 近似 | jp007/S032-neon-step | 時間方向の残像合成と人物演技 |
| [scratched-type](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/scratched-type) | 近似 | jp005/S025-scratched-title | 文字骨格を刮く描画、粒状・音響 |
| [symmetry-pastel](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/symmetry-pastel) | 近似 | jp004/S019-symmetry-pastel | 複数章の配色変化、甩鏡との接続 |
| [synthwave-outrun](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/synthwave-outrun) | 近似 | jp003/S015-synthwave | 動く格子、クローム文字、VHS・曲 |
| [bouncy-flat-2d](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/bouncy-flat-2d) | 近似 | jp005/S021-bouncy-flat | キャラの感情・道具との連動・演技 |
| [pixel-16bit](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/pixel-16bit) | 近似 | reel003/S005-pixel-16bit / jp001/S005-retro-game-jp | 全画面の低解像度レンダー、色数制限、転換 |
| [dark-studio-3d](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/dark-studio-3d) | 要機能拡張 | — | 実3D材質・反射・接触影・焦点。Blender等の別レンダー経路 |
| [deep-space-explainer](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/deep-space-explainer) | 近似 | jp007/S031-deep-space | 物理モデル、連続視点、物理的な光線経路 |
| [monumental-scifi](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/monumental-scifi) | 近似 | jp004/S020-monumental-scifi | 奥行き霧・実照明・実3D |
| [product-keynote](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/product-keynote) | 近似 | jp006/S029-product-keynote | 実製品素材・光沢・被写界深度 |
| [walk-in-world](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/walk-in-world) | 要機能拡張 | — | 連続3D視点・同一投影・世界内の転換。シェーダ等の別経路 |
| [bubble-chart-story](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/bubble-chart-story) | 近似 | jp005/S024-bubble-chart | 実データ駆動・軸の定量整合・注釈 |
| [clockwork-map](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/clockwork-map) | 近似 | jp007/S034-clockwork | 組み上げ機構と機械の連動・立体地図 |
| [editorial-data](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/editorial-data) | 近似 | reel003/S004-editorial-data / jp001/S001-security-editorial | 実測データ・編集レビュー |
| [isotype](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/isotype) | 近似 | jp003/S011-isotype | 別の数量・比較条件・凡例の検証 |
| [map-explainer](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/map-explainer) | 近似 | jp006/S028-map-explainer | 標高・縮尺・地形データ・地形照明 |
| [brutalist-meme](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/brutalist-meme) | 近似 | jp003/S014-brutalist-meme | 素材文脈・音楽全体との同期 |
| [swiss-grid-type](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/swiss-grid-type) | 近似 | jp002/S008-swiss-grid | 組版精度・書体・文字の動的関係 |
| [y2k-chrome](https://github.com/ZLHad/OpenVideoHarness/tree/main/styles/y2k-chrome) | 近似 | jp007/S035-y2k-chrome | 反射・液体変形・実質感 |

## 次の研究
- 008: 未着手5件を優先（era-media-relay, watercolor-pastoral, dunhuang-mural, guochao-festive, lacquer-screen）。近似・素材利用を明記。
- 技術研究: iso-anatomy, dark-studio-3d, walk-in-world の3件について、投影・遮蔽・外部レンダー・合成の成立を確認。必要なら独立した3D実証を行う。
- P1: visual-investigation, pixel-16bit, bubble-chart-story, map-explainer の改善。既存近似35件のうち、特に用途上の正確性や表現の核に影響するものを優先。
- 独自追加: jp001/S002-documentary-clean, jp001/S004-horror-lowkey。原典カバー率には加算しない。
- 次はVideo Shotcraft 124件を同じ基準で再棚卸し。美術台帳と演出台帳は分離。
