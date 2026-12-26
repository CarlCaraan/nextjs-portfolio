import React from "react";
import ProjectCarousel from "./ProjectCarousel";

function RecentProjectsSection() {
  const handleViewAllClick = (e) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      window.history.pushState(null, "", "#projects");
    }
  };

  return (
    <section
      className="mt-12 bg-panel xl:-mt-14 dark:bg-grayLight"
      id="content"
    >
      {/* Start Content Heading */}
      <div className="text-[6.7vw] font-linksB big-title text-center pt-12 lg:pt-[4.3vw] text-grayLight select-none dark:text-grayLightest">
        Full Stack Developer
      </div>

      <div className="px-6 pt-3 text-center" data-aos="fade-up">
        <p className="font-linksSB text-[0.7rem] uppercase tracking-[0.18em] text-grayLighter dark:text-grayLightest/80">
          Projects &amp; Industry Experience
        </p>
        <p className="mx-auto mt-2 max-w-5xl font-linksSB text-sm font-bold leading-relaxed text-grayLight sm:text-base dark:text-grayLightest">
          <strong>National Judicial Institution</strong>
          <span className="mx-1.5 font-normal" aria-hidden="true">|</span>
          <strong>National Law Enforcement Agency</strong>
          <span className="mx-1.5 font-normal" aria-hidden="true">|</span>
          <strong>Government Agricultural Research Institution</strong>
          <span className="mx-1.5 font-normal" aria-hidden="true">|</span>
          <strong>Government-Related Infrastructure Corporation</strong>
        </p>
      </div>

      {/* End Content Heading */}

      {/* Start Container */}
      <div className="section-container relative">
        {/* Start Button */}
        <a
          href="#projects"
          onClick={handleViewAllClick}
          className="custom-btn group z-10 text-lg text-center block w-full mt-12 sm:text-xl lg:mt-8 lg:text-start lg:absolute lg:top-0 lg:right-[6rem] lg:w-32 lg:text-base dark:shadow-none cursor-pointer"
        >
          View all{" "}
          <span
            className="font-bold group-hover:ml-1 transition-all ease-in hidden lg:inline-block"
          >
            &rarr;
          </span>
        </a>
        {/* End Button */}

        <ProjectCarousel />
      </div>
      {/* End Container */}
    </section>
  );
}

export default RecentProjectsSection;
