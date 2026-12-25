import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../app/LanguageContext'
import type { FeaturedProject } from '../../shared/types'
import { ArchitectureFlow } from './ArchitectureFlow'
import { LockingSimulator } from './LockingSimulator'
import { ProjectGallery } from './ProjectGallery'

interface ProjectDetailPanelProps {
  project: FeaturedProject
}

export function ProjectDetailPanel({ project }: ProjectDetailPanelProps) {
  const { locale } = useLanguage()

  return (
    <article className="surface-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="font-mono text-[13px] text-[#6E6E73]">{project.period}</span>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0F4C81] hover:underline"
        >
          <span>{project.repoLabel}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <h3 className="text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#1D1D1F] leading-tight mb-2">
        {project.title[locale]}
      </h3>
      <p className="text-[15px] text-[#6E6E73] mb-6">{project.role[locale]}</p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {project.media && project.media.length > 0 && (
          <div className="lg:col-span-6">
            <ProjectGallery items={project.media} />
          </div>
        )}

        <div
          className={`${
            project.media && project.media.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
          } space-y-5`}
        >
          <div>
            <h4 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#6E6E73] mb-2">
              {locale === 'vi' ? 'Bài toán kỹ thuật' : 'Technical Problem'}
            </h4>
            <p className="text-[15.5px] leading-[1.65] text-[#1D1D1F]">
              {project.problem[locale]}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#6E6E73] mb-2">
              {locale === 'vi' ? 'Đóng góp chính' : 'Key Contributions'}
            </h4>
            <ul className="space-y-2 text-[15px] leading-[1.6] text-[#1D1D1F] list-disc pl-5 marker:text-[#0F4C81]">
              {project.contributions[locale].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[12.5px] px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-black/[0.06]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-black/[0.06]">
        <h4 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#6E6E73] mb-3">
          {locale === 'vi' ? 'Luồng kiến trúc' : 'Architecture Flow'}
        </h4>
        <ArchitectureFlow nodes={project.architecture} />
      </div>

      {project.hasSimulator && <LockingSimulator />}
    </article>
  )
}
