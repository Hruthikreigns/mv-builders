import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { reducedMotion } from '../../lib/quality'

/** Pulls its child a few pixels towards the pointer. Mouse only. */
export default function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.22)
    y.set((e.clientY - r.top - r.height / 2) * 0.32)
  }
  const reset = () => { x.set(0); y.set(0) }
  return <motion.div className={`inline-flex ${className}`} style={{ x, y }} onPointerMove={move} onPointerLeave={reset}>{children}</motion.div>
}
