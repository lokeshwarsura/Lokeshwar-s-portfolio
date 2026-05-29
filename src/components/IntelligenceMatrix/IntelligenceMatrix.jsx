import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Cpu, Database, Network, Sparkles } from 'lucide-react'

export default function IntelligenceMatrix() {
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const skillCategories = [
    {
      title: 'CORE LANGUAGES',
      icon: Cpu,
      skills: ['Python', 'Java', 'C']
    },
    {
      title: 'INTELLIGENCE CORES',
      icon: Brain,
      skills: ['Machine Learning', 'TensorFlow', 'Scikit-Learn', 'Computer Vision', 'OpenCV', 'NLP']
    },
    {
      title: 'STRUCTURAL FRAMEWORKS',
      icon: Network,
      skills: ['React', 'FastAPI', 'Git', 'GitHub']
    },
    {
      title: 'DATA ARCHITECTURE',
      icon: Database,
      skills: ['Pandas', 'NumPy', 'SQLite']
    }
  ]

  // Map skill connections to simulate a neural synapse network
  const skillConnections = {
    'Python': ['FastAPI', 'TensorFlow', 'Scikit-Learn', 'Pandas', 'NumPy', 'Machine Learning', 'Computer Vision', 'NLP', 'OpenCV'],
    'Java': ['SQLite', 'C'],
    'C': ['Java'],
    'React': ['FastAPI', 'SQLite'],
    'FastAPI': ['React', 'SQLite', 'Python'],
    'TensorFlow': ['Scikit-Learn', 'Machine Learning', 'Computer Vision', 'NLP', 'Python'],
    'Scikit-Learn': ['TensorFlow', 'Machine Learning', 'Pandas', 'NumPy', 'Python'],
    'OpenCV': ['Computer Vision', 'Python'],
    'SQLite': ['React', 'FastAPI'],
    'Git': ['GitHub'],
    'GitHub': ['Git'],
    'Pandas': ['NumPy', 'Scikit-Learn', 'Python'],
    'NumPy': ['Pandas', 'Scikit-Learn', 'Python'],
    'Machine Learning': ['TensorFlow', 'Scikit-Learn', 'NLP', 'Computer Vision', 'Python'],
    'Computer Vision': ['OpenCV', 'TensorFlow', 'Machine Learning', 'Python'],
    'NLP': ['TensorFlow', 'Machine Learning', 'Python']
  }

  const isConnected = (skill) => {
    if (!hoveredSkill) return true
    if (hoveredSkill === skill) return true
    return skillConnections[hoveredSkill]?.includes(skill)
  }

  return (
    <div id="intelligence" className="w-full max-w-6xl mx-auto py-24 px-6 relative select-none">
      
      {/* HUD Section Title */}
      <div className="flex items-center gap-4 mb-16 font-mono">
        <div className="h-[1px] flex-grow bg-white/5"></div>
        <div className="flex items-center gap-2 text-white text-xs tracking-[0.2em] font-semibold uppercase">
          <Brain className="w-4 h-4 text-white animate-pulse" />
          Dimensional Synapse Network
        </div>
        <div className="h-[1px] w-12 bg-white/5"></div>
      </div>

      <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
        <span className="text-gray-500 font-mono text-[10px] tracking-[0.25em] uppercase flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          INTERACTIVE COGNITIVE FLOWS
        </span>
        <p className="text-xs text-gray-400 font-sans leading-relaxed">
          Hover over any node in the matrix. The synapse overlay dynamically highlights connected algorithmic pipelines, library spaces, and processing runtimes.
        </p>
      </div>

      {/* Skills Layout grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {skillCategories.map((category, index) => {
          const CategoryIcon = category.icon
          return (
            <div 
              key={index}
              className="p-5 rounded-2xl border border-white/5 hover:border-white/10 bg-white/[0.01] backdrop-blur-md transition-all duration-500 relative group"
            >
              <div className="light-sweep"></div>
              
              {/* Category Header */}
              <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4 text-left">
                <CategoryIcon className="w-4 h-4 text-[#7C3AED]" />
                <span className="font-mono text-[9px] font-bold tracking-widest text-gray-400 uppercase">{category.title}</span>
              </div>

              {/* Skills Node buttons */}
              <div className="flex flex-col gap-2.5">
                {category.skills.map((skill) => {
                  const connected = isConnected(skill)
                  const isHovered = hoveredSkill === skill

                  return (
                    <motion.div
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      animate={{
                        opacity: connected ? 1 : 0.2,
                        scale: isHovered ? 1.015 : 1
                      }}
                      transition={{ duration: 0.3 }}
                      className={`cursor-crosshair p-2.5 rounded-xl border font-mono text-[10px] text-center tracking-wider transition-all duration-300 ${
                        isHovered
                          ? 'border-[#7C3AED] bg-[#7C3AED]/10 text-white shadow-[0_0_12px_rgba(124,58,237,0.15)] font-bold'
                          : connected && hoveredSkill
                          ? 'border-[#FF2D55]/30 bg-[#FF2D55]/5 text-[#FF2D55]'
                          : 'border-white/5 bg-white/[0.01] text-gray-500 hover:border-white/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{skill}</span>
                        {isHovered && (
                          <span className="text-[8px] text-[#7C3AED] font-bold uppercase tracking-wider">[CORE]</span>
                        )}
                        {connected && hoveredSkill && !isHovered && (
                          <span className="text-[8px] text-[#FF2D55] font-bold uppercase tracking-wider animate-pulse">[SYNAPSE]</span>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
