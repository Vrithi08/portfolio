"use client"

import { motion } from "framer-motion"

export function JourneySection() {
  const steps = [
    {
      id: 1,
      title: "Curiosity",
      heading: "It starts with curiosity",
      text: "I’ve always been interested in understanding how things work beneath the surface, not just using them.",
    },
    {
      id: 2,
      title: "Exploration",
      heading: "Exploring data and systems",
      text: "I started diving into machine learning and data analysis, learning how to work with data, identify patterns, and build structured solutions.",
    },
    {
      id: 3,
      title: "Thinking",
      heading: "Building a structured mindset",
      text: "I focus on breaking down problems, thinking logically, and writing clean, maintainable solutions.",
    },
    {
      id: 4,
      title: "Growth",
      heading: "Continuously improving",
      text: "I’m constantly learning, refining my approach, and aiming to build systems that are both efficient and meaningful.",
    },
  ]

  return (
    <section id="journey" className="py-20 px-4 bg-background relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <span className="text-blue-500 text-sm font-bold uppercase tracking-widest">Process</span>
          <h2 className="text-4xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">How I Think & Grow</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical progress line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-border/30" />

          <div className="space-y-32">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Glow dot on line */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-2 w-5 h-5 bg-background border-4 border-blue-500 rounded-full z-10 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-20 text-left md:text-right" : "md:pl-20 text-left"
                  }`}>
                  <div className="relative">
                    <span className="text-blue-500/70 text-sm font-bold uppercase tracking-wider">{step.title}</span>
                    <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-4 tracking-tight">{step.heading}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">{step.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
