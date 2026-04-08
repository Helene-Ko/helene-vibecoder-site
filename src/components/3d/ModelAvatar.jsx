'use client'

import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function ModelInner({ url, mouse }) {
  const { scene } = useGLTF(url)
  const ref = useRef(null)
  const cloned = useRef(null)
  if (!cloned.current) {
    cloned.current = scene.clone(true)
    cloned.current.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = true
        c.receiveShadow = true
      }
    })
  }

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.2
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, mouse.current.y * 0.25, 0.05)
  })

  return <primitive ref={ref} object={cloned.current} scale={1.4} position={[0, -0.9, 0]} />
}

export default function ModelAvatar({ url, mouse }) {
  return (
    <Suspense
      fallback={
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 1.8, 0.4]} />
          <meshStandardMaterial color="#a855f7" emissive="#c084fc" emissiveIntensity={0.4} />
        </mesh>
      }
    >
      <ModelInner url={url} mouse={mouse} />
    </Suspense>
  )
}
