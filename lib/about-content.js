// Kandungan halaman Tentang Kami (/about-us/). Edit teks, gambar dan pautan di sini.

import { withBase } from './basePath';

const aboutImg = (name) => withBase(`/images/about/${name}`);

export const socialLinks = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/sebenarnya.myofficial',
    icon: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/sebenarnya.myofficial/',
    icon: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  },
  {
    id: 'threads',
    label: 'Threads',
    href: 'https://www.threads.com/@sebenarnya.myofficial',
    icon: 'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/sebenarnyamy',
    icon: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@sebenarnyamy',
    icon: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  },
];

export const aboutHero = {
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

export const aboutIntro = {
  label: 'Visi dan Misi',
  // Lead: name in bold, what it is, then the muted second sentence
  lead: {
    strong: 'Sebenarnya.my',
    text: 'merupakan portal semakan fakta yang dibangunkan oleh Suruhanjaya Komunikasi dan Multimedia Malaysia (MCMC) dan dilancarkan pada Mac 2017.',
    muted: 'Portal ini berfungsi sebagai pusat sehenti yang menyediakan maklumat sahih, penjelasan rasmi dan hasil semakan fakta melalui kerjasama dengan kementerian dan agensi kerajaan.',
  },
  vision: {
    tag: '/Visi',
    text: 'Menjadi platform semakan fakta yang dipercayai dan menjadi rujukan utama masyarakat Malaysia dalam mendapatkan maklumat yang sahih, tepat dan berwibawa.',
  },
  pill: 'Bersama lebih 20+ agensi',
  pillImage: '/images/about/agencies-bg.jpg',
  mission: {
    tag: '/Misi',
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

export const aboutProcess = {
  title: 'Bagaimana kami menyemak fakta',
  lead: 'Setiap maklumat yang diterima akan melalui enam (6) peringkat semakan bagi memastikan kesahihannya sebelum hasil semakan diterbitkan kepada umum.',
  steps: [
    {
      title: 'Penerimaan laporan',
      text: 'Menerima laporan daripada umum yang mengandungi dakwaan, pautan atau tangkap layar maklumat yang diragui kesahihannya.',
    },
    {
      title: 'Analisis awal',
      text: 'Melaksanakan saringan dan penjelasan maklumat menggunakan teknologi Kecerdasan Buatan (AI) bagi tujuan analisis awal.',
    },
    {
      title: 'Semakan agensi',
      text: 'Mengemukakan maklumat kepada agensi berkaitan untuk penelitian dan siasatan lanjut.',
    },
    {
      title: 'Pengesahan maklumat',
      text: 'Agensi berkaitan mengesahkan kesahihan maklumat berdasarkan hasil semakan dan siasatan yang dijalankan.',
    },
    {
      title: 'Penerbitan hasil semakan',
      text: 'Menerbitkan hasil semakan yang telah disahkan melalui portal Sebenarnya.my.',
    },
    {
      title: 'Penyebaran maklumat',
      text: 'Hasil semakan dikongsi melalui platform media sosial untuk membendung berita palsu.',
    },
  ],
};

export const aboutRoles = {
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

export const aboutNews = {
  title: 'Berita dan Galeri',
  intro: 'Ikuti perkembangan terkini, pengiktirafan dan aktiviti Sebenarnya.my bersama masyarakat.',
  // News and gallery share one marquee. The three WSIS 2026 cards and the `Galeri` photos are real;
  // the rest are DEMO copy with AI-generated photos: replace with real MCMC news before launch.
  // Cards with a `title` are the wide ones; the rest are narrow photo cards. Every card opens its
  // photo in a pop-up. Row 1 drifts left, row 2 right (NewsMarquee in AboutUs.js).
  marquee: [
    [
      { tag: 'Pengiktirafan', title: 'Sebenarnya.my diiktiraf Champion Project di WSIS Prizes 2026', image: aboutImg('news-wsis-champion.jpg'), alt: 'Wakil Malaysia memegang sijil WSIS Prizes 2026 di pentas Forum WSIS, Geneva' },
      { tag: 'Semakan', image: aboutImg('news-telefon.jpg'), alt: 'Tangan memegang telefon pintar dengan tanda semak pengesahan' },
      { tag: 'Galeri', image: aboutImg('galeri-1.jpg'), alt: 'Semak dahulu, sebelum berkongsi' },
      { tag: 'Infrastruktur', title: 'Capaian jalur lebar kini sampai ke lebih banyak kampung', image: aboutImg('news-jalur-lebar.jpg'), alt: 'Juruteknik memasang peralatan jalur lebar di menara berhampiran kampung' },
      { tag: 'Penyiaran', image: aboutImg('news-penyiaran.jpg'), alt: 'Penyampai radio bercakap di hadapan mikrofon di studio' },
      { tag: 'Galeri', image: aboutImg('galeri-3.jpg'), alt: 'Perkongsian bersama warga emas' },
      { tag: 'Semakan fakta', title: 'Semak dahulu sebelum berkongsi: panduan kenal berita palsu', image: aboutImg('news-semakan-fakta.jpg'), alt: 'Dua pegawai membandingkan artikel tular dengan dokumen rasmi' },
      { tag: 'Pendidikan', image: aboutImg('news-sekolah.jpg'), alt: 'Pelajar sekolah menggunakan komputer riba dalam bengkel keselamatan digital' },
      { tag: 'Galeri', image: aboutImg('galeri-5.jpg'), alt: 'Bual santai di kopitiam' },
    ],
    [
      { tag: 'WSIS 2026', image: aboutImg('news-wsis-pentas.jpg'), alt: 'Wakil Malaysia mengangkat trofi WSIS di podium Forum WSIS, Geneva' },
      { tag: 'Galeri', image: aboutImg('galeri-2.jpg'), alt: 'Sesi dialog komuniti' },
      { tag: 'Geneva', title: 'Delegasi Malaysia di Forum WSIS 2026, Geneva', image: aboutImg('news-wsis-delegasi.jpg'), alt: 'Delegasi Malaysia duduk di meja persidangan berlabel Malaysia di Forum WSIS' },
      { tag: 'Teknologi', image: aboutImg('news-gentian.jpg'), alt: 'Gentian optik bercahaya biru dalam jarak dekat' },
      { tag: 'Galeri', image: aboutImg('galeri-4.jpg'), alt: 'Kempen kesedaran penipuan dalam talian' },
      { tag: 'Keselamatan siber', title: 'Kenali ciri mesej penipuan yang menyamar sebagai agensi', image: aboutImg('news-siber.jpg'), alt: 'Komputer riba dan telefon memaparkan amaran pancingan data' },
      { tag: 'Kenyataan media', image: aboutImg('news-sidang-media.jpg'), alt: 'Podium sidang media dengan beberapa mikrofon dan wartawan' },
      { tag: 'Galeri', image: aboutImg('galeri-6.jpg'), alt: 'Celik digital setiap hari' },
      { tag: '5G', title: 'Liputan 5G diperluas ke pusat bandar dan kawasan industri', image: aboutImg('news-5g.jpg'), alt: 'Garis langit Kuala Lumpur pada waktu senja dengan jaluran cahaya rangkaian' },
    ],
  ],
};

export const logoPage = {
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
  formatTitle: 'Format',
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
