import React, { useRef, useState } from "react";
import Image from "next/image";
import { XMarkIcon } from "@heroicons/react/24/outline";

// Images
import cert1 from "../public/images/experience/cert1.jpg";
import cert2 from "../public/images/experience/cert2.png";
import cert3 from "../public/images/experience/cert3.jpg";
import cert4 from "../public/images/experience/cert4.jpg";
import cert5 from "../public/images/experience/cert5.jpg";
import cert6 from "../public/images/experience/cert6.png";
import cert7 from "../public/images/experience/cert7.jpg";
import cert8 from "../public/images/experience/cert8.png";
import cert9 from "../public/images/experience/cert9.jpg";
import cert10 from "../public/images/experience/cert10.jpg";
import cert11 from "../public/images/experience/cert11.png";

const LSPU = "Laguna State Polytechnic University";
const SMA = "Santa Maria Academy";

// Keep these dates the same as the CV.
const timeline = [
  {
    type: "Work",
    dates: "Nov 2023 - Present",
    title: "Full-Stack .NET Developer",
    place: "Philsoft Technologies Group, Inc.",
    current: true,
    highlights: [
      "Own multiple business systems from requirements gathering and system design to deployment and production support.",
      "Build and maintain accounting, savings and loan, payroll, billing, real estate, and document tracking systems.",
      "Develop web applications and APIs with Angular, ASP.NET Core, and C#, and maintain solutions in Web Forms and VB6.",
      "Optimize SQL queries and stored procedures, and deliver business reports with SAP Crystal Reports.",
      "Mentor trainees and newly hired developers in technical skills and development best practices.",
    ],
  },
  {
    type: "Work",
    dates: "Dec 2022 - Sep 2023",
    title: "Freelance Laravel and PHP Developer",
    place: "Matrix Software Solutions PH",
    highlights: [
      "Delivered client websites and web-based software as a full-stack developer, working independently and with a team.",
      "Built booking and appointment systems with Laravel and SQL.",
    ],
  },
  {
    type: "Education",
    dates: "2019 - 2023",
    title: "BS in Information Technology, Major in Web Development",
    place: LSPU,
    highlights: [
      "Dean's Lister",
      "On-the-job training at Extension and Training Services",
      "Capstone: DepEd SDO Laguna Centralized Database System",
    ],
  },
  {
    type: "Education",
    dates: "2017 - 2019",
    title: "Senior High School",
    place: SMA,
    highlights: ["Thesis: Arduino-based biometric attendance system"],
  },
  {
    type: "Education",
    dates: "2013 - 2017",
    title: "Junior High School",
    place: SMA,
    highlights: ["NCAE Topnotcher"],
  },
];

const certificates = [
  ["On-the-Job Training, Laguna State Polytechnic University", cert11],
  ["JavaScript, Sololearn", cert10],
  ["jQuery, Sololearn", cert9],
  ["Python for Beginners, Sololearn", cert8],
  ["PHP, Sololearn", cert7],
  ["SQL, Sololearn", cert6],
  ["HTML, Sololearn", cert5],
  ["CSS, Sololearn", cert4],
  ["Responsive Web Design, Sololearn", cert3],
  ["Responsive Web Design, freeCodeCamp", cert2],
  ["jQuery for Absolute Beginners, Udemy", cert1],
];

function Certificates() {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(null);

  const show = (certificate) => {
    setOpen(certificate);
    dialogRef.current.showModal();
  };

  return (
    <>
      <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-3 xl:grid-cols-4">
        {certificates.map((certificate) => {
          const [name, image] = certificate;
          return (
            <li key={name} className="reveal">
              <button
                type="button"
                aria-label={`View certificate: ${name}`}
                className="experience-cert-box"
                onClick={() => show(certificate)}
              >
                <Image
                  className="aspect-[4/3] w-full bg-white object-contain"
                  src={image}
                  alt=""
                  sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 45vw"
                />
              </button>
              <p className="mt-3 text-sm text-grayLight sm:text-base dark:text-grayLightest">{name}</p>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={open?.[0]}
        className="m-auto w-full max-w-4xl bg-transparent p-4 backdrop:bg-[#141321]/80"
        // A click on the dialog itself is a click outside the certificate.
        onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
      >
        {open && (
          <figure className="overflow-hidden rounded-xl bg-panel text-black dark:bg-dusk dark:text-white">
            <figcaption className="flex items-center justify-between gap-4 py-2 pl-5 pr-2 font-sansSB">
              {open[0]}
              <button
                type="button"
                className="icon-btn shrink-0"
                aria-label="Close certificate"
                onClick={() => dialogRef.current.close()}
              >
                <XMarkIcon aria-hidden="true" className="h-6 w-6" />
              </button>
            </figcaption>
            <Image
              className="max-h-[75vh] w-full bg-white object-contain"
              src={open[1]}
              alt={`Certificate: ${open[0]}`}
              sizes="(min-width: 960px) 896px, 95vw"
            />
          </figure>
        )}
      </dialog>
    </>
  );
}

function ExperienceSection() {
  return (
    <section className="scroll-mt-20 pt-12 lg:pt-20" id="experience">
      <div className="section-container">
        <div className="mt-12 lg:mt-24">
          <h2 className="big-heading-text">Experience</h2>
        </div>

        {/* Start Education Section */}
        <div className="mt-8 md:mt-16">
          <div className="socket"></div>
          <div className="mt-12 md:mt-16 lg:mt-20">
            <h3 className="experience-heading">Education &amp; Experience</h3>

            <ol className="timeline">
              {timeline.map(({ type, dates, title, place, highlights, current }) => (
                <li key={dates} className="timeline-row">
                  <div className="md:pt-1">
                    <p className="font-sansSB text-sm text-accent">{type}</p>
                    <p className="mt-1 text-base text-grayLighter dark:text-grayLightest">{dates}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`timeline-dot ${current ? "timeline-dot-current" : ""}`}
                  />
                  <div className="reveal mt-3 md:mt-0">
                    <h4 className="education-title">{title}</h4>
                    <p className="education-subtitle mt-1">{place}</p>
                    {highlights && (
                      <ul className="mt-4 space-y-2 text-base text-grayLight dark:text-grayLightest">
                        {highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        {/* End Education Section */}

        {/* Start Certification Section */}
        <div className="mt-12 md:mt-20">
          <div className="socket"></div>
          <div className="mt-12 md:mt-16 lg:mt-20">
            <h3 className="experience-heading">Certifications</h3>
            <p className="mt-6 text-center text-base text-grayLighter dark:text-grayLightest">
              Training completed through online courses and on-the-job experience.
            </p>
            <Certificates />
          </div>
        </div>
        {/* End Certification Section */}
      </div>
    </section>
  );
}

export default ExperienceSection;
