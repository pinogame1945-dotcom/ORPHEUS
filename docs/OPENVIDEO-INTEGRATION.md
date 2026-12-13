# OpenVideo 内部統合 — 水彩画実証

ORPHEUSの内部にOpenVideoHarnessの原典コードを同梱。上流コミット: 2f27ff28897ed1be7f2c7578f64f20c2599082ce。ソース12ファイルとMIT LICENSEを含む（12ファイルはLICENSEを含めた合計）。UPSTREAM.jsonに全Git blob SHAと移設パスを記録。外部リポジトリから実行時にソースを取得しない。原典の水彩画、共通Canvas2D・WebGL補助ライブラリ、tokens、eventsを無改変で保存。HyperFrames本体は導入せず、既存Remotionの別compositionが原典のsetup/renderAtを駆動する。原典の音響レンダラー・Blender・Three.js・残42スタイル・制作脚本の自動ルーティングは未導入。フォントはUbuntu代替のため原典と完全一致を保証しない。

## 実行
```sh
npm ci
mkdir -p public/openvideo-proof out/openvideo-proof
npx --no-install remotion render src/openvideo.jsx OpenVideoWatercolor public/openvideo-proof/watercolor.mp4 --concurrency=1 --codec=h264 --crf=18
node scripts/openvideo_proof.mjs
npx --no-install remotion render src/stage.jsx ORPHEUSStage out/openvideo-proof/COMPOSITE.mp4 --props=out/openvideo-proof/stage.json --concurrency=2
```

原典Canvas描画→MP4→登録済みmediaレイヤー→既存のstageに日本語表示を重ねる。別レンダラーから生成した映像を取り込むのではなく、同一リポジトリ内の原典コードをRemotionで実行する。独立した描画compositionを経由する二段レンダリング。音声なしの実証で、完成した日本語スタイルではない。

CI: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49100099162。原典blob一致はGitHubの再取得で 12/12 確認。CIで回帰試験、原典レンダー、合成、フレーム数、デコード、フレームの変化を検査する。目視比較は別途。main・既存stage rendererは未変更。

## 展開
水彩画が成功したら他のCanvas2Dスタイルから選んで依存関係を確定・同梱し、スタイル登録と日本語トークンを分離する。WebGL・Three.js、Blenderは別の実証を行う。Blender側のGPLコードはMIT扱いで混ぜず、ライセンスと個別素材の権利を確認する。
