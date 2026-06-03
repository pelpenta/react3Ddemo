import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { ring, palette } from '../../data/sample'

// 立体リング（ドーナツ）。torus の arc を割って配分を表す。
// 平面の円グラフと差別化するため、セグメントごとに太さ(tube)と
// 押し出し方向の高さを少しずつ変えて段差をつける。

const GAP = 0.06 // セグメント間の隙間（ラジアン）

const Segment = ({ start, len, tube, color, lift }) => {
  return (
    <mesh castShadow position={[0, 0, lift]}>
      <torusGeometry args={[1.5, tube, 24, 64, len]} />
      <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      {/* arc の開始位置へ回す */}
    </mesh>
  )
}

const RingChart = () => {
  const grp = useRef()
  const segs = useMemo(() => {
    let acc = 0
    return ring.map((r, i) => {
      const full = r.pct * Math.PI * 2
      const len = Math.max(0.04, full - GAP)
      const s = { start: acc, len, idx: i, label: r.label, pct: r.pct }
      acc += full
      return s
    })
  }, [])

  useFrame((state, delta) => {
    grp.current.rotation.z -= delta * 0.12
  })

  return (
    <group ref={grp} rotation={[Math.PI / 3, 0, 0]}>
      {segs.map((s) => (
        <group key={s.idx} rotation={[0, 0, s.start]}>
          <Segment
            start={s.start}
            len={s.len}
            tube={0.16 + s.pct * 0.34}
            lift={s.idx % 2 === 0 ? 0.16 : -0.16}
            color={s.idx === 0 ? palette.accent : palette.ink}
          />
        </group>
      ))}
      {/* 中心の薄い円盤 */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.02, 64]} />
        <meshStandardMaterial color={palette.ink} transparent opacity={0.05} />
      </mesh>
    </group>
  )
}

export default RingChart
