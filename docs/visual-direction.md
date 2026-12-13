# VISUAL DIRECTION v0.19.1

Keep the logical 1920×1080 canvas and 30 fps. previewStage defaults to 1280×720; use --profile=draft for 960×540, --profile=review for 1600×900 or --profile=final for 1920×1080. diffPreview accepts the corresponding --mode values. Final render/verify remains 1080p. Existing numeric scales remain available.

## Framing
New opt-in layout presets: DIALOGUE_WAIST, DIALOGUE_BUST, EVIDENCE_WIDE (wide upper graphic, small cropped guides below), EXPLAIN_FULL, CHAPTER_CARD. Old layout geometry is unchanged. Actors accept framing: FULL_BODY, WAIST_UP, BUST_UP, SMALL_GUIDE. Crop uses prepared PSD dimensions when available; static actors without size metadata use a 0.58 ratio estimate. This is geometric framing, not anatomical detection. Explicit box defines the center and top of the crop. Full-body shadow:true draws a soft layered ellipse; enterFrames/exitFrames animate fade and vertical movement. Shadows are fixed to the floor, not the moving actor.

## Chapter card
Use layout CHAPTER_CARD, narrator, chapter:{number,title,kicker?,subtitle?,accent?}, normal dialogue (caption:CLEAR_ALL if not needed). Built-in dark panels, accent rule, separate title hierarchy and fade/slide. Duration follows the speech and gap; it does not automatically add silence.

## Captions
Both estimated JS and measured Python text paths avoid automatic forbidden line starts/ends where width allows. Prefer nearby punctuation/particle breaks when remaining text fits; explicit newlines are retained. This is heuristic, not full morphological analysis. Impossible narrow widths may still produce a QA warning or overflow rejection. All original text and per-glyph color are preserved.

## Boundaries
These engine additions do not change chapter01 V1 or previous demo scripts. Actual first-chapter editorial changes, graph redesign and material animation remain separate. Full render and manual visual review are needed to judge appearance.

## Editorial charts
Opt-in chart style:"editorial" uses a wider viewBox with larger labels. Each value can specify color. Bar revealFrames (0–180) animates the growth in sequence; exact data labels appear only when a bar has nearly finished, and final geometry uses the original value. Existing classic charts remain available; duplicate leading 出典： is removed in display. Use with EVIDENCE_WIDE or EXPLAIN_FULL.

## 制作時の画面設計ルール（2026-12-13 実作品レビュー反映）

**一画面一主役。背景・小物・図解・キャラクターを同時に主役にしない。** 豪華な背景や使用素材数は品質指標ではない。

| 場面の目的 | 基本構成 |
| --- | --- |
| 日常・会話・場所の紹介 | 風景背景を使い、意味が重複する小物は省く |
| 小物・概念・数値の説明 | 背景と干渉する場合は無地・低情報量の背景を選ぶ。説明カードで分離できる場合は既存の背景を維持 |
| 図解・グラフ・地図 | 説明カード内なら既存背景を維持。全画面の図解や背景と干渉する場合は無地も選択し、内容を大きく表示 |
| 驚き・ツッコミ | 表情を主役にした単独カット。相手の身体の見切れを避ける |
| 再現・動作 | 背景の遠近・接地面と動く素材の位置を合わせる。合わせられない場合は背景を省き模式演出にする |

- 背景と前景が同じ対象を示す場合（図書室＋本棚、監視室の世界地図＋世界地図等）、原則どちらか一方にする。
- 前景の色と背景が同化しないようにする。接続線は背景や素材から識別できる色・太さにし、関係を視線で追えることを優先する。
- グラフ自体が背景を持つ場合は、その背後に別パネルを残さない。説明対象の切り替え時は旧素材を消し、意味のない重なりを作らない。
- 台詞は一つの論点を短く伝える。集計条件や出典の詳細は制作資料に保持し、必要以上に読み上げない。事実の正確さは維持する。
- 字幕は顔や主要図解を隠さず、意味のまとまりで改行する。小画面でも判別できるか確認する。
- 絵コンテ生成は任意。完成動画と所要時間が大差ない場合は、構造・素材・字幕の事前検査後に動画を直接生成してよい。
- CI成功は技術上の成功であり、構図・演出の合格とは別。上記は制作時の判断基準であって、新しい一律の自動品質ゲートではない。

実際の失敗事例・修正案・検証状況は [制作レビュー 2026-12-13](production-review-20261213.md) を参照。

### 背景の連続性と説明カード（第一章修正版レビュー反映）

**目的は無地化ではなく、前景と背景の分離および作品内の統一感。** 背景を簡素化するという先の方針を一律に適用しない。

- 説明カード・不透明な資料パネル等で情報領域が独立している場合、原則として直前の風景・スタジオ背景を維持する。背景がカードの情報を妨げなければ消す必要はない。
- 小物や接続線を背景に直接重ねる場合は、色・模様・意味の干渉を確認する。低情報量の背景、無地、カードによる分離から適切な方法を選ぶ。
- 全画面図解・単独リアクション等は演出目的に応じて背景を変更してよい。無地への切替自体を必須にしない。
- 隣接場面の背景・構図を比較し、場面転換の理由があるか確認する。視認性が同等なら連続性を優先する。資料パネルにさらに不要なパネルを重ねることは避ける。
- 適用先は次章以降。第一章修正版は今回の指摘を理由に再修正・再レンダリングしない。

### 背景選択の考え方（柔軟な演出判断）

- 背景は情報を邪魔しないだけでなく、作品の雰囲気、空間、場面の連続性を支える。前景の視認性、画面の充実感、物語上の目的を合わせて判断する。無地化によって寂しくなる場合は、別の構成を検討する。
- 既存背景にモニター、壁面、机上、余白などの情報を置ける領域がある場合、その空間を小物・図解の提示に活用できる。必要なら説明カードで分離し、背景と一体化しすぎないようにする。
- 新規素材や背景の切替を決める前に、登録済み素材で目的を達成できるか検討する。再利用を強制するものではない。
- 風景、スタジオ、無地、抽象背景、説明カード、漫画風の演出背景は選択肢であり、特定の背景素材・配色・配置を標準として固定しない。場面の目的と視聴時の見え方に応じて選択する。
- 判断基準は、何を見せたいか、背景と前景が競合しないか、画面が寂しくないか、前後の場面と自然につながるか。複数の条件が対立する場合は演出担当が優先順位を決める。自動検査の必須条件にはしない。

### 音声と映像の役割分担（重複を避け、補完する）

- 台詞・通常字幕ですでに伝えた数値や文言を、理由なく別の大型テロップで繰り返さない。音声、字幕、説明用文字の三重提示は原則避ける。字幕自体は維持する。
- 映像は、台詞だけでは伝わりにくい量感、構造、関係、比較、推移、変化、計算結果、状況、感情を補うために使う。例えば大量の個人情報カードを積み上げ、出品の単位と規模を直感的に示す。単価など口頭で明示しない補足値は、意味がある場合に限って出す。
- 台詞と同じ情報でも、グラフの軸・値、重要な数字の比較、意図的な強調、視聴者が参照し続ける必要のある情報など、理解や演出上の明確な役割がある場合は表示してよい。単純な復唱とは区別する。
- 追加テロップを置く前に「これを消した場合に何が伝わらなくなるか」を確認する。何も失われないなら原則削る。出典の管理・表示は下記の方針に従う。

### 出典の管理と画面表示（ユーザー方針）

- 調査の出典・記事名・発表日・URL・数値の根拠は制作資料（sources.md 等）に保持する。趣味制作ではユーザーとAIが確認できればよい。
- 動画内の出典テロップ（グラフ下部の出典表記を含む）は原則表示しない。情報源を台詞で毎回読み上げる必要もない。
- 公開する場合はユーザーが概要欄に出典を記載する。AIはそのための出典一覧を制作資料として維持する。
- 引用・素材の利用条件で画面内表記が必要な場合や、情報源そのものが話の主題になる場合は例外とする。必要なクレジット・利用条件を削除する趣旨ではない。
- 出典を画面から省くことと、事実確認や根拠の保存を省くことは区別する。グラフの軸・単位・期間など、解釈に必要な情報は残す。

### 音声・立ち絵等のクレジット

- VOICEVOX・立ち絵・BGM・SE等のクレジットも、利用条件が許す限り動画内に焼き込まず、公開時の概要欄にまとめる。
- VOICEVOX公式FAQ（https://voicevox.hiroshiba.jp/qa/）とキャラクター音源利用ガイドライン（https://www.zunko.jp/con_ongen_kiyaku.html）は動画サイトの説明欄での表記を認めている。表記例：VOICEVOX:ずんだもん、VOICEVOX:四国めたん。
- 立ち絵は坂本アヒル等の実際の作者・配布元を記録。音楽・効果音も使用素材の台帳と stage-credits.json 等を維持し、公開時の概要欄用の一覧を作成する。素材ごとに指定の表記方法・場所がある場合はそれを優先する。
- 趣味制作中もクレジット情報は動画に付随する制作資料に保存する。公開時に必要な表示を忘れないこと。画面内表示を省くことはクレジット自体を省略することではない。

### 注釈と演出上の自明性

- 視聴者が文脈からイラスト・模式図・キャラクターによる茶番と理解できる場合、「架空の通知・イメージ」「これはイメージです」等の説明を機械的に画面へ追加しない。映像の没入感とテンポを優先する。
- 注釈の必要性は、実在の記録・証拠・報道と誤認される可能性、説明内容の正確さ、素材の利用条件に照らして判断する。誤認を防ぐために必要な区別は残し、文脈や構図で自然に伝えられる場合は余分なテロップを省く。
- 制作資料では架空再現・事実・出典を区別して管理する。視聴者向けの画面と制作管理上の情報を混同しない。

### 図解の意味と比喩への導入（第三章レビュー反映）

- 量を示す図形には、何を表しているかが直感的に分かる形・ラベル・関係を与える。単なる四角形の集合は、意味が自明でなければ避ける。書類のイラストや割合の明示されたグラフは選択肢であり、固定の表現を強制しない。
- 背景に描かれたモニターなどの物体に画面内容を重ねる場合、実際の背景・完成フレームから表示可能領域を確認する。枠内に収めるか、独立した説明カードとして意図的に分離する。背景の物体に偶然重なる配置を避ける。
- 台詞に関連するだけの小物は置かない。台詞が新たに伝える意味・変化を可視化できるかで選ぶ。必要がなければキャラクターの表情だけでもよい。
- 重要な比喩や結論は、視聴者がそこへ至る論理を掛け合いで自然に辿れるようにする。登場人物自身の気付きと余韻も活用する。既に説明した内容の復唱ではなく、結果や意味へ進める。

### グラフの簡略化と視聴者の理解（第三章第2版レビュー）

- 動画のグラフは報告書や監査資料ではない。短時間で比較・規模・傾向を理解できることを優先し、事実を歪めない範囲で概略の形状や比率を採用してよい。
- パーセント等の数値ラベルは、比較を直感的に理解する助けになるなら残してよい。音声や字幕との重複だけを理由に機械的に削除しない。
- 変動幅、細かな目盛り、凡例、注釈などは、その場面の理解に必要な場合に限る。厳密さを演出へ過剰に持ち込まない。範囲で報告された数値を根拠なく単一の確定値として表示しない。
- 例えば人間10〜20％、AI80〜90％の仕事分担では、概略15対85の二色の帯と範囲ラベルで量感を伝えられる。変動幅を第三の色・項目として追加する必要はない。この例は固定テンプレートではなく、簡略化の判断例である。
- 元の数値、範囲、根拠は制作資料で正確に維持する。図の厳密さを緩めることと事実確認を緩めることは別である。
