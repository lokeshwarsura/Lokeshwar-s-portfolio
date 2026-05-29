import { useEffect, useState, useRef } from 'react'
import { Activity, ShieldCheck, Flame, Sparkles, Cpu, CornerDownRight, Terminal } from 'lucide-react'

// Declared outside component scope to comply with React purity and hooks dependency rules
const simulatedLogs = {
  interview: [
    'Initializing spatial audio VAD sensor...',
    'Opening holographic microphone 3D node...',
    'Scanning floating avatar wireframe coordinates...',
    'Plotting real-time confidence scores...',
    'Processing speech packet into flowing streams...',
    'Awakening emotional rings around central node...',
    'Scoring vocal pitch and latency profiles...',
    'VAD streams synchronized with 3D canvas.'
  ],
  business: [
    'Generating physical glass data cubes...',
    'Initializing segment node clustering arrays...',
    'Calculating predictive insights matrices...',
    'Plotting forecasting graphs in real-time...',
    'Broadcasting data flow vectors between cubes...',
    'Projecting translucent holographic insight sheets...',
    'Decomposing matrix clusters for model optimization...',
    'Data cubes stabilized inside R3F viewport.'
  ],
  f1: [
    'Connecting FastF1 Python telemetry adapter...',
    'Drawing dynamic racetrack spline ribbon...',
    'Streaming RPM and speed lines onto cockpit map...',
    'Comparing virtual pilot model vs benchmark data...',
    'Calculating telemetry delta scores (-0.218s)...',
    'Activating DRS flap controllers on straightaways...',
    'Updating thermal diagnostics for FL/FR/RL/RR tires...',
    'Motorsport scene acceleration vectors active.'
  ]
}

// Subsystem Skill Gauge Component (uses custom SVG circle animation with premium luxury glows)
function SubsystemDial({ name, percentage, colorClass = 'stroke-[#7C3AED]', glowClass = 'shadow-[#7C3AED]/20' }) {
  const [offset, setOffset] = useState(251.2) // circumference of r=40 is 2 * Math.PI * 40 = 251.2
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const progress = percentage / 100
      const strokeDashoffset = 251.2 - progress * 251.2
      setOffset(strokeDashoffset)
    }, 150)
    return () => clearTimeout(timer)
  }, [percentage])

  return (
    <div className={`flex flex-col items-center p-4 border border-white/5 bg-white/[0.01] backdrop-blur-md rounded-xl hover:border-white/10 transition-all duration-500 hover:${glowClass} hover:shadow-lg`}>
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* SVG Dial */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            className="stroke-white/[0.02] fill-transparent"
            strokeWidth="5"
          />
          {/* Active progress circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            className={`fill-transparent transition-all duration-1000 ease-out ${colorClass}`}
            strokeWidth="5"
            strokeDasharray="251.2"
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-xs font-mono font-bold text-white tracking-tighter">{percentage}%</span>
      </div>
      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mt-3 font-semibold text-center leading-tight h-6 flex items-center">{name}</span>
    </div>
  )
}

// Linear System Bar Component
function SubsystemBar({ name, percentage, colorClass = 'bg-[#7C3AED]' }) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage)
    }, 200)
    return () => clearTimeout(timer)
  }, [percentage])

  return (
    <div className="space-y-1.5 font-mono text-xs text-left">
      <div className="flex justify-between items-center text-[10px] tracking-wider text-gray-400">
        <span className="uppercase">{name}</span>
        <span className="text-white font-bold">{percentage}%</span>
      </div>
      <div className="w-full h-1.5 bg-white/[0.02] rounded-full overflow-hidden border border-white/5 p-[1px]">
        <div 
          className={`h-full transition-all duration-1000 ease-out rounded-full ${colorClass}`}
          style={{ width: `${width}%` }}
        ></div>
      </div>
    </div>
  )
}

export default function ActiveSystems() {
  const [selectedSubsystem, setSelectedSubsystem] = useState('interview')
  const [logs, setLogs] = useState([])
  const logContainerRef = useRef(null)

  const interviewSystem = [
    { name: 'Voice Wave VAD', pct: 95 },
    { name: 'Emotion Rings', pct: 90 },
    { name: 'Confidence Score', pct: 92 },
    { name: 'Stream Telemetry', pct: 86 }
  ]

  const businessSystem = [
    { name: 'Glass Segmenter', pct: 94 },
    { name: 'Sales Forecaster', pct: 91 },
    { name: 'Insight Panels', pct: 88 },
    { name: 'Cluster Analytics', pct: 93 }
  ]

  const f1System = [
    { name: 'FastF1 Live Stream', pct: 96 },
    { name: 'Telemetry Track', pct: 92 },
    { name: 'Driver Comparer', pct: 89 },
    { name: 'RPM Shift Sync', pct: 87 }
  ]

  // Effect to stream logs in real-time
  useEffect(() => {
    let active = true

    // Wrapped in timeout to prevent synchronous state dispatch warnings during setup
    const timer = setTimeout(() => {
      if (active) {
        setLogs(simulatedLogs[selectedSubsystem].slice(0, 3).map(log => `[${new Date().toLocaleTimeString()}] ${log}`))
      }
    }, 0)

    const interval = setInterval(() => {
      if (active) {
        setLogs((prev) => {
          const fullList = simulatedLogs[selectedSubsystem]
          // Avoid duplicate checks safely
          const unusedLogs = fullList.filter(l => !prev.some(pl => pl.includes(l)))
          const logToAdd = unusedLogs.length > 0 
            ? unusedLogs[Math.floor(Math.random() * unusedLogs.length)]
            : fullList[Math.floor(Math.random() * fullList.length)]
          
          const newLogs = [...prev, `[${new Date().toLocaleTimeString()}] ${logToAdd}`]
          if (newLogs.length > 6) {
            newLogs.shift()
          }
          return newLogs
        })
      }
    }, 2000)

    return () => {
      active = false
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [selectedSubsystem])

  // Scroll logs to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [logs])

  // Get active system attributes
  const getSystemDetails = () => {
    switch (selectedSubsystem) {
      case 'interview':
        return {
          title: 'AI Interview Intelligence Engine',
          subtitle: 'Voice, Emotion, and Confidence Evaluation System',
          description: 'An advanced conversational evaluation system transforming raw audio waves into real-time analytical vectors.',
          hologramPrompt: 'AS YOU SCROLL, notice the 3D Holographic Microphone crystallize in the background, drawing voice soundwaves that pulse outward and emotion rings orbiting the floating avatar core.',
          techStack: ['VAD Sensors', 'Emotion Mining', 'Real-time Sentiment', 'React Three Fiber'],
          color: '#7C3AED',
          accentClass: 'text-[#7C3AED]',
          borderClass: 'border-[#7C3AED]/20 hover:border-[#7C3AED]/40'
        }
      case 'business':
        return {
          title: 'Business Intelligence Core',
          subtitle: 'Customer Segmentation and Sales Forecasting Engine',
          description: 'A next-generation enterprise analytics platform grouping massive consumer datasets into predictive forecasting models.',
          hologramPrompt: 'WATCH THE BACKGROUND as the central showcase structure transforms into expanding Glass Data Cubes, sending glowing data paths between them while forecasting graphs build themselves in real-time.',
          techStack: ['Prophet forecasting', 'K-Means Clusters', 'PCA Decomposition', 'Glassmorphism Refraction'],
          color: '#7C3AED',
          accentClass: 'text-[#7C3AED]',
          borderClass: 'border-[#7C3AED]/20 hover:border-[#7C3AED]/40'
        }
      case 'f1':
        return {
          title: 'F1 Race Intelligence Center',
          subtitle: 'Live Telemetry and Race Predictions Workbench',
          description: 'A high-performance motorsport engineering dashboard parsing fast-moving race datasets to resolve real-time driver metrics.',
          hologramPrompt: 'SCROLL TO TRIGGER the final cinematic sequence where the camera accelerates forward through glowing F1 speed lines, drawing a dynamic wireframe racing track platform in the background canvas.',
          techStack: ['FastF1 API', 'G-Force Estimators', 'Telemetry Deltas', 'Particle Speed Lines'],
          color: '#FF2D55',
          accentClass: 'text-[#FF2D55]',
          borderClass: 'border-[#FF2D55]/20 hover:border-[#FF2D55]/40'
        }
    }
  }

  const details = getSystemDetails()

  return (
    <div id="systems" className="w-full max-w-6xl mx-auto py-12 px-4 select-none">
      {/* HUD Section Title */}
      <div className="flex items-center gap-4 mb-8 font-mono">
        <div className="h-[1px] flex-grow bg-white/5"></div>
        <div className="flex items-center gap-2 text-white text-xs tracking-[0.2em] font-semibold uppercase">
          <Activity className="w-4 h-4 text-white animate-pulse" />
          Active Intelligence Systems
        </div>
        <div className="h-[1px] w-12 bg-white/5"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Subsystem Control Selector (4 cols) */}
        <div className="lg:col-span-4 cyber-panel p-5 rounded-2xl flex flex-col justify-between relative border border-white/5 bg-white/[0.01] backdrop-blur-md">
          <div className="light-sweep"></div>
          
          <div className="space-y-4 text-left font-mono">
            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest block border-b border-white/5 pb-2">
              // COGNITIVE CORE CONTROLLER
            </span>
            <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
              Deploy quantum computation paths to specific intelligence engines to view live subsystem dials and telemetry logs.
            </p>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => setSelectedSubsystem('interview')}
                className={`w-full text-left p-3.5 border rounded-xl text-xs transition-all duration-500 flex flex-col gap-1.5 ${
                  selectedSubsystem === 'interview'
                    ? 'border-[#7C3AED] text-white bg-[#7C3AED]/10 shadow-[0_0_15px_rgba(124,58,237,0.15)] font-bold'
                    : 'border-white/5 text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="tracking-wide">SYSTEM 01: INTERVIEW INTEL</span>
                  <span className="text-[8px] px-1.5 py-0.5 rounded bg-[#7C3AED]/20 text-[#c0a2ff] animate-pulse">ACTIVE</span>
                </div>
                <span className="text-[9px] text-gray-400 font-sans normal-case">Voice, Emotion, and Confidence Evaluation</span>
              </button>

              <button
                onClick={() => setSelectedSubsystem('business')}
                className={`w-full text-left p-3.5 border rounded-xl text-xs transition-all duration-500 flex flex-col gap-1.5 ${
                  selectedSubsystem === 'business'
                    ? 'border-[#7C3AED] text-white bg-[#7C3AED]/10 shadow-[0_0_15px_rgba(124,58,237,0.15)] font-bold'
                    : 'border-white/5 text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="tracking-wide">SYSTEM 02: BUSINESS CORE</span>
                  <span className="text-[8px] px-1.5 py-0.5 rounded bg-[#7C3AED]/20 text-[#c0a2ff] animate-pulse">ACTIVE</span>
                </div>
                <span className="text-[9px] text-gray-400 font-sans normal-case">Customer Segmentation and Sales Forecasting</span>
              </button>

              <button
                onClick={() => setSelectedSubsystem('f1')}
                className={`w-full text-left p-3.5 border rounded-xl text-xs transition-all duration-500 flex flex-col gap-1.5 ${
                  selectedSubsystem === 'f1'
                    ? 'border-[#FF2D55] text-white bg-[#FF2D55]/10 shadow-[0_0_15px_rgba(255,45,85,0.15)] font-bold'
                    : 'border-white/5 text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="tracking-wide">SYSTEM 03: F1 RACE CENTER</span>
                  <span className="text-[8px] px-1.5 py-0.5 rounded bg-[#FF2D55]/20 text-[#ff8ba1] animate-pulse">ACTIVE</span>
                </div>
                <span className="text-[9px] text-gray-400 font-sans normal-case">Live Telemetry and Race Predictions</span>
              </button>
            </div>
          </div>

          {/* Quick Subsystem Status Indicators */}
          <div className="pt-4 mt-6 border-t border-white/5 font-mono text-[9px] space-y-2.5 text-left">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">QUANTUM SYNAPSE RATIO:</span>
              <span className="text-white font-bold">1:2.48</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">SYSTEM COGNITION STATUS:</span>
              <span className="text-[#14F195] font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#14F195]" /> SECURE
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">POWER CORE DISPATCH:</span>
              <span className="flex items-center gap-1 font-bold animate-pulse text-white">
                <Flame className="w-3 h-3 text-[#FF2D55] animate-bounce" /> 99.9%
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic System Dossier & Gauges (8 cols) */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          
          {/* Dossier & 3D Synchronization Log */}
          <div className="cyber-panel p-5 rounded-2xl border border-white/5 bg-white/[0.01] backdrop-blur-md flex flex-col justify-between text-left h-full">
            <div className="light-sweep"></div>
            
            <div className="space-y-4">
              <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block border-b border-white/5 pb-2 flex items-center justify-between">
                <span>// INTEL DOSSIER & CORE DATA</span>
                <Sparkles className={`w-3.5 h-3.5 ${details.accentClass}`} />
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white tracking-wide uppercase">{details.title}</h3>
                <h4 className="text-[10px] text-gray-400 font-mono tracking-tight">{details.subtitle}</h4>
              </div>

              <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                {details.description}
              </p>

              {/* High-Fidelity 3D Hologram Scroll Notification */}
              <div className={`p-3.5 rounded-xl border ${details.borderClass} bg-white/[0.01] space-y-1.5`}>
                <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase text-white tracking-wider">
                  <Cpu className={`w-3.5 h-3.5 ${details.accentClass}`} />
                  3D Hologram Projection System
                </div>
                <p className="text-[10px] text-gray-300 font-mono leading-normal">
                  {details.hologramPrompt}
                </p>
              </div>

              {/* Detailed Real-time Operation Pipelines */}
              <div className="space-y-3 pt-2">
                <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                  // REAL-TIME PIPELINES
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {selectedSubsystem === 'interview' && (
                    <>
                      <SubsystemBar name="Relevance score" percentage={94} colorClass="bg-[#7C3AED]" />
                      <SubsystemBar name="System Latency" percentage={98} colorClass="bg-[#7C3AED]" />
                    </>
                  )}
                  {selectedSubsystem === 'business' && (
                    <>
                      <SubsystemBar name="Forecast accuracy" percentage={91} colorClass="bg-[#7C3AED]" />
                      <SubsystemBar name="Cluster Reliability" percentage={95} colorClass="bg-[#7C3AED]" />
                    </>
                  )}
                  {selectedSubsystem === 'f1' && (
                    <>
                      <SubsystemBar name="Telemetry parser" percentage={97} colorClass="bg-[#FF2D55]" />
                      <SubsystemBar name="Prediction delta" percentage={88} colorClass="bg-[#FF2D55]" />
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Tech Stack tags */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
              {details.techStack.map((tech, i) => (
                <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded-full border border-white/5 bg-white/[0.02] text-gray-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Dials & Real-time Live Logger Terminal */}
          <div className="cyber-panel p-5 rounded-2xl border border-white/5 bg-white/[0.01] backdrop-blur-md flex flex-col justify-between h-full">
            <div className="light-sweep"></div>
            
            <div className="space-y-4">
              <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block border-b border-white/5 pb-2 text-left">
                // SYSTEM GAUGES
              </div>

              {/* Dials Grid */}
              <div className="grid grid-cols-2 gap-3">
                {selectedSubsystem === 'interview' && interviewSystem.map((sk, idx) => (
                  <SubsystemDial key={idx} name={sk.name} percentage={sk.pct} colorClass="stroke-[#7C3AED]" glowClass="shadow-[#7C3AED]/10" />
                ))}
                {selectedSubsystem === 'business' && businessSystem.map((sk, idx) => (
                  <SubsystemDial key={idx} name={sk.name} percentage={sk.pct} colorClass="stroke-[#7C3AED]" glowClass="shadow-[#7C3AED]/10" />
                ))}
                {selectedSubsystem === 'f1' && f1System.map((sk, idx) => (
                  <SubsystemDial key={idx} name={sk.name} percentage={sk.pct} colorClass="stroke-[#FF2D55]" glowClass="shadow-[#FF2D55]/10" />
                ))}
              </div>
            </div>

            {/* Simulated Operations Logger Terminal */}
            <div className="pt-4 border-t border-white/5 text-left">
              <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest pb-2 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-white" />
                Live Telemetry Terminal
              </div>
              <div 
                ref={logContainerRef}
                className="w-full h-[85px] bg-[#050505]/60 rounded-lg p-2.5 font-mono text-[9px] text-gray-400 overflow-y-auto space-y-1.5 border border-white/5 select-text selection:bg-[#7C3AED]/30"
              >
                {logs.map((log, i) => (
                  <div key={i} className="flex gap-1.5 items-start leading-tight">
                    <CornerDownRight className={`w-2.5 h-2.5 shrink-0 mt-0.5 ${details.accentClass}`} />
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}
