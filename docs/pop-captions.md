# POP字幕プリセット

参考画像の左下にある白地・話者色枠・角丸・黒太字・影付きの独立字幕を再現する。画像素材は使わない。既存 box/outline は維持。文字数に応じた幅の計算は従来の安全側の全角幅見積りで、フォントの実測幅ではない。

```json
{"presentation":"popBox","fontPreset":"keifont","fontSize":52,"lineHeight":68,"padding":16,"borderWidth":7,"radius":24,"gap":12,"x":80,"y":760,"maxWidth":1740,"maxLines":2,"maxStack":2,"anchorX":"left","align":"left","borderColor":"#e45c94","color":"#111111","background":"#ffffff"}
```

caption: APPEND で同一話者の字幕を別枠として下に積む。CLEAR / REPLACE は既存の動作。話者が同じ位置を使う場合は相手の字幕を CLEAR する。文字数・積み上げ上限と画面内配置は既存コンパイラで検証される。

標準は「けいふぉんと！」（すもももじ Do-Font、Apache License 2.0、公式 https://font.sumomo.ne.jp/font_1.html ）。配布元は商用利用を特に制限していない。M PLUS Rounded 1c Black (OFL) は roundedBlack として選択可。scripts/install_caption_font.py keifont または roundedBlack で必要な書体を取得する。フォントは public/generated/fonts に配置し、Remotion FontFace API でロード完了を待つ。OSフォント名検索には依存しない。stageAssets に含め、欠落を事前検査し、差分出力のキャッシュキーにファイル内容を含める。けいふぉんとは公式ZIPから限定読み込みし、SHA-256をログに出す（版固定は未実施）。丸ゴシックは固定版・blob hash 検証。フォント本体は公開成果物に含めない。

V4の台本は維持し、字幕をPOPスタイルに切替。設定変更シーンはAPPENDの2段表示を実証する。実際の視覚品質は完成映像で評価する。


## Direct raster verification

V4実動画への利用が見た目で確認できなかったため、カスタム字幕は prepare_stage の後段で Pillow/FreeType により指定TTFを直接描画する方式を追加。フォント名検索やブラウザのfallbackに頼らない。文字レイヤーのみ透過PNGに変換し、背景・枠・位置・タイミング・色・積み上げは既存字幕機能を維持。生成画像も差分キャッシュの依存に含む。Pillowが必要（CIは既存のPSD用venvを利用）。取得済み公式KeifontのSHA-256を固定し、字形カバレッジ・ファミリー名・Notoとのピクセル差を検査。caption-font-comparison.png と caption-font-report.json を成果物に追加。実動画の美観は目視確認が必要。アウトライン字幕でのカスタムフォントは別途視覚検証する。


## TYPOGRAPHY: measured layout and global font

Script top-level `"typography":{"fontPreset":"keifont"}` selects the default for dialogue captions, ordinary text, scene media text, labels, charts and text effects. Override with fontPreset on caption styles, extraLayers, media text or extraEffects. Without a project default, older scripts retain their original font. V4 opts in explicitly. Captions and ordinary text are rendered from the specified font file in preparation. Chart/comment/time_skip use the same registry and browser FontFace loading; these are not covered by the V4 visual test. Unsupported glyphs in raster text use a reported per-character system fallback (e.g. checkmarks), not a silent fallback of the entire line.

Custom caption layout in prepare_stage: keep explicit newlines/highlights, measure actual glyph ink width, wrap by measured width, choose auto or fixed (`fitWidth`), honor individual `paddingLeft/Right/Top/Bottom`, center vertically in lineHeight, recompute anchored x and appended y, run stage QA after final geometry. Fixed-size ordinary text retains card size and reduces font size as needed to fit. Report includes original/final geometry, actual ink width, effective font size, fallback glyphs. Node-only compile without preparation retains approximate layout; custom raster requires Pillow and font files. Generated raster and font files remain local dependencies, never included as standalone artifact assets. Embedded text in images/video is outside this feature.
