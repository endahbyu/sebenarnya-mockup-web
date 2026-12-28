# Sebenarnya.my: portal

Portal web dibina dengan Next.js (App Router, TypeScript) dan dieksport sebagai laman statik.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statik di out/
```

- `app/(ms)/` dan `app/en/`: alamat halaman Bahasa Melayu (`/`) dan Inggeris (`/en/`). Isi kedua-duanya dari `components/pages/`
- `app/globals.css`: token warna ikut nama variable Figma
- Teks dua bahasa: `t("Melayu", "English")` dalam komponen (`lib/useLang.tsx`). Artikel dan Tentang Kami: `lib/article-content.en.js` dan `lib/about-content.en.js`
- `components/`: komponen laman utama, daripada Figma (Portal, "opt 2")
- `components/about/`: halaman Tentang Kami (`/about-us/`) dan kod animasinya. Teks di `lib/about-content.js`
- `components/claim/`: borang "Salur Kepada Kami" (demo, `sendReport` belum menghantar apa-apa)
- `components/aifa/`: chatbot Tanya AIFA (mencari artikel ikut kata kunci, tanpa AI sebenar)
- `components/article/`: senarai artikel (`/article/`) dan halaman artikel (`/article/<slug>/`). Teks di `lib/article-content.js`
- `components/ui/` dan `app/ui.css`: komponen dan token bersama dua halaman itu, di bawah `.ui-scope`.
  Kedua-dua halaman dan pustaka UI dipindahkan dari dm3f/sebenarnya.my
- `lib/content.ts`: kandungan laman utama; `slug` menautkan setiap kad ke halaman artikelnya
- `scripts/images.mjs`: menjana saiz WebP ke `public/_img/` sebelum setiap `dev` dan `build`
- `lib/content.ts`: artikel, semakan pilihan dan carian popular
- `public/assets/`: imej dan ikon daripada Figma
- `public/v1/`, `public/aae-mockup/`: prototaip terdahulu, masih boleh dibuka di `/v1/` dan `/aae-mockup/`

`TodoLink` menandakan pautan yang halamannya belum direka.

## Deploy

`.github/workflows/deploy.yml` membina dan menerbitkan `main` ke GitHub Pages. Tetapkan dahulu Settings → Pages → Source kepada **GitHub Actions**.
