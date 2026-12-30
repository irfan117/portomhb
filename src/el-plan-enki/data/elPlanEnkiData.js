/**
 * EL PLAN ENKI — DATA REPOSITORY
 * The one-man operation.
 * Concept: 9 fictional Money Heist personas, all played by one guy: Enki.
 */

export const organizationProfile = {
  codename: "EL PLAN ENKI",
  subtitle: "The one-man operation.",
  tagline: "One face. Many cringe. Zero regret.",
  founder: "Enki",
  manifestoLead:
    "Awalnya niatnya bikin organisasi rahasia biar kelihatan keren. Ujung-ujungnya malah sadar: ngurusin satu kepala aja udah ribet, apalagi sembilan. Jadi ya sudah, semua jabatan aku pegang sendiri. Nggak ada drama grup WA.",
  headlineFounder:
    "Kenapa repot cari tim kalau nyalahin diri sendiri lebih cepat?",
  founderPhilosophy:
    "Rapat sembilan orang itu sebenarnya cuma monolog panjang dengan baju ganti-ganti. Minimal kalau semua setuju, itu karena memang cuma aku yang hadir.",
  personnelCount: "01",
  identitiesCount: "09",
  clearanceLevel: "LEVEL 5 (KATANYA)",
  caseStatus: "BELUM KELAR-KELAR",
  photos: {
    founder: "/el-plan-enki/personnel/founder.jpg",
    daliCover: "/el-plan-enki/personnel/dali_cover.jpg",
    finalFrame: "/el-plan-enki/personnel/final.jpg",
  },
  stats: [
    { label: "Jumlah Orang", value: "01" },
    { label: "Jumlah Jabatan", value: "09" },
    { label: "Drama Internal", value: "0%" },
    { label: "Gengsi", value: "Ketinggian" },
    { label: "Status Pengganti", value: "Nggak Ada" },
  ]
};

export const crewPersonnel = [
  {
    code: "01",
    codename: "BERLIN",
    titleRole: "The Director",
    department: "Urusan Gaya & Rapat Formal",
    realIdentity: "Enki",
    traits: ["Sok Elegan", "Perfeksionis", "Banyak Gaya", "Sadar Kamera"],
    catchphrase:
      "Kalau rencana berantakan, ya setidaknya tetap pakai tuksedo biar fotonya bagus.",
    cinematicMotto: {
      text: "Hasil boleh diragukan, tapi setelan jas jangan sampai kusut.",
      context: "Catatan Berlin — Sebelum Foto"
    },
    status: "ACTIVE // IN COMMAND",
    clearance: "CLEARANCE: VIP",
    photo: "/el-plan-enki/personnel/berlin.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin_alt.jpg",
    visualSignature: "Tuksedo hitam, dasi kupu-kupu, cincin, dan pita merah di kerah.",
    bankSector: "LVL 03 — Ruang Direksi",
    dossier: {
      profileSummary:
        "Versi diri yang merasa setiap ruangan adalah karpet merah. Bisa telat 15 menit cuma karena masih benerin dasi kupu-kupu.",
      specialty: "Pidato panjang, rapat yang bisa jadi chat, dan jaga wibawa.",
      equipment: "Tuksedo hitam, dasi kupu-kupu, dan pita merah.",
      flaw: "Lebih fokus ke lighting ruangan daripada isi agenda.",
      investigationNote: "Sidik jari di cangkir kopi ruang direksi ternyata sama persis dengan milik Río."
    }
  },
  {
    code: "02",
    codename: "TOKYO",
    titleRole: "The Chaos Engine",
    department: "Improvisasi & Panik Dadakan",
    realIdentity: "Enki",
    traits: ["Impulsif", "Spontan", "Nggak Sabaran", "Dramatis"],
    catchphrase:
      "Kalau semua berjalan terlalu mulus, rasanya kayak ada yang kelewat. Mending dibikin agak heboh.",
    cinematicMotto: {
      text: "Rencana di kertas itu rapi sampai ketemu mood malam hari.",
      context: "Log Lapangan — Malam Hujan"
    },
    status: "HIGH VOLATILITY",
    clearance: "CLEARANCE: RISKY",
    photo: "/el-plan-enki/personnel/tokyo.jpg",
    altPhoto: "/el-plan-enki/personnel/dali_cover.jpg",
    visualSignature: "Mantel gelap di jalanan basah berlatar lampu neon malam.",
    bankSector: "LVL 04 — Atap & Evakuasi",
    dossier: {
      profileSummary:
        "Muncul setiap kali rencana mulai terasa terlalu membosankan. Sumber utama kenapa rencana awal jarang bertahan lebih dari lima menit.",
      specialty: "Bikin keputusan dadakan dan cari jalan keluar belakangan.",
      equipment: "Mantel gelap, nekat, dan timing yang jarang pas.",
      flaw: "Suka neken tombol dulu, baru baca tulisannya.",
      investigationNote: "Kamera jalanan distrik neon nangkap wajah yang sama persis dengan The Professor."
    }
  },
  {
    code: "03",
    codename: "RÍO",
    titleRole: "Digital Operations",
    department: "Teknis, Bug & Ngemil",
    realIdentity: "Enki",
    traits: ["Teknis", "Praktis", "Doyan Ngemil"],
    catchphrase:
      "Bukan nggak mau benerin error-nya, tapi nunggu mood sama camilannya pas dulu.",
    cinematicMotto: {
      text: "Di komputerku jalan kok. Masalah di server bukan urusan perasaanku.",
      context: "Log Terminal #03"
    },
    status: "ONLINE // SNACKING",
    clearance: "CLEARANCE: ROOT",
    photo: "/el-plan-enki/personnel/rio.jpg",
    altPhoto: "/el-plan-enki/personnel/professor.jpg",
    visualSignature: "Hoodie hitam santai di meja sambil pegang camilan.",
    bankSector: "LVL 02 — Ruang Server",
    dossier: {
      profileSummary:
        "Bagian yang ngurusin server, jaringan, Docker, FastAPI, dan Next.js — kadang sambil makan, kadang sambil bingung sendiri kenapa kodenya tadi jalan.",
      specialty: "Bongkar-pasang sistem, baca log jam 2 pagi, dan ngabisin stok snack.",
      equipment: "Hoodie hitam, laptop, dan sebungkus camilan.",
      flaw: "Suka refactor kode padahal deadline tinggal bentar.",
      investigationNote: "Bungkus camilan di dekat rak server cuma punya satu sidik jari: Enki."
    }
  },
  {
    code: "04",
    codename: "NAIROBI",
    titleRole: "The Strategist",
    department: "Produksi & Kontrol Kualitas",
    realIdentity: "Enki",
    traits: ["Rapi", "Teliti", "Gaspol"],
    catchphrase:
      "Panik itu nggak bikin kerjaan kelar. Mending beresin satu-satu, baru ngeluh belakangan.",
    cinematicMotto: {
      text: "Kalau bisa rapi sekarang, kenapa harus nunggu revisi ke-4?",
      context: "Catatan Produksi — Lantai 02"
    },
    status: "ON SCHEDULE",
    clearance: "CLEARANCE: QA",
    photo: "/el-plan-enki/personnel/nairobi.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Jubah hitam-merah di balkon atas dengan postur siaga.",
    bankSector: "LVL 02 — Ruang Cetak",
    dossier: {
      profileSummary:
        "Satu-satunya bagian dari diriku yang benar-benar ngecek detail, timeline, dan daftar tugas sebelum semuanya kebablasan.",
      specialty: "Rapihin kekacauan Tokyo dan ngecek ulang kerjaan sendiri.",
      equipment: "Jubah komando merah-hitam dan checklist yang panjangnya nggak ngotak.",
      flaw: "Susah tidur kalau ada satu elemen geser dua piksel.",
      investigationNote: "Tulisan tangan di catatan produksi sama persis dengan milik Berlin."
    }
  },
  {
    code: "05",
    codename: "DENVER",
    titleRole: "The Noise Maker",
    department: "Cairin Suasana & Ketawa Nggak Jelas",
    realIdentity: "Enki",
    traits: ["Ekspresif", "Santai", "Humor Receh"],
    catchphrase:
      "Kalau suasana udah kelewat tegang, biasanya tinggal tunggu aku ketawa sendiri.",
    cinematicMotto: {
      text: "Situasi boleh serius, tapi muka jangan ikut stres.",
      context: "Rekaman Audio Lobi"
    },
    status: "LOUD & PRESENT",
    clearance: "CLEARANCE: LEVEL 3",
    photo: "/el-plan-enki/personnel/denver.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin_alt.jpg",
    visualSignature: "Jas gelap, kerah putih kebuka, kalung rantai, dan senyum tengil.",
    bankSector: "LVL 01 — Lobi Utama",
    dossier: {
      profileSummary:
        "Datang tanpa diminta buat ngurangin ketegangan lewat komentar nggak penting dan tawa yang nggak ada remnya.",
      specialty: "Mencairkan suasana canggung dan bikin orang lupa tadi lagi marah.",
      equipment: "Jas kasual kerah terbuka dan stok jokes receh.",
      flaw: "Nggak bisa tahan ketawa pas bagian paling serius.",
      investigationNote: "Foto kamera lobi menunjukkan struktur wajah 100% cocok dengan Helsinki."
    }
  },
  {
    code: "06",
    codename: "HELSINKI",
    titleRole: "The Enforcer",
    department: "Jaga Pintu & Minim Bicara",
    realIdentity: "Enki",
    traits: ["Kalem", "Tegas", "Irit Kata"],
    catchphrase:
      "Nggak usah banyak jelasin. Kalau udah bilang nggak, ya nggak.",
    cinematicMotto: {
      text: "Diam itu hemat tenaga.",
      context: "Pos Gerbang Depan"
    },
    status: "ON GUARD",
    clearance: "CLEARANCE: GATE",
    photo: "/el-plan-enki/personnel/helsinki.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Kacamata hitam, kaus hitam, tangan bersedekap di depan gedung.",
    bankSector: "LVL 01 — Barikade Depan",
    dossier: {
      profileSummary:
        "Mode irit energi. Berdiri bersedekap dengan kacamata hitam sambil mikir nanti malam mau makan apa.",
      specialty: "Jaga perimeter dan balas chat cukup dengan satu huruf.",
      equipment: "Kacamata hitam dan muka datar.",
      flaw: "Susah dibedain lagi serius apa lagi ngantuk.",
      investigationNote: "Bentuk rahang dan bahu di balik kacamata sama persis dengan anggota lain."
    }
  },
  {
    code: "07",
    codename: "OSLO",
    titleRole: "Silent Operations",
    department: "Mode Hening & Tanpa Jejak",
    realIdentity: "Enki",
    traits: ["Pendiam", "Rapi", "Efisien"],
    catchphrase:
      "Nggak semua hal perlu dikomentarin. Kadang cukup lihat, beresin, lalu pulang.",
    cinematicMotto: {
      text: "Kerja diam-diam, biar yang heboh bagian orang lain.",
      context: "Arsip #07"
    },
    status: "SILENT MODE",
    clearance: "CLEARANCE: SHADOW",
    photo: "/el-plan-enki/personnel/oslo.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin.jpg",
    visualSignature: "Jubah hitam panjang dan sarung tangan putih bersih.",
    bankSector: "LVL 04 — Pengawasan",
    dossier: {
      profileSummary:
        "Muncul tanpa bunyi, selesai tanpa heboh, pulang tanpa pamit. Versi paling efisien saat baterai sosial lagi 5%.",
      specialty: "Kerja fokus tanpa notifikasi dan bersih tanpa ribut.",
      equipment: "Sarung tangan putih dan jubah hitam.",
      flaw: "Saking tenangnya, kadang nggak sadar udah ditungguin.",
      investigationNote: "Pakai sarung tangan putih, tapi data absensi tetap atas nama Enki."
    }
  },
  {
    code: "08",
    codename: "MOSCOW",
    titleRole: "The Engineer",
    department: "Bongkar Fondasi & Kerja Kasar",
    realIdentity: "Enki",
    traits: ["Praktis", "Tahan Banting", "Solutif"],
    catchphrase:
      "Kalau atasnya ribet, coba cek dulu bagian bawahnya. Biasanya ada yang lupa dikencengin.",
    cinematicMotto: {
      text: "Tembok tebal itu cuma masalah waktu dan alat yang bener.",
      context: "Catatan Bawah Tanah"
    },
    status: "DIGGING",
    clearance: "CLEARANCE: FOUNDRY",
    photo: "/el-plan-enki/personnel/moscow.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Jaket cokelat lapangan dengan sarung tangan kerja di tangan.",
    bankSector: "LVL 00 — Brankas & Terowongan",
    dossier: {
      profileSummary:
        "Yang paling rajin ngurusin fondasi dari bawah sementara yang lain sibuk foto di lantai atas.",
      specialty: "Ngecek struktur, gali akar masalah, dan kerja tanpa banyak teori.",
      equipment: "Jaket lapangan cokelat dan sarung tangan kulit.",
      flaw: "Pasti berhenti jam 4 sore buat bikin kopi.",
      investigationNote: "Sarung tangan kerja ditemukan satu rak dengan tuksedo Berlin."
    }
  },
  {
    code: "09",
    codename: "THE PROFESSOR",
    titleRole: "Mastermind",
    department: "Rencana A Sampai Z",
    realIdentity: "Enki",
    traits: ["Mikiran", "Kalkulatif", "Overthinking"],
    catchphrase:
      "Kalau kelihatan nggak ngapa-ngapain, biasanya lagi mikirin skenario cadangan yang mungkin nggak pernah kepakai.",
    cinematicMotto: {
      text: "Bikin rencana itu gampang. Bagian susahnya nggak ketiduran pas ngejalanin.",
      context: "Buku Catatan El Plan Enki"
    },
    status: "OVERTHINKING",
    clearance: "CLEARANCE: ADMIN",
    photo: "/el-plan-enki/personnel/professor.jpg",
    altPhoto: "/el-plan-enki/personnel/professor_alt.jpg",
    visualSignature: "Kacamata bulat kawat dan ekspresi lagi ngitung kemungkinan.",
    bankSector: "LVL 03 — Pusat Kontrol",
    dossier: {
      profileSummary:
        "Otak di balik sembilan identitas ini. Punya banyak rencana cadangan, lengkap dengan daftar alasan kalau ternyata lupa eksekusi.",
      specialty: "Bikin skema rumit, evaluasi panjang, dan ngobrol sama diri sendiri.",
      equipment: "Kacamata bulat, maket bank 3D, dan catatan penuh coretan.",
      flaw: "Sering debat cukup serius sama ide sendiri.",
      investigationNote: "Cuma ganti kacamata, tapi tetap aja ketahuan itu Enki."
    }
  }
];

export const investigationEvidence = {
  headline: "SEMBILAN NAMA. SATU ORANG.",
  narrativeLead:
    "Setelah dicek ulang, sembilan tersangka dari lantai berbeda ternyata sama-sama pesan kopi pakai rekening yang sama.",
  narrativePunchline:
    "Sidik jarinya sama. Gaya tulisnya sama. Jam tidurnya juga sama-sama kacau.",
  bigRevealStamp: "SEMUANYA TERNYATA: ENKI",
  finalDeduction:
    "Tidak ada sindikat. Cuma satu orang dengan lemari baju yang agak kebanyakan dan waktu luang yang cukup fleksibel.",
  evidencePoints: [
    {
      id: "EV-01",
      title: "Sidik Jari",
      finding: "Dari atap sampai ruang brankas, sidik jari yang ketemu cuma satu.",
      status: "100% SAMA",
      stamp: "MATCH"
    },
    {
      id: "EV-02",
      title: "Log CCTV",
      finding: "Nggak pernah ada dua anggota yang muncul di layar pada detik yang sama.",
      status: "GANTIAN BAJU",
      stamp: "VERIFIED"
    },
    {
      id: "EV-03",
      title: "Properti & Kacamata",
      finding: "Beda antara The Professor, Berlin, dan Moscow ternyata cuma di aksesori.",
      status: "ORANG YANG SAMA",
      stamp: "CONFIRMED"
    },
    {
      id: "EV-04",
      title: "Rekening Tujuan",
      finding: "Semua transaksi tetap masuk ke satu dompet yang sama: punya Enki.",
      status: "SOLO PLAYER",
      stamp: "EXPOSED"
    }
  ]
};

export const operationRoomLogs = [
  { time: "02:14:09", operative: "BERLIN", sector: "LVL 03", text: "Tuksedo masih rapi. Itu poin paling penting malam ini." },
  { time: "02:14:15", operative: "TOKYO", sector: "LVL 04", text: "Di atap agak sepi. Rasanya pengen improvisasi dikit." },
  { time: "02:14:22", operative: "NAIROBI", sector: "LVL 02", text: "Tolong jangan improvisasi dulu, jadwal lantai dua belum beres." },
  { time: "02:14:31", operative: "RÍO", sector: "LVL 02", text: "Sistem udah aman. Ngomong-ngomong, camilan di meja server habis." },
  { time: "02:14:40", operative: "DENVER", sector: "LVL 01", text: "Polisi di luar kayaknya bingung kenapa potongan rambut kita semua mirip." },
  { time: "02:14:48", operative: "HELSINKI", sector: "LVL 01", text: "Pintu aman. Kacamata masih dipakai walau agak gelap." },
  { time: "02:14:52", operative: "OSLO", sector: "LVL 04", text: "... (cuma ngangguk)" },
  { time: "02:14:59", operative: "MOSCOW", sector: "LVL 00", text: "Bagian bawah masih aman. Jam empat nanti aku istirahat ngopi." },
  { time: "02:15:08", operative: "THE PROFESSOR", sector: "HQ UPLINK", text: "Tenang, semuanya masih sesuai catatan. Minimal halaman 1 sampai 3." },
  { time: "02:15:20", operative: "ENKI", sector: "ALL SECTORS", text: "Rapat selesai. Nggak ada yang protes karena emang nggak ada orang lain." },
];

export const manifestoQuotes = [
  {
    category: "Catatan Pribadi",
    quote: "Nggak ada pengkhianatan kalau emang nggak ada rekan tim. Cuma kadang lupa sendiri naruh kacamata di mana.",
    attribution: "Enki — Notula Rapat Tunggal"
  },
  {
    category: "Fakta Lapangan",
    quote: "Ada sembilan alasan buat bikin halaman ini. Kebetulan sembilan-sembilannya pakai wajah yang sama.",
    attribution: "Enki — File No. 001"
  },
  {
    category: "Multi-Persona",
    quote: "Orang lain bangun reputasi pelan-pelan. Aku langsung bikin sembilan akun biar rame.",
    attribution: "Enki — Memo Internal"
  },
  {
    category: "Kepercayaan Diri",
    quote: "Sombong itu masalah kalau nggak ada buktinya. Untungnya stok foto di folder lumayan banyak.",
    attribution: "Enki — Arsip Visual"
  },
  {
    category: "Strategi",
    quote: "Rencana besar nggak butuh rapat panjang. Butuh baju ganti yang cepat sama sedikit rasa nggak tahu malu.",
    attribution: "The Professor — Catatan Kecil"
  },
  {
    category: "Jujur Aja",
    quote: "Bukan cari validasi sih. Tapi kalau mau bilang ini keren, ya nggak bakal ditolak juga.",
    attribution: "Enki — Komentar Bebas"
  },
  {
    category: "Rapat Internal",
    quote: "Kalau kelihatan lagi ngomong sendiri, tolong jangan diganggu — divisi lagi evaluasi.",
    attribution: "Enki — Ruang Komando"
  },
  {
    category: "Penutup",
    quote: "One face. Many cringe. Zero regret.",
    attribution: "El Plan Enki"
  }
];
