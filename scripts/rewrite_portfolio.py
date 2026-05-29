from pathlib import Path

files = {
    Path('src/components/Navbar/Navbar.jsx'): '''import { useEffect, useState } from 'react'

const navigation = [
  { label: 'Overview', href: 'overview' },
  { label: 'Work', href: 'work' },
  { label: 'Intelligence', href: 'intelligence' },
  { label: 'Journey', href: 'journey' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('overview')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 24)

      const offsets = navigation
        .map((item) => {
          const element = document.getElementById(item.href)
          if (!element) return null
          return { href: item.href, top: element.offsetTop }
        })
        .filter(Boolean)

      const current = offsets.reduce((acc, item) => {
        if (window.scrollY + 160 >= item.top) return item.href
        return acc
      }, navigation[0].href)

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    document.getElementById(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveSection(href)
  }

  return (
    <header className={`fixed left-0 top-0 z-50 w-full px-4 pt-4 transition-all duration-300 ${visible ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div className="mx-auto max-w-6xl">
        <nav className={`flex items-center justify-between rounded-full border border-white/10 bg-[#050505]/72 px-4 py-2 backdrop-blur-xl transition-all duration-300 ${visible ? 'shadow-[0_20px_80px_-30px_rgba(124,58,237,0.7)]' : 'opacity-85'}`}>
          <button
            type="button"
            onClick={() => scrollTo('overview')}
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white"
          >
            Lokeshwar Sura
          </button>

          <div className="hidden items-center gap-2 md:flex">
            {navigation.map((item) => {
              const active = activeSection === item.href
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollTo(item.href)}
                  className={`rounded-full px-3 py-1.5 text-[9px] uppercase tracking-[0.24em] transition-all ${active ? 'bg-white/10 text-white' : 'text-[#A1A1AA] hover:text-white'}`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="rounded-full border border-[#7C3AED]/35 bg-[#7C3AED]/12 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#EDE9FE]">
            ACTIVE
          </div>
        </nav>
      </div>
    </header>
  )
}
''',
    Path('src/components/ProjectShowcase/ProjectShowcase.jsx'): '''import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Activity, Gauge, Mic, Radar, Sparkles, TrendingUp, Waves } from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'AI Systems',
    title: 'AI Interview Platform',
    subtitle: 'Voice-first screening and dynamic insight compression',
    description: 'A cinematic interview intelligence layer where speech, confidence, and relevance are converted into live decision-grade signals.',
    insight: '90% faster interview qualification with live emotion calibration and semantic relevance maps.',
    accent: '#7C3AED',
    secondary: '#22C55E',
    tech: ['Whisper AI', 'Realtime scoring', 'Emotion mapping', 'AI reporting'],
    metrics: [
      { label: 'Confidence', value: '96%', detail: 'live synthesis' },
      { label: 'Latency', value: '82ms', detail: 'speech-to-score' },
      { label: 'Relevance', value: '94%', detail: 'answer alignment' },
    ],
    simulation: 'interview',
  },
  {
    number: '02',
    category: 'Enterprise Intelligence',
    title: 'Business Intelligence Platform',
    subtitle: 'Forecasting, clustering, and executive narrative systems',
    description: 'An executive-grade analytics surface balancing segmentation, prediction pipelines, and board-ready insights with calm precision.',
    insight: 'Forecast confidence grew through stronger cohort clustering, market pulse tuning, and operational velocity improvements.',
    accent: '#22C55E',
    secondary: '#14F195',
    tech: ['Customer clustering', 'Forecast engine', 'Signal fusion', 'Executive narrative'],
    metrics: [
      { label: 'Forecast', value: '94%', detail: 'pipeline confidence' },
      { label: 'Segments', value: '18', detail: 'active cohorts' },
      { label: 'Velocity', value: '4.8x', detail: 'insight throughput' },
    ],
    simulation: 'business',
  },
  {
    number: '03',
    category: 'Formula 1 Intelligence',
    title: 'F1 Analytics Dashboard',
    subtitle: 'High-frequency telemetry and predictive race strategy',
    description: 'A performance layer built for race telemetry, driver comparisons, and rapid predictive pacing decisions under pressure.',
    insight: 'Race strategy, pacing prediction, and driver envelope modeling are fused into a single lightning-fast visual system.',
    accent: '#FF2D55',
    secondary: '#FB7185',
    tech: ['Telemetry streams', 'Driver comparison', 'Track envelope', 'Prediction engine'],
    metrics: [
      { label: 'Speed', value: '320km/h', detail: 'window peak' },
      { label: 'Delta', value: '-0.218s', detail: 'hotlap margin' },
      { label: 'Stability', value: '98.4%', detail: 'tire envelope' },
    ],
    simulation: 'f1',
  },
]

function GlassRing({ accent, secondary }) {
  const groupRef = useRef()
  const pointsRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0032
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.04
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.95, 0.22, 24, 128]} />
        <meshPhysicalMaterial
          color={accent}
          transmission={0.78}
          thickness={1.15}
          roughness={0.06}
          metalness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.78}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.95, 0.045, 24, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.14, 0.1, 24, 128]} />
        <meshPhysicalMaterial
          color={secondary}
          transmission={0.7}
          thickness={0.8}
          roughness={0.08}
          metalness={0.15}
          transparent
          opacity={0.52}
        />
      </mesh>

      <group ref={pointsRef}>
        {[...Array(84)].map((_, index) => {
          const angle = (index / 84) * Math.PI * 2
          const radius = index % 2 === 0 ? 3.05 : 2.4
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius
          const y = Math.sin(angle * 2.3) * 0.24

          return (
            <mesh key={index} position={[x, y, z]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color={index % 3 === 0 ? accent : '#ffffff'} transparent opacity={0.86} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

function InterviewSimulation({ accent }) {
  const waveform = [38, 65, 54, 82, 72, 94, 76, 100, 84, 66, 90, 74]

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="rounded-2xl border border-white/10 bg-black/70 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/5 p-2 text-[#9DECF9]">
              <Mic className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-[#7DD3FC]">Live capture</p>
              <p className="mt-0.5 text-xs text-slate-200">Microphone hologram active</p>
            </div>
          </div>
          <span className="rounded-full border border-[#7DD3FC]/30 bg-[#0EA5E9]/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-[#A5F3FC]">96% confidence</span>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[9px] uppercase tracking-[0.24em] text-[#7DD3FC]">Voice waveform</p>
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.24em] text-emerald-200">Stable</span>
        </div>

        <div className="flex h-24 items-end gap-1 rounded-2xl border border-white/5 bg-black/60 p-3">
          {waveform.map((bar, index) => (
            <motion.div
              key={index}
              initial={{ height: 20 }}
              animate={{ height: `${bar}%` }}
              transition={{ duration: 0.5, delay: index * 0.03 }}
              className="w-full rounded-full"
              style={{
                background: `linear-gradient(180deg, ${accent}, rgba(255,255,255,0.7))`,
                boxShadow: `0 0 14px ${accent}66`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.24em] text-[#7DD3FC]">Emotion analysis</p>
            <Sparkles className="h-3.5 w-3.5 text-[#67E8F9]" />
          </div>
          <div className="space-y-2">
            {[
              { label: 'Calm', value: '86%', color: 'bg-cyan-300' },
              { label: 'Focus', value: '92%', color: 'bg-emerald-300' },
              { label: 'Confidence', value: '95%', color: 'bg-fuchsia-300' },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex justify-between text-[8px] uppercase tracking-[0.2em] text-slate-300">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: item.value }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className={`h-1.5 rounded-full ${item.color}`}
                    style={{ boxShadow: `0 0 10px ${accent}` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.24em] text-[#7DD3FC]">Answer relevance</p>
            <Radar className="h-3.5 w-3.5 text-[#67E8F9]" />
          </div>
          {[72, 84, 92, 80].map((value, index) => (
            <div key={value} className="mt-2 grid grid-cols-[1fr_auto] items-center gap-3">
              <div className="h-2 rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                />
              </div>
              <span className="text-[9px] uppercase tracking-[0.2em] text-slate-300">{value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function BusinessSimulation({ accent }) {
  const clusters = [
    { x: '16%', y: '20%', size: 'w-12 h-12', glow: 'bg-emerald-300/80' },
    { x: '30%', y: '46%', size: 'w-10 h-10', glow: 'bg-cyan-200/80' },
    { x: '55%', y: '25%', size: 'w-14 h-14', glow: 'bg-fuchsia-200/80' },
    { x: '72%', y: '62%', size: 'w-11 h-11', glow: 'bg-violet-200/80' },
  ]

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="rounded-2xl border border-white/10 bg-black/70 px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] text-emerald-200">Signal clusters</p>
            <p className="mt-1 text-xs text-slate-200">Customer cohorts mapped in real time</p>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-emerald-100">+18 segments</span>
        </div>

        <div className="relative h-40 overflow-hidden rounded-2xl border border-white/5 bg-[radial-gradient(circle_at_center,rgba(20,241,149,0.18),transparent_35%),linear-gradient(180deg,rgba(10,10,10,0.92),rgba(6,6,10,0.72))]">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:18px_18px] opacity-20" />
          {clusters.map((cluster, index) => (
            <motion.div
              key={index}
              className={`absolute rounded-full border border-white/20 ${cluster.size} ${cluster.glow}`}
              style={{ left: cluster.x, top: cluster.y, filter: 'blur(0.2px)' }}
              animate={{ y: [0, -6, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: index * 0.25 }}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/60 p-3">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.24em] text-emerald-200">Forecasting graph</p>
            <TrendingUp className="h-3.5 w-3.5 text-emerald-300" />
          </div>
          <div className="grid grid-cols-5 items-end gap-1.5 rounded-2xl border border-white/5 bg-[#030304]/95 p-3">
            {[44, 62, 58, 76, 88].map((height, index) => (
              <motion.div
                key={index}
                initial={{ height: 12 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.7, delay: index * 0.07 }}
                className="rounded-full bg-gradient-to-t from-emerald-400 to-cyan-100"
                style={{ boxShadow: `0 0 10px ${accent}` }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.24em] text-emerald-200">Prediction pipeline</p>
            <Gauge className="h-3.5 w-3.5 text-emerald-300" />
          </div>
          {[
            { label: 'Demand pulse', value: '91%' },
            { label: 'Regional risk', value: '76%' },
            { label: 'Product lift', value: '88%' },
          ].map((item) => (
            <div key={item.label} className="mt-2 grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl bg-white/5 px-2.5 py-2">
              <p className="text-[9px] uppercase tracking-[0.24em] text-white/80">{item.label}</p>
              <span className="rounded-full bg-black/60 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-emerald-100">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function F1Simulation({ accent }) {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="rounded-2xl border border-white/10 bg-black/70 px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] text-rose-200">Telemetry streams</p>
            <p className="mt-1 text-xs text-slate-200">Track envelope, speed, driver sync</p>
          </div>
          <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-rose-100">HOT LAP MODE</span>
        </div>

        <div className="rounded-2xl border border-white/5 bg-[radial-gradient(circle_at_center,rgba(255,45,85,0.14),transparent_35%),linear-gradient(180deg,rgba(10,10,10,0.96),rgba(5,5,8,0.72))] p-3">
          <div className="mb-3 flex justify-between text-[8px] uppercase tracking-[0.24em] text-slate-300">
            <span>Track map</span>
            <span>Driver comparison</span>
          </div>

          <div className="relative h-40 overflow-hidden rounded-2xl border border-white/5 bg-black/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_35%)]" />
            <svg viewBox="0 0 340 170" className="absolute inset-0 h-full w-full">
              <path d="M20 120 C70 90 88 70 130 78 S190 96 220 70 S270 44 320 60" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx="58" cy="110" r="5" fill="#FF2D55" />
              <circle cx="176" cy="82" r="5" fill="#00E5FF" />
              <circle cx="294" cy="62" r="5" fill="#14F195" />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/60 p-3">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.24em] text-rose-200">Speedometer</p>
            <Activity className="h-3.5 w-3.5 text-rose-300" />
          </div>
          <div className="flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(255,45,85,0.2),transparent_60%)] p-5">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-rose-400/70 text-3xl font-bold text-white" style={{ boxShadow: `0 0 18px ${accent}` }}>
              320
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.24em] text-rose-200">Prediction engine</p>
            <Waves className="h-3.5 w-3.5 text-rose-300" />
          </div>
          {[
            { label: 'Race pace', value: '91%' },
            { label: 'Pit window', value: '84%' },
            { label: 'Driver spread', value: '88%' },
          ].map((item, index) => (
            <div key={item.label} className="mt-2 space-y-1">
              <div className="flex justify-between text-[8px] uppercase tracking-[0.24em] text-slate-300">
                <span>{item.label}</span>
                <span>{item.value}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: item.value }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="h-1.5 rounded-full bg-gradient-to-r from-rose-400 to-orange-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)

  const activeProject = useMemo(() => projects[activeIndex], [activeIndex])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (!sectionRef.current) return undefined

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.9,
      onUpdate: (self) => {
        const nextIndex = Math.round(self.progress * (projects.length - 1))
        setActiveIndex(Math.min(projects.length - 1, Math.max(0, nextIndex)))
      },
    })

    return () => trigger.kill()
  }, [])

  useEffect(() => {
    const ringStage = sectionRef.current?.querySelector('[data-ring-stage]')
    if (ringStage) {
      gsap.to(ringStage, {
        rotationY: activeIndex * (Math.PI * 2 / 3),
        duration: 0.9,
        ease: 'power3.out',
      })
    }
  }, [activeIndex])

  const renderSimulation = () => {
    if (activeProject.simulation === 'interview') return <InterviewSimulation accent={activeProject.accent} />
    if (activeProject.simulation === 'business') return <BusinessSimulation accent={activeProject.accent} />
    return <F1Simulation accent={activeProject.accent} />
  }

  return (
    <section id="work" ref={sectionRef} className="relative z-10 px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.36em] text-[#A1A1AA]">Project showcase</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">One ring. One story. One active system.</h2>
          </div>
          <p className="max-w-xl text-sm text-[#A1A1AA] md:text-base">
            Scroll through three cinematic product narratives. The ring stays centered while the active project becomes the focus.
          </p>
        </div>

        <div className="relative min-h-[220vh] rounded-[36px] border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md md:p-6">
          <div className="sticky top-6 h-[calc(100vh-3rem)] overflow-hidden rounded-[30px] border border-white/10 bg-[#040507]/85 p-4 md:p-5">
            <div className="grid h-full gap-5 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/55 p-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.14),transparent_38%)]" />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-4 flex items-center gap-2">
                      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.24em] text-[#D4D4D8]">{activeProject.number} / PROJECT</span>
                      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.24em] text-[#9DECF9]">{activeProject.category}</span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProject.title}
                        initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="space-y-4"
                      >
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.28em] text-[#A1A1AA]">Creative direction</p>
                          <h3 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">{activeProject.title}</h3>
                          <p className="mt-3 max-w-xl text-sm text-[#D4D4D8] md:text-base">{activeProject.description}</p>
                        </div>

                        <p className="max-w-xl text-xs uppercase tracking-[0.24em] text-[#A1A1AA]">{activeProject.insight}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {activeProject.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-[9px] uppercase tracking-[0.24em] text-[#A1A1AA]">{metric.label}</p>
                        <p className="mt-2 text-xl font-semibold text-white">{metric.value}</p>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#D4D4D8]">{metric.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#010101]/80 p-4">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_34%)]" />
                <div className="relative z-10 grid h-full gap-4">
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[9px] uppercase tracking-[0.24em] text-[#D4D4D8]">
                    <span>Core simulation</span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[8px] text-[#9DECF9]">Stage {activeProject.number}</span>
                  </div>

                  <div className="grid h-full gap-4 xl:grid-cols-[0.95fr_1.05fr]">
                    <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[30px] border border-white/10 bg-black/60">
                      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.06),transparent_36%)]" />
                      <div className="relative h-72 w-72">
                        <Canvas camera={{ position: [0, 0, 6], fov: 38 }} gl={{ antialias: true, alpha: true }}>
                          <ambientLight intensity={0.55} />
                          <pointLight position={[0, 0, 8]} intensity={1.2} color={activeProject.accent} />
                          <pointLight position={[4, -2, 4]} intensity={0.95} color={activeProject.secondary} />
                          <group data-ring-stage>
                            <GlassRing accent={activeProject.accent} secondary={activeProject.secondary} />
                          </group>
                        </Canvas>
                      </div>
                    </div>

                    <div className="min-h-[320px] rounded-[30px] border border-white/10 bg-black/60 p-4">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeProject.title}
                          initial={{ opacity: 0, x: 20, filter: 'blur(6px)' }}
                          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, x: -20, filter: 'blur(6px)' }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                          className="h-full"
                        >
                          {renderSimulation()}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
''',
    Path('src/scenes/NeuralSphere.jsx'): '''import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function SceneContent() {
  const groupRef = useRef()

  const monoliths = useMemo(() => [
    { position: [-4.5, -1.2, -5.5], scale: 1.1 },
    { position: [4.2, 1.1, -5.2], scale: 1.3 },
    { position: [-2.2, 2.5, -4.4], scale: 0.9 },
    { position: [2.8, -2.4, -4.9], scale: 1.2 },
  ], [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.08
      groupRef.current.rotation.x = Math.sin(time * 0.16) * 0.06
      groupRef.current.position.y = Math.sin(time * 0.28) * 0.08
    }

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(time * 0.18) * 0.28, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.16 + Math.cos(time * 0.22) * 0.18, 0.04)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={groupRef}>
      <fog attach="fog" args={['#050505', 6, 20]} />
      <ambientLight intensity={0.32} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} color="#D8B4FE" />
      <pointLight position={[0, 0, 7]} intensity={2} color="#7C3AED" />
      <pointLight position={[-3, 2, 4]} intensity={1.2} color="#FF2D55" />

      <Float speed={0.5} rotationIntensity={0.3} floatIntensity={0.35}>
        <mesh position={[0, 0, -6.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.2, 0.18, 24, 128]} />
          <meshPhysicalMaterial
            color="#7C3AED"
            transmission={0.82}
            thickness={1.1}
            roughness={0.08}
            metalness={0.42}
            clearcoat={1}
            clearcoatRoughness={0.08}
            transparent
            opacity={0.75}
          />
        </mesh>
      </Float>

      {monoliths.map((monolith, index) => (
        <Float key={index} speed={0.35 + index * 0.1} rotationIntensity={0.2} floatIntensity={0.45}>
          <mesh position={monolith.position} scale={monolith.scale}>
            <boxGeometry args={[0.6, 1.8, 0.6]} />
            <meshPhysicalMaterial
              color={index % 2 === 0 ? '#A78BFA' : '#C4B5FD'}
              metalness={0.72}
              roughness={0.18}
              transmission={0.7}
              thickness={0.8}
              transparent
              opacity={0.38}
            />
          </mesh>
        </Float>
      ))}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(Array.from({ length: 840 }, () => (Math.random() - 0.5) * 20)), 3]} />
        </bufferGeometry>
        <pointsMaterial color="#FFFFFF" size={0.032} transparent opacity={0.22} depthWrite={false} />
      </points>

      <mesh position={[0, 0, -7]}>
        <ringGeometry args={[4.5, 5.3, 96]} />
        <meshBasicMaterial color="#9F7AEA" transparent opacity={0.08} />
      </mesh>
    </group>
  )
}

export default function NeuralSphere() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 8], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <SceneContent />
      </Canvas>
    </div>
  )
}
''',
    Path('src/index.css'): '''@import "tailwindcss";

:root {
  --bg-main: #050505;
  --surface: rgba(255,255,255,0.04);
  --text-primary: #FFFFFF;
  --text-secondary: #A1A1AA;
  --accent: #7C3AED;
  --accent-soft: #A78BFA;
  --f1: #FF2D55;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  min-height: 100vh;
  background:
    radial-gradient(circle at top, rgba(124,58,237,0.08), transparent 22%),
    radial-gradient(circle at bottom, rgba(255,45,85,0.07), transparent 24%),
    #050505;
  color: var(--text-primary);
  font-family: Inter, system-ui, sans-serif;
}

body::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at center, rgba(124,58,237,0.08), transparent 28%),
    radial-gradient(circle at 20% 20%, rgba(255,255,255,0.03), transparent 18%),
    radial-gradient(circle at 80% 30%, rgba(255,45,85,0.06), transparent 22%);
  z-index: -1;
}

::-webkit-scrollbar { width: 10px; }
::-webkit-scrollbar-track { background: #030303; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius:999px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.24); }

::selection { background: rgba(124,58,237,0.4); color: white; }
''',
}

for path, content in files.items():
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content)
    print(f'updated: {path}')
