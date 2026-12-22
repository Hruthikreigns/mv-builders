import { useEffect, useMemo, type RefObject } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useCityModel } from './useCityModel'

const TOP = 10.5

/**
 * The villa. `build` runs 0..1: a gold wireframe climbs first and the finished building follows it up.
 * Clipping planes do the work, so the geometry is never duplicated or morphed.
 */
export default function VillaModel({ build, shadows = true, lights = true }: { build: RefObject<number>; shadows?: boolean; lights?: boolean }) {
  const parts = useCityModel().villa
  const planes = useMemo(() => ({
    solid: new THREE.Plane(new THREE.Vector3(0, -1, 0), TOP),
    wire: new THREE.Plane(new THREE.Vector3(0, -1, 0), TOP),
    above: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
  }), [])
  const meshes = useMemo(() => parts.map((p) => {
    const material = p.material.clone()
    material.clippingPlanes = [planes.solid]
    return { ...p, material }
  }), [parts, planes])
  const wire = useMemo(() => new THREE.LineBasicMaterial({ color: '#ffcf7a', transparent: true, toneMapped: false, clippingPlanes: [planes.wire, planes.above], blending: THREE.AdditiveBlending, depthWrite: false }), [planes])
  const edges = useMemo(() => parts.filter((p) => !/grass|water|deck|glow/.test(p.material.name)).map((p) => {
    const g = p.geometry.clone().applyMatrix4(p.offset)
    const e = new THREE.EdgesGeometry(g, 30)
    g.dispose()
    return e
  }), [parts])
  useEffect(() => () => { edges.forEach((e) => e.dispose()); wire.dispose(); meshes.forEach((m) => m.material.dispose()) }, [edges, wire, meshes])

  useFrame(({ clock }) => {
    const b = build.current
    const solid = THREE.MathUtils.smoothstep(b, 0.35, 1) * TOP
    planes.solid.constant = solid + 0.2
    planes.wire.constant = THREE.MathUtils.smoothstep(b, 0, 0.7) * TOP
    planes.above.constant = -solid
    wire.opacity = b >= 1 ? 0 : 0.6 + 0.15 * Math.sin(clock.elapsedTime * 3)
  })

  return (
    <group position={[0, 0.26, 0]} dispose={null}>
      {meshes.map((m, i) => (
        <mesh key={i} geometry={m.geometry} material={m.material} matrixAutoUpdate={false} matrix={m.offset}
          castShadow={shadows && !/glass|rail|glow/.test(m.material.name)} receiveShadow={shadows} />
      ))}
      {edges.map((g, i) => <lineSegments key={i} geometry={g} material={wire} />)}
      {lights && <>
        <pointLight position={[1.5, 2.9, -5]} intensity={70} distance={16} color="#ffb066" />
        <pointLight position={[3, 6.7, -4]} intensity={60} distance={15} color="#ffb066" />
        <pointLight position={[2.5, 3.1, 0.6]} intensity={26} distance={12} color="#ffb673" />
        <pointLight position={[5, 6.9, 1.4]} intensity={24} distance={11} color="#ffb673" />
        <pointLight position={[3, 0.8, 11]} intensity={16} distance={12} color="#5fd0e0" />
      </>}
    </group>
  )
}
