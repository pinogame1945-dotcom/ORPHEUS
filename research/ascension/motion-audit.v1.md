# ASCENSION 演出再棚卸し v1
2026-12-13 / research/ascension-phase2

原典124カード・試作107本。対応あり90件（72.6%）、未着手24、要機能拡張10、完全再現確認0。カード内の別技法は不足欄に記録し、対応ありを全技法完了と混同しない。対応試作107本、未割当0本。原典カタログと実コードの定義、選択した実装本体、既存研究記録を照合。全原典の個別仕様書を今回読み直したわけではなく、並列目視・音響比較も未実施。暫定評価。

[原典124カード](https://github.com/Vincentwei1021/video-shotcraft/blob/main/gallery/api/library.json) (blob 16aeea65f9708c1d12835b7f3a6f206ac89555d1) / [機械可読台帳](motion-audit.v1.json) / [美術43項目台帳](style-audit.v1.md)

| カテゴリ | 計 | 近似 | 未着手 | 要拡張 |
|---|---:|---:|---:|---:|
| effects | 15 | 12 | 3 | 0 |
| interaction | 11 | 9 | 2 | 0 |
| ui-entrance | 21 | 15 | 4 | 2 |
| camera | 10 | 6 | 0 | 4 |
| rhythm | 8 | 6 | 2 | 0 |
| data | 5 | 4 | 1 | 0 |
| typography | 22 | 17 | 5 | 0 |
| transition | 15 | 11 | 1 | 3 |
| opening | 11 | 8 | 2 | 1 |
| outro | 6 | 2 | 4 | 0 |

| 原典 | 状態 | 試作ID | 不足・次の作業 |
|---|---|---|---|
| [assemble-then-type-flyin](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/assemble-then-type-flyin.md) | 近似 | jp006/A078-assemble-type | 真の3D文字飛来、速度ブラー |
| [aurora-bloom-bg-flip](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/aurora-bloom-bg-flip.md) | 未着手 | — | 柔光ブロブ、暗転、文章切替の同期 |
| [autolayout-gap-dial](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/autolayout-gap-dial.md) | 近似 | jp002/A040-gap-dial | 実UIの再レイアウト |
| [avatar-bracket-carousel](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/avatar-bracket-carousel.md) | 未着手 | — | 固定照準内のアバター交代・距離依存の姿勢 |
| [basic-3d-scene](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/basic-3d-scene.md) | 要機能拡張 | — | 3Dワールドとカメラ姿勢の逆変換 |
| [beat-cut-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/beat-cut-moves.md) | 近似 | proof/beat-cut | 原典との映像・拍比較 |
| [beat-step-list-theme-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/beat-step-list-theme-cycle.md) | 未着手 | — | 固定スロット、リスト、背景色の同拍連動 |
| [before-after-slider-scrub](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/before-after-slider-scrub.md) | 近似 | jp001/J007-comparison | 任意画像・動画への動的マスク |
| [bezier-source-converge-merge](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/bezier-source-converge-merge.md) | 近似 | proof/bezier-converge | 原典との動き比較 |
| [blur-slide](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/blur-slide.md) | 未着手 | — | 単語単位の移動・透過・動的ブラー |
| [bottom-push-stack-wipe](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/bottom-push-stack-wipe.md) | 近似 | reel003/A021-bottom-push | 素材差替え・カット境界検証 |
| [brace-expand](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/brace-expand.md) | 近似 | jp003/A048-brace-expand | 連続クリップ |
| [brand-frame-snap](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/brand-frame-snap.md) | 近似 | reel003/A022-brand-frame | 原典の質感・音響 |
| [brand-ink-open](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/brand-ink-open.md) | 未着手 | — | 十字線描画、字標圧印、逐字副題 |
| [canvas-materialize-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/canvas-materialize-moves.md) | 近似 | reel003/A023-diagram-cascade | panel-to-canvas：表の行をカードへ変形 |
| [card-flip-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/card-flip-reveal.md) | 近似 | reel003/A025-card-flip | 3D回転と裏面 |
| [card-flock-tumble](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/card-flock-tumble.md) | 要機能拡張 | — | 3Dカード群、連続軌道・煙リング |
| [card-stack](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/card-stack.md) | 近似 | proof/card-stack | 原典との映像比較 |
| [carousel-3d](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/carousel-3d.md) | 要機能拡張 | — | 環状公転、前後遮蔽、正立面 |
| [chart-live-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/chart-live-moves.md) | 近似 | reel002/A009-unit-dot-swarm / jp002/A047-oscilloscope / jp001/J008-unit-dots | axis-rescale-shock：軸再スケール、実データ |
| [chip-grid-single-select-blackout](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/chip-grid-single-select-blackout.md) | 近似 | reel003/A024-chip-select | 選択の文脈と視覚比較 |
| [circle-match-iris](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/circle-match-iris.md) | 近似 | jp003/A054-circle-match | 動的アイリスマスク |
| [cloner-depth-echo](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/cloner-depth-echo.md) | 近似 | jp002/A014-cloner-depth | 真の3D・遮蔽 |
| [collab-cursor-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/collab-cursor-moves.md) | 近似 | jp003/A053-collab-cursors | タイピングと群演の完全同期 |
| [countdown-arc-scatter](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/countdown-arc-scatter.md) | 近似 | jp003/A057-countdown-arc | 文字の連続マスク・原典比較 |
| [crane-rise-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/crane-rise-reveal.md) | 近似 | jp006/A079-crane-rise | 各行の見切れ連動・実3D |
| [crash-zoom-punch](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/crash-zoom-punch.md) | 近似 | proof/crash-rebound / proof/crash-impact | モーションブラー、視覚比較 |
| [cursor-flyover](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/cursor-flyover.md) | 近似 | jp005/A075-cursor-flyover | 原典カメラの軌道比較 |
| [dataviz-landscape-open](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/dataviz-landscape-open.md) | 未着手 | — | 流線の地景、識別ラベル、連続カメラ |
| [deck-deal-flyin](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/deck-deal-flyin.md) | 近似 | jp003/A058-deck-deal | 3D姿勢・影の調整 |
| [depth-layer-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/depth-layer-moves.md) | 近似 | proof/multiplane | 奥行き・素材差替え検証 |
| [doc-park-left-pill-deal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/doc-park-left-pill-deal.md) | 未着手 | — | 文書左寄せ、右側のピル、字幕連動 |
| [document-typewriter-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/document-typewriter-reveal.md) | 近似 | jp006/A080-document-write | 単一カーソル、実文字幅、マスク |
| [draw-svg-trace](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/draw-svg-trace.md) | 近似 | reel002/A019-svg-trace / jp001/J009-trace | 任意SVG曲線・筆圧 |
| [element-body-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/element-body-moves.md) | 近似 | reel003/A031-contact-shadow | 実照明とソフトシャドウ |
| [flying-words](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/flying-words.md) | 近似 | jp003/A049-flying-words | 完全ループ・深度 |
| [fracture](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/fracture.md) | 近似 | jp004/A063-fracture | 実画像の分割・動的マスク |
| [fui-hud-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/fui-hud-moves.md) | 近似 | reel003/A029-reticle-lock | 実対象との接続・音響 |
| [gauge-readout-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/gauge-readout-moves.md) | 近似 | reel003/A026-gauge-selftest | tape-scroll-fixed-pointer：定針・流れる目盛 |
| [glass-pill-dictation-typing](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/glass-pill-dictation-typing.md) | 未着手 | — | 固定入力欄、光退色、逐字表示 |
| [glitch-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/glitch-cycle.md) | 近似 | reel003/A030-glitch-cycle | 実画像変位・原典比較 |
| [glow-flyline-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/glow-flyline-moves.md) | 近似 | jp002/A046-flyline | glow-orb-ambient、orb-flyline-relay |
| [gradient-transition](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/gradient-transition.md) | 近似 | jp007/A092-color-atmosphere | 線形／放射／円錐グラデーション補間 |
| [gradient-word-sweep](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/gradient-word-sweep.md) | 近似 | jp006/A081-gradient-charge | 連続マスク・グロー |
| [grain-dissolve](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/grain-dissolve.md) | 近似 | jp007/A093-grain-dissolve | 文字画素のノイズ変位 |
| [graze-face-tour](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/graze-face-tour.md) | 要機能拡張 | — | 3D面上の低空カメラと文字落下 |
| [hashtag-to-pill-materialize](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/hashtag-to-pill-materialize.md) | 近似 | jp002/A043-tag-materialize | 実文字幅連動 |
| [icon-field-colorize](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/icon-field-colorize.md) | 近似 | reel002/A008-icon-field-colorize | 素材差替えと意味色 |
| [icon-performance-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/icon-performance-moves.md) | 近似 | reel003/A027-attention-bounce | カメラ・影の厳密な同期 |
| [impact-feedback](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/impact-feedback.md) | 近似 | jp004/A015-anime-impact / jp004/A060-hit-counter / jp001/J010-comic-impact | 画面フィルタ、原典のヒット停止 |
| [integration-hub-map](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/integration-hub-map.md) | 近似 | jp003/A059-integration-hub | 3D反転・実データ |
| [lead-word-zoom-assemble](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/lead-word-zoom-assemble.md) | 未着手 | — | 先頭語の拡大・基線固定・語の組立 |
| [letterspace-materialize](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/letterspace-materialize.md) | 近似 | jp006/A082-letterspace-draw | 任意文字骨格抽出 |
| [light-play-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/light-play-moves.md) | 近似 | jp004/A065-spotlight-title | sheen：表面を走る光沢 |
| [line-carry-transition](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/line-carry-transition.md) | 近似 | reel002/A007-line-carry | 別場面での再利用 |
| [list-reveal](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/list-reveal.md) | 近似 | reel002/A013-list-reveal / jp001/J002-list | 任意項目・尺への適応 |
| [list-stack-press](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/list-stack-press.md) | 近似 | reel003/A028-list-stack-press | 実テキスト寸法 |
| [logo-shrink-wordmark-lockup](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/logo-shrink-wordmark-lockup.md) | 近似 | jp005/A073-logo-lockup | ロゴ素材差替え |
| [magician-card-flourish](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/magician-card-flourish.md) | 近似 | jp007/A096-magician-card | 3D回転・光沢 |
| [marker-underline-title](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/marker-underline-title.md) | 近似 | reel002/A006-marker-underline / jp001/J001-marker | 文字幅連動・質感 |
| [mosaic-reframe](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/mosaic-reframe.md) | 近似 | reel003/A032-mosaic-reframe | 実映像のマスク |
| [neon-frame-forerun](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/neon-frame-forerun.md) | 近似 | jp006/A083-neon-frame | 3D落下・照明 |
| [neon-frame-orbit-drop](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/neon-frame-orbit-drop.md) | 要機能拡張 | — | 枠描画・カメラ周回・同時3D落下 |
| [neon-triple-marquee](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/neon-triple-marquee.md) | 未着手 | — | 三行反向ループ・順次点灯 |
| [orbit-ring-title-open](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/orbit-ring-title-open.md) | 近似 | jp002/A042-orbit-ring | 可変Z順・奥行き |
| [outline-word-fill](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/outline-word-fill.md) | 未着手 | — | 輪郭文字から塗り文字への切替 |
| [outro-group-photo-launch](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/outro-group-photo-launch.md) | 未着手 | — | 素材群の集合・字標・カメラ |
| [overhead-camera-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/overhead-camera-moves.md) | 近似 | jp006/A084-tabletop-tilt | overhead-tabletop-drop、真の俯仰投影 |
| [page-turn-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/page-turn-transitions.md) | 近似 | jp002/A041-barn-door | 原典全形式・折面投影 |
| [page-waterfall-wall](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/page-waterfall-wall.md) | 近似 | jp006/A085-waterfall-wall | 無限ループ、3D、実画面素材 |
| [panel-grid-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/panel-grid-moves.md) | 近似 | jp002/A016-comic-panels | 斜めマスク・異なる机位・全画面化 |
| [paper-title-card](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/paper-title-card.md) | 近似 | reel003/A033-paper-title | 紙の物性・原典比較 |
| [picker-carousel-feature-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/picker-carousel-feature-cycle.md) | 未着手 | — | 中央固定の選択枠、距離依存表現 |
| [pill-chip-slot-cycle-handled](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/pill-chip-slot-cycle-handled.md) | 未着手 | — | 文字実測でピル幅と前後の語が連動 |
| [pill-slot-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/pill-slot-cycle.md) | 近似 | jp007/A094-pill-slot | 動的クリップと実測幅 |
| [print-texture-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/print-texture-transitions.md) | 要機能拡張 | — | ink-bleed-reveal：墨の浸透境界 |
| [product-card-progressive-assemble](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/product-card-progressive-assemble.md) | 未着手 | — | 商品欄を段階構築・価格訂正・強調 |
| [quad-split-parallel-scenes](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/quad-split-parallel-scenes.md) | 近似 | jp003/A056-quad-split | 各区画の独立シーン演技 |
| [radial-ripple-phone-chips](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/radial-ripple-phone-chips.md) | 近似 | jp005/A070-radial-phone | 画面スクロール・材質 |
| [radial-wave](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/radial-wave.md) | 近似 | reel002/A012-radial-wave | 原典比較 |
| [research-card-stack-scroll](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/research-card-stack-scroll.md) | 未着手 | — | 論文カードの連続積層・奥行きブラー |
| [rhythm-interrupt-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/rhythm-interrupt-moves.md) | 近似 | reel003/A020-jump-cut / jp001/J003-jump-cut | 実映像での読みやすさ |
| [riso-print-hits](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/riso-print-hits.md) | 近似 | jp004/A066-riso-impact | 乗算合成とインク |
| [row-embed](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/row-embed.md) | 近似 | jp006/A086-row-embed | 3D傾き・実画面の切片 |
| [sakuga-timing-shift](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/sakuga-timing-shift.md) | 近似 | reel002/A017-sakuga-timing | 実アニメ作画との接続 |
| [scan-bracket-sweep](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/scan-bracket-sweep.md) | 未着手 | — | 静止資料上の反復走査と照準 |
| [scanline-annotate-focus](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/scanline-annotate-focus.md) | 近似 | reel002/A011-scanline-annotate / jp001/J006-scan | 走査光と実素材の連動 |
| [scanline-assemble-flyin](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/scanline-assemble-flyin.md) | 近似 | jp004/A068-scanline-assemble | 完全な走査位置一致 |
| [scroll-brake-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/scroll-brake-moves.md) | 未着手 | — | 長いスクロールの減速と照準ロック |
| [segmented-thumb-hero](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/segmented-thumb-hero.md) | 近似 | jp005/A069-segmented-thumb | 実UIの状態連動 |
| [shot-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/shot-transitions.md) | 近似 | reel003/A039-flash-cut / jp007/A088-whip-pan | mask-wipe：画面内窓への移行、実モーションブラー |
| [slam-entrance-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/slam-entrance-moves.md) | 近似 | reel003/A036-score-slam / jp004/A061-perspective-snap / jp004/A062-impact-propagation | 真の3D姿勢・動的ブラー |
| [space-camera-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/space-camera-moves.md) | 近似 | jp006/A087-exploded-view | drone-dive-landing、実3D |
| [speed-ramp-freeze](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/speed-ramp-freeze.md) | 近似 | jp004/A064-speed-ramp-freeze | 動画自体の時間リマップ |
| [spotlight-hero-card](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/spotlight-hero-card.md) | 近似 | jp005/A076-spotlight-card | 実照明・影 |
| [spotlight-sweep-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/effects/spotlight-sweep-moves.md) | 未着手 | — | 3種類の移動光・局所点灯 |
| [steep-tilt-glide](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/steep-tilt-glide.md) | 要機能拡張 | — | 大角度の3Dページ・文字落下・速度残像 |
| [stroke-segment-build](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/stroke-segment-build.md) | 近似 | reel003/A038-stroke-build | 任意パス・原典比較 |
| [tear-streak-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/tear-streak-transitions.md) | 近似 | jp004/A067-tear-streak | 実画面のスライス |
| [tension-camera-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/tension-camera-moves.md) | 近似 | reel003/A035-pull-back | bullet-time：停止中の周回 |
| [terminal-3d](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/terminal-3d.md) | 要機能拡張 | — | 空間に配置した端末間を飛ぶカメラ |
| [text-as-mask](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/opening/text-as-mask.md) | 要機能拡張 | — | 文字形状による映像クリップ・巨大ズーム |
| [text-column-converge](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/text-column-converge.md) | 近似 | jp003/A050-text-converge | 文字実測とマスク |
| [theme-switch-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/theme-switch-moves.md) | 近似 | jp005/A072-theme-sweep | palette-ripple、連続斜めマスク |
| [timeline-travel](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/timeline-travel.md) | 近似 | reel003/A037-timeline-travel | 実日付・尺連動 |
| [title-demote-to-label](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/title-demote-to-label.md) | 近似 | reel003/A034-title-demote / jp001/J004-title-demote | 実文字レイアウト |
| [trailer-grammar-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/rhythm/trailer-grammar-moves.md) | 未着手 | — | 9f×3の前置速剪＋暗転の専用試作 |
| [transition-hidden-cut](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/transition-hidden-cut.md) | 近似 | jp007/A089-occlusion-cut / jp007/A090-versus-slam / jp007/A091-light-leak | 実ブラー・ソフトエッジ |
| [transition-travel](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/transition-travel.md) | 要機能拡張 | — | 文字内部を通る映像転換 |
| [type-and-filter](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/type-and-filter.md) | 近似 | jp003/A052-type-filter | 実検索状態と入力内容 |
| [type-assembly-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/type-assembly-moves.md) | 近似 | jp005/A077-text-on-path | split-text-stagger、letterform-drift-assembly（専用検証） |
| [type-entrance-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/type-entrance-moves.md) | 近似 | jp007/A097-letter-drop | 原典の重力感・着地比較 |
| [type-rhythm-sync](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/type-rhythm-sync.md) | 近似 | jp007/A095-beat-type | karaoke-fill-sync、可変字重、音声単語時刻 |
| [typewriter-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/typewriter-moves.md) | 近似 | reel002/A018-error-retype / jp001/J005-retype | 実測文字幅 |
| [ui-strip-away-outro](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/ui-strip-away-outro.md) | 未着手 | — | 周辺UIから中心ボタンへ収束・字標化 |
| [ui-to-brand-morph](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/outro/ui-to-brand-morph.md) | 未着手 | — | 図形反転、入力欄からロゴへの変形 |
| [value-stagger-gradient](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/value-stagger-gradient.md) | 近似 | jp002/A044-value-stagger | 連続グラデーション |
| [vertical-word-roll-blur-cycle](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/vertical-word-roll-blur-cycle.md) | 近似 | jp003/A051-word-roll | 動的ブラーとクリップ |
| [voice-waveform-live](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/voice-waveform-live.md) | 近似 | jp005/A074-voice-waveform | 実録音解析・波形同期 |
| [wall-reveal-moves](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/wall-reveal-moves.md) | 近似 | jp002/A045-bento-light-up | wireframe-draw-on |
| [white-flash-logo-simplify-cut](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/white-flash-logo-simplify-cut.md) | 未着手 | — | 金属風ロゴから平面版への白閃 |
| [wipe-transitions](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/wipe-transitions.md) | 近似 | jp003/A055-blinds-slice | 原典全形式、真の折面・マスク |
| [word-relay-filmstrip](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/word-relay-filmstrip.md) | 近似 | jp005/A071-word-relay | 実素材と連続ループ |
| [word-relay-geometry](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/word-relay-geometry.md) | 未着手 | — | 3語それぞれの幾何演出を引き継ぐ |

## 未割当試作（カバー率に加算しない）
なし

## 次の優先順位
1. JP008以降: 未着手24カードと美術5件。現行エンジンでの近似も明記。
2. 複合カードの未検証技法: axis-rescale-shock、panel-to-canvas、tape-scroll-fixed-pointer、sheen、karaoke-fill-sync、bullet-time、drone-dive 等。
3. 基盤: 動的マスク・合成、動的ブラー・時間リマップ、3D空間・投影・遮蔽。外部レンダーと既存動画素材経路も評価。
4. パラメータ化・通常脚本からの呼出と視覚品質の検証。CI通過のみで完全再現としない。
