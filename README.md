# Đỗ Quốc Trung — Portfolio

Website portfolio cá nhân xây dựng bằng **React (Vite)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** và **Lucide React**.

- **Live Demo:** https://doquoctrung.pages.dev
- **Repository:** https://github.com/DoQuocTrung06/doquoctrung
- **LinkedIn:** https://www.linkedin.com/in/doquoctrung

![Preview Portfolio — Đỗ Quốc Trung](docs/preview.jpg)

## Nội dung chính

- **Tổng quan:** Giới thiệu bản thân, định hướng **Backend / Software Engineer Intern**, GPA (`7.74 / 10`), chương trình **4+1 Thạc sĩ KHMT (TDTU)** và chứng chỉ **Aptis ESOL B2 (Reading C1, Listening C1)**.
- **Dự án trọng tâm:** Trình bày theo cấu trúc *Bài toán kỹ thuật → Đóng góp chính → Luồng kiến trúc → Ảnh sản phẩm thực tế*:
  - **Hệ thống Nhà hàng Lẩu À la carte** (`FastAPI · RabbitMQ Saga · PostgreSQL · Docker · Prometheus/Grafana`)
  - **Koin — Chi tiêu & Quỹ nhóm** (`Android/Java · Supabase · WebSocket · PostgreSQL FOR UPDATE`), kèm **mô phỏng tương tác tranh chấp số dư**
  - **Tối ưu hóa mạng MLP — UCI Dry Bean** (`Python · PyTorch · scikit-learn`)
- **Dự án mở rộng:** `Magic Whiteboard` (WebSocket, IAM), `N-Queens Solver` (Python, PySAT), `Cafe Management MVC` (ASP.NET MVC, C#).
- **Kỹ năng & Học vấn:** Tách rõ 2 mục độc lập — 6 nhóm kỹ năng song ngữ và thông tin đào tạo ĐH Tôn Đức Thắng / Aptis ESOL.
- **Kinh nghiệm vận hành:** Kichi-Kichi (Golden Gate Group) và Popeyes Vietnam (VFBS).
- **Liên hệ:** Mở thẳng **Gmail Web Compose**, sao chép nhanh Email / SĐT, GitHub, LinkedIn và tải CV PDF mới nhất.

## Tính năng nổi bật

- Song ngữ **Tiếng Việt / English** (lưu lựa chọn trong `localStorage`).
- **Floating Bottom Glass Dock** trên mobile (thao tác 1 chạm bằng ngón cái) và pill trượt đen carbon trên desktop.
- Trình xem ảnh **Lightbox** điều hướng mũi tên trái/phải và phím `←` / `→` / `Esc`.
- Xếp chồng ảnh tải sẵn (`loading="eager"`) giúp chuyển ảnh tức thì, không giật khung.
- Đồng bộ **URL hash** (`#projects`, `#skills`, `#experience`, `#contact`) giữ nguyên tab khi tải lại trang.
- Đầy đủ metadata **Open Graph** (`og:image` URL tuyệt đối) và favicon monogram **`QT`**.

## Cấu trúc thư mục

```text
docs/
└── preview.jpg
public/
├── apple-touch-icon.png
├── avatar.jpg
├── favicon.png
├── CV_Do_Quoc_Trung_Backend_Software_Engineer_Intern.pdf
└── projects/
    ├── hotpot/
    ├── koin/
    └── mlp/
src/
├── main.tsx
├── app/         (App.tsx, LanguageContext.tsx, styles.css)
├── layout/      (nav.config.ts, Header.tsx, MobileBottomDock.tsx, Footer.tsx)
├── features/    (hero, projects, skills, experience, contact)
└── shared/      (Motion.tsx, TiltCard.tsx, types.ts)
```

## Chạy local

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
```

## Deploy Cloudflare Pages

1. Đẩy source code lên nhánh `main` trên GitHub.
2. Vào **Cloudflare Dashboard → Build → Compute → Workers & Pages → Create application → Continue to Pages → Import an existing Git repository**.
3. Chọn repository và cấu hình:
   - **Framework preset:** `React (Vite)`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Nhấn **Save and Deploy** — mỗi lần push code mới lên `main`, Cloudflare Pages sẽ tự động build và deploy lại.
