# ORPHEUS v0.4.0 — From Knowledge to Narrative

台本 JSON を、二人の掛け合い・字幕・アニメーション図解・レイヤー式立ち絵付きの MP4 に変換する技術実証。外部 AI や BGM はまだ不要。

GitHub Actions の **ORPHEUS video proof** を手動実行するか main に push する。成功時に ORPHEUS-demo artifact を取得できる。

ローカル: Node.js 22、FFmpeg/ffprobe、Noto Sans CJK JP、Docker、Remotion 対応 Chromium 環境。
```sh
docker run --rm -p 127.0.0.1:50021:50021 ghcr.io/voicevox/voicevox_engine:cpu-0.26.2
# 別ターミナル
npm install
npm test
python3 -m venv .venv
.venv/bin/pip install psd-tools==1.10.8
.venv/bin/python scripts/prepare_cast.py
npm run prepareVideo
npm run render
npm run verify
```
入力は episodes/demo.json、出力は out/demo.mp4。セリフ最大46文字、2行字幕、話者 a/b、固定5種類の図解。音声時間からフレーム単位でタイムラインを構築。1080p/30fps。検査は音声欠落・極端な無音、動画ストリーム、尺、字幕文字数、デコードの正常性。実際の字幕レイアウトや説明の正しさは目視確認が必要。v0.2では音声波形ベースの口パク、まばたき、発言者強調、5章の動的図解、進行表示、全シーンの確認用PNGを追加。台本と音声設定はv0.1から変更なし。BGM、汎用図解、AI 台本生成は次段階。依存関係はトップレベルのみ固定、lockfile 未生成。

音声クレジット: VOICEVOX:ずんだもん / VOICEVOX:四国めたん。動画内にも表示。v0.3では坂本アヒル氏の非公式配布立ち絵を使用する試験を追加。配布ZIPを実行時に取得し、公開ページ掲載のSHA-256を照合した後、PSDの保存済みプレビューを使わず、可視レイヤーを透明背景上で再合成してPNGに変換する。全面不透明の場合は明示的な背景レイヤーのみ除外して再試行する。素材本体はGitに格納しない。v0.2の独自SVGは比較用に保存。v0.4で坂本アヒル式の実レイヤー差分を使った口パク・まばたき・感情・腕ポーズ・動きに対応。音声利用規約: https://zunko.jp/con_ongen_kiyaku.html 。公開前に利用条件と内容を確認すること。

## 立ち絵取得
- ずんだもん: https://tachie.net/w/42HbZ2d4sf
- 四国めたん: https://tachie.net/w/4R0KurbGBy
- 利用規約: https://zunko.jp/guideline.html

直接取得ができない場合、配布元の規約を確認してZIPを手動ダウンロードし、ローカルの assets-local/a.zip と assets-local/b.zip に保存して prepare_cast.py を実行できる。異なるファイル・取得エラー時は停止し、代替イラストを出力しない。PSDレイヤー名一覧は cast-report.json に記録する。原素材PNG/PSD/ZIPは単体で配布しない。

### PSD透過処理 v0.3.2
psd-tools 1.10.8 の composite_pil は保存済みプレビューの透過情報により合成結果のアルファを省略する場合がある。レイヤーコンポジタから色とアルファを直接受け取りRGBAに変換する。RGBの実PSDを使う回帰テストを追加。全面不透明・完全透明は引き続きエラーとする。

## v0.4 キャラクター演技
各シーンの `stage` に `a` / `b` の演技指定を追加できる。省略時は normal / neutral / none。
- emotion: normal, happy, confused, surprised, angry, panic
- pose: neutral, point, think, raise, whisper
- motion: none, bounce, shake

例: `"stage": {"a": {"emotion": "surprised", "pose": "raise", "motion": "bounce"}}`

各キャラの実PSDで必要な組み合わせのみ合成する。目2種×口3種、キャラクター単位の共通クロップを使用。口は音声RMS、まばたきは決定的な周期、感情・腕はシーン指定で切り替える。音素単位のリップシンクや台本自動感情判定は未実装。検査では差分画像が実際に異なること、座標基準、全フレームの画像参照・ハッシュ、非話者の口閉じを確認。元の台本と音声設定は維持。
