import { processSteps } from "../content";
import { ProcessGlyph } from "./icons";

export default function Process() {
  return (
    <section id="process">
      <div className="section-header">
        <span className="section-eyebrow">Engineering Approach</span>
        <h2>How I Work</h2>
        <p className="section-subtitle">
          A predictable, milestone-driven way of working that reduces delivery risk and ships production-ready
          software on schedule.
        </p>
      </div>

      <div className="process-grid">
        {processSteps.map((step, index) => (
          <div className="process-card" key={step.title}>
            <div className="process-card-top">
              <span className="process-step-num">{String(index + 1).padStart(2, "0")}</span>
              <div className="process-icon-box">
                <ProcessGlyph name={step.icon} />
              </div>
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <ul className="process-deliverables-list">
              {step.deliverables.map((deliverable) => (
                <li key={deliverable}>
                  <span className="process-check">✓</span> {deliverable}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
