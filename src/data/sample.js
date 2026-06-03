// ---------------------------------------------------------------------------
// FIELD INDEX — sample telemetry
// すべて固定シードで生成する。リロードしても同じ形になるので「デザインされた」
// 配置を保てる（毎回ランダムに散らばる = AIっぽさ を避けるための判断）。
// ---------------------------------------------------------------------------

const mulberry32 = (seed) => {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// 散布図 — 「DRIFT FIELD」。3次元空間に漂う観測点。
export const buildScatter = (count = 96) => {
  const rnd = mulberry32(20260602)
  const pts = []
  for (let i = 0; i < count; i++) {
    // ゆるい二房のクラスタにして、無作為すぎない「意図された散らばり」にする
    const lobe = rnd() > 0.46 ? 1 : -1
    const r = Math.pow(rnd(), 0.7) * 3.1
    const a = rnd() * Math.PI * 2
    const x = Math.cos(a) * r + lobe * 1.2
    const z = Math.sin(a) * r * 0.78
    const y = (rnd() - 0.5) * 3.4 + lobe * 0.4
    const value = rnd() // 0..1 — アクセント判定とサイズに使う
    pts.push({ id: i, x, y, z, value, hot: value > 0.82 })
  }
  return pts
}

// 棒グラフ — 「OUTPUT / 12 CYCLES」。月次の出力量。
export const bars = [
  { label: 'JAN', v: 0.42 },
  { label: 'FEB', v: 0.61 },
  { label: 'MAR', v: 0.38 },
  { label: 'APR', v: 0.74 },
  { label: 'MAY', v: 0.55 },
  { label: 'JUN', v: 0.93 },
  { label: 'JUL', v: 0.81 },
  { label: 'AUG', v: 0.67 },
  { label: 'SEP', v: 0.49 },
  { label: 'OCT', v: 0.7 },
  { label: 'NOV', v: 0.58 },
  { label: 'DEC', v: 0.86 },
]

// リング — 「ALLOCATION」。配分。合計でほぼ1.0。
export const ring = [
  { label: 'SIGNAL', pct: 0.41 },
  { label: 'NOISE', pct: 0.23 },
  { label: 'IDLE', pct: 0.17 },
  { label: 'DRIFT', pct: 0.12 },
  { label: 'NULL', pct: 0.07 },
]

// 画面側に出す数値サマリ
export const metrics = [
  { k: 'OBSERVED', v: '12,408', d: '+4.2%' },
  { k: 'PEAK / JUN', v: '0.93', d: 'SIGMA 2.1' },
  { k: 'DRIFT RATE', v: '0.066', d: 'STABLE' },
  { k: 'UPTIME', v: '99.982', d: '37D 04H' },
]

export const palette = {
  paper: '#e7e2d6',
  ink: '#17140f',
  accent: '#ff3b16',
}
