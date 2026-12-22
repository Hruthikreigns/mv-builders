import { Suspense, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { Sky } from './Atmosphere'
import VillaModel from './VillaModel'

/** The villa on a turntable. Drag to look around; scrolling the page builds it. */
export default function VillaViewer({ progress, active, shadows }: { progress: RefObject<number>; active: boolean; shadows: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} shadows={shadows ? 'percentage' : false} dpr={[1, 1.75]} gl={{ antialias: false, alpha: false }}
      camera={{ fov: 35, near: 1, far: 900, position: [-29, 13, 47] }} onCreated={({ gl }) => { gl.localClippingEnabled = true }} style={{ touchAction: 'pan-y' }}>
      <Suspense fallback={null}>
        <Sky shadows={false} haze={false} ambient={0.7} glow={0} />
        <Turntable progress={progress} shadows={shadows} />
      </Suspense>
      <directionalLight position={[-24, 30, 26]} intensity={0.8} color="#b9ccff" castShadow={shadows} shadow-mapSize={[2048, 2048]} shadow-normalBias={0.06}>
        <orthographicCamera attach="shadow-camera" args={[-30, 30, 30, -30, 1, 110]} />
      </directionalLight>
      <OrbitControls target={[0, 3.6, 1]} enableZoom={false} enablePan={false} minPolarAngle={0.9} maxPolarAngle={1.5} dampingFactor={0.06} />
      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur luminanceThreshold={0.95} intensity={0.5} radius={0.7} />
        <ToneMapping mode={ToneMappingMode.AGX} />
      </EffectComposer>
    </Canvas>
  )
}

function Turntable({ progress, shadows }: { progress: RefObject<number>; shadows: boolean }) {
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (g.current) g.current.rotation.y = Math.sin(clock.elapsedTime * 0.16) * 0.32 })
  return (
    <group ref={g}>
      <VillaModel build={progress} shadows={shadows} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 3.5]} receiveShadow>
        <circleGeometry args={[25, 96]} />
        <meshStandardMaterial color="#18253a" roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 3.5]}>
        <ringGeometry args={[24.8, 25, 128]} />
        <meshBasicMaterial color="#d6ad60" />
      </mesh>
    </group>
  )
}
