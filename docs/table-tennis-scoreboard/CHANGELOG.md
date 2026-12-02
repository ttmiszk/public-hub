# Changelog

このプロジェクトの重要な変更はすべてこのファイルに記録します。
フォーマットは [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に準拠し、バージョニングは [Semantic Versioning](https://semver.org/lang/ja/) に従います。

## [Unreleased]

## [1.0.0] - 2026-12-02

### Added
- マルチアプリ対応の完全オフライン・独立 PWA・配布パッケージ出力構成を導入（`esbuild` による IIFE 単一バンドル、`dist/<app>/` および `release/<app>-v<version>.zip` 出力）
- `table-tennis-scoreboard` を独立アプリ構成（`package.json`・`src/`・`tests/`）へ移行し、`file://` 直接起動時の安全な Service Worker スキップ制御とバージョン自動同期を追加
- ルートの `LICENSE`（MIT）、`CHANGELOG.md`、`AGENTS.md`、`.agent/rules/` を整備
