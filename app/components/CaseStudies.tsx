import { caseStudies } from "../content";

export default function CaseStudies() {
  return (
    <section id="projects">
      <div className="section-header">
        <span className="section-eyebrow">Proof of Work</span>
        <h2>Featured Case Studies &amp; Outcomes</h2>
        <p className="section-subtitle">
          Real-world systems engineered to solve complex operational challenges with measurable outcomes.
        </p>
      </div>

      <div className="single-col-list">
        {caseStudies.map((study) => (
          <div className="card case-study-row-card" key={study.title}>
            <div className="case-study-row-header">
              <div className="case-study-title-group">
                <h3 className="card-title">{study.title}</h3>
                <div className="card-subtitle">{study.subtitle}</div>
                <p className="case-study-summary" style={{ margin: "0.25rem 0 0" }}>
                  {study.summary}
                </p>
              </div>
              <div className="case-study-meta-group">
                <span className="card-date">{study.date}</span>
                <div className="tags" style={{ margin: 0 }}>
                  {study.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="case-steps-horizontal">
              <div className="case-step case-step-challenge">
                <span className="case-step-tag">The Challenge</span>
                <p className="case-step-text">{study.challenge}</p>
              </div>

              <div className="case-step case-step-solution">
                <span className="case-step-tag">The Solution</span>
                <p className="case-step-text">{study.solution}</p>
              </div>

              <div className="case-step case-step-impact">
                <span className="case-step-tag">The Impact</span>
                <p className="case-step-text">{study.impact}</p>
                <div className="impact-highlights">
                  {study.highlights.map((highlight) => (
                    <span className="impact-pill" key={highlight}>
                      ✓ {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
