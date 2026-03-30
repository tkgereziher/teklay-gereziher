"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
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

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <>
      <header>
        <div className="container nav">
          <div className="nav-left">
            <a href="#" className="logo">
              TK<span className="text-gradient">.Dev</span>
            </a>
            <ul className="nav-links">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Hero Section */}
        <section id="about" className="hero">
          <div>
            <div className="profile-img-wrapper">
              <Image
                src="/tk.jpg"
                alt="Teklay Gereziher Profile"
                width={200}
                height={200}
                className="profile-img"
                priority
              />
            </div>
            <h1>
              Hi, I'm <span className="text-gradient">Teklay Gereziher</span>
            </h1>
            <h2>Senior Full-Stack Software Engineer</h2>
            <p className="subtitle">
              With over 6 years of experience architecting high-performance
              enterprise solutions, web platforms, and mobile applications using
              .NET Core, Angular, Laravel, and Flutter. Proven track record of
              driving technical excellence and delivering scalable
              architectures, improving system capacity by 40% for platforms
              supporting 10,000+ concurrent users. Expert in Microservices,
              Clean Architecture, state management, and delivering exceptional
              cross-platform user experiences.
            </p>
            <div className="btn-group">
              <a href="#contact" className="btn btn-primary">
                Contact Me
              </a>
              <a
                href="/Teklay_Gereziher_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Download Resume
              </a>
              <a
                href="https://linkedin.com/in/tkgereziher"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </section>

        {/* Services / What I Do */}
        <section id="services">
          <h2>What I Do</h2>
          <div className="grid">
            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <h3 className="card-title">System Architecture</h3>
              </div>
              <p>
                Designing highly scalable microservices and RESTful APIs capable
                of supporting 10,000+ continuous transactions and intricate
                logistics environments.
              </p>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <h3 className="card-title">Full-Stack Development</h3>
              </div>
              <p>
                Engineering premium web experiences end-to-end utilizing .NET
                Core, Angular, Vue.js, and Laravel, focusing on Clean
                Architecture.
              </p>
            </div>

            {/* <div className="card" ref={addToRefs}>
              <div className="card-header">
                <h3 className="card-title">Performance Optimization</h3>
              </div>
              <p>
                Implementing effective state management (NgRx) and optimizing
                database queries (MySQL) to reduce server load times by up to
                30%.
              </p>
            </div> */}

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <h3 className="card-title">Mobile App Development</h3>
              </div>
              <p>
                Crafting high-performance, cross-platform mobile applications
                for Android and iOS using Flutter, delivering native-like
                experiences and seamless API integrations.
              </p>
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section id="experience">
          <h2>Work Experience</h2>
          <div className="grid">
            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Senior Software Engineer</h3>
                  <div className="card-subtitle">Niyat Consultancy</div>
                </div>
                <span className="card-date">Jan 2025 - Present</span>
              </div>
              <ul className="card-list">
                <li>
                  Spearheading the end-to-end development of an enterprise-grade freight shipping platform utilizing ASP.NET Core and Angular 19+.
                </li>
                <li>
                  Architecting highly scalable microservices and resilient RESTful APIs capable of supporting 10,000+ daily transactions and concurrent users.
                </li>
                <li>
                  Implementing robust NgRx state management and advanced frontend optimization techniques to handle high-volume, real-time logistics data.
                </li>
                <li>
                  Mentoring engineering teams, enforcing code quality standards, and collaborating with cross-functional teams to drive architectural excellence.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">ASP.NET Core</span>
                <span className="tag">Angular 19+</span>
                <span className="tag">NgRx</span>
                <span className="tag">Microservices</span>
              </div>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Software Engineer / Flutter (Part-time)</h3>
                  <div className="card-subtitle">Aelaf Engineering</div>
                </div>
                <span className="card-date">Mar 2024 - Present</span>
              </div>
              <ul className="card-list">
                <li>
                  Developing and maintaining highly responsive, feature-rich cross-platform mobile applications for iOS and Android using Flutter and Dart.
                </li>
                <li>
                  Integrating RESTful APIs and utilizing modern state management solutions (such as BLoC and Riverpod) for seamless data flow.
                </li>
                <li>
                  Collaborating closely with UI/UX designers and backend teams to translate design prototypes into functional and intuitive mobile interfaces.
                </li>
                <li>
                  Ensuring optimal application performance, code quality, and responsiveness through continuous testing, debugging, and code reviews.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">Flutter</span>
                <span className="tag">Dart</span>
                <span className="tag">iOS & Android</span>
                <span className="tag">State Management</span>
              </div>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Senior Software Engineer</h3>
                  <div className="card-subtitle">Ahaz Platforms</div>
                </div>
                <span className="card-date">Jul 2023 - Jan 2025</span>
              </div>
              <ul className="card-list">
                <li>
                  Spearheaded the comprehensive full-stack development of the Ahazawi digital platform using Vue.js, Laravel, and Flutter architectures.
                </li>
                <li>
                  Optimized backend infrastructure and database schemas, resulting in a 40% increase in overall system scalability and user concurrency limits.
                </li>
                <li>
                  Led code quality initiatives, establishing best practices, and mentored junior developers to foster a culture of technical continuous improvement.
                </li>
                <li>
                  Introduced robust automated testing pipelines and performance monitoring tools, significantly reducing production bugs and system downtime.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">Vue.js</span>
                <span className="tag">Laravel</span>
                <span className="tag">Flutter</span>
                <span className="tag">Automated Testing</span>
              </div>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Software Engineer</h3>
                  <div className="card-subtitle">IQ Business Group</div>
                </div>
                <span className="card-date">Jun 2022 - Jun 2023</span>
              </div>
              <ul className="card-list">
                <li>
                  Engineered secure, scalable RESTful APIs and core backend modules leveraging Laravel, successfully reducing server response times by 25%.
                </li>
                <li>
                  Architected interactive, high-performance frontend interfaces utilizing Vue.js, driving a 15% improvement in user onboarding completion rates.
                </li>
                <li>
                  Conducted extensive database profiling and optimized complex MySQL queries, effectively decreasing application load times by over 30%.
                </li>
                <li>
                  Collaborated closely with product managers and cross-functional stakeholders to translate complex client requirements into technical deliverables.
                </li>
              </ul>
              <div className="tags">
                <span className="tag">Laravel</span>
                <span className="tag">Vue.js</span>
                <span className="tag">MySQL</span>
                <span className="tag">RESTful API</span>
              </div>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Apprentice Software Engineer</h3>
                  <div className="card-subtitle">Pentech Trading</div>
                </div>
                <span className="card-date">Mar 2020 - May 2022</span>
              </div>
              <ul className="card-list">
                <li>
                  Contributed to the front-end development of multiple complex enterprise web applications utilizing Angular and modern frontend ecosystems.
                </li>
                <li>
                  Identified architectural bottlenecks and resolved critical defects, ultimately increasing application stability and reducing production bugs by 20%.
                </li>
                <li>
                  Executed rigorous unit testing, integration testing, and comprehensive debugging procedures to ensure high-quality software delivery.
                </li>
                <li>
                  Adapted quickly to agile methodologies, participating in core engineering ceremonies, version control workflows, and collaborative code reviews.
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

        {/* Projects */}
        <section id="projects">
          <h2>Featured Projects</h2>
          <div className="grid">
            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Trucksload</h3>
                  <div className="card-subtitle">Freight Shipping Platform</div>
                </div>
                <span className="card-date">Jan 2025 - Present</span>
              </div>
              <p>
                Enterprise logistics platform built with ASP.NET Core and
                Angular 19+.
              </p>
              <ul className="card-list">
                <li>
                  Contributed to scalable architecture design and RESTful API
                  development.
                </li>
                <li>
                  Implemented NgRx-based state management and performance
                  optimization.
                </li>
                <li>
                  Supports 10,000+ daily transactions and 500+ concurrent users.
                </li>
              </ul>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Ahazawi</h3>
                  <div className="card-subtitle">Digital Learning Platform</div>
                </div>
                <span className="card-date">Jun 2023 - Jan 2025</span>
              </div>
              <p>
                Developed a scalable e-learning platform using Vue.js, Laravel,
                and Flutter.
              </p>
              <ul className="card-list">
                <li>Improved system scalability by 40%.</li>
                <li>Delivered responsive web and mobile experiences.</li>
              </ul>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">Moohro</h3>
                  <div className="card-subtitle">
                    Smart School Payment System
                  </div>
                </div>
                <span className="card-date">Jun 2022 - Jun 2023</span>
              </div>
              <p>
                Built secure payment APIs and interactive frontend modules using
                Laravel and Vue.js.
              </p>
              <ul className="card-list">
                <li>Reduced transaction processing errors by 25%.</li>
                <li>
                  Supporting 500+ daily users with seamless payment
                  integrations.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education & Skills */}
        <section id="education">
          <h2>Education & Skills</h2>
          <div className="grid">
            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <div>
                  <h3 className="card-title">B.S. in Information Technology</h3>
                  <div className="card-subtitle">
                    Mekelle Institute of Technology
                  </div>
                </div>
                <span className="card-date">Sep 2015 - Oct 2020</span>
              </div>
              <p className="text-secondary">
                Graduated with Distinction (CGPA: 3.94 / 4.0)
              </p>
              <ul className="card-list" style={{ marginTop: "1rem" }}>
                <li>Software Engineering & Web Technologies</li>
                <li>Database Systems & Computer Networks</li>
                <li>ASP.NET Development & OOP</li>
                <li>Data Structures & Algorithms</li>
              </ul>
            </div>

            <div className="card" ref={addToRefs}>
              <div className="card-header">
                <h3 className="card-title">Core Competencies</h3>
              </div>
              <div style={{ marginTop: "1rem" }}>
                <p className="card-subtitle">Technical Skills:</p>
                <div className="tags">
                  <span className="tag">System Architecture</span>
                  <span className="tag">Full-Stack Development</span>
                  <span className="tag">RESTful API Design</span>
                  <span className="tag">Microservices</span>
                  <span className="tag">NgRx</span>
                  <span className="tag">CI/CD</span>
                  <span className="tag">AWS & Azure</span>
                  <span className="tag">Agile Delivery</span>
                </div>
              </div>

              <div style={{ marginTop: "2rem" }}>
                <p className="card-subtitle">Certifications:</p>
                <ul className="card-list">
                  <li>Udacity - Programming Fundamentals</li>
                  <li>Coursera - Intro to Data Science (Python)</li>
                  <li>HackerRank - Problem Solving & Python</li>
                </ul>
              </div>

              <div style={{ marginTop: "2rem" }}>
                <p className="card-subtitle">Languages:</p>
                <div className="tags">
                  <span className="tag">English</span>
                  <span className="tag">Amharic (Native)</span>
                  <span className="tag">Tigrinya (Native)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          style={{ textAlign: "center", marginBottom: "var(--spacing-xl)" }}
        >
          <h2>Let's Work Together</h2>
          <p
            className="subtitle"
            style={{
              maxWidth: "600px",
              margin: "0 auto var(--spacing-lg)",
              color: "var(--text-secondary)",
            }}
          >
            I'm always open to discussing system architecture, full-stack
            development opportunities, or potential enterprise solutions.
          </p>
          <a
            href="mailto:tkgereziher@gmail.com"
            className="btn btn-primary"
            style={{ padding: "1rem 3rem", fontSize: "1.1rem" }}
          >
            tkgereziher@gmail.com
          </a>
        </section>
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
            &copy; {new Date().getFullYear()} Teklay Gereziher. All Rights
            Reserved.
          </p>
          <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>
            Addis Ababa, Ethiopia
          </p>
        </div>
      </footer>
    </>
  );
}
