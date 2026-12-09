'use client'

import { useState } from 'react'
import { User, FileText, FolderKanban, Mail } from 'lucide-react'
import { ProfileSidebar } from '@/components/profile-sidebar'
import { AboutSection } from '@/components/about-section'
import { ResumeSection } from '@/components/resume-section'
import { PortfolioSection } from '@/components/portfolio-section'
import { ContactSection } from '@/components/contact-section-new'
import { ThemeToggle } from '@/components/theme-toggle'
import {
  profileData,
  aboutData,
  resumeData,
  portfolioData,
  contactData,
} from '@/lib/portfolio-data'

const navItems = [
  { id: 'about', label: 'About', icon: User },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'portfolio', label: 'Portfolio', icon: FolderKanban },
  { id: 'contact', label: 'Contact', icon: Mail },
] as const

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')

  return (
    <div className="relative min-h-screen bg-background p-3 sm:p-4 md:p-6 lg:p-10 overflow-x-clip">
      {/* Subtle Ambient Backdrop for Glass Refraction */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-25 dark:opacity-20 animate-float-slow"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 -right-32 h-[26rem] w-[26rem] rounded-full blur-3xl opacity-20 dark:opacity-15 animate-float-slow"
          style={{
            background: 'radial-gradient(circle, oklch(0.65 0.16 200) 0%, transparent 70%)',
            animationDelay: '-7s',
          }}
        />
        <div
          className="absolute -bottom-36 left-1/3 h-[24rem] w-[24rem] rounded-full blur-3xl opacity-15 dark:opacity-15"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={profileData.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-40 w-12 h-12 md:w-13 md:h-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/35 ring-1 ring-white/25 hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
          <ProfileSidebar data={profileData} />

          {/* Main Content */}
          <main className="flex-1 glass-panel rounded-2xl overflow-hidden">
            {/* Navigation */}
            <nav className="flex items-center gap-1.5 sm:gap-2 p-3 sm:p-4 md:px-6 border-b border-border/60 overflow-x-auto scrollbar-hide bg-background/20">
              {navItems.map(({ id, label, icon: Icon }) => {
                const isActive = activeSection === id
                return (
                  <button
                    key={id}
                    onClick={() => setActiveSection(id)}
                    className={`group relative flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-accent-foreground bg-accent shadow-md shadow-accent/25'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/70'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 ${
                        isActive ? 'scale-105' : 'group-hover:scale-105'
                      }`}
                    />
                    <span>{label}</span>
                  </button>
                )
              })}
            </nav>

            <div key={activeSection} className="p-4 sm:p-5 md:p-6 lg:p-8 animate-section-enter">
              {activeSection === 'about' && <AboutSection data={aboutData} />}
              {activeSection === 'resume' && <ResumeSection data={resumeData} />}
              {activeSection === 'portfolio' && <PortfolioSection data={portfolioData} />}
              {activeSection === 'contact' && <ContactSection data={contactData} />}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
