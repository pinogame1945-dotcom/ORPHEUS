# ASCENSION 日本語実戦パック005
2026-12-13 / phase2 / v0.19.1 / main統合コミット 660c8a4fedfb3d77f1bf436ac866f34dd7dfc372

既存104試作はmainに統合済み。今回は独立ブランチ research/ascension-phase2 に追加。9演出、5美術、24秒短編。既存エンジンと既存制作脚本の変更なし。fixture構築15/15成功。native compile 全フレーム検査はCIで実行（事前取得ツール上限に達したため未検証）。CIでnpm test、15試作のcompile/graphAt、MP4生成、フレーム数、音声ストリーム、デコード検査。映像の目視は別。

## 演出
参照: https://github.com/Vincentwei1021/video-shotcraft
- A069 segmented-thumb: interaction/segmented-thumb-hero.md。8fの切替とカーソル・クリック・アイコン。
- A070 radial-phone: effects/radial-ripple-phone-chips.md。独立した同心円の呼吸と端末UI・チップ。画面内スクロールは未再現。
- A071 word-relay: typography/word-relay-filmstrip.md。証拠カードの段階的な縦移動と動詞切替。
- A072 theme-sweep: interaction/theme-switch-moves.md。8列の順次切替による近似。斜めマスク・同一画面の連続クリップなし。
- A073 logo-lockup: outro/logo-shrink-wordmark-lockup.md。リング収束、盾、文字列、標語。正式ロゴではなく試作用図形。
- A074 voice-waveform: interaction/voice-waveform-live.md。合成テスト音と同じ包絡関数から48本の棒を計算。実録音の音声解析ではない。
- A075 cursor-flyover: camera/cursor-flyover.md。4カードを連続カメラで巡回。
- A076 spotlight-card: opening/spotlight-hero-card.md。重ねた円とカードの移動・発光風輪郭。実照明/3Dなし。
- A077 text-on-path: typography/type-assembly-moves.md。パスのサンプル点に文字を沿わせてタイトルへ集合。
row-embed の文書は取得時404のため今回対象外。

## 美術
参照: https://github.com/ZLHad/OpenVideoHarness
S021 bouncy-flat-2d、S022 visual-investigation、S023 fui-hud、S024 bubble-chart-story、S025 scratched-type の STYLE.md を参照。独自図形での近似。S022とS024は架空・合成データ、S023のフレーム表示は6フレーム単位の実フレーム番号。S025の文字は骨格抽出ではなく位置揺れと線による近似。参照作品の素材・音楽は転載しない。

## P002『勇者、寝坊する。』
24秒の台詞音声なしコメディ。時刻→勇者の決意→鍵の忘れ物→受付終了→オチ。図形のスクワッシュ/ストレッチ、衝撃リング、集中線、静止の落差。オリジナル合成音楽と効果音。ユーザーの指示で脚本・ジャンルを変更した。実MP4と美術品質は生成後レビューする。

## 生成
scripts/ascension_jp005.mjs / .github/workflows/ascension-jp005.yml
成果物 JAPANESE-REEL-005.mp4 / STYLE-REEL-005.mp4 / LATE-HERO.mp4 と15個の個別MP4。mainの目録は未変更。
