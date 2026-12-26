import type { LocalizedText } from '../../shared/types'

export interface SkillGroup {
  id: string
  title: LocalizedText
  items: Record<'vi' | 'en', string[]>
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: { vi: 'Ngôn ngữ', en: 'Languages' },
    items: {
      vi: ['Python (FastAPI – cơ bản)', 'SQL', 'Java (Android – làm quen)'],
      en: ['Python (FastAPI – Basic)', 'SQL', 'Java (Android – Familiar)'],
    },
  },
  {
    id: 'architecture',
    title: { vi: 'Kiến trúc và API', en: 'Architecture & API' },
    items: {
      vi: ['Microservices', 'SOA', 'RESTful API', 'WebSocket', 'Webhook', 'RabbitMQ Saga', 'RBAC'],
      en: ['Microservices', 'SOA', 'RESTful API', 'WebSocket', 'Webhook', 'RabbitMQ Saga', 'RBAC'],
    },
  },
  {
    id: 'database',
    title: { vi: 'Cơ sở dữ liệu', en: 'Databases' },
    items: {
      vi: ['PostgreSQL (Supabase)', 'MySQL', 'Idempotency', 'Pessimistic Locking'],
      en: ['PostgreSQL (Supabase)', 'MySQL', 'Idempotency', 'Pessimistic Locking'],
    },
  },
  {
    id: 'infra',
    title: { vi: 'DevOps và Công cụ', en: 'DevOps & Tools' },
    items: {
      vi: ['Docker', 'Docker Compose', 'Git', 'Postman', 'Prometheus', 'Grafana'],
      en: ['Docker', 'Docker Compose', 'Git', 'Postman', 'Prometheus', 'Grafana'],
    },
  },
  {
    id: 'analysis',
    title: { vi: 'Phân tích và Kiểm thử', en: 'Analysis & Testing' },
    items: {
      vi: ['Phân tích nghiệp vụ (BA)', 'UML', 'Sequence Diagram', 'Debug API – DB'],
      en: ['Business Analysis (BA)', 'UML', 'Sequence Diagram', 'API – DB Debugging'],
    },
  },
  {
    id: 'ml',
    title: { vi: 'Học máy', en: 'Machine Learning' },
    items: {
      vi: ['PyTorch (cơ bản)', 'scikit-learn', 'MLP'],
      en: ['PyTorch (Basic)', 'scikit-learn', 'MLP'],
    },
  },
]

export const EDUCATION_DATA = {
  university: {
    vi: 'Trường Đại học Tôn Đức Thắng',
    en: 'Ton Duc Thang University',
  } as LocalizedText,
  program: {
    vi: 'Kỹ thuật Phần mềm (Chương trình Chất lượng cao)',
    en: 'Software Engineering (High-Quality Program)',
  } as LocalizedText,
  period: '2024 – 2028',
  points: {
    vi: [
      'Học song song chương trình tích hợp 4+1 Thạc sĩ Khoa học Máy tính (2026 – dự kiến 2029).',
      'GPA tích lũy: 7.74 / 10 (Vượt tiến độ).',
      'Môn học tiêu biểu: Kiến trúc hướng dịch vụ (SOA), Công nghệ phần mềm, Phân tích thiết kế hệ thống, Cơ sở dữ liệu, Trí tuệ nhân tạo và Học máy.',
    ],
    en: [
      'Enrolled concurrently in the 4+1 Integrated Master of Computer Science track (2026 – expected 2029).',
      'Cumulative GPA: 7.74 / 10 (ahead of schedule).',
      'Relevant coursework: SOA, Software Engineering, Systems Analysis & Design, Databases, AI and Machine Learning.',
    ],
  },
  certificate: {
    name: 'Aptis ESOL — British Council',
    detail: {
      vi: 'Overall B2 (159/200; Reading C1, Listening C1)',
      en: 'Overall B2 (159/200; Reading C1, Listening C1)',
    } as LocalizedText,
    date: '11/2024',
  },
}
