"use client"

import { motion } from "framer-motion"
import { Play } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Centered Large Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.3] text-foreground tracking-tight max-w-4xl mx-auto">
            I am a passionate Computer Science Engineering student interested in cybersecurity, data analysis, and application development, aiming to build <span className="font-bold text-muted-foreground/50">secure and efficient solutions</span> for real-world problems. I believe in writing <span className="font-bold text-muted-foreground/50">clean code and continuously learning new technologies.</span>
          </h2>
        </motion.div>

        {/* Large Media / Video Placeholder similar to the image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full relative rounded-[2rem] overflow-hidden aspect-[16/9] md:aspect-[21/9] bg-gradient-to-tr from-accent via-purple-500 to-orange-500 shadow-2xl flex items-center justify-center group cursor-pointer"
        >
          {/* Subtle pattern or texture overlay could go here */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
          
          {/* Play Button */}
          <div className="relative z-10 w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-500 shadow-xl">
            <Play className="w-8 h-8 text-white ml-2" fill="white" />
          </div>
        </motion.div>
        
      </div>
    </section>
  )
}
