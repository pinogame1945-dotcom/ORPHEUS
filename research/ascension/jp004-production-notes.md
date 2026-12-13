# ASCENSION 日本語実戦パック004
2026-12-13 / v0.19.1 / main 基点 73f0568fa5316e69e65812f445a4b60163552a9e

前回 run 49085161864: 17本の生成・映像検査成功。今回 scripts/ascension_jp004.mjs (d8d55958c17830bb5d38373a473cf7ad11531fda) / workflow (5afaa0c6d3d32559d703ac31f68b1158007ebdb0)。
現行コンパイラと graphAt による16/16 PASS、3010フレーム、60744レイヤー状態、8873パス状態。音声・実MP4・視認性はCIと目視確認待ち。main・src/は変更なし。
Run: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49085603370

## 演出
参照: https://github.com/Vincentwei1021/video-shotcraft
- A015 anime-impact / A060 hit-counter: effects/impact-feedback.md。逆色の独自図形と3フレーム、局所停止。グローバル反転フィルタや全体時間停止は未再現。
- A061 perspective-snap / A062 impact-propagation: effects/slam-entrance-moves.md。2D変形、波と距離に応じた遅延。実3D透視なし。
- A063 fracture: opening/fracture.md。25独立図形、合体後タイトル、散開。任意画像の分割・3Dなし。
- A064 speed-ramp-freeze: rhythm/speed-ramp-freeze.md。キーフレームによる移動停止と描線注釈。動画の時間リマップなし。
- A065 spotlight-title: effects/light-play-moves.md および effects/spotlight-sweep-moves.md。文字単位の明度近似、動的マスクなし。
- A066 riso-impact: effects/riso-print-hits.md。色版の位置ずれ近似、乗算合成なし。
- A067 tear-streak: transition/tear-streak-transitions.md。独立横帯とタイトル。任意映像の帯別切断ではない。
- A068 scanline-assemble: effects/scanline-assemble-flyin.md。走査線と順次組立の近似。

## 美術
参照: https://github.com/ZLHad/OpenVideoHarness
S016 dark-math / S017 risograph / S018 silhouette-papercut / S019 symmetry-pastel / S020 monumental-scifi の STYLE.md を参照。独自図形による近似で、紙の物性、照明・本格3Dや元音楽を再現していない。

## 短編 P001『最後の信号』
架空の月面基地を舞台にした22秒の独自日本語インタータイトル短編。音声台詞なし、コード生成したオリジナル音楽と効果音。
0–2.4秒: 月面・通信途絶、2.4–5.1秒: タイトル、5.1–9秒: 基地、9–13秒: 信号検出、13–16秒: 電力を送信へ、16–20秒: 地球へ到達、20–22秒: 応答。
参考作品の素材・音楽は転載せず、既存ピクトグラム・図形・パス・キーフレーム・音声機能を使用。原典との完全な一致ではなく、演出の語彙を増やすための独自試作。
