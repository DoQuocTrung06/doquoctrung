import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../app/LanguageContext'
import { EASE_SMOOTH } from '../../shared/Motion'
import { TiltCard } from '../../shared/TiltCard'
import { FEATURED_PROJECTS } from '../projects/projects.data'
import { HERO_DATA } from './hero.data'

interface HeroSectionProps {
  onOpenProjects: (projectId?: string) => void
}

export function HeroSection({ onOpenProjects }: HeroSectionProps) {
  const { locale } = useLanguage()

  return (
    <section className="hero-reflection relative py-7 lg:py-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="lg:col-span-9 surface-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-[12.5px] font-medium tracking-wide uppercase text-[#0F4C81] mb-4">
                {HERO_DATA.role} · {HERO_DATA.location[locale]}
              </p>

              <h1
                className="font-bold tracking-[-0.03em] leading-[1.08] text-[#1D1D1F] mb-4"
                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.4rem)' }}
              >
                {HERO_DATA.name}
              </h1>

              <p className="text-[16.5px] sm:text-[17px] leading-[1.6] text-[#6E6E73] max-w-2xl mb-6">
                {HERO_DATA.summary[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenProjects()}
                className="btn-glass-dark inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14.5px] font-medium cursor-pointer"
              >
                <span>{HERO_DATA.ctaProjects[locale]}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="https://github.com/DoQuocTrung06"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass-light inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-[14.5px] font-medium"
              >
                <span>{HERO_DATA.ctaGithub}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_SMOOTH }}
            className="lg:col-span-3"
          >
            <TiltCard
              maxTilt={8}
              className="max-w-[240px] mx-auto lg:max-w-none rounded-[20px] overflow-hidden border border-black/[0.08] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
            >
              <img
                src="/avatar.jpg"
                alt="Đỗ Quốc Trung"
                className="w-full h-full aspect-[3/4] lg:aspect-auto object-cover object-top block"
              />
            </TiltCard>
          </motion.div>

          {HERO_DATA.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label.en}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.05, ease: EASE_SMOOTH }}
              className="lg:col-span-4"
            >
              <TiltCard maxTilt={7} className="surface-card card-interactive p-5 flex flex-col gap-2">
                <div className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#0F4C81]">
                  {metric.label[locale]}
                </div>
                <div className="text-[15.5px] font-semibold text-[#1D1D1F] leading-snug">
                  {metric.value[locale]}
                </div>
              </TiltCard>
            </motion.div>
          ))}

          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.05, ease: EASE_SMOOTH }}
              className="lg:col-span-4"
            >
              <TiltCard maxTilt={6.5} className="surface-card card-interactive overflow-hidden">
                <button
                  type="button"
                  onClick={() => onOpenProjects(project.id)}
                  className="group w-full h-full p-5 text-left flex flex-col justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="font-mono text-[12px] text-[#6E6E73]">
                      {project.period}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#6E6E73] group-hover:text-[#0F4C81] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-[15.5px] font-semibold text-[#1D1D1F] leading-snug">
                    {project.title[locale]}
                  </div>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
