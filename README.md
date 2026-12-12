# ORPHEUS v0.5.3 — From Knowledge to Narrative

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

## v0.5 音声エンジン評価
通常の demo は従来どおり VOICEVOX のみ。別 workflow **ORPHEUS AquesTalk evaluation** は評価実験用で、workflowファイル変更時または手動起動のみ実行。公式 AquesTalk1 Linux 2.0.1 評価版を一時領域に取得し、SDK本体・キーはGitや成果物に含めない。評価版の発音制限（ナ行・マ行がヌになる）は解除しない。継続運用は適切な利用条件を確認する。

話者 a/b のほか narrator(f1), mob_male(m1), mob_female(f2) を追加。AquesTalkのシーンにはかな音声記号列 reading を明示する（漢字自動変換は未実装）。任意の speakerName で字幕上の役名を指定。cast:[] で主要人物を非表示、cast:["a","b"] で表示。省略時は a/b の発言で両名を表示、ナレーション・モブでは非表示。episodes/voice-eval.json は冒頭3シーンにゆっくり音声を加えた実証用、元の demo.json は維持。公式マニュアル: https://www.a-quest.com/archive/manual/aqtk1_lnx_man.pdf 。ローカルでは AQUESTALK_LIB64 に正規入手したSDKの lib64 を指定して npm run prepareVideo -- episodes/voice-eval.json を実行する（先に同じエピソードで立ち絵を生成）。

### SDK取得エラー (v0.5.1)
公式ページの通常のリンク参照元を指定してダウンロードを試行する。HTTP 403などで取得できない場合は停止する。ローカルで公式ページ https://www.a-quest.com/download.html から入手した AquesTalk1 Linux 評価版ZIPを使用するには、`AQUESTALK_EVAL_ZIP=/path/to/aqtk1_lnx_201.zip AQUESTALK_LIB64=/path/to/private/lib64 python3 scripts/setup_aquestalk_eval.py` を実行する。ZIPやSDKは公開リポジトリに追加しない。CIではSDK取得と3声種のスモークテストを重い依存導入・立ち絵生成より前に実施する。

### v0.5.2: 添付された評価版での実機検証
AquesTalk1 Linux 2.0.1 の実ZIP SHA-256: `6d73623a1ddbe1d617945560fe77e6ad6b3e1b27f9ab0eb7731b882dc77b3c7f`。x86-64 Linuxで f1/m1/f2 の実際のデモ台詞についてWAV生成（8kHz/16bit/mono）および24kHz変換を確認。SDKの公開・再配布禁止に従いリポジトリには保存しない。GitHub-hosted runnerからの公式取得は403が継続しているため、評価workflowは手動起動のみに変更し、不要な失敗を防ぐ。現状の確実な実行経路はローカルの正規ZIPを使用する方法。通常のVOICEVOX workflowは変更しない。

```sh
export AQUESTALK_LIB64="$PWD/assets-local/aqtk1_lnx/lib64"
AQUESTALK_EVAL_ZIP=/path/to/aqtk1_lnx_201.zip python3 scripts/setup_aquestalk_eval.py
python3 scripts/check_aquestalk_eval.py
# 完全な動画生成（VOICEVOX、Remotion等の前提環境を用意）
.venv/bin/python scripts/prepare_cast.py episodes/voice-eval.json
npm run prepareVideo -- episodes/voice-eval.json
npm run render
npm run verify
```

### v0.5.3: 非公開素材保管庫との接続
`pinogame1945-dotcom/ORPHEUS-ASSETS` (Private) の main 直下に正規取得済み `aqtk1_lnx_201.zip` を配置する。ORPHEUS の Actions secret `ORPHEUS_ASSETS_TOKEN` に、素材保管庫のみ Contents read 権限を与えた fine-grained PAT を登録する。評価workflowは main からの手動起動のみ。GitHub APIのraw responseを一時領域に取得し、既存のSHA-256検査を実施する。ZIPは展開直後に削除し、SDKは成果物アップロード前および終了時に削除する。トークンは取得ステップだけに渡す。通常のVOICEVOX workflowに変更なし。

### 評価CIの起動条件
手動起動に加え、main の評価ワークフロー定義自体の変更時にも評価CIを自動実行する。通常のコード変更や外部PRでは起動しない。
