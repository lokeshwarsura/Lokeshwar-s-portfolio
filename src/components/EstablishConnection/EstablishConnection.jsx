import { useState } from 'react'
import { Shield, Mail, Send, Terminal, Disc, ArrowRight } from 'lucide-react'

function LinkedinIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GithubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

export default function EstablishConnection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('TRANSMITTING...')
    
    // Simulate secure network packet transmission
    setTimeout(() => {
      setStatus('SYNAPSE CONNECTED')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(''), 4000)
    }, 1500)
  }

  const connections = [
    {
      label: 'EMAIL DIRECT',
      value: 'lokeshwarsura@proton.me',
      href: 'mailto:lokeshwarsura@proton.me',
      icon: Mail,
      color: '#FFFFFF',
    },
    {
      label: 'LINKEDIN NETWORK',
      value: 'linkedin.com/in/lokeshwarsura',
      href: 'https://linkedin.com/in/lokeshwarsura',
      icon: LinkedinIcon,
      color: '#7C3AED',
    },
    {
      label: 'GITHUB SOURCE',
      value: 'github.com/lokeshwarsura',
      href: 'https://github.com/lokeshwarsura',
      icon: GithubIcon,
      color: '#FF2D55',
    }
  ]

  return (
    <div id="contact" className="w-full max-w-6xl mx-auto py-24 px-6 relative select-none">
      
      {/* HUD Section Title */}
      <div className="flex items-center gap-4 mb-16 font-mono">
        <div className="h-[1px] flex-grow bg-white/5"></div>
        <div className="flex items-center gap-2 text-white text-xs tracking-[0.2em] font-semibold uppercase">
          <Shield className="w-4 h-4 text-white animate-pulse" />
          Initiate Synaptic Handshake
        </div>
        <div className="h-[1px] w-12 bg-white/5"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-mono">
        
        {/* Left Column: Sci-Fi Connection panels (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6 justify-between text-left">
          <div className="space-y-4">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] block">
              // EXTERNAL ROUTINGS
            </span>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              Click any of the high-dimensional transmission pathways below to establish a secure communication node with Lokeshwar Sura.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {connections.map((conn, idx) => {
              const ConnIcon = conn.icon
              return (
                <a
                  key={idx}
                  href={conn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4.5 rounded-2xl flex items-center justify-between group border border-white/5 bg-white/[0.01] hover:border-white/10 transition-all duration-350"
                >
                  <div className="flex items-center gap-3">
                    <span 
                      className="p-2 rounded-xl border border-white/5 bg-white/[0.02]"
                      style={{ color: conn.color }}
                    >
                      <ConnIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="text-[8px] text-gray-500 block font-bold tracking-widest uppercase">{conn.label}</span>
                      <span className="text-xs text-gray-300 group-hover:text-white transition-colors">{conn.value}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-white transition-colors transform group-hover:translate-x-0.5" />
                </a>
              )
            })}
          </div>

          <div className="border border-white/5 bg-white/[0.01] p-4.5 rounded-2xl text-xs space-y-2 leading-relaxed text-gray-500">
            <div className="flex items-center gap-2 text-white font-bold text-[10px]">
              <Disc className="w-3.5 h-3.5 text-white animate-spin" style={{ animationDuration: '6s' }} />
              <span>COGNITIVE HANDSHAKE CORE ONLINE</span>
            </div>
            <p className="font-sans text-[11px]">
              Secure TLS handshake encryption applied dynamically on dispatch. Response parameters are optimized for ultra-low latency index routing.
            </p>
          </div>
        </div>

        {/* Right Column: Transmission Form panel (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between border border-white/5 bg-white/[0.01] backdrop-blur-md">
          <div className="light-sweep"></div>
          
          <div className="space-y-6">
            <div className="text-left border-b border-white/5 pb-3">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
                // DIRECT DISPATCH TERMINOLOGY
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-xs text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-gray-500 text-[9px] block font-bold uppercase tracking-wider">YOUR NAME</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Agent Alpha"
                    className="w-full bg-[#050505] border border-white/5 focus:border-[#7C3AED]/40 outline-none rounded-xl p-3 text-white transition-colors duration-300"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-gray-500 text-[9px] block font-bold uppercase tracking-wider">YOUR EMAIL</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. agent@domain.com"
                    className="w-full bg-[#050505] border border-white/5 focus:border-[#7C3AED]/40 outline-none rounded-xl p-3 text-white transition-colors duration-300"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-500 text-[9px] block font-bold uppercase tracking-wider">YOUR MESSAGE ENVELOPE</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder="Encrypt your secure transmission message packet here..."
                  className="w-full bg-[#050505] border border-white/5 focus:border-[#7C3AED]/40 outline-none rounded-xl p-3 text-white resize-none transition-colors duration-300"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5 text-[9px] text-[#14F195] font-semibold tracking-wider">
                  <Terminal className="w-3.5 h-3.5 text-[#14F195] animate-pulse" />
                  <span>{status || 'HANDSHAKE LINK READY'}</span>
                </div>
                <button
                  type="submit"
                  disabled={!!status}
                  className="px-6 py-3 rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 text-white text-[10px] font-mono tracking-widest hover:bg-[#7C3AED]/20 hover:border-[#7C3AED]/60 transition-all duration-300 font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                  <span>TRANSMIT CODES</span>
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  )
}
