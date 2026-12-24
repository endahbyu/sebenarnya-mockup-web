# Sebenarnya.my: portal

Portal web dibina dengan Next.js (App Router, TypeScript) dan dieksport sebagai laman statik.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statik di out/
```

- `app/`: halaman, layout dan `globals.css` (token warna ikut nama variable Figma)
- `components/`: komponen laman utama, daripada Figma (Portal, "opt 1")
- `components/about/`: halaman Tentang Kami (`/about-us/`) dan kod animasinya, dipindahkan dari dm3f/sebenarnya.my.
  Teks dan gambar di `lib/about-content.js`, gaya di `app/about-us/about.css` (semuanya di bawah `.about-page`)
- `scripts/images.mjs`: menjana saiz WebP ke `public/_img/` sebelum setiap `dev` dan `build`
- `lib/content.ts`: artikel, slaid dan carian popular
- `public/assets/`: imej dan ikon daripada Figma
- `public/v1/`, `public/aae-mockup/`: prototaip terdahulu, masih boleh dibuka di `/v1/` dan `/aae-mockup/`

`TodoLink` menandakan pautan yang halamannya belum direka.

## Deploy

`.github/workflows/deploy.yml` membina dan menerbitkan `main` ke GitHub Pages. Tetapkan dahulu Settings → Pages → Source kepada **GitHub Actions**.
