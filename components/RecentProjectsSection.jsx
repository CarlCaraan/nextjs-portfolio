import React from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import ProjectCarousel from "./ProjectCarousel";

const industries = [
  "National Judicial Institution",
  "National Law Enforcement Agency",
  "Government Agricultural Research Institution",
  "Government-Related Infrastructure Corporation",
];

function RecentProjectsSection() {
  return (
    <section className="mt-12 bg-panel xl:-mt-14 dark:bg-dusk" id="content">
      <h2 className="text-[6.7vw] big-title text-center pt-12 lg:pt-[4.3vw] text-grayLight select-none dark:text-grayLightest">
        Full Stack Developer
      </h2>

      <div className="px-6 pt-4 text-center">
        <h3 className="font-sansSB text-base text-grayLighter sm:text-lg dark:text-grayLightest">
          Projects &amp; Industry Experience
        </h3>
        <ul className="mx-auto mt-2 flex max-w-5xl flex-col items-center justify-center gap-x-6 gap-y-1 text-sm text-grayLight sm:text-base md:flex-row md:flex-wrap dark:text-grayLightest">
          {industries.map((industry) => (
            <li key={industry}>{industry}</li>
          ))}
        </ul>
      </div>

      <div className="section-container">
        <div className="mt-8 flex justify-center sm:justify-end sm:pr-3">
          <a href="#projects" className="outline-btn gap-2">
            View all <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
        <ProjectCarousel />
      </div>
    </section>
  );
}

export default RecentProjectsSection;
