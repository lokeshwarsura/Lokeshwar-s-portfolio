import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Brain, Terminal, RefreshCw } from 'lucide-react'

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: 'SURA_COGNITIVE_OS v4.2 ONLINE. I am Lokeshwar Sura\'s virtual AI co-pilot. Select a query below.', sender: 'ai' }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const prebakedPrompts = [
    { text: 'Tell me about Lokesh', response: 'Lokeshwar Sura is an AI Engineer, Data Scientist, and Full Stack Developer specialized in building automated cognitive models, tabular data pipelines, and high-performance interactive interfaces.' },
    { text: 'Show projects', response: 'Sura operates 3 key AI systems: (1) Interview Intelligence Engine with voice and emotion tracking, (2) Business Intelligence Core with segmentation, and (3) F1 Race Analytics cockpit.' },
    { text: 'Show skills', response: 'Languages: Python, Java, C. AI Tools: TensorFlow, Scikit-Learn, OpenCV, NLP. Frameworks: React, FastAPI, Git. Data: Pandas, NumPy, SQLite.' },
    { text: 'Download resume', response: 'Dossier secure transmission buffer enabled. Head to the "Mission Profile" deck and select "DOWNLOAD DOSSIER" to complete the sequence.' },
    { text: 'Contact information', response: 'Encrypted relay channels active: Email: lokeshwarsura@proton.me | LinkedIn: linkedin.com/in/lokeshwarsura | GitHub: github.com/lokeshwarsura.' }
  ]

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isTyping])

  const handlePromptClick = (prompt) => {
    setMessages((prev) => [...prev, { text: prompt.text, sender: 'user' }])
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) => [...prev, { text: prompt.response, sender: 'ai' }])
    }, 1200)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-mono">
      {/* Floating Toggle button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="h-12 w-12 rounded-full border border-white/10 bg-[#050505]/95 flex items-center justify-center text-white shadow-2xl hover:border-[#7C3AED] transition-all duration-500 relative group"
      >
        <span className="absolute inset-0 rounded-full border border-[#7C3AED]/20 animate-ping opacity-25 group-hover:opacity-40"></span>
        <Brain className="w-5 h-5 text-white animate-pulse" />
      </motion.button>

      {/* Expandable Chat Deck */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-16 right-0 w-80 md:w-96 h-[420px] cyber-panel rounded-2xl flex flex-col justify-between overflow-hidden bg-[#050505]/95 border border-white/10 shadow-2xl"
          >
            <div className="light-sweep"></div>

            {/* Chat header panel */}
            <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] p-3 font-mono text-[10px]">
              <div className="flex items-center gap-2 text-white">
                <Terminal className="w-3.5 h-3.5 text-[#7C3AED] animate-pulse" />
                <span className="font-bold tracking-widest uppercase">SURA_AI_COPILOT</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Message Thread */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3.5 text-[11px] leading-relaxed">
              {messages.map((msg, index) => (
                <div 
                  key={index}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-3 rounded-xl border text-left font-mono ${
                      msg.sender === 'user'
                        ? 'border-white/10 bg-white/[0.05] text-slate-200'
                        : 'border-[#7C3AED]/20 bg-[#7C3AED]/5 text-white'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-xl border border-white/5 bg-[#050505] text-[#7C3AED] flex items-center gap-1.5 font-mono">
                    <RefreshCw className="w-3 h-3 text-[#7C3AED] animate-spin" />
                    <span>SYNAPTIC SEARCHING...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Clickable prompt actions */}
            <div className="p-3 border-t border-white/5 bg-white/[0.01]">
              <span className="text-[9px] text-slate-500 uppercase block tracking-wider mb-2 font-bold">// TRANSMISSION CODES</span>
              <div className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto pr-1">
                {prebakedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePromptClick(prompt)}
                    className="text-[9px] font-mono border border-white/5 bg-[#050505]/60 text-slate-300 hover:text-[#7C3AED] hover:border-[#7C3AED]/30 px-2 py-1 rounded-full transition-all duration-300"
                  >
                    {prompt.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom notification */}
            <div className="flex items-center gap-2 p-2.5 border-t border-white/5 bg-[#050505]">
              <div className="flex-grow bg-[#050505] border border-white/5 p-1.5 rounded-lg text-left text-slate-500 text-[10px]">
                Interactive prompt overlay active
              </div>
              <button 
                disabled 
                className="text-slate-600 p-1.5 border border-white/5 bg-[#050505] rounded-lg"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
