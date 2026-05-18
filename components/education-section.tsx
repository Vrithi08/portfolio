"use client"

import { GraduationCap, Briefcase, BookOpen, Rocket, Crown } from "lucide-react"
import { motion } from "framer-motion"

export function EducationSection() {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Technology (CSE)",
      institution: "Amrita Vishwa Vidyapeetham",
      period: "2023-Present",
      result: "7.94/10.0",
      color: "bg-blue-500/10 text-blue-500",
      active: true
    },
    {
      id: 2,
      degree: "Class XII",
      institution: "Adithya International School",
      period: "2021-2023",
      result: "84.6%",
      major: "Science (PCM + CS)",
      color: "bg-blue-500/10 text-blue-500",
      active: false
    },
    {
      id: 3,
      degree: "Class X",
      institution: "Shaanthi School",
      period: "2021-2022",
      result: "75%",
      color: "bg-blue-500/10 text-blue-500",
      active: false
    }
  ]

  const activities = [
    {
      id: 1,
      role: "Cultural Secretary",
      organization: "Amritamayi House, Amrita Vishwa Vidyapeetham",
      period: "Jan 2026 - Present",
      color: "bg-blue-500/10 text-blue-500",
      active: true
    },

    {
      id: 2,
      role: "Co-Head for Eventide'26 (Tech Fest)",
      organization: "Amrita Vishwa Vidyapeetham",
      period: "Dec 2025 - Jan 2026",
      color: "bg-blue-500/10 text-blue-500",
      active: false
    },
    {
      id: 3,
      role: "Student Co-Ordinator, NSS",
      organization: "Amrita Vishwa Vidyapeetham",
      period: "Oct 2023 - June 2025",
      color: "bg-blue-500/10 text-blue-500",
      active: false
    }
  ]

  return (
    <section id="education" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-4 w-12 bg-gradient-to-r from-transparent to-accent/30 rounded-full blur-sm" />
            <h2 className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">My Education & Activities</h2>
            <div className="h-4 w-12 bg-gradient-to-l from-transparent to-accent/30 rounded-full blur-sm" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-3 rounded-t-xl flex items-center gap-3 mb-4">
              <div className="bg-white p-2 rounded-full shadow-sm">
                <GraduationCap className="text-blue-500 w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Education</h3>
            </div>

            <div className="flex flex-col gap-0 border-x border-b border-border/50 rounded-b-xl overflow-hidden">
              {education.map((edu, index) => (
                <div
                  key={edu.id}
                  className={`flex gap-4 p-6 ${edu.active ? 'bg-[#2a2a2a] dark:bg-card text-white shadow-xl scale-[1.02] rounded-xl my-2 mx-1 z-10' : 'bg-transparent border-b border-border/50 last:border-b-0'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${edu.active ? 'bg-blue-500/20 text-blue-500' : edu.color}`}>
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[17px] leading-snug">{edu.degree}</h4>
                    <p className={`text-sm ${edu.active ? 'text-gray-300' : 'text-muted-foreground'} mt-1`}>
                      {edu.institution} &nbsp;&bull;&nbsp; {edu.period}
                    </p>
                    {edu.active && (
                      <div className="mt-4 space-y-1 text-sm text-gray-300">
                        <div className="grid grid-cols-[100px_1fr]">
                          <span className="font-medium">{edu.id === 1 ? "CGPA :" : "Result :"}</span>
                          <span>&bull; {edu.result}</span>
                        </div>
                        {edu.major && (
                          <div className="grid grid-cols-[100px_1fr]">
                            <span className="font-medium">Major subject :</span>
                            <span>&bull; {edu.major}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activities Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-3 rounded-t-xl flex items-center gap-3 mb-4">
              <div className="bg-white p-2 rounded-full shadow-sm">
                <Briefcase className="text-blue-500 w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Extra Curricular Activities</h3>
            </div>

            <div className="flex flex-col gap-0 border-x border-b border-border/50 rounded-b-xl overflow-hidden">
              {activities.map((exp, index) => (
                <div
                  key={exp.id}
                  className={`flex gap-4 p-6 ${exp.active ? 'bg-[#2a2a2a] dark:bg-card text-white shadow-xl scale-[1.02] rounded-xl my-2 mx-1 z-10' : 'bg-transparent border-b border-border/50 last:border-b-0'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${exp.iconBg || exp.color}`}>
                    {exp.id % 2 === 0 ? <Crown size={18} /> : <Rocket size={18} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-[17px] leading-snug">{exp.role}</h4>
                    <p className={`text-sm ${exp.active ? 'text-gray-300' : 'text-muted-foreground'} mt-1`}>
                      {exp.organization} &nbsp;&bull;&nbsp; {exp.period}
                    </p>
                    {exp.active && exp.details && (
                      <div className="mt-4 space-y-1 text-sm text-gray-300">
                        {exp.details.map((detail, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span>&bull;</span>
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
