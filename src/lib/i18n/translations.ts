export type Language = 'en' | 'id';

export const translations = {
  en: {
    nav: {
      features: "Features",
      scanner: "Scanner",
      dashboard: "Dashboard",
      impact: "Impact",
      getStarted: "Get Started"
    },
    hero: {
      badge: "EcoMind OS version 2.0 is live",
      title1: "The Intelligence to",
      title2: "Heal the Planet",
      subtitle: "Harness the world's most advanced multi-modal AI to analyze waste, optimize recycling efficiency, and radically reduce your enterprise's environmental footprint.",
      ctaPrimary: "Deploy EcoMind",
      ctaSecondary: "View Live Demo"
    },
    features: {
      title1: "Intelligent Analysis.",
      title2: "Actionable Insights.",
      subtitle: "Our platform provides everything you need to transition to net-zero without compromising on operational efficiency.",
      items: [
        { title: "AI-Powered Insights", desc: "Neural networks analyze your data to find hidden inefficiencies." },
        { title: "Global Compliance", desc: "Automated reporting for ESG, GHG Protocol, and ISO 14001." },
        { title: "Energy Optimization", desc: "Real-time HVAC and server load balancing to minimize waste." },
        { title: "Supply Chain Tracking", desc: "End-to-end visibility of your scope 3 emissions." },
        { title: "Predictive Modeling", desc: "Forecast future environmental impact with 99% accuracy." },
        { title: "Enterprise Security", desc: "Bank-grade encryption for all your sustainability data." }
      ]
    },
    stats: {
      title: "Join the movement.",
      subtitle: "Over 10,000 forward-thinking enterprises are already reducing their footprint and maximizing efficiency with EcoMind.",
      stat1Title: "Tons CO2 Saved",
      stat2Title: "Energy Conserved",
      stat3Title: "Cost Reduced"
    },
    scanner: {
      title: "Visual Intelligence",
      model: "MODEL: GEMINI-2.5-FLASH",
      reset: "Reset Scanner",
      dragDrop: "Drag & drop an image",
      browse: "or click to browse from device",
      awaitingTitle: "Awaiting Image Feed",
      awaitingDesc: "Upload an image of waste material to run the Gemini multi-modal environmental analysis.",
      scanning: "Scanning neural pathways...",
      awaitingApi: "Awaiting API response...",
      systemError: "System Error",
      online: "Online",
      classification: "Classification Match",
      recyclability: "Recyclability",
      dangerLevel: "Danger Level",
      co2Savings: "CO2 Savings:",
      recommendedAction: "Recommended Action",
      sustainabilityTip: "Sustainability Tip:",
      intelligenceReport: "AI Intelligence Report",
      confidence: "Confidence",
      matchExact: "EXACT",
      matchPartial: "PARTIAL",
      matchFallback: "FALLBACK",
      detectionTraits: "Detection Traits",
      envSeverity: "Env. Severity",
      sustainability: "Sustainability",
      ptsEarned: "pts earned",
      scanSaved: "Scan saved to history"
    },
    dashboard: {
      title: "Overview",
      systemPrefix: "Eco",
      systemSuffix: "System",
      subtitle: "Welcome back. Your facility's environmental impact metrics are looking great this week.",
      exportReport: "Export Report",
      connectFacility: "Connect Facility",
      metrics: {
        score: "Sustainability Score",
        analyzed: "Waste Analyzed",
        co2: "Est. CO2 Reduction",
        efficiency: "Recycling Efficiency"
      },
      charts: {
        volumeTitle: "Weekly Processing Volume",
        volumeDesc: "Total items scanned vs successfully recycled",
        categoryTitle: "Category Breakdown",
        categoryDesc: "Distribution of recycled materials"
      },
      aiInsights: {
        title: "Live AI Insights",
        subtitle: "Real-time system observations",
        viewAll: "View All",
        time1: "2 hours ago",
        title1: "Recycling Efficiency Up",
        msg1: "Your facility has improved plastic sorting accuracy by 12% this week using the AI scanner.",
        time2: "5 hours ago",
        title2: "Contamination Risk Detected",
        msg2: "High moisture levels detected in organic waste batch #402. Ensure proper separation to avoid compost degradation.",
        time3: "1 day ago",
        title3: "Energy Milestone Reached",
        msg3: "You have officially saved enough energy this month to power a standard EV for 5,000 miles."
      }
    },
    cta: {
      title: "Ready to optimize your impact?",
      subtitle: "Join the sustainable revolution. Get full access to the EcoMind platform free for 14 days.",
      button: "Get Started for Free"
    },
    footer: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact",
      careers: "Careers",
      rights: "EcoMind AI, Inc. All rights reserved."
    },
    history: {
      badge: "SUSTAINABILITY ARCHIVE",
      title: "Scan",
      titleHighlight: "History",
      subtitle: "Your complete environmental intelligence record — every AI scan, permanently archived.",
      searchPlaceholder: "Search waste types, categories...",
      totalScans: "total scans",
      all: "All",
      noResults: "No scan records found",
      noResultsDesc: "Try adjusting your search or filters.",
      impactTrend: "Impact Trend",
      co2Saved: "CO₂ Saved",
      viewDetails: "View Details",
      aiAnalysis: "AI Analysis"
    },
    demoMode: {
      label: "DEMO MODE",
      description: "Showcasing realistic enterprise sustainability data",
      loadData: "Load Demo Data",
      loading: "Seeding...",
      loaded: "Data Loaded"
    },
    onboarding: {
      welcomeTitle: "Welcome to EcoMind",
      welcomeDesc: "Let's set up your environmental intelligence workspace.",
      step1: "Connect your first facility",
      step2: "Run your first AI scan",
      step3: "Explore your dashboard",
      skip: "Skip onboarding"
    },
    conversion: {
      title: "Unlock Full Intelligence",
      subtitle: "Create your free account to save scans, track impact, and access enterprise analytics.",
      createAccount: "Create Free Account",
      continueExploring: "Continue Exploring"
    },
    scannerPage: {
      badge: "AI Powered by Gemini",
      title1: "Intelligent Waste",
      title2: "Analysis",
      subtitle: "Upload an image of any waste material. Our advanced multi-modal AI will instantly classify it, evaluate its environmental impact, and provide precise recycling directives."
    },
    auth: {
      signInTitle: "Welcome back",
      signInSubtitle: "Sign in to access your enterprise dashboard",
      signUpTitle: "Create account",
      signUpSubtitle: "Join EcoMind and transform your environmental impact",
      forgotTitle: "Reset Password",
      forgotSubtitle: "Enter your email to receive recovery instructions",
      email: "Work Email",
      password: "Password",
      orgName: "Organization Name",
      signInBtn: "Sign In",
      signUpBtn: "Create Account",
      resetBtn: "Send Instructions",
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?",
      forgotLink: "Forgot password?",
      backToLogin: "Back to sign in",
      loading: "Authenticating...",
      registerSuccessTitle: "Account Created",
      registerSuccessDesc: "Your enterprise account has been created successfully. Redirecting to login..."
    },
    getStarted: {
      heroTitle1: "Welcome to the",
      heroTitle2: "Future of Sustainability",
      heroSubtitle: "Embark on an interactive journey to transform your enterprise's environmental impact using the world's most advanced multi-modal AI.",
      whatIsTitle: "What is EcoMind?",
      whatIsDesc: "EcoMind is a premium AI OS designed to analyze waste, optimize recycling efficiency, and provide enterprise-grade environmental intelligence.",
      journeyTitle: "Your Sustainability Journey",
      step1Title: "Create Organization",
      step1Desc: "Setup your enterprise profile and connect your facilities to the EcoMind network.",
      step2Title: "AI Waste Scanning",
      step2Desc: "Use our Gemini-powered multi-modal AI to instantly classify and analyze waste streams.",
      step3Title: "Track Impact",
      step3Desc: "Monitor your CO2 reduction, energy savings, and recycling efficiency in real-time.",
      step4Title: "Generate Insights",
      step4Desc: "Receive actionable, AI-driven recommendations to optimize your operational footprint.",
      whyChooseTitle: "Why Organizations Choose EcoMind",
      reason1Title: "Sustainability Optimization",
      reason1Desc: "Maximize recycling efficiency with AI guidance.",
      reason2Title: "Real-time Analytics",
      reason2Desc: "Track your environmental impact with live dashboards.",
      reason3Title: "Enterprise Reporting",
      reason3Desc: "Automated compliance reports for ESG and ISO 14001.",
      ctaTitle: "Ready to Begin?",
      ctaCreateAccount: "Create Account",
      ctaLogin: "Login",
      ctaTryDemo: "Try AI Scanner Demo"
    }
  },
  id: {
    nav: {
      features: "Fitur",
      scanner: "Pemindai",
      dashboard: "Dasbor",
      impact: "Dampak",
      getStarted: "Mulai"
    },
    hero: {
      badge: "Sistem Operasi EcoMind 2.0 telah aktif",
      title1: "Kecerdasan untuk",
      title2: "Memulihkan Planet",
      subtitle: "Manfaatkan AI multi-modal paling canggih di dunia untuk menganalisis limbah, mengoptimalkan efisiensi daur ulang, dan mengurangi jejak karbon perusahaan Anda secara drastis.",
      ctaPrimary: "Terapkan EcoMind",
      ctaSecondary: "Lihat Demo Langsung"
    },
    features: {
      title1: "Analisis Cerdas.",
      title2: "Wawasan yang Dapat Ditindaklanjuti.",
      subtitle: "Platform kami menyediakan semua yang Anda butuhkan untuk beralih ke emisi net-zero tanpa mengorbankan efisiensi operasional.",
      items: [
        { title: "Wawasan Bertenaga AI", desc: "Jaringan saraf menganalisis data Anda untuk menemukan inefisiensi yang tersembunyi." },
        { title: "Kepatuhan Global", desc: "Pelaporan otomatis untuk ESG, Protokol GRK, dan ISO 14001." },
        { title: "Optimasi Energi", desc: "Penyeimbangan beban HVAC dan server secara real-time untuk meminimalkan limbah." },
        { title: "Pelacakan Rantai Pasokan", desc: "Visibilitas ujung ke ujung dari emisi cakupan 3 Anda." },
        { title: "Pemodelan Prediktif", desc: "Prakirakan dampak lingkungan di masa depan dengan akurasi 99%." },
        { title: "Keamanan Perusahaan", desc: "Enkripsi tingkat bank untuk semua data keberlanjutan Anda." }
      ]
    },
    stats: {
      title: "Bergabunglah dengan gerakan ini.",
      subtitle: "Lebih dari 10.000 perusahaan maju telah mengurangi jejak karbon mereka dan memaksimalkan efisiensi dengan EcoMind.",
      stat1Title: "Ton CO2 Dihemat",
      stat2Title: "Energi Dihemat",
      stat3Title: "Biaya Ditekan"
    },
    scanner: {
      title: "Kecerdasan Visual",
      model: "MODEL: GEMINI-2.5-FLASH",
      reset: "Atur Ulang Pemindai",
      dragDrop: "Tarik & lepas gambar",
      browse: "atau klik untuk mencari dari perangkat",
      awaitingTitle: "Menunggu Umpan Gambar",
      awaitingDesc: "Unggah gambar bahan limbah untuk menjalankan analisis lingkungan multi-modal Gemini.",
      scanning: "Memindai jalur saraf...",
      awaitingApi: "Menunggu respons API...",
      systemError: "Kesalahan Sistem",
      online: "Daring",
      classification: "Kecocokan Klasifikasi",
      recyclability: "Dapat Didaur Ulang",
      dangerLevel: "Tingkat Bahaya",
      co2Savings: "Penghematan CO2:",
      recommendedAction: "Tindakan yang Disarankan",
      sustainabilityTip: "Kiat Keberlanjutan:",
      intelligenceReport: "Laporan Inteligensi AI",
      confidence: "Keyakinan",
      matchExact: "TEPAT",
      matchPartial: "SEBAGIAN",
      matchFallback: "CADANGAN",
      detectionTraits: "Ciri Deteksi",
      envSeverity: "Sev. Lingkungan",
      sustainability: "Keberlanjutan",
      ptsEarned: "poin diperoleh",
      scanSaved: "Pemindaian disimpan ke riwayat"
    },
    dashboard: {
      title: "Ringkasan",
      systemPrefix: "Eko",
      systemSuffix: "Sistem",
      subtitle: "Selamat datang kembali. Metrik dampak lingkungan fasilitas Anda terlihat sangat baik minggu ini.",
      exportReport: "Ekspor Laporan",
      connectFacility: "Hubungkan Fasilitas",
      metrics: {
        score: "Skor Keberlanjutan",
        analyzed: "Limbah Dianalisis",
        co2: "Est. Pengurangan CO2",
        efficiency: "Efisiensi Daur Ulang"
      },
      charts: {
        volumeTitle: "Volume Pemrosesan Mingguan",
        volumeDesc: "Total barang yang dipindai vs berhasil didaur ulang",
        categoryTitle: "Rincian Kategori",
        categoryDesc: "Distribusi bahan yang didaur ulang"
      },
      aiInsights: {
        title: "Wawasan AI Langsung",
        subtitle: "Pengamatan sistem real-time",
        viewAll: "Lihat Semua",
        time1: "2 jam yang lalu",
        title1: "Efisiensi Daur Ulang Naik",
        msg1: "Fasilitas Anda telah meningkatkan akurasi pemilahan plastik sebesar 12% minggu ini menggunakan pemindai AI.",
        time2: "5 jam yang lalu",
        title2: "Risiko Kontaminasi Terdeteksi",
        msg2: "Tingkat kelembapan tinggi terdeteksi pada limbah organik batch #402. Pastikan pemisahan yang tepat untuk menghindari degradasi kompos.",
        time3: "1 hari yang lalu",
        title3: "Tonggak Energi Tercapai",
        msg3: "Anda secara resmi telah menghemat cukup energi bulan ini untuk menyalakan EV standar sejauh 5.000 mil."
      }
    },
    cta: {
      title: "Siap mengoptimalkan dampak Anda?",
      subtitle: "Bergabunglah dengan revolusi berkelanjutan. Dapatkan akses penuh ke platform EcoMind gratis selama 14 hari.",
      button: "Mulai Secara Gratis"
    },
    footer: {
      privacy: "Kebijakan Privasi",
      terms: "Syarat & Ketentuan",
      contact: "Kontak",
      careers: "Karier",
      rights: "EcoMind AI, Inc. Hak cipta dilindungi Undang-Undang."
    },
    history: {
      badge: "ARSIP KEBERLANJUTAN",
      title: "Riwayat",
      titleHighlight: "Pemindaian",
      subtitle: "Catatan inteligensi lingkungan lengkap Anda — setiap pemindaian AI, diarsipkan secara permanen.",
      searchPlaceholder: "Cari jenis limbah, kategori...",
      totalScans: "total pemindaian",
      all: "Semua",
      noResults: "Tidak ada catatan pemindaian ditemukan",
      noResultsDesc: "Coba sesuaikan pencarian atau filter Anda.",
      impactTrend: "Tren Dampak",
      co2Saved: "CO₂ Dihemat",
      viewDetails: "Lihat Detail",
      aiAnalysis: "Analisis AI"
    },
    demoMode: {
      label: "MODE DEMO",
      description: "Menampilkan data keberlanjutan perusahaan yang realistis",
      loadData: "Muat Data Demo",
      loading: "Memuat...",
      loaded: "Data Dimuat"
    },
    onboarding: {
      welcomeTitle: "Selamat Datang di EcoMind",
      welcomeDesc: "Mari siapkan ruang kerja inteligensi lingkungan Anda.",
      step1: "Hubungkan fasilitas pertama Anda",
      step2: "Jalankan pemindaian AI pertama Anda",
      step3: "Jelajahi dasbor Anda",
      skip: "Lewati orientasi"
    },
    conversion: {
      title: "Buka Inteligensi Penuh",
      subtitle: "Buat akun gratis untuk menyimpan pemindaian, melacak dampak, dan mengakses analitik perusahaan.",
      createAccount: "Buat Akun Gratis",
      continueExploring: "Lanjutkan Menjelajah"
    },
    scannerPage: {
      badge: "AI Didukung oleh Gemini",
      title1: "Analisis Limbah",
      title2: "Cerdas",
      subtitle: "Unggah gambar bahan limbah apa pun. AI multi-modal kami yang canggih akan langsung mengklasifikasikannya, mengevaluasi dampak lingkungannya, dan memberikan petunjuk daur ulang yang tepat."
    },
    auth: {
      signInTitle: "Selamat datang kembali",
      signInSubtitle: "Masuk untuk mengakses dasbor perusahaan Anda",
      signUpTitle: "Buat akun",
      signUpSubtitle: "Bergabunglah dengan EcoMind dan ubah dampak lingkungan Anda",
      forgotTitle: "Atur Ulang Kata Sandi",
      forgotSubtitle: "Masukkan email Anda untuk menerima instruksi pemulihan",
      email: "Email Kerja",
      password: "Kata Sandi",
      orgName: "Nama Organisasi",
      signInBtn: "Masuk",
      signUpBtn: "Buat Akun",
      resetBtn: "Kirim Instruksi",
      noAccount: "Belum punya akun?",
      hasAccount: "Sudah punya akun?",
      forgotLink: "Lupa kata sandi?",
      backToLogin: "Kembali untuk masuk",
      loading: "Mengautentikasi...",
      registerSuccessTitle: "Akun Dibuat",
      registerSuccessDesc: "Akun perusahaan Anda berhasil dibuat. Mengarahkan ke halaman masuk..."
    },
    getStarted: {
      heroTitle1: "Selamat datang di",
      heroTitle2: "Masa Depan Keberlanjutan",
      heroSubtitle: "Mulailah perjalanan interaktif untuk mengubah dampak lingkungan perusahaan Anda menggunakan AI multi-modal paling canggih di dunia.",
      whatIsTitle: "Apa itu EcoMind?",
      whatIsDesc: "EcoMind adalah OS AI premium yang dirancang untuk menganalisis limbah, mengoptimalkan efisiensi daur ulang, dan memberikan kecerdasan lingkungan tingkat perusahaan.",
      journeyTitle: "Perjalanan Keberlanjutan Anda",
      step1Title: "Buat Organisasi",
      step1Desc: "Siapkan profil perusahaan Anda dan hubungkan fasilitas Anda ke jaringan EcoMind.",
      step2Title: "Pemindaian Limbah AI",
      step2Desc: "Gunakan AI multi-modal bertenaga Gemini kami untuk langsung mengklasifikasikan dan menganalisis aliran limbah.",
      step3Title: "Lacak Dampak",
      step3Desc: "Pantau pengurangan CO2, penghematan energi, dan efisiensi daur ulang Anda secara real-time.",
      step4Title: "Hasilkan Wawasan",
      step4Desc: "Terima rekomendasi yang dapat ditindaklanjuti dan digerakkan oleh AI untuk mengoptimalkan jejak operasional Anda.",
      whyChooseTitle: "Mengapa Organisasi Memilih EcoMind",
      reason1Title: "Optimasi Keberlanjutan",
      reason1Desc: "Maksimalkan efisiensi daur ulang dengan panduan AI.",
      reason2Title: "Analisis Real-time",
      reason2Desc: "Lacak dampak lingkungan Anda dengan dasbor langsung.",
      reason3Title: "Pelaporan Perusahaan",
      reason3Desc: "Laporan kepatuhan otomatis untuk ESG dan ISO 14001.",
      ctaTitle: "Siap Memulai?",
      ctaCreateAccount: "Buat Akun",
      ctaLogin: "Masuk",
      ctaTryDemo: "Coba Demo Pemindai AI"
    }
  }
};
