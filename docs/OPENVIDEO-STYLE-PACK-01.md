# OpenVideo 内部統合 第2段階：スタイルパック01
原典固定コミット 2f27ff28897ed1be7f2c7578f64f20c2599082ce。水彩画の原典レンダー＋ORPHEUS合成は [実証CI](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49100099162) 全成功。
追加6種類のソースを無改変で同梱し、共通Remotion compositionと登録台帳を実装。原典由来25ファイルをUPSTREAM.jsonのGit blob SHAで検証する。元動画ファイルの転載ではない。

| スタイル | 描画 | フレーム | 状態 |
|---|---|---:|---|
| watercolor-pastoral / 水彩画 | canvas2d | 150 | 旧アダプターで実証成功・共通版再検証 |
| blueprint / 設計図 | canvas2d | 150 | コード同梱・CI検証対象 |
| dark-math / 数学解説 | canvas2d | 150 | コード同梱・CI検証対象 |
| cutout-jazz / 切り紙ジャズ | canvas2d | 150 | コード同梱・CI検証対象 |
| halftone-comic / 網点漫画 | webgl | 150 | コード同梱・CI検証対象 |
| ink-wash / 水墨画 | webgl | 150 | コード同梱・CI検証対象 |
| risograph / リソグラフ | webgl | 150 | コード同梱・CI検証対象 |

## 使い方
リポジトリのルートで `node scripts/render_openvideo.mjs ink-wash` を実行。登録されたスタイルのみ選択できる。出力は public/openvideo/<slug>.mp4 と out/openvideo/<slug>-manifest.json。asset manifestは既存stageのmedia素材として利用可能。音響はまだ原典から移植していない。原典のサンプル内容・文字をそのまま描画するため、日本語化・任意脚本のパラメータ化は別工程。フォント差とWebGLソフトウェア描画の互換性は検証対象。

CI: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185。7スタイル個別ジョブでソース同一性・npm test・1080p/30fps/150f・デコード・動きの存在を検査する。WebGLはswangleを使用。視覚品質の完全一致は別途目視。残36スタイル、長尺仕様に合わせたlib仕様、Three.js、Blenderは未統合。main・既存stageは変更しない。
