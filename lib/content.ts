export type Kind = "palsu" | "penjelasan" | "waspada" | "makluman";

/** A check in the strip under the hero. */
export type Featured = { slug: string; kind: Kind; label: string; agency: string; title: string; text: string };

type Translated = Featured & { en: Pick<Featured, "title" | "text"> };

export type Article = { id: string; slug: string; logo: string; agency: string; date: string; title: string };

export type Category = { id: Kind; label: string; name: string; articles: Article[] };

export const featured: Translated[] = [
  { slug: "pembaharuan-lesen-memandu-dalam-talian", kind: "makluman", label: "Makluman", agency: "JPJ", title: "Perbaharui lesen terus dalam talian.", text: "Pembaharuan lesen memandu hanya melalui portal rasmi JPJ, bukan pautan dalam mesej.", en: { title: "Renew your licence online.", text: "Driving licences are only renewed on the official JPJ portal, not through links in messages." } },
  { slug: "pautan-bantuan-tunai-whatsapp-palsu", kind: "palsu", label: "Palsu", agency: "MCMC", title: "Pautan bantuan tunai di WhatsApp itu palsu.", text: "Laman tiruan itu meminta butiran kad pengenalan dan akaun bank anda. Jangan isi.", en: { title: "That WhatsApp cash aid link is false.", text: "The fake page asks for your identity card and bank account details. Do not fill it in." } },
  { slug: "amaran-hujan-lebat-pantai-timur-november", kind: "waspada", label: "Waspada", agency: "METMalaysia", title: "Hujan lebat tiga hari di Pantai Timur.", text: "Amaran hujan lebat dari 12 hingga 14 November 2026. Ikuti kemas kini rasmi.", en: { title: "Three days of heavy rain on the East Coast.", text: "Heavy rain warning from 12 to 14 November 2026. Follow the official updates." } },
  { slug: "harga-petrol-ron95-naik-20-sen-palsu", kind: "palsu", label: "Palsu", agency: "KPDN", title: "RON95 tidak naik 20 sen esok.", text: "Mesej yang tular itu palsu. Harga bahan api diumumkan secara rasmi setiap minggu.", en: { title: "RON95 is not going up 20 sen tomorrow.", text: "The viral message is false. Fuel prices are announced officially every week." } },
  { slug: "pengujian-siren-sistem-amaran-awal-tsunami-malaysia-pada-28", kind: "makluman", label: "Makluman", agency: "METMalaysia", title: "Ujian siren amaran tsunami pada 28 Okt.", text: "Bunyi siren hari itu ialah ujian berjadual. Tiada tindakan diperlukan.", en: { title: "Tsunami warning siren test on 28 Oct.", text: "The sirens that day are a scheduled test. No action is needed." } },
  { slug: "sekolah-selangor-beroperasi-seperti-biasa", kind: "penjelasan", label: "Penjelasan", agency: "KPM", title: "Sekolah di Selangor dibuka seperti biasa.", text: "Tiada arahan penutupan sekolah. Rujuk kenyataan rasmi di portal KPM.", en: { title: "Schools in Selangor are open as usual.", text: "There is no order to close schools. See the official statement on the KPM portal." } },
];

/** Achievement carousel. Posters are shown whole; photos fill the frame. */
export const gallery: { image: string; alt: string; altEn: string; poster?: boolean }[] = [
  { image: "wsis.jpg", alt: "Wakil Sebenarnya.my dan penerima lain di pentas WSIS Prizes 2026", altEn: "Sebenarnya.my representatives and other recipients on stage at the WSIS Prizes 2026" },
  { image: "galeri-1.jpg", alt: "Poster Apa itu AIFA?", altEn: "Poster: What is AIFA? (in Malay)", poster: true },
  { image: "galeri-2.jpg", alt: "Dua orang melihat telefon bersama", altEn: "Two people looking at a phone together" },
  { image: "galeri-3.jpg", alt: "Poster cara semak maklumat dengan AIFA", altEn: "Poster: how to check information with AIFA (in Malay)", poster: true },
  { image: "galeri-4.jpg", alt: "Seorang lelaki memegang telefon", altEn: "A man holding a phone" },
  { image: "galeri-5.jpg", alt: "Dua orang melihat tablet bersama", altEn: "Two people looking at a tablet together" },
];

export const categories: Category[] = [
  {
    id: "palsu",
    label: "Palsu",
    name: "Berita palsu",
    articles: [
      { id: "palsu-1", logo: "mcmc", agency: "MCMC", date: "9 Nov 2026", slug: "pautan-bantuan-tunai-whatsapp-palsu", title: "Mesej pautan pendaftaran bantuan tunai di WhatsApp adalah palsu" },
      { id: "palsu-2", logo: "jbpm", agency: "JBPM", date: "7 Nov 2026", slug: "gambar-kebakaran-hutan-pahang-gambar-lama", title: "Gambar kebakaran hutan di Pahang yang tular adalah gambar lama" },
      { id: "palsu-3", logo: "mof", agency: "MOF", date: "29 Okt 2026", slug: "dakwaan-jadual-bayaran-str-fasa-4-pada-30-oktober", title: "Dakwaan jadual bayaran STR Fasa 4 pada 30 Oktober 2026 adalah tidak benar" },
      { id: "palsu-4", logo: "kkm", agency: "KKM", date: "28 Okt 2026", slug: "video-vaksin-penyakit-kulit-tidak-benar", title: "Video vaksin baharu menyebabkan penyakit kulit adalah tidak benar" },
      { id: "palsu-5", logo: "kp", agency: "KP", date: "25 Okt 2026", slug: "video-tular-libatkan-tengku-mahkota-pahang-di-indonesia-adalah", title: "Video tular libatkan Tengku Mahkota Pahang di Indonesia adalah tidak benar" },
      { id: "palsu-6", logo: "jpj", agency: "JPJ", date: "20 Okt 2026", slug: "iklan-lesen-memandu-tanpa-ujian-jpj-adalah-tidak-benar", title: "Iklan lesen memandu tanpa ujian JPJ adalah tidak benar" },
      { id: "palsu-7", logo: "mof", agency: "MOF", date: "17 Okt 2026", slug: "dakwaan-bayaran-qr-dikenakan-caj-perkhidmatan-pada-1-november", title: "Dakwaan bayaran QR dikenakan caj perkhidmatan pada 1 November 2026 adalah tidak benar" },
      { id: "palsu-8", logo: "kpdn", agency: "KPDN", date: "14 Okt 2026", slug: "harga-petrol-ron95-naik-20-sen-palsu", title: "Dakwaan harga petrol RON95 naik 20 sen esok adalah palsu" },
      { id: "palsu-9", logo: "kkmm", agency: "KKMM", date: "3 Jun 2026", slug: "undi-pos-aplikasi-mesej-palsu", title: "Dakwaan undi pos boleh dibuat melalui aplikasi mesej adalah palsu" },
    ],
  },
  {
    id: "penjelasan",
    label: "Penjelasan",
    name: "Berita penjelasan",
    articles: [
      { id: "penjelasan-1", logo: "kpm", agency: "KPM", date: "30 Okt 2026", slug: "sekolah-selangor-beroperasi-seperti-biasa", title: "Sekolah di Selangor beroperasi seperti biasa minggu ini" },
      { id: "penjelasan-2", logo: "ktmb", agency: "KTMB", date: "13 Okt 2026", slug: "penjelasan-ktmb-berhubung-kenderaan-memasuki-landasan-di-stesen-pelabuhan", title: "Penjelasan KTMB berhubung kenderaan memasuki landasan di Stesen Pelabuhan Klang" },
      { id: "penjelasan-3", logo: "jpa", agency: "JPA", date: "20 Sep 2026", slug: "penjelasan-jpa-tarikh-gaji-penjawat-awam", title: "Penjelasan JPA berhubung tarikh pembayaran gaji penjawat awam" },
      { id: "penjelasan-4", logo: "japen", agency: "JAPEN", date: "18 Mac 2026", slug: "penjelasan-kutipan-zakat-dalam-talian", title: "Penjelasan rasmi berhubung kutipan zakat secara dalam talian" },
    ],
  },
  {
    id: "waspada",
    label: "Waspada",
    name: "Berita waspada",
    articles: [
      { id: "waspada-1", logo: "met", agency: "MET Malaysia", date: "5 Nov 2026", slug: "amaran-hujan-lebat-pantai-timur-november", title: "Amaran hujan lebat di Pantai Timur dari 12 hingga 14 November" },
      { id: "waspada-2", logo: "met", agency: "MET Malaysia", date: "23 Okt 2026", slug: "waspada-ramalan-cuaca-signifikan-di-semenanjung-dari-24-hingga", title: "Waspada ramalan cuaca signifikan di Semenanjung dari 24 hingga 26 Oktober 2026" },
      { id: "waspada-3", logo: "pdrm", agency: "PDRM", date: "12 Ogo 2026", slug: "waspada-panggilan-menyamar-pegawai-polis", title: "Waspada panggilan telefon menyamar sebagai pegawai polis" },
    ],
  },
  {
    id: "makluman",
    label: "Makluman",
    name: "Berita makluman",
    articles: [
      { id: "makluman-1", logo: "met", agency: "MET Malaysia", date: "27 Okt 2026", slug: "pengujian-siren-sistem-amaran-awal-tsunami-malaysia-pada-28", title: "Pengujian siren Sistem Amaran Awal Tsunami Malaysia pada 28 Oktober 2026" },
      { id: "makluman-2", logo: "mof", agency: "MOF", date: "26 Okt 2026", slug: "belanjawan-2027-budi-madani-terus-meringankan-kos-bahan-api", title: "Belanjawan 2027: BUDI MADANI terus meringankan kos bahan api rakyat" },
      { id: "makluman-3", logo: "jpj", agency: "JPJ", date: "22 Okt 2026", slug: "pembaharuan-lesen-memandu-dalam-talian", title: "Pembaharuan lesen memandu kini boleh dibuat secara dalam talian" },
      { id: "makluman-4", logo: "ppm", agency: "PPM", date: "22 Okt 2026", slug: "kerajaan-arah-henti-guna-aplikasi-navigasi-milik-israel", title: "Kerajaan arah henti guna aplikasi navigasi milik Israel" },
      { id: "makluman-5", logo: "jais", agency: "JAIS", date: "21 Okt 2026", slug: "sekolah-agama-negeri-di-selangor-beroperasi-seperti-biasa-pada", title: "Sekolah Agama Negeri di Selangor beroperasi seperti biasa pada 21 Oktober 2026" },
      { id: "makluman-6", logo: "kpm", agency: "KPM", date: "20 Okt 2026", slug: "status-pengoperasian-institusi-pendidikan-di-pulau-pinang", title: "Status pengoperasian institusi pendidikan di Pulau Pinang" },
      { id: "makluman-7", logo: "kpm", agency: "KPM", date: "19 Okt 2026", slug: "pengoperasian-institusi-pendidikan-di-bawah-jpn-selangor", title: "Pengoperasian institusi pendidikan di bawah JPN Selangor" },
      { id: "makluman-8", logo: "kpm", agency: "KPM", date: "19 Okt 2026", slug: "semua-institusi-pendidikan-kpm-di-wp-kuala-lumpur-beroperasi", title: "Semua institusi pendidikan KPM di WP Kuala Lumpur beroperasi seperti biasa" },
      { id: "makluman-9", logo: "met", agency: "MET Malaysia", date: "18 Okt 2026", slug: "pengujian-siren-saatnm-di-kuala-kurau-perak-pada-19", title: "Pengujian siren SAATNM di Kuala Kurau, Perak pada 19 Oktober 2026" },
    ],
  },
];

/** The design repeats shorter categories until the row holds nine cards. */
export const ROW_LENGTH = 9;
