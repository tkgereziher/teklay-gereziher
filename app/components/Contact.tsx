import { site } from "../content";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" style={{ marginBottom: "var(--spacing-xl)" }}>
      <div className="contact-cta-card">
        <div className="availability-badge" style={{ marginBottom: "1rem" }}>
          <span className="pulse-dot"></span>
          <span>{site.availability}</span>
        </div>

        <h2>Let&apos;s Talk</h2>
        <p
          className="subtitle"
          style={{
            maxWidth: "640px",
            margin: "0 auto var(--spacing-lg)",
            color: "var(--text-secondary)",
            fontSize: "var(--font-lead)",
            lineHeight: "1.6",
          }}
        >
          I&apos;m looking for a senior full-stack or technical lead role working with .NET and React. If
          you&apos;re hiring, or want to talk through a project, get in touch.
        </p>

        <CopyEmail email={site.email} />

        <div className="quick-channels">
          <a href={`mailto:${site.email}`} className="btn btn-primary" style={{ padding: "0.75rem 1.75rem" }}>
            Send Direct Email
          </a>

          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="channel-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
            Message on LinkedIn
          </a>

          <a href={site.github} target="_blank" rel="noopener noreferrer" className="channel-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            GitHub
          </a>

          <a href={site.phoneHref} className="channel-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            {site.phoneDisplay}
          </a>

          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="channel-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
