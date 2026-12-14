# Changelog

このプロジェクトの重要な変更履歴はすべてこのファイルに記録します。

フォーマットは [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に基づき、バージョニングは [Semantic Versioning](https://semver.org/lang/ja/) に準拠します。

## [Unreleased]

### Added
- 今後追加する機能をここに記載

## [1.0.1] - 2026-12-14

### Added
- 4段階グラフィック品質ティア（`AUTO` / `ULTRA` / `HIGH` / `MEDIUM` / `LOW`）、スマート `AUTO` 動的解像度スケール＆ヒステリシス制御、FPS 上限設定（`AUTO` / `120` / `60` / `30`）、パフォーマンス計測 HUD（`F3` トグル）、タイトル画面の品質バッジ表示を追加
- `PostProcessPipeline`（WebGL2 HalfFloat MSAA・HDR NaN サニタイズ・選択的ブルーム・ステージ別シネマグレーディング・光学衝撃波＆色収差・LOW 直接描画フォールバック）およびステージ別プロシージャル HDR PMREM 環境マップを追加
- プロシージャル Sobel 法線・ラフネス PBR マップ、クリアコート、大気スカイドーム、ボリュメトリック光束、インスタンシング HDR 火花・3D ハンマー斬撃・衝撃波・フラクタル電撃・ステージ大気パーティクル、ヒットストップ・トラウマ振動・FOV パンチ・スカッシュ＆ストレッチ・ホログラフィック着地レティクルを追加
- 起動時およびステージ切替時のローディングプログレスバーオーバーレイ（非同期段階初期化とシェーダー事前コンパイル連携）を追加
- 品質パイプライン・動的ライト不変性・テクスチャ再転送抑制・ジングル遅延耐性・STAGE 3 揺らしギミックの単体テストを追加（計 73 テスト通過）

### Changed
- STAGE 3 最上階の姫や檻の演出視認性を確保するため、画面上部のボス（OVERLORD MK-III）HUD バーを撤去
- STAGE 3 のボス鉄骨揺らしギミックを「主人公が一度でも 2F へ到達してから解禁」に変更し、解禁後は 1F（最下層）から振り落とされた際も奈落へ落下ミスとなるよう調整
- トラス・鎖・リベット・遠景スカイラインの `InstancedMesh` 最適化および `file://` 直接起動時の `manifest.json` 条件読み込みを適用

### Fixed
- HIGH / ULTRA 品質モードでのプレイ中に画面が一時フリーズする不具合を修正（`EffectManager` および STAGE 3 檻スイッチの `PointLight.visible` 動的切替を廃止して `intensity` 制御へ統一、ステージ開始前のシェーダー＆初回描画ウォームアップ追加、`TextureFactory` の不要な GPU 再転送抑制、`auto-scale` 時の過剰な再同期を排除）
- ステージクリア後の次ステージ遷移時に開始ジングル（`STAGE_INTRO`）が鳴らない・冒頭音が二重再生される不具合を修正（ローディング＆ウォームアップ完了後のジングル開始制御および `AudioManager` 遅延再基準化時の冒頭ステップ巻き戻し防止）

## [1.0.0] - 2026-12-07

### Added
- 3D プラットフォームアクションゲーム「IRON CLIMB」（全 3 ステージ＋周回ループ＋エンディング）の正式構成をリリース
- 完全オフライン実行（`file://` 直接起動）および PWA（`manifest.json` / `sw.js` / アイコン）対応の構成を整備
- STAGE 1 ボス「IRON KONG」をモチーフにした文字なし PWA アプリアイコン（`icon.svg` / `icon-192.png` / `icon-512.png` / `apple-touch-icon.png`、maskable セーフゾーン対応）を追加
- `scripts/build.mjs` による単一 IIFE バンドルビルド（`src/dist/app.bundle.js`）と `package.json` バージョン自動同期を導入
- `scripts/build-dist.mjs` によるリリース配布パッケージ出力（`dist/` および `release/*.zip`）に対応
- Node.js 標準テストランナー（`node --test`）による単体テスト基盤を追加

### Changed
- スマホ横向き等の小型画面（CSS ピクセル基準の低画面高・`100dvh`・`safe-area-inset`）でタイトル画面・HUD・モーダルがプレイ視界を圧迫しないよう、段階的コンパクトレイアウトへ最適化
