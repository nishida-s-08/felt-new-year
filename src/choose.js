// choose.js：壁の色、その壁に合う文字の色、文字の並び、画像の大きさ
export const WALLS = { white: '#e6dcc6', red: '#a63d33', green: '#3f5a52', sky: '#a9bccb', pink: '#d9a9a0', night: '#4b5670' }, INK = { white: '#a8322a', red: '#f3e8d0', green: '#c89a3c', sky: '#a8322a', pink: '#a8322a', night: '#d2a545' }
// 旧正月は赤い壁に金の文字
export const LUNAR_INK = { ...INK, red: '#dda640', green: '#dda640' }
export const WORDS = { akemashite: [['あけまして', 0.62], ['おめでとう', 0.62]], kinga: [['謹賀新年', 0.8]], gasho: [['賀正', 1.02]], geishun: [['迎春', 1.02]], happy: [['Happy', 0.66], ['New Year', 0.66]], year: [['2027', 1.05]], lunar: [['Happy Lunar', 0.52], ['New Year', 0.52]], xinnian: [['新年快樂', 0.8]], gongxi: [['恭喜發財', 0.8]], yangnian: [['羊年大吉', 0.8]], none: [] }
// はがきは 100×148mm を 300dpi で
export const SHAPES = { square: [1600, 1600], card: [1181, 1748] }
