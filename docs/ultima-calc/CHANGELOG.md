# Changelog

このプロジェクトの重要な変更履歴はすべてこのファイルに記録します。

フォーマットは [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に基づき、バージョニングは [Semantic Versioning](https://semver.org/lang/ja/) に準拠します。

## [Unreleased]

### Added
- 今後追加する機能をここに記載

## [1.0.0] - 2026-12-02

### Changed
- 従来の単一HTML構成（`app/index.html`）から、`src/` 自己完結型・ES Modules 分割構成へ移行
- `launch.ps1` の起動対象パス解決を `src/index.html`・`dist/index.html`・`index.html` に対応

### Added
- `esbuild` による単一 IIFE バンドルビルド（`src/dist/app.bundle.js`）と `package.json` バージョン自動同期（`__APP_VERSION__`・`src/sw.js`）を実装
- リリース配布パッケージ出力（`npm run build:dist` による `dist/` 出力および `npm run build:zip` による ZIP 生成）に対応
- Node.js 標準テストランナー（`node --test`）による計算エンジン・ツールロジック・PWA判定の単体テストを追加
- AI開発ルール（`AGENTS.md`・`.agent/rules/`）および設計ドキュメント雛形を整備
