import { useEffect, useRef, useState } from 'react'
import { ClipboardCheck, Hammer, Layers, Ruler, UsersRound, Construction } from 'lucide-react'
import { gsap } from '../animations/gsapAnimations'
import { reasons } from '../data/site'
import { visual } from '../lib/asset'
import { reducedMotion } from '../lib/quality'
import Heading from './ui/Heading'

const icons = { layers: Layers, hammer: Hammer, crane: Construction, ruler: Ruler, users: UsersRound, check: ClipboardCheck }

export default function WhyChooseUs() {
  const root = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [[w, h], setSize] = useState([1200, 600])
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height]))
    ro.observe(frame.current!, { box: 'border-box' })
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-bg]', { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('[data-frame] path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'center 55%', scrub: 0.5 } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="why" ref={root} tabIndex={-1} className="relative isolate overflow-hidden bg-midnight">
      <div data-bg className="absolute -inset-y-[14%] inset-x-0 -z-10">
        <img {...visual('aerial')} sizes="100vw" alt="" loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 bg-midnight/65" />
      </div>
      <div className="wrap py-24 lg:py-40">
        <div className="relative">
        <div ref={frame} aria-hidden className="absolute inset-0" />
        <div className="px-6 py-14 sm:px-12 lg:px-20 lg:py-24">
          {/* Two gold strokes start at opposite chevron points and close around the section. */}
          <svg data-frame aria-hidden viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 size-full overflow-visible" fill="none" stroke="#D6AD60">
            <path pathLength={1} strokeDasharray="1" d={`M0 0H${w * 0.95}L${w} ${h / 2}L${w * 0.95} ${h}`} strokeWidth="2.5" />
            <path pathLength={1} strokeDasharray="1" d={`M${w * 0.95} ${h}H0V0`} strokeWidth="2.5" />
          </svg>
          <Heading lines={['Why choose', 'MV Builders?']} />
          <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-16 lg:pr-16">
            {reasons.map((r) => {
              const Icon = icons[r.icon]
              return (
                <li key={r.title} className="flex items-center gap-5">
                  <Icon size={42} strokeWidth={1.4} className="shrink-0 text-gold" />
                  <span className="text-[1.2rem] font-semibold leading-snug lg:text-[1.35rem]">{r.title}</span>
                </li>
              )
            })}
          </ul>
        </div>
        </div>
      </div>
    </section>
  )
}
