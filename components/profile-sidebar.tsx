'use client'

import { useState } from 'react'
import { Mail, Phone, Briefcase, MapPin, Check, Copy } from 'lucide-react'
import { profileData, getTotalExperienceLabel } from '@/lib/portfolio-data'

interface ProfileSidebarProps {
  data?: typeof profileData
}

export function ProfileSidebar({ data = profileData }: ProfileSidebarProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const experienceLabel = getTotalExperienceLabel()

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1800)
  }

  return (
    <aside className="w-full lg:w-80 glass-panel rounded-2xl p-4 md:p-6 lg:sticky lg:top-8 h-fit">
      {/* Profile Image */}
      <div className="flex flex-col items-center text-center">
        <div className="relative w-24 h-24 md:w-32 md:h-32 mb-4 md:mb-5 group">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/35 via-accent/10 to-transparent animate-pulse-slow" />
          <div className="absolute inset-[2px] rounded-3xl bg-secondary/80 overflow-hidden ring-1 ring-white/10">
            <img
              src={data.avatar || '/placeholder.svg'}
              alt={data.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        <h1 className="text-xl md:text-2xl font-bold text-foreground mb-1.5 tracking-tight">
          {data.name}
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground glass-pill px-3.5 md:px-4 py-1 rounded-full">
          {data.title}
        </p>
      </div>

      {/* Divider */}
      <div className="h-px bg-border/60 my-5" />

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
        <div className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-secondary/50 transition-colors">
          <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors">
            <Mail className="w-4 h-4 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">Email</p>
            <a
              href={`mailto:${data.email}`}
              className="text-xs sm:text-sm text-foreground hover:text-accent transition-colors break-all block"
            >
              {data.email}
            </a>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(data.email, 'email')}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer flex-shrink-0"
            aria-label="Copy email"
            title="Copy email"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-secondary/50 transition-colors">
          <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors">
            <Phone className="w-4 h-4 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">Phone</p>
            <a
              href={data.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm text-foreground hover:text-accent transition-colors block"
            >
              {data.phone}
            </a>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(data.phone, 'phone')}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer flex-shrink-0"
            aria-label="Copy phone number"
            title="Copy phone number"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-secondary/50 transition-colors">
          <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors">
            <Briefcase className="w-4 h-4 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">Experience</p>
            <p className="text-xs sm:text-sm text-foreground">{experienceLabel}</p>
          </div>
        </div>

        <div className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-secondary/50 transition-colors">
          <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors">
            <MapPin className="w-4 h-4 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">Location</p>
            <p className="text-xs sm:text-sm text-foreground leading-snug">{data.location}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
