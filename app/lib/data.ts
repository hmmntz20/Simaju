// app/lib/data.ts

export const coursesData = [
  {
    id: 1,
    slug: "teori-peluang",
    name: "TEORI PELUANG",
    code: "CSH2D3",
    sks: 3,
    grade: "A",
    time: "Senin, 08:00 - 10:00",
    room: "TULT 0713",
    status: "ON-SITE",
    lecturer: {
      name: "Dr. Budi Santoso, M.Si.",
      code: "BDS",
      nip: "19880123",
      avatar_color: "bg-blue-100"
    },
    description: "Mata kuliah ini membahas konsep dasar probabilitas, variabel acak, distribusi probabilitas diskrit dan kontinu.",
    tasks: [
      { 
        id: 101,
        title: "Tugas Mandiri 1: Distribusi Normal", 
        deadline: "2026-01-05", // Tanggal Lewat (Overdue)
        isCompleted: false, // Belum Selesai
        description: "Kerjakan soal no 1-10 di buku paket halaman 50. Kumpulkan dalam format PDF."
      },
      { 
        id: 102,
        title: "Kuis Probabilitas Bersyarat", 
        deadline: "2026-01-25", // Tanggal Mendatang (Pending)
        isCompleted: false, // Belum Selesai
        description: "Kuis online via LMS."
      },
      { 
        id: 103,
        title: "Review Jurnal Statistik", 
        deadline: "2025-12-20", 
        isCompleted: true, // Sudah Selesai
        description: "Review jurnal internasional terkait probabilitas."
      }
    ],
    materials: ["Slide Pertemuan 1", "Modul Latihan Distribusi", "Video Pembelajaran"]
  },
  {
    id: 2,
    slug: "struktur-data",
    name: "STRUKTUR DATA",
    code: "CSG2H3",
    sks: 4,
    grade: "AB",
    time: "Senin, 10:30 - 12:30",
    room: "GKU 0304",
    status: "ON-SITE",
    lecturer: {
      name: "Siti Aminah, S.T., M.T.",
      code: "SAM",
      nip: "19900224",
      avatar_color: "bg-green-100"
    },
    description: "Mempelajari berbagai struktur data abstrak seperti Linked List, Stack, Queue, Tree, dan Graph.",
    tasks: [
      { 
        id: 201,
        title: "Implementasi Binary Search Tree", 
        deadline: "2026-02-10", 
        isCompleted: false, 
        description: "Buat program Java/C++ untuk implementasi BST lengkap."
      },
      { 
        id: 202,
        title: "Makalah Struktur Data Graph", 
        deadline: "2026-01-15", // Tanggal Lewat (Overdue)
        isCompleted: false, 
        description: "Analisis penggunaan Graph pada aplikasi peta."
      }
    ],
    materials: ["Diktat Struktur Data", "Source Code AVL Tree"]
  },
  {
    id: 3,
    slug: "teori-bahasa-automata",
    name: "TEORI BAHASA AUTOMATA",
    code: "CSH3A3",
    sks: 3,
    grade: "B",
    time: "Selasa, 08:00 - 11:00",
    room: "TULT 0501",
    status: "HYBRID",
    lecturer: {
      name: "Prof. Alan Turing, Ph.D.",
      code: "ALT",
      nip: "19750505",
      avatar_color: "bg-purple-100"
    },
    description: "Mempelajari model komputasi matematis: Finite Automata, Context-Free Grammars, dan Turing Machines.",
    tasks: [
      { 
        id: 301,
        title: "Latihan DFA & NFA", 
        deadline: "2026-01-22", // Mendatang (Pending)
        isCompleted: false,
        description: "Konversi NFA ke DFA dari soal yang diberikan." 
      }
    ],
    materials: ["Slide Regular Expression", "Latihan DFA/NFA"]
  },
  {
    id: 4,
    slug: "sistem-operasi",
    name: "SISTEM OPERASI",
    code: "CSH3B4",
    sks: 4,
    grade: "A",
    time: "Rabu, 13:00 - 15:00",
    room: "LAB IF-02",
    status: "PRACTICUM",
    lecturer: {
      name: "Linus Torvalds, S.Kom.",
      code: "LNX",
      nip: "19850912",
      avatar_color: "bg-yellow-100"
    },
    description: "Konsep dasar manajemen proses, memori, sistem file, dan I/O dalam sistem operasi modern.",
    tasks: [
      { 
        id: 401,
        title: "Laporan Modul 3: Threading", 
        deadline: "2026-01-18", // Tanggal Lewat (Overdue)
        isCompleted: false, 
        description: "Laporan praktikum modul 3 mengenai multithreading." 
      },
      { 
        id: 402,
        title: "Projek Akhir: Custom Scheduler", 
        deadline: "2026-05-15", 
        isCompleted: false,
        description: "Rancang scheduler sederhana menggunakan algoritma Round Robin."
      },
      { 
        id: 403,
        title: "Instalasi Linux Ubuntu", 
        deadline: "2025-12-10", 
        isCompleted: true, // Selesai
        description: "Dokumentasi instalasi dual boot."
      }
    ],
    materials: ["Modul Praktikum OS", "Slide Process Scheduling"]
  },
  {
    id: 5,
    slug: "praktikum-std",
    name: "PRAKTIKUM STD",
    code: "CSG2H1",
    sks: 1,
    grade: "A",
    time: "Kamis, 09:30 - 11:30",
    room: "LAB IF-01",
    status: "PRACTICUM",
    lecturer: {
      name: "Asisten Laboratorium",
      code: "ASLAB",
      nip: "-",
      avatar_color: "bg-gray-100"
    },
    description: "Sesi praktikum untuk mata kuliah Struktur Data.",
    tasks: [],
    materials: ["Modul 1-5"]
  },
  {
    id: 6,
    slug: "sistem-basis-data",
    name: "SISTEM BASIS DATA",
    code: "CSH2G3",
    sks: 3,
    grade: "BC",
    time: "Jumat, 08:00 - 10:00",
    room: "TULT 0610",
    status: "ON-SITE",
    lecturer: {
      name: "Dr. Eko Kurniawan",
      code: "EKO",
      nip: "19821212",
      avatar_color: "bg-red-100"
    },
    description: "Perancangan basis data relasional, normalisasi, dan query SQL.",
    tasks: [
      { 
        id: 601,
        title: "Perancangan ERD Toko Online", 
        deadline: "2026-01-28", // Mendatang
        isCompleted: false,
        description: "Buat ERD lengkap untuk studi kasus Toko Online." 
      }
    ],
    materials: ["Slide SQL Basic", "Tutorial MySQL"]
  }
];

export const organizationsData = [
  {
    id: 1,
    name: "SEARCH Telkom Univ",
    category: "UKM Riset & Penalaran",
    role: "Ketua Divisi UI/UX",
    schedule: "Kamis, 19:00 - 21:00",
    location: "Gedung C (Student Center)",
    description: "Society of Engineering and Research Telkom University.",
    nextEvent: {
      name: "Rapat Koordinasi Tahunan",
      date: "2026-01-22",
      time: "19:00 WIB"
    },
    logo_color: "bg-orange-100 text-orange-600"
  },
  {
    id: 2,
    name: "HIPMI PT",
    category: "UKM Kewirausahaan",
    role: "Anggota Aktif",
    schedule: "Jumat, 16:00 - 18:00",
    location: "Gedung K (Bisnis)",
    description: "Himpunan Pengusaha Muda Indonesia Perguruan Tinggi.",
    nextEvent: {
      name: "Workshop Digital Marketing",
      date: "2026-01-24",
      time: "13:00 WIB"
    },
    logo_color: "bg-blue-100 text-blue-600"
  },
  {
    id: 3,
    name: "ASTACALA",
    category: "UKM Pecinta Alam",
    role: "Anggota Muda",
    schedule: "Sabtu, 08:00 - 12:00",
    location: "Wall Climbing Area",
    description: "Perhimpunan Mahasiswa Pecinta Alam Telkom University.",
    nextEvent: null, // Tidak ada event dekat
    logo_color: "bg-green-100 text-green-600"
  }
];

// app/lib/data.ts

// ... (Data coursesData dan organizationsData biarkan tetap ada)

export const eventsData = [
  {
    id: 1,
    title: "Technofest 2026",
    category: "Festival",
    date: "2026-02-15",
    time: "09:00 - 17:00 WIB",
    location: "Telkom University Convention Hall (TUCH)",
    organizer: "BEM KEMA Tel-U",
    description: "Pameran teknologi terbesar tahunan yang menampilkan inovasi mahasiswa dan panggung hiburan.",
    poster_color: "bg-purple-600",
    isFeatured: true // Event Utama
  },
  {
    id: 2,
    title: "Seminar Nasional AI & Future",
    category: "Seminar",
    date: "2026-01-25",
    time: "08:00 - 12:00 WIB",
    location: "Auditorium Gedung K",
    organizer: "Fakultas Informatika",
    description: "Membahas masa depan kecerdasan buatan bersama pakar industri.",
    poster_color: "bg-blue-500",
    isFeatured: false
  },
  {
    id: 3,
    title: "Workshop UI/UX Design",
    category: "Workshop",
    date: "2026-01-28",
    time: "13:00 - 15:00 WIB",
    location: "Lab Multimedia",
    organizer: "SEARCH Telkom Univ",
    description: "Belajar dasar-dasar desain antarmuka aplikasi mobile.",
    poster_color: "bg-orange-500",
    isFeatured: false
  },
  {
    id: 4,
    title: "Open Recruitment UKM Bola",
    category: "Rekrutmen",
    date: "2026-02-01",
    time: "15:30 - 18:00 WIB",
    location: "Lapangan Student Center",
    organizer: "UKM Sepak Bola",
    description: "Seleksi anggota baru tim sepak bola universitas.",
    poster_color: "bg-green-500",
    isFeatured: false
  },
  {
    id: 5,
    title: "Konser Amal 'Share to Care'",
    category: "Hiburan",
    date: "2026-03-10",
    time: "19:00 - 22:00 WIB",
    location: "GSG Telkom University",
    organizer: "Unit Kebudayaan Daerah",
    description: "Konser musik untuk penggalangan dana bakti sosial.",
    poster_color: "bg-red-500",
    isFeatured: false
  }
];