# ASCENSION 日本語実戦パック 001

2026-12-13 / ORPHEUS v0.19.1 / 基点 73f0568fa5316e69e65812f445a4b60163552a9e

## 現行環境への整合
main の package.json、stage.mjs、stage.jsx、caption_fonts.mjs、captions.mjs、prepare.mjs、prepare_stage.mjs、verify_stage.mjs、visual-direction.md を確認。research/ascension-proof-v01 は main の基点を含む。第2・3章の制作ブランチには独立した storyboard 追加があるが、今回は独立研究レンダーのため取り込んでいない。既存の機能・制作ブランチは変更しない。

## 実装
- scripts/ascension_jp001.mjs: 日本語演出10本と美術5本。全15本、既存の compileStage と全フレームの graphAt 有限値検査を通過。日本語フォントは既存の sans / keifont / roundedBlack。映像・字形・読みやすさは要レンダー確認。比較は幾何図形の列単位の切替であり、汎用動的マスクではない。漫画衝撃とレトロRPGは簡易表現。
- episodes/ascension-pilot001-jp.json: ずんだもん・四国めたん9台詞。
- scripts/ascension_pilot001.mjs: 実測音声時間で場面区間と字幕を決定。既存の prepareVideo、prepare_stage、verify_stage、export_subtitles 経路へ接続。立ち絵の代わりに独自の模式図を用いる。私有素材、フォントバイナリ、音声原本を成果物として配布しない。
- .github/workflows/ascension-jp001.yml: 研究15本と実戦1本は別ジョブ。Run 49081546663。確認時点では queued。パイロットのローカル実行検証は未完（ツール呼出制限）。実音声・全MP4・目視の確認は未実施。
- レシピを呼出可能な汎用生成ライブラリにする作業、全43スタイル再現、main への統合は別作業。

## パイロットの内容根拠・クレジット
架空の社内メール誤送信例。疑いの段階で社内窓口に報告、判明した情報を共有し、証拠を勝手に消さず、追加対応は担当者の指示・社内手順に従う。個別組織の具体的な初動手順を置き換えない。

- IPA プラクティス7-2 従業員の初動対応の規定: https://www.ipa.go.jp/security/economics/practices_navi/practice228.html
- IPA 指示7 インシデント発生時の緊急対応体制の整備: https://www.ipa.go.jp/security/economics/practices_navi/practice226.html
- 東京都 セキュリティインシデント対応（1/2）: https://cybersecurity-taisaku.metro.tokyo.lg.jp/know_more/mottosiritai4-2/
- VOICEVOX:ずんだもん、VOICEVOX:四国めたん。公開時は必要なクレジットを概要欄等に表示する。素材: ORPHEUS 独自の模式図。現行フォント取得スクリプトを使用。外部映像・音楽の転載なし。

## 表現研究の出典
Video Shotcraft (Apache-2.0 repository): https://github.com/Vincentwei1021/video-shotcraft
OpenVideoHarness (MIT repository): https://github.com/ZLHad/OpenVideoHarness
各レポジトリの表現の考え方を参照。独自実装で、第三者の映像・素材・フォントを転載しない。研究用の5美術は ORPHEUS 向けの新規近似構成で、原典と完全に等価ではない。
