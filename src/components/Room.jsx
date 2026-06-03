import React, { useEffect, useRef } from 'react'
import { Html } from '@react-three/drei'
import { HEIGHT } from '../data/layout'
import { palette } from '../data/sample'

// 1部屋ぶんの什器。天井からスポット、床に台座、そして展示物（children）。
// スポットの的（target）は部屋ローカル座標で持つので、部屋の z 位置に依存しない。

const Spot = ({ aimY = 2.4 }) => {
  const light = useRef()
  const target = useRef()
  useEffect(() => {
    if (light.current && target.current) light.current.target = target.current
  }, [])
  return (
    <>
      <spotLight
        ref={light}
        position={[0, HEIGHT - 0.4, 0]}
        angle={0.62}
        penumbra={0.85}
        intensity={95}
        distance={14}
        decay={1.3}
        color="#fff3e6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0006}
      />
      <object3D ref={target} position={[0, aimY, 0]} />
    </>
  )
}

const Room = ({ center, meta, aimY, plinthH = 1, children }) => {
  return (
    <group position={[0, 0, center]}>
      <Spot aimY={aimY} />

      {/* 台座 */}
      <mesh position={[0, plinthH / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, plinthH, 2.6]} />
        <meshStandardMaterial color="#231e16" roughness={0.85} metalness={0.05} />
      </mesh>
      {/* 台座天面の縁取り */}
      <mesh position={[0, plinthH + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.18, 1.26, 4, 1, Math.PI / 4]} />
        <meshStandardMaterial color={palette.accent} />
      </mesh>

      {/* 展示物 */}
      {children}

      {/* プラカード（常にこちらを向くビルボード。文字は常にシャープ） */}
      <Html position={[1.55, plinthH + 0.25, 0]} distanceFactor={9} occlude>
        <div className="placard">
          <div className="placard-no">{meta.id}</div>
          <div className="placard-name">{meta.name}</div>
          <div className="placard-sub">{meta.sub}</div>
          <div className="placard-metric">{meta.metric}</div>
        </div>
      </Html>
    </group>
  )
}

export default Room
