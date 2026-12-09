'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Copy, Check, ExternalLink } from 'lucide-react'
import { contactData } from '@/lib/portfolio-data'
import { GlassSpotlight } from '@/components/glass-spotlight'

interface ContactSectionProps {
  data?: typeof contactData
}

export function ContactSection({ data = contactData }: ContactSectionProps) {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null)

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value)
    setCopied(field)
    setTimeout(() => setCopied(null), 1800)
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Contact</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-2" />
      </div>

      {/* Glass-Framed Map */}
      <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden glass-card">
        <iframe
          src={data.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map - Dhako Road, Street 17, Chakwal"
        />
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(data.location)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-panel text-xs font-medium text-foreground hover:text-accent transition-colors"
        >
          <MapPin className="w-3.5 h-3.5 text-accent" />
          <span>Open in Maps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <GlassSpotlight className="glass-card rounded-2xl group">
          <div className="flex items-center gap-3.5 p-4 md:p-5">
            <div className="w-11 h-11 md:w-12 md:h-12 glass-pill rounded-xl flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors">
              <Mail className="w-5 h-5 text-accent" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xs font-medium text-muted-foreground mb-0.5">Email</h3>
              <a
                href={`mailto:${data.email}`}
                className="text-sm text-foreground hover:text-accent transition-colors font-medium truncate block"
              >
                {data.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(data.email, 'email')}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer"
              aria-label="Copy email"
              title="Copy email"
            >
              {copied === 'email' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </GlassSpotlight>

        <GlassSpotlight className="glass-card rounded-2xl group">
          <div className="flex items-center gap-3.5 p-4 md:p-5">
            <div className="w-11 h-11 md:w-12 md:h-12 glass-pill rounded-xl flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors">
              <Phone className="w-5 h-5 text-accent" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xs font-medium text-muted-foreground mb-0.5">Phone / WhatsApp</h3>
              <a
                href={data.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground hover:text-accent transition-colors font-medium block truncate"
              >
                {data.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(data.phone, 'phone')}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer"
              aria-label="Copy phone"
              title="Copy phone"
            >
              {copied === 'phone' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </GlassSpotlight>

        <GlassSpotlight className="glass-card rounded-2xl group">
          <div className="flex items-center gap-3.5 p-4 md:p-5">
            <div className="w-11 h-11 md:w-12 md:h-12 glass-pill rounded-xl flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs font-medium text-muted-foreground mb-0.5">Location</h3>
              <p className="text-sm text-foreground font-medium leading-snug">{data.location}</p>
            </div>
          </div>
        </GlassSpotlight>
      </div>
    </div>
  )
}
