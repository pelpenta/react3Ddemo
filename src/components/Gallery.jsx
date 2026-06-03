import React from 'react'
import { HALF_WIDTH, HEIGHT, Z_START, Z_END, PARTITIONS, DOOR_HALF } from '../data/layout'
import { palette } from '../data/sample'

// 紙のような壁・インクの床でできた展示空間。仕切り壁は中央に戸口を開け、
// 上に楣（まぐさ）を渡してアーチ状の通り抜けにする。床の中央には
// バーミリオンの導線（ランナー）を一本通して順路を示す。

const W = HALF_WIDTH * 2
const LEN = Z_END - Z_START
const MIDZ = (Z_START + Z_END) / 2

const Partition = ({ z }) => {
  const sideW = HALF_WIDTH - DOOR_HALF
  const sideCx = (DOOR_HALF + HALF_WIDTH) / 2
  return (
    <group position={[0, 0, z]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * sideCx, HEIGHT / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[sideW, HEIGHT, 0.34]} />
          <meshStandardMaterial color={palette.paper} roughness={0.96} />
        </mesh>
      ))}
      {/* 楣 */}
      <mesh position={[0, HEIGHT - 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[DOOR_HALF * 2 + 0.4, 1.1, 0.34]} />
        <meshStandardMaterial color={palette.paper} roughness={0.96} />
      </mesh>
      {/* 戸口の縁にだけ細いアクセント */}
      <mesh position={[0, HEIGHT - 1.05, 0.2]}>
        <boxGeometry args={[DOOR_HALF * 2, 0.04, 0.04]} />
        <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

const Gallery = () => {
  return (
    <group>
      {/* 床 */}
      <mesh position={[0, -0.15, MIDZ]} receiveShadow>
        <boxGeometry args={[W, 0.3, LEN]} />
        <meshStandardMaterial color="#1a1611" roughness={0.55} metalness={0.08} />
      </mesh>

      {/* 順路ランナー（中央の細いアクセント帯） */}
      <mesh position={[0, 0.012, MIDZ]}>
        <boxGeometry args={[0.14, 0.02, LEN]} />
        <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.35} />
      </mesh>

      {/* 天井 */}
      <mesh position={[0, HEIGHT + 0.15, MIDZ]} receiveShadow>
        <boxGeometry args={[W, 0.3, LEN]} />
        <meshStandardMaterial color="#cfc8b8" roughness={1} />
      </mesh>

      {/* 側壁 + 巾木のアクセント線 */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * (HALF_WIDTH + 0.15), HEIGHT / 2, MIDZ]} receiveShadow castShadow>
            <boxGeometry args={[0.3, HEIGHT, LEN]} />
            <meshStandardMaterial color={palette.paper} roughness={0.97} />
          </mesh>
          <mesh position={[s * (HALF_WIDTH - 0.01), 0.07, MIDZ]}>
            <boxGeometry args={[0.04, 0.1, LEN]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
        </group>
      ))}

      {/* 前後の妻壁 */}
      <mesh position={[0, HEIGHT / 2, Z_START - 0.15]} receiveShadow>
        <boxGeometry args={[W + 0.6, HEIGHT, 0.3]} />
        <meshStandardMaterial color={palette.paper} roughness={0.97} />
      </mesh>
      <mesh position={[0, HEIGHT / 2, Z_END + 0.15]} receiveShadow>
        <boxGeometry args={[W + 0.6, HEIGHT, 0.3]} />
        <meshStandardMaterial color={palette.paper} roughness={0.97} />
      </mesh>

      {PARTITIONS.map((z) => (
        <Partition key={z} z={z} />
      ))}
    </group>
  )
}

export default Gallery
