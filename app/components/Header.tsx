import { navLinks, site } from "../content";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header>
      <div className="container nav">
        <div className="nav-left">
          <a href="#about" className="logo">
            TK<span className="text-gradient">.Dev</span>
          </a>
        </div>

        <div className="nav-center">
          <div className="availability-badge" style={{ margin: 0 }}>
            <span className="pulse-dot"></span>
            <span>{site.availability}</span>
          </div>
        </div>

        <div className="nav-right">
          <nav aria-label="Primary">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
