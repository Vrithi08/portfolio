"use client"

import { useEffect, useState } from "react"
import { Github, Star, Layout, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

// Interface for GitHub repository data
interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  language: string | null
  topics: string[]
}

/**
 * GitHubProjects Component
 * Displays a grid of your GitHub repositories with real-time data
 * Fetches projects from GitHub API and displays them with stars, language, and links
 */
export default function GitHubProjects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/github?limit=6")

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`)
        }

        const data = await response.json()

        if (data.error || data.length === 0) {
          setError("Unable to load projects from GitHub")
        } else {
          setRepos(data)
        }
      } catch (err) {
        console.error("[v0] Error in GitHubProjects:", err)
        setError("Failed to load projects")
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [])

  // Loading state
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-slate-800 rounded-lg p-6 animate-pulse h-64" />
        ))}
      </div>
    )
  }

  // Error state with fallback
  if (error || repos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400 mb-4">{error || "No projects found"}</p>
        <a
          href="https://github.com/lilhop36"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Github size={20} />
          View on GitHub
        </a>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {repos.map((repo, index) => (
        <motion.div
          key={repo.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group flex flex-col bg-card border border-border rounded-[2rem] overflow-hidden transition-all hover:border-accent/50 shadow-xl hover:shadow-accent/5"
        >
          {/* Project Thumbnail (GitHub OpenGraph) */}
          <div className="aspect-video relative overflow-hidden bg-muted">
            <img
              src={`https://opengraph.githubassets.com/1/Vrithi08/${repo.name}`}
              alt={repo.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Overlay Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-background/80 backdrop-blur-md border border-border/50 text-[10px] font-bold uppercase tracking-widest rounded-full">
                {repo.language || "Project"}
              </span>
            </div>
          </div>

          <div className="p-6 flex flex-col flex-grow">
            {/* Title & Stats */}
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold line-clamp-1 group-hover:text-accent transition-colors">
                {repo.name}
              </h3>
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-secondary/50 rounded-lg text-xs font-medium border border-border/50">
                <Star size={12} className="text-yellow-500" />
                {repo.stargazers_count}
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-grow font-medium leading-relaxed">
              {repo.description || "Experimental project focusing on modern web standards and architectural best practices."}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {repo.topics &&
                repo.topics.slice(0, 3).map((topic) => (
                  <span key={topic} className="px-3 py-1 bg-secondary text-foreground text-[10px] font-bold rounded-full border border-border/50 lowercase">
                    {topic}
                  </span>
                ))}
              {repo.topics.length > 3 && (
                <span className="px-3 py-1 bg-secondary text-muted-foreground text-[10px] font-bold rounded-full border border-border/50">
                  +{repo.topics.length - 3}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-auto">
              <a
                href={repo.homepage || repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center py-2.5 px-4 bg-white text-black hover:bg-slate-100 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95"
              >
                Live Demo
              </a>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-transparent border-2 border-border hover:bg-secondary rounded-xl text-xs font-bold transition-all active:scale-95"
              >
                <Github size={14} /> GitHub
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
