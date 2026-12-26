import { motion } from 'framer-motion'
import { Briefcase, FolderKanban, Home, Layers, Mail } from 'lucide-react'
import { useLanguage } from '../app/LanguageContext'
import { EASE_SMOOTH } from '../shared/Motion'
import type { SectionId } from '../shared/types'
import { NAV_ITEMS } from './nav.config'

interface MobileBottomDockProps {
  activeSection: SectionId
  onSelectSection: (section: SectionId) => void
}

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

export function MobileBottomDock({ activeSection, onSelectSection }: MobileBottomDockProps) {
  const { locale } = useLanguage()

  return (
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
  )
}
