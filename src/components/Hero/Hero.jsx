import { Sparkles } from 'lucide-react'

export default function Hero() {
  const subheadings = [
    'Machine Learning',
    'Predictive Analytics',
    'Business Intelligence',
    'Computer Vision'
  ]

  return (
    <div className="relative w-full min-h-[90vh] flex flex-col items-center justify-center px-6 select-none text-center">
      
      {/* Volumetric soft ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] rounded-full bg-[#7C3AED]/3 blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="w-full max-w-4xl space-y-8 mt-12">
        
        {/* Premium Data Scientist role tag */}
        <div className="inline-flex items-center gap-2 px-4.5 py-1.5 rounded-full border border-white/5 bg-white/[0.02] text-gray-400 text-[10px] font-mono tracking-[0.3em] uppercase hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          DATA SCIENTIST
        </div>
        
        {/* Large Cinematic Typography */}
        <div className="space-y-5">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-sans tracking-tight font-black text-white leading-[0.95]">
            LOKESHWAR SURA
          </h1>
          <p className="text-xl sm:text-3xl md:text-4xl font-sans font-light text-gray-400 max-w-3xl mx-auto leading-normal">
            Turning Complex Data Into Intelligent Decisions
          </p>
        </div>

        {/* Minimal thin border separator */}
        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent mx-auto opacity-60"></div>
        
        {/* Elegant subheadings row */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-2xl mx-auto pt-2">
          {subheadings.map((sub, i) => (
            <div key={i} className="flex items-center">
              <span className="text-[10px] sm:text-xs font-mono text-gray-500 tracking-wider uppercase bg-white/[0.02] border border-white/5 px-3 py-1 rounded-full">
                {sub}
              </span>
            </div>
          ))}
        </div>

        {/* Elegant borderless interactive buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <button 
            onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-7 py-3 rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 text-white text-xs font-mono tracking-widest hover:bg-[#7C3AED]/20 hover:border-[#7C3AED]/60 transition-all duration-500 font-bold"
          >
            DISCOVER HIGH-DIMENSIONAL SPACES
          </button>
          <a 
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-7 py-3 rounded-full border border-white/5 bg-white/[0.01] text-gray-400 text-xs font-mono tracking-widest hover:border-white/20 hover:text-white transition-all duration-500 text-center"
          >
            SYNAPSE CONNECTION
          </a>
        </div>
      </div>
      
      {/* Downward organic cue */}
      <div className="absolute bottom-8 flex flex-col items-center gap-2 font-mono text-[9px] text-gray-600 tracking-[0.3em]">
        <span>SCROLL TO ENTER DATA UNIVERSE</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-600 to-transparent"></div>
      </div>

    </div>
  )
}
