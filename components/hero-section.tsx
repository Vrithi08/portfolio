"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Instagram, Linkedin, Github } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-32 pb-20 bg-background overflow-hidden relative">
      {/* Optional subtle gradient background */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-blue-500/5 via-background to-background -z-10 blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center max-w-xl mx-auto md:mx-0"
          >
            <p className="text-lg text-muted-foreground mb-2">Hi I am</p>
            <h2 className="text-2xl font-bold text-white mb-4">Vrithika K M</h2>

            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Computer Science &<br /> Engineering Student
            </h1>

            {/* Social Icons */}
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors">
                <Github size={18} />
              </a>
            </div>

            {/* Call-to-Action Buttons */}
            <div className="flex gap-4 flex-wrap mb-12">
              <a
                href="#contact"
                className="px-8 py-3.5 bg-blue-500 text-white hover:bg-blue-600 rounded-lg text-sm font-bold transition-all shadow-xl active:scale-95 flex items-center gap-2"
              >
                Hire Me
              </a>
              <a
                href="/Vrithika_K_M_May2026.pdf"
                className="px-8 py-3.5 border-2 border-border rounded-lg hover:border-blue-500 text-white text-sm font-bold transition-all flex items-center gap-2"
              >
                Download CV
              </a>
            </div>

            {/* Stats Box */}
            <div className="bg-[#1a1a1a] p-6 rounded-xl border border-border grid grid-cols-3 gap-4 max-w-lg">
              <div className="text-center border-r border-border last:border-0">
                <h3 className="text-3xl font-bold text-blue-500">3+</h3>
                <p className="text-xs text-muted-foreground mt-1">Years of Study</p>
              </div>
              <div className="text-center border-r border-border last:border-0">
                <h3 className="text-3xl font-bold text-blue-500">5+</h3>
                <p className="text-xs text-muted-foreground mt-1">Projects Built</p>
              </div>
              <div className="text-center last:border-0">
                <h3 className="text-3xl font-bold text-blue-500">3</h3>
                <p className="text-xs text-muted-foreground mt-1">Focus Areas</p>
              </div>
            </div>
          </motion.div>

          {/* Right side - Profile image */}
          <motion.div
            className="flex justify-center md:justify-end items-center relative h-full mt-12 md:mt-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <motion.div
              className="relative w-full max-w-[450px] aspect-square mx-auto md:mx-0"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 bg-[#1a1a1a] rounded-full -z-10" />
              <Image
                src="/profile.jpg"
                alt="Vrithika K M"
                fill
                className="object-cover object-top rounded-full z-10"
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
