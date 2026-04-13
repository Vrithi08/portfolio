"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 py-20 bg-background overflow-hidden">
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-accent font-semibold mb-2">Hi, I'm Vrithika K M</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
              Computer Science Student
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance max-w-lg">
              I am a Computer Science Engineering student interested in building efficient and secure applications,
              focusing on clean code and intuitive design.
            </p>

            {/* Location and stats */}
            <div className="flex gap-8 mb-10 flex-wrap">
              <div className="flex flex-col">
                <p className="text-muted-foreground text-sm uppercase tracking-wider mb-1">Location</p>
                <p className="font-semibold text-lg">Coimbatore, Tamil Nadu</p>
              </div>
              <div className="flex flex-col">
                <p className="text-muted-foreground text-sm uppercase tracking-wider mb-1">Status</p>
                <p className="font-semibold text-lg">Undergraduate Student</p>
              </div>
            </div>

            {/* Call-to-Action Buttons */}
            <div className="flex gap-4 flex-wrap">
              <a
                href="#projects"
                className="px-8 py-4 bg-accent text-background rounded-xl hover:bg-accent/90 transition-all hover:scale-105 active:scale-95 font-bold shadow-lg shadow-accent/20"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border border-border rounded-xl hover:border-accent hover:text-accent transition-all hover:bg-accent/5 font-bold"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>

          {/* Right side - Profile image */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative group">
              {/* Decorative background element */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-accent to-accent/20 rounded-[2rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
              
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-background ring-1 ring-border">
                <Image
                  src="/profile.jpg"
                  alt="Vrithika K M"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
