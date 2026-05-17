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

  const navItems = ["home", "about", "education", "projects", "contact"]

  const handleNavClick = (item: string) => {
    setIsMenuOpen(false)
    const element = document.getElementById(item)
    if (element) {
      const offset = 80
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

  if (!mounted) return null

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo/Brand */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => handleNavClick("home")}
            className="text-xl font-black hover:opacity-80 transition-opacity tracking-tighter uppercase"
          >
            VRITHIKA K M<span className="text-accent">.</span>
          </motion.button>

          {/* Desktop Navigation Menu */}
          <div className="hidden md:flex flex-1 justify-center items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`relative uppercase tracking-widest transition-colors font-bold text-[11px] ${
                  activeSection === item ? "text-accent" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleNavClick("contact")}
              className="px-6 py-2.5 bg-foreground text-background hover:bg-foreground/90 rounded-full text-[10px] font-black transition-all active:scale-95 flex items-center gap-2 uppercase tracking-widest"
            >
              Let's Talk <span className="text-base font-normal leading-none">↗</span>
            </button>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground flex items-center justify-center h-[36px] w-[36px]"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
            </button>
          </div>

          {/* Mobile Menu Button and Theme Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button 
              className="p-2 rounded-full border border-border hover:bg-secondary transition-colors" 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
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
                  className={`relative uppercase tracking-widest text-left px-4 py-3 rounded-xl transition-all font-bold text-xs ${
                    activeSection === item ? "text-accent bg-accent/5" : "text-muted-foreground"
                  }`}
                >
                  <span className="relative z-10">{item}</span>
                </button>
              ))}
              
              <button
                onClick={() => handleNavClick("contact")}
                className="mt-4 px-6 py-4 bg-foreground text-background rounded-full text-xs font-black flex items-center justify-between uppercase tracking-widest w-full"
              >
                Let's Talk <span className="text-lg leading-none">↗</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
