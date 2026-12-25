export type Locale = 'vi' | 'en'

export type SectionId = 'overview' | 'projects' | 'skills' | 'experience' | 'contact'

export type LocalizedText = Record<Locale, string>

export interface ProjectMediaItem {
  src: string
  caption: LocalizedText
  aspect?: 'mobile' | 'wide'
}

export interface FeaturedProject {
  id: string
  code: string
  title: LocalizedText
  category: LocalizedText
  period: string
  role: LocalizedText
  repoUrl: string
  repoLabel: string
  problem: LocalizedText
  architecture: string[]
  contributions: Record<Locale, string[]>
  stack: string[]
  media?: ProjectMediaItem[]
  hasSimulator?: boolean
}

export interface ArchiveProject {
  id: string
  title: string
  domain: LocalizedText
  summary: LocalizedText
  note?: LocalizedText
  stack: string[]
  repoUrl: string
}
