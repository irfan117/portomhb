/**
 * EL PLAN ENKI — DATA REPOSITORY
 * The one-man operation.
 * Concept: 9 distinct Money Heist personas, all played by Enki.
 */

export const organizationProfile = {
  codename: "EL PLAN ENKI",
  subtitle: "The one-man operation.",
  tagline: "One face. Many cringe. Zero regret.",
  founder: "Enki",
  manifestoLead:
    "Sembilan nama sandi, sembilan jabatan, satu orang di balik semuanya. Terlalu rapi untuk dibilang iseng, terlalu repot kalau benar-benar rekrut tim.",
  headlineFounder:
    "Di balik struktur sembilan orang ini, cuma ada satu meja yang dipakai.",
  founderPhilosophy:
    "Orang biasanya bentuk tim supaya bisa bagi tugas. Aku bikin sembilan peran supaya nggak perlu negosiasi sama siapa pun.",
  personnelCount: "01",
  identitiesCount: "09",
  clearanceLevel: "LEVEL 5 // SOLE ACCESS",
  caseStatus: "UNRESOLVED",
  photos: {
    founder: "/el-plan-enki/personnel/founder.jpg",
    daliCover: "/el-plan-enki/personnel/dali_cover.jpg",
    finalFrame: "/el-plan-enki/personnel/final.jpg",
  },
  stats: [
    { label: "Personel Aktif", value: "01" },
    { label: "Nama Sandi", value: "09" },
    { label: "Konflik Internal", value: "0%" },
    { label: "Status Rekrutmen", value: "Closed" },
    { label: "Pengganti", value: "Tidak Ada" },
  ]
};

export const crewPersonnel = [
  {
    code: "01",
    codename: "BERLIN",
    titleRole: "The Director",
    department: "Executive Command & Aesthetics",
    realIdentity: "Enki",
    traits: ["Aristokrat", "Tegas", "Sadar Gaya", "Kalkulatif"],
    catchphrase:
      "Operasi tanpa standar cuma jadi keributan. Kalau aku memimpin, semuanya harus berjalan rapi sampai detail terakhir.",
    cinematicMotto: {
      text: "Hasil yang baik butuh disiplin; hasil yang diingat butuh selera.",
      context: "Catatan Komando — Sektor Eksekutif"
    },
    status: "ACTIVE // IN COMMAND",
    clearance: "CLEARANCE: SUPREME",
    photo: "/el-plan-enki/personnel/berlin.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin_alt.jpg",
    visualSignature: "Tuksedo hitam, dasi kupu-kupu, cincin emas, dan pita merah di kerah.",
    bankSector: "LVL 03 — Executive Suite",
    dossier: {
      profileSummary:
        "Memegang kendali ruangan dengan tenang dan sedikit angkuh. Standarnya tinggi, toleransinya tipis, dan penampilannya jarang lepas dari kontrol.",
      specialty: "Kontrol situasi, negosiasi bertekanan tinggi, dan arahan eksekutif.",
      equipment: "Tuksedo hitam, dasi kupu-kupu sutra, dan pita merah.",
      flaw: "Tidak mau berkompromi soal estetika, bahkan saat waktu mepet.",
      investigationNote: "Sidik jari pada gelas di ruang direksi identik dengan berkas milik Río."
    }
  },
  {
    code: "02",
    codename: "TOKYO",
    titleRole: "The Chaos Engine",
    department: "Field Action & Improvisation",
    realIdentity: "Enki",
    traits: ["Impulsif", "Berani", "Spontan", "Cepat"],
    catchphrase:
      "Kalau semuanya terlalu tenang, berarti ada sesuatu yang belum bergerak. Kadang situasi butuh satu langkah nekat.",
    cinematicMotto: {
      text: "Rencana di atas kertas jarang selamat setelah lampu mulai menyala.",
      context: "Catatan Lapangan — Sektor Malam"
    },
    status: "HIGH VOLATILITY",
    clearance: "CLEARANCE: DANGER",
    photo: "/el-plan-enki/personnel/tokyo.jpg",
    altPhoto: "/el-plan-enki/personnel/dali_cover.jpg",
    visualSignature: "Mantel gelap di bawah hujan malam berlatar lampu neon.",
    bankSector: "LVL 04 — Rooftop & Extraction",
    dossier: {
      profileSummary:
        "Bergerak cepat berdasarkan insting. Saat rencana mulai macet, Tokyo memilih ambil risiko daripada menunggu instruksi berikutnya.",
      specialty: "Improvisasi lapangan, pergerakan cepat, dan pengalihan perhatian.",
      equipment: "Mantel tahan hujan, radio darurat, dan respons instan.",
      flaw: "Sering bertindak sebelum sempat menghitung ulang konsekuensinya.",
      investigationNote: "Tangkapan kamera jalanan menunjukkan struktur wajah yang sama dengan The Professor."
    }
  },
  {
    code: "03",
    codename: "RÍO",
    titleRole: "Digital Operations",
    department: "Systems, Signals & Infrastructure",
    realIdentity: "Enki",
    traits: ["Teknis", "Cepat Belajar", "Analitis"],
    catchphrase:
      "Setiap sistem punya titik lemah. Tugasku bukan menebak, tapi mencari celah mana yang paling cepat dibuka.",
    cinematicMotto: {
      text: "Keamanan sekuat apa pun tetap bergantung pada kode yang ditulis manusia.",
      context: "Log Terminal #03"
    },
    status: "ROOT ACCESS",
    clearance: "CLEARANCE: CYBER",
    photo: "/el-plan-enki/personnel/rio.jpg",
    altPhoto: "/el-plan-enki/personnel/professor.jpg",
    visualSignature: "Hoodie hitam kasual di ruang kerja teknis.",
    bankSector: "LVL 02 — Cyber & Server Room",
    dossier: {
      profileSummary:
        "Menangani seluruh jalur digital, jaringan, dan kamera pengawas. Terbiasa membongkar alur Next.js, FastAPI, Laravel, dan Docker dalam kondisi tenang.",
      specialty: "Infiltrasi jaringan, pemantauan sinyal, dan kontrol infrastruktur.",
      equipment: "Hoodie hitam, terminal kustom, dan akses jaringan internal.",
      flaw: "Sulit menahan diri untuk tidak merapikan sistem yang berantakan di tengah operasi.",
      investigationNote: "Akses terminal di ruang server terdaftar atas sidik jari tunggal: Enki."
    }
  },
  {
    code: "04",
    codename: "NAIROBI",
    titleRole: "The Strategist",
    department: "Production & Quality Control",
    realIdentity: "Enki",
    traits: ["Disiplin", "Teliti", "Berorientasi Hasil"],
    catchphrase:
      "Kekacauan cuma menurunkan ritme kerja. Selama produksi tetap rapi dan target jalan, sisanya bisa dibereskan.",
    cinematicMotto: {
      text: "Uang tidak keluar dari teriakan, tapi dari mesin yang dijaga tepat waktu.",
      context: "Protokol Produksi — Sektor 02"
    },
    status: "ON SCHEDULE",
    clearance: "CLEARANCE: CRITICAL",
    photo: "/el-plan-enki/personnel/nairobi.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Jubah hitam-merah di balkon pengawasan lantai produksi.",
    bankSector: "LVL 02 — Printing Hall",
    dossier: {
      profileSummary:
        "Memastikan setiap tahapan selesai sesuai jadwal dan standar mutu. Tenang menghadapi tekanan, tegas saat ada pekerjaan yang meleset.",
      specialty: "Manajemen ritme produksi, kontrol mutu, dan eksekusi logistik.",
      equipment: "Jubah komando merah-hitam dan log produksi presisi.",
      flaw: "Tidak menerima hasil setengah jadi, sekecil apa pun selisihnya.",
      investigationNote: "Tulisan tangan pada lembar kontrol mutu cocok dengan arsip milik Berlin."
    }
  },
  {
    code: "05",
    codename: "DENVER",
    titleRole: "The Noise Maker",
    department: "Frontline Presence & Disruption",
    realIdentity: "Enki",
    traits: ["Ekspresif", "Spontan", "Percaya Diri"],
    catchphrase:
      "Kalau situasi sudah kelewat kaku, biar aku yang masuk. Kadang satu tawa di waktu yang salah sudah cukup bikin lawan bingung.",
    cinematicMotto: {
      text: "Tidak semua tekanan harus dijawab dengan muka tegang.",
      context: "Rekaman Audio Atrium"
    },
    status: "ACOUSTIC DISRUPTION",
    clearance: "CLEARANCE: LEVEL 3",
    photo: "/el-plan-enki/personnel/denver.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin_alt.jpg",
    visualSignature: "Jas gelap, kerah putih terbuka, kalung rantai, dan senyum santai.",
    bankSector: "LVL 01 — Grand Foyer",
    dossier: {
      profileSummary:
        "Menjaga garis depan dengan gaya lepas dan penuh percaya diri. Tahu cara mengambil alih perhatian ruangan tanpa perlu banyak teori.",
      specialty: "Kontrol situasi lobi, intimidasi santai, dan pemecah ketegangan.",
      equipment: "Setelan jas kasual malam dan kehadiran yang sulit diabaikan.",
      flaw: "Mudah terpancing ketika keadaan mulai terlalu dramatis.",
      investigationNote: "Analisis foto atrium menunjukkan kecocokan biometrik penuh dengan Helsinki."
    }
  },
  {
    code: "06",
    codename: "HELSINKI",
    titleRole: "The Enforcer",
    department: "Fortification & Perimeter Security",
    realIdentity: "Enki",
    traits: ["Tegas", "Tenang", "Sedikit Bicara"],
    catchphrase:
      "Aku tidak perlu menjelaskan dua kali. Selama pos ini dijaga, tidak ada yang lewat tanpa izin.",
    cinematicMotto: {
      text: "Tugas sederhana: jaga pintu, tutup celah, tetap tenang.",
      context: "Pos Pertahanan Depan"
    },
    status: "WALL ACTIVE",
    clearance: "CLEARANCE: SECURITY",
    photo: "/el-plan-enki/personnel/helsinki.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Kacamata hitam, kaus hitam, lengan bersedekap di depan gedung.",
    bankSector: "LVL 01 — Barricade Line",
    dossier: {
      profileSummary:
        "Minim kata, stabil di bawah tekanan, dan tidak pernah meninggalkan titik jaga. Kehadirannya saja sudah cukup memperjelas batas.",
      specialty: "Pengamanan akses utama dan pertahanan perimeter.",
      equipment: "Kacamata hitam lapangan dan postur siaga penuh.",
      flaw: "Jarang memberi tanda sebelum memutuskan situasi harus berhenti.",
      investigationNote: "Proporsi rahang dan bahu di balik kacamata identik dengan seluruh personel lain."
    }
  },
  {
    code: "07",
    codename: "OSLO",
    titleRole: "Silent Operations",
    department: "Reconnaissance & Clean Exit",
    realIdentity: "Enki",
    traits: ["Pendiam", "Efisien", "Waspada"],
    catchphrase:
      "Tidak semua pekerjaan butuh komentar. Yang penting rapi, selesai, dan tidak meninggalkan jejak.",
    cinematicMotto: {
      text: "Operasi paling bersih adalah yang tidak menyisakan cerita.",
      context: "Arsip Pengawasan #07"
    },
    status: "SILENT MODE",
    clearance: "CLEARANCE: SHADOW",
    photo: "/el-plan-enki/personnel/oslo.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin.jpg",
    visualSignature: "Jubah hitam panjang dan sarung tangan putih tanpa residu.",
    bankSector: "LVL 04 — Overwatch Wing",
    dossier: {
      profileSummary:
        "Bekerja dalam senyap dan menjaga area belakang tetap bersih. Tidak pernah banyak bicara, namun selalu tepat posisi saat dibutuhkan.",
      specialty: "Pengawasan jarak jauh dan penghapusan jejak fisik.",
      equipment: "Sarung tangan putih bersih dan mantel hitam panjang.",
      flaw: "Terlalu tenang sampai sering luput dari perhitungan tim sendiri.",
      investigationNote: "Satu-satunya yang bersarung tangan putih, tetapi data identitas tetap mengarah ke Enki."
    }
  },
  {
    code: "08",
    codename: "MOSCOW",
    titleRole: "The Engineer",
    department: "Excavation & Structural Work",
    realIdentity: "Enki",
    traits: ["Praktis", "Pekerja Keras", "Realistis"],
    catchphrase:
      "Semua masalah besar punya fondasi yang jarang diperiksa. Selesaikan bagian bawahnya dulu, baru bicara hasil.",
    cinematicMotto: {
      text: "Beton setebal apa pun tetap punya jalur kalau digali dengan sabar.",
      context: "Cetak Biru Bawah Tanah"
    },
    status: "BREACH READY",
    clearance: "CLEARANCE: FOUNDRY",
    photo: "/el-plan-enki/personnel/moscow.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Jaket kulit cokelat dengan sarung tangan kerja di genggaman.",
    bankSector: "LVL 00 — Vault & Tunnel",
    dossier: {
      profileSummary:
        "Orang lapangan yang lebih percaya pada alat dan perhitungan struktur daripada pidato. Fokus membuka jalur keluar yang aman dan realistis.",
      specialty: "Penggalian jalur bawah tanah, struktur fisik, dan mekanik brankas.",
      equipment: "Jaket lapangan cokelat, sarung tangan kulit tebal, dan alat bor.",
      flaw: "Cenderung skeptis terhadap rencana yang terlalu bergantung pada keberuntungan.",
      investigationNote: "Serat sarung tangan di terowongan cocok dengan barang pribadi milik Enki."
    }
  },
  {
    code: "09",
    codename: "THE PROFESSOR",
    titleRole: "Mastermind",
    department: "Grand Strategy & Contingencies",
    realIdentity: "Enki",
    traits: ["Intelektual", "Kalkulatif", "Tenang"],
    catchphrase:
      "Kalau aku terlihat tidak melakukan apa-apa, biasanya orang lain sedang menjalankan bagian dari rencanaku.",
    cinematicMotto: {
      text: "Langkah terbaik selalu diputuskan jauh sebelum pihak lawan sadar permainan sudah dimulai.",
      context: "Buku Catatan El Plan Enki"
    },
    status: "IN CONTROL",
    clearance: "CLEARANCE: ABSOLUTE",
    photo: "/el-plan-enki/personnel/professor.jpg",
    altPhoto: "/el-plan-enki/personnel/professor_alt.jpg",
    visualSignature: "Kacamata bulat bingkai logam dengan tatapan tenang dan terukur.",
    bankSector: "LVL 03 — Control Center",
    dossier: {
      profileSummary:
        "Arsitek utama di balik sembilan nama sandi. Merancang alur gedung, jalur keluar, dan cadangan berlapis agar setiap variabel tetap berada dalam hitungan.",
      specialty: "Strategi makro, pembacaan skenario, dan kontrol negosiasi.",
      equipment: "Kacamata bulat kawat, maket bank 3D, dan buku catatan operasi.",
      flaw: "Terlalu terbiasa mengendalikan semua detail seorang diri.",
      investigationNote: "Hasil verifikasi biometrik di balik kacamata bulat: 100% Enki."
    }
  }
];

export const investigationEvidence = {
  headline: "SEMBILAN NAMA. SATU ORANG.",
  narrativeLead:
    "Penyelidikan awalnya memburu sindikat sembilan orang. Setelah semua bukti digabungkan, setiap jejak ternyata kembali ke satu identitas yang sama.",
  narrativePunchline:
    "Sidik jari sama. Tulisan tangan sama. Tidak pernah muncul bersamaan di kamera.",
  bigRevealStamp: "ALL MATCH: ENKI",
  finalDeduction:
    "Sembilan berkas tersangka tidak pernah punya sembilan orang di belakangnya. Semua nama sandi mengarah ke satu subjek: Enki.",
  evidencePoints: [
    {
      id: "EV-01",
      title: "Uji Sidik Jari",
      finding: "Dari atap hingga ruang brankas, pola sidik jari yang tercatat hanya satu.",
      status: "100% MATCH",
      stamp: "MATCH"
    },
    {
      id: "EV-02",
      title: "Sinkronisasi CCTV",
      finding: "Tidak ada dua personel yang pernah terlihat di frame yang sama pada waktu bersamaan.",
      status: "SINGLE SUBJECT",
      stamp: "VERIFIED"
    },
    {
      id: "EV-03",
      title: "Atribut & Kostum",
      finding: "Perbedaan visual antar-karakter hanya terletak pada setelan, kacamata, dan properti.",
      status: "SAME PERSON",
      stamp: "CONFIRMED"
    },
    {
      id: "EV-04",
      title: "Jejak Transaksi",
      finding: "Seluruh aliran biaya dan akses mengarah ke satu rekening tunggal.",
      status: "SOLO ACCOUNT",
      stamp: "EXPOSED"
    }
  ]
};

export const operationRoomLogs = [
  { time: "02:14:09", operative: "BERLIN", sector: "LVL 03", text: "Posisi lantai tiga terkendali. Pastikan transisi tetap rapi." },
  { time: "02:14:15", operative: "TOKYO", sector: "LVL 04", text: "Perimeter atap terlalu sepi. Aku siap bergerak kalau sinyal berubah." },
  { time: "02:14:22", operative: "NAIROBI", sector: "LVL 02", text: "Mesin cetak jalan sesuai jadwal. Jangan ganggu tempo di lantai dua." },
  { time: "02:14:31", operative: "RÍO", sector: "LVL 02", text: "Akses CCTV sudah dialihkan. Semua jalur komunikasi tetap terenkripsi." },
  { time: "02:14:40", operative: "DENVER", sector: "LVL 01", text: "Lobi aman. Polisi di luar masih sibuk menebak jumlah orang di dalam." },
  { time: "02:14:48", operative: "HELSINKI", sector: "LVL 01", text: "Pintu utama terkunci. Tidak ada pergerakan dari barikade." },
  { time: "02:14:52", operative: "OSLO", sector: "LVL 04", text: "... (konfirmasi senyap dari titik pengawasan)" },
  { time: "02:14:59", operative: "MOSCOW", sector: "LVL 00", text: "Struktur bawah tanah aman. Jalur keluar siap dipakai kapan pun." },
  { time: "02:15:08", operative: "THE PROFESSOR", sector: "HQ UPLINK", text: "Semua sektor tetap pada protokol. Tidak ada perubahan di menit terakhir." },
  { time: "02:15:20", operative: "ENKI", sector: "ALL SECTORS", text: "Evaluasi selesai. Sembilan saluran ditutup, kembali ke satu operator." },
];

export const manifestoQuotes = [
  {
    category: "Command",
    quote: "Masalah terbesar dalam kerja tim biasanya bukan kurang ide, tapi terlalu banyak suara yang arahnya beda.",
    attribution: "El Plan Enki — Catatan Pembuka"
  },
  {
    category: "Identity",
    quote: "Sembilan nama sandi dibuat bukan untuk menipu polisi, tapi untuk memberi ruang bagi karakter yang berbeda.",
    attribution: "Enki — Archive 001"
  },
  {
    category: "Strategy",
    quote: "Rencana yang bagus tetap terlihat sederhana dari luar, meskipun persiapannya memakan waktu jauh lebih lama.",
    attribution: "The Professor — Log Operasi"
  },
  {
    category: "Discipline",
    quote: "Kepercayaan diri cuma terlihat bagus kalau eksekusinya ikut rapi.",
    attribution: "Berlin — Memo Internal"
  },
  {
    category: "Execution",
    quote: "Satu orang bisa bergerak cepat, selama tidak sibuk berdebat dengan dirinya sendiri.",
    attribution: "Nairobi — Protokol Lantai 02"
  },
  {
    category: "Perspective",
    quote: "Aku tidak butuh pujian berlebihan. Cukup perhatikan detailnya.",
    attribution: "Enki — Dossier"
  },
  {
    category: "Field Note",
    quote: "Kalau semua sistem berjalan tanpa drama, berarti bagian yang membosankan sudah dikerjakan dengan benar.",
    attribution: "Río — Server Log"
  },
  {
    category: "Tagline",
    quote: "One face. Many cringe. Zero regret.",
    attribution: "El Plan Enki"
  }
];
