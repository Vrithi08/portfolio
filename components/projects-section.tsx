"use client"

import { Github, ExternalLink, Code2, Globe, Server, Database } from "lucide-react"
import { motion } from "framer-motion"

export function ProjectsSection() {
  const featuredProjects = [
    {
      id: 1,
      title: "AgriSahayak - Smart Agricultural Trade",
      category: "Full-Stack",
      description: "A comprehensive digital marketplace designed to revolutionize agricultural trade by eliminating intermediaries. It empowers farmers through a real-time bidding system, ensuring fair pricing and direct access to buyers while providing secure transactions.",
      image: "/projects/agrisahayak.png",
      tags: ["React", "Node.js", "Express", "MongoDB", "+3"],
      demoUrl: "https://se-3-2.vercel.app/",
      githubUrl: "https://github.com/Vrithi08/AgriSahayak",
    },
    {
      id: 2,
      title: "Airline Sentiment & Preference Analysis",
      category: "Data Analytics",
      description: "An advanced predictive system that leverages NLP and text mining to analyze passenger feedback across Indian Airlines. It extracts actionable insights on customer satisfaction, helping airlines tailor services and elevate the overall travel experience.",
      image: "/projects/airline.png",
      tags: ["Python", "NLTK", "Scikit-Learn", "Pandas", "+1"],
      demoUrl: "https://naman-y-passenger-preference-analysis-dashboard-r9ow1a.streamlit.app/",
      githubUrl: "https://github.com/Vrithi08",
    },
    {
      id: 3,
      title: "Peerly",
      category: "Mobile App",
      description: "A vibrant campus engagement platform that brings students together through creative, time-bound challenges. It empowers users to showcase their skills through multimedia submissions and actively shape their community by voting for their peers.",
      image: "/projects/peerly.png",
      tags: ["Spring Boot", "React Native", "WebSockets", "JWT", "+1"],
      demoUrl: "",
      githubUrl: "https://github.com/Vrithi08/peerly",
    }
  ]

  return (
    <section id="projects" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 tracking-tight">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Innovating at the intersection of Full-Stack Development, Data Science, and Cybersecurity.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col bg-card border border-border rounded-[2.5rem] overflow-hidden transition-all hover:border-accent/50 shadow-2xl hover:shadow-accent/5"
            >
              {/* Thumbnail */}
              <div className="aspect-video relative overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay Category Badge */}
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-background/90 backdrop-blur-md border border-border/50 text-[10px] font-black uppercase tracking-widest rounded-full text-foreground/80 shadow-lg">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col h-full">
                {/* Title */}
                <h3 className="text-2xl font-bold mb-3 line-clamp-2 group-hover:text-accent transition-colors leading-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 font-medium leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-4 py-1.5 rounded-full text-[10px] font-bold border border-border/50 transition-colors ${tag.startsWith('+') ? 'bg-secondary text-muted-foreground' : 'bg-secondary/40 text-foreground group-hover:bg-accent/10 group-hover:text-accent group-hover:border-accent/20'
                        }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className={`grid ${project.demoUrl ? 'grid-cols-2' : 'grid-cols-1'} gap-4 mt-auto`}>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center py-3.5 px-4 bg-foreground text-background hover:bg-foreground/90 rounded-2xl text-xs font-black transition-all shadow-xl active:scale-95"
                    >
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 px-4 bg-transparent border-2 border-border hover:bg-secondary rounded-2xl text-xs font-black transition-all active:scale-95"
                  >
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <a
            href="https://github.com/Vrithi08"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-5 bg-card border-2 border-border hover:border-accent hover:text-accent text-foreground rounded-[2rem] transition-all hover:gap-4 font-black shadow-lg shadow-black/20"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}

