import { PROJECTS } from '../../../data/portfolioData'

export default function ProjectsSection() {
  return (
    <div className="ms-section">
      <p className="ms-section-title">Projects</p>

      {PROJECTS.map((proj, i) => (
        <div key={i} className="ms-proj-item">
          <div className="ms-proj-header">
            <span className="ms-proj-name">{proj.name}</span>
            <span className="ms-proj-year">{proj.year}</span>
          </div>
          <p className="ms-proj-desc">{proj.sub} — {proj.bullets[1]}</p>
          <div className="ms-proj-links">
            {proj.liveUrl && (
              <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="ms-proj-link">
                Live ↗
              </a>
            )}
            {proj.sourceUrl && (
              <a href={proj.sourceUrl} target="_blank" rel="noreferrer" className="ms-proj-link">
                Source ↗
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
