import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'
import { asset } from '../../lib/asset'
import { MODEL } from './cityData'

export type Part = { geometry: THREE.BufferGeometry; material: THREE.MeshStandardMaterial; offset: THREE.Matrix4 }
export type Parts = Record<string, Part[]>
let prepared: Parts | undefined

/** Loads the GLB once, tunes its materials for real time and returns the meshes grouped by model name. */
export function useCityModel(): Parts {
  const { scene } = useGLTF(asset(MODEL), false, true)
  return (prepared ??= prepare(scene))
}

function prepare(scene: THREE.Object3D): Parts {
  scene.updateMatrixWorld(true)
  const parts: Parts = {}
  for (const root of scene.children) {
    root.traverse((o) => {
      const m = o as THREE.Mesh
      if (!m.isMesh) return
      const material = m.material as THREE.MeshStandardMaterial
      tune(material)
      ;(parts[root.name] ??= []).push({ geometry: m.geometry, material, offset: m.matrixWorld.clone() })
    })
  }
  return parts
}

function tune(m: THREE.MeshStandardMaterial) {
  if (m.userData.tuned) return
  m.userData.tuned = true
  for (const t of [m.map, m.emissiveMap]) if (t) t.anisotropy = 8
  switch (m.name) {
    case 'window': m.emissiveIntensity = 1.7; m.roughness = 0.08; m.envMapIntensity = 1.5; break
    case 'glass': case 'rail': m.transparent = true; m.depthWrite = false; m.envMapIntensity = 1.6; m.side = THREE.DoubleSide; break
    case 'leaf': case 'palm': m.transparent = false; m.alphaTest = 0.42; m.side = THREE.DoubleSide; m.depthWrite = true; break
    case 'net': m.transparent = true; m.side = THREE.DoubleSide; break
    case 'glowwall': m.emissiveIntensity = 0.85; break
    case 'glow': m.emissiveIntensity = 5; break
    case 'head': m.emissiveIntensity = 7; break
    case 'tail': m.emissiveIntensity = 5; break
    case 'water': m.envMapIntensity = 0.75; m.roughness = 0.06; break
    case 'asphalt': m.roughness = 0.42; m.envMapIntensity = 0.9; break
  }
}
