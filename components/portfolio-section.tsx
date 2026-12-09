'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ExternalLink, Eye, Shield, Code2, X, ArrowUpRight } from 'lucide-react'
import { portfolioData } from '@/lib/portfolio-data'
import { GlassSpotlight } from '@/components/glass-spotlight'

export interface ProjectItem {
  title: string
  category: string
  image?: string
  description: string
  tech: string[]
  liveUrl: string
  adminUrl?: string
}

interface PortfolioSectionProps {
  data?: typeof portfolioData
}

export function PortfolioSection({ data = portfolioData }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects: ProjectItem[] =
    activeFilter === 'all' ? data.projects : data.projects.filter((p) => p.category === activeFilter)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const getCategoryCount = (category: string) =>
    category === 'all'
      ? data.projects.length
      : data.projects.filter((p) => p.category === category).length

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Portfolio</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-2" />
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 md:gap-3">
        {data.categories.map((category) => {
          const isActive = activeFilter === category
          return (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 md:px-5 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-medium capitalize transition-all cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-accent text-accent-foreground shadow-lg shadow-accent/25'
                  : 'glass-pill text-muted-foreground hover:text-foreground hover:border-accent/40'
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                  isActive ? 'bg-black/15 text-accent-foreground' : 'bg-background/50 text-muted-foreground'
                }`}
              >
                {getCategoryCount(category)}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {filteredProjects.map((project, index) => (
          <GlassSpotlight
            key={`${project.title}-${index}`}
            onClick={() => setSelectedProject(project)}
            className="group glass-card rounded-2xl flex flex-col justify-between isolate cursor-pointer hover:-translate-y-1"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-[15px] bg-background/60 border-b border-border/50">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 will-change-transform"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-accent/15 via-background to-secondary/80 p-3.5 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 z-10">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground/80 font-mono text-xs z-10 my-auto">
                      <Code2 className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="truncate font-semibold text-foreground/90">
                        {project.title.split('–')[0].trim().toLowerCase().replace(/[^a-z0-9]/g, '')}.app
                      </span>
                    </div>
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 glass-pill rounded-full text-[11px] font-medium text-accent capitalize z-10">
                  {project.category}
                </div>

                {/* Hover Overlay with Actions */}
                <div className="absolute inset-0 bg-background/75 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-4 z-20">
                  <div className="flex flex-wrap gap-2 justify-center transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-accent text-accent-foreground rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity shadow-md"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Live Demo
                    </a>

                    {project.adminUrl && (
                      <a
                        href={project.adminUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 px-3.5 py-2 glass-pill text-foreground rounded-xl text-xs font-medium hover:border-accent hover:text-accent transition-colors shadow-md"
                      >
                        <Shield className="w-3.5 h-3.5 text-accent" />
                        Admin
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedProject(project)
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-2 glass-pill text-foreground rounded-xl text-xs font-medium hover:border-accent hover:text-accent transition-colors cursor-pointer"
                    >
                      Details
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-sm md:text-base font-bold text-foreground mb-1.5 group-hover:text-accent transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                {project.tech && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 glass-pill rounded-md text-muted-foreground font-medium"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="text-[10px] px-2 py-0.5 glass-pill rounded-md text-accent font-medium">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </GlassSpotlight>
        ))}
      </div>

      {/* Glassmorphic Project Details Modal (portaled to body to escape backdrop-filter containing block) */}
      {selectedProject &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-section-enter"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <div
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="relative aspect-[16/9] bg-background/70 border-b border-border/60">
              {selectedProject.image && (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-xl glass-panel flex items-center justify-center text-foreground hover:text-accent transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full glass-panel text-xs font-medium text-accent capitalize">
                {selectedProject.category}
              </span>
            </div>

            <div className="p-5 md:p-6 space-y-4">
              <h3 className="text-lg md:text-xl font-bold text-foreground">
                {selectedProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 glass-pill rounded-lg text-foreground/90 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-border/60">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent text-accent-foreground rounded-xl text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-accent/20"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Live Site
                </a>
                {selectedProject.adminUrl && (
                  <a
                    href={selectedProject.adminUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 glass-pill text-foreground rounded-xl text-xs sm:text-sm font-medium hover:border-accent hover:text-accent transition-colors"
                  >
                    <Shield className="w-4 h-4 text-accent" />
                    Open Admin Portal
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </div>
  )
}
