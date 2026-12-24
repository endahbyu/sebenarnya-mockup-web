export type Kind = "palsu" | "penjelasan" | "waspada" | "makluman";

export type Slide = { image: string; kind: Kind; label: string; agency: string; title: [string, string]; cta: string };

export type Article = { id: string; logo: string; agency: string; date: string; title: string };

export type Category = { id: Kind; label: string; name: string; articles: Article[] };

export const slides: Slide[] = [
  { image: "hero-ron95.jpg", kind: "palsu", label: "Palsu", agency: "KPDN", title: ["RON95 tidak naik", "20 sen esok."], cta: "Baca makluman" },
  { image: "hero-kebakaran.jpg", kind: "palsu", label: "Palsu", agency: "JBPM", title: ["Gambar kebakaran hutan", "itu gambar lama."], cta: "Baca semakan" },
  { image: "hero-lesen.png", kind: "makluman", label: "Makluman", agency: "JPJ", title: ["Perbaharui lesen", "terus dalam talian."], cta: "Baca semakan" },
];

/** Achievement carousel. Posters are shown whole; photos fill the frame. */
export const gallery: { image: string; alt: string; poster?: boolean }[] = [
  { image: "wsis.jpg", alt: "Wakil Sebenarnya.my dan penerima lain di pentas WSIS Prizes 2026" },
  { image: "galeri-1.jpg", alt: "Poster Apa itu AIFA?", poster: true },
  { image: "galeri-2.jpg", alt: "Dua orang melihat telefon bersama" },
  { image: "galeri-3.jpg", alt: "Poster cara semak maklumat dengan AIFA", poster: true },
  { image: "galeri-4.jpg", alt: "Seorang lelaki memegang telefon" },
  { image: "galeri-5.jpg", alt: "Dua orang melihat tablet bersama" },
];

export const categories: Category[] = [
  {
    id: "palsu",
    label: "Palsu",
    name: "Berita palsu",
    articles: [
      { id: "palsu-1", logo: "mcmc", agency: "MCMC", date: "9 Nov 2026", title: "Mesej pautan pendaftaran bantuan tunai di WhatsApp adalah palsu" },
      { id: "palsu-2", logo: "jbpm", agency: "JBPM", date: "7 Nov 2026", title: "Gambar kebakaran hutan di Pahang yang tular adalah gambar lama" },
      { id: "palsu-3", logo: "mof", agency: "MOF", date: "29 Okt 2026", title: "Dakwaan jadual bayaran STR Fasa 4 pada 30 Oktober 2026 adalah tidak benar" },
      { id: "palsu-4", logo: "kkm", agency: "KKM", date: "28 Okt 2026", title: "Video vaksin baharu menyebabkan penyakit kulit adalah tidak benar" },
      { id: "palsu-5", logo: "kp", agency: "KP", date: "25 Okt 2026", title: "Video tular libatkan Tengku Mahkota Pahang di Indonesia adalah tidak benar" },
      { id: "palsu-6", logo: "jpj", agency: "JPJ", date: "20 Okt 2026", title: "Iklan lesen memandu tanpa ujian JPJ adalah tidak benar" },
      { id: "palsu-7", logo: "mof", agency: "MOF", date: "17 Okt 2026", title: "Dakwaan bayaran QR dikenakan caj perkhidmatan pada 1 November 2026 adalah tidak benar" },
      { id: "palsu-8", logo: "kpdn", agency: "KPDN", date: "14 Okt 2026", title: "Dakwaan harga petrol RON95 naik 20 sen esok adalah palsu" },
      { id: "palsu-9", logo: "kkmm", agency: "KKMM", date: "3 Jun 2026", title: "Dakwaan undi pos boleh dibuat melalui aplikasi mesej adalah palsu" },
    ],
  },
  {
    id: "penjelasan",
    label: "Penjelasan",
    name: "Berita penjelasan",
    articles: [
      { id: "penjelasan-1", logo: "kpm", agency: "KPM", date: "30 Okt 2026", title: "Sekolah di Selangor beroperasi seperti biasa minggu ini" },
      { id: "penjelasan-2", logo: "ktmb", agency: "KTMB", date: "13 Okt 2026", title: "Penjelasan KTMB berhubung kenderaan memasuki landasan di Stesen Pelabuhan Klang" },
      { id: "penjelasan-3", logo: "jpa", agency: "JPA", date: "20 Sep 2026", title: "Penjelasan JPA berhubung tarikh pembayaran gaji penjawat awam" },
      { id: "penjelasan-4", logo: "japen", agency: "JAPEN", date: "18 Mac 2026", title: "Penjelasan rasmi berhubung kutipan zakat secara dalam talian" },
    ],
  },
  {
    id: "waspada",
    label: "Waspada",
    name: "Berita waspada",
    articles: [
      { id: "waspada-1", logo: "met", agency: "MET Malaysia", date: "5 Nov 2026", title: "Amaran hujan lebat di Pantai Timur dari 12 hingga 14 November" },
      { id: "waspada-2", logo: "met", agency: "MET Malaysia", date: "23 Okt 2026", title: "Waspada ramalan cuaca signifikan di Semenanjung dari 24 hingga 26 Oktober 2026" },
      { id: "waspada-3", logo: "pdrm", agency: "PDRM", date: "12 Ogo 2026", title: "Waspada panggilan telefon menyamar sebagai pegawai polis" },
    ],
  },
  {
    id: "makluman",
    label: "Makluman",
    name: "Berita makluman",
    articles: [
      { id: "makluman-1", logo: "met", agency: "MET Malaysia", date: "27 Okt 2026", title: "Pengujian siren Sistem Amaran Awal Tsunami Malaysia pada 28 Oktober 2026" },
      { id: "makluman-2", logo: "mof", agency: "MOF", date: "26 Okt 2026", title: "Belanjawan 2027: BUDI MADANI terus meringankan kos bahan api rakyat" },
      { id: "makluman-3", logo: "jpj", agency: "JPJ", date: "22 Okt 2026", title: "Pembaharuan lesen memandu kini boleh dibuat secara dalam talian" },
      { id: "makluman-4", logo: "ppm", agency: "PPM", date: "22 Okt 2026", title: "Kerajaan arah henti guna aplikasi navigasi milik Israel" },
      { id: "makluman-5", logo: "jais", agency: "JAIS", date: "21 Okt 2026", title: "Sekolah Agama Negeri di Selangor beroperasi seperti biasa pada 21 Oktober 2026" },
      { id: "makluman-6", logo: "kpm", agency: "KPM", date: "20 Okt 2026", title: "Status pengoperasian institusi pendidikan di Pulau Pinang" },
      { id: "makluman-7", logo: "kpm", agency: "KPM", date: "19 Okt 2026", title: "Pengoperasian institusi pendidikan di bawah JPN Selangor" },
      { id: "makluman-8", logo: "kpm", agency: "KPM", date: "19 Okt 2026", title: "Semua institusi pendidikan KPM di WP Kuala Lumpur beroperasi seperti biasa" },
      { id: "makluman-9", logo: "met", agency: "MET Malaysia", date: "18 Okt 2026", title: "Pengujian siren SAATNM di Kuala Kurau, Perak pada 19 Oktober 2026" },
    ],
  },
];

export const popularSearches = ["Bantuan tunai", "RON95", "Hujan lebat", "Lesen memandu"];

/** The design repeats shorter categories until the row holds nine cards. */
export const ROW_LENGTH = 9;
