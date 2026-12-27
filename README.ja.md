# felt-new-year（羊毛フェルトの羊で、未年の年賀状）

**2027年は未年。羊毛フェルトの羊の横に、うちの犬や猫を並べた年賀状が、ブラウザで作れます。**

[**年賀状を作る**](https://nishida-s-08.github.io/felt-new-year/ja/)

![はがきが4枚。角の巻いた羊毛フェルトの羊と鏡餅の横に、柴犬、三毛猫、トイプードル、ハチワレ猫が座っている。壁の「あけましておめでとう」「謹賀新年」「迎春」などの文字も羊毛フェルト](media/cards.jpg)

文字と壁の色、一緒に写る子を選びます。犬は12の犬種、猫は8つの柄から選べて、羊だけでも作れます。手前の名札には名前を入れられます。

- **画像を保存**：はがき（1181×1748ピクセル。100×148mm を300dpiで）か、LINE などで送れる正方形
- **動画を保存**：8秒でくり返す動画です。羊が首をかしげて、耳をぴくっと動かします
- **リンクを送る**：開いた人にも同じ年賀状が出ます

登録はいりません。絵や名前、選んだ内容は送信しません。送る、投稿する、印刷する、どれも自由です。お店や会社の年賀状にも使えます。

**旧正月（2027年2月6日）版**もあります：[英語](https://nishida-s-08.github.io/felt-new-year/lunar/)・[繁体字中国語](https://nishida-s-08.github.io/felt-new-year/zh/)。赤い提灯・みかん・紅包が付きます。

**すぐに送りたい人へ**：[できあがった年賀状 28組](https://nishida-s-08.github.io/felt-new-year/ja/ready/)から選べます。

## しくみ

3Dモデルのファイルも、写真も、画像生成AIも使っていません。羊は [`src/sheep.js`](src/sheep.js) に玉と棒を並べた物です。文字は、ふつうの書体を小さく描いて、線の縁からの距離を1点ずつ調べ、厚みを付けてから、ほかと同じように羊毛を生やしています。

羊毛とコマ撮りは [needle-felt](https://github.com/nishida-s-08/needle-felt)、犬と猫は [felt-dog](https://github.com/nishida-s-08/felt-dog) と [felt-cat](https://github.com/nishida-s-08/felt-cat)、やわらかい光は [long-exposure](https://github.com/nishida-s-08/long-exposure) です。書体は Zen Maru Gothic（[SIL Open Font License](src/OFL-ZenMaruGothic.txt)）です。

```sh
npm install
node build.mjs          # site/ ができます
```

[English](README.md) ・ MIT ライセンス

公開しているページでは、訪問数を [GoatCounter](https://www.goatcounter.com/) で数えています。送るのはページの場所と題名、どのサイトから来たか、画面の幅だけで、Cookie は使いません。ご自分で置いたページは数えません。
