# OpenVideo 内部統合 スタイルパック05
原典固定コミット 2f27ff28897ed1be7f2c7578f64f20c2599082ce。パック04の9スタイルも全生成検証成功（run 49105602258）。累積33件生成成功、今回6件追加。39スタイル・95原典由来ファイル・6780フレーム（226秒）。
| 追加スタイル | 描画方式 | 秒数 |
|---|---|---:|
| editorial-data | Canvas2D | 5 |
| isotype | Canvas2D | 5 |
| map-explainer | Canvas2D | 8 |
| swiss-grid-type | Canvas2D | 5 |
| y2k-chrome | WebGL | 5 |
| walk-in-world | WebGL | 5 |

原典コードとtokensを無改変で同梱。walk-in-worldはGLSLシェーダーによる空間描画で、Three.jsやBlenderを必要としない。任意の3D空間を作る汎用機能ではない。実行例: `node scripts/render_openvideo.mjs walk-in-world`。
CI: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49106679101。追加6件のレンダー結果は未確定。

## 残り4件の実際の依存関係
- brutalist-meme: swatch.js が events.json と assets/gallery-crop.jpg を参照。画像ファイルの取得を試したが現在のGitHubテキスト取得経路では取得できなかった。画像のGit blobを保持したまま取り込む手段を別途検証する。
- paper-desk-dossier: photo-half-dome.jpg, photo-merced-river.jpg の2点が必須。原典STYLE.mdは双方のCarleton E. Watkins撮影写真を米国議会図書館由来・パブリックドメインと記録。実ファイルの取得と同一性確認が必要。
- tabletop-miniature / dark-studio-3d: swatch.py, 共通blender_render.py はGPL-3.0-or-later。Blenderランタイム・フォント・レンダリング設定を含め別実証が必要。MITと混同せず、対応するライセンス全文を保持する。
音響移植、日本語化、任意脚本への適用、原典との画面一致検証は未完。main・既存stageは未変更。
