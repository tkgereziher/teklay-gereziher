import { site } from "../content";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="socials">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.phoneHref}>Phone</a>
        </div>
        <p>
          &copy; {new Date().getFullYear()} {site.name} &middot; {site.role} &middot; {site.focus}
        </p>
        <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>
          {site.location} &middot; Open to Remote Roles Worldwide &middot; Built with Next.js and React (
          <a href={site.sourceRepo} target="_blank" rel="noopener noreferrer">
            source
          </a>
          )
        </p>
      </div>
    </footer>
  );
}
