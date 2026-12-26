import { Fragment } from "react";

// Components
import Meta from "../components/Meta";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import RecentProjectsSection from "../components/RecentProjectsSection";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import ExperienceSection from "../components/ExperienceSection";
import ContactSection from "../components/ContactSection";
import QuoteSection from "../components/QuoteSection";
import Footer from "../components/Footer";
import TopScroll from "../components/TopScroll";
import ScrollProgress from "../components/ScrollProgress";

export default function Home() {
  return (
    <Fragment>
      <Meta />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* ========= Start Navigation ========= */}
      <Navbar />
      <ScrollProgress />
      {/* ========= End Navigation ========= */}

      {/* ========= Start Main Content ========= */}
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <RecentProjectsSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
        <QuoteSection />
      </main>
      {/* ========= End Main Content ========= */}

      <Footer />
      <TopScroll />
    </Fragment>
  );
}
