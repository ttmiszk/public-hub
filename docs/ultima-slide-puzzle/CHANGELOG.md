# Changelog

このプロジェクトの重要な変更履歴はすべてこのファイルに記録します。

フォーマットは [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に基づき、バージョニングは [Semantic Versioning](https://semver.org/lang/ja/) に準拠します。

## [Unreleased]

### Added
- PWA 対応（`src/manifest.json`、`src/sw.js`、Light テーマ 3x3 盤面の SVG / PNG アイコン自動生成）
- `esbuild` による単一 IIFE バンドルビルド（`src/dist/app.bundle.js`）と `package.json` バージョン自動同期
- リリース配布パッケージ出力（`npm run build:dist` による `dist/` 出力、`npm run build:zip` による配布用 ZIP 生成）
- Node.js 標準テストランナー（`node --test`）による `SlidePuzzle` コアロジック・PWA 判定の単体テスト

### Changed
- `src/js/` を ES Modules 構成へ移行し、`file://` 直接起動でも単一バンドルでエラーゼロ動作するよう構成を変更
- 外部 Google Fonts 参照を廃止し、完全オフライン動作のシステムフォントスタックへ置換

### Removed
- 旧配布スクリプト `scripts/build.ps1`（`npm run build:dist` へ一本化）

## [1.0.1]

### Added
- 盤面サイズ・モード（通常／画像）ごとのベストスコア（最小手数・最短時間）記録およびクリア機能

### Changed
- スマートフォン環境での表示ズレ・レスポンシブスケーリングを改善

## [1.0.0]

### Added
- Ultima Slide Puzzle 初回リリース（3x3〜7x7 盤面、Light / Dark / Pop テーマ、カスタム画像パズル対応）
