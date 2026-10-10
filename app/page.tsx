"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const faqs = [
  {
    q: "What is your availability and turnaround time for new projects?",
    a: "I am actively taking on select freelance contracts, MVP builds, and architectural advisory engagements. For new sprints, onboarding typically kicks off within 3 to 5 business days following scope alignment.",
  },
  {
    q: "How do you handle timezones for remote international collaboration?",
    a: "I provide reliable overlapping working hours with clients across North America (EST/PST), Europe (GMT/CET), and the Middle East/Africa. I communicate proactively via Slack, GitHub/GitLab, and Loom so work progresses with zero friction.",
  },
  {
    q: "Do you work on fixed-price milestones or monthly sprint retainers?",
    a: "Both models are supported. For clearly scoped features, refactorings, or new platform builds, I work on transparent fixed-price milestone contracts. For ongoing architecture, feature velocity, or team advisory, I operate on dedicated weekly or monthly sprint retainers.",
  },
  {
    q: "Can you modernize or troubleshoot an existing, complex codebase?",
    a: "Yes, this is one of my core specialties. Much of my enterprise work involves stepping into existing systems to diagnose database bottlenecks, untangle monoliths into clean microservices, and optimize API latency without causing regressions or downtime.",
  },
  {
    q: "What happens after delivery? Do you provide warranty & support?",
    a: "Every engagement includes verified deployment telemetry, thorough architectural documentation, and a post-launch warranty support window to guarantee platform stability and smoothly onboard your internal team.",
  },
];

export default function Home() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const currentTheme =
      (document.documentElement.getAttribute("data-theme") as "light" | "dark") ||
      "light";
    setTheme(currentTheme);

    const removeNextIndicators = () => {
      const logo = document.getElementById("next-logo");
      if (logo) logo.remove();
      document.querySelectorAll("nextjs-portal").forEach((p) => p.remove());
    };
    removeNextIndicators();

    const handleMouseMove = (e: MouseEvent) => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    try {
      localStorage.setItem("tk-theme", newTheme);
    } catch {}
  };

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("tkgereziher@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <header>
        <div className="container nav">
          <div className="nav-left">
            <a href="#" className="logo">
              TK<span className="text-gradient">.Dev</span>
            </a>
          </div>

          <div className="nav-center">
            <div className="availability-badge" style={{ margin: 0 }}>
              <span className="pulse-dot"></span>
              <span>Available for Freelance</span>
            </div>
          </div>

          <div className="nav-right">
            <ul className="nav-links">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Solutions</a>
              </li>
              <li>
                <a href="#projects">Case Studies</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              <span className="theme-toggle-icon">
                {theme === "light" ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                  </svg>
                )}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Modern Split Hero Section */}
        <section id="about" className="hero-section">
          <div className="hero-container">
            <div className="hero-split">
              <div className="hero-content-col">
                {/* Social proof / Trust badge */}
                <div className="hero-trust-badge">
                  <div className="trust-avatar-group">
                    <span>⚡</span>
                  </div>
                  <div className="trust-text">
                    <strong>15+</strong> Enterprise Systems Delivered
                  </div>
                </div>

                {/* Main Headline */}
                <div className="hero-headline-group">
                  <div className="hero-intro-text">IT&apos;S ME</div>
                  <h1 className="hero-title">
                    TEKLAY <span className="text-gradient">GEREZIHER</span>
                  </h1>
                  <div className="hero-role-badge">
                    Senior Full-Stack Engineer &amp; System Architect
                  </div>
                </div>

                {/* Clean, Simple Bio */}
                <p className="hero-lead-text">
                  I architect resilient microservices, high-throughput backends, and reactive web platforms that scale seamlessly under heavy production load.
                </p>

                {/* Action Buttons */}
                <div className="hero-cta-group">
                  <a href="#contact" className="btn btn-primary">
                    Discuss Your Project
                  </a>
                  <a href="#projects" className="btn btn-secondary">
                    View Case Studies
                  </a>
                </div>

                {/* Integrated Stats Row */}
                <div className="hero-stats-row">
                  <div className="hero-stat-card">
                    <div className="hero-stat-val gradient-accent">6+</div>
                    <div className="hero-stat-lbl">Years Experience</div>
                  </div>
                  <div className="hero-stat-card">
                    <div className="hero-stat-val">15+</div>
                    <div className="hero-stat-lbl">Systems Delivered</div>
                  </div>
                  <div className="hero-stat-card">
                    <div className="hero-stat-val gradient-accent">100%</div>
                    <div className="hero-stat-lbl">On-Time Delivery</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Portrait */}
              <div className="hero-portrait-col">
                <div className="hero-portrait-card">
                  <div className="hero-portrait-frame">
                    <Image
                      src="/tk.jpg"
                      alt="Teklay Gereziher - Senior Full-Stack Engineer & System Architect"
                      width={440}
                      height={550}
                      className="hero-portrait-img"
                      priority
                    />
                  </div>

                  {/* Floating Call to Action Pill */}
                  <a href="#contact" className="hero-floating-cta">
                    <span className="floating-cta-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    </span>
                    <span>Schedule a Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* Services / What I Deliver */}
          <section id="services">
          <div className="section-header">
            <span className="section-eyebrow">Expertise &amp; Capabilities</span>
            <h2>Solutions &amp; Capabilities</h2>
            <p className="section-subtitle">
              Engineering robust architectures, zero-lag interfaces, and high-throughput systems designed to solve critical business bottlenecks.
            </p>
          </div>

          <div className="single-col-list">
            {/* Capability 1 */}
            <div className="card capability-row-card" ref={addToRefs}>
              <div className="capability-info">
                <div className="capability-title-row">
                  <div className="service-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                      <line x1="6" y1="6" x2="6.01" y2="6"></line>
                      <line x1="6" y1="18" x2="6.01" y2="18"></line>
                    </svg>
                  </div>
                  <div>
                    <h3 className="card-title">Enterprise Backend &amp; Microservices</h3>
                    <div className="card-subtitle">
                      Scalability &middot; Resilient APIs &middot; Clean Architecture
                    </div>
                  </div>
                </div>
                <p className="service-pitch">
                  Designing fault-tolerant, high-throughput microservices and RESTful APIs that eliminate downtime and handle 10,000+ daily operational transactions smoothly.
                </p>
                <div className="tags">
                  <span className="tag">ASP.NET Core</span>
                  <span className="tag">C#</span>
                  <span className="tag">Microservices</span>
                  <span className="tag">Clean Architecture</span>
                  <span className="tag">Docker</span>
                </div>
              </div>

              <div className="capability-deliverables-col">
                <div className="deliverables-heading">Core Engineering Deliverables</div>
                <ul className="service-deliverables">
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Clean Architecture &amp; Domain-Driven Design (DDD)
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    High-throughput RESTful &amp; gRPC API engineering
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Containerization &amp; automated CI/CD deployment pipelines
                  </li>
                </ul>
              </div>
            </div>

            {/* Capability 2 */}
            <div className="card capability-row-card" ref={addToRefs}>
              <div className="capability-info">
                <div className="capability-title-row">
                  <div className="service-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                      <polyline points="2 17 12 22 22 17"></polyline>
                      <polyline points="2 12 12 17 22 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h3 className="card-title">High-Performance Web Platforms</h3>
                    <div className="card-subtitle">
                      Real-time Dashboards &middot; State Architecture &middot; SPAs
                    </div>
                  </div>
                </div>
                <p className="service-pitch">
                  Building responsive, premium web applications and real-time operational portals that load instantly and provide effortless user workflows.
                </p>
                <div className="tags">
                  <span className="tag">Angular 19+</span>
                  <span className="tag">NgRx</span>
                  <span className="tag">Vue.js</span>
                  <span className="tag">TypeScript</span>
                  <span className="tag">TailwindCSS</span>
                </div>
              </div>

              <div className="capability-deliverables-col">
                <div className="deliverables-heading">Core Engineering Deliverables</div>
                <ul className="service-deliverables">
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Predictable state management with NgRx and Pinia
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Real-time telemetry, tracking &amp; logistics visualization
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Modular component design &amp; cross-browser optimization
                  </li>
                </ul>
              </div>
            </div>

            {/* Capability 3 */}
            <div className="card capability-row-card" ref={addToRefs}>
              <div className="capability-info">
                <div className="capability-title-row">
                  <div className="service-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                      <line x1="12" y1="18" x2="12.01" y2="18"></line>
                    </svg>
                  </div>
                  <div>
                    <h3 className="card-title">Cross-Platform Mobile Apps</h3>
                    <div className="card-subtitle">
                      iOS &amp; Android &middot; Offline-First &middot; Single Codebase
                    </div>
                  </div>
                </div>
                <p className="service-pitch">
                  Developing fluid, production-ready mobile apps with Flutter that reduce client engineering costs without sacrificing 60fps native performance.
                </p>
                <div className="tags">
                  <span className="tag">Flutter</span>
                  <span className="tag">Dart</span>
                  <span className="tag">iOS &amp; Android</span>
                  <span className="tag">BLoC</span>
                  <span className="tag">Riverpod</span>
                </div>
              </div>

              <div className="capability-deliverables-col">
                <div className="deliverables-heading">Core Engineering Deliverables</div>
                <ul className="service-deliverables">
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Single codebase deployment for both Apple App Store and Google Play
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Clean architecture with BLoC and Riverpod state patterns
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Offline caching, push notifications, and biometric authentication
                  </li>
                </ul>
              </div>
            </div>

            {/* Capability 4 */}
            <div className="card capability-row-card" ref={addToRefs}>
              <div className="capability-info">
                <div className="capability-title-row">
                  <div className="service-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="card-title">Database &amp; Latency Optimization</h3>
                    <div className="card-subtitle">
                      Query Profiling &middot; Caching Layers &middot; 30-40% Faster
                    </div>
                  </div>
                </div>
                <p className="service-pitch">
                  Identifying slow query bottlenecks and refactoring data layers to dramatically reduce server memory footprint and cloud hosting overhead.
                </p>
                <div className="tags">
                  <span className="tag">MySQL</span>
                  <span className="tag">SQL Server</span>
                  <span className="tag">Redis Caching</span>
                  <span className="tag">Performance Tuning</span>
                </div>
              </div>

              <div className="capability-deliverables-col">
                <div className="deliverables-heading">Core Engineering Deliverables</div>
                <ul className="service-deliverables">
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Profiling query execution plans, indexing, and connection pools
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Redis caching strategies and database migration auditing
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Sustained 30–40% decrease in response latency during high-load periods
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Projects / Case Studies */}
        <section id="projects">
          <div className="section-header">
            <span className="section-eyebrow">Proof of Work</span>
            <h2>Featured Case Studies &amp; Outcomes</h2>
            <p className="section-subtitle">
              Real-world systems engineered to solve complex operational challenges with measurable business outcomes.
            </p>
          </div>

          <div className="single-col-list">
            {/* Trucksload Case Study */}
            <div className="card case-study-row-card" ref={addToRefs}>
              <div className="case-study-row-header">
                <div className="case-study-title-group">
                  <h3 className="card-title">Trucksload</h3>
                  <div className="card-subtitle">Enterprise Freight Shipping Platform</div>
                  <p className="case-study-summary" style={{ margin: "0.25rem 0 0" }}>
                    Mission-critical logistics platform coordinating freight shipments, automated rate bidding, and high-frequency live tracking.
                  </p>
                </div>
                <div className="case-study-meta-group">
                  <span className="card-date">Jan 2025 - Present</span>
                  <div className="tags" style={{ margin: 0 }}>
                    <span className="tag">ASP.NET Core</span>
                    <span className="tag">Angular 19+</span>
                    <span className="tag">NgRx</span>
                    <span className="tag">Microservices</span>
                  </div>
                </div>
              </div>

              <div className="case-steps-horizontal">
                <div className="case-step case-step-challenge">
                  <span className="case-step-tag">The Challenge</span>
                  <p className="case-step-text">
                    Legacy freight systems struggled with severe latency degradation during peak booking hours, causing desynchronized shipment records and order bottlenecks.
                  </p>
                </div>

                <div className="case-step case-step-solution">
                  <span className="case-step-tag">The Solution</span>
                  <p className="case-step-text">
                    Architected resilient microservices in ASP.NET Core with Clean Architecture boundaries, backed by an Angular 19+ front-end featuring NgRx reactive state management for real-time fleet synchronization.
                  </p>
                </div>

                <div className="case-step case-step-impact">
                  <span className="case-step-tag">The Impact</span>
                  <p className="case-step-text">
                    Consistently supports 10,000+ daily transactions and 500+ concurrent active operators with sub-second API response times and zero platform downtime.
                  </p>
                  <div className="impact-highlights">
                    <span className="impact-pill">✓ 10,000+ Daily Transactions</span>
                    <span className="impact-pill">✓ 500+ Concurrent Users</span>
                    <span className="impact-pill">✓ 99.9% Uptime</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ahazawi Case Study */}
            <div className="card case-study-row-card" ref={addToRefs}>
              <div className="case-study-row-header">
                <div className="case-study-title-group">
                  <h3 className="card-title">Ahazawi</h3>
                  <div className="card-subtitle">Scalable Digital Learning Platform</div>
                  <p className="case-study-summary" style={{ margin: "0.25rem 0 0" }}>
                    Comprehensive educational platform delivering interactive digital courses, assessments, and multi-channel student collaboration.
                  </p>
                </div>
                <div className="case-study-meta-group">
                  <span className="card-date">Jun 2023 - Jan 2025</span>
                  <div className="tags" style={{ margin: 0 }}>
                    <span className="tag">Vue.js</span>
                    <span className="tag">Laravel</span>
                    <span className="tag">Flutter</span>
                    <span className="tag">MySQL</span>
                  </div>
                </div>
              </div>

              <div className="case-steps-horizontal">
                <div className="case-step case-step-challenge">
                  <span className="case-step-tag">The Challenge</span>
                  <p className="case-step-text">
                    Unpredictable traffic surges during exam periods triggered backend database stalls and inconsistent performance across separate web and mobile codebases.
                  </p>
                </div>

                <div className="case-step case-step-solution">
                  <span className="case-step-tag">The Solution</span>
                  <p className="case-step-text">
                    Refactored the core backend architecture in Laravel, overhauled MySQL database indexing, and built a unified cross-platform experience using Vue.js for web and Flutter for mobile.
                  </p>
                </div>

                <div className="case-step case-step-impact">
                  <span className="case-step-tag">The Impact</span>
                  <p className="case-step-text">
                    Increased total system scalability by 40%, streamlined release cycles with automated testing, and eliminated session drop-offs during peak concurrent usage.
                  </p>
                  <div className="impact-highlights">
                    <span className="impact-pill">✓ +40% Scalability Boost</span>
                    <span className="impact-pill">✓ Web &amp; Mobile Parity</span>
                    <span className="impact-pill">✓ Automated CI/CD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Moohro Case Study */}
            <div className="card case-study-row-card" ref={addToRefs}>
              <div className="case-study-row-header">
                <div className="case-study-title-group">
                  <h3 className="card-title">Moohro</h3>
                  <div className="card-subtitle">Smart School Payment System</div>
                  <p className="case-study-summary" style={{ margin: "0.25rem 0 0" }}>
                    High-security institutional financial portal automating fee collection, digital receipts, and real-time reconciliation.
                  </p>
                </div>
                <div className="case-study-meta-group">
                  <span className="card-date">Jun 2022 - Jun 2023</span>
                  <div className="tags" style={{ margin: 0 }}>
                    <span className="tag">Laravel</span>
                    <span className="tag">Vue.js</span>
                    <span className="tag">Payment APIs</span>
                    <span className="tag">MySQL</span>
                  </div>
                </div>
              </div>

              <div className="case-steps-horizontal">
                <div className="case-step case-step-challenge">
                  <span className="case-step-tag">The Challenge</span>
                  <p className="case-step-text">
                    Peak tuition payment periods overwhelmed legacy payment endpoints, leading to payment timeouts, duplicate charges, and tedious manual accounting verification.
                  </p>
                </div>

                <div className="case-step case-step-solution">
                  <span className="case-step-tag">The Solution</span>
                  <p className="case-step-text">
                    Engineered idempotent payment gateway integrations in Laravel with automated transaction retry pipelines, paired with a reactive, user-friendly Vue.js interface.
                  </p>
                </div>

                <div className="case-step case-step-impact">
                  <span className="case-step-tag">The Impact</span>
                  <p className="case-step-text">
                    Decreased transaction processing errors by 25%, successfully supported 500+ daily active users, and provided full audit transparency for school administrators.
                  </p>
                  <div className="impact-highlights">
                    <span className="impact-pill">✓ -25% Transaction Errors</span>
                    <span className="impact-pill">✓ 500+ Daily Active Users</span>
                    <span className="impact-pill">✓ Instant Audit Trails</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work / Process Blueprint */}
        <section id="process">
          <div className="section-header">
            <span className="section-eyebrow">Client Engagement Blueprint</span>
            <h2>How We Work Together</h2>
            <p className="section-subtitle">
              A predictable, milestone-driven engineering framework designed to eliminate project risk and deliver production-ready software on schedule.
            </p>
          </div>

          <div className="process-grid">
            {/* Step 1 */}
            <div className="process-card" ref={addToRefs}>
              <div className="process-card-top">
                <span className="process-step-num">01</span>
                <div className="process-icon-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </div>
              </div>
              <h3>Architecture &amp; Scope Audit</h3>
              <p>
                In-depth review of business objectives, system bottlenecks, data flows, and non-functional requirements to set clear technical boundaries and KPIs.
              </p>
              <ul className="process-deliverables-list">
                <li><span className="process-check">✓</span> System Architecture Blueprint</li>
                <li><span className="process-check">✓</span> Technology &amp; Risk Assessment</li>
                <li><span className="process-check">✓</span> Milestone &amp; SLA Alignment</li>
              </ul>
            </div>

            {/* Step 2 */}
            <div className="process-card" ref={addToRefs}>
              <div className="process-card-top">
                <span className="process-step-num">02</span>
                <div className="process-icon-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                  </svg>
                </div>
              </div>
              <h3>Milestone-Driven Sprints</h3>
              <p>
                Structured 1–2 week sprints delivering iterative, testable features with continuous staging deployments and asynchronous video walkthroughs.
              </p>
              <ul className="process-deliverables-list">
                <li><span className="process-check">✓</span> Working Staging Previews</li>
                <li><span className="process-check">✓</span> Async Slack &amp; Loom Demos</li>
                <li><span className="process-check">✓</span> Transparent Task Tracking</li>
              </ul>
            </div>

            {/* Step 3 */}
            <div className="process-card" ref={addToRefs}>
              <div className="process-card-top">
                <span className="process-step-num">03</span>
                <div className="process-icon-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
              </div>
              <h3>Clean Code &amp; Rigorous QA</h3>
              <p>
                Strict adherence to Clean Architecture, SOLID principles, high-coverage unit &amp; integration test suites, and automated CI/CD security checks.
              </p>
              <ul className="process-deliverables-list">
                <li><span className="process-check">✓</span> Automated Test Coverage</li>
                <li><span className="process-check">✓</span> CI/CD Automated Pipelines</li>
                <li><span className="process-check">✓</span> Zero Technical Debt Policy</li>
              </ul>
            </div>

            {/* Step 4 */}
            <div className="process-card" ref={addToRefs}>
              <div className="process-card-top">
                <span className="process-step-num">04</span>
                <div className="process-icon-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </div>
              </div>
              <h3>Zero-Downtime Rollout</h3>
              <p>
                Canary or blue/green production deployment with real-time performance telemetry, comprehensive system documentation, and warranty support.
              </p>
              <ul className="process-deliverables-list">
                <li><span className="process-check">✓</span> Zero-Downtime Deployment</li>
                <li><span className="process-check">✓</span> Full Architecture Docs</li>
                <li><span className="process-check">✓</span> Post-Launch Support &amp; Handoff</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section id="experience">
          <div className="section-header">
            <span className="section-eyebrow">Work History</span>
            <h2>Engineering Leadership &amp; Career</h2>
            <p className="section-subtitle">
              6+ years of production experience driving software architecture, technical velocity, and cross-functional engineering teams.
            </p>
          </div>
          <div className="experience-grid">
            <div className="card experience-card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Senior Software Engineer</h3>
                  <div className="card-subtitle">Niyat Consultancy</div>
                </div>
                <span className="card-date">Jan 2025 - Present</span>
              </div>
              <ul className="card-list">
                <li>
                  Spearheading architecture and microservices in ASP.NET Core &amp; Angular 19+ for an enterprise freight shipping platform supporting 10,000+ daily transactions.
                </li>
                <li>
                  Implemented NgRx reactive state management and real-time telemetry; mentoring engineers and enforcing Clean Architecture standards.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">ASP.NET Core</span>
                <span className="tag">Angular 19+</span>
                <span className="tag">NgRx</span>
                <span className="tag">Microservices</span>
              </div>
            </div>

            <div className="card experience-card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Software Engineer / Flutter (Contract)</h3>
                  <div className="card-subtitle">Aelaf Engineering</div>
                </div>
                <span className="card-date">Mar 2024 - Present</span>
              </div>
              <ul className="card-list">
                <li>
                  Engineered cross-platform mobile apps for iOS &amp; Android with Flutter and Dart, integrating BLoC/Riverpod state patterns and offline sync.
                </li>
                <li>
                  Partnered with UI/UX and backend teams to build native-speed interfaces, seamless authentication, and reliable REST API data pipelines.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">Flutter</span>
                <span className="tag">Dart</span>
                <span className="tag">iOS &amp; Android</span>
                <span className="tag">State Management</span>
              </div>
            </div>

            <div className="card experience-card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Senior Software Engineer</h3>
                  <div className="card-subtitle">Ahaz Platforms</div>
                </div>
                <span className="card-date">Jul 2023 - Jan 2025</span>
              </div>
              <ul className="card-list">
                <li>
                  Led end-to-end full-stack engineering of the Ahazawi platform using Vue.js, Laravel, and Flutter, boosting concurrency limits by 40%.
                </li>
                <li>
                  Optimized MySQL schemas and introduced automated CI/CD testing pipelines, significantly cutting production bugs and downtime.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">Vue.js</span>
                <span className="tag">Laravel</span>
                <span className="tag">Flutter</span>
                <span className="tag">Automated Testing</span>
              </div>
            </div>

            <div className="card experience-card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Software Engineer</h3>
                  <div className="card-subtitle">IQ Business Group</div>
                </div>
                <span className="card-date">Jun 2022 - Jun 2023</span>
              </div>
              <ul className="card-list">
                <li>
                  Engineered scalable Laravel RESTful APIs and optimized MySQL queries, slashing server response times by 25–30%.
                </li>
                <li>
                  Architected interactive Vue.js user interfaces that drove a 15% improvement in onboarding completion rates.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">Laravel</span>
                <span className="tag">Vue.js</span>
                <span className="tag">MySQL</span>
                <span className="tag">RESTful API</span>
              </div>
            </div>

            <div className="card experience-card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Apprentice Software Engineer</h3>
                  <div className="card-subtitle">Pentech Trading</div>
                </div>
                <span className="card-date">Mar 2020 - May 2022</span>
              </div>
              <ul className="card-list">
                <li>
                  Developed complex enterprise web components in Angular with rigorous unit and integration testing workflows.
                </li>
                <li>
                  Resolved critical architectural bottlenecks, reducing application defect rates by 20% across agile delivery cycles.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">Angular</span>
                <span className="tag">Unit Testing</span>
                <span className="tag">Git</span>
                <span className="tag">Agile</span>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Core Competencies */}
        <section id="education">
          <div className="section-header">
            <span className="section-eyebrow">Credentials</span>
            <h2>Education &amp; Qualifications</h2>
            <p className="section-subtitle">
              Academic excellence in distributed systems paired with continuous professional certifications.
            </p>
          </div>
          <div className="grid">
            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">B.S. in Information Technology</h3>
                  <div className="card-subtitle">
                    Mekelle Institute of Technology (MIT)
                  </div>
                </div>
                <span className="card-date">Sep 2015 - Oct 2020</span>
              </div>
              <p className="text-secondary" style={{ color: "#34d399", fontWeight: 600 }}>
                Graduated with Distinction &middot; CGPA: 3.94 / 4.0
              </p>
              <ul className="card-list" style={{ marginTop: "1rem" }}>
                <li>Software Engineering &amp; Distributed Systems</li>
                <li>Advanced Database Architecture &amp; Indexing</li>
                <li>Object-Oriented Programming &amp; Design Patterns</li>
                <li>Data Structures, Algorithms &amp; System Reliability</li>
              </ul>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <h3 className="card-title">Certifications &amp; Core Stack</h3>
              </div>
              <div style={{ marginTop: "0.5rem" }}>
                <p className="card-subtitle">Verified Certifications:</p>
                <ul className="card-list">
                  <li>Udacity &mdash; Programming Fundamentals</li>
                  <li>Coursera &mdash; Intro to Data Science (Python)</li>
                  <li>HackerRank &mdash; Problem Solving &amp; Python (Advanced)</li>
                </ul>
              </div>

              <div style={{ marginTop: "1.5rem" }}>
                <p className="card-subtitle">Spoken Languages:</p>
                <div className="tags">
                  <span className="tag">English (Professional)</span>
                  <span className="tag">Amharic (Native)</span>
                  <span className="tag">Tigrinya (Native)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client FAQ Section */}
        <section id="faq">
          <div className="section-header">
            <span className="section-eyebrow">Client FAQ</span>
            <h2>Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Direct answers to common questions about availability, pricing models, timezones, and project onboarding.
            </p>
          </div>

          <div className="faq-container">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className={`faq-card ${isOpen ? "open" : ""}`}
                  ref={addToRefs}
                >
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-chevron">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </span>
                  </button>
                  {isOpen && <div className="faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Frictionless Contact Section */}
        <section id="contact" style={{ marginBottom: "var(--spacing-xl)" }}>
          <div className="contact-cta-card">
            <div className="availability-badge" style={{ marginBottom: "1rem" }}>
              <span className="pulse-dot"></span>
              <span>Accepting Select Freelance Contracts &amp; Advisory</span>
            </div>

            <h2>Let's Build or Scale Your Platform</h2>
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
              Whether you need to scale an enterprise backend, eliminate architecture bottlenecks, or engineer a high-performance web/mobile product from scratch, I'm ready to help you deliver.
            </p>

            {/* Frictionless Email Copy Box */}
            <div className="email-copy-bar">
              <span className="email-address">tkgereziher@gmail.com</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`copy-button ${copied ? "copied" : ""}`}
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Channels */}
            <div className="quick-channels">
              <a
                href="mailto:tkgereziher@gmail.com"
                className="btn btn-primary"
                style={{ padding: "0.75rem 1.75rem" }}
              >
                Send Direct Email
              </a>

              <a
                href="https://linkedin.com/in/tkgereziher"
                target="_blank"
                rel="noopener noreferrer"
                className="channel-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
                Message on LinkedIn
              </a>

              <a
                href="tel:+251963537662"
                className="channel-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                +251 963 537 662
              </a>

              <a
                href="/Teklay_Gereziher_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="channel-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Resume
              </a>
            </div>
          </div>
        </section>
        </div>
      </main>

      <footer>
        <div className="container">
          <div className="socials">
            <a
              href="https://linkedin.com/in/tkgereziher"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:tkgereziher@gmail.com">Email</a>
            <a href="tel:+251963537662">Phone</a>
          </div>
          <p>
            &copy; {new Date().getFullYear()} Teklay Gereziher &middot; Senior Full-Stack Engineer &amp; System Architect.
          </p>
          <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>
            Addis Ababa, Ethiopia &middot; Open to Remote Worldwide Engagements
          </p>
        </div>
      </footer>
    </>
  );
}

