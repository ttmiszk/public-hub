# Ultima Slide Puzzle

完全オフラインで動作するサーバレス・PWA 対応のスライドパズルゲームです。Light / Dark / Pop の 3 テーマ、3x3 〜 7x7 の盤面サイズ、ローカル画像によるカスタムパズルに対応しています。

---

## 遊び方

1. **ゲームの開始**:
   - `src/index.html`（または配布パッケージの `dist/index.html`）をお好みのブラウザ（Chrome, Edge, Safari, Firefox 等）で開きます。ローカルサーバーやインターネット接続は不要です。
   - 画面下部のコントロール行から、盤面のサイズ（3x3 〜 7x7）を選択します。
   - `Start` ボタンを押すとパズルがシャッフルされ、タイマーと手数の計測が始まります。
   - タイルをクリック、またはキーボードの矢印キー／W, A, S, D キーで滑らかにスライドさせることができます。

2. **画像で遊ぶ**:
   - `Set Image` ボタンからお好きな画像を読み込み、`Apply` をクリックすると、ゲーム中の配置を維持したままパズルに画像が適用されます。
   - 選択した画像はすべてブラウザ上のローカル環境（メモリ内）のみで処理され、外部サーバーへ送信されることは一切ありません。
   - 画像を解除して数字のみのパズルに戻したい場合は、画像選択画面から `Remove Image` をクリックして確定します。
   - 画像パズルを遊ぶ際、`Show Numbers` の ON/OFF 切り替えにより、ガイド用の数字を表示・非表示できます。

3. **クリア**:
   - タイルをスライドさせ、正しい順序（右下が空欄）に並べ替えたらゲームクリアです。
   - クリア画面の `Close` ボタンを押すと、完成した画像をゆっくり眺めることができます。

4. **ベストスコアの記録と管理**:
   - 各盤面サイズおよびモード（通常／画像）の組み合わせごとに、**最小手数（Best Moves）**と**最短クリアタイム（Best Time）**が自動的にブラウザの `localStorage` に記録されます。
   - 記録データを消去したい場合は、画面上部の `ⓘ` (App Info) ボタンから `Clear Best Scores` を選択してください。

---

## PWA として利用する

HTTPS 環境（GitHub Pages 等）や `localhost` で配信すると、PWA（Progressive Web App）としてホーム画面へのインストールおよびオフラインキャッシュ起動が可能です。`file://` で直接開いた場合は Service Worker 登録を自動スキップし、エラーなしでそのままプレイできます。

---

## 開発・ビルド・配布

実行時に Node.js は不要ですが、ソース変更時のバンドルや配布パッケージ生成には Node.js (v20+) を使用します。

```bash
# 初回のみ依存パッケージ導入
npm install

# 開発ビルド（src/dist/app.bundle.js + sourcemap 生成）
npm run build

# 監視モードで開発ビルド
npm run watch

# PWA アイコン再生成（src/icons/）
npm run build:icons

# 単体テスト実行
npm test

# 配布パッケージ出力（dist/ フォルダ生成）
npm run build:dist

# 配布用 ZIP 生成（dist/ + release/ultima-slide-puzzle-v<version>.zip）
npm run build:zip
```

---

## 動作環境

- **対応ブラウザ**: 各種モダンブラウザ（Google Chrome, Microsoft Edge, Mozilla Firefox, Apple Safari の最新版）
- **動作要件**: JavaScript 有効化（完全オフライン動作）

---

## 変更履歴

バージョンごとの変更履歴は [CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## ライセンス

[MIT License](./LICENSE)
