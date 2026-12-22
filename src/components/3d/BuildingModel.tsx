import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Part } from './useCityModel'

const noShadow = new Set(['glass', 'rail', 'window', 'glow', 'head', 'tail', 'mark', 'net'])

/** Draws every copy of one modelled building (or tree, or lamp) with GPU instancing. */
export default function BuildingModel({ parts, matrices, shadows }: { parts: Part[]; matrices: THREE.Matrix4[]; shadows: boolean }) {
  return <>{parts.map((p, i) => <Instances key={i} part={p} matrices={matrices} shadows={shadows} />)}</>
}

function Instances({ part, matrices, shadows }: { part: Part; matrices: THREE.Matrix4[]; shadows: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const placed = useMemo(() => matrices.map((m) => m.clone().multiply(part.offset)), [matrices, part])
  useLayoutEffect(() => {
    const mesh = ref.current!
    placed.forEach((m, i) => mesh.setMatrixAt(i, m))
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [placed])
  const shade = shadows && !noShadow.has(part.material.name)
  return <instancedMesh ref={ref} args={[part.geometry, part.material, placed.length]} castShadow={shade} receiveShadow={shade} dispose={null} />
}
