import { experience } from "../content";

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-header">
        <span className="section-eyebrow">Work History</span>
        <h2>Engineering Leadership &amp; Career</h2>
        <p className="section-subtitle">
          6+ years of production experience, from apprentice developer to technical lead.
        </p>
      </div>
      <div className="experience-grid">
        {experience.map((job) => (
          <div className="card experience-card" key={`${job.company}-${job.title}`}>
            <div className="card-header">
              <div>
                <h3 className="card-title">{job.title}</h3>
                <div className="card-subtitle">{job.company}</div>
              </div>
              <span className="card-date">{job.date}</span>
            </div>
            <ul className="card-list">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="tags">
              {job.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
