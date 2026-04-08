'use client'

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

export default function CrystalAvatar({ mouse }) {
  const mesh = useRef(null)
  const hue = useMemo(() => new THREE.Color('#c084fc'), [])

  useFrame((state, delta) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    mesh.current.rotation.y += delta * 0.35
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, mouse.current.y * 0.4, 0.05)
    mesh.current.rotation.z = THREE.MathUtils.lerp(mesh.current.rotation.z, -mouse.current.x * 0.35, 0.05)
    const s = 1 + Math.sin(t * 1.2) * 0.04
    mesh.current.scale.setScalar(s)
  })

  return (
    <mesh ref={mesh} castShadow receiveShadow>
      <icosahedronGeometry args={[1.15, 0]} />
      <meshStandardMaterial
        color={hue}
        emissive={hue}
        emissiveIntensity={0.55}
        metalness={0.4}
        roughness={0.25}
        transparent
        opacity={0.92}
      />
    </mesh>
  )
}
