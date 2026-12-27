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
    description:
      "End-to-end encrypted group chat with no accounts. Messages and media are encrypted in the browser with the Web Crypto API, so the server cannot read them.",
    demo: "https://cloak.cloakchat.workers.dev",
  },
  {
    images: [marketdeskDesktop, marketdeskOverview, marketdeskNews, marketdeskExpenses],
    title: "MarketDesk",
    stack: "React, FastAPI, PostgreSQL",
    description:
      "An investing and stock research workspace. It combines portfolio tracking and validated market data with chart analysis powered by RAG and local language models.",
  },
  {
    images: [fitnanceDesktop, fitnanceFood, fitnanceMeal, fitnanceDark],
    title: "FitNance",
    stack: "Angular, ASP.NET Core, SQL Server",
    description:
      "A fitness, nutrition, and savings planner with personalized daily targets, meal plans, and custom themes. JWT secures the API, and GitHub Actions workflows handle CI/CD for Azure.",
    code: "https://github.com/CarlCaraan/Angular-FitNance",
  },
  {
    images: [project16],
    title: "Matrix Software Solution",
    stack: "Next.js, Tailwind CSS",
    description:
      "A responsive company website that presents the products, solutions, and services of a software start-up in Laguna.",
    demo: "https://matrixsoftwaresolution.vercel.app/",
    code: "https://github.com/CarlCaraan/nextjs-matrix",
  },
  {
    images: [project15],
    title: "Project Blog App",
    stack: "React, CSS, Firebase",
    description:
      "A collaborative project board where signed-in users create projects, assign teammates, comment, and see who is online.",
    demo: "https://reactjs-blog-chatapp.web.app/",
    code: "https://github.com/CarlCaraan/reactjs-blog-chatapp",
  },
  {
    images: [project14],
    title: "Pokeflip Card Game",
    stack: "React, Tailwind CSS",
    description:
      "A browser memory game that challenges players to match every pair of cards within a limited number of turns.",
    demo: "https://pokeflip-game.netlify.app/",
    code: "https://github.com/CarlCaraan/reactjs-pokeflip",
  },
  {
    images: [project13],
    title: "DepEd SDO Laguna",
    stack: "Laravel, Bootstrap, SQL",
    description:
      "My capstone project: a centralized database system for a schools division office, covering personal data sheets, service records, and document requests.",
    code: "https://github.com/CarlCaraan/laravel9-sdo",
  },
  {
    images: [project12],
    title: "Gym Reservation System",
    stack: "Laravel, Bootstrap, SQL",
    description:
      "A gym management platform that brings bookings, appointments, equipment inventory, and income tracking into one system.",
    code: "https://github.com/CarlCaraan/laravel9-gym",
  },
  {
    images: [project11],
    title: "School Information System",
    stack: "PHP, Bootstrap, SQL",
    description:
      "A university website with news and events, school information, and user accounts.",
  },
  {
    images: [project10],
    title: "Loaning Management System",
    stack: "PHP, Bootstrap, SQL",
    description:
      "An admin system for lending operations that centralizes customer registration, loan records, and internal chat.",
    code: "https://github.com/CarlCaraan/corephp-aw01-project",
  },
  {
    images: [project9],
    title: "Lazapee ECommerce Website",
    stack: "React, Laravel, CSS Modules",
    description:
      "A progressive web app for online shopping, with a React storefront and a Laravel API for products, carts, orders, reviews, and notifications.",
    code: "https://github.com/CarlCaraan/laravel8-react-ecommerce",
  },
  {
    images: [project8],
    title: "School Management System",
    stack: "Laravel, Bootstrap, SQL",
    description:
      "A school administration system covering enrollment, attendance, grades, fees, payroll, and printable reports.",
    code: "https://github.com/CarlCaraan/laravel8-school-management-system",
  },
  {
    images: [project7],
    title: "Online Employment System",
    stack: "Flask, Bootstrap, SQLite",
    description:
      "A job platform where companies publish openings and applicants browse them, with an admin panel for users and posts.",
    code: "https://github.com/CarlCaraan/flask-employment-management",
  },
  {
    images: [project6],
    title: "Content Management System",
    stack: "Laravel, Bootstrap, SQL",
    description:
      "A content management system that lets administrators update sliders, brands, categories, and contact messages without touching code.",
    code: "https://github.com/CarlCaraan/laravel8-cms",
  },
  {
    images: [project5],
    title: "Online News Portal",
    stack: "Laravel, Bootstrap, SQL",
    description:
      "A news publishing platform with categories, tags, user accounts, and recoverable deleted posts.",
    code: "https://github.com/CarlCaraan/laravel5-news-portal",
  },
  {
    images: [project4],
    title: "Business Permit Registration",
    stack: "PHP, JavaScript, Bootstrap",
    description:
      "An online permit application system with PDF submission, email verification, and an approval workflow for administrators.",
    code: "https://github.com/CarlCaraan/corephp-business-permit-registration",
  },
  {
    images: [project3],
    title: "Social Media App",
    stack: "PHP, JavaScript, CSS",
    description:
      "A social network with posts, comments, likes, friend requests, private messages, and notifications.",
    code: "https://github.com/CarlCaraan/corephp-socialmedia-website",
  },
  {
    images: [project2],
    title: "Keyboard Shop",
    stack: "HTML, Bulma CSS, JavaScript",
    description:
      "A responsive storefront design for a mechanical keyboard brand, built with Bulma.",
    demo: "https://ikkawgears.netlify.app/",
    code: "https://github.com/CarlCaraan/Theme-Project-Bulma-KeyboardShop",
  },
  {
    images: [project1],
    title: "Water Billing Management System",
    stack: "Flask, Bootstrap, SQLite",
    description:
      "A billing portal where water consumers review their statements and download receipts.",
  },
  {
    images: [project0],
    title: "SB Information System",
    stack: "PHP, Bootstrap, MySQL",
    description:
      "An information system for a Sangguniang Bayan (municipal council) that presents its services and officials online.",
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
      <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-grayLight dark:text-grayLightest">
        {project.description}
      </p>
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
            From encrypted messaging and AI-powered research to government and
            school systems, these projects cover a wide range of users and
            technologies.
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
