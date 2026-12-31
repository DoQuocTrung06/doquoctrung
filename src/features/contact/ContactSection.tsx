import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, Check, Copy, FolderGit2, Mail, Phone } from 'lucide-react'
import { useLanguage } from '../../app/LanguageContext'
import { TiltCard } from '../../shared/TiltCard'
import { CONTACT_DATA } from './contact.data'

export function ContactSection() {
  const { locale } = useLanguage()
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2000)
    } catch {
      setCopiedField(null)
    }
  }

  return (
    <section className="hero-reflection py-7 lg:py-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-5 surface-card p-6 sm:p-7 flex flex-col items-center justify-center text-center min-h-[260px]">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[12.5px] font-medium text-emerald-800 bg-emerald-600/10 px-3 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
                <span>
                  {locale === 'vi' ? 'Sẵn sàng thực tập' : 'Open for Internship'}
                </span>
              </div>

              <h2
                className="font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
              >
                {locale === 'vi' ? 'Liên hệ' : 'Get in Touch'}
              </h2>

              <p className="text-[16.5px] text-[#6E6E73] leading-relaxed">
                {locale === 'vi'
                  ? 'Software Engineering · TP. Hồ Chí Minh'
                  : 'Software Engineering · Ho Chi Minh City'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-8">
              <a
                href={CONTACT_DATA.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass-dark inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14.5px] font-medium"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{locale === 'vi' ? 'Gửi Email' : 'Send Email'}</span>
              </a>
              <a
                href={CONTACT_DATA.resumeUrl}
                download
                className="btn-glass-light inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14.5px] font-medium"
              >
                <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                <span>{locale === 'vi' ? 'Tải CV' : 'Resume'}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <TiltCard maxTilt={6} className="surface-card card-interactive p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4">
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#0F4C81]/[0.08] text-[#0F4C81] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[12px] uppercase tracking-wider text-[#6E6E73] mb-0.5">
                    Email
                  </div>
                  <div className="text-[15.5px] sm:text-[17px] font-semibold text-[#1D1D1F] break-all sm:break-normal sm:truncate">
                    {CONTACT_DATA.email}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_DATA.email)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F5F5F7] border border-black/[0.08] text-[13px] font-medium text-[#1D1D1F] hover:border-[#0F4C81] transition-colors cursor-pointer"
                  aria-label={locale === 'vi' ? 'Sao chép email' : 'Copy email'}
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>{locale === 'vi' ? 'Đã chép' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6E6E73]" aria-hidden="true" />
                      <span>{locale === 'vi' ? 'Sao chép' : 'Copy'}</span>
                    </>
                  )}
                </button>
                <a
                  href={CONTACT_DATA.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-black/[0.1] text-[#1D1D1F] hover:border-[#0F4C81] hover:text-[#0F4C81] transition-colors"
                  aria-label={locale === 'vi' ? 'Mở soạn thư Gmail' : 'Open Gmail compose'}
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </TiltCard>

            <TiltCard maxTilt={6} className="surface-card card-interactive p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4">
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#0F4C81]/[0.08] text-[#0F4C81] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[12px] uppercase tracking-wider text-[#6E6E73] mb-0.5">
                    {locale === 'vi' ? 'Điện thoại' : 'Phone'}
                  </div>
                  <div className="font-mono text-[16px] sm:text-[17px] font-semibold text-[#1D1D1F]">
                    {CONTACT_DATA.phone}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy('phone', CONTACT_DATA.phone)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F5F5F7] border border-black/[0.08] text-[13px] font-medium text-[#1D1D1F] hover:border-[#0F4C81] transition-colors cursor-pointer"
                  aria-label={locale === 'vi' ? 'Sao chép số điện thoại' : 'Copy phone number'}
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>{locale === 'vi' ? 'Đã chép' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6E6E73]" aria-hidden="true" />
                      <span>{locale === 'vi' ? 'Sao chép' : 'Copy'}</span>
                    </>
                  )}
                </button>
                <a
                  href={`tel:${CONTACT_DATA.phone}`}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-black/[0.1] text-[#1D1D1F] hover:border-[#0F4C81] hover:text-[#0F4C81] transition-colors"
                  aria-label={locale === 'vi' ? 'Gọi điện' : 'Call'}
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </TiltCard>

            <TiltCard maxTilt={6} className="surface-card card-interactive p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4">
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#0F4C81]/[0.08] text-[#0F4C81] flex items-center justify-center shrink-0">
                  <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[12px] uppercase tracking-wider text-[#6E6E73] mb-0.5">
                    GitHub
                  </div>
                  <div className="font-mono text-[14.5px] sm:text-[16.5px] font-semibold text-[#1D1D1F] break-all sm:break-normal sm:truncate">
                    {CONTACT_DATA.githubHandle}
                  </div>
                </div>
              </div>
              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass-dark inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium self-end sm:self-auto shrink-0"
              >
                <span>{locale === 'vi' ? 'Mở' : 'Open'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </TiltCard>

            <TiltCard maxTilt={6} className="surface-card card-interactive p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4">
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#0F4C81]/[0.08] text-[#0F4C81] flex items-center justify-center shrink-0">
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[12px] uppercase tracking-wider text-[#6E6E73] mb-0.5">
                    LinkedIn
                  </div>
                  <div className="font-mono text-[14.5px] sm:text-[16.5px] font-semibold text-[#1D1D1F] break-all sm:break-normal sm:truncate">
                    {CONTACT_DATA.linkedinHandle}
                  </div>
                </div>
              </div>
              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass-dark inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium self-end sm:self-auto shrink-0"
              >
                <span>{locale === 'vi' ? 'Mở' : 'Open'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}
