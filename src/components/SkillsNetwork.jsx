import { useState } from 'react'
import { motion } from 'framer-motion'

const skills = [
  {
    name: 'Python',
    category: 'Language',
    color: '#7C3AED',
    connections: ['Machine Learning', 'Pandas', 'FastAPI'],
    description: 'Production-grade Python for analytics, automation, and model systems.'
  },
  {
    name: 'Machine Learning',
    category: 'Core',
    color: '#8B5CF6',
    connections: ['TensorFlow', 'Scikit-Learn', 'NLP'],
    description: 'Model design, experimentation, and deployment workflows.'
  },
  {
    name: 'Scikit-Learn',
    category: 'ML Stack',
    color: '#A78BFA',
    connections: ['Pandas', 'NumPy', 'Machine Learning'],
    description: 'Reliable classical ML pipelines and benchmarking.'
  },
  {
    name: 'TensorFlow',
    category: 'Deep Learning',
    color: '#C4B5FD',
    connections: ['Computer Vision', 'NLP', 'Machine Learning'],
    description: 'Neural architectures and inference-ready AI systems.'
  },
  {
    name: 'FastAPI',
    category: 'Platform',
    color: '#DDD6FE',
    connections: ['React', 'Python', 'Business Intelligence'],
    description: 'High-performance APIs and analytical service layers.'
  },
  {
    name: 'React',
    category: 'Frontend',
    color: '#F5F3FF',
    connections: ['FastAPI', 'Business Intelligence', 'OpenCV'],
    description: 'Interactive product experiences and data-led interfaces.'
  },
  {
    name: 'OpenCV',
    category: 'Vision',
    color: '#E9D5FF',
    connections: ['Computer Vision', 'TensorFlow', 'React'],
    description: 'Real-time vision pipelines and image intelligence.'
  },
  {
    name: 'Pandas',
    category: 'Data',
    color: '#F3E8FF',
    connections: ['NumPy', 'Python', 'Business Intelligence'],
    description: 'Data transformation, analysis, and decision-grade reporting.'
  },
  {
    name: 'NumPy',
    category: 'Math',
    color: '#FFFFFF',
    connections: ['Pandas', 'Scikit-Learn', 'Machine Learning'],
    description: 'Numerical foundations, vectorization, and scientific computing.'
  },
  {
    name: 'NLP',
    category: 'AI',
    color: '#C084FC',
    connections: ['Machine Learning', 'TensorFlow', 'FastAPI'],
    description: 'Language understanding and semantic intelligence systems.'
  },
  {
    name: 'Computer Vision',
    category: 'AI',
    color: '#A855F7',
    connections: ['OpenCV', 'TensorFlow', 'React'],
    description: 'Vision analytics, perception, and image-based insights.'
  },
]

export default function SkillsNetwork() {
  const [hovered, setHovered] = useState(skills[0])

  return (
    <section id="intelligence" className="relative z-10 px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-[10px] uppercase tracking-[0.36em] text-[#A1A1AA]">Skill Mesh</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">Interactive intelligence graph</h2>
            <p className="mt-4 max-w-xl text-sm text-[#A1A1AA] md:text-base">
              Hover a node to reveal its operational network. The stack blends analytical rigor, AI systems, and premium product delivery.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-[#A1A1AA] backdrop-blur-md">
            <p className="font-medium text-white">Hovered node</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#7C3AED]">{hovered.category}</p>
            <p className="mt-2 text-sm text-white">{hovered.description}</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#050505]/70 p-6 backdrop-blur-md">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.14),transparent_35%)]" />
            <div className="relative h-[24rem] w-full md:h-[30rem]">
              <svg viewBox="0 0 420 320" className="absolute inset-0 h-full w-full">
                {skills.map((skill, index) => {
                  const baseAngle = (index / skills.length) * Math.PI * 2
                  const radius = 120
                  const x = 210 + Math.cos(baseAngle) * radius
                  const y = 160 + Math.sin(baseAngle) * radius * 0.7
                  return (
                    <g key={skill.name}>
                      {skill.connections.map((connection, connectionIndex) => {
                        const targetSkill = skills.find((entry) => entry.name === connection)
                        if (!targetSkill) return null

                        const idx = skills.findIndex((entry) => entry.name === targetSkill.name)
                        const connectionAngle = (idx / skills.length) * Math.PI * 2
                        const targetX = 210 + Math.cos(connectionAngle) * radius
                        const targetY = 160 + Math.sin(connectionAngle) * radius * 0.7

                        const active = hovered.name === skill.name || hovered.connections.includes(connection)
                        return (
                          <line
                            key={`${skill.name}-${connection}-${connectionIndex}`}
                            x1={x}
                            y1={y}
                            x2={targetX}
                            y2={targetY}
                            stroke={active ? skill.color : 'rgba(255,255,255,0.12)'}
                            strokeWidth={active ? 2.4 : 1.2}
                            strokeDasharray={active ? '0' : '4 4'}
                            opacity={active ? 0.85 : 0.28}
                          />
                        )
                      })}
                    </g>
                  )
                })}
              </svg>

              {skills.map((skill, index) => {
                const angle = (index / skills.length) * Math.PI * 2
                const radius = 120
                const x = 210 + Math.cos(angle) * radius
                const y = 160 + Math.sin(angle) * radius * 0.7
                const active = hovered.name === skill.name

                return (
                  <motion.button
                    key={skill.name}
                    type="button"
                    onMouseEnter={() => setHovered(skill)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/80 px-3 py-2 text-left backdrop-blur-md"
                    style={{
                      left: `${(x / 420) * 100}%`,
                      top: `${(y / 320) * 100}%`,
                      boxShadow: active ? `0 0 24px ${skill.color}55` : '0 0 0 0 rgba(0,0,0,0)',
                      borderColor: active ? skill.color : 'rgba(255,255,255,0.16)',
                    }}
                    animate={{ scale: active ? 1.08 : 1, opacity: active ? 1 : 0.84 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: skill.color, boxShadow: `0 0 8px ${skill.color}` }} />
                      <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white">{skill.name}</span>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-[#050505]/70 p-6 backdrop-blur-md">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#7C3AED]">Signal focus</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{hovered.name}</h3>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-[#A1A1AA]">{hovered.category}</span>
            </div>

            <div className="space-y-3">
              {hovered.connections.map((connection) => (
                <div key={connection} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-white">{connection}</p>
                    <span className="text-[9px] uppercase tracking-[0.24em] text-[#A1A1AA]">Connected</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-[#A1A1AA]">
              <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-[#C4B5FD]">System readout</p>
              <p>{hovered.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
