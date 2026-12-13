# OpenVideo 内部統合 スタイルパック02
原典固定コミット: 2f27ff28897ed1be7f2c7578f64f20c2599082ce
パック01の7スタイルはCI全成功: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185
原典コードを9スタイル追加、合計16スタイル・原典由来46ファイル。手描き補助ライブラリ hand.js も無改変同梱。レジストリは原典tokensの尺と4拍を保持し、既存の5秒版を含めて個別のフレーム数でレンダーする。元動画の転載ではない。

| 追加スタイル | 描画方式 | 原典秒数 |
|---|---|---:|
| chalkboard / 黒板手描き | canvas2d | 10 |
| gold-line-dark / 金線描画 | canvas2d | 9 |
| whiteboard / ホワイトボード | canvas2d | 10 |
| era-media-relay / 時代別画材 | canvas2d | 9 |
| guochao-festive / 伝統版画 | canvas2d | 5 |
| dunhuang-mural / 敦煌壁画 | canvas2d | 5 |
| lacquer-screen / 漆金屏風 | canvas2d | 8 |
| pixel-16bit / 16bitゲーム | canvas2d | 5 |
| crt-terminal / CRT端末 | webgl | 5 |

実行例: `node scripts/render_openvideo.mjs chalkboard`。
CI: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410。
9個の追加スタイルの生成はCIによる検証対象であり、登録・同梱は映像生成成功を意味しない。旧7個については更新した共通レンダラーでも回帰を実施。オリジナルの音響・任意脚本へのパラメータ化・日本語化・縦版・完全な見た目の一致は未検証／未導入。残27スタイル。mainと既存stageは未変更。
