import { Sparkles, ArrowUpRight } from 'lucide-react'

export default function MissionProfile() {
  const pillars = [
    {
      num: '01',
      title: 'High-Dimensional Modeling',
      description: 'Designing advanced regression, classification, and neural pipelines to extract structured meaning from chaos.'
    },
    {
      num: '02',
      title: 'Vector Embedding Pipelines',
      description: 'Engineering semantic indexing, high-frequency natural language pipelines, and low-latency feature spaces.'
    },
    {
      num: '03',
      title: 'Interactive 3D Data Realities',
      description: 'Constructing immersive spatial mathematical environments that allow users to touch, scroll, and experience high-dimensional math.'
    }
  ]

  const experiences = [
    {
      role: 'AI Engineer & System Architect',
      company: 'AI Interview Platform',
      period: '2025 — Present',
      details: 'Built semantic speech packet engines and vocal pitch estimators in Python, reducing parsing latency by 60%.'
    },
    {
      role: 'Data Science Specialist',
      company: 'Cognitive Computing Labs',
      period: '2024 — 2025',
      details: 'Engineered regression pipelines and customer segmentation models utilizing TensorFlow, improving prediction deltas by 34%.'
    }
  ]

  return (
    <div id="mission" className="w-full max-w-6xl mx-auto py-24 px-6 select-none font-sans text-left">
      
      {/* Editorial Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16 border-t border-white/5 pt-12">
        <div className="md:col-span-4 text-xs font-mono text-gray-500 uppercase tracking-[0.25em] flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          Synaptic Narrative
        </div>
        <div className="md:col-span-8 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-sans tracking-tight font-extrabold text-white leading-tight">
            Bridging high-performance mathematical modeling with immersive visual realities.
          </h2>
        </div>
      </div>

      {/* Main Narrative Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
        
        {/* Left Column: Thesis & Pillars (7 cols) */}
        <div className="lg:col-span-7 space-y-12 pr-0 lg:pr-8">
          <div className="space-y-4">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] block">
              // THE THESIS
            </span>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              "The most intricate data systems in the universe are built from simple connections. My mission is to expose these connections, structuring high-dimensional data spaces that think, forecast, and visually engage."
            </p>
          </div>

          {/* Pillars List */}
          <div className="space-y-8 pt-4 border-t border-white/5">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] block">
              // DESIGN PILLARS
            </span>
            <div className="space-y-8">
              {pillars.map((p, i) => (
                <div key={i} className="grid grid-cols-12 gap-4 items-start group">
                  <div className="col-span-2 text-xs font-mono text-gray-600 font-bold group-hover:text-[#7C3AED] transition-colors duration-500">
                    {p.num}
                  </div>
                  <div className="col-span-10 space-y-1.5">
                    <h3 className="text-sm font-semibold text-white tracking-wide">{p.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-normal">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Career Trajectory (5 cols) */}
        <div className="lg:col-span-5 space-y-12">
          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl space-y-8 backdrop-blur-md">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] block border-b border-white/5 pb-3">
              // OPERATIONAL HISTORY
            </span>

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="space-y-2 group">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest block">{exp.period}</h4>
                      <h3 className="text-sm font-bold text-white tracking-wide mt-1 group-hover:text-[#7C3AED] transition-colors duration-500">{exp.role}</h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-[#7C3AED] transition-all duration-500 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h4 className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">{exp.company}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-normal pt-1.5">{exp.details}</p>
                </div>
              ))}
            </div>

            {/* Quick Dossier Metadata */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
              <span>TRAJECTORY STABILITY // 99.8%</span>
              <span className="text-white font-bold">[NODE SECURE]</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
