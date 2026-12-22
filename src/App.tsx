import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import { startSmoothScroll } from './animations/gsapAnimations'
import Cursor from './components/ui/Cursor'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  useEffect(() => startSmoothScroll(), [])
  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={import.meta.env.VITE_PREVIEW ? <Home /> : <NotFound />} />
      </Routes>
      <div id="wipe" aria-hidden className="pointer-events-none invisible fixed inset-y-0 -left-[20vw] z-[90] w-[140vw] bg-midnight"
        style={{ clipPath: 'polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 12% 50%)' }}>
        <div className="goldmetal absolute inset-0" style={{ clipPath: 'polygon(87% 0, 88% 0, 100% 50%, 88% 100%, 87% 100%, 99% 50%)' }} />
      </div>
    </MotionConfig>
  )
}
