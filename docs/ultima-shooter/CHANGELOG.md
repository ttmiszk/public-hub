# Changelog

本プロジェクトにおける主な変更履歴を [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) 形式で記録します。
バージョニングは [Semantic Versioning](https://semver.org/lang/ja/) に準拠します。

## [Unreleased]

## [1.1.1] - 2026-12-08

### Changed
- **モバイル・ポートレイト向けHUD＆モーダルレイアウト最適化**:
  - タイトル画面から `TOP RECORD`・菱形マーク・`TACTICAL 3D INTERCEPTOR` を整理し、バージョン表記をロゴ下へ、copyright を左下へ、`GFX` / `CAM` を右上へ配置。`START` ボタン等のサイズを小画面向けに縮小し、FPS バッジ表示時に右下の `DEBUG` ボタンと重ならないよう余白を確保。
  - インゲーム HUD のステージ・スコアを右上へ、タッチ用 `CAM` / `PAUSE` ボタン（旧 `II` 表記から変更）をスコア直下へ配置し、進捗バー・ボス HP バーを最上端スリム配置へ移して中央の視認性を改善。
  - `GRAZE` 通知およびカメラ切替トーストを枠なし・コンパクト表示へ変更。
  - `SETTINGS` / `PAUSE` / `GAME OVER` / `STAGE CLEAR` 等のモーダルで狭幅時の横切れ・不要なスクロール・FPS バッジの重なりを解消し、小画面向けコンパクト表示へ調整。
  - `SETTINGS`（およびポーズ内設定）に `DEBUG MODE`（デフォルト OFF）を追加し、ON 時のみタイトル画面およびプレイ中 HUD（`CAM` / `PAUSE` ボタン横）に `DEBUG` ボタンを表示するように変更。プレイ中に開いた場合は背景の進行を一時停止し、`Spawn Enemy` も実行可能。
  - ラン開始時またはプレイ中に一度でも `DEBUG` 画面を開いたりデバッグショートカット／チート設定を使用した場合は、そのランのスコア記録を恒久ロック（後から閉じたり OFF に戻しても記録対象外）するよう強化。
  - DEBUG パネルに `Stage Clear (L)` および `Spawn Enemy (E)`（＋敵タイププルダウン `Spawn Type (E)`）を追加し、`SPAWN` ボタンを廃止してプレイ中に `L` / `E` キーでテスト操作できるよう統一。

## [1.1.0] - 2026-12-05

### Added
- **真の3D空間カーブ洞窟 (`CavePath`)**: 左右（ヨー）・上下（ピッチ）・バンク（ロール）を伴いながら3D空間上をダイナミックに旋回・昇降する非自己交差プロシージャル洞窟を導入。ボス戦前は広大な水平ドームアリーナへ滑らかに遷移。
- **新敵アーキタイプ 4 種（`G`〜`J`）＆編隊フォーメーション**:
  - `G: Interceptor`（高速V字/アロー編隊急襲）
  - `H: Shielder`（前面六角エネルギーシールド持ち重装機・ブレイク衝撃波）
  - `I: Sweeper`（赤警告ライン付き掃射レーザー機）
  - `J: Minelayer`（脈動機雷＆誘導弾展開母艦）
  - 5種の編隊パターン（`V_FORMATION`, `PINCER`, `HELIX_RING`, `ECHELON`, `LINE`）を追加。
- **コンボ／チェイン・グレイズ・ブースト／緊急回避・ヒットストップ**:
  - 連続撃破で最大 `x5.0` まで上昇するコンボ倍率＆減衰ゲージ、マイルストーンバナー、`maxCombo` 記録を追加。
  - 敵弾かすりによるグレイズボーナス（スコア＋コンボ延長＋ブースト回復＋専用VFX/SE）を追加。
  - `Shift` / Gamepad `B, L1, R1` / モバイル `BOOST` ボタンによる高速ブースト＆初動緊急回避フレーム・FOVパンチ・スピード色収差を追加。
- **画質プリセット (`AUTO / ULTRA / HIGH / MEDIUM / LOW`)**:
  - タイトル画面 `SETTINGS` モーダル、ポーズ画面、およびデバッグパネルから切替・`localStorage` 保存に対応。`AUTO` 時はフレーム時間に応じて4段階を自動調整。
- **プロシージャルSE 14種＆オーディオ強化**: `comboUp`, `comboMilestone`, `graze`, `boostStart`, `enemyTelegraph`, `shieldHit`, `shieldBreak`, `bossPhaseShift`, `bossCharge`, `mineDetonate`, `hitHeavy`, `uiHover`, `uiConfirm`, `uiCancel` およびSEソフトコンプレッサを追加。
- **自動検証テスト拡充**: 3Dカーブ幾何・通過可能性検証 (`tests/cave-path.test.mjs`)、設定整合テスト (`tests/config-integrity.test.mjs`)、Three.js r128 ランタイムモデル・VFX・戦闘検証 (`tests/models-r128.test.mjs`, `tests/combat-vfx-r128.test.mjs`)、オフライン/r128/タブインデント静的監査 (`tests/static-audit.test.mjs`) を追加。

### Changed
- **AAA 3Dグラフィック＆ライティング刷新**: 512px プロシージャル法線・粗さ・金属・発光マップ、ステージ別 IBL 環境マップ、ACES Filmic トーンマッピング＆HalfFloat選択的HDRブルーム（非対応GPU自動フォールバック付き）、5灯ライティングリグ、および自機・敵10種・ボス3体・浮遊岩・アイテムのクリアコート PBR 高精細モデリングへ刷新。
- **AAA リアルタイム VFX ＆弾丸刷新**: `InstancedMesh` ベースの指向性スパーク・金属デブリ・スピードライン・非真円衝撃波・3Dフレネル衝撃波シェルによる5ビート演出と、高コントラスト2層構造の8弾種へ刷新。
- **ボス3体の3フェーズ制刷新**: HP 66% / 33% でのフェーズ遷移（装甲展開・無敵衝撃波・攻撃パターン強化・固有大技とテレグラフ）を実装。
- **UI/UX・HUD・コックピットMFD・タッチUI全面刷新**: 3D自動飛行デモを活かす非対称タイトル画面、差分更新による軽量タクティカルHUD、3Dカーブ先読み方向シェブロン付きコックピット3画面MFD、`BOOST` ボタン対応マルチタッチUI、Phase 5 テレメトリ対応デバッグパネルへ刷新。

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
