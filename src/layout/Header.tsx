import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownToLine, Briefcase, FolderKanban, Home, Layers, Mail } from 'lucide-react'
import { useLanguage } from '../app/LanguageContext'
import { EASE_SMOOTH } from '../shared/Motion'
import type { LocalizedText, SectionId } from '../shared/types'

interface NavItem {
  id: SectionId
  label: LocalizedText
  mobileLabel: LocalizedText
}

interface HeaderProps {
  activeSection: SectionId
  onSelectSection: (section: SectionId) => void
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: { vi: 'Tổng quan', en: 'Overview' }, mobileLabel: { vi: 'Tổng quan', en: 'Home' } },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' }, mobileLabel: { vi: 'Dự án', en: 'Projects' } },
  { id: 'skills', label: { vi: 'Kỹ năng', en: 'Skills' }, mobileLabel: { vi: 'Kỹ năng', en: 'Skills' } },
  { id: 'experience', label: { vi: 'Kinh nghiệm', en: 'Experience' }, mobileLabel: { vi: 'Kinh nghiệm', en: 'Work' } },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' }, mobileLabel: { vi: 'Liên hệ', en: 'Contact' } },
]

function renderNavIcon(id: SectionId) {
  switch (id) {
    case 'projects':
      return <FolderKanban className="w-4 h-4" aria-hidden="true" />
    case 'skills':
      return <Layers className="w-4 h-4" aria-hidden="true" />
    case 'experience':
      return <Briefcase className="w-4 h-4" aria-hidden="true" />
    case 'contact':
      return <Mail className="w-4 h-4" aria-hidden="true" />
    case 'overview':
    default:
      return <Home className="w-4 h-4" aria-hidden="true" />
  }
}

export function Header({ activeSection, onSelectSection }: HeaderProps) {
  const { locale, setLocale } = useLanguage()
  const navBtnRefs = useRef<Partial<Record<SectionId, HTMLButtonElement | null>>>({})
  const [pill, setPill] = useState<{ left: number; width: number }>({ left: 0, width: 0 })

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = navBtnRefs.current[activeSection]
      if (!btn) return
      setPill({ left: btn.offsetLeft, width: btn.offsetWidth })
    }
    updatePill()
    window.addEventListener('resize', updatePill)
    return () => window.removeEventListener('resize', updatePill)
  }, [activeSection, locale])

  const downloadLabel = locale === 'vi' ? 'Tải CV' : 'Resume'

  return (
    <>
      <header className="glass-bar sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectSection('overview')}
            className="font-semibold tracking-[-0.02em] text-[15px] text-[#1D1D1F] whitespace-nowrap cursor-pointer hover:text-[#0F4C81] transition-colors"
          >
            Đỗ Quốc Trung
          </button>

          <nav
            className="relative hidden md:flex items-center gap-0.5 bg-white/70 backdrop-blur-md border border-black/[0.08] p-1 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_16px_rgba(15,23,42,0.06)]"
            aria-label="Primary"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 bg-[#1D1D1F] rounded-full shadow-[0_4px_12px_rgba(15,23,42,0.18)]"
              style={{
                transform: `translateX(${pill.left}px)`,
                width: pill.width,
                opacity: pill.width > 0 ? 1 : 0,
                transition:
                  'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), width 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease',
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <motion.button
                  key={item.id}
                  ref={(el) => {
                    navBtnRefs.current[item.id] = el
                  }}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectSection(item.id)}
                  className={`relative z-10 px-3.5 py-1.5 text-[13.5px] font-medium transition-colors whitespace-nowrap rounded-full cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {item.label[locale]}
                </motion.button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-black/[0.05] border border-black/[0.06]"
              role="group"
              aria-label="Language"
            >
              {(['vi', 'en'] as const).map((lang) => {
                const selected = locale === lang
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLocale(lang)}
                    className={`relative px-2.5 py-1 text-[12px] font-semibold uppercase tracking-wide rounded-full transition-colors cursor-pointer ${
                      selected ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                        className="absolute inset-0 bg-white rounded-full shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{lang}</span>
                  </button>
                )
              })}
            </div>

            <a
              href="/CV_Do_Quoc_Trung_Backend_Developer_Intern.pdf"
              download
              className="btn-glass-dark inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{downloadLabel}</span>
            </a>
          </div>
        </div>
      </header>

      <nav
        className="md:hidden fixed bottom-3 left-2 right-2 z-50 mx-auto max-w-md rounded-full bg-white/85 backdrop-blur-xl border border-black/[0.08] p-1 shadow-[0_12px_32px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]"
        aria-label="Mobile"
        style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-5 gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 px-0.5 rounded-full text-[10px] tracking-[-0.01em] font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#6E6E73]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                    className="absolute inset-0 bg-[#1D1D1F] rounded-full shadow-[0_4px_12px_rgba(15,23,42,0.2)]"
                  />
                )}
                <span className="relative z-10">{renderNavIcon(item.id)}</span>
                <span className="relative z-10 whitespace-nowrap leading-none">
                  {item.mobileLabel[locale]}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
