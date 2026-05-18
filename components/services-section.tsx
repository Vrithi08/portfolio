"use client"

import { Brain, BarChart3, Lightbulb } from "lucide-react"
import { motion } from "framer-motion"

export function ServicesSection() {
  const services = [
    {
      icon: Brain,
      title: "Machine Learning",
      description: "Exploring predictive models and learning how data can be used to build intelligent systems and automate decision-making.",
    },
    {
      icon: BarChart3,
      title: "Data Analysis",
      description: "Working with data to uncover patterns, analyze trends, and derive meaningful insights using Python and analytical tools.",
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Focused on structured thinking, breaking down complex problems, and building clean, logical solutions.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="services" className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">My Focus Areas</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A snapshot of the areas I’m currently exploring and building in
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-8 bg-background rounded-2xl border border-border hover:border-blue-500 transition-colors shadow-lg shadow-transparent hover:shadow-blue-500/5 cursor-default group"
              >
                <div className="w-16 h-16 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                  <Icon className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-500 transition-colors">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
