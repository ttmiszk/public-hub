# Ultima Reversi - Browser Edition

**Version 1.0.0**

Three.js による高品位な3D盤面＆反転演出と、Web Audio API プロシージャルサウンドを備えた、完全オフライン／PWA対応のリバーシ（オセロ）ゲームです。  
Android／UWP版「Ultima Reversi」から移植された強力な Alpha-Beta 法・10段階レベルの AI 思考ルーチンを継承しつつ、3D表現・操作性・音響・盤面サイズ別 Elo レーティング統計・配布基盤を v1.0.0 で全面刷新しました。

---

## 主な特徴

### 1. ゲームプレイ・AI・多彩なルール
- **盤面サイズ**: `4×4` / `6×6` / `8×8` の3サイズに対応。
- **多彩な対戦モード**: 1人プレイ（Human vs AI）、2人対戦（Player 1 vs Player 2）、AI同士の観戦（AI vs AI）に対応。
- **10段階レベル AI + `AI Lv.AUTO`**: Alpha-Beta 法・Move Ordering・辺評価テーブル・必勝読み／完全読みによる Lv.1（Easy）〜 Lv.10（Expert）に加え、選択中盤面サイズの現在レーティングに最も近い強さの AI を毎局自動選出する **`AI Lv.AUTO`** を搭載。思考中は進捗バーをリアルタイム表示します。
- **全7種類のルール**（EN / JP 切替対応のルール説明モーダル付き）:
	- **Normal**: 標準ルール（Human vs AI の戦績・Elo レーティング記録対象）
	- **Handicap (1) 〜 (4)**: 1〜4隅に黒石を配置したハンデ戦（常に白先手）
	- **Variant (Negative)**: 終局時に石が少ない方が勝利する最弱ルール
	- **Variant (Revolution)**: 隅に石を置くと他の隅にあるすべての石が反転する革命ルール
- **快適な操作感（マウス／タッチ統一）**: タップ／クリックでの即着手に加え、押下ドラッグで3D待機プレビュー石を確認しながら微調整でき、盤面外へ逃がして離せば誤操作をキャンセル可能。
- **Undo（待った）＆ 先攻後攻交代**: AI 対戦時は AI の応手も含めて人間手番まで巻き戻し可能。`Alternate First Move` により1局ごとに先攻・後攻を自動交代します（ハンデ戦時は無効）。

### 2. Three.js 3D表現＆選べる3テーマ
- **対局中いつでも即時切替可能な3テーマ**（PBR マテリアル＋プロシージャルテクスチャ＋スタジオ環境マップ）:
	- **Light**: スリムな深緑サテン外枠 × クラシック深緑フェルト盤面 × サテン調黒白ディスク駒。
	- **Dark**: ヘアライン入りダークガンメタル外枠 × クールスレート系メタリック盤面 × サテン光沢ディスク駒。
	- **Pop**: グロスロイヤルブルー樹脂外枠 × 鮮やかブルーフェルト盤面 × 艶やかディスク駒。
- **見やすさとリアルな質感の両立**:
	- 真上見下ろしカメラ＋斜め左上 45° ライティングによるクリアな盤面視認性と立体的な陰影。
	- 外周が緩やかな凸型・内側が浅い凹型の薄型3Dディスク駒、着色可能な実3D円柱窪みの着手可能マーク、最終着手石の緑ドットマーカー。
	- 距離に応じたウェーブ時差の **ジャンプ 180° 反転**、革命発動時の **盤面ブルブル振動＆他隅大ジャンプ反転**、Undo 逆回転復元、Next Game 全石フリップ掃け＆初期配置演出。

### 3. Web Audio API プロシージャルサウンド
- 外部音声ファイル（`.mp3` 等）を一切使わず、Web Audio API でリアルタイム合成。
- テーマ質感（クラシック / メタル / ポップ）に応じた着手音、爽快な「パシンッ」隅着手音、連鎖上昇するフリップ音、重低音の革命専用SE、パス音、Undo音、全石掃け＆初期配置音、空間リバーブ付きの勝敗・引き分けジングルを搭載。
- ヘッダーからのワンタップミュートおよびモーダル内の音量スライダーでいつでも調整可能。

### 4. レスポンシブ・盤面サイズ別 Elo レーティング・完全オフライン＆PWA
- **シームレス・レスポンシブ**: 4K 大画面 PC から小型スマートフォンの縦・横画面まで、動的カメラフィットと `100dvh` / `env(safe-area-inset-*)` / `clamp()` により画面全体へ最適配置。横長画面では Setup カードを2カラム化しスクロール不要で操作可能。
- **盤面サイズ別 Elo レーティング＆推移グラフ**: Human vs AI（Normal ルール）の戦績・Elo レーティングを `8×8` / `6×6` / `4×4` ごとに完全独立管理。Statistics モーダルで現在レート・最高レート（Peak）・推奨 `AI Lv.AUTO`・直近50局の折れ線グラフ・AIレベル別成績を確認できます。
- **自動保存＆JSON エクスポート／インポート**: Setup 設定と全盤面サイズの戦績・レーティングを `localStorage` へ自動保存し、JSON ファイルとしてバックアップ／復元が可能（確認ダイアログ付き）。
- **完全オフライン・サーバレス動作**: `src/index.html`（配布版は `dist/index.html`）をローカルブラウザで `file://` 直接起動するだけで、外部通信・ローカルサーバー不要で動作。
- **PWA 対応**: HTTPS または `localhost` 配信時は Web App Manifest・オリジナルアイコン・Service Worker が有効化され、ホーム画面追加とオフラインキャッシュ起動に対応。

---

## レーティングシステム（Elo ベース）

Human vs AI かつ **Normal ルール** の対戦において、盤面サイズ（`8×8` / `6×6` / `4×4`）ごとに独立した **Elo レーティング** を管理します（2P 対戦・AI 観戦・ハンデ戦・変則ルールは対象外です）。

- **初期レーティング**: `1000`（下限 `100`／初回の `AI Lv.AUTO` は Lv.2 を選出）
- **Undo 使用時の扱い**: Human vs AI（Normal ルール）の対局中に初回 Undo を実行する際は確認ダイアログを表示し、承認して Undo を使用した局はレーティング算出対象外（`Unrated (Undo)`）となります。一度終局して確定・記録された永続戦績・レーティングは、終局後の振り返り Undo を行っても巻き戻らず、再終局時の二重記録も防止されます。
- **`AI Lv.AUTO`**: 選択中盤面サイズの現在レーティングに最も近い基準レートの AI レベルを毎局自動選出します（同距離時は上位レベル優先。AI 観戦時は Lv.1〜10 からランダム選出）。

### AI レベル別 基準レーティング

| AI レベル | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **基準レート** | 800 | 975 | 1150 | 1325 | 1500 | 1600 | 1700 | 1800 | 1900 | 2000 |

### 変動計算式・動的 K 値・格下狩り防止

現在の人間レーティングを $R_H$、対戦 AI の基準レーティングを $R_A$、実スコアを $S$（勝利 $= 1$、引き分け $= 0.5$、敗北 $= 0$）とすると、期待勝率 $E$ と変動量 $\Delta R$ は次式で算出します。

$$E = \frac{1}{1 + 10^{(R_A - R_H) / 400}}, \qquad \Delta R = \operatorname{round}\!\bigl(K \cdot (S - E)\bigr)$$

| 盤面サイズ別の通算対局数 | 変動係数 $K$ | 役割 |
|---|---:|---|
| 0 〜 9 局 | **64** | 序盤のプレースメント期（素早い収束） |
| 10 〜 29 局 | **40** | 実力への調整期 |
| 30 局以上 | **24** | 安定期（極端な乱高下を抑制） |

また、レート差が 400 以上開いた格下 AI（$R_H - R_A \ge 400$）への勝利時は加算ポイントを強制的に `+0` とし、格下狩りを防止します。

---

## 遊び方

1. `src/index.html`（配布パッケージの場合は `dist/index.html`）をブラウザで直接開きます。
2. **Game Setup** で Board Size（4×4 / 6×6 / 8×8）、Black / White プレイヤー、Rule、Alternate First Move、Theme、Sound を選択し、`Start Game` を押します。
3. 着手可能マーク（盤面の浅い円柱窪み）をタップ／クリック、または押下ドラッグで位置を確認して離すと石を配置します。
4. 上部ツールアイコンから対局中いつでも **Theme & Audio / ミュート / Statistics / About** を開け、下部バーから **Undo / Next Game / Setup** を操作できます。

---

## 動作環境

- WebGL・Web Audio API に対応したモダンブラウザ（Chrome / Edge / Firefox / Safari 最新版）
- PC・タブレット・スマートフォン対応
- 実行時は Node.js・HTTP サーバー・インターネット接続不要

---

## 開発・ビルド・テスト手順

開発・ビルド・テストには Node.js（v22+）を使用します（ビルド後の実行には不要）。

```bash
# 依存パッケージのインストール（three / esbuild）
npm install

# 開発ビルド（ソースマップ付き IIFE バンドルを src/dist/game.bundle.js へ出力）
npm run build

# 開発用ファイル監視ビルド
npm run watch

# リリースビルド（minify 済み単一バンドル出力＆sw.js バージョン同期）
npm run build:release

# PWA アプリアイコン群（SVG / PNG 4種）の再生成
npm run build:icons

# 配布パッケージ生成（リリースビルド後、実行必須ファイルのみを dist/ へクリーン出力）
npm run build:dist

# 配布 ZIP パッケージ生成（dist/ 生成＋release/ultima-reversi-js-v<version>.zip を出力）
npm run build:zip

# 単体テストの実行（Board / PlayerAI / SettingsStore / StatsStore / View3D / Audio / GameController / PWA）
npm test
```

---

## プロジェクト構造

```text
ultima-reversi-js/
├── AGENTS.md                   # 開発作業ガイド・引き継ぎドキュメント
├── CHANGELOG.md                # 変更履歴（Keep a Changelog 形式）
├── DESIGN.md                   # 詳細設計書
├── PLAN.md                     # v1.0.0 開発計画書
├── TODO.md                     # 開発ロードマップ
├── README.md                   # 本ファイル
├── LICENSE
├── package.json                # バージョンマスター・開発ビルド／配布／テスト設定
├── scripts/
│   ├── build.mjs               # esbuild ビルド＆バージョン一元注入スクリプト
│   ├── build-dist.mjs          # dist/ 配布出力＆ZIP アーカイブ生成スクリプト
│   └── generate-icons.mjs      # PWA アイコン群（SVG / PNG）生成スクリプト
├── tests/                      # 自動単体テスト（node --test）
│   ├── ai.test.mjs
│   ├── board.test.mjs
│   ├── controller.test.mjs
│   ├── pwa.test.mjs
│   ├── sound.test.mjs
│   ├── storage.test.mjs
│   └── view3d.test.mjs
├── dist/                       # リリース配布用出力（npm run build:dist で生成）
├── release/                    # 配布用 ZIP 出力先（npm run build:zip で生成）
└── src/                        # アプリ本体（単体で file:// 直接起動可能）
    ├── index.html
    ├── manifest.json
    ├── sw.js
    ├── icons/                  # SVG / PNG アプリアイコン群
    ├── css/
    │   └── style.css
    ├── dist/
    │   └── game.bundle.js      # esbuild 出力の単一オフラインバンドル（Three.js同梱）
    └── js/
        ├── config.js           # 定数・3テーマ定義・Elo設定・ストレージキー
        ├── main.js             # エントリーポイント・モジュール結合・PWA安全登録
        ├── pwa.js              # プロトコル判定付き Service Worker 登録ガード
        ├── audio/
        │   └── SoundEngine.js  # Web Audio API プロシージャルサウンドエンジン
        ├── core/
        │   └── GameController.js
        ├── model/              # UI非依存のゲームロジック＆AI思考ルーチン
        │   ├── Board.js
        │   ├── Cell.js
        │   ├── Player.js
        │   ├── PlayerAI.js
        │   ├── PlayerHuman.js
        │   └── Rule.js
        ├── state/
        │   ├── SettingsStore.js
        │   └── StatsStore.js
        ├── ui/
        │   └── UIManager.js
        └── view3d/
            ├── BoardInteraction.js
            ├── BoardMeshBuilder.js
            ├── PieceAnimator.js
            ├── SceneManager.js
            └── ThemeMaterials.js
```

---

## 使用ライブラリ

- [Three.js](https://threejs.org/)（3D レンダリング・PBR マテリアル。`esbuild` により単一バンドルへ同梱）
- [esbuild](https://esbuild.github.io/)（開発時の IIFE バンドル生成のみに使用）

---

## 変更履歴

バージョンごとの詳細な変更内容は [CHANGELOG.md](./CHANGELOG.md) を参照してください。

---

## ライセンス

MIT License（詳細は [LICENSE](./LICENSE) を参照）
