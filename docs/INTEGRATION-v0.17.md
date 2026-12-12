# v0.17.0 統合記録

- 旧 main: 1a91181135193f06ce1a8ea23cdd172d4fe1e120
- 汎用ステージ・素材・脚本: f54d03b776abd8f7b85266ae8f9a246cb123de41
- 高速化・演出: 2f7e5cea87b6bafc01ea4eaa1bca7eba3dd8fd87
- V3試作: ec76c548c243e9fe60d1564542ee1fb6f8fd9866
- 統合は上記の直系履歴を維持する fast-forward。旧 remake は比較資料としてブランチに残す。非公開 ORPHEUS-ASSETS は対象外。

## 検証証拠（統合元）
- [素材・外部素材実証](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/48997298951)
- [production speed proof](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49005285760) — 58 tests, 0 failed; differential preview cold 24.091s (3 renders), warm 0.524s (3 hits), one-scene edit 4.973s (2 hits, audio hit).
- [script proof](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49005291870)
- [stage proof](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49005291796)
- [video proof](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49005291795)
- [V3 render](https://github.com/pinogame1945-dotcom/ORPHEUS/actions/runs/49005516514)

速度は試験脚本での実測であり、本番全体の速度を保証しない。差分出力はプレビュー限定。最終品質の主観評価、身体基準点の調整、別題材での実証は未完。今回の統合ではエンジンソースを変更せず、バージョン、文書、mainからのV3手動起動のみを整理する。
