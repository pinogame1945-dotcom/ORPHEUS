# ASCENSION 日本語実戦パック006
2026-12-13 / research/ascension-phase2 / v0.19.1
005 run 49086952254 は既存回帰テスト、15試作の生成・映像検証に成功。006は独立した16試作。fixture構築16/16成功。native compileと全フレームのgraph検査はCIに委ねる（取得ツール呼出上限）。既存src/・main・制作脚本は変更しない。
Run: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49088106213
## 演出参照
Video Shotcraft: https://github.com/Vincentwei1021/video-shotcraft
- A078 effects/assemble-then-type-flyin: 骨格→文字の二段階構築。2D近似。
- A079 opening/crane-rise-reveal: データ行から全景への連続カメラ。
- A080 typography/document-typewriter-reveal: 文書の逐字記入と履歴追加。
- A081 typography/gradient-word-sweep: 文字単位の彩色、電光風の細線。連続マスクなし。
- A082 opening/letterspace-materialize: 独自単線字形「山」「川」の同時描画。任意フォントの骨格抽出なし。
- A083 ui-entrance/neon-frame-forerun: 両方向の枠描画、カード入場。真の3Dなし。
- A084 camera/overhead-camera-moves: 縦圧縮と回転による俯瞰近似。
- A085 ui-entrance/page-waterfall-wall: 3列逆方向の差速スクロール。有限尺、3D/無限循環ではない。
- A086 ui-entrance/row-embed: 5行の降下、接合線の描画とSE。005で取得できなかった原典は正しいパスで閲覧できた。
- A087 camera/space-camera-moves: 4枚の軸測風プレートを分離・合体。2D座標のみ。
## 美術参照
OpenVideoHarness: https://github.com/ZLHad/OpenVideoHarness
S026 tabletop-miniature、S027 archival-pan-zoom、S028 map-explainer、S029 product-keynote、S030 shadow-puppet のSTYLE.mdを閲覧。
独自の幾何学による2D近似。実写の史料、実地形・航路・地名、WebGLの製品材質、伝統的な影絵人形は使用しない。資料と地図は架空と明記。原典の素材・音楽を転載しない。
## P003『小さな灯台』
24秒、架空の港を舞台にしたドキュメンタリー風創作。絵葉書→航路図→夜の灯台→帰港→余韻。台詞音声なし、専用の合成音楽とSE。主題に合わせてカメラや図解を選ぶ。
## 成果物
JAPANESE-REEL-006.mp4 / STYLE-REEL-006.mp4 / LIGHTHOUSE.mp4 / 個別16本。映像生成・視認性はCIと目視で検査。005・006ともmainへの統合は未実施。
