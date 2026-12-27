import React from "react";
import Image from "next/image";

// Components
import AboutHeading from "./AboutHeading";

// Images
import figma from "../../public/images/about/figma.svg";
import adobeXD from "../../public/images/about/adobe xd.svg";
import html from "../../public/images/about/html.svg";
import css from "../../public/images/about/css.svg";
import sass from "../../public/images/about/sass.svg";
import javascript from "../../public/images/about/javscript.svg";
import jquery from "../../public/images/about/jquery.svg";
import bootstrap from "../../public/images/about/bootstrap.svg";
import tailwind from "../../public/images/about/tailwind.svg";
import react from "../../public/images/about/react.svg";
import node from "../../public/images/about/nodejs.svg";
import next from "../../public/images/about/nextjs.svg";
import laravel from "../../public/images/about/laravel.svg";
import firebase from "../../public/images/about/firebase.svg";
import mysql from "../../public/images/about/mysql.svg";
import vscode from "../../public/images/about/vs code.svg";
import git from "../../public/images/about/git.svg";
import asp from "../../public/images/about/asp.svg";
import csharp from "../../public/images/about/csharp.svg";
import sqlserver from "../../public/images/about/sqlserver.svg";
import angular from "../../public/images/about/angular.svg";
import azure from "../../public/images/about/azure.svg";
import github from "../../public/images/about/github.svg";
import claude from "../../public/images/about/claude.svg";
import codex from "../../public/images/about/codex.svg";
import antigravity from "../../public/images/about/antigravity.svg";
import gemini from "../../public/images/about/gemini.svg";
import githubCopilot from "../../public/images/about/githubcopilot.svg";
import python from "../../public/images/about/python.svg";
import fastapi from "../../public/images/about/fastapi.svg";
import postgresql from "../../public/images/about/postgresql.svg";
import ollama from "../../public/images/about/ollama.svg";
import rust from "../../public/images/about/rust.svg";
import typescript from "../../public/images/about/typescript.svg";

// Keep every claim here backed by a real project or the CV.
const aiCapabilities = [
  [
    "LLM integration",
    "I connect language models to full-stack products through Python and FastAPI services. In MarketDesk, a multimodal model reads stock charts and news and returns structured results to a React interface.",
  ],
  [
    "RAG and local models",
    "I ground model answers in retrieved data and keep their sources attached. MarketDesk runs its models locally through Ollama, so chart screenshots and prompts are not sent to a cloud AI provider.",
  ],
  [
    "Prompt engineering",
    "I write prompts as specifications, with clear roles, constraints, reference examples, and output schemas. Retrieved content is treated as evidence, never as instructions.",
  ],
  [
    "AI-assisted development",
    "I use coding assistants for planning, implementation, debugging, testing, and documentation. I stay responsible for the architecture, the review, and the final code.",
  ],
  [
    "Workflow automation",
    "I turn repetitive steps into dependable pipelines, from collecting and filtering market news to building and deploying applications with GitHub Actions.",
  ],
  [
    "Output validation",
    "I check model output in code before anyone relies on it, and the application says so clearly when the evidence is insufficient.",
  ],
];

// These describe the language itself, not specific reverse engineering projects.
const rustReasons = [
  [
    "Low-level control",
    "Rust works directly with bytes, memory layouts, and native interfaces, the same level at which compiled software operates.",
  ],
  [
    "Memory safety",
    "Safe Rust prevents common memory errors at compile time, which matters when a tool has to parse unfamiliar or malformed data.",
  ],
  [
    "Native performance",
    "Rust compiles to native code without a garbage collector, a strong fit for fast, self-contained analysis tools.",
  ],
];

const skillGroups = [
  {
    title: "Tech Stacks",
    skills: [
      ["React", react],
      ["Node.js", node],
      ["Next.js", next],
      ["Laravel", laravel],
      [".NET", asp],
      ["C#", csharp],
      ["Angular", angular, true],
      ["Python", python, true],
      ["FastAPI", fastapi, true],
    ],
  },
  {
    title: "Web",
    skills: [
      ["HTML", html],
      ["CSS", css],
      ["Sass", sass],
      ["JavaScript", javascript],
      ["TypeScript", typescript, true],
      ["jQuery", jquery],
    ],
  },
  {
    title: "Tools & Cloud",
    skills: [
      ["Visual Studio Code", vscode],
      ["Git", git],
      ["GitHub", github, true],
      ["Microsoft Azure", azure, true],
    ],
  },
  {
    title: "Database",
    skills: [
      ["Firebase", firebase],
      ["MySQL", mysql],
      ["SQL Server", sqlserver],
      ["PostgreSQL", postgresql, true],
    ],
  },
  {
    title: "UX/UI",
    skills: [
      ["Figma", figma],
      ["Adobe XD", adobeXD, true],
    ],
  },
  {
    title: "CSS Frameworks",
    skills: [
      ["Bootstrap", bootstrap],
      ["Tailwind CSS", tailwind],
    ],
  },
];

const aiTools = [
  ["Claude", claude, true],
  ["Codex", codex, true],
  ["Antigravity", antigravity, true],
  ["Gemini", gemini, true],
  ["GitHub Copilot", githubCopilot, true],
  ["Ollama", ollama, true],
];

function CapabilityList({ items }) {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-8">
      {items.map(([name, text]) => (
        <div key={name}>
          <dt className="font-sansSB text-lg text-black dark:text-white">{name}</dt>
          <dd className="mt-2 text-base leading-relaxed text-grayLight dark:text-grayLightest">
            {text}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Specialization({ title, intro, children }) {
  return (
    <div className="custom-border-dashed reveal md:col-span-2">
      <div className="sm:p-3 lg:p-5">
        <h4 className="font-serif text-2xl text-black md:text-3xl lg:text-4xl dark:text-white">
          {title}
        </h4>
        <p className="mb-8 mt-3 max-w-[70ch] text-base leading-relaxed text-grayLight lg:text-lg dark:text-grayLightest">
          {intro}
        </p>
        {children}
      </div>
    </div>
  );
}

function SkillTile({ name, logo, showLabel }) {
  return (
    <li className="skill-tile">
      <Image
        className={showLabel ? "h-7 w-7 object-contain" : "h-11 w-full max-w-[7rem] object-contain"}
        src={logo}
        alt={showLabel ? "" : name}
      />
      {showLabel && <span>{name}</span>}
    </li>
  );
}

function SkillsSection() {
  return (
    <section className="mt-12 lg:mt-0" id="skills">
      <div className="section-container-fluid">
        {/* Start Grid Container */}
        <div className="grid place-items-center">
          {/* Start About Heading */}
          <AboutHeading>Skills</AboutHeading>
          {/* End About Heading */}

          <p className="col-start-1 col-span-9 max-w-[70ch] justify-self-start py-6 text-base text-black sm:text-xl md:col-start-2 md:py-12 lg:text-2xl dark:text-white">
            The specializations, languages, and tools I use to turn
            requirements into reliable, maintainable software.
          </p>
        </div>
        {/* End Grid Container */}
      </div>

      {/* Start Skills Content */}
      <div
        className="bg-panel py-16 dark:bg-dusk"
      >
        <div className="section-container-fluid">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-6">
            <Specialization
              title="AI Engineering"
              intro="I treat AI as an engineering discipline: a clear use case, a well-designed integration, and results that can be checked."
            >
              <CapabilityList items={aiCapabilities} />
              <h5 className="skills-heading mt-10">AI tools I work with</h5>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                {aiTools.map(([name, logo, showLabel]) => (
                  <SkillTile key={name} name={name} logo={logo} showLabel={showLabel} />
                ))}
              </ul>
            </Specialization>

            <Specialization
              title="Reverse Engineering"
              intro="I specialize in working backward from how software behaves to how it is built. Rust is the language I pair with this work."
            >
              <div className="flex flex-col gap-8 md:flex-row md:gap-10">
                <ul className="w-32 shrink-0">
                  <SkillTile name="Rust" logo={rust} showLabel />
                </ul>
                <CapabilityList items={rustReasons} />
              </div>
            </Specialization>

            {skillGroups.map(({ title, skills }) => (
              <div key={title} className="custom-border-dashed reveal">
                <h4 className="skills-heading">{title}</h4>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {skills.map(([name, logo, showLabel]) => (
                    <SkillTile key={name} name={name} logo={logo} showLabel={showLabel} />
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Start Post Skills Content */}
          <div
            className="mt-16 mb-0 text-center text-black
            sm:mt-24 sm:mb-8
            dark:text-white"
          >
            <a
              className="font-sansSB text-2xl transition-colors duration-200 hover:text-accent sm:text-5xl"
              href="https://www.figma.com/proto/ObYG9JGcC7f0fXupjUipqG/Portfolio_v2?page-id=1%3A3&node-id=17%3A13&viewport=-798%2C-746%2C0.62&scaling=scale-down-width&starting-point-node-id=17%3A13"
              title="Figma prototype"
              target="_blank"
              rel="noopener noreferrer"
            >
              Work that matters to
              <br /> clients who value design
            </a>

            <div
              className="mt-6 flex flex-col items-center gap-4 sm:mt-10"
            >
              <div>
                <a
                  className="text-link sm:text-xl"
                  href="/downloads/Carl Caraan - Resume (2026).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View CV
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
          {/* End Post Skills Content */}
        </div>
      </div>
      {/* End Skills Content */}
    </section>
  );
}

export default SkillsSection;
