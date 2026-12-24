# Sebenarnya.my: portal

Portal web dibina dengan Next.js (App Router, TypeScript) dan dieksport sebagai laman statik.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statik di out/
```

- `app/`: halaman, layout dan `globals.css` (token warna ikut nama variable Figma)
- `components/`: komponen laman utama, daripada Figma (Portal, "opt 1")
- `lib/content.ts`: artikel, slaid dan carian popular
- `public/assets/`: imej dan ikon daripada Figma
- `public/v1/`, `public/aae-mockup/`: prototaip terdahulu, masih boleh dibuka di `/v1/` dan `/aae-mockup/`

`TodoLink` menandakan pautan yang halamannya belum direka.

## Deploy

`.github/workflows/deploy.yml` membina dan menerbitkan `main` ke GitHub Pages. Tetapkan dahulu Settings → Pages → Source kepada **GitHub Actions**.
