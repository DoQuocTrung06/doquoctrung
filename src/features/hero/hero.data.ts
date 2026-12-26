import type { LocalizedText } from '../../shared/types'

export interface HeroMetric {
  label: LocalizedText
  value: LocalizedText
}

export const HERO_DATA = {
  role: 'Software Engineering',
  location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' } as LocalizedText,
  name: 'Đỗ Quốc Trung',
  summary: {
    vi: 'Sinh viên năm 3 Kỹ thuật Phần mềm (ĐH Tôn Đức Thắng), học song song chương trình 4+1 Thạc sĩ Khoa học Máy tính. Làm việc với kiến trúc Microservices, FastAPI, PostgreSQL, Docker; có kinh nghiệm phân tích nghiệp vụ và debug luồng API – Database cho hệ thống F&B. Hướng tới vị trí Backend / Software Engineer Intern để đóng góp vào sản phẩm thực tế và phát triển dài hạn theo hướng kỹ thuật hệ thống và xử lý dữ liệu.',
    en: 'Third-year Software Engineering student at Ton Duc Thang University, concurrently enrolled in the 4+1 Computer Science Master’s track. Experienced with Microservices, FastAPI, PostgreSQL, Docker, business analysis, and API–Database debugging for F&B systems. Seeking a Backend or Software Engineer Intern role to contribute to production systems and grow toward Systems and Data Engineering.',
  } as LocalizedText,
  ctaProjects: { vi: 'Xem dự án', en: 'View Projects' } as LocalizedText,
  ctaGithub: 'GitHub',
  metrics: [
    {
      label: { vi: 'GPA tích lũy', en: 'Cumulative GPA' },
      value: { vi: '7.74 / 10 (Vượt tiến độ)', en: '7.74 / 10 (Ahead of schedule)' },
    },
    {
      label: { vi: 'Học vấn', en: 'Education' },
      value: { vi: 'ĐH Tôn Đức Thắng · 4+1 Thạc sĩ KHMT', en: 'TDTU · 4+1 CS Master’s Track' },
    },
    {
      label: { vi: 'Tiếng Anh', en: 'English' },
      value: { vi: 'Aptis ESOL B2 (Reading C1, Listening C1)', en: 'Aptis ESOL B2 (Reading C1, Listening C1)' },
    },
  ] as HeroMetric[],
}
