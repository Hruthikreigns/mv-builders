import * as THREE from 'three'
import layout from '../../data/cityLayout.json'

type Row = [string, number, number, number, number]
const rows = layout as Row[]
export const MODEL = 'models/city.glb'

/** The city was modelled Z-up; this converts a plan coordinate to three.js space. */
export const at = (x: number, y: number, z: number) => new THREE.Vector3(x, z, -y)

const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0)
export const placement = (x: number, y: number, z: number, r: number, s: number, target = new THREE.Matrix4()) =>
  target.compose(at(x, y, z), q.setFromAxisAngle(up, r), new THREE.Vector3(s, s, s))

/** Trees and buildings stand on the kerb; the one parked car stands on the villa's driveway. */
const onKerb = (n: string) => (n === 'car1' ? 0.33 : n.startsWith('car') || n === 'lamp' ? 0 : 0.18)
/** Models that get their own component instead of plain instancing. */
const special = new Set(['villa', 'frame', 'mast', 'jib'])

export function instances(light: boolean) {
  const out: Record<string, THREE.Matrix4[]> = {}
  let i = 0
  for (const [n, x, y, r, s] of rows) {
    if (special.has(n)) continue
    const plant = n.startsWith('tree') || n === 'palm'
    // The lighter scene keeps the boulevard and the villa garden and thins out everything behind them.
    if (light && plant && Math.abs(x) > 34 && i++ % 3) continue
    if (light && !plant && Math.abs(x) > 175) continue
    ;(out[n] ??= []).push(placement(x, y, onKerb(n), r, s))
  }
  return out
}
export const site = Object.fromEntries(rows.filter((r) => special.has(r[0])).map((r) => [r[0], r]))
export const lamps = rows.filter((r) => r[0] === 'lamp').map(([, x, y, r]) => at(x + 1.6 * Math.cos(r), y + 1.6 * Math.sin(r), 8))

export type Path = { pos: THREE.CatmullRomCurve3; look: THREE.CatmullRomCurve3 }
const curve = (p: [number, number, number][]) => new THREE.CatmullRomCurve3(p.map((a) => at(...a)), false, 'centripetal')

export const heroPath: Path = {
  pos: curve([[-34, -470, 176], [-12, -372, 104], [-3, -275, 54], [2, -180, 26], [0, -100, 11], [-5, -52, 4.4], [-9.5, -28, 2.7]]),
  look: curve([[0, -190, 40], [0, -160, 28], [0, -90, 22], [0, -20, 14], [-1, 0, 9], [-6, 3, 6.6], [-10, 3, 5.5]]),
}
export const tourPath: Path = {
  pos: curve([[-14, -456, 150], [0, -208, 28], [6, -186, 14], [4, -124, 9], [-5, -109, 8], [0, -50, 6], [9, -21.5, 2.5]]),
  look: curve([[14, -200, 46], [38, -146, 15], [41, -143, 15], [42, -64, 11], [-42, -76, 13], [-2, 0, 6], [-0.8, 3, 4.6]]),
}
