import { education } from "../content";

export default function Education() {
  return (
    <section id="education">
      <div className="section-header">
        <span className="section-eyebrow">Credentials</span>
        <h2>Education &amp; Qualifications</h2>
        <p className="section-subtitle">A strong academic foundation paired with continued learning.</p>
      </div>
      <div className="grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">{education.degree}</h3>
              <div className="card-subtitle">{education.school}</div>
            </div>
            <span className="card-date">{education.date}</span>
          </div>
          <p className="education-distinction">{education.distinction}</p>
          <ul className="card-list" style={{ marginTop: "1rem" }}>
            {education.coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Certifications &amp; Languages</h3>
          </div>
          <div style={{ marginTop: "0.5rem" }}>
            <p className="card-subtitle">Certifications:</p>
            <ul className="card-list">
              {education.certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <p className="card-subtitle">Spoken Languages:</p>
            <div className="tags">
              {education.languages.map((language) => (
                <span className="tag" key={language}>
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
