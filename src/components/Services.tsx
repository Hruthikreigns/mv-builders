import type { PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { goTo } from '../animations/gsapAnimations'
import { services, type Service } from '../data/site'
import { visual } from '../lib/asset'
import { reducedMotion } from '../lib/quality'
import Heading from './ui/Heading'

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5']

export default function Services() {
  return (
    <section id="services" tabIndex={-1} className="band bg-midnight">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Heading lines={['One contractor,', 'from footing to final coat']} />
          <p className="max-w-[48ch] text-lg text-steel lg:pb-3">Six kinds of work, handled together or on their own. Choose one to start an enquiry.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => <Card key={s.title} s={s} wide={i === 0 || i === 3 || i === 4} className={spans[i]} />)}
        </div>
        <p className="mt-6 text-[0.95rem] text-steel">Pictures in this section are 3D visualisations. Site photographs are under Projects.</p>
      </div>
    </section>
  )
}

function Card({ s, wide, className }: { s: Service; wide: boolean; className: string }) {
  const px = useMotionValue(0), py = useMotionValue(0)
  const spring = { stiffness: 160, damping: 18 }
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), spring)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), spring)
  const ix = useSpring(useTransform(px, [-0.5, 0.5], [14, -14]), spring)
  const iy = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), spring)
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
    px.set(x / r.width - 0.5); py.set(y / r.height - 0.5)
    e.currentTarget.style.setProperty('--mx', `${x}px`); e.currentTarget.style.setProperty('--my', `${y}px`)
  }
  const reset = () => { px.set(0); py.set(0) }
  const enquire = () => {
    dispatchEvent(new CustomEvent('mv:enquire', { detail: s.projectType }))
    goTo('contact')
  }
  const sizes = wide ? '(min-width: 1024px) 56vw, (min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw'
  return (
    <motion.article onPointerMove={move} onPointerLeave={reset} style={{ rotateX, rotateY, transformPerspective: 1100, transformStyle: 'preserve-3d' }}
      className={`lit group relative isolate h-[25rem] sm:h-[29rem] ${className}`}>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-navy">
        <motion.div className="absolute -inset-5" style={{ x: ix, y: iy }}>
          <img {...visual(s.image)} sizes={sizes} loading="lazy" alt={s.alt} className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
          {s.before && <img {...visual(s.before)} sizes={sizes} loading="lazy" alt="" className="absolute inset-0 size-full object-cover transition-[clip-path,transform] duration-[1.2s] ease-[cubic-bezier(.76,0,.24,1)] [clip-path:polygon(0_0,46%_0,58%_50%,46%_100%,0_100%)] group-hover:scale-[1.06] group-hover:[clip-path:polygon(0_0,0_0,0_50%,0_100%,0_100%)]" />}
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(8_11_18/.94)_4%,rgb(8_11_18/.62)_30%,transparent_58%)]" />
      </div>
      <button type="button" onClick={enquire} className="absolute inset-0 flex size-full cursor-pointer flex-col items-start justify-end p-7 text-left sm:p-9" style={{ transform: 'translateZ(42px)' }}>
        <h3 className="display h3">{s.title}</h3>
        <span className="mt-3 block max-w-[42ch] text-white/85">{s.text}</span>
        <span className="mt-4 text-[0.98rem] font-semibold text-gold underline decoration-gold/40 underline-offset-[6px] transition-colors group-hover:decoration-gold">Enquire about this</span>
      </button>
    </motion.article>
  )
}
