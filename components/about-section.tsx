import { PenTool, Code, Smartphone, Zap } from 'lucide-react'
import { aboutData, getShippedProjectsLabel, getTotalExperienceLabel } from '@/lib/portfolio-data'
import { GlassSpotlight } from '@/components/glass-spotlight'

const iconMap = {
  Code,
  Zap,
  Smartphone,
  PenTool,
}

interface AboutSectionProps {
  data?: typeof aboutData
}

export function AboutSection({ data = aboutData }: AboutSectionProps) {
  const highlights = [
    { label: 'Experience', value: getTotalExperienceLabel() },
    { label: 'Production Apps', value: getShippedProjectsLabel() },
    { label: 'Core Stack', value: 'Next.js · Node · SQL' },
  ]

  return (
    <div className="space-y-8 md:space-y-10">
      {/* About Me */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">About Me</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="glass-card rounded-xl px-4 py-3 flex flex-col justify-center"
            >
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.label}
              </span>
              <span className="text-sm md:text-base font-semibold text-foreground mt-0.5">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
          {data.description.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* What I'm Doing */}
      <div>
        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-5">What I'm Doing</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {data.services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]
            return (
              <GlassSpotlight
                key={index}
                className="glass-card rounded-2xl hover:-translate-y-0.5"
              >
                <div className="flex gap-3.5 md:gap-4 p-4 md:p-6">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl glass-pill flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-accent" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-semibold text-foreground mb-1.5">
                      {service.title}
                    </h4>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </GlassSpotlight>
            )
          })}
        </div>
      </div>
    </div>
  )
}
