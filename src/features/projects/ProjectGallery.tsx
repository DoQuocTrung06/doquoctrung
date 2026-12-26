import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLanguage } from '../../app/LanguageContext'
import { EASE_SMOOTH } from '../../shared/Motion'
import { TiltCard } from '../../shared/TiltCard'
import type { ProjectMediaItem } from '../../shared/types'

interface ProjectGalleryProps {
  items: ProjectMediaItem[]
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const { locale } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    setActiveIndex(0)
    setLightboxOpen(false)
  }, [items])

  useEffect(() => {
    if (!lightboxOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % items.length)
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxOpen, items.length])

  if (items.length === 0) return null

  const current = items[activeIndex] ?? items[0]
  const isMobileShot = current.aspect === 'mobile'
  const showPrev = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
  const showNext = () => setActiveIndex((prev) => (prev + 1) % items.length)

  return (
    <div className="mb-2 lg:mb-0">
      <div className="relative rounded-2xl bg-[#F5F5F7] border border-black/[0.06] overflow-hidden p-2.5 sm:p-4">
        <div
          className={`relative w-full ${
            isMobileShot ? 'h-[360px] sm:h-[400px]' : 'aspect-[16/10]'
          }`}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <TiltCard
                maxTilt={isMobileShot ? 5 : 3}
                className={
                  isMobileShot
                    ? 'max-h-full rounded-[24px] overflow-hidden border border-black/[0.1] bg-white shadow-[0_16px_40px_rgba(15,23,42,0.12)]'
                    : 'w-full h-full rounded-xl overflow-hidden border border-black/[0.08] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.08)]'
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="group relative flex items-center justify-center w-full h-full cursor-zoom-in focus:outline-none"
                  aria-label={locale === 'vi' ? 'Phóng to ảnh' : 'Zoom image'}
                >
                  <img
                    src={current.src}
                    alt={current.caption[locale]}
                    className={
                      isMobileShot
                        ? 'max-h-[360px] sm:max-h-[400px] w-auto object-contain block'
                        : 'w-full h-full object-contain block'
                    }
                  />
                </button>
              </TiltCard>
            </motion.div>
          </AnimatePresence>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous image'}
                className="absolute left-1.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur-xs border border-black/[0.1] text-[#1D1D1F] flex items-center justify-center hover:border-[#0F4C81] hover:text-[#0F4C81] transition-colors shadow-xs cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={locale === 'vi' ? 'Ảnh tiếp theo' : 'Next image'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur-xs border border-black/[0.1] text-[#1D1D1F] flex items-center justify-center hover:border-[#0F4C81] hover:text-[#0F4C81] transition-colors shadow-xs cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="mt-3 flex flex-col gap-2.5">
          <span className="font-mono text-[12.5px] text-[#6E6E73] leading-snug">
            {current.caption[locale]}
          </span>
          {items.length > 1 && (
            <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5">
              {items.map((item, idx) => {
                const active = idx === activeIndex
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative flex-1 min-w-[38px] max-w-[52px] rounded-lg overflow-hidden border transition-all cursor-pointer shrink-0 ${
                      active
                        ? 'border-[#0F4C81] ring-2 ring-[#0F4C81]/20 opacity-100'
                        : 'border-black/[0.1] opacity-60 hover:opacity-100'
                    }`}
                    aria-label={item.caption[locale]}
                  >
                    <img
                      src={item.src}
                      alt=""
                      className="h-8 w-full object-cover object-top block bg-white"
                    />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
                role="dialog"
                aria-modal="true"
              >
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        showPrev()
                      }}
                      aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous image'}
                      className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 backdrop-blur-md text-[#1D1D1F] border border-black/[0.1] flex items-center justify-center shadow-lg hover:bg-white hover:text-[#0F4C81] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        showNext()
                      }}
                      aria-label={locale === 'vi' ? 'Ảnh tiếp theo' : 'Next image'}
                      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 backdrop-blur-md text-[#1D1D1F] border border-black/[0.1] flex items-center justify-center shadow-lg hover:bg-white hover:text-[#0F4C81] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-5xl max-h-[90vh] flex flex-col items-center px-10 sm:px-14"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label={locale === 'vi' ? 'Đóng ảnh' : 'Close image'}
                    className="absolute -top-3 right-6 sm:right-10 z-10 w-10 h-10 rounded-full bg-white text-[#1D1D1F] border border-black/[0.1] flex items-center justify-center shadow-lg hover:text-[#0F4C81] cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <img
                    src={current.src}
                    alt={current.caption[locale]}
                    className="max-h-[82vh] max-w-full rounded-2xl bg-white shadow-2xl object-contain"
                  />
                  <div className="mt-3 flex items-center justify-center gap-3 text-[13.5px] font-mono text-white/90 text-center">
                    <span>{current.caption[locale]}</span>
                    {items.length > 1 && (
                      <span className="text-white/60 shrink-0">
                        {activeIndex + 1} / {items.length}
                      </span>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  )
}
