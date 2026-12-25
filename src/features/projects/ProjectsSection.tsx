import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../app/LanguageContext'
import { EASE_SMOOTH, RevealBlock } from '../../shared/Motion'
import { TiltCard } from '../../shared/TiltCard'
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from './projects.data'
import { ProjectDetailPanel } from './ProjectDetailPanel'

interface ProjectsSectionProps {
  selectedId?: string
  onSelectId?: (id: string) => void
}

export function ProjectsSection({
  selectedId: controlledId,
  onSelectId,
}: ProjectsSectionProps = {}) {
  const { locale } = useLanguage()
  const [internalId, setInternalId] = useState(FEATURED_PROJECTS[0].id)

  const activeId = controlledId ?? internalId
  const handleSelect = (id: string) => {
    setInternalId(id)
    onSelectId?.(id)
  }

  const selectedProject =
    FEATURED_PROJECTS.find((p) => p.id === activeId) ?? FEATURED_PROJECTS[0]

  return (
    <section id="projects" className="py-7 lg:py-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <RevealBlock className="mb-5">
          <h2
            className="font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)' }}
          >
            {locale === 'vi' ? 'Dự án trọng tâm' : 'Featured Projects'}
          </h2>
        </RevealBlock>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5"
          role="tablist"
          aria-label={locale === 'vi' ? 'Danh sách dự án' : 'Project selector'}
        >
          {FEATURED_PROJECTS.map((project) => {
            const active = project.id === selectedProject.id
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelect(project.id)}
                className={`relative text-left rounded-2xl px-5 py-4 transition-colors cursor-pointer border ${
                  active
                    ? 'border-[#0F4C81]/30 text-[#1D1D1F]'
                    : 'border-black/[0.06] bg-white/60 text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-project-card"
                    transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                    className="absolute inset-0 rounded-2xl bg-white shadow-sm border border-[#0F4C81]/25"
                  />
                )}
                <div className="relative z-10">
                  <div
                    className={`font-mono text-[12px] mb-1.5 ${
                      active ? 'text-[#0F4C81]' : 'text-[#6E6E73]'
                    }`}
                  >
                    {project.period}
                  </div>
                  <div className="text-[15.5px] font-semibold leading-snug">
                    {project.title[locale]}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE_SMOOTH }}
          >
            <ProjectDetailPanel project={selectedProject} />
          </motion.div>
        </AnimatePresence>

        <RevealBlock className="mt-8">
          <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
            {locale === 'vi' ? 'Dự án mở rộng' : 'Additional Projects'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ARCHIVE_PROJECTS.map((item) => (
              <TiltCard
                key={item.id}
                maxTilt={5}
                className="surface-card card-interactive p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="font-mono text-[12px] text-[#0F4C81] mb-2">
                    {item.domain[locale]}
                  </div>
                  <h4 className="text-[17px] font-semibold text-[#1D1D1F] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-[14.5px] text-[#6E6E73] leading-relaxed">
                    {item.summary[locale]}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11.5px] px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#1D1D1F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#0F4C81] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  )
}
