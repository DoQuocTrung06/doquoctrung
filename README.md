# Đỗ Quốc Trung — Portfolio

Website portfolio cá nhân xây dựng bằng **React (Vite)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** và **Lucide React**.

- **Live Demo:** https://doquoctrung.pages.dev
- **Repository:** https://github.com/DoQuocTrung06/doquoctrung

## Tính năng chính

- Song ngữ **Tiếng Việt / English** (lưu lựa chọn trong `localStorage`).
- Trình xem ảnh **Lightbox** phóng to kèm điều hướng mũi tên trái/phải và phím `←` / `→` / `Esc`.
- Mô phỏng tương tác **PostgreSQL Concurrency** (`SELECT ... FOR UPDATE`) trong mục dự án Koin.
- Chuyển cảnh mượt và hiệu ứng **TiltCard 3D** theo phong cách Daylight Glass.
- Responsive trên desktop, tablet và mobile.

## Cấu trúc thư mục

```text
public/
├── avatar.jpg
├── favicon.svg
├── CV_Do_Quoc_Trung_Backend_Developer_Intern.pdf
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
