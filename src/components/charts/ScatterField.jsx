import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Instances, Instance, Line, Html } from '@react-three/drei'
import { buildScatter, palette } from '../../data/sample'

// 立体散布図。点は InstancedMesh で量を稼ぎつつ、軸はワイヤで最小限に引く。
// 「データが宙に漂っている」見え方を優先して、hot な点から床へ細い垂線も落とす。

const Dot = ({ p }) => {
  const ref = useRef()
  const phase = p.id * 0.6
  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current.position.y = p.y + Math.sin(t * 0.6 + phase) * 0.06
  })
  const s = 0.07 + p.value * 0.16
  return (
    <Instance
      ref={ref}
      position={[p.x, p.y, p.z]}
      scale={p.hot ? s * 1.25 : s}
      color={p.hot ? palette.accent : palette.ink}
    />
  )
}

const ScatterField = () => {
  const points = useMemo(() => buildScatter(96), [])
  const hot = useMemo(() => points.filter((p) => p.hot), [points])
  const cage = useMemo(() => new THREE.BoxGeometry(7.2, 5, 5.6), [])

  return (
    <group position={[0.2, 0.2, 0]}>
      <Instances limit={200} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={0.42} metalness={0.05} />
        {points.map((p) => (
          <Dot key={p.id} p={p} />
        ))}
      </Instances>

      {/* hot な点だけ床まで垂線を落として「測定線」っぽさを出す */}
      {hot.map((p) => (
        <Line
          key={`d${p.id}`}
          points={[
            [p.x, p.y, p.z],
            [p.x, -2.2, p.z],
          ]}
          color={palette.accent}
          lineWidth={1}
          transparent
          opacity={0.5}
          dashed
          dashScale={6}
        />
      ))}

      {/* 最も高い点に数値タグ */}
      {hot.slice(0, 1).map((p) => (
        <Html key={`t${p.id}`} position={[p.x, p.y + 0.45, p.z]} center distanceFactor={9} occlude={false}>
          <div className="tag3d">σ {(p.value * 3).toFixed(2)}</div>
        </Html>
      ))}

      {/* 観測領域を示す箱のワイヤだけ薄く */}
      <lineSegments position={[0, -0.1, 0]}>
        <edgesGeometry args={[cage]} />
        <lineBasicMaterial color={palette.ink} transparent opacity={0.14} />
      </lineSegments>
    </group>
  )
}

export default ScatterField
