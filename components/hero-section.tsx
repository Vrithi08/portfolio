"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-32 pb-20 bg-background overflow-hidden relative">
      {/* Optional subtle gradient background like in the image */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-accent/5 via-background to-background -z-10 blur-3xl opacity-50" />
      
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center max-w-xl mx-auto md:mx-0"
          >
            <p className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="font-semibold text-foreground">HI 👋, I'm Vrithika K M</span>
              <span className="w-8 h-[2px] bg-foreground inline-block"></span>
            </p>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Computer Science &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#00f2fe]">
                Software Engineering
              </span><br />
              Student
            </h1>
            
            <p className="text-lg text-muted-foreground mb-10 font-medium max-w-md">
              Focused on building efficient and secure applications, clean code and intuitive design.
            </p>

            {/* Call-to-Action Buttons */}
            <div className="flex gap-4 flex-wrap">
              <a
                href="#projects"
                className="px-8 py-3.5 bg-foreground text-background hover:bg-foreground/90 rounded-full text-[11px] uppercase tracking-widest font-black transition-all shadow-xl active:scale-95 flex items-center gap-2"
              >
                Explore My Work <span className="text-base font-normal leading-none">↗</span>
              </a>
              <a
                href="/resume.pdf"
                className="px-8 py-3.5 border-2 border-border rounded-full hover:border-foreground hover:bg-secondary text-foreground uppercase tracking-widest text-[11px] font-black transition-all flex items-center gap-2"
              >
                Download CV <span className="text-base font-normal leading-none">→</span>
              </a>
            </div>
          </motion.div>

          {/* Right side - Profile image */}
          <motion.div
            className="flex justify-center md:justify-end items-end relative h-full mt-12 md:mt-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative w-full max-w-[450px] aspect-[4/5] mx-auto md:mx-0">
              <Image
                src="/profile.jpg"
                alt="Vrithika K M"
                fill
                className="object-cover object-top rounded-3xl z-10 drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
