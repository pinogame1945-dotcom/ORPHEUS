# ORPHEUS 開発ロードマップ

更新: 2026-12-13 (JST)

## 目的
人間とAIが脚本・演出を作成し、素材を選択すれば、手作業の動画編集を介さず完成動画を生成できる制作基盤を構築する。研究対象のずんだもん動画は品質ベンチマークであり、素材や画面の完全一致を要求しない。

## 現状
2026-12-13 (JST): v0.6〜v0.16.1、制作高速化・カメラ・身体基準点・演出ライブラリ、ファイアウォールV3の研究成果を v0.17.0 に統合済み。統合元のエンジンCI（58件のNodeテスト、実レンダー、速度実証）およびV3実レンダーは成功済み。美的品質は引き続き人間が評価する。旧実験ブランチと非公開素材保管庫は削除・変更しない。

2026-12-13: Next Generation Phase 1〜8 の中核実装を v0.18.0 開発版へ統合。各ブランチの合成素材によるCIは成功。統合後の回帰CIは成功。Claudeの独立レビュー（16件の指摘）を受け v0.18.1 安定化に着手。実素材作品の評価は別途必要。

### 次の優先課題
- Anchor Editor: キャラごとの身体基準点・演出位置を画面で調整、カメラ・反転時の確認、JSON保存。座標計算をエンジンと共有する。任意の制作ツールとして追加し、新たな美的品質ゲートにはしない。
- 別題材での制作実証。差分プレビューは任意利用。本番差分レンダリングは短い合成素材で実証済み、実素材・長尺では未検証。
- 実行をまたぐ非公開素材・音声・立ち絵のキャッシュは保留。公開CIキャッシュは公開依存関係に限定する。

## 素材登録の運用（ユーザー合意）
1. ユーザーが素材を収集してAIへ渡す、またはAIが必要なオリジナル素材を生成する。
2. AIが用途に応じて透過・トリミング・サイズ・表情差分の座標・音源の長さや音量等を調整する。原本の利用条件を確認し、必要以上に加工しない。
3. AIが安定した素材ID・ファイル名・タグ・用途・出典等を整備し、素材台帳とプレビューを用意する。
4. AIが登録用ZIPを作成してユーザーに渡す。
5. ユーザーが非公開 ORPHEUS-ASSETS の分類フォルダへZIPをアップロードする。
6. ORPHEUSがZIPを取得・検査・展開・台帳登録する。
7. AIが制作時に素材カタログを参照し、既存素材から選択・再利用する。足りない素材だけ新規登録する。

ユーザーのアップロードを登録の起点とする。公開エンジンリポジトリに収集素材や認証情報を保存しない。原本を含む配布物は素材ごとの利用条件に従う。

## ロードマップ
| 段階 | 主要成果 | 合格条件 |
| --- | --- | --- |
| v0.12 | 素材登録・加工・保管庫連携・カタログ | 複数の素材ZIPを追加し、既存の素材IDを変更せず利用できる |
| v0.13 | 画面構成プリセット | SOLO/DIALOGUE/EVIDENCE/NARRATION/REACTION/COMMENTARY/COMPARE。画面外・字幕重複を避け、個別上書き可能 |
| v0.14 | 簡易脚本コンパイラ | 場面・台詞・感情・字幕操作・素材ID・BGM/SEを記述すると既存の詳細タイムラインに展開される |
| v0.15 | 資料・図解生成（軽量試作） | 数値から棒・折れ線グラフを生成し、単位・出典を表示。複雑な図解や表はAIが別途作成した画像素材を優先。円グラフや数値アニメーション等は必要性が確認されてから追加 |
| v0.16 | 品質検査 | 字幕・画像・音声同期・無音・音量・クレジット・場面プレビューを検査。美的品質は人間が確認 |
| v0.16.1 | 外部素材調達（試作） | 既存素材検索、公式候補確認、必要な素材のみ取得・登録、使用点数確認 |
| v0.17 | 制作高速化・演出機能・V3試作・統合 | 実素材の動画レンダーとキャッシュ実証。画面の座標校正は次段階 |
| v0.18 | Next Generation Phase 1〜8 の中核実装 | 合成素材CI、長尺タイムライン、実レンダー・差分出力の実証 |
| v0.18.1 | 独立レビュー対応・安定化 | 指摘台帳、回帰・実出力テスト、未解消事項の明示 |
| v0.19 | Anchor Editor・別題材の試作 | 同じ仕組みと素材ライブラリを再利用し、特定動画へのハードコードがないことを確認 |
| v1.0 | 本番運用 | 統合回帰テスト、映像の目視確認、素材条件・クレジット確認、運用手順を整備 |

## v0.12 詳細要件
- 非公開保管庫: ORPHEUS-ASSETS。既存 audio/ORPHEUS-audio-vol1.zip の登録を確認済み。追加フォルダ候補は backgrounds/, characters/, props/, effects/, documents/。必要になった時点で作成する。
- ローカル取り込みも維持。遠隔取得時は既存の読み取り専用 ORPHEUS_ASSETS_TOKEN を利用する。権限・取得・ログへの漏えい防止を検証する。
- 一般化した素材パック形式を設計する。既存の音源vol1も互換アダプターで利用可能にする。
- 各パックにパックID・形式版・ファイル・素材ID・チェックサム・分類・表示名・タグ・説明・出典・利用条件・クレジットを持たせる。画像の寸法・透過・推奨配置、音声の再生時間・音量等は種類別の項目とする。
- 素材IDは永続的な参照名とし、別パックと重複したIDや不正なパス、破損ファイルは拒否する。更新は明示的な版管理とし、既存作品を壊さない。
- ZIP展開時にパス逸脱・異常な展開サイズ・不正な形式を検査する。参照される素材の欠落はレンダリング前に検出する。
- AIが検索できる構造化カタログ、ユーザーが確認できるプレビュー一覧を生成する。プレビューの保存・共有も素材の利用条件に従う。
- 音量の測定結果と推奨用途を保存し、元音源と加工済み素材を識別する。使用履歴は後続の制作フローから蓄積する。
- 受け渡しの実証: AI作成またはユーザー提供素材のパック化 → ユーザーによる追加 → エンジン取り込み → 素材ID指定 → デモ生成。
- 公開CIでは自作の検証素材のみを使用する。実素材を扱う工程では原音源や認証情報を公開ログ・公開成果物に出さない。

## 開発原則
素材・脚本・画面構成・レンダリングを分離する。今回の教材専用の処理はハードコードしない。機能追加はテストとデモを伴い、CIの成功と作品の美的品質は区別する。

## Next generation — v0.18.0 統合対象

Phase 1 MOTION: generic frame-addressable keyframes, rotation, scale, opacity, pivot, simultaneous targets, continuous camera and repeat/ping-pong. See docs/motion-keyframes.md; verify CI before declaring completion. Subsequent phases: MEDIA (video/GIF), GRAPH (hierarchy), PATH & SHAPE, EFFECTS, FLOW, PRODUCTION (long-form), ACCELERATION (measure throughout). Keep existing v0.17/v0.18 production demonstrations and v1.0 acceptance goals; do not replace them with feature accumulation.

Phase 2 MEDIA: registered MP4/WebM/GIF layers, trim/speed/reverse/loop, explicit clip audio, alpha/chroma and rectangular mask; see docs/media-clips.md. Core implemented on feat/media-clips, subject to proof CI. GRAPH follows after review.

Phase 3/4 GRAPH & PATH/SHAPE core: nested transforms, group opacity, live anchor connections, polyline/cubic paths, arc-length movement, tangent rotation, progressive drawing and basic shapes. See docs/graph-path.md. Morphing, chart animation and automatic graph layout remain follow-ups. CI proof required before completion claims.

Phase 5/6 EFFECTS & FLOW core: deterministic stylized particles, filters, speech-driven brightness, isolated parallax, color-cover transitions, timed sequence/parallel/stagger/repeat/wait/cue, parameterized external flow and scene templates. See docs/effects-flow.md. True two-scene transitions and temporal motion blur are follow-ups. CI proof required before completion claims.

Phase 7/8 PRODUCTION & ACCELERATION core: bounded long scripts, full-resolution segmented export, cache reuse and timings, speech subtitles and finished-video frame review. See docs/production-acceleration.md. Synthetic long timeline and short actual-render proof are distinct; full long-form production and remaining roadmap items require follow-up. No release claim until CI and real-media evaluation.

各フェーズの中核CIは統合前に合格。未実装項目および統合後の確認事項は [INTEGRATION-v0.18.md](INTEGRATION-v0.18.md) を参照。

## v0.18.1 安定化
[独立レビュー対応表](STABILIZATION-v0.18.1.md) を参照。実作品の制作・実測を優先し、追加の表現機能は保留する。
