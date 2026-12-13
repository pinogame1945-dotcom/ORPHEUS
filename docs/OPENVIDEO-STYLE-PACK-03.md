# OpenVideo 内部統合 スタイルパック03
原典固定コミット 2f27ff28897ed1be7f2c7578f64f20c2599082ce。パック01（7件）および02（9件）の全生成検証成功を確認。追加8件、合計24スタイル、64原典由来ファイル、4320フレーム（144秒）。原典のソースを無改変で同梱し、既存アダプターとスタイル台帳で実行する。
| 追加スタイル | 秒数 |
|---|---:|
| iso-anatomy | 5 |
| shadow-puppet | 5 |
| silhouette-papercut | 5 |
| archival-pan-zoom | 5 |
| visual-investigation | 8 |
| fui-hud | 5 |
| pastel-ui | 5 |
| neon-step-print | 5 |

iso-anatomyは原典のCanvas2D上の独自3D投影・遮蔽順処理を利用。ORPHEUS全体に汎用3D機能を追加したわけではない。
paper-desk-dossierは画像依存を確認したので今回対象外。画像の取り込み・権利・依存解決を別途検証。残19スタイル。
実行例: `node scripts/render_openvideo.mjs iso-anatomy`。
CI: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895。追加8件のレンダー検証は未確定。原典のサンプルのままの映像で、自由な脚本への適用、原典音響、フォント完全一致、目視比較は未完。main・既存stageは未変更。
