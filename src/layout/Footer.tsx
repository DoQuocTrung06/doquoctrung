import { useLanguage } from '../app/LanguageContext'

export function Footer() {
  const { locale } = useLanguage()

  return (
    <footer className="border-t border-black/[0.08] bg-[#ECEEF1]/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-7 pb-24 md:pb-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] text-[#6E6E73]">
        <div className="inline-flex items-center gap-2.5">
          <img
            src="/favicon.png"
            alt=""
            className="w-5 h-5 rounded-[5px] object-contain shrink-0"
          />
          <span>© 2026 Đỗ Quốc Trung</span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/DoQuocTrung06"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1D1D1F] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/doquoctrung"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1D1D1F] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=doquoctrung2k@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1D1D1F] transition-colors"
          >
            Email
          </a>
          <a
            href="/CV_Do_Quoc_Trung_Backend_Software_Engineer_Intern.pdf"
            download
            className="hover:text-[#1D1D1F] transition-colors"
          >
            {locale === 'vi' ? 'CV' : 'Resume'}
          </a>
        </div>
      </div>
    </footer>
  )
}
