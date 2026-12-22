import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { visual } from '../../lib/asset'
import { comparison } from '../../data/site'

/** Before/after slider. A real range input underneath keeps it usable by keyboard and touch. */
export default function Compare() {
  const [v, setV] = useState(48)
  const before = visual('reno_old'), after = visual('reno_new')
  return (
    <figure>
      <div className="relative aspect-[4/3] touch-pan-y select-none overflow-hidden lg:aspect-[21/10]">
        <img {...after} sizes="(min-width: 1024px) 90vw, 100vw" loading="lazy" alt="The house after renovation" className="absolute inset-0 size-full object-cover object-[50%_62%]" />
        <img {...before} sizes="(min-width: 1024px) 90vw, 100vw" loading="lazy" alt="The same house before renovation" className="absolute inset-0 size-full object-cover object-[50%_62%]" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }} />
        <span className="glass absolute bottom-4 left-4 px-3 py-1 text-sm font-semibold transition-opacity" style={{ opacity: v > 14 ? 1 : 0 }}>Before</span>
        <span className="glass absolute bottom-4 right-4 px-3 py-1 text-sm font-semibold transition-opacity" style={{ opacity: v < 86 ? 1 : 0 }}>After</span>
        <div className="goldmetal pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2" style={{ left: `${v}%` }}>
          <span className="goldmetal absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-midnight"><MoveHorizontal size={22} /></span>
        </div>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Reveal before or after" className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
      <figcaption className="mt-4 text-[0.95rem] text-steel">Drag to compare. {comparison.note}</figcaption>
    </figure>
  )
}
