import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { lockScroll, revealImage } from '../animations/gsapAnimations'
import { categories, projects, type Category, type Project } from '../data/site'
import { asset } from '../lib/asset'
import Compare from './ui/Compare'
import Heading from './ui/Heading'

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All')
  const [open, setOpen] = useState<number | null>(null)
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter])
  const compare = useRef<HTMLDivElement>(null)
  useEffect(() => { if (compare.current) revealImage(compare.current) }, [])

  return (
    <section id="projects" tabIndex={-1} className="band bg-navy">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Heading lines={['Our projects,', 'from slab to ceiling']} />
          <p className="max-w-[48ch] text-lg text-steel lg:pb-2">Photographs from site. Pictures marked “Design reference” show a style, not a completed job.</p>
        </div>
        <div role="group" aria-label="Filter by category" className="mt-10 flex flex-wrap gap-x-7 gap-y-1 border-b border-white/15">
          {(['All', ...categories] as const).map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
              className="relative min-h-12 cursor-pointer text-[1rem] text-steel transition-colors hover:text-white aria-pressed:font-semibold aria-pressed:text-white">
              {c}
              {filter === c && <motion.span layoutId="filter" className="goldmetal absolute inset-x-0 -bottom-px h-[3px]" />}
            </button>
          ))}
        </div>
        <motion.ul layout className="mt-10 grid grid-flow-dense auto-rows-[5.5rem] grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[7rem] lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => <Tile key={p.id} p={p} onOpen={() => setOpen(i)} />)}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-28 grid items-end gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Heading lines={['Before and after']} />
          <p className="max-w-[48ch] text-lg text-steel lg:pb-2">What a renovation can change while the structure stays where it is.</p>
        </div>
        <div ref={compare} className="mt-10"><Compare /></div>
      </div>
      <Lightbox list={list} index={open} setIndex={setOpen} />
    </section>
  )
}

function Tile({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const ratio = p.w / p.h
  const span = ratio > 1.6 ? 'col-span-2 row-span-3' : ratio > 0.9 ? 'row-span-3' : 'row-span-4'
  const small = Math.min(480, p.w)
  return (
    <motion.li layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }} className={span}>
      <button type="button" onClick={onOpen} aria-label={`View ${p.title}`} className="lit group relative block size-full cursor-pointer overflow-hidden bg-midnight text-left">
        <img src={asset(`images/projects/${p.id}.webp`)} srcSet={`${asset(`images/projects/${p.id}-sm.webp`)} ${small}w, ${asset(`images/projects/${p.id}.webp`)} ${p.w}w`}
          sizes={ratio > 1.6 ? '(min-width: 1024px) 46vw, 92vw' : '(min-width: 1024px) 23vw, 46vw'} width={p.w} height={p.h} loading="lazy" alt={p.detail} className="size-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.06]" />
        <span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(8_11_18/.9),transparent_52%)]" />
        <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <span className="block text-[1rem] font-semibold leading-snug sm:text-[1.1rem]">{p.title}</span>
          {p.reference && <span className="mt-1 block text-sm text-gold">Design reference</span>}
        </span>
      </button>
    </motion.li>
  )
}

function Lightbox({ list, index, setIndex }: { list: Project[]; index: number | null; setIndex: (i: number | null) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const p = index === null ? null : list[index]
  const step = useCallback((d: number) => { if (index !== null) setIndex((index + d + list.length) % list.length) }, [index, list.length, setIndex])
  const isOpen = p !== null

  useEffect(() => {
    if (!isOpen) return
    const from = document.activeElement as HTMLElement | null
    lockScroll(true)
    box.current?.focus()
    return () => { lockScroll(false); from?.focus({ preventScroll: true }) }
  }, [isOpen])
  useEffect(() => {
    if (!isOpen) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') {
        const b = [...(box.current?.querySelectorAll('button') ?? [])]
        const last = b[b.length - 1], now = document.activeElement
        if (e.shiftKey ? now === b[0] || now === box.current : now === last) { e.preventDefault(); (e.shiftKey ? last : b[0])?.focus() }
      }
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [isOpen, step, setIndex])

  return (
    <AnimatePresence>
      {p && (
        <motion.div ref={box} role="dialog" aria-modal="true" aria-label={p.title} tabIndex={-1} data-lenis-prevent
          className="fixed inset-0 z-[70] grid grid-rows-[1fr_auto] bg-midnight outline-none lg:grid-cols-[1fr_25rem] lg:grid-rows-1"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <div className="relative min-h-0 overflow-hidden" onClick={(e) => { if (e.target === e.currentTarget) setIndex(null) }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={p.id} src={asset(`images/projects/${p.id}.webp`)} alt={p.detail} draggable={false}
                className="absolute inset-0 size-full cursor-grab object-contain p-4 lg:p-10"
                initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25} onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 80) step(i.offset.x < 0 ? 1 : -1) }} />
            </AnimatePresence>
          </div>
          <div className="flex flex-col justify-end gap-5 bg-navy p-6 lg:justify-center lg:p-10">
            <div aria-live="polite">
              <h3 className="display h3">{p.title}</h3>
              <p className="mt-3 text-white/85">{p.detail}</p>
              <p className="mt-3 text-[0.95rem] text-steel">{p.categories.join(', ')}</p>
              {p.reference && <p className="mt-3 text-[0.95rem] text-gold">Shown as a design reference.</p>}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="grid size-12 cursor-pointer place-items-center bg-white/10 hover:bg-white/20"><ChevronLeft /></button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className="grid size-12 cursor-pointer place-items-center bg-white/10 hover:bg-white/20"><ChevronRight /></button>
              <span className="ml-3 tabular-nums text-steel">{index! + 1} of {list.length}</span>
              <button type="button" onClick={() => setIndex(null)} className="ml-auto flex min-h-12 cursor-pointer items-center gap-2 px-3 font-semibold hover:text-gold"><X size={20} />Close</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
