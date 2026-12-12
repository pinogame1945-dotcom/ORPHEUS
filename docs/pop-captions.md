# POP字幕プリセット

参考画像の左下にある白地・話者色枠・角丸・黒太字・影付きの独立字幕を再現する。画像素材は使わない。既存 box/outline は維持。文字数に応じた幅の計算は従来の安全側の全角幅見積りで、フォントの実測幅ではない。

```json
{"presentation":"popBox","fontPreset":"roundedBlack","fontSize":52,"lineHeight":68,"padding":16,"borderWidth":7,"radius":24,"gap":12,"x":80,"y":760,"maxWidth":1740,"maxLines":2,"maxStack":2,"anchorX":"left","align":"left","borderColor":"#e45c94","color":"#111111","background":"#ffffff"}
```

caption: APPEND で同一話者の字幕を別枠として下に積む。CLEAR / REPLACE は既存の動作。話者が同じ位置を使う場合は相手の字幕を CLEAR する。文字数・積み上げ上限と画面内配置は既存コンパイラで検証される。

フォントは M PLUS Rounded 1c Black (Google Fonts metadata: OFL; copyright 2016 The Rounded M+ Project Authors)。参考画像と同一書体とは断定しない。Linux CI は scripts/install_caption_font.py で公開フォントの固定版を取得し git blob hash を検証してユーザーフォントにインストールする。ローカル環境で未導入の場合は Noto Sans CJK JP にフォールバック。フォント本体は本リポジトリに同梱しない。

V4の台本は維持し、字幕をPOPスタイルに切替。設定変更シーンはAPPENDの2段表示を実証する。実際の視覚品質は完成映像で評価する。
