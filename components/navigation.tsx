"use client"

import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon } from "lucide-react"
import { useTheme } from "@/lib/theme-provider"
import { motion, AnimatePresence } from "framer-motion"

interface NavigationProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function Navigation({ activeSection, onSectionChange }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Navigation items for easy customization
  const navItems = ["home", "about", "education", "projects", "contact"]

  const handleNavClick = (item: string) => {
    setIsMenuOpen(false)
    // Smooth scroll to section
    const element = document.getElementById(item)
    if (element) {
      const offset = 80 // Adjust for nav height
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo/Brand */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => handleNavClick("home")}
            className="text-2xl font-black text-accent hover:opacity-80 transition-opacity tracking-tight"
          >
            VRITHIKA K M<span className="text-foreground">.</span>
          </motion.button>

          {/* Desktop Navigation Menu */}
          <div className="hidden md:flex gap-1 items-center">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`relative px-4 py-2 capitalize transition-colors font-semibold text-sm ${
                  activeSection === item ? "text-accent" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
                {activeSection === item && (
                  <motion.span
                    layoutId="activeSection"
                    className="absolute inset-0 bg-accent/10 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
            
            <div className="w-px h-6 bg-border mx-2" />
            
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button and Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button 
              className="p-2.5 rounded-xl hover:bg-secondary transition-colors" 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden pb-6 flex flex-col gap-2 border-t border-border pt-4 overflow-hidden"
            >
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`relative capitalize text-left px-4 py-3 rounded-xl transition-all font-bold ${
                    activeSection === item ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  <span className="relative z-10">{item}</span>
                  {activeSection === item && (
                    <motion.div
                      layoutId="activeSectionMobile"
                      className="absolute inset-0 bg-accent/10 border-l-4 border-accent"
                    />
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
