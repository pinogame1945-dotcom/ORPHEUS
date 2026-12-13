# ASCENSION 日本語実戦パック007
2026-12-13 / research/ascension-phase2 / v0.19.1
006 run 49088106213: 回帰テスト、全16試作のコンパイル・レンダー・映像検証成功。007: 10演出、5美術、24秒のゲーム予告風短編。16試作・3166フレーム・177モーショントラックの構築と基本構造検査成功。文字落下のキーフレーム上限超過をサンプリング間隔2fに変更して解消。ネイティブコンパイル・全フレーム状態検査・回帰テスト・実MP4の検証はCIで行う。mainとsrc/は未変更。
Run: https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49088896106

## 演出
参照: https://github.com/Vincentwei1021/video-shotcraft
- A088 shot-transitions / whip-pan: 横移動と速度線による近似。時間方向の実モーションブラーなし。
- A089 transition-hidden-cut / invisible-cut: 前景遮蔽物の通過中にハードカット。
- A090 transition-hidden-cut / versus-slam: 二分画面が衝突、VSと衝撃波を表示。
- A091 transition-hidden-cut / light-leak-burn: 暖色の半透明円で漏光風に転換。
- A092 gradient-transition: 多層円の移動による雰囲気変化。CSSグラデーション種類の補間なし。
- A093 grain-dissolve: 112粒の拡散と収束、タイトル切替。文字画素の変位ではない。
- A094 pill-slot-cycle: 固定句干と5個の動詞の交代。
- A095 type-rhythm-sync / font-weight-pump: 120 BPMの合成音源と15f間隔の文字拡縮。可変フォント字重や自動拍検出ではない。
- A096 magician-card-flourish: 星芒・回転飛来・カードの停止。2D。
- A097 type-entrance-moves / letter-drop-physics: 重力風落下、二回の弾み、傾き整列。

## 美術
参照: https://github.com/ZLHad/OpenVideoHarness
S031 deep-space-explainer、S032 neon-step-print、S033 ink-wash、S034 clockwork-map、S035 y2k-chrome のSTYLE.mdを閲覧。独自図形による近似。物理的な光線追跡、水墨の流体・紙質、実3Dのクローム反射、時間方向の長時間露光は未実装。宇宙の概念図と機械地図は説明用の創作。

## P004『黎明の旅人』
24秒の架空RPG予告編。夜の世界→地図→暁の結晶→門が開く→タイトル。音声台詞なし、オリジナルのチップ音風合成音楽。実ゲームの映像ではない。
## 成果物
JAPANESE-REEL-007.mp4、STYLE-REEL-007.mp4、QUEST-START.mp4、個別16本。実映像の品質は生成後の確認事項。研究成果のmainへの追加統合はまだ行わない。
