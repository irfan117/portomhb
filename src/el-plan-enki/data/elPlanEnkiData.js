/**
 * EL PLAN ENKI — DATA REPOSITORY
 * The One-Man Operation.
 * Concept: 9 distinct fictional criminal operatives, all secretly Enki.
 */

export const organizationProfile = {
  codename: "EL PLAN ENKI",
  subtitle: "The one-man operation.",
  tagline: "One Man. Nine Operatives. Zero Liability.",
  founder: "Enki",
  manifestoLead:
    "Aku mendirikan sebuah sindikat kriminal paling terorganisir di dunia. Merekrut sembilan personel terbaik. Memberikan mereka jabatan strategis. Lalu segera menyadari bahwa mempercayai manusia lain adalah kegagalan kalkulasi paling fatal. Jadi, aku memainkan semuanya sendiri.",
  headlineFounder:
    "Di balik setiap orkestrasi besar, ada satu orang yang menolak berkompromi.",
  founderPhilosophy:
    "Orang lemah membutuhkan rapat untuk merasa aman. Aku membentuk dewan direksi sembilan orang hanya agar perdebatan di kepalaku terdengar lebih demokratis.",
  personnelCount: "01",
  identitiesCount: "09",
  clearanceLevel: "LEVEL 5 OMNIPOTENT",
  caseStatus: "PERMANENTLY UNRESOLVED",
  photos: {
    founder: "/el-plan-enki/personnel/founder.jpg",
    daliCover: "/el-plan-enki/personnel/dali_cover.jpg",
    finalFrame: "/el-plan-enki/personnel/final.jpg",
  },
  stats: [
    { label: "Operative Count", value: "01" },
    { label: "Assigned Roles", value: "09" },
    { label: "Internal Disputes", value: "0%" },
    { label: "Ego Level", value: "Unreasonably High" },
    { label: "Replacement Status", value: "Impossible" },
  ]
};

export const crewPersonnel = [
  {
    code: "01",
    codename: "BERLIN",
    titleRole: "The Director",
    department: "Executive Command & High Aesthetics",
    realIdentity: "Enki",
    traits: ["Aristokrat", "Manipulatif", "Narsistik", "Penuh Perhitungan"],
    catchphrase:
      "Dia memimpin bukan karena disukai, tapi karena tidak ada orang lain di ruangan ini yang memiliki selera setinggi dirinya. Kematian adalah seni, dan dia adalah kuratornya.",
    cinematicMotto: {
      text: "Sebuah operasi tanpa keanggunan hanyalah keributan biasa. Kita di sini untuk mencetak sejarah, bukan sekadar uang.",
      context: "Catatan Komando Eksekutif — Bab I"
    },
    status: "ACTIVE // IN COMMAND",
    clearance: "CLEARANCE: SUPREME",
    photo: "/el-plan-enki/personnel/berlin.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin_alt.jpg",
    visualSignature: "Setelan tuksedo hitam malam, dasi kupu-kupu, cincin emas, dan pita merah di kerah jas.",
    bankSector: "LVL 03 — Executive Command Suite",
    dossier: {
      profileSummary:
        "Memandang setiap operasi penyusupan sebagai panggung malam gala. Mengenakan tuksedo resmi dengan pita merah di kerah bahkan saat alarm gedung berbunyi nyaring.",
      specialty: "Manipulasi psikologis, retorika teatrikal, dan komando ruang eksekutif.",
      equipment: "Tuksedo hitam pesanan khusus, dasi kupu-kupu sutra, cincin emas, dan pita merah.",
      flaw: "Membutuhkan waktu 15 menit ekstra sebelum evakuasi hanya untuk merapikan manset kemeja.",
      investigationNote: "Sidik jari pada gelas espresso di ruang direktur identik 100% dengan teknisi Río."
    }
  },
  {
    code: "02",
    codename: "TOKYO",
    titleRole: "The Chaos Engine",
    department: "Nocturnal Assault & High Voltage",
    realIdentity: "Enki",
    traits: ["Impulsif", "Spontan", "Berani", "Penuh Drama"],
    catchphrase:
      "Dibutuhkan satu orang impulsif untuk membakar rencana sempurna The Professor ketika situasi mulai membosankan. Aku adalah pemantik apinya.",
    cinematicMotto: {
      text: "Rencana yang sempurna itu membosankan sampai seseorang menyalakan percikan api di tengah hujan.",
      context: "Transmisi Lapangan Malam — Sektor Neon"
    },
    status: "HIGH VOLATILITY",
    clearance: "CLEARANCE: DANGER",
    photo: "/el-plan-enki/personnel/tokyo.jpg",
    altPhoto: "/el-plan-enki/personnel/dali_cover.jpg",
    visualSignature: "Mantel gelap di bawah hujan neon malam Tokyo dengan tatapan waspada.",
    bankSector: "LVL 04 — Rooftop Helipad & Extraction",
    dossier: {
      profileSummary:
        "Direkrut langsung dari jalanan basah berhiaskan lampu neon malam. Bertanggung jawab atas 87% lonjakan detak jantung seluruh tim dalam 5 menit pertama operasi.",
      specialty: "Evakuasi atap berkecepatan tinggi, pengalihan perhatian taktis, dan improvisasi ekstrem.",
      equipment: "Mantel hitam tahan hujan, pemancar frekuensi darurat, dan keberanian tanpa rem.",
      flaw: "Menganggap tombol darurat sebagai saran pembuka percakapan.",
      investigationNote: "Rekaman kamera jalanan di distrik neon menunjukkan struktur wajah yang sama persis dengan The Professor."
    }
  },
  {
    code: "03",
    codename: "RÍO",
    titleRole: "The Cyberspace Phantom",
    department: "Cyber Infrastructure & Signal Warfare",
    realIdentity: "Enki",
    traits: ["Teknis", "Cepat Belajar", "Problem Solver"],
    catchphrase:
      "Sistem keamanan Pentagon dibangun oleh insinyur bergaji tinggi. Aku membobolnya dengan satu tangan sambil memegang camilan murahan.",
    cinematicMotto: {
      text: "Sistem keamanan bank senilai jutaan dolar runtuh sambil kutemani sebungkus camilan manis.",
      context: "Log Terminal Server #03"
    },
    status: "ROOT ACCESS GRANTED",
    clearance: "CLEARANCE: CYBER 01",
    photo: "/el-plan-enki/personnel/rio.jpg",
    altPhoto: "/el-plan-enki/personnel/professor.jpg",
    visualSignature: "Hoodie hitam kasual, meretas protokol keamanan sambil menikmati camilan dengan tenang.",
    bankSector: "LVL 02 — Cyber Core & Server Rack",
    dossier: {
      profileSummary:
        "Mampu melumpuhkan enkripsi satelit dalam 12 detik sambil mengunyah camilan di meja kantin, lalu menghabiskan 40 menit mengkritik arsitektur Docker, FastAPI, dan Next.js milik target.",
      specialty: "Infiltrasi jaringan terenkripsi, pembajakan kamera CCTV, dan orkestrasi kontainer Linux.",
      equipment: "Hoodie hitam, laptop terminal kustom, dan suplai camilan tak terbatas.",
      flaw: "Sering melakukan refactoring kode sistem alarm bank di tengah operasi berlangsung.",
      investigationNote: "Bungkus camilan yang tertinggal di ruang server memiliki sidik jari tunggal milik Enki."
    }
  },
  {
    code: "04",
    codename: "NAIROBI",
    titleRole: "The Industrial Empress",
    department: "Quality Assurance & Imperial Production",
    realIdentity: "Enki",
    traits: ["Strategis", "Teliti", "Berorientasi Hasil"],
    catchphrase:
      "Matriarki sejati. Mesin cetak uang tidak berjalan dengan keberanian; mesin itu berjalan dengan disiplin militan dan ancaman yang disampaikan dengan senyuman.",
    cinematicMotto: {
      text: "Detik demi detik adalah mata uang yang sesungguhnya. Tidak ada ruang untuk kesalahan cetak.",
      context: "Protokol Produksi Rotari — Sektor 02"
    },
    status: "OPERATIONAL PRECISION",
    clearance: "CLEARANCE: CRITICAL",
    photo: "/el-plan-enki/personnel/nairobi.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Jubah hitam-merah komando di balkon ketinggian dengan sabuk merah presisi.",
    bankSector: "LVL 02 — Rotary Printing Hall",
    dossier: {
      profileSummary:
        "Mengawasi jalannya produksi dari balkon atas dengan wibawa mutlak. Menolak kepanikan karena secara matematis panik menurunkan efisiensi output sebesar 34%.",
      specialty: "Kontrol mutu produksi presisi, manajemen tempo tim, dan audit logistik berlapis.",
      equipment: "Jubah komando merah-hitam, pengukur mikrometer serat kertas, dan jadwal detik-presisi.",
      flaw: "Pernah menunda waktu pelarian 45 detik hanya karena tumpukan palet miring 2 derajat.",
      investigationNote: "Gaya tulisan tangan pada buku log produksi identik sempurna dengan catatan milik Berlin."
    }
  },
  {
    code: "05",
    codename: "DENVER",
    titleRole: "The Unhinged Muscle",
    department: "Psychological Shock & Street Bravado",
    realIdentity: "Enki",
    traits: ["Ekspresif", "Spontan", "Humoris"],
    catchphrase:
      "Tertawa saat senapan diarahkan ke keningmu bukanlah tanda ketakutan—itu tanda bahwa kamu tahu peluru musuh terlalu lambat untuk menghentikanmu.",
    cinematicMotto: {
      text: "Tawa yang cukup keras bisa membuat negosiator di luar gedung lupa apa yang ingin mereka tuntut.",
      context: "Rekaman Audio Atrium Utama"
    },
    status: "ACOUSTIC DISRUPTION",
    clearance: "CLEARANCE: LEVEL 3",
    photo: "/el-plan-enki/personnel/denver.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin_alt.jpg",
    visualSignature: "Jas gelap dengan kerah kemeja putih terbuka, kalung rantai, dan senyum menantang.",
    bankSector: "LVL 01 — Grand Foyer & Atrium",
    dossier: {
      profileSummary:
        "Tampil dengan kerah kemeja putih terbuka lebar dan tangan di saku celana. Memiliki tawa ikonik yang sanggup meruntuhkan konsentrasi pasukan khusus di luar gedung.",
      specialty: "Pengendalian massa atrium, intimidasi santai, dan pemecah ketegangan instan.",
      equipment: "Setelan jas kasual malam, kalung rantai perak, dan tawa berfrekuensi tinggi.",
      flaw: "Tidak pernah bisa menahan tawa ketika mendengar rencana cadangan yang terlalu rumit.",
      investigationNote: "Analisis biometrik wajah dari kilatan kamera malam cocok 100% dengan Helsinki."
    }
  },
  {
    code: "06",
    codename: "HELSINKI",
    titleRole: "The Silent Fortress",
    department: "Heavy Fortification & Perimeter Guard",
    realIdentity: "Enki",
    traits: ["Tegas", "Tenang", "Tidak Banyak Bicara"],
    catchphrase: "Sepatah kata pun tidak keluar dari bibirnya. Jika Helsinki mulai bergerak, negosiasi dianggap selesai dan evakuasi jenazah resmi dimulai.",
    cinematicMotto: {
      text: "Pintu ini tidak akan terbuka kecuali aku yang mengizinkannya bernapas.",
      context: "Pos Pertahanan Gerbang Utama"
    },
    status: "IRON WALL ACTIVE",
    clearance: "CLEARANCE: LEVEL 4 TANK",
    photo: "/el-plan-enki/personnel/helsinki.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Kacamata hitam pekat, tangan bersedekap kokoh di depan lanskap gedung pencakar langit.",
    bankSector: "LVL 01 — Barricaded Colonnade",
    dossier: {
      profileSummary:
        "Berdiri bersedekap di depan plaza gedung tinggi bagaikan monumen baja. Berbicara rata-rata tiga kata per jam, namun setiap kata dipatuhi tanpa satu pun interupsi.",
      specialty: "Pertahanan barikade utama, pengamanan gerbang depan, dan ketenangan di bawah tekanan.",
      equipment: "Kacamata hitam taktis, kaus hitam lapangan, dan postur tubuh tak tergoyahkan.",
      flaw: "Menolak bergeser satu sentimeter pun dari titik jaga sebelum gilirannya selesai.",
      investigationNote: "Postur bahu dan struktur rahang di balik kacamata hitam identik dengan seluruh personel lain."
    }
  },
  {
    code: "07",
    codename: "OSLO",
    titleRole: "The Heavy Vanguard",
    department: "Stealth Reconnaissance & Zero Trace",
    realIdentity: "Enki",
    traits: ["Pendiam", "Misterius", "Efisien"],
    catchphrase: "Pilar beton yang menjaga koridor belakang. Tidak pernah mengeluh, tidak pernah ragu, dan tidak pernah meninggalkan saksi mata.",
    cinematicMotto: {
      text: "Jejak terbaik adalah jejak yang membuat penyelidik meragukan mata mereka sendiri.",
      context: "Arsip Operasi Bayangan #07"
    },
    status: "ZERO DECIBEL PROTOCOL",
    clearance: "CLEARANCE: SHADOW",
    photo: "/el-plan-enki/personnel/oslo.jpg",
    altPhoto: "/el-plan-enki/personnel/berlin.jpg",
    visualSignature: "Jubah hitam aristokrat dan sarung tangan putih bersih tanpa jejak sidik jari.",
    bankSector: "LVL 04 — Overwatch & Shadow Wing",
    dossier: {
      profileSummary:
        "Selalu mengenakan sarung tangan putih dan jubah hitam panjang. Menyelesaikan seluruh rute pengawasan malam tanpa meninggalkan satu pun sidik jari maupun suara langkah kaki.",
      specialty: "Infiltrasi senyap, pengawasan bayangan, dan pembersihan jejak forensik.",
      equipment: "Sarung tangan putih bebas residu, jubah hitam malam, dan jam tangan presisi.",
      flaw: "Terlalu hening hingga anggota tim lain sering terkejut saat ia tiba-tiba sudah duduk di sebelah mereka.",
      investigationNote: "Satu-satunya anggota yang memakai sarung tangan putih, namun DNA pada kerah jubah tetap milik Enki."
    }
  },
  {
    code: "08",
    codename: "MOSCOW",
    titleRole: "The Deep Miner",
    department: "Subterranean Excavation & Vault Mechanics",
    realIdentity: "Enki",
    traits: ["Praktis", "Pekerja Keras", "Solutif"],
    catchphrase:
      "Setiap brankas hanyalah dinding yang menunggu waktu untuk dilubangi. Aku menggali dari bawah saat mereka sibuk memandang pintu gerbang.",
    cinematicMotto: {
      text: "Beton bertulang setebal empat meter hanyalah teka-teki mekanika yang butuh kesabaran.",
      context: "Cetak Biru Terowongan Bawah Tanah"
    },
    status: "STRUCTURAL BREACH",
    clearance: "CLEARANCE: FOUNDRY",
    photo: "/el-plan-enki/personnel/moscow.jpg",
    altPhoto: "/el-plan-enki/personnel/founder.jpg",
    visualSignature: "Jaket kerja cokelat tangguh, dasi garis, menggenggam sarung tangan kulit konstruksi.",
    bankSector: "LVL 00 — Subterranean Vault & Tunnel",
    dossier: {
      profileSummary:
        "Tampil siap kerja dengan jaket kulit cokelat dan sarung tangan konstruksi tebal di genggaman. Ahli menembus dinding khazanah bawah tanah dan memastikan jalur keluar tetap kokoh.",
      specialty: "Rekayasa terowongan bawah tanah, pembobolan mekanis brankas, dan struktur hidrolik.",
      equipment: "Sarung tangan kulit suede tebal, jaket lapangan cokelat, dan peralatan bor termal.",
      flaw: "Selalu menghentikan mesin bor tepat pukul 16.00 untuk menyeduh kopi sore.",
      investigationNote: "Serat kulit sarung tangan konstruksi yang ditemukan di terowongan cocok dengan milik Enki."
    }
  },
  {
    code: "09",
    codename: "THE PROFESSOR",
    titleRole: "The Master Architect",
    department: "Grand Architecture & Contingency R&D",
    realIdentity: "Enki",
    traits: ["Intelektual", "Kalkulatif", "Penuh Strategi"],
    catchphrase:
      "Jika polisi merasa telah menemukan celah dalam rencanaku, itu karena aku meluangkan waktu tiga bulan untuk merancang celah tersebut agar mereka masuk ke dalamnya.",
    cinematicMotto: {
      text: "Catur tidak dimenangkan oleh bidak yang paling keras berteriak, melainkan oleh tangan yang menyusun papan sejak awal.",
      context: "Manuskrip El Plan Enki — Halaman Terakhir"
    },
    status: "OMNIPRESENT CONTROL",
    clearance: "CLEARANCE: ABSOLUTE ZERO",
    photo: "/el-plan-enki/personnel/professor.jpg",
    altPhoto: "/el-plan-enki/personnel/professor_alt.jpg",
    visualSignature: "Kacamata bulat bingkai logam ikonik dengan tatapan kalkulatif yang membaca 48 skenario sekaligus.",
    bankSector: "LVL 03 — Mastermind Uplink & All Sectors",
    dossier: {
      profileSummary:
        "Di balik kacamata bulat berbingkai tipis, ia merancang seluruh anatomi gedung, memperhitungkan 47 skenario darurat, dan memimpin 8 anggota tim yang ternyata adalah dirinya sendiri dalam kostum berbeda.",
      specialty: "Arsitektur strategi makro, simulasi probabilitas, dan manipulasi psikologi negosiasi.",
      equipment: "Kacamata bulat bingkai metalik, miniatur anatomi bank 3D, dan buku catatan bersandi.",
      flaw: "Sering berdebat sengit dengan dirinya sendiri saat rapat evaluasi malam.",
      investigationNote: "Dalang utama operasi. Hasil pemindaian retina di balik kacamata bulat adalah 100% Enki."
    }
  }
];

export const investigationEvidence = {
  headline: "SEMBILAN TERSANGKA. SATU SIDIK JARI.",
  narrativeLead:
    "Penyelidikan menemui jalan buntu. Sembilan tersangka di sembilan sektor gedung yang berbeda ternyata memesan kopi dengan nama rekening bank yang sama.",
  narrativePunchline:
    "Seluruh anggota memiliki sidik jari yang sama. Tulisan tangan yang sama. Bahkan kebiasaan buruk yang sama.",
  bigRevealStamp: "SUBJECT 01 THROUGH 09 SHARE IDENTICAL DNA: ENKI",
  finalDeduction:
    "Organisasi ini ternyata tidak memiliki sembilan anggota. Ia hanya memiliki satu orang dengan terlalu banyak waktu luang dan koleksi pakaian yang terlalu beragam.",
  evidencePoints: [
    {
      id: "EV-01",
      title: "Uji Biometrik Sidik Jari",
      finding: "Sembilan titik brankas dari atap hingga terowongan bawah tanah menghasilkan 1 sidik jari tunggal.",
      status: "100% IDENTICAL",
      stamp: "MATCH"
    },
    {
      id: "EV-02",
      title: "Anomali Sinkronisasi CCTV",
      finding: "Tidak pernah ada 2 personel yang terekam kamera di lantai yang sama pada detik yang bersamaan.",
      status: "CHRONO EXCLUSION",
      stamp: "VERIFIED"
    },
    {
      id: "EV-03",
      title: "Analisis Kostum & Kacamata",
      finding: "Perbedaan antara The Professor, Berlin, dan Moscow hanyalah kacamata bulat, tuksedo, dan sarung tangan.",
      status: "SAME PERSON",
      stamp: "CONFIRMED"
    },
    {
      id: "EV-04",
      title: "Rekening Pembagian Hasil",
      finding: "Sembilan bagian saham sindikat ditransfer menuju satu rekening tabungan atas nama Enki.",
      status: "SOLO RECIPIENT",
      stamp: "EXPOSED"
    }
  ]
};

export const operationRoomLogs = [
  { time: "02:14:09", operative: "BERLIN", sector: "LVL 03", text: "Aku mengumumkan secara resmi bahwa kerapian tuksedoku adalah alasan utama rencana ini berhasil." },
  { time: "02:14:15", operative: "TOKYO", sector: "LVL 04", text: "Situasi di atap terlalu tenang! Aku baru saja menyalakan suar merah agar helikopter punya pencahayaan dramatis." },
  { time: "02:14:22", operative: "NAIROBI", sector: "LVL 02", text: "Mesin rotari berjalan 100% presisi. Jangan ada yang mengganggu ritme cetak di lantai dua!" },
  { time: "02:14:31", operative: "RÍO", sector: "LVL 02", text: "Firewall bank sentral sudah kutembus sambil menghabiskan camilan. Ngomong-ngomong, siapa yang menulis kode CSS mereka?" },
  { time: "02:14:40", operative: "DENVER", sector: "LVL 01", text: "HAHAHAHA! Polisi di luar bingung kenapa sembilan bayangan di jendela punya potongan rambut yang sama!" },
  { time: "02:14:48", operative: "HELSINKI", sector: "LVL 01", text: "Gerbang utama terkunci rapat. Kacamata hitamku tetap terpasang bahkan di dalam ruangan." },
  { time: "02:14:52", operative: "OSLO", sector: "LVL 04", text: "... (mengangguk dalam diam dengan sarung tangan putih bersih)" },
  { time: "02:14:59", operative: "MOSCOW", sector: "LVL 00", text: "Sarung tangan kerja sudah kupakai. Dinding brankas bawah tanah ini tinggal butuh waktu sepuluh menit lagi." },
  { time: "02:15:08", operative: "THE PROFESSOR", sector: "HQ UPLINK", text: "Tenang semuanya. Seluruh perdebatan kalian barusan sudah saya tulis di buku skenario halaman 42." },
  { time: "02:15:20", operative: "ENKI", sector: "ALL SECTORS", text: "Rapat pleno internal selesai. Terima kasih kepada diriku sendiri atas kerja sama tim yang luar biasa." },
];

export const manifestoQuotes = [
  {
    category: "Theatrical Arrogance",
    quote: "Sinergi tim adalah mitos yang diciptakan oleh mereka yang tidak mampu bekerja cepat. Dalam satu kepala, tidak ada pengkhianatan. Tidak ada negosiasi gaji. Tidak ada saksi yang bersedia bersaksi di pengadilan. Satu orang. Sembilan nama. Satu kemenangan mutlak.",
    attribution: "Enki — Pidato Pembukaan Rapat Tunggal"
  },
  {
    category: "Syndicate Philosophy",
    quote: "Ada sembilan alasan untuk mengagumi organisasi ini. Kebetulan semuanya memiliki wajah yang sama.",
    attribution: "Enki — Dossier Rahasia No. 001"
  },
  {
    category: "Multi-Persona Identity",
    quote: "Orang lain membangun reputasi. Aku membangun reputasi untuk setiap versi diriku.",
    attribution: "Enki — Memo Internal"
  },
  {
    category: "Theatrical Arrogance",
    quote: "Kesombongan adalah masalah besar jika tidak didukung bukti. Untungnya, aku punya enam belas foto.",
    attribution: "Enki — Arsip Visual"
  },
  {
    category: "Executive Command",
    quote: "Sebuah rencana yang hebat tidak membutuhkan komite. Ia hanya membutuhkan satu arsitek yang tahu cara berganti pakaian dengan cepat.",
    attribution: "The Professor / Berlin — Catatan Strategi"
  },
  {
    category: "Theatrical Arrogance",
    quote: "Aku tidak membutuhkan validasi. Tapi aku tidak keberatan jika kamu memberikannya sekarang.",
    attribution: "Enki — Pernyataan Pers Pribadi"
  },
  {
    category: "Operational Humor",
    quote: "Kalau aku terlihat berbicara sendirian di ruang komando, jangan diganggu—rapat evaluasi divisi sedang berlangsung.",
    attribution: "Enki — Notula Rapat Pleno"
  },
  {
    category: "Syndicate Finale",
    quote: "Mengandalkan orang lain adalah celah keamanan. Mengandalkan sembilan versi diriku sendiri adalah mahakarya.",
    attribution: "El Plan Enki — Doktrin Utama"
  }
];
