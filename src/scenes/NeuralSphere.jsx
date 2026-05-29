import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function SceneContent() {
  const groupRef = useRef()

  const monoliths = useMemo(() => [
    { position: [-4.5, -1.2, -5.5], scale: 1.1 },
    { position: [4.2, 1.1, -5.2], scale: 1.3 },
    { position: [-2.2, 2.5, -4.4], scale: 0.9 },
    { position: [2.8, -2.4, -4.9], scale: 1.2 },
  ], [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.08
      groupRef.current.rotation.x = Math.sin(time * 0.16) * 0.06
      groupRef.current.position.y = Math.sin(time * 0.28) * 0.08
    }

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(time * 0.18) * 0.28, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.16 + Math.cos(time * 0.22) * 0.18, 0.04)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={groupRef}>
      <fog attach="fog" args={['#050505', 6, 20]} />
      <ambientLight intensity={0.32} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} color="#D8B4FE" />
      <pointLight position={[0, 0, 7]} intensity={2} color="#7C3AED" />
      <pointLight position={[-3, 2, 4]} intensity={1.2} color="#FF2D55" />

      <Float speed={0.5} rotationIntensity={0.3} floatIntensity={0.35}>
        <mesh position={[0, 0, -6.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.2, 0.18, 24, 128]} />
          <meshPhysicalMaterial
            color="#7C3AED"
            transmission={0.82}
            thickness={1.1}
            roughness={0.08}
            metalness={0.42}
            clearcoat={1}
            clearcoatRoughness={0.08}
            transparent
            opacity={0.75}
          />
        </mesh>
      </Float>

      {monoliths.map((monolith, index) => (
        <Float key={index} speed={0.35 + index * 0.1} rotationIntensity={0.2} floatIntensity={0.45}>
          <mesh position={monolith.position} scale={monolith.scale}>
            <boxGeometry args={[0.6, 1.8, 0.6]} />
            <meshPhysicalMaterial
              color={index % 2 === 0 ? '#A78BFA' : '#C4B5FD'}
              metalness={0.72}
              roughness={0.18}
              transmission={0.7}
              thickness={0.8}
              transparent
              opacity={0.38}
            />
          </mesh>
        </Float>
      ))}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(Array.from({ length: 840 }, () => (Math.random() - 0.5) * 20)), 3]} />
        </bufferGeometry>
        <pointsMaterial color="#FFFFFF" size={0.032} transparent opacity={0.22} depthWrite={false} />
      </points>

      <mesh position={[0, 0, -7]}>
        <ringGeometry args={[4.5, 5.3, 96]} />
        <meshBasicMaterial color="#9F7AEA" transparent opacity={0.08} />
      </mesh>
    </group>
  )
}

export default function NeuralSphere() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 8], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <SceneContent />
      </Canvas>
    </div>
  )
}
