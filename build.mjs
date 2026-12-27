// node build.mjs → site/（英日）。文はここ
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { COATS, DOTS } from './names.mjs'; import { READY } from './ready-list.mjs'
process.chdir(import.meta.dirname); const B = 'https://nishida-s-08.github.io/felt-new-year/'
const T = {
  en: { title: 'Year of the Sheep card maker: a felt sheep and your pet', desc: 'Make a New Year card for 2027, the Year of the Sheep. A needle-felted sheep, a rice cake, and your own dog or cat beside it. Save it as a postcard, a square picture or a short film. Free, no account.', sw: '日本語', h: 'A New Year card <span>with a felt sheep</span>', p: '2027 is the Year of the Sheep. Pick the words, and let your dog or cat join in. It is made in your browser and nothing is uploaded.', words: 'Words', wordss: { happy: 'Happy New Year', year: '2027', akemashite: 'あけまして おめでとう', kinga: '謹賀新年', gasho: '賀正', geishun: '迎春', none: 'None' }, mate: 'Who is with the sheep?', mates: { none: 'Just the sheep', dog: 'A dog', cat: 'A cat' }, breed: 'Breed', coat: 'Coat', pattern: 'Pattern', eyes: 'Eyes', wall: 'Wall', walls: { white: 'White', red: 'Red', green: 'Green', sky: 'Sky', pink: 'Pink', night: 'Night' }, shape: 'Shape', shapes: { square: 'Square', card: 'Postcard' }, name: 'Name on the little card', ph: 'The Bakers', pic: 'Save picture', vid: 'Save film', link: 'Send link', use: 'Send it, post it or print it as much as you like, for work too. The postcard is 1181 × 1748 pixels, which prints sharp at 100 × 148 mm.', dog: 'Your dog, in felt', cat: 'Your cat, in felt', foot: 'The wool is made with', foot2: 'More things to open in a browser', breeds: { shiba: 'Shiba', poodle: 'Toy poodle', chihuahua: 'Chihuahua', dachs: 'Dachshund', pom: 'Pomeranian', french: 'French bulldog', schnauzer: 'Schnauzer', shihtzu: 'Shih Tzu', corgi: 'Corgi', golden: 'Retriever', beagle: 'Beagle', pug: 'Pug' }, coats: { red: 'Red', black: 'Black', cream: 'Cream', apricot: 'Apricot', white: 'White', silver: 'Silver', tan: 'Tan', choco: 'Chocolate', orange: 'Orange', fawn: 'Fawn', pied: 'Pied', blue: 'Blue', pepper: 'Salt and pepper', gold: 'Gold', tri: 'Tricolour', lemon: 'Lemon and white' }, patterns: { solid: 'One colour', tabby: 'Tabby', tabbywhite: 'Tabby and white', tuxedo: 'Tuxedo', calico: 'Calico', tortie: 'Tortie', point: 'Siamese', patches: 'White with patches' }, furs: { black: 'Black', grey: 'Grey', blue: 'Blue grey', silver: 'Silver', white: 'White', cream: 'Cream', orange: 'Orange', brown: 'Brown' }, eye: { amber: 'Amber', green: 'Green', blue: 'Blue', copper: 'Copper', odd: 'One of each' },
    js: { shooting: 'Taking the picture…', filming: 'Filming, %%', packing: 'Eight more seconds…', saved: 'Saved', fail: 'That did not work. Please try again, or take a screenshot.', novideo: 'This browser cannot save films. The picture works.', copied: 'Link copied. It opens this card', nogl: 'Your browser could not start 3D, so the card cannot be made here. Try a recent Chrome, Edge or Safari.', alt: 'A felt sheep on a wooden shelf with a New Year rice cake' } },
  ja: { title: '未年の年賀状・年賀画像を羊毛フェルトで作る（2027年・無料）', desc: '2027年は未年。羊毛フェルトの羊と鏡餅の横に、うちの犬や猫を並べた年賀状が作れます。はがきの大きさ、LINE で送れる正方形の画像、短い動画で保存できます。無料、登録なし。', sw: 'English', h: '<span>羊毛フェルトの羊で、</span><span>未年の年賀状</span>', p: '文字を選んで、うちの犬や猫も並べられます。すべてお使いのブラウザの中で作るので、どこにも送信されません。', words: '文字', wordss: { akemashite: 'あけましておめでとう', kinga: '謹賀新年', gasho: '賀正', geishun: '迎春', happy: 'Happy New Year', year: '2027', none: '文字なし' }, mate: '羊と一緒に写る子', mates: { none: '羊だけ', dog: '犬', cat: '猫' }, breed: '犬種', coat: '毛の色', pattern: '柄', eyes: '目', wall: '壁', walls: { white: '白', red: '赤', green: '緑', sky: '空色', pink: 'ばら色', night: '夜' }, shape: '形', shapes: { square: '正方形（LINE など）', card: 'はがき' }, name: '名札に入れる名前', ph: '山田家', pic: '画像を保存', vid: '動画を保存', link: 'リンクを送る', use: '送る・投稿する・印刷する、どれも自由です。お店や会社の年賀状にも使えます。はがきは 1181×1748 ピクセルで、100×148mm にきれいに印刷できます。', dog: 'うちの犬を、羊毛フェルトに', cat: 'うちの猫を、羊毛フェルトに', foot: '羊毛を作っている部品：', foot2: 'ブラウザで開けるほかの作品', breeds: { shiba: '柴犬', poodle: 'トイプードル', chihuahua: 'チワワ', dachs: 'ダックス', pom: 'ポメラニアン', french: 'フレンチブル', schnauzer: 'シュナウザー', shihtzu: 'シーズー', corgi: 'コーギー', golden: 'レトリバー', beagle: 'ビーグル', pug: 'パグ' }, coats: { red: '赤茶', black: '黒', cream: 'クリーム', apricot: 'アプリコット', white: '白', silver: 'シルバー', tan: '薄茶', choco: 'チョコ', orange: 'オレンジ', fawn: 'フォーン', pied: '白黒', blue: 'ブルー', pepper: 'ソルト＆ペッパー', gold: '金茶', tri: '3色', lemon: 'レモン＆ホワイト' }, patterns: { solid: '単色', tabby: 'しま', tabbywhite: 'しまと白', tuxedo: 'ハチワレ', calico: '三毛', tortie: 'さび', point: 'シャム', patches: 'ぶち' }, furs: { black: '黒', grey: 'グレー', blue: '青みのグレー', silver: 'シルバー', white: '白', cream: 'クリーム', orange: '茶トラの茶', brown: 'こげ茶' }, eye: { amber: '琥珀', green: '緑', blue: '青', copper: '銅', odd: '左右ちがう色' },
    js: { shooting: '撮っています…', filming: 'コマ撮り中 %%', packing: 'あと8秒で仕上がります', saved: '保存しました', fail: 'うまくいきませんでした。もう一度試すか、画面を撮ってください。', novideo: 'このブラウザでは動画を保存できません。画像は保存できます。', copied: 'リンクをコピーしました。開くとこの年賀状が出ます', nogl: 'このブラウザでは3Dを動かせないため、年賀状を作れません。新しい Chrome・Edge・Safari でお試しください。', alt: '木の棚に座った羊毛フェルトの羊と鏡餅' } },
}
const DOT = { black: '#262324', grey: '#85837f', blue: '#6d7680', silver: '#b9b6b0', white: '#f6f1e6', cream: '#e2c7a0', orange: '#cf8240', brown: '#7d5b42', amber: '#d49a2a', green: '#8fa545', copper: '#b0622a', odd: 'linear-gradient(90deg,#6fa5c8 50%,#d49a2a 50%)', none: 'transparent', red: '#b0402f', teal: '#3d6a6b', navy: '#3b4a73', mustard: '#c4922e', pink: '#cf8090', sage: '#b9c4b4', rose: '#d9a9a0', sky: '#a9bccb', straw: '#d8c08a', night: '#4b5670' , white2: '#e6dcc6', red2: '#a63d33', green2: '#3f5a52', sky2: '#a9bccb', pink2: '#d9a9a0', night2: '#4b5670' }, first = { mate: 'none', breed: 'shiba', pattern: 'tabbywhite', fur: 'orange', eyes: 'green', wall: 'red', shape: 'square' }
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
const page = (l) => { const t = T[l], ja = l === 'ja', up = ja ? '../' : './', self = B + (ja ? 'ja/' : ''), P = 'https://nishida-s-08.github.io/', j = ja ? 'ja/' : ''
  const set = (key, title, O, kind, who = '') => { const on = first[key] ?? Object.keys(O)[0]; return `<fieldset id="${key}" class="${kind}"${who ? ` data-for="${who}" hidden` : key.startsWith('coat-') ? ' hidden' : ''}><legend>${title}</legend><div>${Object.entries(O).map(([v, n]) => `<label${kind === 'dots' ? ` title="${n}"` : ''}><input type="radio" name="${key}" value="${v}"${on === v ? ' checked' : ''}>${kind === 'dots' ? `<i style="background:${key.startsWith('coat-') ? DOTS[key.slice(5) + '-' + v] : key === 'wall' ? DOT[v + 2] : key === 'eyes' && v === 'blue' ? '#6fa5c8' : DOT[v]}"></i><span class="sr">${n}</span>` : kind === 'faces' ? `<img src="${up}media/${v}.jpg" width="160" height="160" alt="" loading="lazy"><span>${n}</span>` : `<span>${n}</span>`}</label>`).join('')}</div></fieldset>` }
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title>
<meta name="description" content="${esc(t.desc)}"><meta name="theme-color" content="#a63d33">
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="en" href="${B}"><link rel="alternate" hreflang="ja" href="${B}ja/">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${B}media/og-${l}.jpg"><meta property="og:url" content="${self}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}media/icon.png"><link rel="stylesheet" href="${up}style.css">
</head>
<body>
<div id="view"><div id="stage" data-shape="square"><img src="${up}media/first-${l}.jpg" alt="" width="1000" height="1000"></div></div>
<main>
<a class="lang" href="${ja ? '../' : 'ja/'}" lang="${ja ? 'en' : 'ja'}">${t.sw}</a>
<h1>${t.h}</h1><p>${t.p}</p>
<form id="pick" autocomplete="off">
${set('words', t.words, t.wordss, 'words')}
${set('mate', t.mate, t.mates, 'words')}
${set('breed', t.breed, t.breeds, 'faces', 'dog')}
${Object.keys(COATS).map((b) => set('coat-' + b, t.coat, Object.fromEntries(COATS[b].map((c) => [c, t.coats[c]])), 'dots')).join('\n')}
${set('pattern', t.pattern, t.patterns, 'faces', 'cat')}
${set('fur', t.coat, t.furs, 'dots', 'cat')}
${set('eyes', t.eyes, t.eye, 'dots', 'cat')}
${set('wall', t.wall, t.walls, 'dots')}
${set('shape', t.shape, t.shapes, 'words')}
<label class="name"><span>${t.name}</span><input name="name" maxlength="16" placeholder="${t.ph}" enterkeyhint="done"></label>
</form>
<footer><p><a href="ready/">${ja ? 'できあがった年賀状から選ぶ（28組）' : 'Pick from 28 finished cards'}</a></p><p>${t.use}</p><p><a href="${P}felt-dog/${j}">${t.dog}</a></p><p><a href="${P}felt-cat/${j}">${t.cat}</a></p><p>${t.foot} <a href="${P}needle-felt/${j}">needle-felt</a></p><p><a href="${P}${j}">${t.foot2}</a></p></footer>
</main>
<div id="keep"><p id="say" role="status"></p><button id="pic" type="button">${t.pic}</button><button id="vid" type="button">${t.vid}</button><button id="link" type="button">${t.link}</button></div>
<script type="application/json" id="tx">${JSON.stringify(t.js).replaceAll('<', '\\u003c')}</script>
<script type="module" src="${up}app.js"></script>
</body>
</html>
` }
fs.rmSync('site', { recursive: true, force: true }); fs.mkdirSync('site/ja', { recursive: true }); fs.cpSync('media', 'site/media', { recursive: true }); fs.copyFileSync('src/style.css', 'site/style.css'); fs.writeFileSync('site/index.html', page('en')); fs.writeFileSync('site/ja/index.html', page('ja'))
// できあがった年賀状の一覧
const RT = {
  en: { title: '28 free New Year cards for 2027, the Year of the Sheep', desc: 'Finished New Year cards with a needle-felted sheep and a dog or cat. Postcard size for printing and a square picture for messages. Free, for personal and business use.', h: '<span>Year of the Sheep cards,</span> <span>ready to send</span>', p: '28 cards with a felt sheep: twelve breeds of dog, ten cats, and the sheep on its own. Each comes as a postcard (1181 × 1748 pixels, for 100 × 148 mm) and as a square picture.', use: 'Free to send, post and print, for work too. No credit needed.', make: 'Change the words, the pet or the wall', card: 'Postcard', square: 'Square', own: 'Change it', more: 'More things to open in a browser', w: { akemashite: 'あけましておめでとう', kinga: '謹賀新年', gasho: '賀正', geishun: '迎春', happy: 'Happy New Year' }, g: ['Just the sheep', 'With a dog', 'With a cat'], alt: (n, w) => `New Year card: a felt sheep${n ? ' and ' + n : ''}, "${w}"` },
  ja: { title: '未年の年賀状 無料テンプレート28組（2027年・犬と猫も）', desc: '羊毛フェルトの羊と、柴犬・トイプードル・三毛猫などが並ぶ2027年（未年）の年賀状です。はがき印刷用と、LINE で送れる正方形の画像を無料で保存できます。会社やお店でも使えます。', h: '<span>未年の年賀状、</span><span>そのまま</span><span>使える28組</span>', p: '羊毛フェルトの羊だけの物が4組、犬と一緒の物が14組、猫と一緒の物が10組です。それぞれ、はがき印刷用（1181×1748ピクセル・100×148mm）と、LINE などで送れる正方形があります。', use: '送る、投稿する、印刷する、どれも無料です。会社やお店の年賀状にも使えて、クレジットもいりません。', make: '文字や犬・猫、壁の色を変えて作る', card: 'はがき', square: '正方形', own: '変えて作る', more: 'ブラウザで開けるほかの作品', w: { akemashite: 'あけましておめでとう', kinga: '謹賀新年', gasho: '賀正', geishun: '迎春', happy: 'Happy New Year' }, g: ['羊だけ', '犬と一緒', '猫と一緒'], alt: (n, w) => `未年の年賀状「${w}」羊毛フェルトの羊${n ? 'と' + n : ''}` } }
const ready = (l) => { const t = RT[l], T0 = T[l], ja = l === 'ja', up = ja ? '../../' : '../', self = `${B}${ja ? 'ja/' : ''}ready/`, who = (h) => { const q = new URLSearchParams(h), m = q.get('mate'); return m === 'dog' ? [1, ja ? `${T0.breeds[q.get('breed')]}（${T0.coats[q.get('coat')]}）` : `${T0.breeds[q.get('breed')]}, ${T0.coats[q.get('coat')].toLowerCase()}`] : m === 'cat' ? [2, (() => { const p = q.get('pattern'), n = T0.patterns[p], c = T0.furs[q.get('fur')]; return ['calico', 'tortie'].includes(p) ? n + (ja ? '猫' : ' cat') : ja ? `猫（${n}・${c}）` : `Cat, ${n.toLowerCase()}, ${c.toLowerCase()}` })()] : [0, ''] }
  const L = READY.map((c) => { const [g, n] = who(c.hash); return { ...c, g, n, w: t.w[c.words] } }), ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.title, url: self, hasPart: L.map((c) => ({ '@type': 'ImageObject', name: t.alt(c.n, c.w), contentUrl: `${B}ready/${c.id}-card.jpg`, thumbnailUrl: `${B}ready/s/${c.id}.jpg`, license: self + '#use', acquireLicensePage: self + '#use', creditText: 'nishida-s-08', creator: { '@type': 'Person', name: 'nishida-s-08' }, copyrightNotice: 'nishida-s-08' })) }
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title>
<meta name="description" content="${esc(t.desc)}"><meta name="theme-color" content="#a63d33">
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="en" href="${B}ready/"><link rel="alternate" hreflang="ja" href="${B}ja/ready/">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${B}media/og-${l}.jpg"><meta property="og:url" content="${self}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}media/icon.png"><link rel="stylesheet" href="${up}pictures.css">
<script type="application/ld+json">${JSON.stringify(ld).replaceAll('<', '\\u003c')}</script>
</head>
<body>
<header><a class="lang" href="${ja ? '../../ready/' : '../ja/ready/'}" lang="${ja ? 'en' : 'ja'}">${ja ? 'English' : '日本語'}</a>
<h1>${t.h}</h1><p>${t.p}</p><p id="use">${t.use}</p><p><a class="go" href="../">${t.make}</a></p></header>
<main>${t.g.map((g, i) => `<section><h2>${g}</h2><ul class="cards">${L.filter((c) => c.g === i).map((c) => `<li><a class="card" href="${up}ready/${c.id}-card.jpg" download><img src="${up}ready/s/${c.id}.jpg" width="420" height="622" loading="lazy" alt="${esc(t.alt(c.n, c.w))}"></a><b>${c.n || c.w}</b><p><a href="${up}ready/${c.id}-card.jpg" download>${t.card}</a> <a href="${up}ready/${c.id}-square.jpg" download>${t.square}</a> <a href="../#${c.hash.replaceAll('&', '&amp;')}">${t.own}</a></p></li>`).join('')}</ul></section>`).join('\n')}</main>
<footer><p><a href="https://nishida-s-08.github.io/${ja ? 'ja/' : ''}">${t.more}</a></p></footer>
</body>
</html>
` }
fs.cpSync('ready', 'site/ready', { recursive: true }); fs.copyFileSync('src/pictures.css', 'site/pictures.css'); fs.mkdirSync('site/ja/ready', { recursive: true }); fs.writeFileSync('site/ready/index.html', ready('en')); fs.writeFileSync('site/ja/ready/index.html', ready('ja'))
execFileSync('node_modules/.bin/esbuild', ['src/main.js', '--bundle', '--minify', '--format=esm', '--target=es2022', '--charset=utf8', '--legal-comments=eof', '--alias:three=' + fs.realpathSync('node_modules/three'), '--log-level=warning', '--outfile=site/app.js']); console.log('site')
