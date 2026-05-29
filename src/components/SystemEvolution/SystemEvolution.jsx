import { motion } from 'framer-motion'
import { Briefcase, Milestone, Award, Zap, BarChart } from 'lucide-react'

export default function SystemEvolution() {
  const evolutionMilestones = [
    {
      year: '2026',
      title: 'F1 Analytics Dashboard',
      subtitle: 'High-Frequency Motorsport Telemetry',
      icon: Zap,
      color: '#FF2D55',
      description: 'Conceived and engineered a comprehensive F1 engineering workstation analyzing live cockpit vectors. Integrates predictive calculations for dynamic racing analytics.'
    },
    {
      year: '2025',
      title: 'Business Platform Core',
      subtitle: 'Enterprise Segmenter & Predictor',
      icon: BarChart,
      color: '#7C3AED',
      description: 'Architected a modular intelligence core processing customer churn, market trends, and predictive segmentation metrics to automate corporate decision structures.'
    },
    {
      year: '2025',
      title: 'AI Interview Platform',
      subtitle: 'Somatic Screening Core Engine',
      icon: Award,
      color: '#7C3AED',
      description: 'Built a specialized audio and visual analytics screening model. Engineered high-accuracy voice pitch tracking and relevance scoring pipelines.'
    },
    {
      year: '2024',
      title: 'Data Science Internship',
      subtitle: 'Cognitive Computing Labs',
      icon: Briefcase,
      color: '#7C3AED',
      description: 'Coordinated regression models and tabular data pipelines. Deployed deep segmentation arrays that boosted targeting accuracy benchmarks by 34%.'
    },
    {
      year: '2023',
      title: 'Computer Science Journey',
      subtitle: 'Foundational Awakening',
      icon: Milestone,
      color: '#7C3AED',
      description: 'Initiated core system operations. Advanced computational logic arrays, modular architecture pipelines, and algorithmic standard models.'
    }
  ]

  return (
    <div id="evolution" className="w-full max-w-6xl mx-auto py-12 px-4 relative">
      {/* Decorative vertical track */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none -z-10"></div>

      {/* HUD Section Title */}
      <div className="flex items-center gap-4 mb-10 font-mono">
        <div className="h-[1px] flex-grow bg-white/5"></div>
        <div className="flex items-center gap-2 text-white text-sm tracking-[0.2em] font-semibold uppercase">
          <Milestone className="w-4 h-4 text-white animate-pulse" />
          System Evolution
        </div>
        <div className="h-[1px] w-12 bg-white/5"></div>
      </div>

      <div className="relative border-l border-white/5 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2 pl-6 md:pl-0 space-y-12 max-w-4xl mx-auto">
        {evolutionMilestones.map((milestone, index) => {
          const MilestoneIcon = milestone.icon
          const isEven = index % 2 === 0

          return (
            <div key={index} className="relative flex flex-col md:flex-row items-start md:items-center justify-between w-full">
              {/* Central glowing connection tracker node */}
              <span 
                className="absolute left-[-30px] md:left-1/2 md:-translate-x-1/2 top-1 md:top-auto flex h-6 w-6 items-center justify-center rounded-full border bg-[#050505] shadow-2xl z-10"
                style={{ borderColor: 'rgba(255,255,255,0.1)' }}
              >
                <MilestoneIcon className="w-3 h-3 text-white" />
              </span>

              {/* Layout spacer or content box depending on alignment */}
              <div className={`w-full md:w-[45%] ${isEven ? 'md:order-1' : 'md:order-3 md:text-right'}`}>
                {isEven && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    className="cyber-panel p-5 rounded-xl border border-white/5 hover:border-[#7C3AED]/35 text-left font-mono"
                  >
                    <div className="flex items-baseline justify-between gap-2 border-b border-white/5 pb-2 mb-3">
                      <span className="text-sm font-bold text-white uppercase tracking-wider">{milestone.title}</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.02] text-slate-300">{milestone.year}</span>
                    </div>
                    <span className="text-[9px] text-[#7C3AED] uppercase block tracking-wider font-semibold mb-2">{milestone.subtitle}</span>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{milestone.description}</p>
                  </motion.div>
                )}
              </div>

              {/* Invisible spacer block for desktop grid balance */}
              <div className="hidden md:block w-[5%] order-2"></div>

              <div className={`w-full md:w-[45%] ${isEven ? 'md:order-3' : 'md:order-1'}`}>
                {!isEven && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    className="cyber-panel p-5 rounded-xl border border-white/5 hover:border-[#7C3AED]/35 text-left font-mono"
                  >
                    <div className="flex items-baseline justify-between gap-2 border-b border-white/5 pb-2 mb-3">
                      <span className="text-sm font-bold text-white uppercase tracking-wider">{milestone.title}</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.02] text-slate-300">{milestone.year}</span>
                    </div>
                    <span className="text-[9px] text-[#7C3AED] uppercase block tracking-wider font-semibold mb-2">{milestone.subtitle}</span>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{milestone.description}</p>
                  </motion.div>
                )}
              </div>

            </div>
          )
        })}
      </div>
    </div>
  )
}
