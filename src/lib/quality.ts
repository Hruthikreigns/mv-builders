export type Tier = 'high' | 'medium' | 'static'

let cached: Tier | undefined

/** Decides once whether this device gets live 3D, a lighter version, or the pre-rendered stills. */
export function getTier(): Tier {
  if (cached) return cached
  const forced = new URLSearchParams(location.search).get('quality')
  if (forced === 'high' || forced === 'medium' || forced === 'static') return (cached = forced)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return (cached = 'static')
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return (cached = 'static')
  const small = Math.min(innerWidth, screen.width) < 768
  if (small) return (cached = 'static')
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) return (cached = 'static')
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const name = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '')
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return (cached = 'static')
  } catch {
    return (cached = 'static')
  }
  const touch = matchMedia('(pointer: coarse)').matches
  const light = (navigator.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
  return (cached = touch || light ? 'medium' : 'high')
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
