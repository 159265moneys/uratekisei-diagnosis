# 裏適性診断 — Meta静止画案

## 納品構成

- フィード 3案（1080×1350）
- カルーセル 1組5枚（1080×1080）
- 編集可能なソース: `ads/index.html`, `ads/ads.css`, `ads/ads.js`
- 一覧: `ads/index.html`
- PNG: `exports/feed-01.png`〜`feed-03.png`、`exports/carousel-01.png`〜`carousel-05.png`
- 一覧画像: `exports/contact-sheet.png`
- OG画像: `exports/og-image.png`（1200×630）、編集用URL `ads/index.html?asset=og`

## フィード3案

| ID | コンセプト | メインコピー | 人物 |
| --- | --- | --- | --- |
| feed-01 | 能力と評価の不一致 | 任務は完遂。評価は据え置き。 | 不憫な忠犬 |
| feed-02 | 気遣いによる負担集中 | 「助かった」の数だけ、仕事が増える。 | もちもち密偵 |
| feed-03 | 隠れた能力への興味 | その才能、まだ機密。 | 主要4タイプ |

フィード01は生成りの人事書類風、02は暗い背景に次々と頼まれる通知、03は群像ポスター。全案に「裏適性診断」「20問 / 16タイプ」「診断する」を表示。

## カルーセル

1. 「あなたの裏の顔、何タイプ？」— 群像、入口
2. 「気が利く、で片づけるには有能すぎる。」— もちもち密偵
3. 「能力は一軍。扱いは雑。」— 不憫な忠犬
4. 「責任ばかりで、権限が足りない。」— ローマの番長
5. 「次は、才能がバレる職場へ。」— 診断CTA

## デザイン

- 黒 `#111112` / 朱赤 `#ec382f` / 生成り `#f1eee7`
- 大きな日本語タイポグラフィ、切り抜きの人物、短いタイプ名を主役にする。
- 作品名・出演者名・既存キャラクター名・既存ロゴを表示しない。
- 架空の年収、実績数、採用成功率、ユーザー評価は広告に掲載しない。
- 初期案は未配信。実際の配信結果に基づく効果主張は含まない。

## 書き出し手順

静的HTTPサーバーでプロジェクトルートを配信し、以下のURLを開く。

```text
ads/index.html?asset=feed-01
ads/index.html?asset=feed-02
ads/index.html?asset=feed-03
ads/index.html?asset=carousel-01
ads/index.html?asset=carousel-02
ads/index.html?asset=carousel-03
ads/index.html?asset=carousel-04
ads/index.html?asset=carousel-05
```

- 書き出し時は `#creative-artboard` のみをキャプチャ。
- サイズは `window.URA_AD_ASSETS` でも参照可能。
- `await window.URA_AD_READY` でフォント・使用スプライトの読み込みを待つ。
- 戻り値の `imagesReady` が `true` であることも確認。未生成画像がある状態で書き出さない。
- `document.documentElement.dataset.ready === 'true'` が待機完了の目印。
- PNGのカラープロファイルはsRGB、device scale factor 1を使用。
- ファイル名は上表IDに `.png` を加える。
- 自動書き出し: `node scripts/export-ads.cjs`。`playwright` と `sharp` が必要。外部配置の場合は `PLAYWRIGHT_MODULE` と `SHARP_MODULE` にモジュールの絶対パスを設定する。サーバーURLは `BASE_URL`、既定値は `http://127.0.0.1:8788`。
- ChromeまたはPlaywright付属Chromium以外の既存実行ファイルを使用する場合は `PLAYWRIGHT_EXECUTABLE_PATH` に指定する。

## 使用スプライト

すべて2×2セル、CSS `background-size:200% 200%` で使用。

| シート | 位置 | 人物 |
| --- | --- | --- |
| agents-0.webp | 左上 | ぺこぺこ無双 |
| agents-0.webp | 右上 | 不憫な忠犬 |
| agents-1.webp | 左上 | ローマの番長 |
| agents-1.webp | 右上 | もちもち密偵 |

## 配信設定案

- リンク先は公開LP。
- `utm_source=meta&utm_medium=paid_social&utm_campaign=uratekisei&utm_content=feed-01` 等でクリエイティブ識別。
- Employmentに該当する広告カテゴリと配信要件は、実配信時に広告管理画面の現行ルールを確認する。
- まず各クリエイティブのリンククリック率・診断開始率・20問完了率・LINE CTA押下率を比較。仮LINE CTAの状態では友だち追加数として計測しない。

## 書き出し検証

- 8広告とOGの全9面で指定サイズ、横方向のはみ出しなし、ローカルフォントと画像の読み込み、JavaScriptエラーなしを確認。
- フィード3案、全8面のコンタクトシート、OG画像を目視確認。
- フィード02は人物の髪と見出しの重なりを解消。OGは3人の顔が収まる配置へ修正。
- PNGは画質を落とさない可逆圧縮。元の生成画像には変更を加えていない。
