import Image from "next/image";
import { heroStats, site } from "../content";

export default function Hero() {
  return (
    <section id="about" className="hero-section">
      <div className="hero-container">
        <div className="hero-split">
          <div className="hero-content-col">
            <div className="hero-trust-badge">
              <div className="trust-avatar-group">
                <span aria-hidden="true">⚡</span>
              </div>
              <div className="trust-text">
                <strong>15+</strong> Enterprise Systems Delivered
              </div>
            </div>

            <div className="hero-headline-group">
              <div className="hero-intro-text">HELLO, I&apos;M</div>
              <h1 className="hero-title">
                TEKLAY <span className="text-gradient">GEREZIHER</span>
              </h1>
              <div className="hero-role-badge">
                {site.role} &middot; {site.focus}
              </div>
            </div>

            <p className="hero-lead-text">
              Technical lead building enterprise platforms with ASP.NET Core and React: resilient APIs,
              microservices, and web front-ends that hold up under production load.
            </p>

            <div className="hero-cta-group">
              <a href="#contact" className="btn btn-primary">
                Get in Touch
              </a>
              <a href="#projects" className="btn btn-secondary">
                View Case Studies
              </a>
            </div>

            <div className="hero-stats-row">
              {heroStats.map((stat) => (
                <div className="hero-stat-card" key={stat.label}>
                  <div className={`hero-stat-val${stat.accent ? " gradient-accent" : ""}`}>{stat.value}</div>
                  <div className="hero-stat-lbl">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-portrait-col">
            <div className="hero-portrait-card">
              <div className="hero-portrait-frame">
                <Image
                  src="/tk.jpg"
                  alt={`${site.name}, ${site.role}`}
                  width={440}
                  height={550}
                  className="hero-portrait-img"
                  priority
                />
              </div>

              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="hero-floating-cta">
                <span className="floating-cta-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                </span>
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
