import { EDUCATION, CERTIFICATIONS } from '../../../data/portfolioData'

export default function EducationSection() {
  return (
    <div className="ms-section">
      <p className="ms-section-title">Education</p>

      {EDUCATION.map((edu, i) => (
        <div key={i} className="ms-edu-item">
          <div className="ms-edu-left">
            <p className="ms-edu-title">{edu.title}</p>
            <p className="ms-edu-institution">{edu.institution}</p>
          </div>
          <span className="ms-edu-year">{edu.period}</span>
        </div>
      ))}

      <div className="ms-divider" />
      <p className="ms-section-title">Certifications</p>

      {CERTIFICATIONS.map((cert, i) => (
        <div key={i} className="ms-cert-item">
          <div className="ms-cert-header">
            <span className="ms-cert-title">{cert.title}</span>
            <span className="ms-cert-year">{cert.period.split('·')[0].trim()}</span>
          </div>
          <p className="ms-cert-issuer">{cert.issuer}</p>
        </div>
      ))}
    </div>
  )
}
