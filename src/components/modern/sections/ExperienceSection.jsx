import { EXPERIENCES } from '../../../data/portfolioData'

export default function ExperienceSection() {
  return (
    <div className="ms-section">
      <p className="ms-section-title">Experience</p>

      {EXPERIENCES.map((exp, i) => (
        <div key={i} className="ms-exp-item">
          <div className="ms-exp-header">
            <span className="ms-exp-title">{exp.title}</span>
            <span className="ms-exp-year">{exp.period}</span>
          </div>
          <p className="ms-exp-company">
            {exp.company} &middot; {exp.type} &middot; {exp.location}
          </p>
          <ul className="ms-exp-bullets">
            {exp.bullets.map((b, j) => (
              <li key={j} dangerouslySetInnerHTML={{ __html: b }} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
