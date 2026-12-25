import { useLanguage } from '../../app/LanguageContext'
import { RevealBlock } from '../../shared/Motion'
import { TiltCard } from '../../shared/TiltCard'
import { EXPERIENCE_ITEMS } from './experience.data'

export function ExperienceSection() {
  const { locale } = useLanguage()

  return (
    <section id="experience" className="py-7 lg:py-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <RevealBlock className="mb-5">
          <h2
            className="font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)' }}
          >
            {locale === 'vi' ? 'Kinh nghiệm vận hành' : 'Domain Experience'}
          </h2>
        </RevealBlock>

        <div className="relative pl-8 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-black/[0.12]">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.06} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 sm:-left-10 top-8 w-4 h-4 rounded-full bg-[#F5F5F7] border-[2.5px] border-[#0F4C81]"
              />
              <TiltCard maxTilt={5} className="surface-card card-interactive p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="text-[20px] font-semibold text-[#1D1D1F]">
                    {item.company}
                  </h3>
                  <span className="font-mono text-[13px] text-[#6E6E73]">
                    {item.period[locale]}
                  </span>
                </div>
                <p className="text-[15px] font-medium text-[#0F4C81] mb-4">
                  {item.role[locale]}
                </p>
                <ul className="space-y-2.5 text-[16px] leading-[1.65] text-[#6E6E73] list-disc pl-5 marker:text-[#0F4C81]">
                  {item.points[locale].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </TiltCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  )
}
