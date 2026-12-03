# 裏適性診断

「履歴書は、表の顔。」20問・16タイプの仕事スタイル診断と、Meta広告の静止画プロトタイプ。

- [診断LP](https://159265moneys.github.io/uratekisei-diagnosis/)
- [広告クリエイティブ一覧・PNG](https://159265moneys.github.io/uratekisei-diagnosis/ads/)
- [広告コンタクトシート](exports/contact-sheet.png)

## 実装

ビルド不要のHTML/CSS/JavaScript。全画面を同一HTML内で切り替えます。

1. ヒーロー＋診断開始ボタン
2. 7段階の丸選択で20問、回答進捗、前の質問、セッション内の途中再開
3. 診断完了→青い解析演出（約2.4秒、動きを抑える設定にも対応）
4. タイプ名＋人物イラスト、ぼかした詳細とLINE CTA

独自の4軸・16分類を使うエンタメ診断です。公式MBTIではなく、採用評価や科学的な適職・年収予測ではありません。回答はブラウザのsessionStorageに保存し、サーバーには送信しません。解析映像は判定処理を見せる演出です。

## 改訂版

公式ドラマ・映画サイトを参照し、日本の劇画漫画、白・黒・赤の全幅ポスター構成へ全面改稿。意味のない英字・軌道・スタンプを削除し、広告は群像／単独像／手元／対句／丸選択のカットを使い分けています。

独立レビューの経緯は [docs/critique-v2.md](docs/critique-v2.md)、参照方針は [docs/design-reference-v2.md](docs/design-reference-v2.md)。画風を揃えた16人、PC役の表情、同じ顔で別人という仕掛け、手元専用画、ヒーロー専用の一枚絵の群像を個別に修正しました。独立レビューは4回実施。

初期表示はヒーロー専用のAVIF一枚（約224KB）と初期フォント（約33KB）のみ。結果スプライト・本文用フォントは使用時に読み込みます。4G相当のコールドロード・CPU4倍低速・スマホ幅の3回計測は [docs/performance.json](docs/performance.json) に保存。数値は測定条件付きで、実機の速度を保証するものではありません。

## ファイル

|場所|内容|
|---|---|
|`index.html`, `style.css`, `app.js`|LP、診断UI、解析・結果画面|
|`data.js`|20問、16タイプ、純粋な採点関数|
|`config.js`|LINE URL、公開URL、解析演出時間|
|`assets/sprites/`|劇画版4枚の2×2透過スプライト、PNG/WebP/AVIF、手元専用画、セル対応表|
|`assets/source/`|画像生成の原本|
|`assets/fonts/`|初期33KBと本文用に分割したNoto Sans JP、OFLライセンス|
|`ads/`|編集可能な広告HTML/CSS/JSと一覧画面|
|`exports/`|フィード3案、カルーセル5枚、OG画像、画面プレビュー|
|`docs/`|診断仕様、制作意図、画像プロンプト、検証結果|
|`scripts/`|広告書き出し、ブラウザQA、フォント生成|

## ローカル起動

```sh
npm run dev
```

`http://127.0.0.1:8788/` を開く。広告一覧は `/ads/`。

## LINE接続

ユーザー指定により現在は仮CTA。押下で「LINE連携準備中」を表示します。

`config.js` の `lineUrl` に公式アカウントの `https://lin.ee/...` または `https://line.me/...` を入れると実リンクに切り替わります。**LINE上の診断結果配信は未接続**です。実接続にはMessaging API/LIFF等の結果引き継ぎと、配信するコンテンツの用意が必要です。

ぼかしは表示演出です。元データはクライアントに含まれ、アクセス制御・認証・課金ゲートにはなりません。年収・求人は架空のサンプルであり実在する募集・給与データではありません。実運用では、職種・経験・勤務地等を踏まえた根拠ある給与データと有効な求人に置き換えます。

## 広告

- フィード3案：1080×1350 PNG
- カルーセル1組5枚：1080×1080 PNG
- OG：1200×630 PNG
- 元のイラストは内蔵image_genで生成。全プロンプトは [docs/image-prompts.md](docs/image-prompts.md)。
- 画像生成原本と、CSSで参照する透過WebPを両方収録。

再書き出しは `playwright` と `sharp` を用意して静的サーバー起動後に実行：

```sh
npm run export:ads
```

外部の依存ライブラリを使う場合は `PLAYWRIGHT_MODULE` / `SHARP_MODULE` にモジュールの絶対パスを設定できます。詳細は [docs/creative-brief.md](docs/creative-brief.md)。

## 検証

```sh
npm test
npm run test:browser
```

採点7テスト（16タイプ全到達、反転項目、同点、未回答拒否など）と、Chrome系ブラウザで20問完走・途中再開・修正・解析・結果・LINE仮CTA・シェア・キーボード操作を確認。320/390/768/1440pxで全16タイプの結果を確認しています。結果は [docs/browser-qa.json](docs/browser-qa.json)。

## 公開

GitHub Pagesは `main` ブランチのルートを公開。`.nojekyll` により静的ファイルをそのまま配信します。定期実行・スケジュールは使用していません。

フォントはSIL Open Font License 1.1。詳細は [assets/fonts/OFL.txt](assets/fonts/OFL.txt)。
