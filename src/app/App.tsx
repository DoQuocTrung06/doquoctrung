import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { LanguageProvider } from './LanguageContext'
import { Header } from '../layout/Header'
import { Footer } from '../layout/Footer'
import { HeroSection } from '../features/hero/HeroSection'
import { ProjectsSection } from '../features/projects/ProjectsSection'
import { SkillsSection } from '../features/skills/SkillsSection'
import { ExperienceSection } from '../features/experience/ExperienceSection'
import { ContactSection } from '../features/contact/ContactSection'
import { EASE_SMOOTH } from '../shared/Motion'
import type { SectionId } from '../shared/types'

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview')
  const [selectedProjectId, setSelectedProjectId] = useState<string>('hotpot')

  const handleSelectSection = (next: SectionId) => {
    setActiveSection(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenProjects = (projectId?: string) => {
    if (projectId) {
      setSelectedProjectId(projectId)
    }
    handleSelectSection('projects')
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'projects':
        return (
          <ProjectsSection
            selectedId={selectedProjectId}
            onSelectId={setSelectedProjectId}
          />
        )
      case 'skills':
        return <SkillsSection />
      case 'experience':
        return <ExperienceSection />
      case 'contact':
        return <ContactSection />
      case 'overview':
      default:
        return <HeroSection onOpenProjects={handleOpenProjects} />
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen flex flex-col relative">
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="ambient-orb-1" />
            <div className="ambient-orb-2" />
          </div>
          <Header activeSection={activeSection} onSelectSection={handleSelectSection} />
          <main className="flex-1 overflow-x-clip" style={{ perspective: 1400 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 18, scale: 0.985, rotateX: 2 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, y: -12, scale: 0.985, rotateX: -2 }}
                transition={{ duration: 0.36, ease: EASE_SMOOTH }}
                style={{ transformOrigin: '50% 20%' }}
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </MotionConfig>
  )
}
