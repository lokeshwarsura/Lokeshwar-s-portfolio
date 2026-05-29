import { useState, useEffect, useRef } from 'react'
import { Terminal, CornerDownLeft, CircleAlert } from 'lucide-react'

export default function CommandTerminal() {
  const [history, setHistory] = useState([
    { text: 'SYSTEM COGNITIVE OS WORKSTATION v4.2', type: 'system' },
    { text: 'Authorized interface node. Type "help" to query system operations.', type: 'system' },
    { text: '', type: 'spacer' },
  ])
  const [inputVal, setInputVal] = useState('')
  
  const consoleBottomRef = useRef(null)
  const inputRef = useRef(null)

  // Scroll to bottom on console update
  useEffect(() => {
    if (consoleBottomRef.current) {
      consoleBottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history])

  // Focus input on console click
  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  // Handle command execution
  const executeCommand = (cmdText) => {
    const trimmed = cmdText.trim().toLowerCase()
    const newHistory = [...history, { text: `sura@intel-sys:~$ ${cmdText}`, type: 'prompt' }]

    if (!trimmed) {
      setHistory([...newHistory, { text: '', type: 'spacer' }])
      return
    }

    let responses;

    switch (trimmed) {
      case 'help':
        responses = [
          { text: 'AUTHORIZED DIRECTIVES:', type: 'header' },
          { text: '  help     - Display this command reference list.', type: 'item' },
          { text: '  whoami   - Query credentials of Operative Lokeshwar Sura.', type: 'item' },
          { text: '  projects - Access status indices of operational AI systems.', type: 'item' },
          { text: '  skills   - Inspect cognitive core libraries and tools.', type: 'item' },
          { text: '  resume   - Securely retrieve operational career dossier.', type: 'item' },
          { text: '  contact  - Retrieve active communication comm vectors.', type: 'item' },
          { text: '  clear    - Purge screen terminal log.', type: 'item' },
        ]
        break

      case 'whoami':
        responses = [
          { text: 'OPERATIVE CREDS: LOKESHWAR SURA', type: 'header' },
          { text: '  ROLE:        AI Engineer / Data Scientist / Full Stack Developer', type: 'info' },
          { text: '  CODENAME:    SURA-CORE-01', type: 'info' },
          { text: '  MISSION:     Transform complex data sets into highly automated AI products.', type: 'info' },
          { text: '  PHILOSOPHY:  40% OpenAI, 25% F1 Telemetry, 20% Tesla Dynamics, 15% Apple Minimal.', type: 'info' },
        ]
        break

      case 'projects':
        responses = [
          { text: 'OPERATIONAL AI SYSTEMS STATUS:', type: 'header' },
          { text: '  [SYSTEM-01] Interview Intelligence Engine', type: 'info' },
          { text: '    - Voice, emotion, and confidence tracking algorithms.', type: 'info' },
          { text: '    - Stack: React, FastAPI, Scikit-Learn, SQLite', type: 'item' },
          { text: '  [SYSTEM-02] Business Intelligence Core', type: 'info' },
          { text: '    - Customer segmentation clusters, churn prediction models.', type: 'info' },
          { text: '    - Stack: React, FastAPI, Scikit-Learn', type: 'item' },
          { text: '  [SYSTEM-03] F1 Race Intelligence Center', type: 'info' },
          { text: '    - Real-time racing cockpit parameters, outcome probability.', type: 'info' },
          { text: '    - Stack: React, FastAPI, FastF1, Scikit-Learn', type: 'item' },
        ]
        break

      case 'skills':
        responses = [
          { text: 'COGNITIVE INTELLIGENCE MATRIX:', type: 'header' },
          { text: '  LANGUAGES: Python, Java, C', type: 'info' },
          { text: '  AI MODELS: TensorFlow, Scikit-Learn, OpenCV, NLP, Machine Learning', type: 'info' },
          { text: '  FRAMEWORKS: React, FastAPI, Git, GitHub', type: 'info' },
          { text: '  DATA CORES: Pandas, NumPy, SQLite', type: 'info' },
        ]
        break

      case 'resume':
        responses = [
          { text: 'DOSSIER TRANSMISSION SECURED:', type: 'header' },
          { text: '  Initiating retrieval of Lokeshwar Sura\'s official career log...', type: 'info' },
          { text: '  Status: COMPLETED. Dossier saved to virtual buffer.', type: 'info' },
          { text: '  > Action: Click "DOWNLOAD DOSSIER" in the scanner panel.', type: 'item' },
        ]
        break

      case 'contact':
        responses = [
          { text: 'COMMUNICATIONS SECURE OVERLAY:', type: 'header' },
          { text: '  EMAIL:    lokeshwarsura@proton.me (Virtual Node)', type: 'item' },
          { text: '  GITHUB:   github.com/lokeshwarsura (Authorized Code Base)', type: 'item' },
          { text: '  LINKEDIN: linkedin.com/in/lokeshwarsura (Corporate Relay)', type: 'item' },
        ]
        break

      case 'clear':
        setHistory([])
        setInputVal('')
        return

      default:
        responses = [
          { text: `ERROR: "${trimmed}" is not recognized as an authorized operating directive.`, type: 'error' },
          { text: 'Type "help" to verify command logs.', type: 'error' },
        ]
        break
    }

    setHistory([...newHistory, ...responses, { text: '', type: 'spacer' }])
    setInputVal('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    executeCommand(inputVal)
  }

  return (
    <div id="terminal" className="w-full max-w-6xl mx-auto py-8 px-4 relative">
      {/* HUD Section Title */}
      <div className="flex items-center gap-4 mb-6 font-mono">
        <div className="h-[1px] flex-grow bg-white/5"></div>
        <div className="flex items-center gap-2 text-white text-sm tracking-[0.2em] font-semibold uppercase">
          <Terminal className="w-4 h-4 text-white animate-pulse" />
          Operating Command CLI
        </div>
        <div className="h-[1px] w-12 bg-white/5"></div>
      </div>

      <div 
        onClick={focusInput}
        className="cyber-panel p-5 rounded-2xl font-mono text-xs text-left cursor-text relative overflow-hidden h-[360px] flex flex-col justify-between bg-black/95 border border-white/10"
      >
        <div className="light-sweep"></div>

        {/* Command Console Scroll Wrapper */}
        <div className="overflow-y-auto flex-grow space-y-1.5 mb-4 pr-2 max-h-[300px]">
          {history.map((line, index) => {
            if (line.type === 'spacer') {
              return <div key={index} className="h-2"></div>
            }
            if (line.type === 'prompt') {
              return <div key={index} className="text-white font-semibold">{line.text}</div>
            }
            if (line.type === 'system') {
              return <div key={index} className="text-slate-400 font-bold">{line.text}</div>
            }
            if (line.type === 'header') {
              return <div key={index} className="text-[#7C3AED] font-bold tracking-widest pt-1 uppercase">{line.text}</div>
            }
            if (line.type === 'item') {
              return <div key={index} className="text-slate-300 pl-2">{line.text}</div>
            }
            if (line.type === 'info') {
              return <div key={index} className="text-slate-400 leading-normal whitespace-pre">{line.text}</div>
            }
            if (line.type === 'error') {
              return <div key={index} className="text-[#FF2D55] font-semibold flex items-center gap-1.5"><CircleAlert className="w-3.5 h-3.5" /> {line.text}</div>
            }
            return <div key={index} className="text-slate-400">{line.text}</div>
          })}
          <div ref={consoleBottomRef} />
        </div>

        {/* Command Prompt Input Form */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/5 pt-3">
          <span className="text-[#7C3AED] font-bold">sura@intel-sys:~$</span>
          <input
            ref={inputRef}
            type="text"
            className="flex-grow bg-transparent border-none outline-none text-white font-mono text-xs focus:ring-0 p-0"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder='type commands e.g., "help", "whoami", "projects"...'
            autoFocus
          />
          <button type="submit" className="text-white hover:text-[#7C3AED] p-1 transition-colors duration-300">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
