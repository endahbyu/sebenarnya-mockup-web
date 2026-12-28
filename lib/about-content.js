// Kandungan halaman Tentang Kami (/about-us/). Edit teks, gambar dan pautan di sini.
// Teks Inggeris ada di about-content.en.js.

import en from './about-content.en';
import { withBase } from './basePath';
import { overlay } from './lang';

const aboutImg = (name) => withBase(`/images/about/${name}`);

export { socialLinks } from './social-links';

const aboutHero = {
  follow: 'Ikuti kami',
  social: ['instagram', 'threads', 'x', 'facebook'],
  title: 'Portal semakan fakta rasmi Malaysia, sejak 2017.',
  image: aboutImg('hero-2026.jpg'), // Wonder › About Hero Section (22 Nov 2026), 1600w
  // Info cards on the right of the hero. `media` is a poster for now: swap it for the Instagram video embed.
  aifa: {
    media: aboutImg('berita-aifa.jpg'),
    video: aboutImg('aifa-reel.mp4'),
    poster: aboutImg('aifa-reel-poster.jpg'),
    reel: 'https://www.instagram.com/reel/DNCUauizeUu/',
    caption: 'AIFA ialah chatbot semakan fakta berasaskan AI yang diterajui MCMC dan dilancarkan pada 28 Januari 2025.',
    title: 'Tanya AIFA, 24 jam sehari',
    text: 'Hantar dakwaan yang anda terima dan AIFA menyemaknya dengan sumber yang disahkan. Menyokong Bahasa Melayu, Inggeris, Mandarin dan Tamil. Cari AIFA di Sebenarnya.my atau WhatsApp 03-8688 7997.',
  },
};

const aboutIntro = {
  label: 'Visi dan Misi',
  // Lead: name in bold, what it is, then the muted second sentence
  lead: {
    strong: 'Sebenarnya.my',
    text: 'merupakan portal semakan fakta yang dibangunkan oleh Suruhanjaya Komunikasi dan Multimedia Malaysia (MCMC) dan dilancarkan pada Mac 2017.',
    muted: 'Portal ini berfungsi sebagai pusat sehenti yang menyediakan maklumat sahih, penjelasan rasmi dan hasil semakan fakta melalui kerjasama dengan kementerian dan agensi kerajaan.',
  },
  vision: {
    tag: 'Visi',
    text: 'Menjadi platform semakan fakta yang dipercayai dan menjadi rujukan utama masyarakat Malaysia dalam mendapatkan maklumat yang sahih, tepat dan berwibawa.',
  },
  pill: 'Bersama lebih 20+ agensi',
  pillImage: '/images/about/agencies-bg.jpg',
  mission: {
    tag: 'Misi',
    text: 'Memperkasa masyarakat melalui semakan fakta, pengesahan maklumat bersama agensi berkaitan dan penyebaran maklumat rasmi bagi membendung berita palsu serta membudayakan amalan semak sebelum sebar.',
  },
  factsTitle: 'Beberapa fakta tentang kami dalam angka',
  facts: [
    // Same figures as Utama (client data, 29 Nov 2026)
    { value: '456+ juta', label: 'Lawatan ke portal' },
    { value: '4,135', label: 'Artikel semakan' },
    { value: '253,493', label: 'Mesej diproses AIFA' },
    { value: '20+', label: 'Agensi rakan' },
  ],
};

const aboutProcess = {
  title: 'Bagaimana kami menyemak fakta',
  lead: 'Setiap maklumat yang diterima akan melalui enam (6) peringkat semakan bagi memastikan kesahihannya sebelum hasil semakan diterbitkan kepada umum.',
  steps: [
    {
      title: 'Penerimaan Laporan',
      text: 'Menerima laporan daripada umum yang mengandungi dakwaan, pautan atau tangkap layar maklumat yang diragui kesahihannya.',
    },
    {
      title: 'Analisis Awal',
      text: 'Melaksanakan saringan dan penjelasan maklumat menggunakan teknologi Kecerdasan Buatan (AI) bagi tujuan analisis awal.',
    },
    {
      title: 'Semakan Agensi',
      text: 'Mengemukakan maklumat kepada agensi berkaitan untuk penelitian dan siasatan lanjut.',
    },
    {
      title: 'Pengesahan Maklumat',
      text: 'Agensi berkaitan mengesahkan kesahihan maklumat berdasarkan hasil semakan dan siasatan yang dijalankan.',
    },
    {
      title: 'Penerbitan Hasil Semakan',
      text: 'Menerbitkan hasil semakan yang telah disahkan melalui portal Sebenarnya.my.',
    },
    {
      title: 'Penyebaran Maklumat',
      text: 'Hasil semakan dikongsi melalui platform media sosial untuk membendung berita palsu.',
    },
  ],
};

const aboutRoles = {
  title: 'Peranan Sebenarnya.my',
  cards: [
    {
      title: 'Semakan dan Pengesahan Fakta',
      text: 'Menyemak kesahihan maklumat yang tular melalui pengesahan bersama kementerian, jabatan dan agensi berkaitan.',
      image: aboutImg('news-semakan-fakta.jpg'),
      alt: 'Dua pegawai membandingkan artikel tular dengan dokumen rasmi',
    },
    {
      title: 'Membendung Penyebaran Maklumat Palsu',
      text: 'Membantu memperbetulkan maklumat yang mengelirukan serta mengurangkan risiko penyebaran maklumat tidak sahih.',
      image: aboutImg('galeri-1.jpg'),
      alt: 'Dua orang menyemak mesej di telefon bersama-sama',
    },
    {
      title: 'Meningkatkan Literasi Digital',
      text: 'Memupuk pemikiran kritis dan amalan menyemak kesahihan maklumat sebelum berkongsi.',
      image: aboutImg('berita-warga-emas.jpg'),
      alt: 'Warga emas belajar menyemak maklumat di tablet bersama anak muda',
    },
    {
      title: 'Menggalakkan Penglibatan Masyarakat',
      text: 'Menyediakan saluran kepada orang ramai untuk mengemukakan maklumat yang diragui kesahihannya bagi tujuan semakan lanjut.',
      image: aboutImg('galeri-2.jpg'),
      alt: 'Sesi dialog komuniti di ruang menunggu',
    },
  ],
};

const aboutNews = {
  title: 'Berita dan Galeri',
  intro: 'Ikuti perkembangan terkini, pengiktirafan dan aktiviti Sebenarnya.my bersama masyarakat.',
  // News and gallery share one grid, newest first. The three WSIS 2026 photos and the `Galeri` photos
  // are real; the rest are DEMO copy with AI-generated photos: replace with real MCMC news before launch.
  // The tag and `title` show on hover; every photo opens in a pop-up (Gallery in AboutUs.js).
  more: 'Tunjuk lagi',
  photos: [
    { tag: 'Pengiktirafan', title: 'Sebenarnya.my diiktiraf Champion Project di WSIS Prizes 2026', image: aboutImg('news-wsis-champion.jpg'), alt: 'Wakil Malaysia memegang sijil WSIS Prizes 2026 di pentas Forum WSIS, Geneva' },
    { tag: 'WSIS 2026', image: aboutImg('news-wsis-pentas.jpg'), alt: 'Wakil Malaysia mengangkat trofi WSIS di podium Forum WSIS, Geneva' },
    { tag: 'Geneva', title: 'Delegasi Malaysia di Forum WSIS 2026, Geneva', image: aboutImg('news-wsis-delegasi.jpg'), alt: 'Delegasi Malaysia duduk di meja persidangan berlabel Malaysia di Forum WSIS' },
    { tag: 'Galeri', title: 'Semak dahulu, sebelum berkongsi', image: aboutImg('galeri-1.jpg'), alt: 'Semak dahulu, sebelum berkongsi' },
    { tag: 'Infrastruktur', title: 'Capaian jalur lebar kini sampai ke lebih banyak kampung', image: aboutImg('news-jalur-lebar.jpg'), alt: 'Juruteknik memasang peralatan jalur lebar di menara berhampiran kampung' },
    { tag: 'Semakan', image: aboutImg('news-telefon.jpg'), alt: 'Tangan memegang telefon pintar dengan tanda semak pengesahan' },
    { tag: 'Galeri', title: 'Sesi dialog komuniti', image: aboutImg('galeri-2.jpg'), alt: 'Sesi dialog komuniti' },
    { tag: 'Semakan fakta', title: 'Semak dahulu sebelum berkongsi: panduan kenal berita palsu', image: aboutImg('news-semakan-fakta.jpg'), alt: 'Dua pegawai membandingkan artikel tular dengan dokumen rasmi' },
    { tag: 'Penyiaran', image: aboutImg('news-penyiaran.jpg'), alt: 'Penyampai radio bercakap di hadapan mikrofon di studio' },
    { tag: 'Keselamatan siber', title: 'Kenali ciri mesej penipuan yang menyamar sebagai agensi', image: aboutImg('news-siber.jpg'), alt: 'Komputer riba dan telefon memaparkan amaran pancingan data' },
    { tag: 'Galeri', title: 'Kempen kesedaran penipuan dalam talian', image: aboutImg('galeri-4.jpg'), alt: 'Kempen kesedaran penipuan dalam talian' },
    { tag: '5G', title: 'Liputan 5G diperluas ke pusat bandar dan kawasan industri', image: aboutImg('news-5g.jpg'), alt: 'Garis langit Kuala Lumpur pada waktu senja dengan jaluran cahaya rangkaian' },
    { tag: 'Galeri', title: 'Perkongsian bersama warga emas', image: aboutImg('galeri-3.jpg'), alt: 'Perkongsian bersama warga emas' },
    { tag: 'Pendidikan', image: aboutImg('news-sekolah.jpg'), alt: 'Pelajar sekolah menggunakan komputer riba dalam bengkel keselamatan digital' },
    { tag: 'Galeri', title: 'Bual santai di kopitiam', image: aboutImg('galeri-5.jpg'), alt: 'Bual santai di kopitiam' },
    { tag: 'Teknologi', image: aboutImg('news-gentian.jpg'), alt: 'Gentian optik bercahaya biru dalam jarak dekat' },
    { tag: 'Kenyataan media', image: aboutImg('news-sidang-media.jpg'), alt: 'Podium sidang media dengan beberapa mikrofon dan wartawan' },
    { tag: 'Galeri', title: 'Celik digital setiap hari', image: aboutImg('galeri-6.jpg'), alt: 'Celik digital setiap hari' },
  ],
};

const logoPage = {
  title: 'Logo Sebenarnya.my',
  intro: 'Muat turun logo dan ikon Sebenarnya.my untuk digunakan dalam bahan media, pembentangan dan hebahan.',
  // Each item: preview + three downloads (PNG is the original; JPEG has a white ground;
  // the SVG wraps the PNG until the vector artwork is supplied).
  items: [
    {
      name: 'Logo',
      folderTitle: 'Muat turun logo',
      text: 'Logo penuh bersama slogan “Tidak Pasti Jangan Kongsi”.',
      src: withBase('/images/logo/logo.png'),
      width: 356,
      height: 107,
      meta: 'PNG · 356 × 107 px · 37 KB',
      formats: [
        { label: 'PNG', file: withBase('/images/logo/logo.png'), filename: 'sebenarnya-logo.png' },
        { label: 'SVG', file: withBase('/images/logo/logo.svg'), filename: 'sebenarnya-logo.svg' },
        { label: 'JPEG', file: withBase('/images/logo/logo.jpg'), filename: 'sebenarnya-logo.jpg' },
      ],
    },
    {
      name: 'Ikon',
      folderTitle: 'Muat turun ikon',
      text: 'Ikon segi empat untuk ruang kecil seperti gambar profil.',
      src: withBase('/images/logo/icon-download.png'),
      width: 116,
      height: 116,
      meta: 'PNG · 134 × 134 px · 20 KB',
      formats: [
        { label: 'PNG', file: withBase('/images/logo/icon-download.png'), filename: 'sebenarnya-ikon.png' },
        { label: 'SVG', file: withBase('/images/logo/icon-download.svg'), filename: 'sebenarnya-ikon.svg' },
        { label: 'JPEG', file: withBase('/images/logo/icon-download.jpg'), filename: 'sebenarnya-ikon.jpg' },
      ],
    },
  ],
  // All six files in one download (made from public/images/logo)
  zip: { label: 'Muat turun semua (.zip)', file: withBase('/images/logo/sebenarnya-logo.zip'), filename: 'sebenarnya-logo.zip' },
  // DEMO copy — replace with MCMC's official terms before launch (docs/plan.md).
  terms: {
    title: 'Terma dan Syarat',
    intro:
      'Logo dan ikon Sebenarnya.my dimiliki oleh Suruhanjaya Komunikasi dan Multimedia Malaysia (MCMC). Dengan memuat turun fail ini, anda bersetuju dengan terma berikut.',
    items: [
      'Gunakan logo untuk merujuk atau mempromosikan Sebenarnya.my, seperti dalam laporan berita, pembentangan dan bahan pendidikan.',
      'Gunakan fail asal tanpa mengubah warna, bentuk, huruf atau slogan.',
      'Pastikan penggunaan anda tidak memberi gambaran bahawa MCMC menyokong produk, perkhidmatan atau pendapat anda.',
    ],
    // note: optional closing line under the list (none in the current design)
  },
};

const ms = { aboutHero, aboutIntro, aboutProcess, aboutRoles, aboutNews, logoPage };
const inEnglish = overlay(ms, en);

export const aboutContent = (lang) => (lang === 'en' ? inEnglish : ms);
