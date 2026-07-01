// ─────────────────────────────────────────────
//  Portfolio Data — semua konten CV ada di sini
// ─────────────────────────────────────────────

export const PROFILE = {
  name: 'Azril Restu Mahinata',
  nameShort: 'Azril Restu',
  nameSurname: 'Mahinata',
  title: 'Software Developer',
  subtitle: 'Mahasiswa D3 Teknik Komputer',
  location: 'Kecamatan Brebes, Jawa Tengah',
  phone: '082322486018',
  email: 'azrilrestum@gmail.com',
  github: 'https://github.com/hym4ht',
  githubLabel: 'github.com/azrilrestu',
  linkedin: 'https://www.linkedin.com/in/azril-restu-mahinata-b6997a29b/',
  linkedinLabel: 'azril-restu-mahinata-b6997a29b',
  available: true,
}

export const ABOUT_TEXT = [
  'An adaptable and result-oriented Full-Stack Developer with hands-on industry experience building scalable web and mobile applications.',
  'Having completed a professional software engineering internship at SEVEN INC JOGJA, I have a solid understanding of delivering end-to-end digital solutions — from clean-code implementation to automated production deployment. I specialize in building robust backends with Laravel, dynamic frontends using React and Next.js, and streamlining workflows through DevOps practices.',
  'I thrive in collaborative team environments, turning complex problems into clean, efficient, and production-ready applications. Always eager to learn, adapt, and build the next impactful solution.',
]

export const SKILLS = [
  { name: 'Laravel', level: 90 },
  { name: 'PHP', level: 85 },
  { name: 'React', level: 82 },
  { name: 'Next.js', level: 78 },
  { name: 'Go', level: 60 },
  { name: 'Tailwind CSS', level: 88 },
  { name: 'Docker', level: 72 },
  { name: 'CI/CD', level: 70 },
  { name: 'Linux / VPS', level: 75 },
  { name: 'Kotlin', level: 55 },
  { name: 'Supabase', level: 65 },
  { name: 'Git', level: 90 },
]

export const EXPERIENCES = [
  {
    period: 'Jun 2025 – Aug 2025 · 3 mos',
    title: 'Junior Web Developer',
    company: 'SEVEN INC JOGJA',
    type: 'Internship',
    location: 'Bantul, Yogyakarta · On-site',
    bullets: [
      'Built and maintained web applications using <strong>Laravel</strong> and <strong>Tailwind CSS</strong> with the development team.',
      'Optimized backend APIs and ensured stable integration between frontend and server-side components.',
      'Worked with version control (Git), database management, and pre-production testing in real industry workflows.',
    ],
    tags: ['Laravel', 'PHP', 'Tailwind CSS', 'Git', 'MySQL'],
  },
]

export const PROJECTS = [
  {
    year: '2025',
    icon: '📦',
    name: 'Stockify',
    sub: 'Warehouse Management System',
    assoc: 'Associated with SEVEN INC JOGJA',
    liveUrl: null,     // tambahkan URL jika ada
    sourceUrl: null,   // tambahkan link GitHub jika ada
    bullets: [
      'Projek latihan untuk mengukur skill yang dilakukan pada saat magang di Seven Inc.',
      'Aplikasi web yang dirancang untuk membantu bisnis, khususnya yang memiliki gudang, dalam mengelola stok barang secara efisien dan akurat.',
      'Laravel backend API + React + Tailwind CSS for a responsive frontend experience.',
      'Containerized with Docker, deployed via CI/CD pipelines to VPS.',
    ],
    tags: ['Laravel', 'React', 'Tailwind CSS', 'Docker', 'CI/CD', 'VPS'],
  },
]

export const EDUCATION = [
  {
    period: 'Nov 2023 – Nov 2026',
    title: 'Associate Degree (D3), Computer Engineering',
    institution: 'Universitas Harkat Negeri',
  },
  {
    period: '2021 – 2023',
    title: 'SMK BHAKTI PRAJA ADIWERNA',
    institution: 'Vocational High School',
  },
]

export const CERTIFICATIONS = [
  {
    period: 'Issued Jun 2026 · Expires Jun 2029',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    credentialId: 'KEXLQKM0YPG2',
  },
  {
    period: 'Issued Jun 2026 · Expires Jun 2029',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    credentialId: 'EYX4QL4NWPDL',
  },
]

export const ADDITIONAL_SKILLS = {
  coreSkills: 'Backend (Laravel, PHP, Next.js), Frontend & Mobile (React, Next.js, Tailwind CSS, Kotlin), DevOps & Infra (Docker, CI/CD, Linux, VPS Deployment, Supabase).',
  methodology: 'Clean Code, Efficient Architecture, System Analysis.',
  languages: 'Indonesian (Native), English (Professional Working Proficiency).',
}

export const NAV_ITEMS = ['About', 'Experience', 'Projects', 'Education']
export const NAV_IDS = ['#about', '#experience', '#projects', '#education']
