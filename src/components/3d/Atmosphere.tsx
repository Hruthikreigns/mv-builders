import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useEnvironment, useTexture } from '@react-three/drei'
import { asset } from '../../lib/asset'
import { useCityModel } from './useCityModel'
import { lamps, placement } from './cityData'

const HAZE = '#434a66'

/** Dusk sky, HDR reflections, haze and the low sun. */
export function Sky({ shadows, haze = true, ambient = 1.45, glow = 1.5 }: { shadows: boolean; haze?: boolean; ambient?: number; glow?: number }) {
  const env = useEnvironment({ files: asset('textures/sky.hdr') })
  const sky = useTexture(asset('textures/sky.webp'))
  const scene = useThree((s) => s.scene)
  useLayoutEffect(() => {
    sky.mapping = THREE.EquirectangularReflectionMapping
    sky.colorSpace = THREE.SRGBColorSpace
    sky.needsUpdate = true
    scene.background = glow > 0 ? sky : new THREE.Color('#0b1422')
    scene.backgroundIntensity = glow
    scene.environment = env
    scene.environmentIntensity = ambient
    scene.fog = haze ? new THREE.FogExp2(HAZE, 0.0013) : null
    return () => { scene.background = null; scene.environment = null; scene.fog = null }
  }, [scene, sky, env, haze, ambient, glow])
  return (
    <>
      <hemisphereLight args={['#7d95d6', '#2a2622', 0.9]} />
      <Sun shadows={shadows} />
    </>
  )
}

/** One shadow map that travels with the camera, so shadows stay sharp near the viewer. */
function Sun({ shadows }: { shadows: boolean }) {
  const ref = useRef<THREE.DirectionalLight>(null)
  const dir = useMemo(() => new THREE.Vector3(70, 62, -96), [])
  const f = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera }) => {
    const l = ref.current!
    camera.getWorldDirection(f)
    f.y = 0
    f.normalize().multiplyScalar(48).add(camera.position)
    f.set(Math.round(f.x / 6) * 6, 0, Math.round(f.z / 6) * 6)
    l.target.position.copy(f)
    l.target.updateMatrixWorld()
    l.position.copy(f).add(dir)
  })
  return (
    <directionalLight ref={ref} color="#ffc79c" intensity={0.85} castShadow={shadows} shadow-mapSize={[2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.08}>
      <orthographicCamera attach="shadow-camera" args={[-90, 90, 90, -90, 1, 340]} />
    </directionalLight>
  )
}

function radial(stops: [number, string][], size = 128) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  stops.forEach(([o, s]) => r.addColorStop(o, s))
  g.fillStyle = r
  g.fillRect(0, 0, size, size)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** Pools of light under the street lamps: far cheaper than 36 real lights. */
export function LampPools() {
  const ref = useRef<THREE.InstancedMesh>(null)
  const tex = useMemo(() => radial([[0, 'rgba(255,196,120,.62)'], [0.35, 'rgba(255,170,90,.24)'], [1, 'rgba(255,150,70,0)']]), [])
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(), r = new THREE.Matrix4().makeRotationX(-Math.PI / 2)
    lamps.forEach((p, i) => ref.current!.setMatrixAt(i, m.makeTranslation(p.x, 0.26, p.z).multiply(r)))
    ref.current!.instanceMatrix.needsUpdate = true
    ref.current!.computeBoundingSphere()
  }, [])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, lamps.length]}>
      <planeGeometry args={[19, 19]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
    </instancedMesh>
  )
}

/** Slow banks of cloud above the towers. */
export function Clouds() {
  const group = useRef<THREE.Group>(null)
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 512; c.height = 128
    const g = c.getContext('2d')!
    for (let i = 0; i < 70; i++) {
      const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12543.123
      const x = 60 + (a - Math.floor(a)) * 392, y = 42 + (b - Math.floor(b)) * 44, r = 18 + (i % 7) * 6
      const s = g.createRadialGradient(x, y, 0, x, y, r)
      s.addColorStop(0, 'rgba(255,226,206,.11)'); s.addColorStop(1, 'rgba(255,226,206,0)')
      g.fillStyle = s
      g.fillRect(0, 0, 512, 128)
    }
    return new THREE.CanvasTexture(c)
  }, [])
  useFrame((_, dt) => {
    group.current?.children.forEach((c, i) => {
      c.position.x += Math.min(dt, 0.1) * (2 + i * 0.5)
      if (c.position.x > 620) c.position.x = -620
    })
  })
  return (
    <group ref={group}>
      {[[-300, 210, -480, 460], [180, 262, -560, 560], [430, 190, -430, 380], [-520, 285, -600, 620]].map(([x, y, z, w], i) => (
        <mesh key={i} position={[x, y, z]}>
          <planeGeometry args={[w, w / 4.6]} />
          <meshBasicMaterial map={tex} transparent depthWrite={false} fog={false} opacity={0.85} color="#e2b7a6" />
        </mesh>
      ))}
    </group>
  )
}

/** Cars on the boulevard: left lanes come towards the camera, right lanes go with it. */
export function Traffic({ count }: { count: number }) {
  const parts = useCityModel()
  const refs = useRef<(THREE.InstancedMesh | null)[]>([])
  const flat = useMemo(() => ['car1', 'car2', 'car3'].flatMap((k, kind) => parts[k].map((part) => ({ part, kind }))), [parts])
  const cars = useMemo(() => Array.from({ length: count }, (_, i) => ({
    kind: (i * 7) % 3, side: i % 2 ? 1 : -1, lane: i % 4 < 2 ? 5.1 : 8.4, y0: (i * 61.8) % 370, v: 9 + ((i * 37) % 6),
  })), [count])
  const per = Math.ceil(count / 3) + 1
  const m = useMemo(() => new THREE.Matrix4(), []), w = useMemo(() => new THREE.Matrix4(), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    flat.forEach(({ part, kind }, fi) => {
      const mesh = refs.current[fi]
      if (!mesh) return
      let n = 0
      for (const c of cars) {
        if (c.kind !== kind) continue
        const run = (c.y0 + c.v * t) % 370
        placement(c.lane * c.side, c.side > 0 ? -415 + run : -45 - run, 0, (c.side > 0 ? -1 : 1) * Math.PI / 2, 1, m)
        mesh.setMatrixAt(n++, w.multiplyMatrices(m, part.offset))
      }
      mesh.count = n
      mesh.instanceMatrix.needsUpdate = true
    })
  })
  return <>{flat.map(({ part }, i) => (
    <instancedMesh key={i} ref={(r) => { refs.current[i] = r }} args={[part.geometry, part.material, per]} frustumCulled={false} dispose={null} />
  ))}</>
}

/** Gold light streaks that run the length of the boulevard. */
export function Streaks({ count = 16 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256; c.height = 8
    const g = c.getContext('2d')!, l = g.createLinearGradient(0, 0, 256, 0)
    l.addColorStop(0, 'rgba(255,190,90,0)'); l.addColorStop(0.85, 'rgba(255,205,120,.75)'); l.addColorStop(1, 'rgba(255,240,205,1)')
    g.fillStyle = l
    g.fillRect(0, 2, 256, 4)
    return new THREE.CanvasTexture(c)
  }, [])
  const d = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1, run = (i * 83 + t * (46 + (i % 5) * 9)) % 520
      d.position.set(side * (12 + ((i * 29) % 5) * 0.8), 4 + ((i * 47) % 34), 440 - run)
      d.rotation.set(0, Math.PI / 2, 0)
      d.updateMatrix()
      ref.current!.setMatrixAt(i, d.matrix)
    }
    ref.current!.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <planeGeometry args={[34, 0.16]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} fog={false} toneMapped={false} color={[1.8, 1.4, 0.8]} />
    </instancedMesh>
  )
}
