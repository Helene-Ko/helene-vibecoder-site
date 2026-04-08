'use client'

import { useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function PhotoPlane({ src, mouse }) {
  const tex = useTexture(src, (t) => {
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
  })
  const ref = useRef(null)
  const aspect = tex.image ? tex.image.height / tex.image.width : 1.2
  const h = 2.2 * aspect

  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, mouse.current.x * 0.25, 0.06)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -mouse.current.y * 0.2, 0.06)
  })

  return (
    <mesh ref={ref} castShadow>
      <planeGeometry args={[2.2, h]} />
      <meshStandardMaterial map={tex} metalness={0.05} roughness={0.4} />
    </mesh>
  )
}

export default function PhotoAvatar({ path, mouse }) {
  return (
    <Suspense
      fallback={
        <mesh>
          <planeGeometry args={[2.2, 2.6]} />
          <meshStandardMaterial color="#c084fc" emissive="#7c3aed" emissiveIntensity={0.3} />
        </mesh>
      }
    >
      <PhotoPlane src={path} mouse={mouse} />
    </Suspense>
  )
}
