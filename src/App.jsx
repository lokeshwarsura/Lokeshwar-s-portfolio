import { useEffect } from 'react'
import Home from './pages/Home'
import Lenis from '@studio-freight/lenis'
import './App.css'

export default function App() {
  // Initialize Lenis smooth scroll for a premium, buttery feel
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 font-sans antialiased selection:bg-[#7C3AED]/30 selection:text-white relative overflow-x-hidden">
      <Home />
    </div>
  )
}
