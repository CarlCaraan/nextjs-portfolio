import React from "react";
import Image from "next/image";

// Components
import AboutHeading from "./AboutHeading";

// Images
import CarlPNG from "../../public/images/avatar.png";

const details = [
  [
    "Areas of Expertise",
    [
      "LLM integration and API development with Python and FastAPI",
      "Enterprise application development with .NET and Angular",
      "Azure deployments and CI/CD with GitHub Actions",
      "REST APIs, SQL Server optimization, and reporting",
      "Requirements analysis and production support",
    ],
  ],
  [
    "Interests",
    [
      "Software architecture and process automation",
      "AI-assisted software development",
      "AI Automation workflows",
      "Stock market analysis and trading",
    ],
  ],
  [
    "Education",
    [
      "Bachelor of Science in Information Technology",
      "Laguna State Polytechnic University",
    ],
  ],
];

function ProfileSection() {
  return (
    <section className="mt-12 lg:mt-0" id="profile">
      <div className="section-container-fluid">
        <div className="grid place-items-center">
          <AboutHeading>Profile</AboutHeading>

          <div className="col-start-1 col-span-9 justify-self-stretch py-4 md:col-start-2 md:py-16 lg:py-24">
            <div className="flex flex-col-reverse xl:flex-row xl:gap-12">
              <div className="basis-1/2">
                <h4 className="pt-12 text-2xl md:text-3xl lg:text-4xl xl:pt-0 xl:text-5xl">
                  Carl Aaron D. Caraan
                </h4>

                <dl className="mt-10 flex flex-col gap-8">
                  {details.map(([label, items]) => (
                    <div key={label} className="flex gap-4">
                      <dt className="basis-2/5 text-base text-black sm:text-xl dark:text-white">
                        {label}
                      </dt>
                      <dd className="basis-3/5 text-base text-grayLight sm:text-xl dark:text-grayLightest">
                        <ul className="flex flex-col gap-2">
                          {items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="reveal basis-1/2">
                <Image
                  className="w-full mx-auto md:mx-0 md:w-3/4 xl:w-full"
                  src={CarlPNG}
                  alt="Illustrated portrait of Carl in front of a sunset city with palm trees"
                  sizes="(min-width: 1280px) 38vw, (min-width: 768px) 55vw, 90vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileSection;
