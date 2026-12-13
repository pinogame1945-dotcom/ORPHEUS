# ASCENSION 日本語実戦パック008
2026-12-13 / research/ascension-phase2
再棚卸しの未着手29項目から15件を専用試作化。短編追加なし。基本構造検査15/15、2472フレーム、145モーショントラック。CIで回帰、native compile、全フレーム状態、MP4・フレーム数・音声・デコードを検証。正式な生成成功まで台帳v1の検証済み件数は変更しない。
Run: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49098323879

| 原典 | 試作ID | 実装と限界 |
|---|---|---|
| aurora-bloom-bg-flip | A098-aurora-bloom | 半透明の多層円、暗転、文章交代。真のぼけ・グラデーションではない |
| avatar-bracket-carousel | A099-avatar-bracket | 固定枠、距離依存の拡縮・透過、役割ラベル。素材は独自ピクトグラム |
| beat-step-list-theme-cycle | A100-beat-theme | 4テーマ、同じ開始フレームで色と文字とSEを変更。リスト全体の連続スクロール・実BGM同期なし |
| blur-slide | A101-soft-word-reveal | 語の上昇と透過を同一曲線で制御。動的ぼかしは未実装 |
| brand-ink-open | A102-brand-ink | 十字線・逐字圧印・副題・静止・退場。物理的な印刷質感なし |
| dataviz-landscape-open | A103-data-landscape | 10本の架空データ線、合流、ラベル、2Dカメラ。透視投影・真の景深なし |
| doc-park-left-pill-deal | A104-doc-park | 文書を残し三つの結論を出す。連動線あり、連続スクロール・音声逐語字幕なし |
| glass-pill-dictation-typing | A105-glass-input | 固定入力欄・逐字表示・光の減衰。実音声認識・backdrop blurなし |
| lead-word-zoom-assemble | A106-lead-word | 首語拡大から文章へ。実測基線・文字幅なし |
| neon-triple-marquee | A107-neon-marquee | 三行反向スクロールと点灯。輪郭グロー・継ぎ目の完全連続性は未検証 |
| era-media-relay | S036-era-media | 同じ鳥図形、4種の画材風表示。実筆触・木版・画材転換・時代別音色なし |
| watercolor-pastoral | S037-watercolor-field | 淡色の層と風の位相差、粒状風図形。水彩の湿潤拡散なし |
| dunhuang-mural | S038-mineral-mural | 鉱物色風の配色、装飾帯と花。特定史料・宗教画の再現ではない |
| guochao-festive | S039-festive-print | 赤金・対称装飾・印章風図形。版材の質感なし |
| lacquer-screen | S040-lacquer-screen | 6面の暗色屏風風図形と金線、螺鈿風の色。動的折面・反射なし |

参照元: Video Shotcraft の上記10個の個別仕様書、および美術監査で参照した OpenVideoHarness の5個の STYLE.md。原典素材は転載しない。いずれも高忠実度の再現ではなく専用近似試作。
成果物: JAPANESE-REEL-008.mp4 / STYLE-REEL-008.mp4 / 個別15本。main・既存src・既存制作脚本に変更なし。
