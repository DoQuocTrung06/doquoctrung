# Portfolio — Đỗ Quốc Trung

Website portfolio kỹ thuật xây dựng bằng **React (Vite)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** và **Lucide React**.

## Cấu trúc thư mục

```text
src/
├── app/         (App.tsx, LanguageContext.tsx, styles.css)
├── layout/      (Header.tsx, Footer.tsx)
├── features/    (hero, projects, skills, experience, contact)
└── shared/      (Motion.tsx, types.ts)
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

1. Đẩy source code lên repository GitHub.
2. Vào **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Chọn repository và cấu hình:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Nhấn **Deploy** để nhận domain miễn phí `*.pages.dev`.
