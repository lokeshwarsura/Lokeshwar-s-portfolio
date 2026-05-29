import { useEffect, useState } from 'react'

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
