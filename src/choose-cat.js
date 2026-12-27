// choose.js：画面で選んだ物を、猫の作り方に直す。共有カードの名前もここ
export const WALLS = { none: null, sage: '#b9c4b4', rose: '#d9a9a0', sky: '#a9bccb', straw: '#d8c08a', night: '#4b5670' }, COLLARS = { none: null, red: '#b0402f', teal: '#3d6a6b', navy: '#3b4a73', mustard: '#c4922e', pink: '#cf8090' }
// 三毛とさびは毛の色が決まっている。ぶちは白地に選んだ色、シャムは顔や足先が選んだ色
export const cat = (s) => ({ ...s, base: s.pattern === 'point' ? (s.coat === 'white' ? 'white' : 'cream') : s.pattern === 'tortie' ? 'black' : s.pattern === 'patches' ? 'white' : s.coat, mark: s.pattern === 'patches' ? (s.coat === 'white' ? 'grey' : s.coat) : s.pattern === 'point' ? ({ black: 'dark', white: 'silver', cream: 'orange' }[s.coat] ?? s.coat) : 'auto', collar: COLLARS[s.collar] })
export const cardId = (s) => [s.pattern, ...(['calico', 'tortie'].includes(s.pattern) ? [] : [s.coat]), ...(s.fur === 'long' ? ['long'] : [])].join('-')
