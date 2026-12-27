import React from "react";
import Image from "next/image";
import CarlPNG from "../public/images/avatar_nobg.png";

function HeroSection() {
  return (
    <section id="hero" className="section-container pt-8 md:pt-16 pb-12">
      <div className="flex flex-col-reverse items-center lg:flex-row">
        {/* Left Section */}
        <div className="lg:basis-1/2">
          <h1 className="text-4xl font-sansB text-center mt-12 lg:text-start sm:text-5xl lg:mt-12 xl:mt-0 xl:text-6xl">
            Let&#39;s Build <br /> Something Epic
          </h1>
          <p className="mt-6 text-grayLight text-center lg:text-start sm:text-2xl dark:text-grayLightest">
            <span className="font-sansSB">Software Engineer</span> based in Laguna,
            Philippines
          </p>
          <p className="mx-auto mt-4 max-w-[52ch] text-center text-base leading-relaxed text-grayLight lg:mx-0 lg:text-start lg:text-lg dark:text-grayLightest">
            I build enterprise platforms and AI-powered applications.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-12 lg:justify-start">
            <a href="#projects" className="solid-btn">
              View my projects
            </a>
            <a href="#about" className="text-link">
              Discover more about me
            </a>
          </div>
        </div>

        {/* Right Section. The fixed width keeps space for the photo while it loads */}
        <div className="w-[75vw] lg:w-auto lg:basis-1/2">
          <Image
            className="w-3/4 mx-auto md:w-5/6 lg:mr-0"
            src={CarlPNG}
            alt="Carl Caraan"
            sizes="(min-width: 1024px) 40vw, 75vw"
            preload
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
