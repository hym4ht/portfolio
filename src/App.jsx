import { useState, useEffect } from 'react'
import './App.css'
import profilePicture from './assets/profile.png'

/* ── Simple CV ── */
function ClassicCV() {
  return (
    <div className="resume-container">
      <div className="header">
        <img className="profile-img" src={profilePicture} alt="Azril Restu Mahinata" />
        <div className="header-text">
          <h1>AZRIL RESTU MAHINATA</h1>
          <h3>Mahasiswa D3 Teknik Komputer | Software Developer</h3>
          <div className="contact-info">
            <span className="contact-label">Location:</span><span>Kecamatan Brebes, Jawa Tengah</span>
            <span className="contact-label">Phone:</span><span>082322486018</span>
            <span className="contact-label">Email:</span><span>azrilrestum@gmail.com</span>
            <span className="contact-label">GitHub:</span><span>github.com/azrilrestu</span>
            <span className="contact-label">LinkedIn:</span><span><a href="https://www.linkedin.com/in/azril-restu-mahinata-b6997a29b/" target="_blank" rel="noreferrer">azril-restu-mahinata-b6997a29b</a></span>
          </div>
        </div>
      </div>

      <h2 className="section-title">Summary</h2>
      <hr />
      <p className="summary-text">
        An adaptable and result-oriented Full-Stack Developer with hands-on industry experience building scalable web and mobile applications. Having completed a professional software engineering internship, I have a solid understanding of delivering end-to-end digital solutions—from clean-code implementation to automated production deployment.
        I specialize in building robust backends with Laravel (and Go), dynamic frontends using React and Next.js, and streamlining development workflows through DevOps practices including Docker, CI/CD pipelines, and VPS management.
        I thrive in collaborative team environments, turning complex problems into clean, efficient, and production-ready applications. Always eager to learn, adapt, and build the next impactful solution.
      </p>

      <h2 className="section-title">Work Experience</h2>
      <hr />
      <div className="entry">
        <div className="entry-header">
          <span className="job-title">Junior Web Developer (Internship), <span className="company-name">SEVEN INC JOGJA</span></span>
          <span className="date">Jun 2025 - Aug 2025</span>
        </div>
        <div className="sub-details">Bantul, Yogyakarta, Indonesia</div>
        <ul>
          <li>Collaborated with the development team to build and maintain web applications using <strong>Laravel</strong> and <strong>Tailwind CSS</strong>.</li>
          <li>Implemented clean code practices and optimized backend APIs, ensuring stable integration between frontend and server-side components.</li>
          <li>Gained hands-on experience in industry workflows, utilizing version control (Git), managing database relations, and testing features before production deployment.</li>
        </ul>
      </div>

      <h2 className="section-title">Projects</h2>
      <hr />
      <div className="entry">
        <div className="entry-header">
          <span className="job-title">Stockify — Warehouse Management System</span>
          <span className="date">2025</span>
        </div>
        <div className="sub-details">Associated with SEVEN INC JOGJA</div>
        <ul>
          <li>Projek latihan untuk mengukur skill yang dilakukan pada saat magang di Seven Inc.</li>
          <li>Aplikasi web yang dirancang untuk membantu bisnis, khususnya yang memiliki gudang, dalam mengelola stok barang secara efisien dan akurat.</li>
          <li>Built using <strong>Laravel</strong> for secure API services and <strong>React</strong> with <strong>Tailwind CSS</strong> for a responsive frontend experience.</li>
          <li>Containerized with <strong>Docker</strong> and deployed via <strong>CI/CD pipelines</strong> onto a <strong>VPS</strong>.</li>
        </ul>
      </div>

      <h2 className="section-title">Education</h2>
      <hr />
      <div className="entry">
        <div className="entry-header">
          <span className="job-title">Associate Degree (D3), Computer Engineering</span>
          <span className="date">Nov 2023 - Nov 2026</span>
        </div>
        <div className="sub-details">Universitas Harkat Negeri</div>
      </div>
      <div className="entry" style={{ marginTop: '0.5rem' }}>
        <div className="entry-header">
          <span className="job-title">High School</span>
          <span className="date">2021 - 2023</span>
        </div>
        <div className="sub-details">SMK BHAKTI PRAJA ADIWERNA</div>
      </div>

      <h2 className="section-title">Licenses & Certifications</h2>
      <hr />
      <div className="entry">
        <div className="entry-header">
          <span className="job-title">Belajar Membuat Front-End Web untuk Pemula</span>
          <span className="date">Issued Jun 2026</span>
        </div>
        <div className="sub-details">Dicoding Indonesia</div>
      </div>
      <div className="entry" style={{ marginTop: '0.5rem' }}>
        <div className="entry-header">
          <span className="job-title">Belajar Back-End Pemula dengan JavaScript</span>
          <span className="date">Issued Jun 2026</span>
        </div>
        <div className="sub-details">Dicoding Indonesia</div>
      </div>

      <h2 className="section-title">Additional Information</h2>
      <hr />
      <ul className="info-list">
        <li><strong>Core Technical Skills:</strong> Backend (Laravel, PHP, Next.js), Frontend & Mobile (React, Next.js, Tailwind CSS, Kotlin), DevOps & Infra (Docker, CI/CD, Linux, VPS Deployment, Supabase).</li>
        <li><strong>Methodology:</strong> Clean Code, Efficient Architecture, System Analysis.</li>
        <li><strong>Languages:</strong> Indonesian (Native), English (Professional Working Proficiency).</li>
      </ul>
    </div>
  )
}

/* ── Modern Portfolio ── */
const SKILLS = {
  'Backend': ['Laravel', 'PHP', 'Next.js', 'Go'],
  'Frontend': ['React', 'Next.js', 'Tailwind CSS'],
  'Mobile': ['Kotlin'],
  'DevOps & Infra': ['Docker', 'CI/CD', 'Linux', 'VPS Deployment', 'Supabase'],
}

function ModernPortfolio({ onSwitch }) {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="mod">
      {/* Nav */}
      <nav className="mod-nav">
        <span className="mod-brand">ARM</span>
        <div className="mod-navlinks">
          {['#mod-about','#mod-skills','#mod-exp','#mod-projects','#mod-edu'].map((href, i) => (
            <a key={i} href={href} onClick={e => { e.preventDefault(); scrollTo(href) }}>
              {['About','Skills','Experience','Projects','Background'][i]}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="mod-hero">
        <div className="mod-badge">● Available for opportunities</div>
        <h1 className="mod-name">Azril Restu<br /><span>Mahinata</span></h1>
        <p className="mod-role">Mahasiswa D3 Teknik Komputer | Software Developer</p>
        <p className="mod-desc">
          An adaptable and result-oriented Full-Stack Developer turning complex problems into clean, efficient, and production-ready applications.
        </p>
        <div className="mod-chips">
          <span className="mod-chip">📍 Brebes, Jawa Tengah</span>
          <a href="tel:082322486018" className="mod-chip">📞 082322486018</a>
          <a href="mailto:azrilrestum@gmail.com" className="mod-chip">✉ azrilrestum@gmail.com</a>
          <a href="https://github.com/hym4ht" target="_blank" rel="noreferrer" className="mod-chip">⌥ github.com/azrilrestu</a>
          <a href="https://www.linkedin.com/in/azril-restu-mahinata-b6997a29b/" target="_blank" rel="noreferrer" className="mod-chip">in azril-restu-mahinata-b6997a29b</a>
        </div>
      </section>

      {/* About */}
      <section id="mod-about" className="mod-section mod-section--alt">
        <div className="mod-container">
          <p className="mod-tag">About Me</p>
          <h2 className="mod-title">Who I Am</h2>
          <div className="mod-about-grid">
            <p className="mod-about-text">
              An adaptable and result-oriented <strong>Full-Stack Developer</strong> with hands-on industry experience building scalable web and mobile applications.
              Having completed a professional software engineering internship, I have a solid understanding of delivering end-to-end digital solutions—from clean-code implementation to automated production deployment.
              I specialize in building robust backends with <strong>Laravel</strong>, dynamic frontends using <strong>React and Next.js</strong>, and streamlining development workflows through DevOps practices.
            </p>
            <div className="mod-stats">
              {[['1+','Year Exp'],['10+','Technologies'],['5+','Projects'],['2','Languages']].map(([n,l]) => (
                <div key={l} className="mod-stat"><span className="mod-stat-n">{n}</span><span className="mod-stat-l">{l}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="mod-skills" className="mod-section">
        <div className="mod-container">
          <p className="mod-tag">Expertise</p>
          <h2 className="mod-title">Technical Skills</h2>
          <div className="mod-skills-grid">
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat} className="mod-skill-card">
                <h3 className="mod-skill-cat">{cat}</h3>
                <div className="mod-skill-tags">
                  {items.map(s => <span key={s} className="mod-skill-tag">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="mod-exp" className="mod-section mod-section--alt">
        <div className="mod-container">
          <p className="mod-tag">Career</p>
          <h2 className="mod-title">Work Experience</h2>
          <div className="mod-timeline">
            <div className="mod-tl-item">
              <div className="mod-tl-dot" />
              <div className="mod-tl-card">
                <span className="mod-tl-period">Jun 2025 – Aug 2025 (3 mos)</span>
                <h3>Junior Web Developer (Internship)</h3>
                <p className="mod-tl-company">SEVEN INC JOGJA · Bantul, Yogyakarta, Indonesia</p>
                <ul>
                  <li>Built and maintained web applications using <strong>Laravel</strong> and <strong>Tailwind CSS</strong>.</li>
                  <li>Optimized backend APIs and ensured responsive user interfaces.</li>
                  <li>Worked with version control, database management, and pre-production testing.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="mod-projects" className="mod-section">
        <div className="mod-container">
          <p className="mod-tag">Work</p>
          <h2 className="mod-title">Projects</h2>
          <div className="mod-proj-card">
            <div className="mod-proj-header">
              <div>
                <span className="mod-proj-year">2025</span>
                <h3 className="mod-proj-name">Stockify</h3>
                <p className="mod-proj-sub">Warehouse Management System</p>
              </div>
              <div className="mod-proj-icon">▦</div>
            </div>
            <ul>
              <li>Projek latihan untuk mengukur skill yang dilakukan pada saat magang di Seven Inc.</li>
              <li>Aplikasi web yang dirancang untuk membantu bisnis, khususnya yang memiliki gudang, dalam mengelola stok barang secara efisien dan akurat.</li>
              <li>Laravel backend API + React + Tailwind CSS for a responsive frontend.</li>
              <li>Containerized with Docker, deployed via CI/CD pipelines to VPS.</li>
            </ul>
            <div className="mod-proj-tags">
              {['Laravel','React','Tailwind CSS','Docker','CI/CD'].map(t => <span key={t} className="mod-ptag">{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="mod-edu" className="mod-section mod-section--alt">
        <div className="mod-container">
          <p className="mod-tag">Background</p>
          <h2 className="mod-title">Education & Certifications</h2>
          
          <div className="mod-timeline">
            {/* Education */}
            <div className="mod-tl-item">
              <div className="mod-tl-dot" />
              <div className="mod-tl-card">
                <span className="mod-tl-period">Nov 2023 – Nov 2026</span>
                <h3>Associate Degree (D3) — Computer Engineering</h3>
                <p className="mod-tl-company">Universitas Harkat Negeri</p>
              </div>
            </div>
            <div className="mod-tl-item">
              <div className="mod-tl-dot" />
              <div className="mod-tl-card">
                <span className="mod-tl-period">2021 – 2023</span>
                <h3>High School</h3>
                <p className="mod-tl-company">SMK BHAKTI PRAJA ADIWERNA</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="mod-tl-item" style={{ marginTop: '2rem' }}>
              <div className="mod-tl-dot" style={{ background: 'var(--mod-primary)' }} />
              <div className="mod-tl-card">
                <span className="mod-tl-period">Issued Jun 2026</span>
                <h3>Belajar Membuat Front-End Web untuk Pemula</h3>
                <p className="mod-tl-company">Dicoding Indonesia</p>
              </div>
            </div>
            <div className="mod-tl-item">
              <div className="mod-tl-dot" style={{ background: 'var(--mod-primary)' }} />
              <div className="mod-tl-card">
                <span className="mod-tl-period">Issued Jun 2026</span>
                <h3>Belajar Back-End Pemula dengan JavaScript</h3>
                <p className="mod-tl-company">Dicoding Indonesia</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="mod-footer">© {new Date().getFullYear()} Azril Restu Mahinata</footer>
    </div>
  )
}

/* ── App Root ── */
export default function App() {
  const [modern, setModern] = useState(false)

  return (
    <>
      {modern ? <ModernPortfolio /> : <ClassicCV />}

      {/* Floating toggle button */}
      <button
        className={`fab${modern ? ' fab--classic' : ' fab--modern'}`}
        onClick={() => setModern(v => !v)}
        title={modern ? 'Switch to Classic CV' : 'Switch to Modern View'}
      >
        {modern ? (
          <>
            <span className="fab-icon">📄</span>
            <span className="fab-label">Classic</span>
          </>
        ) : (
          <>
            <span className="fab-icon">✦</span>
            <span className="fab-label">Modern</span>
          </>
        )}
      </button>
    </>
  )
}
