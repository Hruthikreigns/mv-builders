import { lazy, useEffect, useRef, useState } from 'react'
import { gsap, goTo } from '../animations/gsapAnimations'
import { asset } from '../lib/asset'
import { getTier, reducedMotion } from '../lib/quality'
import { useNear } from '../hooks/useNear'
import { Mark } from './ui/Logo'
import Magnetic from './ui/Magnetic'
import { company } from '../data/site'
import SceneBoundary from './ui/SceneBoundary'

const CityScene = lazy(() => import('./3d/CityScene'))
const FLIGHT = 9.5

/**
 * Full-screen opening. On capable machines: a live flight over the city, down the boulevard, to the villa.
 * On phones and with reduced motion: the same final view, ray traced in advance.
 */
export default function Hero3D({ started, onProgress }: { started: boolean; onProgress: (n: number) => void }) {
  const root = useRef<HTMLElement>(null)
  const flight = useRef(0)
  const tier = getTier()
  const [failed, setFailed] = useState(false)
  const live = tier !== 'static' && !failed
  const visible = useNear(root, '0px')
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(0)

  useEffect(() => { if (tier !== 'static') onProgress(ready || failed ? 100 : Math.min(96, loaded)) }, [tier, failed, ready, loaded, onProgress])

  useEffect(() => {
    if (!started || reducedMotion()) { if (started) flight.current = 1; return }
    const delay = tier !== 'static' ? 3.4 : 0.1
    const ctx = gsap.context(() => {
      if (tier !== 'static') gsap.to(flight, { current: 1, duration: FLIGHT, ease: 'sine.inOut' })
      gsap.timeline({ delay })
        .from('[data-part=house]', { y: 22, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0)
        .from('[data-part=mv]', { y: 26, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.1)
        .from('[data-part=towers] path', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, stagger: 0.07, ease: 'power3.out' }, 0.25)
        .from('[data-name] span', { yPercent: 115, duration: 1, stagger: 0.03, ease: 'expo.out' }, 0.35)
        .from('[data-line]', { yPercent: 115, duration: 1.2, stagger: 0.13, ease: 'expo.out' }, 0.6)
        .from('[data-fade]', { opacity: 0, y: 16, duration: 0.9, stagger: 0.12, ease: 'power2.out' }, 1.15)
      gsap.to('[data-copy]', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: '15% top', end: '80% top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [started, tier])

  const hold = !started && !reducedMotion() ? 'invisible' : ''
  return (
    <section id="home" ref={root} tabIndex={-1} className="relative h-svh min-h-[42rem] overflow-hidden bg-midnight">
      <picture>
        <source media="(orientation: portrait)" srcSet={asset('images/visuals/hero_m-900.webp')} />
        <img src={asset('images/visuals/hero-1920.webp')} alt="A lit two-storey villa at dusk with a city skyline behind it" fetchPriority="high"
          onLoad={() => { if (!live) onProgress(100) }} onError={() => { if (!live) onProgress(100) }}
          className={`absolute inset-x-0 bottom-0 h-full w-full object-cover transition-opacity portrait:-top-[22%] portrait:bottom-auto portrait:h-[122%] duration-1000 ${live && ready ? 'opacity-0' : ''} ${live ? '' : 'drift'}`} />
      </picture>
      {live && (
        <div className="absolute inset-0">
          <SceneBoundary onFail={() => setFailed(true)}><CityScene mode="hero" tier={tier} progress={flight} active={visible} onLoad={setLoaded} onReady={() => setReady(true)} /></SceneBoundary>
        </div>
      )}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(8_11_18/.55),transparent_22%,transparent_36%,rgb(8_11_18/.86)_58%,rgb(8_11_18/.97))] lg:bg-[linear-gradient(90deg,rgb(8_11_18/.86),rgb(8_11_18/.5)_38%,transparent_62%),linear-gradient(0deg,rgb(8_11_18/.75),transparent_24%)]" />

      <div data-copy className={`wrap relative flex h-full flex-col justify-end pb-9 lg:justify-center lg:pb-0 lg:pt-16 ${hold}`}>
        <div className="flex items-center gap-4 lg:gap-6">
          <Mark className="hidden w-28 lg:block" />
          <p data-name aria-label={company.name} className="display line text-[clamp(1.5rem,3.1vw,3rem)] font-bold">
            {'MV BUILDERS'.split('').map((c, i) => <span key={i} aria-hidden className={`!inline-block ${i < 2 ? 'text-gold' : ''}`}>{c === ' ' ? '\u00a0' : c}</span>)}
          </p>
        </div>
        <h1 className="display mt-5 text-[clamp(1.72rem,3.9vw,4rem)] lg:mt-9">
          <span className="line"><span data-line>BUILDING YOUR DREAMS. </span></span>
          <span className="line"><span data-line>CREATING YOUR FUTURE.</span></span>
        </h1>
        <p data-fade className="mt-4 max-w-[46ch] text-[1.05rem] text-white/90 lg:mt-6 lg:text-xl lg:leading-relaxed">
          From strong foundations to extraordinary living spaces, we turn your vision into reality.
        </p>
        <div data-fade className="mt-7 flex flex-wrap gap-3 lg:mt-10 lg:gap-4">
          <Magnetic><a href="#projects" className="btn btn-gold" onClick={(e) => { e.preventDefault(); goTo('projects') }}>Explore our projects</a></Magnetic>
          <Magnetic><a href="#contact" className="btn btn-glass" onClick={(e) => { e.preventDefault(); goTo('contact') }}>Get a free quote</a></Magnetic>
        </div>
      </div>
    </section>
  )
}
