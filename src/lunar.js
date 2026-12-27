// lunar.js：旧正月の飾り。みかんと紅包（ホンバオ）、赤い提灯
import * as THREE from 'three'
import { felt, egg, limb, block, dent, patch, thread, random } from './wool/felt.js'
import { makeWords } from './sheep.js'
const RED = '#a92f28', GOLD = '#cf9c3e'
/* みかん2つと紅包2枚。鏡餅の代わりに置く */
export function makeGift() { const g = new THREE.Group(), R = random(11)
  const envelope = (x, z, turn, lean, roll, seed) => { const e = new THREE.Group(), h = 0.94, w = 0.6; e.add(felt([block([0, h / 2, 0], [w, h, 0.075], 0.03, RED), patch([0, h, 0.03], [0.34, 0.17, 0.08], '#93261f', { soft: 0.012 })], { detail: 60, fuzz: 0.016, lump: 0.012, loose: 130, hair: 0.045, seed })); const f = makeWords('福', { size: 0.36, color: GOLD }); f.position.set(0, 0.53, 0.045); e.add(f); e.position.set(x, roll ? 0.05 : 0, z); e.rotation.set(lean, turn, roll, 'YXZ'); g.add(e) }
  envelope(-0.1, -0.08, 0.12, -0.17, 0, 3); envelope(0.2, -0.24, 0.05, -0.2, -0.2, 5)
  for (const [x, y, z, r, tilt] of [[-0.31, 0.185, 0.3, 0.21, 0.12], [0.2, 0.175, 0.36, 0.2, -0.2]]) { const o = new THREE.Group(), turn = R() * 6; o.position.set(x, y, z); o.rotation.set(0.12, turn, tilt); o.add(felt([egg([0, 0, 0], [r, r * 0.88, r], '#d67f2c'), dent([0, r * 1.02, 0], r * 0.3, { blend: 0.05 })], { detail: 40, fuzz: 0.018, lump: 0.016, loose: 80, hair: 0.05, seed: 7 + x * 9 })); o.add(felt([limb([0, r * 0.76, 0], [0.012, r * 1.08, 0], 0.017, 0.014, '#5f6b38'), egg([0.1, r * 1.05, 0.02], [0.1, 0.02, 0.05], '#62753b', { turn: [0, 0, 0.28], blend: 0.015 }), egg([-0.06, r * 1.02, 0.06], [0.08, 0.02, 0.042], '#6e8044', { turn: [0, 0.8, -0.25], blend: 0.015 })], { detail: 34, fuzz: 0.012, lump: 0.005, loose: 20, hair: 0.035 })); g.add(o) }
  return g }
/* 提灯。つり下げた所を中心に揺らせる */
export function makeLantern(seed = 1) { const g = new THREE.Group(), y = -1, r = [0.4, 0.33, 0.4], base = egg([0, y, 0], r, RED), d = (x, Y, z) => base.d(x, Y, z) + 0.017 * (1 - Math.abs(Math.cos(Math.atan2(z, x) * 6))) ** 2
  const cap = (h) => limb([0, h - 0.025, 0], [0, h + 0.025, 0], 0.001, 0.001, GOLD), tube = (h) => ({ ...cap(h), d: (x, Y, z) => { const a = Math.hypot(x, z) - 0.15, b = Math.abs(Y - h) - 0.032; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 0.02 }, bound: [new THREE.Vector3(0, h, 0), 0.24], blend: 0 })
  g.add(felt([{ ...base, d, bound: [new THREE.Vector3(0, y, 0), 0.44] }, tube(y + 0.32), tube(y - 0.32)], { detail: 84, fuzz: 0.018, lump: 0.01, loose: 220, hair: 0.05, seed }))
  g.add(thread([[0, 3, 0], [0.004, y / 2, 0], [0, y + 0.34, 0]], '#8a2a22', 0.012)); g.add(felt([egg([0, y - 0.43, 0], [0.055, 0.05, 0.055], GOLD), ...Array.from({ length: 7 }, (_, i) => { const a = i / 7 * 6.283; return limb([Math.cos(a) * 0.02, y - 0.46, Math.sin(a) * 0.02], [Math.cos(a) * 0.055, y - 0.82, Math.sin(a) * 0.055], 0.022, 0.018, i % 2 ? RED : '#b63c30', { blend: 0.006 }) })], { detail: 46, fuzz: 0.012, lump: 0.006, loose: 50, hair: 0.05, seed: seed + 2 })); return g }
export const sway = (L, t, T) => L.forEach((g, i) => { g.rotation.z = Math.sin(t / T * Math.PI * 4 + i * 1.1) * 0.035; g.rotation.x = Math.sin(t / T * Math.PI * 2 + i) * 0.02 })
