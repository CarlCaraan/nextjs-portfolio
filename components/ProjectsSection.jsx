import React, { useRef, useState } from "react";
import { CodeBracketIcon, ComputerDesktopIcon } from "@heroicons/react/24/outline";
import RotatingImage from "./RotatingImage";
import GithubSection from "./GithubSection";

// Images
import project0 from "../public/images/projects/project0.jpg";
import project1 from "../public/images/projects/project1.jpg";
import project2 from "../public/images/projects/project2.png";
import project3 from "../public/images/projects/project3.png";
import project4 from "../public/images/projects/project4.png";
import project5 from "../public/images/projects/project5.png";
import project6 from "../public/images/projects/project6.png";
import project7 from "../public/images/projects/project7.png";
import project8 from "../public/images/projects/project8.png";
import project9 from "../public/images/projects/project9.png";
import project10 from "../public/images/projects/project10.png";
import project11 from "../public/images/projects/project11.png";
import project12 from "../public/images/projects/project12.png";
import project13 from "../public/images/projects/project13.png";
import project14 from "../public/images/projects/project14.png";
import project15 from "../public/images/projects/project15.png";
import project16 from "../public/images/projects/project16.png";
import fitnanceDesktop from "../public/images/landing_page/fitnance-desktop.png";
import fitnanceFood from "../public/images/landing_page/fitnance-desktop-food.png";
import fitnanceMeal from "../public/images/landing_page/fitnance-desktop-meal.png";
import fitnanceDark from "../public/images/landing_page/fitnance-desktop-dark.png";
import cloakDesktop from "../public/images/landing_page/cloak-desktop.png";
import cloakCode from "../public/images/landing_page/cloak-desktop-code.png";
import cloakSheet from "../public/images/landing_page/cloak-desktop-sheet.png";
import cloakMail from "../public/images/landing_page/cloak-desktop-mail.png";
import marketdeskDesktop from "../public/images/landing_page/marketdesk-desktop.png";
import marketdeskOverview from "../public/images/landing_page/marketdesk-desktop-overview.png";
import marketdeskNews from "../public/images/landing_page/marketdesk-desktop-news.png";
import marketdeskExpenses from "../public/images/landing_page/marketdesk-desktop-expenses.png";

// Newest first. Leave out demo or code when there is no public link.
const projects = [
  {
    images: [cloakDesktop, cloakCode, cloakSheet, cloakMail],
    title: "Cloak",
    stack: "React, TypeScript, Tailwind CSS",
    demo: "https://cloak.cloakchat.workers.dev",
  },
  {
    images: [marketdeskDesktop, marketdeskOverview, marketdeskNews, marketdeskExpenses],
    title: "MarketDesk",
    stack: "React, FastAPI, PostgreSQL",
  },
  {
    images: [fitnanceDesktop, fitnanceFood, fitnanceMeal, fitnanceDark],
    title: "FitNance",
    stack: "Angular, ASP.NET Core, SQL Server",
    code: "https://github.com/CarlCaraan/Angular-FitNance",
  },
  {
    images: [project16],
    title: "Matrix Software Solution",
    stack: "Next.js, Tailwind CSS",
    demo: "https://matrixsoftwaresolution.vercel.app/",
    code: "https://github.com/CarlCaraan/nextjs-matrix",
  },
  {
    images: [project15],
    title: "Project Blog App",
    stack: "React, CSS, Firebase",
    demo: "https://reactjs-blog-chatapp.web.app/",
    code: "https://github.com/CarlCaraan/reactjs-blog-chatapp",
  },
  {
    images: [project14],
    title: "Pokeflip Card Game",
    stack: "React, Tailwind CSS",
    demo: "https://pokeflip-game.netlify.app/",
    code: "https://github.com/CarlCaraan/reactjs-pokeflip",
  },
  {
    images: [project13],
    title: "DepEd SDO Laguna",
    stack: "Laravel, Bootstrap, SQL",
    code: "https://github.com/CarlCaraan/laravel9-sdo",
  },
  {
    images: [project12],
    title: "Gym Reservation System",
    stack: "Laravel, Bootstrap, SQL",
    code: "https://github.com/CarlCaraan/laravel9-gym",
  },
  {
    images: [project11],
    title: "School Information System",
    stack: "PHP, Bootstrap, SQL",
  },
  {
    images: [project10],
    title: "Loaning Management System",
    stack: "PHP, Bootstrap, SQL",
    code: "https://github.com/CarlCaraan/corephp-aw01-project",
  },
  {
    images: [project9],
    title: "Lazapee ECommerce Website",
    stack: "React, Laravel, CSS Modules",
    code: "https://github.com/CarlCaraan/laravel8-react-ecommerce",
  },
  {
    images: [project8],
    title: "School Management System",
    stack: "Laravel, Bootstrap, SQL",
    code: "https://github.com/CarlCaraan/laravel8-school-management-system",
  },
  {
    images: [project7],
    title: "Online Employment System",
    stack: "Flask, Bootstrap, SQLite",
    code: "https://github.com/CarlCaraan/flask-employment-management",
  },
  {
    images: [project6],
    title: "Content Management System",
    stack: "Laravel, Bootstrap, SQL",
    code: "https://github.com/CarlCaraan/laravel8-cms",
  },
  {
    images: [project5],
    title: "Online News Portal",
    stack: "Laravel, Bootstrap, SQL",
    code: "https://github.com/CarlCaraan/laravel5-news-portal",
  },
  {
    images: [project4],
    title: "Business Permit Registration",
    stack: "PHP, JavaScript, Bootstrap",
    code: "https://github.com/CarlCaraan/corephp-business-permit-registration",
  },
  {
    images: [project3],
    title: "Social Media App",
    stack: "PHP, JavaScript, CSS",
    code: "https://github.com/CarlCaraan/corephp-socialmedia-website",
  },
  {
    images: [project2],
    title: "Keyboard Shop",
    stack: "HTML, Bulma CSS, JavaScript",
    demo: "https://ikkawgears.netlify.app/",
    code: "https://github.com/CarlCaraan/Theme-Project-Bulma-KeyboardShop",
  },
  {
    images: [project1],
    title: "Booking Management System",
    stack: "Flask, Bootstrap, SQLite",
  },
  {
    images: [project0],
    title: "SB Information System",
    stack: "PHP, Bootstrap, MySQL",
  },
];

const FIRST_VIEW = 6;

function ProjectLinks({ project, className, ...props }) {
  const links = [
    ["Demo", project.demo, ComputerDesktopIcon],
    ["Code", project.code, CodeBracketIcon],
  ].filter(([, href]) => href);

  if (!links.length) return null;
  return (
    <div className={className} {...props}>
      {links.map(([label, href, Icon]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.title}`}
          className="project-link"
        >
          <Icon aria-hidden="true" className="h-5 w-5" />
          {label}
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project, index, hidden }) {
  return (
    <li hidden={hidden} className="group reveal">
      <div className="project_image-box relative aspect-[2/1] overflow-hidden">
        <RotatingImage
          images={project.images}
          alt={`${project.title} screenshot`}
          delay={index * 1000}
        />
      </div>
      <h3 className="project_title mt-6">{project.title}</h3>
      <p className="project_subtitle">{project.stack}</p>
      <ProjectLinks project={project} className="mt-4 flex gap-3" />
    </li>
  );
}

function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const toggleRef = useRef(null);

  const toggle = () => {
    setShowAll(!showAll);
    // Closing the list removes a lot of page, so keep the button in view.
    if (showAll) requestAnimationFrame(() => toggleRef.current.scrollIntoView({ block: "center" }));
  };

  return (
    <section className="scroll-mt-20 pt-12 lg:pt-20" id="projects">
      <div className="section-container">
        {/* Start Heading */}
        <div className="mt-12 lg:mt-24">
          <h2 className="big-heading-text">Latest Projects</h2>
          <p className="mt-6 max-w-[65ch] text-base leading-normal text-grayLight sm:text-lg lg:mt-12 dark:text-grayLightest">
            A selection of projects showcasing how I adapt to client needs and
            solve real-world problems through web applications. The results
            include systems for managing bookings, registrations, and school
            information, designed to support more efficient workflows.
          </p>
        </div>
        {/* End Heading */}

        <ul
          id="project-list"
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-20 lg:gap-x-10 lg:gap-y-16"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              hidden={!showAll && index >= FIRST_VIEW}
            />
          ))}
        </ul>

        <div className="mt-12 text-center lg:mt-16">
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={showAll}
            aria-controls="project-list"
            className="outline-btn"
            onClick={toggle}
          >
            {showAll ? "Show fewer projects" : `Show all ${projects.length} projects`}
          </button>
        </div>

        {/* GitHub Contributions */}
        <GithubSection />

        {/* Start Post Project Section */}
        <div
          className="mt-20 text-center text-black lg:mt-32 dark:text-white"
        >
          <h3 className="text-2xl font-sansSB mb-12 sm:text-5xl">
            Feeling strong?
            <br /> Let&#39;s get to work!
          </h3>

          <div className="flex flex-col items-center gap-4">
            <div>
              <a
                className="text-link sm:text-xl"
                href="#contact"
              >
                Get in touch
              </a>
            </div>

            <div>
              <a
                className="email-link"
                href="mailto:caraancarlaaron@gmail.com"
              >
                caraancarlaaron@gmail.com
              </a>
            </div>
          </div>
        </div>
        {/* End Post Project Section */}
      </div>
    </section>
  );
}

export default ProjectsSection;
