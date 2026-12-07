# Changelog

このプロジェクトの重要な変更履歴はすべてこのファイルに記録します。

フォーマットは [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に基づき、バージョニングは [Semantic Versioning](https://semver.org/lang/ja/) に準拠します。

## [Unreleased]

### Added
- 今後追加する機能をここに記載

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
