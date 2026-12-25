import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { useLanguage } from '../app/LanguageContext'
import { EASE_SMOOTH } from '../shared/Motion'
import type { LocalizedText, SectionId } from '../shared/types'

interface NavItem {
  id: SectionId
  label: LocalizedText
}

interface HeaderProps {
  activeSection: SectionId
  onSelectSection: (section: SectionId) => void
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: { vi: 'Tổng quan', en: 'Overview' } },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' } },
  { id: 'skills', label: { vi: 'Kỹ năng', en: 'Skills' } },
  { id: 'experience', label: { vi: 'Kinh nghiệm', en: 'Experience' } },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' } },
]

export function Header({ activeSection, onSelectSection }: HeaderProps) {
  const { locale, setLocale } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)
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

  const handleNavClick = (id: SectionId) => {
    onSelectSection(id)
    setMobileOpen(false)
  }

  return (
    <header className="glass-bar sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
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
                onClick={() => handleNavClick(item.id)}
                className={`relative z-10 px-3.5 py-1.5 text-[13.5px] font-medium transition-colors whitespace-nowrap rounded-full cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {item.label[locale]}
              </motion.button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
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
            className="btn-glass-dark hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{downloadLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/[0.08] bg-white text-[#1D1D1F]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: EASE_SMOOTH }}
            className="md:hidden overflow-hidden border-t border-black/[0.06] bg-[#F5F5F7]/95"
            aria-label="Mobile"
          >
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2.5 rounded-xl text-[15px] font-medium cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#1D1D1F] text-white'
                      : 'text-[#1D1D1F]'
                  }`}
                >
                  {item.label[locale]}
                </button>
              ))}
              <a
                href="/CV_Do_Quoc_Trung_Backend_Developer_Intern.pdf"
                download
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D1D1F] text-white text-[14px] font-medium"
              >
                <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                <span>{downloadLabel}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
