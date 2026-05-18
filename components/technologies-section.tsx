"use client"

import { motion } from "framer-motion"
import { Coffee, Atom, GitBranch, Github, Triangle, Database, Cloud, FileCode, Terminal, BarChart3, Brain, Server, Smartphone, Send, GitFork } from "lucide-react"

export function TechnologiesSection() {
  const row1 = [
    { name: "Python", category: "LANGUAGE", icon: <Terminal className="w-5 h-5" /> },
    { name: "Java", category: "LANGUAGE", icon: <Coffee className="w-5 h-5" /> },
    { name: "SQL", category: "DATABASE", icon: <Database className="w-5 h-5" /> },
    { name: "SpringBoot", category: "BACKEND", icon: <Server className="w-5 h-5" /> },
    { name: "Scikit-Learn", category: "MACHINE LEARNING", icon: <Brain className="w-5 h-5" /> },
    { name: "Pandas", category: "DATA ANALYSIS", icon: <BarChart3 className="w-5 h-5" /> },
    { name: "NumPy", category: "DATA ANALYSIS", icon: <BarChart3 className="w-5 h-5" /> },
    { name: "Expo", category: "MOBILE", icon: <Smartphone className="w-5 h-5" /> },
  ]

  const row2 = [
    { name: "Git", category: "TOOL", icon: <GitBranch className="w-5 h-5" /> },
    { name: "GitHub", category: "TOOL", icon: <Github className="w-5 h-5" /> },
    { name: "Postman", category: "TOOL", icon: <Send className="w-5 h-5" /> },
    { name: "Web Dev", category: "DEVELOPMENT", icon: <Terminal className="w-5 h-5" /> },
    { name: "Data Structures", category: "CORE CS", icon: <GitFork className="w-5 h-5" /> },
    { name: "Algorithms", category: "CORE CS", icon: <FileCode className="w-5 h-5" /> },
    { name: "Networks", category: "CORE CS", icon: <Cloud className="w-5 h-5" /> },
  ]

  // Duplicate items for infinite scroll
  const fullRow1 = [...row1, ...row1, ...row1]
  const fullRow2 = [...row2, ...row2, ...row2]

  return (
    <section id="technologies" className="py-20 px-4 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground mb-4">Helping brands stand out in the digital age through cutting-edge technologies.</p>
          <h2 className="text-4xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Skills & Expertise</h2>
        </motion.div>
      </div>

      {/* Row 1: Moving Left */}
      <div className="flex mb-12 relative">
        <motion.div
          className="flex gap-6 flex-nowrap"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          style={{ width: "max-content" }}
        >
          {fullRow1.map((item, idx) => (
            <div key={idx} className="bg-[#111] border border-border/50 rounded-xl p-4 flex items-center gap-4 min-w-[220px]">
              <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-blue-500 flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{item.name}</h3>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.category}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2: Moving Right */}
      <div className="flex relative">
        <motion.div
          className="flex gap-6 flex-nowrap"
          animate={{ x: ["-33.33%", "0%"] }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          style={{ width: "max-content" }}
        >
          {fullRow2.map((item, idx) => (
            <div key={idx} className="bg-[#111] border border-border/50 rounded-xl p-4 flex items-center gap-4 min-w-[220px]">
              <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-blue-500 flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{item.name}</h3>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.category}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
