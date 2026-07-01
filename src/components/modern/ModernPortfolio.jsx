import { PROFILE } from '../../data/portfolioData'
import HeroHeader from './Sidebar'
import AboutSection from './sections/AboutSection'
import ExperienceSection from './sections/ExperienceSection'
import ProjectsSection from './sections/ProjectsSection'
import EducationSection from './sections/EducationSection'

// Moon icon for theme toggle (like abdulsamad.tech)
const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/>
  </svg>
)

export default function ModernPortfolio() {
  return (
    <div className="ms-root">
      {/* Dark mode toggle (decorative, top-right) */}
      <button className="ms-theme-btn" title="Toggle theme" aria-label="Toggle theme">
        <MoonIcon />
      </button>

      {/* Single column content */}
      <div className="ms-page">

        {/* ── Hero: cursive name + social icons ── */}
        <HeroHeader />

        {/* ── About tagline ── */}
        <AboutSection />

        <div className="ms-divider" />

        {/* ── Projects ── */}
        <ProjectsSection />

        <div className="ms-divider" />

        {/* ── Experience ── */}
        <ExperienceSection />

        <div className="ms-divider" />

        {/* ── Education & Certs ── */}
        <EducationSection />

        {/* ── Footer ── */}
        <div className="ms-footer">
          <p>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.email}</p>
        </div>
      </div>
    </div>
  )
}
