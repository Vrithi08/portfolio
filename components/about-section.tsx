// About section with bio and skills display
// Update the bio text and skills list with your own information

"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  const skills = [
    {
      category: "Programming",
      items: [
        { name: "Python", level: 73 },
        { name: "Java", level: 85 },
      ],
    },
    {
      category: "Machine Learning",
      items: [
        { name: "NumPy", level: 70 },
        { name: "Pandas", level: 75 },
      ],
    },
    {
      category: "Core & Security",
      items: [
        { name: "Cryptography Basics", level: 83 },
      ],
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I am a passionate Computer Science Engineering student interested in cybersecurity, data analysis, and application development,
              aiming to build secure and efficient solutions for real-world problems.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I enjoy writing clean and efficient code while continuously learning new technologies.
              I am particularly interested in cybersecurity, data-driven solutions, and building user-friendly
              applications that solve real-world problems.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I’m not programming, I enjoy exploring innovative tech ideas and working on small projects,
              including analyzing real-world datasets to derive meaningful insights.
            </p>
          </motion.div>

          {/* Skills Section with Progress Bars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold mb-8">Skills & Expertise</h3>
            <div className="space-y-8">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h4 className="font-semibold text-accent mb-4">{skillGroup.category}</h4>
                  <div className="space-y-3">
                    {skillGroup.items.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-card border border-border rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                            className="bg-gradient-to-r from-accent to-accent/60 h-2 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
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
