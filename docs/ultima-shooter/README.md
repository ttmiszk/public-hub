# Ultima Shooter

Webブラウザ上で動作する、Three.js を用いた完全オフライン・PWA 対応の 3D 縦スクロールシューティングゲームです。

© 2026 Ultima Architect Inc.

---

## 概要

HTML5 / CSS3 / JavaScript (ES Modules)、Three.js (r128 ローカル同梱)、および Web Audio API を使用して構築されています。  
開発時のみ `esbuild` で単一 IIFE バンドル（`src/dist/app.bundle.js`）を生成する構成のため、**実行時は Node.js もローカルサーバーも外部通信も一切不要**です。`src/index.html`（または配布パッケージの `dist/index.html`）をブラウザで直接開くだけですぐにプレイでき、HTTPS / `localhost` 配信時は PWA としてインストール・オフラインキャッシュ起動にも対応します。

---

## 主な特徴

- **完全オフライン & PWA 対応**:
  - 外部 CDN や Google Fonts へのネットワーク通信ゼロ。`src/index.html` の `file://` 直接起動でエラーなく即時起動。
  - HTTPS / `localhost` 配信時は Web App Manifest と Service Worker によりインストール・全アセット（Three.js・BGM 含む）キャッシュ起動に対応（`file://` 起動時は Service Worker 登録を安全にスキップ）。
- **責務分離された ES Modules アーキテクチャ**: `Game` をオーケストレーターとし、`EntityManager` / `CollisionManager` / `UIManager` / `DebugManager` / `ScoreManager` / `TouchController` / `MaterialLibrary` 等に責務を分割した高い保守性・拡張性。
- **高品質 3D モデリング & AAA PBR シェーディング**:
  - 512px プロシージャル PBR マップ（Albedo / 法線 / 粗さ / 金属 / 発光）、ステージ別 IBL 環境マップ、5 灯ライティングリグ、および `AUTO / ULTRA / HIGH / MEDIUM / LOW` 画質プリセット＆動的スケーリングを搭載。
  - クリアコート＆可動カナード／フラップ／武装ポッドを備えた次世代ステルス戦闘機、ハードサーフェス造形の敵機 10 種・3 フェーズ変形の大型ボス 3 体・鉱脈結晶付き小惑星・ホログラムリング付き 4 種アイテムを構築。
  - ACES Filmic トーンマッピング・選択的 HDR ブルーム・`InstancedMesh` ベースの 5 ビート VFX（スパークストリーク・金属デブリ・スピードライン・3D 衝撃波シェル）を搭載。
- **3 種類のカメラ視点切替（`CHASE` / `CENTER LOCK` / `COCKPIT`）**:
  - 起動時は標準の `CHASE VIEW`（後方追尾）から開始し、プレイ中にいつでも後方追尾・自機中央固定・一人称コックピット視点へ切替可能。
  - コックピット視点では、弾道と一致する中央ボアサイト照準・3D カーブ先読み方向シェブロン＆人工水平儀を備えた HUD コンバイナーと、3 画面 MFD 計器盤を表示。
- **アーケードゲームシステム（コンボ・グレイズ・ブースト）**:
  - 連続撃破で最大 `x5.0` まで上昇するコンボ倍率、敵弾かすりでスコア＆ブーストが回復するグレイズボーナス、高速ブースト＆緊急回避アクションを搭載。
- **レスポンシブ & モバイルブラウザ対応**:
  - 狭幅・縦長画面では水平視界を維持するようカメラの垂直 FOV を自動拡張（通常 16:9 等のデスクトップ画面は基準 FOV 72° を維持）。
  - 画面解像度・セーフエリアに応じた HUD 自動縮小スケール調整。
  - タッチデバイス向けに、仮想アナログジョイスティック・`FIRE`・`BOOST`・`CAM`（視点切替）・`PAUSE`（ポーズ）ボタンを自動表示。コックピット視点時は縦向き／横向きそれぞれで計器盤とタッチ UI が重ならないレイアウトへ自動調整。
- **真の 3D 空間カーブ洞窟生成 & 環境演出**:
  - 決定論的シードに基づく左右（ヨー）・上下（ピッチ）・バンク（ロール）を伴う非自己交差 3D カーブ洞窟を動的生成し、構造アーチリブ・誘導ライトガイド・巨大結晶障害物・浮遊岩を配置。ボス戦前には広大な水平ドームアリーナへ滑らかに遷移。
- **Web Audio API プロシージャルサウンド**: 効果音・BGM をプログラム処理および音声アセットで再生。
- **周回（ループ）システム**: 全 3 ステージをクリアすると難易度とゲーム進行速度が上昇した状態で次の周回（LOOP）へ突入。
- **ローカルランキング機能**: `localStorage` にハイスコア TOP 10（スコア・名前・周回数・ステージ・日時）を永続化。
- **高パフォーマンス設計**: ObjectPool による弾・敵・アイテム・障害物・パーティクルの再利用と、可変 FPS / デルタタイム（上限キャップ付き）による安定したゲーム速度。
- **充実のデバッグパネル**: `SETTINGS` の `DEBUG MODE` を ON にすると表示される `DEBUG` ボタンから「DEBUG PANEL」を開き、ステージ選択、周回数変更、洞窟シード指定、無敵モード、最大パワー、即時ボス戦、`Boss Kill (K)`、`Stage Clear (L)`、`Spawn Enemy (E)`、FPS／テレメトリ表示等を設定可能（チート有効時やプレイ中に DEBUG パネルを開いたランはスコア記録を自動無効化）。

---

## 遊び方

### 起動方法（オフライン直接起動）

1. 本リポジトリをローカルにクローンまたはダウンロードします。
2. `src/index.html`（または配布パッケージの `dist/index.html`）をブラウザで直接開くだけでプレイできます（サーバー不要・外部通信ゼロ）。

### 開発・ビルド・配布パッケージ生成（開発者向け）

開発やリリース配布パッケージ生成には Node.js (v20+) を使用します。

```bash
# 初回のみ依存パッケージ（esbuild）をインストール
npm install

# PWA アイコン生成（src/icons/ へ SVG / PNG を生成）
npm run build:icons

# 開発ビルド（src/dist/app.bundle.js + sourcemap + バージョン同期）
npm run build

# 開発中の自動再ビルド（ファイル監視）
npm run watch

# 単体テスト実行
npm test

# リリース配布パッケージ出力（dist/ フォルダへ実行必須ファイルとドキュメントを出力）
npm run build:dist

# リリース配布用 ZIP パッケージ出力（release/ultima-shooter-v<version>.zip）
npm run build:zip
```

---

## 操作方法

本ゲームは **キーボード**、**ゲームパッド（XInput 対応コントローラー等）**、および **タッチ操作（モバイルブラウザ）** に対応しています。

### キーボード操作

- **`↑` `↓` `←` `→`** または **`W` `A` `S` `D`**: 自機の移動
- **`Space`**: ショット発射（押しっぱなし連射） / メニュー決定
- **`Shift`**: ブースト／緊急回避
- **`C`**: カメラ視点切替（後方追尾 → 自機中心固定 → 一人称コックピット）
- **`Enter`**: メニュー決定
- **`Esc`**: ポーズ / ポーズ解除 / モーダルキャンセル

### ゲームパッド操作

- **左スティック** または **十字キー (D-Pad)**: 自機の移動 / メニューフォーカス移動
- **A ボタン** または **RT (R2)**: ショット発射 / メニュー決定
- **B ボタン** / **L1 (LB)** / **R1 (RB)**: ブースト／緊急回避（メニュー時は B でキャンセル）
- **Y ボタン**: カメラ視点切替
- **START ボタン**: ゲーム開始 / ポーズ / ポーズ解除

### タッチ操作（モバイルブラウザ）

タッチ対応端末でプレイを開始すると、画面上にタッチコントローラーが自動表示されます（マルチタッチ対応）。

- **画面左下（仮想アナログジョイスティック）**: 自機の移動（指を離すと中央復帰）
- **画面右下（`FIRE` / `BOOST` ボタン）**: ショット発射（押しっぱなし連射） / ブースト・緊急回避
- **画面右上（`CAM` / `PAUSE` ボタン）**: カメラ視点切替 / ポーズ・ポーズ解除（`DEBUG MODE` ON 時は `DEBUG` ボタンも併記）

---

## カメラ視点モード

プレイ中に **`C` キー** / **ゲームパッド `Y`** / **モバイル `CAM` ボタン** で 3 種類の視点を順番に切り替えられます。

1. **CHASE VIEW（後方追尾視点）**: 自機の後方から滑らかに追従する標準視点。
2. **CENTER LOCK VIEW（自機中心固定視点）**: 自機を画面中央に固定し、周囲の洞窟空間をダイナミックに捉える後方視点。
3. **COCKPIT VIEW（一人称コックピット視点）**: 弾道と一致する中央ボアサイト照準・人工水平儀付き HUD コンバイナーと、左上の通常 HUD を統合した 3 画面 MFD 計器盤で操縦する没入型視点。

---

## ステージ構成 & 周回システム

全 3 ステージで構成され、各ステージで一定距離の進行と敵撃破ポイント（POINT）を達成するとボス戦へ突入します。ボスを撃破するとステージクリアです。

1. **STAGE 1: Grasslands**（ボス: `GREEN TITAN`）  
   基本ステージ。広めの洞窟空間で基本操作と敵ウェーブに適応。
2. **STAGE 2: Ocean**（ボス: `BLUE LEVIATHAN`）  
   障害物（浮遊岩・クリスタル鉱脈）の増加と狙撃型の敵が登場する中盤ステージ。
3. **STAGE 3: Void Cave**（ボス: `VOID OVERLORD`）  
   急激な狭窄や激しいうねりを持つ高難度洞窟ステージ。

> [!NOTE]
> **周回 (LOOP) システム**: STAGE 3 をクリアすると周回数（LOOP 2, LOOP 3 ...）がインクリメントされ、敵の移動速度・出現頻度・弾速・ボス HP・ゲーム進行速度がスケールアップした状態で STAGE 1 から継続します。

---

## アイテムとパワーアップ

敵撃破時のドロップや空間上から出現するアイテムを取得することで自機を強化・回復できます。一定距離に近づくと自動で吸い寄せ（マグネット）が働きます。

- **HEAL（レッド / ハート型）**: ライフ（HP）回復
- **BULLET（シアン / クリスタル型）**: 弾薬補充
- **POWERUP（マゼンタ / パワーコア型）**: ショット強化（Lv.1: シングル → Lv.2: ツイン → Lv.3: 3方向スプレッド）
- **BARRIER（イエロー / スター型）**: 一定時間（10秒間）回転ハニカム型エネルギーシールド＆公転ドローンを展開し、敵への体当たり撃破が可能

---

## 敵キャラクター

- **TYPE-A (Straight)**: 直線的に前進してくる基本敵。
- **TYPE-B (Zigzag)**: 左右にジグザグ蛇行しながら進軍する敵。
- **TYPE-C (Charger)**: 自機に向かって高速で直線突撃してくる特攻敵。
- **TYPE-D (Shooter)**: 一定距離で停止し自機へ弾を発射する射撃敵。
- **TYPE-E (Sniper)**: 遠距離で停止し高精度の狙撃弾を連射後、後退する敵。
- **TYPE-F (Helix)**: 螺旋を描きながら進軍するトリッキーな敵。
- **BOSS**: 複数フェーズ・段階的弾幕・極太ビーム攻撃を持つ大型要塞（各ステージ固有の 3 体）。

---

## ディレクトリ構成

```text
ultima-shooter/
├── AGENTS.md                     # AI協働開発ガイド・作業起点
├── CHANGELOG.md                  # 変更履歴（Keep a Changelog 形式）
├── DESIGN.md                     # 詳細設計書
├── LICENSE                       # ライセンス情報 (MIT)
├── PLAN.md                       # フェーズ別開発計画
├── README.md                     # プロジェクト説明書（本ファイル）
├── TODO.md                       # ロードマップ・将来拡張アイデア
├── package.json                  # 開発ビルド・テスト・バージョン管理
├── scripts/
│   ├── build.mjs                 # esbuild 単一 IIFE バンドル + バージョン同期
│   ├── build-dist.mjs            # dist/ および release/*.zip 配布パッケージ生成
│   └── generate-icons.mjs        # 外部依存ゼロの PWA アイコン生成
├── tests/
│   └── sample.test.mjs           # Node.js 標準単体テスト
├── dist/                         # リリース配布用出力先（npm run build:dist）
├── release/                      # リリース配布用 ZIP 出力先（npm run build:zip）
└── src/                          # アプリ本体（file:// 直接起動 & PWA 配信対象）
    ├── index.html                # ゲームエントリーポイント（PWA・コックピットMFD・タッチUI含む）
    ├── manifest.json             # Web App Manifest
    ├── sw.js                     # Service Worker（全アセットプリキャッシュ・自動バージョン同期）
    ├── icons/                    # PWA アイコン (icon.svg / icon-192.png / icon-512.png / apple-touch-icon.png)
    ├── assets/                   # BGM音声アセット (bgm_stage*.mp3 / bgm_boss*.mp3)
    ├── css/
    │   └── style.css             # UIスタイル・レスポンシブ・コックピットMFD & タッチUI定義
    ├── dist/
    │   └── app.bundle.js         # esbuild 出力の単一 IIFE バンドル
    └── js/
        ├── main.js               # エントリーポイント・バージョン同期・PWA登録・初期化
        ├── pwa.js                # プロトコル判定付き Service Worker 安全登録
        ├── game.js               # メインゲームループ・状態遷移・各マネージャー統括
        ├── config.js             # APP_CONFIG / GameState / GameConfig（ゲーム定数一元管理）
        ├── entityManager.js      # 弾・敵・アイテム・障害物・ボス・洞窟壁の統合管理
        ├── collisionManager.js   # 当たり判定（球体・ボスビーム・バリア・クリスタル障害物・アイテム取得）
        ├── uiManager.js          # タイトル/通常HUD/コックピットMFD/ポーズ/ゲームオーバー/モーダル制御
        ├── debugManager.js       # デバッグパネル・チート判定・FPS計測・ショートカット管理
        ├── scoreManager.js       # ハイスコア & TOP 10 ランキングの localStorage 永続化
        ├── stageManager.js       # ステージ進行・テーマ適用・ボス出現・周回遷移管理
        ├── inputManager.js       # キーボード・ゲームパッド・タッチ入力の抽象化統合
        ├── touchController.js    # モバイル向け仮想ジョイスティック & タッチボタン制御
        ├── materialLibrary.js    # プロシージャルIBL環境マップ・PBRテクスチャ・共通ロフト造形
        ├── renderer.js           # Three.js レンダラー・ポストプロセス・動的画質・レスポンシブFOV
        ├── cameraController.js   # 3視点切替（追尾/中央固定/コックピット）・ロール演出・シェイク
        ├── playerModel.js        # 自機（次世代ステルス戦闘機）3Dモデルビルダー
        ├── player.js             # 自機移動・射撃・回転ハニカムバリア・壁面バウンド・状態管理
        ├── enemyModel.js         # 敵機 (TYPE-A〜F) ハードサーフェス3Dモデルビルダー
        ├── enemy.js              # 敵機 (TYPE-A〜F) ロジック
        ├── enemySpawner.js       # 敵ウェーブ・スポーンパターン制御
        ├── bossModel.js          # ステージボス3体の大型3Dモデルビルダー
        ├── boss.js               # ボス行動パターン・フェーズ・極太ビーム制御
        ├── bullet.js             # 自機弾・敵弾ロジック
        ├── item.js               # アイテム (HEAL, BULLET, POWERUP, BARRIER) 3Dモデル＆挙動
        ├── obstacle.js           # 浮遊岩の3D生成・遠距離フェードイン・移動制御
        ├── caveGenerator.js      # プロシージャル洞窟地形・断面計算・発光クリスタル鉱脈障害物生成
        ├── effect.js             # パーティクル・衝撃波リング・爆発演出
        ├── audioManager.js       # Web Audio API 音声再生エンジン
        ├── audioData.js          # 効果音・BGMプリセットデータ
        ├── objectPool.js         # GC最適化用汎用オブジェクトプール
        └── lib/                  # Three.js (r128) 本体 & Post-Processing ローカル同梱ライブラリ
```

---

## 変更履歴

バージョンごとの詳細な変更履歴は [CHANGELOG.md](./CHANGELOG.md) を参照してください。

---

## ライセンス & コピーライト

- **License**: [MIT License](./LICENSE)
- **Copyright**: © 2026 Ultima Architect Inc.
