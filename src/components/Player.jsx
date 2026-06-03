import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import {
  WALK_HALF_X,
  WALK_Z_MIN,
  WALK_Z_MAX,
  PARTITIONS,
  DOOR_HALF,
  EYE,
  START_Z,
  roomIndexFromZ,
} from '../data/layout'

// 一人称の移動。視点回転は PointerLockControls に任せ、ここは位置だけ動かす。
// 仕切り壁は「戸口の外側を通ろうとしたら手前で止める」簡易判定でさばく。

const SPEED = 3.1

const Player = ({ enabled, onRoom }) => {
  const camera = useThree((s) => s.camera)
  const keys = useRef({})
  const room = useRef(-1)

  // ベクトルは使い回す（毎フレームの new を避ける）
  const dir = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const move = useRef(new THREE.Vector3())
  const up = useRef(new THREE.Vector3(0, 1, 0))

  useEffect(() => {
    camera.position.set(0, EYE, START_Z)
    camera.lookAt(0, EYE, START_Z + 1)
  }, [camera])

  useEffect(() => {
    const down = (e) => {
      keys.current[e.code] = true
    }
    const up2 = (e) => {
      keys.current[e.code] = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up2)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up2)
    }
  }, [])

  useFrame((state, delta) => {
    if (!enabled) return
    const k = keys.current
    const fwd = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0)
    const str = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0)

    camera.getWorldDirection(dir.current)
    dir.current.y = 0
    dir.current.normalize()
    right.current.crossVectors(dir.current, up.current).normalize()

    move.current.set(0, 0, 0)
    move.current.addScaledVector(dir.current, fwd)
    move.current.addScaledVector(right.current, str)

    const pos = camera.position
    const prevZ = pos.z
    let nx = pos.x
    let nz = pos.z
    if (move.current.lengthSq() > 0) {
      move.current.normalize().multiplyScalar(SPEED * (delta > 0.05 ? 0.05 : delta))
      nx += move.current.x
      nz += move.current.z
    }

    // 外周の壁
    nx = Math.max(-WALK_HALF_X, Math.min(WALK_HALF_X, nx))
    nz = Math.max(WALK_Z_MIN, Math.min(WALK_Z_MAX, nz))

    // 仕切り壁：戸口（|x| <= DOOR_HALF）以外では通過させない
    for (const pz of PARTITIONS) {
      if (Math.abs(nx) > DOOR_HALF - 0.25) {
        if (prevZ <= pz && nz > pz) nz = pz - 0.35
        else if (prevZ >= pz && nz < pz) nz = pz + 0.35
      }
    }

    pos.x = nx
    pos.z = nz
    pos.y = EYE

    const idx = roomIndexFromZ(nz)
    if (idx !== room.current) {
      room.current = idx
      onRoom?.(idx)
    }
  })

  return null
}

export default Player
