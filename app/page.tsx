import Capabilities from "./components/Capabilities";
import CardGlow from "./components/CardGlow";
import CaseStudies from "./components/CaseStudies";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Process from "./components/Process";

// Server Component: only ThemeToggle, CopyEmail and CardGlow ship client-side JavaScript.
export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <div className="container">
          <Capabilities />
          <CaseStudies />
          <Process />
          <Experience />
          <Education />
          <Contact />
        </div>
      </main>

      <Footer />
      <CardGlow />
    </>
  );
}
