import type { LocalizedText } from '../../shared/types'

export interface ExperienceItem {
  id: string
  company: string
  role: LocalizedText
  period: LocalizedText
  points: Record<'vi' | 'en', string[]>
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'kichi',
    company: 'Kichi-Kichi (Golden Gate Group)',
    role: {
      vi: 'Nhân viên vận hành (Part-time, Bậc S2)',
      en: 'Operations Staff (Part-time, Level S2)',
    },
    period: {
      vi: '06/2026 – Hiện tại',
      en: '06/2026 – Present',
    },
    points: {
      vi: [
        'Quan sát và phối hợp luồng order giữa Bếp và Phục vụ giờ cao điểm, xác định vòng đời đơn hàng và điểm nghẽn vận hành.',
        'Phỏng vấn quản lý và khảo sát quy trình tồn kho, hạn sử dụng (HSD), nhà cung cấp để đặc tả yêu cầu nghiệp vụ cho hệ thống Lẩu À la carte (SOA).',
      ],
      en: [
        'Observed and coordinated peak-hour order flows between kitchen and service teams to map order lifecycles and bottlenecks.',
        'Interviewed store management on inventory, expiry-date (HSD), and supplier workflows to elicit requirements for the Alacarte Hotpot SOA system.',
      ],
    },
  },
  {
    id: 'popeyes',
    company: 'Popeyes Vietnam (VFBS)',
    role: {
      vi: 'Nhân viên vận hành (Part-time, Bậc All-Pro)',
      en: 'Operations Staff (Part-time, All-Pro Level)',
    },
    period: {
      vi: '03/2025 – 06/2026',
      en: '03/2025 – 06/2026',
    },
    points: {
      vi: [
        'Hỗ trợ đối soát doanh thu cuối ngày đa kênh: POS, MoMo, Payoo, GrabFood, BeFood và ShopeeFood.',
        'Ghi nhận quy trình đặt hàng (PO), đối chiếu chênh lệch tồn kho và công cụ tự động hóa nội bộ để ứng dụng vào thiết kế cơ sở dữ liệu F&B.',
      ],
      en: [
        'Assisted with end-of-day revenue reconciliation across 6 channels: POS, MoMo, Payoo, GrabFood, BeFood, and ShopeeFood.',
        'Documented purchase-order (PO) workflows, inventory variance checks, and internal automation patterns for F&B database design.',
      ],
    },
  },
]
