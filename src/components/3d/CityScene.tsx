import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor, Sparkles, useProgress } from '@react-three/drei'
import { Bloom, BrightnessContrast, DepthOfField, EffectComposer, HueSaturation, N8AO, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import type { Tier } from '../../lib/quality'
import { Clouds, LampPools, Sky, Streaks, Traffic } from './Atmosphere'
import BuildingModel from './BuildingModel'
import ConstructionScene from './ConstructionScene'
import VillaModel from './VillaModel'
import { heroPath, instances, tourPath, type Path } from './cityData'
import { useCityModel } from './useCityModel'

type Props = {
  mode: 'hero' | 'tour'
  tier: Exclude<Tier, 'static'>
  /** 0..1 along the camera path. */
  progress: RefObject<number>
  active: boolean
  onReady?: () => void
  /** Download progress, 0..100. */
  onLoad?: (percent: number) => void
}

export default function CityScene({ mode, tier, progress, active, onReady, onLoad }: Props) {
  const [level, setLevel] = useState(tier === 'high' ? 2 : 1)
  const loaded = useProgress((s) => s.progress)
  useEffect(() => { onLoad?.(loaded) }, [loaded, onLoad])
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      shadows={tier === 'high' ? 'percentage' : false}
      dpr={tier === 'high' ? [1, 2] : [1, 1.4]}
      gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      camera={{ fov: 46, near: 0.5, far: 2200, position: heroPath.pos.getPoint(0) }}
      onCreated={({ gl }) => { gl.localClippingEnabled = true }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setLevel((l) => Math.max(0, l - 1))} flipflops={3} />
      <AdaptiveDpr />
      <Suspense fallback={null}>
        <World mode={mode} tier={tier} progress={progress} />
        <Ready onReady={onReady} />
      </Suspense>
      <CameraRig path={mode === 'hero' ? heroPath : tourPath} progress={progress} settle={mode === 'hero'} />
      <Effects level={level} hero={mode === 'hero'} />
    </Canvas>
  )
}

function World({ mode, tier, progress }: Pick<Props, 'mode' | 'tier' | 'progress'>) {
  const parts = useCityModel()
  const high = tier === 'high'
  const placed = useMemo(() => instances(!high), [high])
  const ground = useMemo(() => [new THREE.Matrix4()], [])
  const build = useRef(mode === 'hero' ? 0 : 1)
  // In the hero the villa goes up while the camera is on its way there.
  useFrame(() => { if (mode === 'hero') build.current = THREE.MathUtils.clamp((progress.current - 0.6) / 0.38, 0, 1) })
  return (
    <>
      <Sky shadows={high} />
      <BuildingModel parts={parts.ground} matrices={ground} shadows={high} />
      {Object.entries(placed).map(([name, m]) => <BuildingModel key={name} parts={parts[name]} matrices={m} shadows={high} />)}
      <ConstructionScene shadows={high} />
      <VillaModel build={build} shadows={high} />
      <LampPools />
      <Traffic count={high ? 54 : 26} />
      <Clouds />
      {mode === 'hero' && <Streaks count={high ? 16 : 8} />}
      <Sparkles count={high ? 90 : 40} scale={[34, 12, 24]} position={[-2, 7, 16]} size={3.2} speed={0.25} color="#ffd48a" opacity={0.65} />
    </>
  )
}

function Ready({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0)
  useFrame(() => { if (++frames.current === 3) onReady?.() })
  return null
}

function CameraRig({ path, progress, settle }: { path: Path; progress: RefObject<number>; settle: boolean }) {
  const mouse = useRef({ x: 0, y: 0 })
  const v = useMemo(() => ({ p: new THREE.Vector3(), l: new THREE.Vector3(), r: new THREE.Vector3(), t: 0, ox: 0, oy: 0 }), [])
  useEffect(() => {
    const move = (e: PointerEvent) => { mouse.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 } }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
  useFrame(({ camera, clock, size }, dt) => {
    const goal = THREE.MathUtils.clamp(progress.current, 0, 1)
    v.t = settle ? goal : THREE.MathUtils.damp(v.t, goal, 5, Math.min(dt, 0.1))
    path.pos.getPoint(v.t, v.p)
    path.look.getPoint(v.t, v.l)
    v.ox = THREE.MathUtils.damp(v.ox, mouse.current.x, 2.4, dt)
    v.oy = THREE.MathUtils.damp(v.oy, mouse.current.y, 2.4, dt)
    // Near the ground the parallax is a step to the side; high up it widens with distance.
    const reach = 1.6 + v.p.y * 0.08, idle = clock.elapsedTime
    camera.getWorldDirection(v.r).cross(camera.up).normalize()
    camera.position.copy(v.p).addScaledVector(v.r, v.ox * reach + Math.sin(idle * 0.22) * 0.28)
    camera.position.y = Math.max(1.4, v.p.y - v.oy * reach * 0.5 + Math.sin(idle * 0.31) * 0.12)
    camera.lookAt(v.l)
    const cam = camera as THREE.PerspectiveCamera
    const fov = size.width / size.height < 1 ? 64 : 46
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix() }
  })
  return null
}

/** Effects step down automatically when the frame rate drops. */
function Effects({ level, hero }: { level: number; hero: boolean }) {
  const focus = useMemo(() => new THREE.Vector3(1, 4, -2), [])
  if (level === 0) return <EffectComposer multisampling={0}><Bloom mipmapBlur luminanceThreshold={1} intensity={0.45} /><ToneMapping mode={ToneMappingMode.AGX} /></EffectComposer>
  if (level === 1) return (
    <EffectComposer multisampling={2}>
      <Bloom mipmapBlur luminanceThreshold={0.95} intensity={0.6} radius={0.7} />
      <ToneMapping mode={ToneMappingMode.AGX} />
      <BrightnessContrast brightness={0.01} contrast={0.16} />
      <HueSaturation saturation={0.14} />
      <Vignette offset={0.25} darkness={0.55} />
    </EffectComposer>
  )
  return (
    <EffectComposer multisampling={4}>
      <N8AO halfRes aoRadius={3} intensity={2.2} distanceFalloff={0.6} quality="performance" />
      {hero ? <DepthOfField target={focus} worldFocusRange={90} bokehScale={2.4} resolutionScale={0.5} /> : <></>}
      <Bloom mipmapBlur luminanceThreshold={0.95} intensity={0.65} radius={0.72} />
      <ToneMapping mode={ToneMappingMode.AGX} />
      <BrightnessContrast brightness={0.01} contrast={0.16} />
      <HueSaturation saturation={0.14} />
      <Vignette offset={0.25} darkness={0.55} />
    </EffectComposer>
  )
}
