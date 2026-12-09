'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Briefcase, Award } from 'lucide-react'
import { resumeData } from '@/lib/portfolio-data'
import { GlassSpotlight } from '@/components/glass-spotlight'

interface ResumeSectionProps {
  data?: typeof resumeData
}

export function ResumeSection({ data = resumeData }: ResumeSectionProps) {
  const [skillsVisible, setSkillsVisible] = useState(false)

  useEffect(() => {
    const timer = requestAnimationFrame(() => setSkillsVisible(true))
    return () => cancelAnimationFrame(timer)
  }, [])

  return (
    <div className="space-y-8 md:space-y-10">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Resume</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-2" />
      </div>

      {/* Experience */}
      <div>
        <div className="flex items-center gap-2.5 md:gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center">
            <Briefcase className="w-4 h-4 md:w-5 md:h-5 text-accent" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-foreground">Experience</h3>
        </div>
        <div className="space-y-4">
          {data.experience.map((item, index) => (
            <div key={index} className="relative pl-6 md:pl-7 border-l border-border/70">
              <div className="absolute -left-[7px] top-5 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-accent/20" />
              <GlassSpotlight className="glass-card rounded-2xl">
                <div className="p-4 md:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-base md:text-lg font-semibold text-foreground">{item.title}</h4>
                    <span className="text-xs font-medium text-accent glass-pill px-2.5 py-1 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </GlassSpotlight>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <div className="flex items-center gap-2.5 md:gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center">
            <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-accent" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-foreground">Education</h3>
        </div>
        <div className="space-y-4">
          {data.education.map((item, index) => (
            <div key={index} className="relative pl-6 md:pl-7 border-l border-border/70">
              <div className="absolute -left-[7px] top-5 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-accent/20" />
              <GlassSpotlight className="glass-card rounded-2xl">
                <div className="p-4 md:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="text-base md:text-lg font-semibold text-foreground">{item.title}</h4>
                    <span className="text-xs font-medium text-accent glass-pill px-2.5 py-1 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  {item.institution && (
                    <p className="text-xs md:text-sm font-medium text-foreground/80 mb-2">
                      {item.institution}
                    </p>
                  )}
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </GlassSpotlight>
            </div>
          ))}
        </div>
      </div>

      {/* Courses & Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <div>
          <div className="flex items-center gap-2.5 md:gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center">
              <Award className="w-4 h-4 md:w-5 md:h-5 text-accent" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground">Courses & Certifications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.certifications.map((item, index) => (
              <GlassSpotlight key={index} className="glass-card rounded-2xl hover:-translate-y-0.5">
                <div className="p-4 md:p-5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-base md:text-lg font-semibold text-foreground">{item.title}</h4>
                    <span className="text-xs text-accent font-medium glass-pill px-2.5 py-0.5 rounded-full">
                      {item.issuer}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </GlassSpotlight>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      <div>
        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-5">My Skills</h3>
        <div className="glass-card rounded-2xl p-4 md:p-6 space-y-5">
          {data.skills.map((skill, index) => (
            <div key={index} className="group">
              <div className="flex justify-between mb-2 gap-3">
                <span className="text-xs md:text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                  {skill.name}
                </span>
                <span className="text-xs md:text-sm text-muted-foreground font-mono">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2.5 glass-pill rounded-full overflow-hidden p-[2px]">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: skillsVisible ? `${skill.level}%` : '0%',
                    background: 'linear-gradient(90deg, var(--accent), color-mix(in oklab, var(--accent) 75%, white))',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
