import { useEffect, useRef } from 'react'
import { gsap } from '../animations/gsapAnimations'
import { steps } from '../data/site'
import { asset } from '../lib/asset'
import { reducedMotion } from '../lib/quality'
import Heading from './ui/Heading'

/** The white side of the business card: a horizontal timeline that scrolls sideways while the section is pinned. */
export default function Process() {
  const root = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const line = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion()) return
    const mm = gsap.matchMedia(root)
    mm.add('(min-width: 1024px)', () => {
      const shift = () => Math.max(0, track.current!.scrollWidth - innerWidth)
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: pin.current, start: 'top top', end: () => `+=${shift() + innerHeight * 0.5}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } })
      tl.to(track.current, { x: () => -shift(), duration: 1 }, 0).fromTo(line.current, { scaleX: 0.06 }, { scaleX: 1, duration: 1 }, 0)
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el, i) => {
        tl.fromTo(el.querySelector('img'), { rotate: -14, y: 40, opacity: i < 2 ? 1 : 0.15 }, { rotate: 0, y: 0, opacity: 1, duration: 0.22, ease: 'power2.out' }, Math.max(0, (i - 1.6) * 0.17))
      })
    })
    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: track.current, start: 'top 65%', end: 'bottom 60%', scrub: true } })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="process" ref={root} tabIndex={-1} className="overflow-hidden bg-white text-navy">
      <div ref={pin} className="flex flex-col justify-center py-24 lg:h-svh lg:min-h-[44rem] lg:py-0">
        <div className="wrap grid items-end gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Heading lines={['Six steps from', 'first call to front door']} />
          <p className="max-w-[44ch] text-lg text-[#4a5568] lg:pb-3">The order matters. Each step is finished before the next one starts.</p>
        </div>
        <ol ref={track} className="relative mt-14 grid gap-12 px-5 md:px-12 lg:mt-12 lg:flex lg:w-max lg:gap-0 lg:px-[max(3rem,calc((100vw-92rem)/2))]">
          <div ref={line} aria-hidden className="goldmetal absolute bottom-0 left-5 top-0 w-[3px] origin-top md:left-12 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[17.25rem] lg:h-[3px] lg:w-full lg:origin-left" />
          {steps.map((s, i) => (
            <li key={s.title} data-step className="relative grid grid-cols-[6.5rem_1fr] items-center gap-5 pl-6 lg:block lg:w-[25rem] lg:pl-0 lg:pr-14">
              <img src={asset(`images/visuals/ic_${s.icon}.webp`)} width={420} height={420} alt="" loading="lazy" className="w-full lg:h-60 lg:w-60" />
              <div className="lg:pt-[4.4rem]">
                <h3 className="display text-[1.35rem] lg:text-[1.6rem]"><span className="mr-3 tabular-nums text-gold-deep">{i + 1}</span>{s.title}</h3>
                <p className="mt-2 max-w-[32ch] text-[#4a5568] lg:mt-3">{s.text}</p>
              </div>
              <span aria-hidden className="absolute left-0 top-1/2 size-4 -translate-x-[6.5px] rotate-45 bg-gold lg:left-[7rem] lg:top-[16.85rem] lg:translate-x-0" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
