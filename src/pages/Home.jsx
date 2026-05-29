import { motion } from 'framer-motion'
import Navbar from '../components/Navbar/Navbar'
import ProjectShowcase from '../components/ProjectShowcase/ProjectShowcase'
import SkillsNetwork from '../components/SkillsNetwork'
import TimelineSection from '../components/TimelineSection'
import NeuralSphere from '../scenes/NeuralSphere'

const heroStats = [
  { label: 'AI systems', value: '18+' },
  { label: 'Decision engines', value: '94%' },
  { label: 'Built for impact', value: '24/7' },
]

const capabilities = [
  'Machine Learning',
  'Predictive Analytics',
  'Business Intelligence',
  'Computer Vision',
  'NLP',
]

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050505] text-white">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <NeuralSphere />
      </div>

      <Navbar />

      <main className="relative z-10">
        <section id="overview" className="min-h-screen px-4 pt-24 pb-10 md:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[9px] uppercase tracking-[0.3em] text-[#A1A1AA] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                Data Scientist • AI Engineer
              </div>

              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.34em] text-[#A1A1AA]">Lokeshwar Sura</p>
                <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                  Turning Complex Data Into Intelligent Decisions
                </h1>
                <p className="max-w-2xl text-base text-[#A1A1AA] md:text-lg">
                  I build intelligence systems that feel premium, move fast, and convert complex analytics into real-world impact.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {capabilities.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[#D4D4D8] backdrop-blur-md">
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#050505]"
                >
                  Explore Work
                </a>
                <a
                  href="/resume.txt"
                  download
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-md"
                >
                  Download Resume
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
              className="rounded-[34px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md"
            >
              <div className="rounded-[30px] border border-white/10 bg-[#030303]/85 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#A1A1AA]">System status</p>
                    <p className="mt-2 text-2xl font-semibold text-white">Intelligence layer online</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-emerald-200">Real-time</span>
                </div>

                <div className="space-y-3">
                  {heroStats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[#A1A1AA]">{stat.label}</p>
                        <p className="text-lg font-semibold text-white">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-4 text-sm text-[#D4D4D8]">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#C4B5FD]">Signal summary</p>
                  <p className="mt-2">From predictive analytics to AI-assisted product systems, every layer is shaped around measurable business and user impact.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 py-6 md:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#A1A1AA]">About</p>
              <p className="mt-3 text-2xl font-semibold text-white">Data science</p>
              <p className="mt-2 text-sm text-[#D4D4D8]">Machine learning, analytics, and intelligent automation.</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#A1A1AA]">AI</p>
              <p className="mt-3 text-2xl font-semibold text-white">Real-world systems</p>
              <p className="mt-2 text-sm text-[#D4D4D8]">Production thinking across forecasting, vision, and NLP.</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#A1A1AA]">Impact</p>
              <p className="mt-3 text-2xl font-semibold text-white">Decision-grade</p>
              <p className="mt-2 text-sm text-[#D4D4D8]">Elegant product experiences fueled by measured insight.</p>
            </div>
          </div>
        </section>

        <ProjectShowcase />
        <SkillsNetwork />
        <TimelineSection />

        <footer className="px-4 py-10 md:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-[30px] border border-white/10 bg-white/[0.04] p-5 text-sm text-[#A1A1AA] backdrop-blur-md">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4B5FD]">Contact</p>
                <p className="mt-2 text-white">Lokeshwar Sura</p>
              </div>
              <p>Built for premium product storytelling, AI systems, and cinematic portfolio experiences.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
