"use client"

import { ExternalLink, Github } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

export function ProjectsSection() {
  const featuredProjects = [
    {
      id: 1,
      title: "AgriSahayak - Smart Agricultural Trade",
      description: "A comprehensive digital marketplace designed to revolutionize agricultural trade by eliminating intermediaries.",
      image: "/projects/agrisahayak.png",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      demoUrl: "https://se-3-2.vercel.app/",
      githubUrl: "https://github.com/Vrithi08/AgriSahayak",
    },
    {
      id: 2,
      title: "Airline Sentiment & Preference Analysis",
      description: "An advanced predictive system that leverages NLP and text mining to analyze passenger feedback across Indian Airlines. ",
      image: "/projects/airline.png",
      tags: ["Python", "NLTK", "Scikit-Learn", "Pandas"],
      demoUrl: "https://naman-y-passenger-preference-analysis-dashboard-r9ow1a.streamlit.app/",
      githubUrl: "https://github.com/Vrithi08",
    },
    {
      id: 3,
      title: "Peerly",
      description: "A vibrant campus engagement platform that brings students together through creative, time-bound challenges.",
      image: "/projects/peerly.png",
      tags: ["Spring Boot", "React Native", "WebSockets", "JWT"],
      demoUrl: "",
      githubUrl: "https://github.com/Vrithi08/peerly",
    }
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Featured Projects / Work</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-500/20 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col bg-white dark:bg-card border-none rounded-3xl overflow-hidden transition-all shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none dark:ring-1 dark:ring-border p-4"
            >
              <div className="aspect-video relative overflow-hidden rounded-2xl bg-muted mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col h-full text-center px-2 pb-4">
                <h3 className="text-xl font-bold mb-3 text-foreground leading-tight">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm line-clamp-3 mb-4 font-medium leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-500/10 rounded-md text-[10px] font-bold text-blue-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex justify-center">
                  <a
                    href={project.demoUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-8 bg-blue-500 text-white rounded-full text-xs font-bold transition-all hover:bg-blue-600 uppercase tracking-widest shadow-lg"
                  >
                    {project.demoUrl ? "View Demo" : "View Project"} <span className="text-sm leading-none">↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View on GitHub Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/Vrithi08"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-4 px-8 border border-border hover:border-blue-500 hover:text-blue-500 rounded-full text-sm font-bold transition-all uppercase tracking-widest hover:bg-blue-500/5 shadow-lg"
          >
            <Github className="w-5 h-5" /> View other projects in GitHub <span className="text-sm leading-none">↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
