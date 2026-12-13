# OpenVideo — 内蔵美術レンダラー利用ガイド
2026-12-13 / ASCENSION
原典 [OpenVideoHarness](https://github.com/ZLHad/OpenVideoHarness) の固定コミット `2f27ff28897ed1be7f2c7578f64f20c2599082ce` から39種類のサンプル描画コードを無改変で同梱（MIT・出典保持）。95原典ファイルのGit blob照合および全39スタイルの1080p/30fps生成・デコード・フレーム変化検証が各パックのCIで成功。原典MP4の転載ではない。水彩画では生成映像を既存ORPHEUS stageへ合成する実証も成功。
## 利用方法
Node.js 22、npm ci、FFmpeg/ffprobe、Remotion対応Chromium、日本語等のフォントが必要。WebGLはCLIがswangleを指定する。リポジトリルートで:
```sh
npm ci --ignore-scripts --no-audit --no-fund
node scripts/render_openvideo.mjs watercolor-pastoral
node scripts/render_openvideo.mjs walk-in-world
```
生成物: public/openvideo/<slug>.mp4、out/openvideo/<slug>-manifest.json。生成されたassetsを既存素材マニフェストへID衝突を確認して追加する。stageのmediaレイヤーにassetを指定し、尺・配置を脚本に合わせる。既存のprepare_stageとverify_stageで検査する。自動コンパイル時のレンダラー呼出機能は未実装。
例（5秒の水彩画、stageレイヤー）:
```json
{"id":"watercolor-bg","type":"media","asset":"ovh-watercolor-pastoral","from":0,"to":150,"x":0,"y":0,"width":1920,"height":1080,"fit":"fill","media":{"start":0,"end":5}}
```
実際の脚本では既存stage仕様を優先し、音声・字幕・キャラクターを別レイヤーで合成。原典コードを直接改変するより、派生版を別ファイルに保存し、出典・変更差分・ライセンスを保持する。
## スタイル一覧
| slug | 美術 | 描画 | 秒 | 検証 |
|---|---|---|---:|---|
| watercolor-pastoral | 水彩画 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185) |
| blueprint | 設計図 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185) |
| dark-math | 数学解説 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185) |
| cutout-jazz | 切り紙ジャズ | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185) |
| halftone-comic | 網点漫画 | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185) |
| ink-wash | 水墨画 | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185) |
| risograph | リソグラフ | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49101292185) |
| chalkboard | 黒板手描き | canvas2d | 10 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| gold-line-dark | 金線描画 | canvas2d | 9 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| whiteboard | ホワイトボード | canvas2d | 10 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| era-media-relay | 時代別画材 | canvas2d | 9 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| guochao-festive | 伝統版画 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| dunhuang-mural | 敦煌壁画 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| lacquer-screen | 漆金屏風 | canvas2d | 8 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| pixel-16bit | 16bitゲーム | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| crt-terminal | CRT端末 | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49102443410) |
| iso-anatomy | 等軸投影・機構分解 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| shadow-puppet | 影絵人形 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| silhouette-papercut | 切り絵 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| archival-pan-zoom | 資料写真・パンとズーム | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| visual-investigation | 調査・証拠の可視化 | canvas2d | 8 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| fui-hud | 未来型HUD | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| pastel-ui | パステルUI | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| neon-step-print | ネオン・残像印刷 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49103428895) |
| scratched-type | 傷・削り文字 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| symmetry-pastel | 対称構図・パステル | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| synthwave-outrun | 80年代風ネオン | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| bouncy-flat-2d | 弾むフラットアニメ | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| deep-space-explainer | 宇宙科学解説 | webgl | 9 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| monumental-scifi | 巨大構造物SF | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| product-keynote | 製品発表・立体描画 | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| bubble-chart-story | バブルチャート | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| clockwork-map | 機械仕掛け地図 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49105602258) |
| editorial-data | 雑誌風データ解説 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49106679101) |
| isotype | ピクトグラム統計 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49106679101) |
| map-explainer | 地形・地図解説 | canvas2d | 8 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49106679101) |
| swiss-grid-type | スイス式組版 | canvas2d | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49106679101) |
| y2k-chrome | メタリック美術 | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49106679101) |
| walk-in-world | 3D空間移動 | webgl | 5 | [PASS](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49106679101) |
## 保留・限界
残4件は画像依存2件（brutalist-meme / paper-desk-dossier）、Blender依存2件（tabletop-miniature / dark-studio-3d）。追加は保留。原典サンプルの生成成功は自由な脚本・データでの再利用可能性や完全な画面一致を保証しない。原典音響、日本語化、縦版、全スタイルのstage合成、パラメータ化は未完。原典ソースは[ライセンス](../vendor/openvideo/LICENSE)と[出典台帳](../vendor/openvideo/UPSTREAM.json)に従う。
[全43件の状態台帳](../research/ascension/openvideo-status.v1.json) / [実装レジストリ](../src/openvideo_registry.json) / [初回実証](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49100099162)。
