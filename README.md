# felt-new-year

**A New Year card for 2027, the Year of the Sheep, made of needle felt in your browser. Your dog or cat can sit next to the sheep.**

[**Make a card**](https://nishida-s-08.github.io/felt-new-year/)

![Four postcards. In each a felt sheep with curled horns sits beside a rice cake and a pet: a Shiba, a calico cat, an apricot poodle and a tuxedo cat. The greetings on the wall are felt letters too](media/cards.jpg)

Pick the greeting, the wall and who sits beside the sheep: one of twelve dog breeds, a cat in eight patterns, or nobody. A name can go on the little card in front.

- **Save picture** gives a postcard (1181 × 1748 pixels, 100 × 148 mm at 300 dpi) or a square picture for messages.
- **Save film** gives an 8 second loop. The sheep tilts its head and flicks its ears.
- **Send link** opens the same card for somebody else.

There is no account, and your cards are never uploaded. Send, post and print the cards as you like, for work too.

**Lunar New Year is February 6, 2027.** The [Lunar New Year version](https://nishida-s-08.github.io/felt-new-year/lunar/) has red lanterns, mandarins and red envelopes, with 新年快樂, 恭喜發財 and 羊年大吉 ([繁體中文](https://nishida-s-08.github.io/felt-new-year/zh/)).

**Just need a card?** Pick from [28 finished ones](https://nishida-s-08.github.io/felt-new-year/ready/).

## How it is made

No model files, no photographs and no image generator. The sheep is a list of balls and sticks in [`src/sheep.js`](src/sheep.js). The letters start as ordinary type: each character is drawn on a small canvas, turned into a map of how far every point is from the edge of a stroke, given some thickness, and then covered in wool like everything else.

The wool and the stop motion come from [needle-felt](https://github.com/nishida-s-08/needle-felt), the pets from [felt-dog](https://github.com/nishida-s-08/felt-dog) and [felt-cat](https://github.com/nishida-s-08/felt-cat), and the soft light from [long-exposure](https://github.com/nishida-s-08/long-exposure). The typeface is Zen Maru Gothic, under the [SIL Open Font License](src/OFL-ZenMaruGothic.txt).

```sh
npm install
node build.mjs          # writes site/
```

[日本語の説明](README.ja.md) · MIT licence

The hosted page counts visits with [GoatCounter](https://www.goatcounter.com/): page path, title, referring site and screen width, without cookies. Copies you host yourself are not counted.
