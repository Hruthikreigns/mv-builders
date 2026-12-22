import { useEffect, useRef } from 'react'
import { revealLines } from '../../animations/gsapAnimations'

/** Section heading. Each entry in `lines` is revealed from its own mask. */
export default function Heading({ lines, className = '' }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (ref.current) revealLines(ref.current) }, [])
  return (
    <h2 ref={ref} className={`display h2 ${className}`}>
      {lines.map((l) => <span className="line" key={l}><span data-line>{l} </span></span>)}
    </h2>
  )
}
