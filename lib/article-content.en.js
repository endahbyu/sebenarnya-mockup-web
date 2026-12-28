// English texts for lib/article-content.js. Articles are keyed by slug; anything missing here stays in Malay.

export const agencyNames = {
  KPM: 'Ministry of Education Malaysia',
  PDRM: 'Royal Malaysia Police',
  JBPM: 'Fire and Rescue Department of Malaysia',
  JPJ: 'Road Transport Department Malaysia',
  MCMC: 'Malaysian Communications and Multimedia Commission',
  KKMM: 'Ministry of Communications and Multimedia Malaysia',
  KPDN: 'Ministry of Domestic Trade',
  METMalaysia: 'Malaysian Meteorological Department',
  JPA: 'Public Service Department',
  MOF: 'Ministry of Finance Malaysia',
  JAIS: 'Selangor Islamic Religious Department',
  JPM: "Prime Minister's Department, Religious Affairs",
  KTMB: 'Malayan Railways Limited',
  JPNPP: 'Penang State Education Department',
  'JPN Selangor': 'Selangor State Education Department',
  JPWPKL: 'Federal Territory of Kuala Lumpur Education Department',
  KKM: 'Ministry of Health Malaysia',
  JAPEN: 'Department of Information Malaysia',
  'Kesultanan Pahang': 'Pahang Sultanate',
  'Pejabat Perdana Menteri': "Prime Minister's Office",
};

export const categoryLabels = {
  palsu: 'False',
  penjelasan: 'Clarification',
  waspada: 'Alert',
  makluman: 'Notice',
  bencana: 'Disaster',
  ekonomi: 'Economy',
  keselamatan: 'Safety',
  pendidikan: 'Education',
  pengangkutan: 'Transport',
  'urus-tadbir': 'Governance',
  'integriti-pilihan-raya': 'Election Integrity',
  agama: 'Religion',
  jenayah: 'Crime',
  kesihatan: 'Health',
  kepenggunaan: 'Consumer',
};

export const articleStatus = {
  palsu: { label: 'False', related: 'More false claims' },
  makluman: { label: 'Notice', related: 'More notices' },
  penjelasan: { label: 'Clarification', related: 'More clarifications' },
  waspada: { label: 'Alert', related: 'More alerts' },
};

export const articles = {
  'pautan-bantuan-tunai-whatsapp-palsu': {
    title: 'WhatsApp message with a cash aid registration link is false',
    lead: 'A message going around on WhatsApp claims that the public can register for cash aid through a shared link. The Malaysian Communications and Multimedia Commission (MCMC) has confirmed that the message is false.',
    explanation: 'The link in the message leads to a fake page that asks for identity card numbers and bank account details. Registration for government aid is only done through official portals and is never sent through chain messages.',
    alt: 'Two people checking a message on a phone',
  },
  'amaran-hujan-lebat-pantai-timur-november': {
    title: 'Heavy rain warning for the East Coast from 12 to 14 November',
    lead: 'The Malaysian Meteorological Department (METMalaysia) has issued a warning of heavy rain expected in several East Coast areas from 12 to 14 November 2026.',
    explanation: "The areas affected include Kelantan, Terengganu and northern Pahang. The public is advised to follow METMalaysia's official channels for the latest updates and not to rely on forwarded messages.",
    alt: 'A city road and a motorcyclist',
  },
  'sekolah-selangor-beroperasi-seperti-biasa': {
    title: 'Schools in Selangor are open as usual this week',
    lead: 'The Ministry of Education Malaysia (KPM) has confirmed that all schools in Selangor are open as usual this week, after a viral message claimed that schools would be closed.',
    explanation: 'Any school closure will be announced officially by KPM or the State Education Department. Parents are advised to check official school announcements and not to trust messages without a source.',
    alt: 'Parents waiting in a lobby',
  },
  'video-vaksin-penyakit-kulit-tidak-benar': {
    title: 'Video saying a new vaccine causes skin disease is not true',
    lead: 'A viral video claims that a new vaccine causes skin disease. The Ministry of Health Malaysia (KKM) has confirmed that the claim is not true.',
    explanation: 'The video uses old footage that has nothing to do with any vaccination programme. All vaccines used in Malaysia have been assessed for safety by the health authorities.',
    alt: 'A presenter recording an explainer video',
  },
  'pembaharuan-lesen-memandu-dalam-talian': {
    title: 'Driving licences can now be renewed online',
    lead: 'The Road Transport Department Malaysia (JPJ) has announced that driving licences can now be renewed online through the official JPJ portal.',
    explanation: 'Applicants only need to log in to the official JPJ portal and pay online. JPJ does not use third parties or links sent by message for licence renewals.',
    alt: 'A public service counter',
  },
  'harga-petrol-ron95-naik-20-sen-palsu': {
    title: 'Claim that RON95 petrol goes up 20 sen tomorrow is false',
    lead: 'A viral message claims that the price of RON95 petrol will go up by 20 sen a litre from tomorrow. The Ministry of Domestic Trade (KPDN) has confirmed that the claim is false.',
    explanation: 'Fuel prices are announced officially by the government every week. There is no need to queue at petrol stations because of an unverified message.',
    alt: 'A cashless payment terminal',
  },
  'penjelasan-jpa-tarikh-gaji-penjawat-awam': {
    title: 'JPA clarifies the salary payment date for civil servants',
    lead: "The Public Service Department (JPA) has clarified this month's salary payment date for civil servants, following questions from the public on social media.",
    explanation: "Civil servants' salaries will be paid according to the usual published schedule. Any change to the payment date will only be announced through JPA circulars and official channels.",
    alt: 'A smartphone and a notebook on a desk',
  },
  'waspada-panggilan-menyamar-pegawai-polis': {
    title: 'Beware of phone calls from people posing as police officers',
    lead: 'The Royal Malaysia Police (PDRM) is reminding the public to beware of phone calls from individuals posing as police officers.',
    explanation: 'Scammers usually claim that the victim is involved in a crime and ask for money to be transferred to a certain account. PDRM never asks the public to transfer money over the phone.',
    alt: 'Checking a phone in a coffee shop',
  },
  'undi-pos-aplikasi-mesej-palsu': {
    title: 'Claim that postal votes can be cast through a messaging app is false',
    lead: 'A viral post claims that voters can cast their postal vote through a messaging app. The claim has been confirmed false.',
    explanation: 'Postal votes can only be cast through the official procedure of the Election Commission (SPR). No messaging app is used for voting, and voters do not need to share personal information through a link.',
    alt: 'A conversation in a coffee shop',
  },
  'penjelasan-kutipan-zakat-dalam-talian': {
    title: 'Official clarification on online zakat collection',
    lead: 'The Department of Information Malaysia (JAPEN) has issued a clarification on online zakat collection, which has been widely discussed on social media.',
    explanation: 'Online zakat payments are valid when made through the official portal of a state zakat centre. The public is advised not to pay into personal accounts or through unverified links.',
    alt: 'Senior citizens talking in a community space',
  },
  'gambar-kebakaran-hutan-pahang-gambar-lama': {
    title: 'Viral photo of a forest fire in Pahang is an old photo',
    lead: 'A photo of a forest fire said to have happened in Pahang this week has gone viral on social media. The Fire and Rescue Department of Malaysia (JBPM) has confirmed that the photo is old.',
    explanation: 'The photo was taken several years ago in a different place and is not related to any current incident. There were no reports of major forest fires in Pahang during this period.',
    alt: 'Checking a viral photo on a phone',
  },
  'pemeriksaan-kesihatan-percuma-disember': {
    title: 'Free health screening at health clinics throughout December',
    lead: 'The Ministry of Health Malaysia (KKM) has announced that free health screening will be offered at selected health clinics throughout December 2026.',
    explanation: 'The screening covers blood pressure, blood sugar and cholesterol. The list of clinics is on the official KKM website, and there is no registration through third-party links.',
    alt: 'The waiting area of a health clinic',
  },
  'dakwaan-jadual-bayaran-str-fasa-4-pada-30-oktober': {
    title: 'Claimed STR Phase 4 payment date of 30 October 2026 is not true',
    lead: 'According to the Ministry of Finance Malaysia (MOF), a payment schedule for Sumbangan Tunai Rahmah (STR) Phase 4 circulating on social media, which claims that payments will be made on 30 October 2026, is not true. Official information on STR payment dates and methods will only be announced through the official channels of the Ministry of Finance or the official STR portal.',
    alt: 'Illustration: the viral STR payment schedule',
  },
  'pengujian-siren-sistem-amaran-awal-tsunami-malaysia-pada-28': {
    title: 'Malaysian Tsunami Early Warning System siren test on 28 October 2026',
    lead: 'According to the Malaysian Meteorological Department (MET Malaysia), the sirens of the Malaysian National Tsunami Early Warning System (SAATNM) will be tested at selected locations on 28 October 2026. Residents nearby are asked not to panic if they hear the sirens during the test.',
    alt: 'A tsunami early warning siren',
  },
  'belanjawan-2027-budi-madani-terus-meringankan-kos-bahan-api': {
    title: 'Budget 2027: BUDI MADANI continues to ease fuel costs for the people',
    lead: 'According to the Ministry of Finance Malaysia (MOF), the government is continuing its efforts to ease the burden on the people through the BUDI MADANI initiative under Budget 2027, so that fuel subsidies are targeted fairly and equitably.',
    alt: 'Illustration: the BUDI MADANI initiative',
  },
  'video-tular-libatkan-tengku-mahkota-pahang-di-indonesia-adalah': {
    title: 'Viral video of the Pahang Tengku Mahkota in Indonesia is not true',
    lead: 'According to the Pahang Sultanate, the Pahang Palace has denied claims in a viral social media video about the involvement of the Tengku Mahkota of Pahang in Indonesia. The public is urged not to spread false information.',
    alt: 'Illustration: a viral video on social media',
  },
  'waspada-ramalan-cuaca-signifikan-di-semenanjung-dari-24-hingga': {
    title: 'Significant weather forecast for the Peninsula from 24 to 26 October 2026',
    lead: 'According to the Malaysian Meteorological Department (MET Malaysia), a significant weather warning has been issued for several areas in Peninsular Malaysia from 24 to 26 October 2026.',
    alt: 'Heavy rain in a city area',
  },
  'kerajaan-arah-henti-guna-aplikasi-navigasi-milik-israel': {
    title: 'Government orders a stop to the use of Israeli-owned navigation app',
    lead: 'According to the Prime Minister, Dato’ Seri Anwar Ibrahim, the government has directed that the use of certain navigation apps linked to or owned by Israeli entities be stopped, for reasons of security and national policy.',
    alt: 'A navigation app on a smartphone',
  },
  'sekolah-agama-negeri-di-selangor-beroperasi-seperti-biasa-pada': {
    title: 'State Religious Schools in Selangor open as usual on 21 October 2026',
    lead: 'According to the Selangor Islamic Religious Department (JAIS), State Religious Schools (SAN) in Selangor are open as usual on 21 October 2026, in line with current rules and safety guidelines.',
    alt: 'Pupils on school grounds',
  },
  'iklan-lesen-memandu-tanpa-ujian-jpj-adalah-tidak-benar': {
    title: 'Advert for a driving licence without a JPJ test is not true',
    lead: 'The Road Transport Department Malaysia (JPJ) strongly denies adverts that offer driving licence approval without having to sit the test.',
    alt: 'A driving school training car',
  },
  'status-pengoperasian-institusi-pendidikan-di-pulau-pinang': {
    title: 'Operating status of education institutions in Penang',
    lead: 'According to the Penang State Education Department (JPNPP), the operating status of education institutions in Penang is based on weather monitoring and the latest safety instructions.',
    alt: 'A school building',
  },
  'pengoperasian-institusi-pendidikan-di-bawah-jpn-selangor': {
    title: 'Operation of education institutions under JPN Selangor',
    lead: 'According to the Selangor State Education Department (JPN Selangor), schools under JPN Selangor are operating in line with official decisions and the advice of local authorities.',
    alt: 'School grounds',
  },
  'semua-institusi-pendidikan-kpm-di-wp-kuala-lumpur-beroperasi': {
    title: 'All KPM education institutions in Kuala Lumpur are open as usual',
    lead: 'According to the Federal Territory of Kuala Lumpur Education Department (JPWPKL), all education institutions under the Ministry of Education Malaysia (KPM) in Kuala Lumpur are open as usual, following the set school timetable.',
    alt: 'Pupils at school',
  },
  'pengujian-siren-saatnm-di-kuala-kurau-perak-pada-19': {
    title: 'SAATNM siren test in Kuala Kurau, Perak on 19 October 2026',
    lead: 'According to the Malaysian Meteorological Department (MET Malaysia), the sirens of the Malaysian National Tsunami Early Warning System (SAATNM) are being tested in Kuala Kurau, Perak on 19 October 2026. Residents nearby are advised not to panic during the test.',
    alt: 'A tsunami warning siren tower',
  },
  'dakwaan-bayaran-qr-dikenakan-caj-perkhidmatan-pada-1-november': {
    title: 'Claim of a service charge on QR payments from 1 November 2026 is not true',
    lead: 'According to the Ministry of Finance Malaysia (MOF), the claim that any payment made with a QR code will carry a service charge from 1 November 2026 is untrue and misleading.',
    alt: 'Illustration: paying with a QR code',
  },
  'perkembangan-terkini-siasatan-kualiti-bahan-api-ron95': {
    title: 'Latest on the investigation into RON95 fuel quality',
    lead: 'According to Caltex Malaysia, the company has taken note of the RON95 fuel quality issue and is carrying out a detailed investigation with the authorities to make sure the product meets the required standards.',
    alt: 'Fuel pumps at a petrol station',
  },
  'pengujian-siren-saatnm-di-mersing-johor-pada-16-oktober': {
    title: 'SAATNM siren test in Mersing, Johor on 16 October 2026',
    lead: 'According to the Malaysian Meteorological Department (MET Malaysia), the sirens of the Malaysian National Tsunami Early Warning System (SAATNM) were tested in Mersing, Johor on 16 October 2026 to keep the warning system ready at all times.',
    alt: 'A warning siren on the coast',
  },
  'penjelasan-ktmb-berhubung-kenderaan-memasuki-landasan-di-stesen-pelabuhan': {
    title: 'KTMB clarifies incident of a vehicle on the tracks at Pelabuhan Klang Station',
    lead: 'Malayan Railways Limited (KTMB) has issued a clarification on a public vehicle that entered the track area at Pelabuhan Klang Station, and reminds the public to follow safety guidelines at all times.',
    alt: 'A vehicle in a railway track area',
  },
  'harga-petrol-tanpa-subsidi-turun-5-sen-diesel-tanpa': {
    title: 'Unsubsidised petrol down 5 sen, unsubsidised diesel down 10 sen a litre',
    lead: 'According to the Ministry of Finance (MOF), based on the Automatic Pricing Mechanism (APM) formula, the retail price of unsubsidised petrol is down by 5 sen a litre, while unsubsidised diesel is down by 10 sen a litre.',
    alt: 'A petrol pump nozzle',
  },
  'institusi-pendidikan-kpm-di-wp-kuala-lumpur-diteruskan-seperti': {
    title: 'KPM education institutions in Kuala Lumpur continue as usual',
    lead: 'According to the Kuala Lumpur Education Department (JPWPKL), all education institutions under KPM in Kuala Lumpur continue to operate as usual.',
    alt: 'A school classroom',
  },
  'jpm-hal-ehwal-agama-kecam-serangan-ke-atas-lapangan': {
    title: 'JPM (Religious Affairs) condemns attack on King Khalid International Airport',
    lead: "According to the Prime Minister's Department (Religious Affairs), the government strongly condemns any attack on public infrastructure such as King Khalid International Airport.",
    alt: 'Illustration: an airport',
  },
  'semua-institusi-pendidikan-di-bawah-jpwpkl-dibuka-semula': {
    title: 'All education institutions under JPWPKL have reopened',
    lead: 'According to a media statement by the Kuala Lumpur Education Department (JPWPKL), all education institutions under JPWPKL have fully reopened in line with the required safety and health procedures.',
    alt: 'Pupils back at school',
  },
};
