'use client'

import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import CrystalAvatar from './CrystalAvatar'
import PhotoAvatar from './PhotoAvatar'
import ModelAvatar from './ModelAvatar'

/**
 * avatarType: 'crystal' | 'photo' | 'model'
 * photoPath: default /images/helene-portrait.jpg
 * modelPath: default /models/avatar.glb
 */
export default function Avatar({
  avatarType = 'crystal',
  photoPath = '/images/helene-portrait.jpg',
  modelPath = '/models/avatar.glb',
  className = '',
}) {
  const mouse = useRef({ x: 0, y: 0 })

  const onPointer = (e) => {
    const rect = e.target.getBoundingClientRect()
    mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    mouse.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  const content = useMemo(() => {
    if (avatarType === 'photo') return <PhotoAvatar path={photoPath} mouse={mouse} />
    if (avatarType === 'model') return <ModelAvatar url={modelPath} mouse={mouse} />
    return <CrystalAvatar mouse={mouse} />
  }, [avatarType, photoPath, modelPath])

  return (
    <div
      className={`relative h-[min(420px,55vw)] w-full max-w-lg touch-none ${className}`}
      onPointerMove={onPointer}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.35} />
        <spotLight
          position={[4, 6, 6]}
          angle={0.35}
          penumbra={0.6}
          intensity={1.2}
          castShadow
          color="#e9d5ff"
        />
        <pointLight position={[-3, 2, 2]} intensity={0.8} color="#c084fc" />
        {content}
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.9} minPolarAngle={Math.PI / 3} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-t from-accent/15 to-transparent" />
    </div>
  )
}
