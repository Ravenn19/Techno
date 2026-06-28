export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: {
    letter: string;
    text: string;
  }[];
  correctAnswer: string;
}

export interface QuizCategory {
  id: string;
  name: string;
  icon: string;
  questions: QuizQuestion[];
}

export const quizCategories: QuizCategory[] = [
  {
    id: "finance",
    name: "Keuangan",
    icon: "💰",
    questions: [
      {
        id: 1,
        category: "finance",
        question:
          "Bagaimana status pencatatan laporan keuangan bisnis Anda saat ini?",
        options: [
          {
            letter: "A",
            text: "Belum ada pencatatan keuangan sama sekali",
          },
          {
            letter: "B",
            text: "Dicatat secara manual di buku tulis, tetapi belum rutin setiap hari",
          },
          {
            letter: "C",
            text: "Sudah dicatat rutin menggunakan Microsoft Excel atau Google Spreadsheet",
          },
          {
            letter: "D",
            text: "Menggunakan aplikasi keuangan/kasir digital untuk pembukuan harian",
          },
          {
            letter: "E",
            text: "Memiliki laporan keuangan lengkap yang dibuat oleh akuntan profesional",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 2,
        category: "finance",
        question:
          "Apakah bisnis Anda sudah memiliki rekening bank atas nama perusahaan?",
        options: [
          {
            letter: "A",
            text: "Belum memiliki rekening bank sama sekali",
          },
          {
            letter: "B",
            text: "Menggunakan rekening pribadi untuk transaksi bisnis",
          },
          {
            letter: "C",
            text: "Sudah memiliki rekening bank atas nama perusahaan",
          },
          {
            letter: "D",
            text: "Memiliki rekening bank perusahaan dan rekening valuta asing (valas)",
          },
          {
            letter: "E",
            text: "Memiliki multiple rekening termasuk fasilitas trade finance dari bank",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 3,
        category: "finance",
        question:
          "Bagaimana cara Anda menentukan harga jual produk untuk pasar ekspor?",
        options: [
          {
            letter: "A",
            text: "Belum pernah menghitung harga untuk ekspor",
          },
          {
            letter: "B",
            text: "Menggunakan harga jual lokal ditambah estimasi biaya kirim",
          },
          {
            letter: "C",
            text: "Sudah menghitung HPP dan menambahkan margin keuntungan standar",
          },
          {
            letter: "D",
            text: "Menghitung berdasarkan Incoterms (FOB/CIF) dengan kalkulasi lengkap",
          },
          {
            letter: "E",
            text: "Memiliki price list ekspor komprehensif sesuai standar Incoterms internasional",
          },
        ],
        correctAnswer: "E",
      },
    ],
  },
  {
    id: "legal",
    name: "Legalitas",
    icon: "⚖️",
    questions: [
      {
        id: 4,
        category: "legal",
        question:
          "Dokumen perizinan usaha apa saja yang saat ini sudah Anda kantongi secara sah?",
        options: [
          {
            letter: "A",
            text: "Belum memiliki dokumen perizinan usaha apapun",
          },
          {
            letter: "B",
            text: "Hanya memiliki Surat Keterangan Usaha (SKU) dari tingkat Desa/Kelurahan",
          },
          {
            letter: "C",
            text: "Sudah memiliki Nomor Induk Berusaha (NIB) berskala Perorangan/Mikro",
          },
          {
            letter: "D",
            text: "Memiliki NIB dan NPWP atas nama Badan Usaha",
          },
          {
            letter: "E",
            text: "Memiliki legalitas berbadan hukum lengkap beserta izin edar spesifik",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 5,
        category: "legal",
        question:
          "Apakah produk Anda sudah memiliki sertifikasi untuk pasar internasional?",
        options: [
          {
            letter: "A",
            text: "Belum memiliki sertifikasi apapun",
          },
          {
            letter: "B",
            text: "Memiliki PIRT atau izin edar BPOM untuk pasar lokal",
          },
          {
            letter: "C",
            text: "Memiliki sertifikasi Halal dari BPJPH",
          },
          {
            letter: "D",
            text: "Memiliki sertifikasi ISO atau SNI yang relevan",
          },
          {
            letter: "E",
            text: "Memiliki sertifikasi internasional lengkap (FDA, CE, HACCP, dll)",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 6,
        category: "legal",
        question:
          "Apakah merek dagang produk Anda sudah terdaftar secara resmi?",
        options: [
          {
            letter: "A",
            text: "Belum memiliki merek dagang sama sekali",
          },
          {
            letter: "B",
            text: "Sudah memiliki nama merek tetapi belum didaftarkan",
          },
          {
            letter: "C",
            text: "Sedang dalam proses pendaftaran merek di DJKI",
          },
          {
            letter: "D",
            text: "Merek sudah terdaftar di Indonesia melalui DJKI",
          },
          {
            letter: "E",
            text: "Merek terdaftar di Indonesia dan di negara tujuan ekspor (Madrid Protocol)",
          },
        ],
        correctAnswer: "E",
      },
    ],
  },
  {
    id: "production",
    name: "Produksi",
    icon: "🏭",
    questions: [
      {
        id: 7,
        category: "production",
        question:
          "Jika tiba-tiba ada pesanan dari luar negeri dalam jumlah yang sangat besar, bagaimana kesiapan produksi Anda?",
        options: [
          {
            letter: "A",
            text: "Belum sanggup, kapasitas produksi kami saat ini masih sangat terbatas",
          },
          {
            letter: "B",
            text: "Bisa diusahakan, tetapi butuh waktu lama karena harus mencari tambahan pekerja paruh waktu",
          },
          {
            letter: "C",
            text: "Sanggup memproduksi banyak, namun standar kualitas antar produk (QC) kadang masih berbeda-beda",
          },
          {
            letter: "D",
            text: "Sangat sanggup, kami bisa memproduksi massal dengan kualitas standar yang dijaga ketat",
          },
          {
            letter: "E",
            text: "Sangat siap, kami sudah memiliki fasilitas produksi berstandar pabrik dan pasokan bahan baku yang dijamin kontrak",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 8,
        category: "production",
        question:
          "Bagaimana sistem quality control (QC) yang diterapkan dalam proses produksi?",
        options: [
          {
            letter: "A",
            text: "Belum memiliki sistem QC apapun",
          },
          {
            letter: "B",
            text: "QC dilakukan secara visual oleh pemilik usaha saja",
          },
          {
            letter: "C",
            text: "Memiliki checklist QC sederhana yang dijalankan setiap batch",
          },
          {
            letter: "D",
            text: "Memiliki tim QC khusus dengan standar operasional prosedur (SOP) tertulis",
          },
          {
            letter: "E",
            text: "Memiliki sistem QC terintegrasi dengan sertifikasi mutu internasional",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 9,
        category: "production",
        question:
          "Bagaimana ketersediaan bahan baku untuk memenuhi pesanan dalam jumlah besar?",
        options: [
          {
            letter: "A",
            text: "Membeli bahan baku dari pasar harian tanpa kepastian stok",
          },
          {
            letter: "B",
            text: "Memiliki beberapa supplier tetap tetapi tanpa kontrak formal",
          },
          {
            letter: "C",
            text: "Memiliki supplier tetap dengan kontrak dan jadwal pengiriman rutin",
          },
          {
            letter: "D",
            text: "Memiliki multiple supplier dengan kontrak jangka panjang",
          },
          {
            letter: "E",
            text: "Memiliki supply chain management terintegrasi dengan diversifikasi sumber bahan baku",
          },
        ],
        correctAnswer: "E",
      },
    ],
  },
  {
    id: "packaging",
    name: "Kemasan & Logistik",
    icon: "📦",
    questions: [
      {
        id: 10,
        category: "packaging",
        question:
          "Bagaimana standar kemasan produk Anda untuk keperluan ekspor?",
        options: [
          {
            letter: "A",
            text: "Menggunakan kemasan sederhana tanpa label profesional",
          },
          {
            letter: "B",
            text: "Sudah memiliki kemasan dengan label dan desain menarik untuk pasar lokal",
          },
          {
            letter: "C",
            text: "Kemasan sudah disesuaikan untuk pengiriman jarak jauh (tahan banting, kedap air)",
          },
          {
            letter: "D",
            text: "Kemasan memenuhi standar ekspor dengan informasi multibahasa",
          },
          {
            letter: "E",
            text: "Kemasan berstandar internasional dengan barcode, nutritional facts, dan compliance label lengkap",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 11,
        category: "packaging",
        question:
          "Bagaimana pengalaman Anda dengan proses pengiriman internasional?",
        options: [
          {
            letter: "A",
            text: "Belum pernah mengirim barang ke luar negeri",
          },
          {
            letter: "B",
            text: "Pernah mengirim melalui jasa kurir internasional (DHL, FedEx) untuk sample",
          },
          {
            letter: "C",
            text: "Sudah beberapa kali melakukan pengiriman ekspor skala kecil",
          },
          {
            letter: "D",
            text: "Rutin melakukan pengiriman ekspor dan familiar dengan prosedur bea cukai",
          },
          {
            letter: "E",
            text: "Memiliki freight forwarder tetap dan sistem logistik ekspor yang matang",
          },
        ],
        correctAnswer: "E",
      },
      {
        id: 12,
        category: "packaging",
        question:
          "Apakah Anda memahami istilah dan aturan Incoterms dalam perdagangan internasional?",
        options: [
          {
            letter: "A",
            text: "Belum pernah mendengar tentang Incoterms",
          },
          {
            letter: "B",
            text: "Pernah mendengar tetapi belum memahami secara detail",
          },
          {
            letter: "C",
            text: "Memahami beberapa istilah dasar seperti FOB dan CIF",
          },
          {
            letter: "D",
            text: "Memahami dengan baik dan sudah pernah menggunakan dalam transaksi",
          },
          {
            letter: "E",
            text: "Sangat memahami dan sudah terbiasa bernegosiasi menggunakan berbagai jenis Incoterms",
          },
        ],
        correctAnswer: "E",
      },
    ],
  },
];

export const allQuestions: QuizQuestion[] = quizCategories.flatMap(
  (cat) => cat.questions
);
