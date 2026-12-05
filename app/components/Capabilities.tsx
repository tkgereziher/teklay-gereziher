import { capabilities } from "../content";
import { CapabilityGlyph, CheckIcon } from "./icons";

export default function Capabilities() {
  return (
    <section id="skills">
      <div className="section-header">
        <span className="section-eyebrow">Expertise</span>
        <h2>Skills &amp; Capabilities</h2>
        <p className="section-subtitle">
          Backend architecture, responsive interfaces, and data-layer performance for systems that carry real
          production traffic.
        </p>
      </div>

      <div className="single-col-list">
        {capabilities.map((item) => (
          <div className="card capability-row-card" key={item.title}>
            <div className="capability-info">
              <div className="capability-title-row">
                <div className="service-icon-box">
                  <CapabilityGlyph name={item.icon} />
                </div>
                <div>
                  <h3 className="card-title">{item.title}</h3>
                  <div className="card-subtitle">{item.subtitle}</div>
                </div>
              </div>
              <p className="service-pitch">{item.pitch}</p>
              <div className="tags">
                {item.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="capability-deliverables-col">
              <div className="deliverables-heading">Core Engineering Deliverables</div>
              <ul className="service-deliverables">
                {item.deliverables.map((deliverable) => (
                  <li key={deliverable}>
                    <CheckIcon />
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
