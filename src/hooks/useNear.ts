import { useEffect, useState, type RefObject } from 'react'

/** True while the element is within `margin` of the viewport. With `once`, stays true afterwards. */
export function useNear(ref: RefObject<Element | null>, margin = '0px', once = false) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => {
      setNear(e.isIntersecting)
      if (e.isIntersecting && once) io.disconnect()
    }, { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, margin, once])
  return near
}
