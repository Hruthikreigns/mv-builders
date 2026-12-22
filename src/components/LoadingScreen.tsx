import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, lockScroll } from '../animations/gsapAnimations'
import { getTier, reducedMotion } from '../lib/quality'
import { Mark } from './ui/Logo'

const MIN = 900
const MAX = 9000

/** The logo rises while the city downloads. Shows real progress and never holds the page for more than 9s. */
export default function LoadingScreen({ progress, onDone }: { progress: number; onDone: () => void }) {
  const [open, setOpen] = useState(() => !reducedMotion())
  const [expired, setExpired] = useState(false)
  const [settled, setSettled] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) { onDone(); return }
    lockScroll(true)
    const a = setTimeout(() => setSettled(true), getTier() === 'static' ? 500 : MIN), b = setTimeout(() => setExpired(true), MAX)
    const ctx = gsap.context(() => {
      gsap.timeline()
        .from('[data-part=house]', { y: 26, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('[data-part=mv]', { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.12)
        .from('[data-part=towers] path', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.3)
    }, root)
    return () => { clearTimeout(a); clearTimeout(b); ctx.revert(); lockScroll(false) }
  }, [open, onDone])

  useEffect(() => {
    if (open && ((settled && progress >= 100) || expired)) setOpen(false)
  }, [open, settled, expired, progress])

  return (
    <AnimatePresence>
      {open && (
        <motion.div ref={root} role="status" aria-label="Loading MV Builders" className="fixed inset-0 z-[80] grid place-items-center bg-midnight"
          exit={{ clipPath: 'polygon(100% 0, 100% 0, 100% 50%, 100% 100%, 100% 100%)' }}
          initial={{ clipPath: 'polygon(0% 0, 100% 0, 100% 50%, 100% 100%, 0% 100%)' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
          <div className="grid justify-items-center gap-8">
            <Mark className="w-40 sm:w-48" />
            <div className="h-[3px] w-56 overflow-hidden bg-white/10">
              <motion.div className="goldmetal h-full origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: Math.max(0.06, progress / 100) }} transition={{ duration: 0.4 }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
