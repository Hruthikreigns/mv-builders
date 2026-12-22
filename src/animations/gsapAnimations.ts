import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { reducedMotion } from '../lib/quality'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (reducedMotion() || matchMedia('(pointer: coarse)').matches) return () => {}
  lenis = new Lenis({ duration: 1.1, anchors: false })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t: number) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export const lockScroll = (lock: boolean) => {
  if (lock) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}

function jump(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const top = id === 'home' ? 0 : el.getBoundingClientRect().top + scrollY
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true })
  else window.scrollTo({ top, behavior: 'instant' })
  ScrollTrigger.update()
  el.focus({ preventScroll: true })
}

let wiping = false
/** Section change: the gold chevron from the business card sweeps across while the page moves underneath. */
export function goTo(id: string) {
  if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`)
  const wipe = document.getElementById('wipe')
  if (!wipe || reducedMotion()) return jump(id)
  if (wiping) return
  wiping = true
  gsap.timeline({ onComplete: () => { wiping = false } })
    .set(wipe, { visibility: 'visible', xPercent: -135 })
    .to(wipe, { xPercent: 0, duration: 0.5, ease: 'power3.in' })
    .add(() => jump(id))
    .to(wipe, { xPercent: 135, duration: 0.65, ease: 'power3.out' }, '+=0.08')
    .set(wipe, { visibility: 'hidden' })
}

/** Headline reveal: each line rises out of its own mask. */
export function revealLines(scope: Element) {
  const lines = scope.querySelectorAll('[data-line]')
  if (!lines.length || reducedMotion()) return
  gsap.from(lines, {
    yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09,
    scrollTrigger: { trigger: scope, start: 'top 82%', once: true },
  })
}

/** Image reveal: opens along the chevron angle and settles from a slight zoom. */
export function revealImage(el: Element) {
  if (reducedMotion()) return
  gsap.fromTo(el,
    { clipPath: 'polygon(0 0, 0 0, 0 50%, 0 100%, 0 100%)' },
    {
      clipPath: 'polygon(0 0, 100% 0, 130% 50%, 100% 100%, 0 100%)', duration: 1.3, ease: 'power3.inOut', clearProps: 'clipPath',
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
    })
}

export { gsap, ScrollTrigger }
