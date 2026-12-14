# IRON CLIMB

レトロアーケードの明快なゲーム性を、Three.js による現代的な 3D ビジュアルと Web Audio API によるプロシージャル音響で再構築した、**完全オフライン・サーバレス動作対応**の 3D プラットフォームアクションゲームです。

> [!NOTE]
> ビルド済みバンドル（[`./src/dist/app.bundle.js`](./src/dist/app.bundle.js)）が同梱されているため、HTTP サーバーや Node.js、インターネット接続なしで、[`./src/index.html`](./src/index.html) をブラウザで直接開くだけでプレイできます。また、HTTPS / localhost 配信時は PWA としてのインストール・オフラインキャッシュにも対応しています。

---

## ゲームの概要

鉄骨の建設現場、巨大工場、そして機械塔を舞台に、迫りくる障害物や仕掛けをジャンプと梯子で切り抜けて頂上を目指す全 3 ステージ構成のアクションゲームです。

### ステージ構成

1. **STAGE 1: CONSTRUCTION SITE（巨大な建設現場）**
   - Z 字型の傾斜鉄骨と途切れ梯子を組み合わせた基本ステージ。
   - 最上段の重機ロボットゴリラ（`IRON KONG`）が投下する木樽や青色高速樽を飛び越え、あるいはパワーハンマーで粉砕しながら頂上を目指します。
2. **STAGE 2: INDUSTRIAL FACTORY（巨大な工場）**
   - ベルトコンベア、水平往復シャトル、垂直エレベーター、上下ピストンプレス、周期炎バーナーが登場。
   - 梯子を昇降して追跡するスパイク・チェイサーボットや、工場ボス（`FORGE LOADER MK-II`）が放つ鋼鉄ドラム缶をかわして最上階へ到達します。
3. **STAGE 3: FINAL TOWER（巨大な機械塔）**
   - 高圧電気ショック、炎バーナー、移動足場、チェイサーボットを突破し、最上層アリーナで大型ボス **OVERLORD MK-III** と対決します。
   - タイヤ投擲・鉄骨揺らし振動・衝撃波・迫撃砲をかわしながら 3 箇所のオーバーロードノードを起動し、鉄骨を崩落させてボスを撃破・救出するとステージクリアとなります。

### 主なゲームシステム

- **周回ループ＆難易度スケーリング**: STAGE 3 クリア後は `LOOP 2` 以降へ進むことができ、周回数に応じて敵の速度・出現頻度と獲得スコア倍率が段階的に上昇します。
- **スコア＆パワーアップ**:
  - 障害物の飛び越え回避（`+100`）、ボーナスアイテム取得（`+300`・累積 5 個ごとに **1UP**）。
  - パワーハンマーを取得すると `6.5` 秒間、樽やチェイサー等の障害物を破壊できます（`+500`）。
- **動的 3 視点カメラ＆品質自動最適化**:
  - プレイ中にいつでも 3 つの視点（`BEHIND` / `FOLLOW` / `OVERVIEW`）を切り替え可能。
  - 4 段階グラフィック品質ティア（`AUTO` / `ULTRA` / `HIGH` / `MEDIUM` / `LOW`）と FPS 上限設定（`AUTO` / `120` / `60` / `30`）により、PMREM HDR 環境マップ・MSAA 選択的ブルーム・シネマグレーディング・シャドウ解像度・パーティクル密度を環境や FPS に応じて自動最適化します。
  - 起動時およびステージ切替時はプログレスバー付きのローディング表示とシェーダー事前コンパイルを行い、プレイ中の引っかかりを防ぎます。
- **タイトル 3D ライブデモ＆サウンド**:
  - タイトル画面では背景で自律パトロール＆回避ジャンプを行うライブデモとシネマティックカメラが動作します。
  - ステージごとのオリジナルループ BGM 3 曲、ワンショットジングル 3 種、各種効果音を Web Audio API でリアルタイム合成します。

---

## 起動方法

### そのままプレイする（サーバー不要）

1. 本リポジトリ内の [`./src/index.html`](./src/index.html) を、PC の Web ブラウザ（Google Chrome / Microsoft Edge / Firefox 等）にドラッグ＆ドロップするか、ダブルクリックして開きます。
2. `./src/` フォルダ単体を別の PC へコピーした場合でも、同様に `index.html` を直接開くだけで動作します。

> [!TIP]
> ブラウザの自動再生ポリシーにより、サウンドはタイトル画面でのクリックやキー入力などの初回操作後に有効化されます。

### 開発・再ビルド・テストを行う場合

ソースコードを編集してバンドルを再生成したり、単体テストを実行したりする場合のみ Node.js（v22 以上推奨）を使用します。

```bash
# 依存パッケージのインストール
npm install

# 開発用バンドル生成（ソースマップ付き）
npm run build

# リリース用バンドル生成（minify 済み）
npm run build:release

# ファイル変更監視ビルド
npm run watch

# PWA アイコン生成（SVG / PNG）
npm run build:icons

# 配布用パッケージ出力（dist/）
npm run build:dist

# 配布用 ZIP パッケージ出力（release/iron-climb-v<version>.zip）
npm run build:zip

# 単体テストの実行（tests/*.test.mjs）
npm test
```

---

## 操作方法

キーボードとゲームパッド（Gamepad API：USB / Bluetooth 接続およびプレイ中の着脱検知に対応）の両方で操作できます。

### キーボード

| キー | 操作 |
|---|---|
| `←` / `→` | 左右移動・ポーズメニュー内の設定／音量調整 |
| `↑` / `↓` | 梯子を登る／降りる・メニュー項目の選択 |
| `Space` | ジャンプ |
| `Enter` | 決定・ゲーム開始・次周回スタート |
| `C` / `V` | カメラ視点の切り替え（`BEHIND` → `FOLLOW` → `OVERVIEW`） |
| `M` | サウンドのミュート ON / OFF |
| `H` | 操作説明モーダル（`HOW TO PLAY`）の開閉（タイトル画面） |
| `F3` | パフォーマンス計測 HUD（FPS / フレーム時間 / 品質ティア）の表示切替 |
| `Esc` | ポーズ / ポーズ解除・モーダルを閉じる |

### ゲームパッド

| 入力 | 操作 |
|---|---|
| 左スティック / 十字キー | 移動・梯子の昇降・メニュー操作（スティックはデッドゾーン `0.25` 設定済み） |
| `A` ボタン | ジャンプ / メニュー決定 |
| `Y` / `RB` ボタン | カメラ視点の切り替え |
| `Start` ボタン | ポーズ / ポーズ解除 |

> [!TIP]
> ポーズメニュー（`Esc` または `Start`）からは、ステージのリスタート、カメラ視点変更、ミュート、BGM / SE の個別音量調整（`←` / `→` またはスライダー）、グラフィック品質切替（`AUTO` / `ULTRA` / `HIGH` / `MEDIUM` / `LOW`）、FPS 上限切替（`AUTO` / `120` / `60` / `30`）、パフォーマンス HUD 表示切替を行えます。また、タイトル画面で `F9`、`Shift + D`、またはロゴを 3 回クリックすると、開始ステージ・初期残機・開始周回・無敵モードを切り替えられるテスト用メニューを開けます。

---

## ディレクトリ構成

```text
iron-climb/
├── package.json                # 開発時ビルド・配布・テスト設定（version マスター）
├── LICENSE                     # MIT ライセンス
├── CHANGELOG.md                # 変更履歴（Keep a Changelog 形式）
├── PLAN.md                     # 開発計画書
├── PLAN_draft.md               # 元要件定義書
├── DESIGN.md                   # モジュール・物理・ステージ技術設計書
├── AGENTS.md                   # 開発作業ガイド
├── README.md                   # 本ファイル
├── TODO.md                     # ロードマップ・将来拡張メモ
├── scripts/                    # ビルド・アイコン生成・配布出力スクリプト
├── dist/                       # 配布用パッケージ出力先（npm run build:dist）
├── release/                    # 配布用 ZIP 出力先（npm run build:zip）
├── tests/                      # Node.js 組み込みテストランナーによる単体テスト
│   ├── phase1.test.mjs
│   ├── phase2.test.mjs
│   ├── phase3.test.mjs
│   ├── phase4.test.mjs
│   ├── phase5.test.mjs
│   ├── phase6.test.mjs
│   ├── phase7.test.mjs
│   ├── qualityPipeline.test.mjs
│   └── sample.test.mjs
└── src/                        # アプリ本体（このフォルダ単体でオフライン動作可能）
    ├── index.html              # エントリー HTML（file:// 直接起動・PWA 対応）
    ├── manifest.json           # Web App Manifest
    ├── sw.js                   # Service Worker（HTTPS / localhost のみ登録）
    ├── icons/                  # PWA 用 SVG / PNG アイコン一式
    ├── css/
    │   └── style.css           # HUD・タイトル・モーダル用スタイルシート
    ├── dist/
    │   ├── app.bundle.js       # esbuild 出力の単一 IIFE バンドル（Three.js 同梱）
    │   └── app.bundle.js.map   # ソースマップ（dev ビルド時）
    └── js/
        ├── main.js             # エントリーポイント・起動処理
        ├── pwa.js              # プロトコル判定付き Service Worker 登録
        ├── config.js           # 物理定数・スコア・カメラ・音響・周回難易度設定
        ├── game.js             # ゲームループ・各マネージャーの統括
        ├── gameState.js        # ゲーム状態機械・スコア・残機・周回管理
        ├── inputManager.js     # キーボード＋Gamepad API 統合入力
        ├── attractDemo.js      # タイトル画面ライブデモ用自律 AI
        ├── physics.js          # 重力・ジャンプ・傾斜スロープ・搬送物理
        ├── collision.js        # 足場・梯子・壁・天井の衝突判定
        ├── cameraManager.js    # 3 視点カメラ・イントロ／クリア／ゲームオーバー演出カメラ
        ├── player.js           # プレイヤー制御・状態別アニメーション
        ├── enemy.js            # 樽・ドラム缶投擲敵および転がり障害物管理
        ├── hazardManager.js    # コンベア・移動足場・プレス・炎・電撃・チェイサーボット
        ├── boss.js             # STAGE 3 ボス「OVERLORD MK-III」および崩落演出
        ├── stageManager.js     # ステージ構築・ギミック更新・リソース解放（dispose）
        ├── audioManager.js     # Web Audio API 音響エンジン（SE＋BGM シーケンサー）
        ├── bgmTracks.js        # オリジナル BGM・ジングル楽曲データ
        ├── effectManager.js    # パーティクル・ポップアップ文字プール管理
        ├── uiManager.js        # HUD・各画面オーバーレイ・メニュー制御
        ├── graphics/
        │   ├── modelBuilder.js         # キャラクター・ボス・工業設備の 3D モデル構築
        │   ├── postProcessPipeline.js  # HDR MSAA・NaN サニタイズ・ブルーム・シネマグレーディング
        │   ├── qualityManager.js       # GPU 推定＆FPS 監視による 4 段階品質・FPS 上限制御
        │   └── textureFactory.js       # Canvas2D・Sobel 法線による PBR テクスチャ動的生成・キャッシュ
        └── stages/
            ├── stage1.js       # STAGE 1: CONSTRUCTION SITE 定義・背景
            ├── stage2.js       # STAGE 2: INDUSTRIAL FACTORY 定義・背景
            └── stage3.js       # STAGE 3: FINAL TOWER 定義・背景
```

---

## 使用ライブラリ

| ライブラリ | バージョン | 用途 |
|---|---|---|
| [Three.js](https://threejs.org/) | `^0.170.0` | WebGL 3D 描画、PBR マテリアル、シャドウ、ポストプロセス（`EffectComposer` / `UnrealBloomPass`）※実行用バンドルに同梱 |
| [esbuild](https://esbuild.github.io/) | `^0.24.0` | 開発時の ES Modules バンドルおよび IIFE 出力（`devDependencies` のみ、実行時は不要） |

---

## オフライン実行に関する説明

一般的な Web ブラウザはセキュリティ上の理由から、`file://` プロトコルで開いた HTML に対して `<script type="module">` の読み込みや `fetch()` / XHR による外部ファイル取得（`.glb` モデル、画像、音声ファイルなど）を CORS 制限でブロックします。

**IRON CLIMB** では以下の設計により、完全なオフライン・サーバレス環境での安定動作を実現しています。

1. **単一 IIFE バンドル方式**: `src/js/` 配下の ES Modules と Three.js 本体を開発時に `esbuild` で [`./src/dist/app.bundle.js`](./src/dist/app.bundle.js) へ結合し、[`./src/index.html`](./src/index.html) から通常の `<script defer>` タグで読み込んでいます。
2. **外部アセット非依存（ゼロ `fetch`）**:
   - **3D モデル**: 外部モデルファイルを読み込まず、Three.js ジオメトリの階層組み立て（[`modelBuilder.js`](./src/js/graphics/modelBuilder.js)）で構築しています。
   - **テクスチャ**: HTML5 Canvas によるプロシージャル生成＋キャッシュ（[`textureFactory.js`](./src/js/graphics/textureFactory.js)）でアルベド・バンプ・ラフネス・シェーダー表現を完結させています。
   - **BGM・効果音**: Web Audio API のオシレータ・ノイズ・リバーブ・コンプレッサーを用いたシンセサイザー＆シーケンサー（[`audioManager.js`](./src/js/audioManager.js) / [`bgmTracks.js`](./src/js/bgmTracks.js)）で生成しています。
3. **安全なストレージフォールバック**: ハイスコアや音量設定は `localStorage` に保存しますが、`file://` 環境のセキュリティ設定でストレージアクセスが制限されているブラウザでもエラーにならず、メモリ保持へ自動でフォールバックします。
4. **プロトコル判定付き PWA 対応**: `https:` / `localhost` / `127.0.0.1` で配信された場合のみ [`./src/sw.js`](./src/sw.js) を登録し、`file://` 直接起動時は登録をスキップしてコンソールエラーを防ぎます。

---

## ライセンス・変更履歴

- **ライセンス**: [MIT License](./LICENSE)
- **変更履歴**: [CHANGELOG.md](./CHANGELOG.md) を参照してください。
