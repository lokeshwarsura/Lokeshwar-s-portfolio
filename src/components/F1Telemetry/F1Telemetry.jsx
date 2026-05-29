import { useState, useEffect } from 'react'
import { Disc, ShieldAlert } from 'lucide-react'

export default function F1Telemetry() {
  const [lapTime, setLapTime] = useState({ min: 1, sec: 12, ms: 480 })
  const [carData, setCarData] = useState({
    speed: 185,
    gear: 7,
    rpm: 11200,
    throttle: 100,
    brake: 0,
    gforce: { x: 0.1, y: 1.8 },
    tires: { fl: 88, fr: 89, rl: 92, rr: 91 },
    drs: 'AVAILABLE',
  })
  
  const [sector, setSector] = useState(1)
  const [delta, setDelta] = useState('-0.184')

  useEffect(() => {
    let frameId;
    let lapProgress = 0

    const updateSimulation = () => {
      lapProgress = (lapProgress + 2) % 3000
      
      let speed;
      let gear;
      let rpm;
      let throttle;
      let brake;
      let gx;
      let gy;
      let drs;
      let sectorNum;
      let deltaStr;

      if (lapProgress < 500) {
        sectorNum = 1
        speed = Math.floor(180 + (lapProgress / 500) * 140)
        gear = speed > 300 ? 8 : speed > 260 ? 7 : 6
        rpm = 10500 + (speed % 30) * 100
        throttle = 100
        brake = 0
        gx = (Math.random() * 0.2 - 0.1)
        gy = 1.2 + Math.random() * 0.4
        drs = 'ACTIVE'
        deltaStr = '-0.245'
      } else if (lapProgress >= 500 && lapProgress < 800) {
        sectorNum = 1
        const t = (lapProgress - 500) / 300
        speed = Math.floor(320 - t * 220)
        gear = speed > 220 ? 5 : speed > 150 ? 3 : speed > 110 ? 2 : 1
        rpm = 12500 - t * 6000
        throttle = 0
        brake = Math.floor(90 - t * 40)
        gx = 0.5 + Math.random() * 0.3
        gy = -4.8 + Math.random() * 1.0
        drs = 'DISABLED'
        deltaStr = '-0.218'
      } else if (lapProgress >= 800 && lapProgress < 1500) {
        sectorNum = 2
        const t = (lapProgress - 800) / 700
        speed = Math.floor(100 + Math.sin(t * Math.PI * 3) * 60)
        gear = speed > 140 ? 4 : 3
        rpm = 9000 + (speed % 20) * 150
        throttle = Math.floor(30 + Math.sin(t * Math.PI * 3) * 50)
        brake = throttle > 50 ? 0 : Math.floor(Math.random() * 30)
        gx = 3.5 * Math.sin(t * Math.PI * 2.5)
        gy = 0.5 + Math.random() * 0.8
        drs = 'DISABLED'
        deltaStr = '-0.112'
      } else if (lapProgress >= 1500 && lapProgress < 2200) {
        sectorNum = 3
        const t = (lapProgress - 1500) / 700
        speed = Math.floor(150 + t * 140)
        gear = speed > 260 ? 7 : speed > 220 ? 6 : 5
        rpm = 10000 + (speed % 40) * 80
        throttle = 100
        brake = 0
        gx = -2.2 + t * 2.0
        gy = 1.6 + Math.random() * 0.4
        drs = 'ACTIVE'
        deltaStr = '-0.302'
      } else {
        sectorNum = 3
        const t = (lapProgress - 2200) / 800
        speed = Math.floor(290 - Math.sin(t * Math.PI) * 170)
        gear = speed > 200 ? 5 : speed > 140 ? 4 : 3
        rpm = 8800 + (speed % 30) * 120
        throttle = Math.floor(40 + t * 60)
        brake = t < 0.4 ? 60 : 0
        gx = -3.2 + Math.random() * 0.5
        gy = -1.2 + Math.random() * 0.5
        drs = 'AVAILABLE'
        deltaStr = '-0.364'
      }

      const tireBaseTemp = 85
      const fl = Math.floor(tireBaseTemp + Math.abs(gx) * 3 + gy * 0.5 + Math.random() * 2)
      const fr = Math.floor(tireBaseTemp + Math.abs(gx) * 3.2 - gy * 0.2 + Math.random() * 2)
      const rl = Math.floor(tireBaseTemp + Math.abs(gx) * 2 + Math.random() * 1.5)
      const rr = Math.floor(tireBaseTemp + Math.abs(gx) * 2.2 + Math.random() * 1.5)

      setCarData({
        speed,
        gear,
        rpm,
        throttle,
        brake,
        gforce: { x: parseFloat(gx.toFixed(1)), y: parseFloat(gy.toFixed(1)) },
        tires: { fl, fr, rl, rr },
        drs,
      })

      setSector(sectorNum)
      setDelta(deltaStr)

      setLapTime((prev) => {
        let ms = prev.ms + 16
        let sec = prev.sec
        let min = prev.min
        if (ms >= 1000) {
          ms = 0
          sec += 1
        }
        if (sec >= 60) {
          sec = 0
          min += 1
        }
        return { min, sec, ms }
      })

      frameId = requestAnimationFrame(updateSimulation)
    }

    frameId = requestAnimationFrame(updateSimulation)
    return () => cancelAnimationFrame(frameId)
  }, [])

  const formatTime = (time) => {
    const pad = (num, size) => ('000' + num).slice(-size)
    return `${pad(time.min, 2)}:${pad(time.sec, 2)}.${pad(time.ms, 3)}`
  }

  const getTireColorClass = (temp) => {
    if (temp < 88) return 'text-[#00E5FF] border-[#00E5FF]/20 bg-slate-950/20'
    if (temp >= 88 && temp <= 98) return 'text-[#14F195] border-[#14F195]/20 bg-slate-950/20'
    return 'text-[#FF2D55] border-[#FF2D55]/20 bg-slate-950/20'
  }

  return (
    <div id="telemetry" className="w-full max-w-6xl mx-auto py-8 px-4">
      {/* HUD Section Title */}
      <div className="flex items-center gap-4 mb-6 font-mono">
        <div className="h-[1px] flex-grow bg-white/5"></div>
        <div className="flex items-center gap-2 text-white text-sm tracking-[0.2em] font-semibold uppercase">
          <Disc className="w-4 h-4 text-white animate-spin" style={{ animationDuration: '6s' }} />
          F1 Engineering Telemetry
        </div>
        <div className="h-[1px] w-12 bg-white/5"></div>
      </div>

      <div className="cyber-panel-f1 p-6 rounded-2xl relative overflow-hidden border border-[#FF2D55]/15">
        <div className="light-sweep"></div>

        {/* Top Header Information Panel */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 border-b border-white/5 pb-4 mb-6 font-mono text-left">
          <div>
            <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">LAP TIMER</span>
            <span className="text-xl font-bold text-white glow-f1">{formatTime(lapTime)}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">LAP DELTA (REF)</span>
            <span className="text-xl font-bold text-[#14F195]">{delta} s</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">TRACK SECTOR</span>
            <span className="text-xl font-bold text-white">
              0{sector} <span className="text-xs text-slate-500">/ 03</span>
            </span>
          </div>
          <div>
            <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">DRS FLAP CONTROL</span>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border inline-block mt-1 ${
              carData.drs === 'ACTIVE' 
                ? 'text-[#14F195] border-[#14F195]/30 bg-[#14F195]/10 shadow-[0_0_8px_rgba(20,241,149,0.15)] animate-pulse' 
                : carData.drs === 'AVAILABLE' 
                ? 'text-white border-white/20 bg-white/[0.03]' 
                : 'text-slate-500 border-white/5 bg-slate-950/20'
            }`}>
              {carData.drs}
            </span>
          </div>
        </div>

        {/* Dashboard Gauges Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* 1. Large Gear & Speed Display (4 cols) */}
          <div className="md:col-span-4 border border-white/5 bg-white/[0.01] p-6 rounded-xl text-center flex flex-col justify-center items-center h-full relative">
            <div className="absolute top-3 left-3 text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">
              // ENGINE TRANSMISSION
            </div>
            
            {/* Gear Circle */}
            <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center relative mb-4">
              <span className="text-6xl font-black text-white font-mono leading-none">{carData.gear}</span>
              <span className="absolute bottom-1.5 text-[8px] font-mono text-[#FF2D55] tracking-widest font-bold">GEAR</span>
            </div>

            {/* Speed & RPM Ticker */}
            <div className="space-y-1 font-mono">
              <div className="text-3xl font-bold text-white tracking-tight">{carData.speed} <span className="text-xs font-normal text-slate-500">KM/H</span></div>
              <div className="text-[10px] text-slate-400">{carData.rpm.toLocaleString()} <span className="text-[9px] text-[#FF2D55] font-bold">RPM</span></div>
            </div>

            {/* Simulated RPM Shift Light indicator */}
            <div className="flex gap-1.5 mt-4">
              {[...Array(10)].map((_, i) => {
                const rpmRatio = carData.rpm / 13000
                const active = (i / 10) < rpmRatio
                let colorClass = 'bg-slate-950 border border-white/5'
                if (active) {
                  if (i < 4) colorClass = 'bg-[#14F195] shadow-[0_0_8px_rgba(20,241,149,0.5)]'
                  else if (i < 7) colorClass = 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                  else colorClass = 'bg-[#FF2D55] shadow-[0_0_10px_rgba(255,45,85,0.7)] animate-pulse'
                }
                return <span key={i} className={`w-3.5 h-1.5 rounded-sm transition-all duration-100 ${colorClass}`}></span>
              })}
            </div>
          </div>

          {/* 2. Throttle, Brake & G-Force Circle (4 cols) */}
          <div className="md:col-span-4 border border-white/5 bg-white/[0.01] p-5 rounded-xl flex flex-col justify-between h-full relative">
            <div className="absolute top-3 left-3 text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">
              // Cockpit Actuators
            </div>

            {/* Throttle & Brake Pedals (Progress Bars) */}
            <div className="space-y-4 pt-4">
              <div className="space-y-1.5 font-mono text-[10px] text-left">
                <div className="flex justify-between font-bold text-[#14F195]">
                  <span>THROTTLE (A)</span>
                  <span>{carData.throttle}%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full border border-white/5 overflow-hidden">
                  <div 
                    className="h-full bg-[#14F195] transition-all duration-75 shadow-[0_0_8px_rgba(20,241,149,0.3)]"
                    style={{ width: `${carData.throttle}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-1.5 font-mono text-[10px] text-left">
                <div className="flex justify-between font-bold text-[#FF2D55]">
                  <span>BRAKE (B)</span>
                  <span>{carData.brake}%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full border border-white/5 overflow-hidden">
                  <div 
                    className="h-full bg-[#FF2D55] transition-all duration-75 shadow-[0_0_8px_rgba(255,45,85,0.3)]"
                    style={{ width: `${carData.brake}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* G-Force Map */}
            <div className="flex items-center gap-4 mt-6 border-t border-white/5 pt-4">
              <div className="w-16 h-16 rounded-full border border-white/5 relative bg-slate-950 flex items-center justify-center shrink-0">
                <span className="w-[1px] h-full bg-white/5 absolute"></span>
                <span className="h-[1px] w-full bg-white/5 absolute"></span>
                {/* G-Force Dot */}
                <span 
                  className="w-2 h-2 rounded-full bg-[#FF2D55] absolute transition-all duration-100 shadow-[0_0_8px_#FF2D55]"
                  style={{
                    transform: `translate(${carData.gforce.x * 6}px, ${-carData.gforce.y * 6}px)`
                  }}
                ></span>
              </div>
              <div className="text-left font-mono text-[10px]">
                <span className="text-[8px] text-slate-500 block uppercase font-bold">G-FORCE PROFILE</span>
                <div className="flex gap-3 mt-1">
                  <div>
                    <span className="text-slate-500 mr-1 font-bold">LAT:</span>
                    <span className="text-white font-bold">{Math.abs(carData.gforce.x)} G</span>
                  </div>
                  <div>
                    <span className="text-slate-500 mr-1 font-bold">LONG:</span>
                    <span className={`font-bold ${carData.gforce.y >= 0 ? 'text-[#14F195]' : 'text-[#FF2D55]'}`}>
                      {carData.gforce.y} G
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Tire Temperatures (4 cols) */}
          <div className="md:col-span-4 border border-white/5 bg-white/[0.01] p-5 rounded-xl h-full flex flex-col relative">
            <div className="absolute top-3 left-3 text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">
              // THERMAL TIRE DIAGNOSTIC
            </div>

            {/* Tire Grid UI */}
            <div className="grid grid-cols-2 gap-3 pt-6 font-mono text-center flex-grow">
              <div className={`p-2 border rounded-lg flex flex-col justify-center transition-colors duration-300 ${getTireColorClass(carData.tires.fl)}`}>
                <span className="text-[8px] text-slate-500 font-bold">FL</span>
                <span className="text-sm font-bold">{carData.tires.fl}°C</span>
              </div>

              <div className={`p-2 border rounded-lg flex flex-col justify-center transition-colors duration-300 ${getTireColorClass(carData.tires.fr)}`}>
                <span className="text-[8px] text-slate-500 font-bold">FR</span>
                <span className="text-sm font-bold">{carData.tires.fr}°C</span>
              </div>

              <div className={`p-2 border rounded-lg flex flex-col justify-center transition-colors duration-300 ${getTireColorClass(carData.tires.rl)}`}>
                <span className="text-[8px] text-slate-500 font-bold">RL</span>
                <span className="text-sm font-bold">{carData.tires.rl}°C</span>
              </div>

              <div className={`p-2 border rounded-lg flex flex-col justify-center transition-colors duration-300 ${getTireColorClass(carData.tires.rr)}`}>
                <span className="text-[8px] text-slate-500 font-bold">RR</span>
                <span className="text-sm font-bold">{carData.tires.rr}°C</span>
              </div>
            </div>
          </div>

        </div>

        {/* Driver Comparison Widget */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 border-t border-white/5 pt-6 text-left font-mono">
          <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl relative">
            <div className="light-sweep"></div>
            <span className="text-[8px] text-white block uppercase font-bold tracking-widest">// PILOT TELEMETRY: LOKESHWAR SURA (VIRTUAL MODEL)</span>
            <div className="space-y-3 mt-3 text-xs">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-white font-bold">PILOT A: SURA COGNITIVE CORE</span>
                <span className="text-[#14F195] font-bold">DELTA: -0.218s</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] text-slate-500 uppercase font-bold">CORNERING G-LOAD EFFICIENCY</div>
                <div className="w-full h-1 bg-slate-900 rounded overflow-hidden">
                  <div className="h-full bg-white" style={{ width: '98.6%' }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] text-slate-500 uppercase font-bold">THROTTLE REACTIVITY SPEED</div>
                <div className="w-full h-1 bg-slate-900 rounded overflow-hidden">
                  <div className="h-full bg-white" style={{ width: '96%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl relative">
            <div className="light-sweep"></div>
            <span className="text-[8px] text-slate-500 block uppercase font-bold tracking-widest">// PILOT TELEMETRY: BENCHMARK AUTOMATION</span>
            <div className="space-y-3 mt-3 text-xs">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-400">AUTOPILOT B (STANDARD CONTROLLER)</span>
                <span className="text-slate-500 font-bold">REF: 0.000s</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] text-slate-500 uppercase font-bold">CORNERING G-LOAD EFFICIENCY</div>
                <div className="w-full h-1 bg-slate-900 rounded overflow-hidden">
                  <div className="h-full bg-[#FF2D55]" style={{ width: '88.2%' }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] text-slate-500 uppercase font-bold">THROTTLE REACTIVITY SPEED</div>
                <div className="w-full h-1 bg-slate-900 rounded overflow-hidden">
                  <div className="h-full bg-[#FF2D55]" style={{ width: '70%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* F1 Context Callout */}
        <div className="mt-6 border-t border-white/5 pt-4 font-mono text-left flex flex-col md:flex-row items-start gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-2 text-[#FF2D55] font-bold shrink-0">
            <ShieldAlert className="w-4 h-4 text-[#FF2D55]" />
            <span>F1 WORKSTATION COGNITIVE CORE STATUS</span>
          </div>
          <p className="leading-relaxed text-[11px] text-gray-400">
            This dashboard is actively synchronized with the **3D F1 Racetrack spline ribbons and flying speed-line particle fields** visible in the background. As you scroll, the camera accelerates forward along the virtual 3D trajectory to match real-time velocity curves.
          </p>
        </div>

      </div>
    </div>
  )
}
