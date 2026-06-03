// ---------------------------------------------------------------------------
// ギャラリーの間取り。Gallery（壁）と Player（移動・衝突判定）で共有する。
// Z+ 方向へ歩いて進むと、3つの部屋を順に通り抜ける構成。
// ---------------------------------------------------------------------------

export const HALF_WIDTH = 4.5 // 廊下/部屋の半幅（x）
export const HEIGHT = 5 // 天井高
export const Z_START = 2 // 最初の部屋の手前の壁
export const ROOM_DEPTH = 14 // 1部屋の奥行き
export const ROOM_COUNT = 3

export const Z_END = Z_START + ROOM_DEPTH * ROOM_COUNT // = 44

// 部屋の境界に立つ仕切り壁の z 位置（中央に戸口を開ける）
export const PARTITIONS = Array.from(
  { length: ROOM_COUNT - 1 },
  (_, i) => Z_START + ROOM_DEPTH * (i + 1),
) // = [16, 30]

// 各部屋の中心 z
export const ROOM_CENTERS = Array.from(
  { length: ROOM_COUNT },
  (_, i) => Z_START + ROOM_DEPTH * (i + 0.5),
) // = [9, 23, 37]

export const DOOR_HALF = 1.5 // 戸口の半幅
export const EYE = 1.6 // 視点（カメラ）の高さ
export const MARGIN = 0.7 // 壁との最小距離

// 歩ける範囲
export const WALK_HALF_X = HALF_WIDTH - MARGIN
export const WALK_Z_MIN = Z_START + MARGIN
export const WALK_Z_MAX = Z_END - MARGIN
export const START_Z = Z_START + 2 // 入場時の立ち位置

// z 座標から部屋番号を返す
export const roomIndexFromZ = (z) => {
  for (let i = 0; i < PARTITIONS.length; i++) {
    if (z < PARTITIONS[i]) return i
  }
  return ROOM_COUNT - 1
}

// 部屋のメタ情報（HUD・プラカードで使う）
export const ROOMS = [
  { id: '01', name: 'OUTPUT', sub: '12 CYCLES · 棒グラフ', metric: 'PEAK 0.93' },
  { id: '02', name: 'DRIFT FIELD', sub: '96 OBS · 立体散布図', metric: 'σ 2.46' },
  { id: '03', name: 'ALLOCATION', sub: '5 SEG · リング', metric: 'SIGNAL 41%' },
]
