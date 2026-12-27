import React from "react";
import ProfileSection from "./about/ProfileSection";
import SkillsSection from "./about/SkillsSection";

function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 pt-12 lg:pt-20">
      {/* Start About Intro Header */}
      <div className="section-container-fluid mb-12 lg:mb-20">
        <div className="flex flex-col md:flex-row">
          <div className="basis-2/5 pt-4">
            <h2 className="font-sansSB text-3xl leading-loose text-black md:font-sans md:text-[6.6vw] md:uppercase md:leading-none dark:text-white">
              About <span className="md:ml-[16.7vw] md:block">Me</span>
            </h2>
          </div>
          <div className="basis-3/5 py-6 md:py-[4vw]">
            <h3 className="text-xl leading-tight [text-wrap:balance] sm:text-[3.6vw]">
              Full-stack engineering and applied AI
            </h3>
            <p className="mt-5 text-base text-grayLight md:text-lg xl:text-[1.6vw] xl:leading-tight dark:text-grayLightest">
              I take software from requirements and system design through
              deployment and production support, with experience serving
              financial, government, and cooperative institutions.
            </p>
          </div>
        </div>
      </div>
      {/* End About Intro Header */}

      <ProfileSection />
      <SkillsSection />
    </section>
  );
}

export default AboutSection;
