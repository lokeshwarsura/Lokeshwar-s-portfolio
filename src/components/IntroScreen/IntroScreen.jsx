import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function IntroScreen({ onComplete }) {
  const [stage, setStage] = useState(0) // 0: line drawing, 1: expanding structure, 2: completed

  useEffect(() => {
    // Stage 0 -> 1: thin line expands into structure after 1.5s
    const timer1 = setTimeout(() => {
      setStage(1)
    }, 1500)

    // Stage 1 -> 2: fade out and complete intro after 4s
    const timer2 = setTimeout(() => {
      setStage(2)
      if (onComplete) onComplete()
    }, 4200)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence>
      {stage < 2 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center overflow-hidden"
        >
          {/* Volumetric ambient fog glow in the background */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-[#7C3AED]/5 blur-[120px] pointer-events-none"></div>
          
          <div className="relative w-full max-w-lg flex flex-col items-center px-6">
            
            {/* The Cinematic Laser Line & Structure */}
            <div className="relative w-full h-40 flex items-center justify-center">
              {stage === 0 ? (
                // Thin glowing horizontal laser line drawing
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '80%' }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                  className="h-[1px] bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent shadow-[0_0_12px_rgba(124,58,237,0.8)]"
                ></motion.div>
              ) : (
                // Line expands into a glowing floating vector structure (nested rings & wireframe outline)
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex items-center justify-center"
                >
                  {/* Outer rotating ring */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-28 h-28 border border-[#7C3AED]/30 rounded-full flex items-center justify-center"
                  >
                    <div className="absolute top-0 w-2 h-2 bg-[#7C3AED] rounded-full shadow-[0_0_8px_#7C3AED]"></div>
                  </motion.div>

                  {/* Inner rotating ring */}
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-20 h-20 border border-white/20 rounded-full flex items-center justify-center"
                  >
                    <div className="absolute bottom-0 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_#fff]"></div>
                  </motion.div>

                  {/* Core glowing singularity node */}
                  <motion.div 
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#FF2D55] shadow-[0_0_20px_#7C3AED] flex items-center justify-center border border-white/10"
                  ></motion.div>
                </motion.div>
              )}
            </div>

            {/* Cinematic subtitle revealing Lokeshwar Sura */}
            {stage === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5 text-center mt-6 font-mono"
              >
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.3em] block">
                  // INITIALIZING SYSTEMS
                </span>
                <h2 className="text-sm text-white tracking-[0.2em] font-semibold uppercase">
                  LOKESHWAR SURA : DATA DECISION CORE
                </h2>
              </motion.div>
            )}

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
