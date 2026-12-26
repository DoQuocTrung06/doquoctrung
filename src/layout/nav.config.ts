import type { LocalizedText, SectionId } from '../shared/types'

export interface NavItem {
  id: SectionId
  label: LocalizedText
  mobileLabel: LocalizedText
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: { vi: 'Tổng quan', en: 'Overview' }, mobileLabel: { vi: 'Tổng quan', en: 'Home' } },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' }, mobileLabel: { vi: 'Dự án', en: 'Projects' } },
  { id: 'skills', label: { vi: 'Kỹ năng', en: 'Skills' }, mobileLabel: { vi: 'Kỹ năng', en: 'Skills' } },
  { id: 'experience', label: { vi: 'Kinh nghiệm', en: 'Experience' }, mobileLabel: { vi: 'Kinh nghiệm', en: 'Work' } },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' }, mobileLabel: { vi: 'Liên hệ', en: 'Contact' } },
]
