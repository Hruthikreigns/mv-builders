import { lazy, useEffect, useRef, useState } from 'react'
import { Rotate3d } from 'lucide-react'
import { gsap, ScrollTrigger } from '../animations/gsapAnimations'
import { commitments, stats } from '../data/site'
import { useNear } from '../hooks/useNear'
import { visual } from '../lib/asset'
import { getTier, reducedMotion } from '../lib/quality'
import Heading from './ui/Heading'
import SceneBoundary from './ui/SceneBoundary'

const VillaViewer = lazy(() => import('./3d/VillaViewer'))
const CHEVRON = 'polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)'

export default function About() {
  const root = useRef<HTMLElement>(null)
  const build = useRef(0)
  const tier = getTier()
  const [failed, setFailed] = useState(false)
  const live = tier !== 'static' && !failed
  const mount = useNear(root, '60% 0px', true)
  const active = useNear(root, '0px')

  useEffect(() => {
    if (!live) return
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top 75%', end: 'top 5%', scrub: true, onUpdate: (s) => { build.current = s.progress } })
    return () => st.kill()
  }, [live])

  return (
    <section id="about" ref={root} tabIndex={-1} className="bg-midnight">
      <div className="grid lg:min-h-[52rem] lg:grid-cols-[1.12fr_1fr]">
        <div className="relative h-[72vw] max-h-[38rem] lg:h-auto lg:max-h-none">
          <div aria-hidden className="goldmetal absolute inset-0" style={{ clipPath: CHEVRON }} />
          <div className="absolute inset-0 right-[5px] bg-navy" style={{ clipPath: CHEVRON }}>
            {!live && <img {...visual('residential')} sizes="(min-width: 1024px) 52vw, 100vw" loading="lazy" alt="3D visualisation of a two-storey villa beside a pool at dusk" className="size-full object-cover" />}
            {live && mount && <SceneBoundary onFail={() => setFailed(true)}><VillaViewer progress={build} active={active} shadows={tier === 'high'} /></SceneBoundary>}
          </div>
          {live && <p className="glass pointer-events-none absolute bottom-6 left-6 flex items-center gap-2.5 px-4 py-2 text-[0.95rem]"><Rotate3d size={18} className="text-gold" />Drag to look around</p>}
        </div>
        <div className="self-center px-5 py-20 md:px-12 lg:py-28 lg:pl-20 lg:pr-[max(3rem,calc((100vw-92rem)/2))]">
          <Heading lines={['Building Better.', 'Living Better.']} />
          <p className="mt-8 max-w-[56ch] text-xl leading-relaxed text-white/90">MV Builders is committed to delivering quality construction, beautiful architectural spaces and reliable building solutions.</p>
          <p className="mt-5 max-w-[60ch] text-steel">We believe every building starts with a strong foundation and becomes extraordinary through quality workmanship, thoughtful design and attention to detail.</p>
          <h3 className="mt-12 text-lg font-semibold">Our commitment</h3>
          <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {commitments.map((c) => <li key={c} className="border-t border-white/15 py-3.5 text-[1.05rem]">{c}</li>)}
          </ul>
        </div>
      </div>
      <Stats />
    </section>
  )
}

function Stats() {
  const root = useRef<HTMLDListElement>(null)
  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        gsap.from({ v: end }, {
          v: 0, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate() { el.textContent = String(Math.round((this.targets()[0] as { v: number }).v)) },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <div className="bg-navy">
      <dl ref={root} className="wrap grid grid-cols-2 gap-y-10 py-12 lg:grid-cols-4 lg:py-16">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end pr-4">
            <dt className="mt-2 text-steel">{s.label}{s.value === null && <span className="block text-sm text-gold">Figure to be added</span>}</dt>
            <dd className="display text-[clamp(2.4rem,4.6vw,4.4rem)] tabular-nums">
              {s.value === null ? <span className="text-white/30" aria-label="Not yet provided">00</span> : <><span data-count={s.value}>{s.value}</span>{s.suffix}</>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
