# NOON-3　正午までに、餅を届けろ！

[台本](NOON-3.md)　|　[公開用説明文](description.txt)　|　[本収録](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49116367750)　|　[追録](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49117815022)

main の 9545bd568ff83f6a151fc0a36d2a11e78268956e を基点に制作。脚本の36場面・196台詞を維持し、数量の漢数字を算用数字に統一。session.json は収録台本、pickup.json は読みを直した5テイク。各台詞の演技は stage、音声は prosody と reading、発話後の余白は gap で指定する。original は0始まりの発話番号。音声と演技は別々に調整できる。

## 再生成

配布した制作データを新しいフォルダに展開してルートで実行。Gitブランチには音声や生成美術、元PSDを含めない。収録のActions成果物は2日保持で、配布データには本収録と追録のFLAC・タイムラインが入っている。本編を書き出す際に再収録する必要はない。

動作環境はLinux、Node.js 22以降、Python 3.12、Pillow 13、NumPy、SciPy、FFmpegとffprobe。FFmpegにはlibx264、librsvg、AACが必要。Debian系のfonts-noto-cjkとfonts-dejavu-coreを使う。空き容量は数GBを推奨。

    bash productions/noon3/build.sh

- 出力は delivery/NOON-3.mp4。制作データのキャラクター差分は本作の編集専用。差分を新規生成する場合は cast/ずんだもん立ち絵素材.zip と cast/四国めたん立ち絵素材.zip を用意し、portraits.py を実行。対応版はスクリプト内のSHA-256参照。
- 音声を再収録する場合のみ、2つのワークフローの各成果物を original と pickup に展開する。セリフ数や順番の変更後には固有の演出も直す。book.py は通読原稿から初回収録入力を作るための控え。
- take.mjs で ORPHEUS の表情・口形・まばたき・動き、パス、ばね、音量と字幕を算出。film.py と lens.py が実写風の小道具を含む店の場面と人物、info.py と lesson.py が図解を担当。style.py で字幕の改行と境界を制御。sound.py で音声を調整し音楽と効果音を合成する。join.sh で映像と音を統合、audit.py で完成ファイルを検査する。
- 4台詞ごとの映像を out/cuts にキャッシュする。修正時は該当ブロックのファイルだけを外す。時間や描画全体を変えた場合は新しい展開先から作る。join.sh の時刻補正は本作の30fps、タイムベース1/15360専用。
- チェック対象は本作固有の合成結果。汎用Remotionプロジェクトや全演出を解釈する汎用スクリプトには対応しない。ファイル名はプロジェクトのルートを基準に解決する。
