"use client"

import { Calendar, GraduationCap, ArrowUpRight, Award } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

export function EducationSection() {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Technology",
      institution: "Amrita Vishwa Vidyapeetham",
      subtitle: "Computer Science and Engineering",
      period: "Aug 2023 - Present",
      gpa: "8.02/10.0",
      gradeLabel: "GPA",
      description: "Currently pursuing a B.Tech in Computer Science and Engineering, focusing on core areas like data structures, algorithms, and software engineering, while machine learning and cyber security.",
      url: "https://www.amrita.edu/",
      logo: "/amrita-logo.jpg",
    },
    {
      id: 2,
      degree: "Higher Secondary Education",
      institution: "Adithya International School,Coimbatore",
      subtitle: "Science (PCM + Computer Science)",
      period: "Jun 2022 - Mar 2023",
      gpa: "84.6%",
      gradeLabel: "Percentage",
      description: "Developed a solid grounding in physics, chemistry, mathematics, and computer science, building the core analytical skills that shaped later technical studies.",
      url: "https://www.adithyaschool.edu.in/",
      logo: "/adithya-logo.png",
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  return (
    <section id="education" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 tracking-tight">Education</h2>
          <p className="text-muted-foreground text-lg">My academic background</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative p-8 bg-card border border-border rounded-3xl transition-all hover:border-accent/50 shadow-2xl shadow-transparent hover:shadow-accent/5 flex flex-col h-full"
            >
              <div className="flex gap-6 items-start mb-6">
                {/* Institution Icon/Logo */}
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-lg border-2 border-border/50 overflow-hidden">
                  {edu.logo ? (
                    <Image
                      src={edu.logo}
                      alt={edu.institution}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <GraduationCap className="text-accent w-8 h-8" />
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1 group-hover:text-accent transition-colors">{edu.degree}</h3>
                  <p className="font-semibold text-foreground/90">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.subtitle}</p>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 rounded-full text-xs font-semibold text-muted-foreground border border-border/50">
                  <Calendar size={14} className="text-accent" />
                  {edu.period}
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 rounded-full text-xs font-semibold text-muted-foreground border border-border/50">
                  <Award size={14} className="text-accent" />
                  {(edu as any).gradeLabel}: {edu.gpa}
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                {edu.description}
              </p>

              <div className="mt-auto">
                <a
                  href={edu.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-accent transition-colors group/link"
                >
                  Visit Website
                  <ArrowUpRight size={18} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
