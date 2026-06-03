import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { bars, palette } from '../../data/sample'

// 立体棒グラフ。12本を一列に並べ、最大値だけアクセント色。
// 起動時にせり上がるアニメーションで「組み上がる」感じを出す。

const Bar = ({ index, v, peak }) => {
  const ref = useRef()
  const target = 0.3 + v * 3.6
  useFrame((state) => {
    const mesh = ref.current
    // 左から順に立ち上がる：index ぶん遅延させる
    const t = Math.max(0, state.clock.elapsedTime - 0.2 - index * 0.07)
    const grow = 1 - Math.pow(2, -7 * Math.min(t, 1))
    const h = Math.max(0.001, target * grow)
    mesh.scale.y = h
    mesh.position.y = h / 2
  })
  return (
    <group position={[index * 0.62 - (bars.length - 1) * 0.31, 0, 0]}>
      <mesh ref={ref} castShadow receiveShadow>
        <boxGeometry args={[0.4, 1, 0.4]} />
        <meshStandardMaterial color={peak ? palette.accent : palette.ink} roughness={0.62} metalness={0.08} />
      </mesh>
      {peak && (
        <Html position={[0, target + 0.45, 0]} center distanceFactor={10}>
          <div className="tag3d">PEAK · {v.toFixed(2)}</div>
        </Html>
      )}
    </group>
  )
}

const BarTerrain = () => {
  const peak = Math.max(...bars.map((b) => b.v))
  return (
    <group>
      {bars.map((b, i) => (
        <Bar key={b.label} index={i} v={b.v} peak={b.v === peak} />
      ))}
      {/* 足元の薄い基盤プレート */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8.2, 1.4]} />
        <meshStandardMaterial color={palette.ink} transparent opacity={0.06} />
      </mesh>
    </group>
  )
}

export default BarTerrain
