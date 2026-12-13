# ASCENSION 演出再棚卸し v1
2026-12-13 / JP008までの検証更新

原典124カード、専用近似対応100件（80.6%）、未着手14、要機能拡張10、完全再現確認0。試作117本、全CI生成成功。個別技法の完全再現や全原典との比較は未実施。[機械可読台帳](motion-audit.v1.json)。

| カテゴリ | 計 | 近似 | 未着手 | 要拡張 |
|---|---:|---:|---:|---:|
| effects | 15 | 13 | 2 | 0 |
| interaction | 11 | 10 | 1 | 0 |
| ui-entrance | 21 | 17 | 2 | 2 |
| camera | 10 | 6 | 0 | 4 |
| rhythm | 8 | 7 | 1 | 0 |
| data | 5 | 4 | 1 | 0 |
| typography | 22 | 19 | 3 | 0 |
| transition | 15 | 11 | 1 | 3 |
| opening | 11 | 10 | 0 | 1 |
| outro | 6 | 3 | 3 | 0 |

| 原典 | 状態 | 試作ID | 不足・次の作業 |
|---|---|---|---|
| [assemble-then-type-flyin](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/assemble-then-type-flyin.md) | approximate | jp006/A078-assemble-type | 真の3D文字飛来、速度ブラー |
| [aurora-bloom-bg-flip](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/aurora-bloom-bg-flip.md) | approximate | jp008/A098-aurora-bloom | JP008実装と限界: 半透明の多層円、暗転、文章交代。真のぼけ・グラデーションではない |
| [autolayout-gap-dial](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/autolayout-gap-dial.md) | approximate | jp002/A040-gap-dial | 実UIの再レイアウト |
| [avatar-bracket-carousel](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/avatar-bracket-carousel.md) | approximate | jp008/A099-avatar-bracket | JP008実装と限界: 固定枠、距離依存の拡縮・透過、役割ラベル。素材は独自ピクトグラム |
| [basic-3d-scene](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/basic-3d-scene.md) | extension_required | — | 3Dワールドとカメラ姿勢の逆変換 |
| [beat-cut-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/beat-cut-moves.md) | approximate | proof/beat-cut | 原典との映像・拍比較 |
| [beat-step-list-theme-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/beat-step-list-theme-cycle.md) | approximate | jp008/A100-beat-theme | JP008実装と限界: 4テーマ、同じ開始フレームで色と文字とSEを変更。リスト全体の連続スクロール・実BGM同期なし |
| [before-after-slider-scrub](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/before-after-slider-scrub.md) | approximate | jp001/J007-comparison | 任意画像・動画への動的マスク |
| [bezier-source-converge-merge](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/bezier-source-converge-merge.md) | approximate | proof/bezier-converge | 原典との動き比較 |
| [blur-slide](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/blur-slide.md) | approximate | jp008/A101-soft-word-reveal | JP008実装と限界: 語の上昇と透過を同一曲線で制御。動的ぼかしは未実装 |
| [bottom-push-stack-wipe](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/bottom-push-stack-wipe.md) | approximate | reel003/A021-bottom-push | 素材差替え・カット境界検証 |
| [brace-expand](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/brace-expand.md) | approximate | jp003/A048-brace-expand | 連続クリップ |
| [brand-frame-snap](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/brand-frame-snap.md) | approximate | reel003/A022-brand-frame | 原典の質感・音響 |
| [brand-ink-open](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/brand-ink-open.md) | approximate | jp008/A102-brand-ink | JP008実装と限界: 十字線・逐字圧印・副題・静止・退場。物理的な印刷質感なし |
| [canvas-materialize-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/canvas-materialize-moves.md) | approximate | reel003/A023-diagram-cascade | panel-to-canvas：表の行をカードへ変形 |
| [card-flip-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/card-flip-reveal.md) | approximate | reel003/A025-card-flip | 3D回転と裏面 |
| [card-flock-tumble](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/card-flock-tumble.md) | extension_required | — | 3Dカード群、連続軌道・煙リング |
| [card-stack](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/card-stack.md) | approximate | proof/card-stack | 原典との映像比較 |
| [carousel-3d](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/carousel-3d.md) | extension_required | — | 環状公転、前後遮蔽、正立面 |
| [chart-live-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/chart-live-moves.md) | approximate | reel002/A009-unit-dot-swarm, jp002/A047-oscilloscope, jp001/J008-unit-dots | axis-rescale-shock：軸再スケール、実データ |
| [chip-grid-single-select-blackout](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/chip-grid-single-select-blackout.md) | approximate | reel003/A024-chip-select | 選択の文脈と視覚比較 |
| [circle-match-iris](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/circle-match-iris.md) | approximate | jp003/A054-circle-match | 動的アイリスマスク |
| [cloner-depth-echo](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/cloner-depth-echo.md) | approximate | jp002/A014-cloner-depth | 真の3D・遮蔽 |
| [collab-cursor-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/collab-cursor-moves.md) | approximate | jp003/A053-collab-cursors | タイピングと群演の完全同期 |
| [countdown-arc-scatter](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/countdown-arc-scatter.md) | approximate | jp003/A057-countdown-arc | 文字の連続マスク・原典比較 |
| [crane-rise-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/crane-rise-reveal.md) | approximate | jp006/A079-crane-rise | 各行の見切れ連動・実3D |
| [crash-zoom-punch](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/crash-zoom-punch.md) | approximate | proof/crash-rebound, proof/crash-impact | モーションブラー、視覚比較 |
| [cursor-flyover](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/cursor-flyover.md) | approximate | jp005/A075-cursor-flyover | 原典カメラの軌道比較 |
| [dataviz-landscape-open](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/dataviz-landscape-open.md) | approximate | jp008/A103-data-landscape | JP008実装と限界: 10本の架空データ線、合流、ラベル、2Dカメラ。透視投影・真の景深なし |
| [deck-deal-flyin](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/deck-deal-flyin.md) | approximate | jp003/A058-deck-deal | 3D姿勢・影の調整 |
| [depth-layer-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/depth-layer-moves.md) | approximate | proof/multiplane | 奥行き・素材差替え検証 |
| [doc-park-left-pill-deal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/doc-park-left-pill-deal.md) | approximate | jp008/A104-doc-park | JP008実装と限界: 文書を残し三つの結論を出す。連動線あり、連続スクロール・音声逐語字幕なし |
| [document-typewriter-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/document-typewriter-reveal.md) | approximate | jp006/A080-document-write | 単一カーソル、実文字幅、マスク |
| [draw-svg-trace](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/draw-svg-trace.md) | approximate | reel002/A019-svg-trace, jp001/J009-trace | 任意SVG曲線・筆圧 |
| [element-body-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/element-body-moves.md) | approximate | reel003/A031-contact-shadow | 実照明とソフトシャドウ |
| [flying-words](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/flying-words.md) | approximate | jp003/A049-flying-words | 完全ループ・深度 |
| [fracture](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/fracture.md) | approximate | jp004/A063-fracture | 実画像の分割・動的マスク |
| [fui-hud-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/fui-hud-moves.md) | approximate | reel003/A029-reticle-lock | 実対象との接続・音響 |
| [gauge-readout-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/gauge-readout-moves.md) | approximate | reel003/A026-gauge-selftest | tape-scroll-fixed-pointer：定針・流れる目盛 |
| [glass-pill-dictation-typing](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/glass-pill-dictation-typing.md) | approximate | jp008/A105-glass-input | JP008実装と限界: 固定入力欄・逐字表示・光の減衰。実音声認識・backdrop blurなし |
| [glitch-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/glitch-cycle.md) | approximate | reel003/A030-glitch-cycle | 実画像変位・原典比較 |
| [glow-flyline-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/glow-flyline-moves.md) | approximate | jp002/A046-flyline | glow-orb-ambient、orb-flyline-relay |
| [gradient-transition](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/gradient-transition.md) | approximate | jp007/A092-color-atmosphere | 線形／放射／円錐グラデーション補間 |
| [gradient-word-sweep](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/gradient-word-sweep.md) | approximate | jp006/A081-gradient-charge | 連続マスク・グロー |
| [grain-dissolve](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/grain-dissolve.md) | approximate | jp007/A093-grain-dissolve | 文字画素のノイズ変位 |
| [graze-face-tour](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/graze-face-tour.md) | extension_required | — | 3D面上の低空カメラと文字落下 |
| [hashtag-to-pill-materialize](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/hashtag-to-pill-materialize.md) | approximate | jp002/A043-tag-materialize | 実文字幅連動 |
| [icon-field-colorize](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/icon-field-colorize.md) | approximate | reel002/A008-icon-field-colorize | 素材差替えと意味色 |
| [icon-performance-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/icon-performance-moves.md) | approximate | reel003/A027-attention-bounce | カメラ・影の厳密な同期 |
| [impact-feedback](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/impact-feedback.md) | approximate | jp004/A015-anime-impact, jp004/A060-hit-counter, jp001/J010-comic-impact | 画面フィルタ、原典のヒット停止 |
| [integration-hub-map](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/integration-hub-map.md) | approximate | jp003/A059-integration-hub | 3D反転・実データ |
| [lead-word-zoom-assemble](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/lead-word-zoom-assemble.md) | approximate | jp008/A106-lead-word | JP008実装と限界: 首語拡大から文章へ。実測基線・文字幅なし |
| [letterspace-materialize](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/letterspace-materialize.md) | approximate | jp006/A082-letterspace-draw | 任意文字骨格抽出 |
| [light-play-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/light-play-moves.md) | approximate | jp004/A065-spotlight-title | sheen：表面を走る光沢 |
| [line-carry-transition](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/line-carry-transition.md) | approximate | reel002/A007-line-carry | 別場面での再利用 |
| [list-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/list-reveal.md) | approximate | reel002/A013-list-reveal, jp001/J002-list | 任意項目・尺への適応 |
| [list-stack-press](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/list-stack-press.md) | approximate | reel003/A028-list-stack-press | 実テキスト寸法 |
| [logo-shrink-wordmark-lockup](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/logo-shrink-wordmark-lockup.md) | approximate | jp005/A073-logo-lockup | ロゴ素材差替え |
| [magician-card-flourish](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/magician-card-flourish.md) | approximate | jp007/A096-magician-card | 3D回転・光沢 |
| [marker-underline-title](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/marker-underline-title.md) | approximate | reel002/A006-marker-underline, jp001/J001-marker | 文字幅連動・質感 |
| [mosaic-reframe](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/mosaic-reframe.md) | approximate | reel003/A032-mosaic-reframe | 実映像のマスク |
| [neon-frame-forerun](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/neon-frame-forerun.md) | approximate | jp006/A083-neon-frame | 3D落下・照明 |
| [neon-frame-orbit-drop](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/neon-frame-orbit-drop.md) | extension_required | — | 枠描画・カメラ周回・同時3D落下 |
| [neon-triple-marquee](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/neon-triple-marquee.md) | approximate | jp008/A107-neon-marquee | JP008実装と限界: 三行反向スクロールと点灯。輪郭グロー・継ぎ目の完全連続性は未検証 |
| [orbit-ring-title-open](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/orbit-ring-title-open.md) | approximate | jp002/A042-orbit-ring | 可変Z順・奥行き |
| [outline-word-fill](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/outline-word-fill.md) | not_started | — | 輪郭文字から塗り文字への切替 |
| [outro-group-photo-launch](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/outro-group-photo-launch.md) | not_started | — | 素材群の集合・字標・カメラ |
| [overhead-camera-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/overhead-camera-moves.md) | approximate | jp006/A084-tabletop-tilt | overhead-tabletop-drop、真の俯仰投影 |
| [page-turn-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/page-turn-transitions.md) | approximate | jp002/A041-barn-door | 原典全形式・折面投影 |
| [page-waterfall-wall](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/page-waterfall-wall.md) | approximate | jp006/A085-waterfall-wall | 無限ループ、3D、実画面素材 |
| [panel-grid-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/panel-grid-moves.md) | approximate | jp002/A016-comic-panels | 斜めマスク・異なる机位・全画面化 |
| [paper-title-card](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/paper-title-card.md) | approximate | reel003/A033-paper-title | 紙の物性・原典比較 |
| [picker-carousel-feature-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/picker-carousel-feature-cycle.md) | not_started | — | 中央固定の選択枠、距離依存表現 |
| [pill-chip-slot-cycle-handled](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/pill-chip-slot-cycle-handled.md) | not_started | — | 文字実測でピル幅と前後の語が連動 |
| [pill-slot-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/pill-slot-cycle.md) | approximate | jp007/A094-pill-slot | 動的クリップと実測幅 |
| [print-texture-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/print-texture-transitions.md) | extension_required | — | ink-bleed-reveal：墨の浸透境界 |
| [product-card-progressive-assemble](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/product-card-progressive-assemble.md) | not_started | — | 商品欄を段階構築・価格訂正・強調 |
| [quad-split-parallel-scenes](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/quad-split-parallel-scenes.md) | approximate | jp003/A056-quad-split | 各区画の独立シーン演技 |
| [radial-ripple-phone-chips](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/radial-ripple-phone-chips.md) | approximate | jp005/A070-radial-phone | 画面スクロール・材質 |
| [radial-wave](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/radial-wave.md) | approximate | reel002/A012-radial-wave | 原典比較 |
| [research-card-stack-scroll](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/research-card-stack-scroll.md) | not_started | — | 論文カードの連続積層・奥行きブラー |
| [rhythm-interrupt-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/rhythm-interrupt-moves.md) | approximate | reel003/A020-jump-cut, jp001/J003-jump-cut | 実映像での読みやすさ |
| [riso-print-hits](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/riso-print-hits.md) | approximate | jp004/A066-riso-impact | 乗算合成とインク |
| [row-embed](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/row-embed.md) | approximate | jp006/A086-row-embed | 3D傾き・実画面の切片 |
| [sakuga-timing-shift](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/sakuga-timing-shift.md) | approximate | reel002/A017-sakuga-timing | 実アニメ作画との接続 |
| [scan-bracket-sweep](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/scan-bracket-sweep.md) | not_started | — | 静止資料上の反復走査と照準 |
| [scanline-annotate-focus](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/scanline-annotate-focus.md) | approximate | reel002/A011-scanline-annotate, jp001/J006-scan | 走査光と実素材の連動 |
| [scanline-assemble-flyin](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/scanline-assemble-flyin.md) | approximate | jp004/A068-scanline-assemble | 完全な走査位置一致 |
| [scroll-brake-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/scroll-brake-moves.md) | not_started | — | 長いスクロールの減速と照準ロック |
| [segmented-thumb-hero](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/segmented-thumb-hero.md) | approximate | jp005/A069-segmented-thumb | 実UIの状態連動 |
| [shot-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/shot-transitions.md) | approximate | reel003/A039-flash-cut, jp007/A088-whip-pan | mask-wipe：画面内窓への移行、実モーションブラー |
| [slam-entrance-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/slam-entrance-moves.md) | approximate | reel003/A036-score-slam, jp004/A061-perspective-snap, jp004/A062-impact-propagation | 真の3D姿勢・動的ブラー |
| [space-camera-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/space-camera-moves.md) | approximate | jp006/A087-exploded-view | drone-dive-landing、実3D |
| [speed-ramp-freeze](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/speed-ramp-freeze.md) | approximate | jp004/A064-speed-ramp-freeze | 動画自体の時間リマップ |
| [spotlight-hero-card](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/spotlight-hero-card.md) | approximate | jp005/A076-spotlight-card | 実照明・影 |
| [spotlight-sweep-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/spotlight-sweep-moves.md) | not_started | — | 3種類の移動光・局所点灯 |
| [steep-tilt-glide](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/steep-tilt-glide.md) | extension_required | — | 大角度の3Dページ・文字落下・速度残像 |
| [stroke-segment-build](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/stroke-segment-build.md) | approximate | reel003/A038-stroke-build | 任意パス・原典比較 |
| [tear-streak-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/tear-streak-transitions.md) | approximate | jp004/A067-tear-streak | 実画面のスライス |
| [tension-camera-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/tension-camera-moves.md) | approximate | reel003/A035-pull-back | bullet-time：停止中の周回 |
| [terminal-3d](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/terminal-3d.md) | extension_required | — | 空間に配置した端末間を飛ぶカメラ |
| [text-as-mask](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/text-as-mask.md) | extension_required | — | 文字形状による映像クリップ・巨大ズーム |
| [text-column-converge](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/text-column-converge.md) | approximate | jp003/A050-text-converge | 文字実測とマスク |
| [theme-switch-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/theme-switch-moves.md) | approximate | jp005/A072-theme-sweep | palette-ripple、連続斜めマスク |
| [timeline-travel](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/timeline-travel.md) | approximate | reel003/A037-timeline-travel | 実日付・尺連動 |
| [title-demote-to-label](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/title-demote-to-label.md) | approximate | reel003/A034-title-demote, jp001/J004-title-demote | 実文字レイアウト |
| [trailer-grammar-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/trailer-grammar-moves.md) | not_started | — | 9f×3の前置速剪＋暗転の専用試作 |
| [transition-hidden-cut](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/transition-hidden-cut.md) | approximate | jp007/A089-occlusion-cut, jp007/A090-versus-slam, jp007/A091-light-leak | 実ブラー・ソフトエッジ |
| [transition-travel](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/transition-travel.md) | extension_required | — | 文字内部を通る映像転換 |
| [type-and-filter](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/type-and-filter.md) | approximate | jp003/A052-type-filter | 実検索状態と入力内容 |
| [type-assembly-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/type-assembly-moves.md) | approximate | jp005/A077-text-on-path | split-text-stagger、letterform-drift-assembly（専用検証） |
| [type-entrance-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/type-entrance-moves.md) | approximate | jp007/A097-letter-drop | 原典の重力感・着地比較 |
| [type-rhythm-sync](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/type-rhythm-sync.md) | approximate | jp007/A095-beat-type | karaoke-fill-sync、可変字重、音声単語時刻 |
| [typewriter-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/typewriter-moves.md) | approximate | reel002/A018-error-retype, jp001/J005-retype | 実測文字幅 |
| [ui-strip-away-outro](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/ui-strip-away-outro.md) | not_started | — | 周辺UIから中心ボタンへ収束・字標化 |
| [ui-to-brand-morph](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/ui-to-brand-morph.md) | not_started | — | 図形反転、入力欄からロゴへの変形 |
| [value-stagger-gradient](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/value-stagger-gradient.md) | approximate | jp002/A044-value-stagger | 連続グラデーション |
| [vertical-word-roll-blur-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/vertical-word-roll-blur-cycle.md) | approximate | jp003/A051-word-roll | 動的ブラーとクリップ |
| [voice-waveform-live](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/voice-waveform-live.md) | approximate | jp005/A074-voice-waveform | 実録音解析・波形同期 |
| [wall-reveal-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/wall-reveal-moves.md) | approximate | jp002/A045-bento-light-up | wireframe-draw-on |
| [white-flash-logo-simplify-cut](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/white-flash-logo-simplify-cut.md) | not_started | — | 金属風ロゴから平面版への白閃 |
| [wipe-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/wipe-transitions.md) | approximate | jp003/A055-blinds-slice | 原典全形式、真の折面・マスク |
| [word-relay-filmstrip](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/word-relay-filmstrip.md) | approximate | jp005/A071-word-relay | 実素材と連続ループ |
| [word-relay-geometry](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/word-relay-geometry.md) | not_started | — | 3語それぞれの幾何演出を引き継ぐ |

既存近似研究と原典美術レンダラーの内部統合は別系統。動的マスク・3D等を汎用化したという主張はしない。
