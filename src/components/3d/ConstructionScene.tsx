import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useCityModel, type Part } from './useCityModel'
import { placement, site } from './cityData'
import BuildingModel from './BuildingModel'

/** The unfinished frame, with its tower crane slewing slowly. */
export default function ConstructionScene({ shadows }: { shadows: boolean }) {
  const parts = useCityModel()
  const jib = useRef<THREE.Group>(null)
  const place = useMemo(() => {
    const m = (n: string) => { const [, x, y, r, s] = site[n]; return [placement(x, y, 0.18, r, s)] }
    return { frame: m('frame'), mast: m('mast') }
  }, [])
  const [, x, y, r] = site.jib
  useFrame(({ clock }) => { if (jib.current) jib.current.rotation.y = r + Math.sin(clock.elapsedTime * 0.07) * 0.75 })
  return (
    <>
      <BuildingModel parts={parts.frame} matrices={place.frame} shadows={shadows} />
      <BuildingModel parts={parts.mast} matrices={place.mast} shadows={shadows} />
      <group ref={jib} position={[x, 48, -y]} rotation-y={r} dispose={null}>
        {parts.jib.map((p: Part, i) => <mesh key={i} geometry={p.geometry} material={p.material} matrixAutoUpdate={false} matrix={p.offset} castShadow={shadows} />)}
      </group>
    </>
  )
}
