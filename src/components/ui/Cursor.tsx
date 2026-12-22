import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { reducedMotion } from '../../lib/quality'

/** A gold ring that trails the normal pointer and opens over anything clickable. Desktop only. */
export default function Cursor() {
  const [on, setOn] = useState(false)
  const [hot, setHot] = useState(false)
  const mx = useMotionValue(-100), my = useMotionValue(-100)
  const x = useSpring(mx, { stiffness: 420, damping: 34 }), y = useSpring(my, { stiffness: 420, damping: 34 })
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || reducedMotion()) return
    const move = (e: PointerEvent) => {
      mx.set(e.clientX); my.set(e.clientY); setOn(true)
      setHot(!!(e.target as Element | null)?.closest?.('a,button,select,input,textarea,[data-hot]'))
    }
    const leave = () => setOn(false)
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave) }
  }, [mx, my])
  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] -ml-4 -mt-4 size-8 rounded-full border border-gold"
      style={{ x, y }} animate={{ opacity: on ? 1 : 0, scale: hot ? 1.6 : 1, backgroundColor: hot ? 'rgba(214,173,96,.16)' : 'rgba(214,173,96,0)' }} transition={{ duration: 0.2 }} />
  )
}
