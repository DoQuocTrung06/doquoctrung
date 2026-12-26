import {
  CheckCircle2,
  Code2,
  Container,
  Cpu,
  Database,
  GraduationCap,
  Network,
} from 'lucide-react'
import { useLanguage } from '../../app/LanguageContext'
import { RevealBlock } from '../../shared/Motion'
import { TiltCard } from '../../shared/TiltCard'
import { EDUCATION_DATA, SKILL_GROUPS } from './skills.data'

function renderSkillIcon(id: string) {
  switch (id) {
    case 'languages':
      return <Code2 className="w-4 h-4" aria-hidden="true" />
    case 'architecture':
      return <Network className="w-4 h-4" aria-hidden="true" />
    case 'database':
      return <Database className="w-4 h-4" aria-hidden="true" />
    case 'infra':
      return <Container className="w-4 h-4" aria-hidden="true" />
    case 'analysis':
      return <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
    case 'ml':
    default:
      return <Cpu className="w-4 h-4" aria-hidden="true" />
  }
}

export function SkillsSection() {
  const { locale } = useLanguage()

  return (
    <section id="skills" className="py-7 lg:py-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <RevealBlock className="mb-5">
          <h2
            className="font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)' }}
          >
            {locale === 'vi' ? 'Kỹ năng và Học vấn' : 'Skills & Education'}
          </h2>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {SKILL_GROUPS.map((group, idx) => (
            <RevealBlock key={group.id} delay={idx * 0.04}>
              <TiltCard maxTilt={6.5} className="surface-card card-interactive p-5 sm:p-6">
                <div className="flex items-center gap-2.5 mb-3.5">
                  <span className="w-8 h-8 rounded-xl bg-[#0F4C81]/[0.08] text-[#0F4C81] flex items-center justify-center shrink-0">
                    {renderSkillIcon(group.id)}
                  </span>
                  <h3 className="text-[15.5px] font-semibold text-[#1D1D1F]">
                    {group.title[locale]}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items[locale].map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[12.5px] px-2.5 py-1 rounded-lg bg-[#F5F5F7] text-[#1D1D1F] border border-black/[0.06]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock>
          <TiltCard
            maxTilt={4}
            className="surface-card card-interactive p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#0F4C81]/[0.08] text-[#0F4C81] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-[18px] font-semibold text-[#1D1D1F]">
                    {EDUCATION_DATA.university[locale]}
                  </h3>
                </div>
                <span className="font-mono text-[12.5px] text-[#6E6E73]">
                  {EDUCATION_DATA.period}
                </span>
              </div>
              <p className="text-[14.5px] font-medium text-[#0F4C81] mb-3 pl-10">
                {EDUCATION_DATA.program[locale]}
              </p>
              <ul className="space-y-1.5 text-[15px] leading-[1.6] text-[#6E6E73] list-disc pl-5 marker:text-[#0F4C81]">
                {EDUCATION_DATA.points[locale].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="lg:pl-7 lg:border-l lg:border-black/[0.08] flex flex-col justify-center">
              <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#6E6E73] mb-1.5">
                {locale === 'vi' ? 'Chứng chỉ' : 'Certification'}
              </p>
              <div className="text-[17px] font-semibold text-[#1D1D1F] mb-1">
                {EDUCATION_DATA.certificate.name}
              </div>
              <div className="text-[15px] text-[#1D1D1F] mb-1.5">
                {EDUCATION_DATA.certificate.detail[locale]}
              </div>
              <div className="font-mono text-[12.5px] text-[#6E6E73]">
                {EDUCATION_DATA.certificate.date}
              </div>
            </div>
          </TiltCard>
        </RevealBlock>
      </div>
    </section>
  )
}
