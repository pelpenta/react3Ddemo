import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PointerLockControls, Float } from '@react-three/drei'
import Gallery from './Gallery'
import Player from './Player'
import Room from './Room'
import ScatterField from './charts/ScatterField'
import BarTerrain from './charts/BarTerrain'
import RingChart from './charts/RingChart'
import { palette } from '../data/sample'
import { ROOM_CENTERS, ROOMS, EYE, START_Z } from '../data/layout'

// 展示物をゆっくり水平回転させる入れ物（歩いて回り込まなくても表情が出る）
const Turn = ({ speed = 0.1, children }) => {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed
  })
  return <group ref={ref}>{children}</group>
}

const Scene = ({ locked, onReady, onLock, onUnlock, onRoom }) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, EYE, START_Z], fov: 64, near: 0.1, far: 80 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#100d09']} />
      <fog attach="fog" args={['#100d09', 8, 46]} />

      <ambientLight intensity={0.32} />
      <hemisphereLight args={[palette.paper, '#0c0a07', 0.4]} />

      <Suspense fallback={null}>
        <Gallery />

        {/* 部屋 01 — 棒グラフ */}
        <Room center={ROOM_CENTERS[0]} meta={ROOMS[0]} aimY={2.4}>
          <Float speed={1} rotationIntensity={0.12} floatIntensity={0.3}>
            <Turn speed={0.12}>
              <group position={[0, 1.05, 0]} scale={0.58}>
                <BarTerrain />
              </group>
            </Turn>
          </Float>
        </Room>

        {/* 部屋 02 — 立体散布図 */}
        <Room center={ROOM_CENTERS[1]} meta={ROOMS[1]} aimY={2.7}>
          <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.6}>
            <Turn speed={0.16}>
              <group position={[0, 2.7, 0]} scale={0.52}>
                <ScatterField />
              </group>
            </Turn>
          </Float>
        </Room>

        {/* 部屋 03 — リング */}
        <Room center={ROOM_CENTERS[2]} meta={ROOMS[2]} aimY={2.5}>
          <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.5}>
            <group position={[0, 2.5, 0]} scale={1.0}>
              <RingChart />
            </group>
          </Float>
        </Room>
      </Suspense>

      <Player enabled={locked} onRoom={onRoom} />

      <PointerLockControls
        makeDefault
        onLock={onLock}
        onUnlock={onUnlock}
        ref={(c) => c && onReady?.(c)}
      />
    </Canvas>
  )
}

export default Scene
