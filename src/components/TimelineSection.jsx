const milestones = [
  {
    year: '2023',
    label: 'Computer Science',
    detail: 'Built foundational capabilities in mathematics, software engineering, and analytical problem solving.',
    accent: '#7C3AED',
  },
  {
    year: '2024',
    label: 'Data Science Internship',
    detail: 'Applied machine learning, analytics, and business intelligence in high-velocity decision environments.',
    accent: '#A78BFA',
  },
  {
    year: '2025',
    label: 'AI Interview Platform',
    detail: 'Created voice-led intelligence systems with scoring, sentiment analysis, and real-time response quality mapping.',
    accent: '#C084FC',
  },
  {
    year: '2025',
    label: 'Business Intelligence Platform',
    detail: 'Delivered forecasting, segmentation, and executive insight experiences with premium operational dashboards.',
    accent: '#8B5CF6',
  },
  {
    year: '2026',
    label: 'F1 Analytics Dashboard',
    detail: 'Built performance-driven telemetry, prediction engines, and fast visual overlays for elite racing intelligence.',
    accent: '#FF2D55',
  },
]

export default function TimelineSection() {
  return (
    <section id="journey" className="relative z-10 px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-[10px] uppercase tracking-[0.36em] text-[#A1A1AA]">Cinematic Journey</p>
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">The path from data to intelligent systems</h2>
          <p className="mt-4 text-sm text-[#A1A1AA] md:text-base">
            Each milestone reflects operational depth, product intuition, and a strong instinct for transforming complex signals into decisions.
          </p>
        </div>

        <div className="space-y-4">
          {milestones.map((item, index) => (
            <article
              key={item.year}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/[0.03] via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="mt-1 rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.26em] text-white" style={{ backgroundColor: `${item.accent}22` }}>
                    {item.year}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">{item.label}</p>
                    <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">{item.detail}</p>
                  </div>
                </div>

                <div className="hidden items-center gap-2 md:flex">
                  <span className="h-px w-12 bg-white/10" />
                  <span className="text-[9px] uppercase tracking-[0.24em] text-[#A1A1AA]">0{index + 1}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
