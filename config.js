const PORTFOLIO_CONFIG = {
  profile: {
    name: "Nicholas Sebastian Gunawan",
    brandName: "nictech",
    logo: "./assets/logo.jpeg", // Bisa path lokal atau URL gambar
    favicon: "./assets/logo.jpeg", // Opsional, buat icon tab browser
    role: "Informatics Student & Web Developer",
    location: "Jakarta, Indonesia",
    bio: "Mahasiswa S1 Informatika di Universitas Bunda Mulia (UBM) yang fokus membangun aplikasi web fungsional, otomatisasi, serta eksplorasi teknologi & jaringan.",
    email: "nictech2503@gmail.com",
    whatsapp: "628872411402", // Format tanpa + atau spasi
    github: "https://github.com/nictech-dev",
    linkedin: "https://linkedin.com/in/nicholas-sebastian-gunawan",
    availability: "Terbuka untuk kolaborasi & project freelance"
  },

  stats: [
    { label: "Aktif Membangun", value: "2026" },
    { label: "Fokus Utama", value: "Web & Teknologi" },
    { label: "Status", value: "Mahasiswa" }
  ],

  skills: [
    {
      category: "Web Development",
      items: ["HTML5", "CSS3", "JavaScript", "Google Apps Script", "Cloudflare Pages"]
    },
    {
      category: "Backend & Tools",
      items: ["Python", "Docker", "Git & GitHub", "Ubuntu (WSL)", "Google Sheets API"]
    },
    {
      category: "Lainnya",
      items: ["Pentesting", "Basic Networking", "Digital Product Setup"]
    }
  ],

  projects: [
    {
      title: "Digital Wedding Invitation Service",
      category: "Web Development",
      year: "2026",
      description:
        "5 template undangan pernikahan digital responsif dengan sistem RSVP dan buku tamu real-time yang terintegrasi langsung ke Google Sheets menggunakan Google Apps Script (doGet/doPost). Di-deploy dengan custom domain melalui Cloudflare Pages & Workers.",
      tech: ["HTML/CSS/JS", "Google Apps Script", "Google Sheets", "Cloudflare"],
      demoUrl: "https://raka-and-nadia.nictech.my.id",
      repoUrl: "https://github.com/nictech-dev"
    },
    {
      title: "Bug Bounty & Vulnerability Disclosure",
      category: "Cybersecurity",
      year: "2024",
      description:
        "Berhasil menemukan dan melaporkan kerentanan keamanan secara bertanggung jawab (responsible disclosure) serta mendapatkan penghargaan/apresiasi dari program bug bounty. Fokus pada pengujian web application dan identifikasi celah keamanan.",
      tech: ["Web Security", "Bug Bounty", "Vulnerability Assessment"],
      demoUrl: "assets/Cert Nicholas SIER-CSIRT Bug Bounty.pdf",
      repoUrl: ""
    },
    {
      title: "Python CLI: Billing & Rental System",
      category: "Python & Scripting",
      year: "2026",
      description:
        "Program berbasis command-line untuk simulasi perhitungan tagihan cloud (support, add-on IP, diskon) serta sistem sewa lapangan olahraga dengan validasi input, diskon member, dan perhitungan pajak otomatis.",
      tech: ["Python", "Functions", "CLI"],
      demoUrl: "",
      repoUrl: ""
    },
    {
      title: "Dockerized Python Environment",
      category: "DevOps / Containerization",
      year: "2026",
      description:
        "Eksplorasi kontainerisasi aplikasi Python menggunakan Docker (python:3.10-slim) di lingkungan Windows & WSL Ubuntu untuk memudahkan deployment yang konsisten.",
      tech: ["Docker", "Python 3.10", "WSL Ubuntu"],
      demoUrl: "",
      repoUrl: ""
    }
  ]
};