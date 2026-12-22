import { lazy, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '../animations/gsapAnimations'
import { cityStops } from '../data/site'
import { useNear } from '../hooks/useNear'
import { visual } from '../lib/asset'
import { getTier } from '../lib/quality'
import SceneBoundary from './ui/SceneBoundary'

const CityScene = lazy(() => import('./3d/CityScene'))

/** Scroll drives the camera through the city, one stop per caption. */
export default function CityExperience() {
  const root = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const [stop, setStop] = useState(0)
  const [ready, setReady] = useState(false)
  const tier = getTier()
  const [failed, setFailed] = useState(false)
  const live = tier !== 'static' && !failed
  const mount = useNear(root, '120% 0px', true)
  const active = useNear(root, '0px')
  const n = cityStops.length

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (s) => { progress.current = s.progress; setStop(Math.min(n - 1, Math.floor(s.progress * n * 0.999))) },
    })
    return () => st.kill()
  }, [n])

  return (
    <section id="city" ref={root} tabIndex={-1} className="relative bg-midnight" style={{ height: live ? `${n * 125}svh` : `${n * 75}svh` }} aria-label="Building the Future">
      <div className="sticky top-0 h-svh overflow-hidden">
        {(!live || !ready) && cityStops.map((s, i) => (
          mount && Math.abs(i - stop) < 2 && <img key={s.image} {...visual(s.image)} sizes="max(100vw, 150vh)" alt="" className={`drift absolute inset-0 size-full object-cover transition-opacity duration-700 ${i === stop ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        {live && mount && <div className="absolute inset-0"><SceneBoundary onFail={() => setFailed(true)}><CityScene mode="tour" tier={tier} progress={progress} active={active} onReady={() => setReady(true)} /></SceneBoundary></div>}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(8_11_18/.92),rgb(8_11_18/.35)_34%,transparent_58%)]" />
        <div className="wrap absolute inset-x-0 bottom-24 lg:bottom-20">
          <div className="grid">
            {cityStops.map((s, i) => (
              <div key={s.title} aria-hidden={i !== stop} className={`col-start-1 row-start-1 self-end transition-[opacity,transform] duration-700 ease-out ${i === stop ? 'opacity-100' : i < stop ? '-translate-y-8 opacity-0' : 'translate-y-8 opacity-0'}`}>
                <h2 className="display h2 max-w-[16ch]">{s.title}</h2>
                <p className="mt-4 max-w-[50ch] text-lg text-white/90">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-5 gap-2" aria-hidden>
            {cityStops.map((s, i) => <span key={s.title} className={`h-[3px] transition-colors duration-500 ${i <= stop ? 'bg-gold' : 'bg-white/25'}`} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
