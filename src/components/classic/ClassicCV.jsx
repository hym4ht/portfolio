import profilePicture from '../../assets/profile.png'
import { PROFILE, EXPERIENCES, PROJECTS, EDUCATION, CERTIFICATIONS, ADDITIONAL_SKILLS } from '../../data/portfolioData'

export default function ClassicCV() {
  return (
    <div className="resume-container">
      {/* ── Header ── */}
      <div className="header">
        <img className="profile-img" src={profilePicture} alt={PROFILE.name} />
        <div className="header-text">
          <h1>{PROFILE.name.toUpperCase()}</h1>
          <h3>{PROFILE.subtitle} | {PROFILE.title}</h3>
          <div className="contact-info">
            <span className="contact-label">Location:</span>
            <span>{PROFILE.location}</span>
            <span className="contact-label">Phone:</span>
            <span>{PROFILE.phone}</span>
            <span className="contact-label">Email:</span>
            <span>{PROFILE.email}</span>
            <span className="contact-label">GitHub:</span>
            <span>{PROFILE.githubLabel}</span>
            <span className="contact-label">LinkedIn:</span>
            <span>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                {PROFILE.linkedinLabel}
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* ── Summary ── */}
      <h2 className="section-title">Summary</h2>
      <hr />
      <p className="summary-text">
        An adaptable and result-oriented Full-Stack Developer with hands-on industry experience building scalable web and
        mobile applications. Having completed a professional software engineering internship, I have a solid understanding
        of delivering end-to-end digital solutions—from clean-code implementation to automated production deployment.
        I specialize in building robust backends with Laravel (and Go), dynamic frontends using React and Next.js, and
        streamlining development workflows through DevOps practices including Docker, CI/CD pipelines, and VPS management.
        I thrive in collaborative team environments, turning complex problems into clean, efficient, and production-ready
        applications. Always eager to learn, adapt, and build the next impactful solution.
      </p>

      {/* ── Work Experience ── */}
      <h2 className="section-title">Work Experience</h2>
      <hr />
      {EXPERIENCES.map((exp, i) => (
        <div key={i} className="entry">
          <div className="entry-header">
            <span className="job-title">
              {exp.title} (Internship),{' '}
              <span className="company-name">{exp.company}</span>
            </span>
            <span className="date">{exp.period.split('·')[0].trim()}</span>
          </div>
          <div className="sub-details">{exp.location.replace('· On-site', '').trim()}</div>
          <ul>
            {exp.bullets.map((b, j) => (
              <li key={j} dangerouslySetInnerHTML={{ __html: b }} />
            ))}
          </ul>
        </div>
      ))}

      {/* ── Projects ── */}
      <h2 className="section-title">Projects</h2>
      <hr />
      {PROJECTS.map((proj, i) => (
        <div key={i} className="entry">
          <div className="entry-header">
            <span className="job-title">{proj.name} — {proj.sub}</span>
            <span className="date">{proj.year}</span>
          </div>
          {proj.assoc && <div className="sub-details">{proj.assoc}</div>}
          <ul>
            {proj.bullets.map((b, j) => (
              <li key={j}>{b}</li>
            ))}
          </ul>
        </div>
      ))}

      {/* ── Education ── */}
      <h2 className="section-title">Education</h2>
      <hr />
      {EDUCATION.map((edu, i) => (
        <div key={i} className="entry" style={{ marginTop: i > 0 ? '0.5rem' : 0 }}>
          <div className="entry-header">
            <span className="job-title">{edu.title}</span>
            <span className="date">{edu.period}</span>
          </div>
          <div className="sub-details">{edu.institution}</div>
        </div>
      ))}

      {/* ── Certifications ── */}
      <h2 className="section-title">Licenses &amp; Certifications</h2>
      <hr />
      {CERTIFICATIONS.map((cert, i) => (
        <div key={i} className="entry" style={{ marginTop: i > 0 ? '0.5rem' : 0 }}>
          <div className="entry-header">
            <span className="job-title">{cert.title}</span>
            <span className="date">{cert.period.split('·')[0].trim()}</span>
          </div>
          <div className="sub-details">{cert.issuer}</div>
        </div>
      ))}

      {/* ── Additional Info ── */}
      <h2 className="section-title">Additional Information</h2>
      <hr />
      <ul className="info-list">
        <li><strong>Core Technical Skills:</strong> {ADDITIONAL_SKILLS.coreSkills}</li>
        <li><strong>Methodology:</strong> {ADDITIONAL_SKILLS.methodology}</li>
        <li><strong>Languages:</strong> {ADDITIONAL_SKILLS.languages}</li>
      </ul>
    </div>
  )
}
