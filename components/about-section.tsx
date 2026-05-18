"use client"

import { motion } from "framer-motion"
import { Play } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="pt-24 pb-8 px-4 bg-background relative overflow-hidden">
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
            I am a passionate Computer Science student interested in crytography, machine learning, and data analysis, with a focus on understanding <span className="font-bold text-muted-foreground/50">data beyond the surface.</span> I enjoy <span className="font-bold text-muted-foreground/50">exploring patterns, building analytical solutions, </span> and using data to drive meaningful decisions.
          </h2>
        </motion.div>



      </div>
    </section>
  )
}
