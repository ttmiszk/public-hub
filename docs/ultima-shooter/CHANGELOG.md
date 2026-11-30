# Changelog

本プロジェクトにおける主な変更履歴を [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) 形式で記録します。
バージョニングは [Semantic Versioning](https://semver.org/lang/ja/) に準拠します。

## [Unreleased]

## [1.0.1] - 2026-12-01

### Added
- タイトル画面に「HOW TO PLAY」ボタンおよび操作説明モーダル（キーボード／ゲームパッド／タッチ操作、3 視点カメラ切替、アイテム一覧）を追加。

### Changed
- 起動時のデフォルトカメラ視点を常に `CHASE VIEW` に固定。
- 低解像度・モバイル端末でもタイトル画面に余裕を持って収まるよう、タイトルボタン群のサイズと余白をコンパクト化。

### Fixed
- モバイル環境で BGM 切替時（ボス戦・次ステージ遷移など）に音が鳴らなくなる不具合を修正。単一の共有 `HTMLAudioElement` を初回ユーザー操作時にアンロックして `src` 差し替えで再利用する方式へ変更し、`canplay` リトライ・フェードタイマーの確実なキャンセル・自動再生ブロック時の次操作自動リカバリを追加。

## [1.0.0] - 2026-12-01

### Added
- `package.json` と `esbuild` による開発時単一 IIFE バンドル構成（`src/dist/app.bundle.js`）を導入。
- PWA 対応（`src/manifest.json`、`src/sw.js` による Three.js・BGM 含む全アセットのプリキャッシュ、`src/js/pwa.js` による HTTPS / localhost 限定の安全な Service Worker 登録）を追加。
- 外部依存ゼロの PWA アイコン生成スクリプト（`scripts/generate-icons.mjs`）を追加し、自機 3D モデルをベースにしたトップダウン視点・文字なしのベクター／PNG アイコン一式（`src/icons/`）を生成。
- リリース配布パッケージ生成スクリプト（`scripts/build-dist.mjs`：`npm run build:dist` および `npm run build:zip`）を追加。
- Node.js 標準テストランナー（`node --test`）による単体テスト基盤（`tests/`）を追加。
- プロジェクト運用ドキュメント（`AGENTS.md`, `DESIGN.md`, `PLAN.md`, `TODO.md`, `CHANGELOG.md`, `.agent/rules/tech-stack.md`）を整備。

### Changed
- `src/js/` 配下の全 29 モジュールを ES Modules 化し、`src/index.html` のスクリプト読み込みを `./dist/app.bundle.js` へ一本化。
- `package.json` の `version` を唯一のマスターとし、`scripts/build.mjs` で `__APP_VERSION__`・`src/sw.js` の `CACHE_NAME`・`src/css/style.css` の `--version` へ自動同期するよう変更。
- Google Fonts (`Outfit`) の外部リンクを削除し、システムフォントスタックへ切り替えて完全オフライン動作（外部通信ゼロ）を徹底。
- 配布ビルドを PowerShell スクリプト（`scripts/build.ps1`）からクロスプラットフォーム対応の Node.js スクリプト（`npm run build:dist` / `npm run build:zip`）へ統合。

### Removed
- 外部ネットワーク依存の Google Fonts 読み込みタグを削除。
- 旧 PowerShell ビルドスクリプト `scripts/build.ps1` および統合済みメモディレクトリ `work/` を削除。

## [0.1.2] - 2026-12-01

### Added
- Three.js (r128) + Web Audio API による 3D 縦スクロールシューティング本体（全 3 ステージ・敵 6 種・大型ボス 3 体・4 種アイテム・周回ループシステム）。
- 3 種類のカメラ視点切替（`CHASE` / `CENTER LOCK` / `COCKPIT` 3 画面 MFD 計器盤）。
- プロシージャル IBL 環境マップ・PBR テクスチャ・ポストプロセス（Bloom / FXAA / ダメージフラッシュ / 歪み）・動的画質調整。
- キーボード・ゲームパッド・モバイルタッチコントローラー対応、ローカルランキング TOP 10、デバッグパネル。
