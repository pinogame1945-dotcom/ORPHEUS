# 正午までに、餅を届けろ！　ランサムウェア事件簿

2026年12月13日制作。個人の日本語解説動画。7章、154台詞、9分46.600秒。作品の時刻と実際の再生位置は別。舞台の餅屋は架空で、実在企業の被害とは区別する。

- [制作脚本](dialogue.txt) の各行は、話者と演技、画面のキー、台詞の順。a はずんだもん、b は四国めたん。縦線の後は読み指定。[収録後の読み修正](retakes.json) はゼロ始まりの台詞番号で対応する。[概要欄原稿](description.txt) に音声・立ち絵のクレジットと一次資料を収録。
- 基点は main の 660c8a4fedfb3d77f1bf436ac866f34dd7dfc372。公式エンジンの prepare、cast_acting、compileStage、prepare_stage、stagePortraitKey、graphAt、trackVolume、字幕出力、verify_stage を使用。ASCENSION の図記号と ascension_list_item を再利用。
- 画面合成はこの作品に必要なレイヤーだけを描く専用の film.py と FFmpeg。Remotionとの全機能互換はない。標準の scripts/prepare_cast.py と異なり portraits.py は提供された固定版PSDを直接読み、既存の apply_state を適用する。ほかのPSDには対応しない。書体は Noto CJK と DejaVu。表示用の本文と発音が異なる場合は本文を正とする。
- [本収録](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49087005994) と [追録](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49088140882) は固定ダイジェストの VOICEVOX 0.26.2。生成物は連結済み台詞音声と時間情報のみ。Actions の保持期間は2日。二つの実行をまとめた再生成用の matrix は納品後向けで未実行。branchの脚本か読み指定の更新で動く。
- 収録時の出力を out/ に、追録分を pickup/ に展開。冒頭の素材ZIPは cast/ずんだもん立ち絵素材.zip と cast/四国めたん立ち絵素材.zip に置く。shop.png は本編用の生成背景。SHA-256 は 7f1e4c1c4e375cc2c1fc7987e0f0ee5738ef938c4683093910ad4edfab818e6b。public/shop.png に置く。原画・音声・生成キャッシュをGit管理しない。
- 新しい作業ディレクトリで Node 22以降、Python 3.12、NumPy、Pillow、FFmpeg（librsvg、libx264、AAC）、ffprobe、Debian系の fonts-noto-cjk と fonts-dejavu-core を使い、ルートで `bash productions/noon/render.sh`。本編は out/stage.mp4。QA結果は out/stage-quality.json と out/audit.json。render.sh は実行した各工程を再構成した手順。既存のブロックを流用すると変更が反映されないため、再生成は空の出力先で行う。
- 実測は H.264 1920×1080 30fps、17,598フレーム、AAC 48kHz 2ch。映像・音声とも586.600秒。verify_stage は errors 0 / warnings 0。全台詞で原稿・字幕・台詞音源と完成音の時刻を照合し、各台詞の中央フレームを目視。全語の発音や全フレームの美観は自動判定していない。

## 制作メモ

1. 台帳が戻る時点と配達先が変わる時点のずれを、最初と最後の同じ黄色いメモで示す。店の絵を保持しつつ、実例と統計だけは画面を明け渡す。架空の店で侵入経路を断定しない。
2. 字幕は意味の切れ目を67件調整し、描画時に実測して箱幅を合わせた。禁則だけでは「確認で／きた」などが通る。共通スキーマに本文と独立した改行ヒントを加え、助詞や短い残行を候補として報告したい。
3. 「放って」「金」「開いちゃう」の5台詞を追録。次回は難読語を音声とともに一覧にし、読み修正から口・字幕・映像の更新対象まで追跡する。
4. パスを外した資料に線が残る問題を修正。資料と接続先をセットにし、素材の差し替え時に古い座標を警告できるとよい。実際の画面で確認する余地は残す。
5. 字幕・音声などの構造検査は合成後の見切れを保証しない。本作の154画面からの抽出では FFmpeg の長い select 式を12項ずつ括弧で束ねた。長尺レビュー用に分割抽出とフレーム番号の照合を共通化したい。
