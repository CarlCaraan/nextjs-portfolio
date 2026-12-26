import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "@heroicons/react/24/outline";

// Images
import cloakDesktopLogin from "../public/images/landing_page/cloak-desktop-login.png";
import cloakDesktop from "../public/images/landing_page/cloak-desktop.png";
import cloakDesktopCode from "../public/images/landing_page/cloak-desktop-code.png";
import cloakDesktopSheet from "../public/images/landing_page/cloak-desktop-sheet.png";
import cloakPhoneLogin from "../public/images/landing_page/cloak-phone-login.png";
import cloakPhone from "../public/images/landing_page/cloak-phone.png";
import cloakPhoneCode from "../public/images/landing_page/cloak-phone-code.png";
import cloakPhoneSheet from "../public/images/landing_page/cloak-phone-sheet.png";
import marketdeskDesktopLogin from "../public/images/landing_page/marketdesk-desktop-login.png";
import marketdeskDesktop from "../public/images/landing_page/marketdesk-desktop.png";
import marketdeskDesktopOverview from "../public/images/landing_page/marketdesk-desktop-overview.png";
import marketdeskDesktopNews from "../public/images/landing_page/marketdesk-desktop-news.png";
import marketdeskPhoneLogin from "../public/images/landing_page/marketdesk-phone-login.png";
import marketdeskPhone from "../public/images/landing_page/marketdesk-phone.png";
import marketdeskPhoneRotation from "../public/images/landing_page/marketdesk-phone-rotation.png";
import marketdeskPhoneNews from "../public/images/landing_page/marketdesk-phone-news.png";
import fitnanceDesktopLogin from "../public/images/landing_page/fitnance-desktop-login.png";
import fitnanceDesktop from "../public/images/landing_page/fitnance-desktop.png";
import fitnanceDesktopFood from "../public/images/landing_page/fitnance-desktop-food.png";
import fitnanceDesktopMeal from "../public/images/landing_page/fitnance-desktop-meal.png";
import fitnancePhoneLogin from "../public/images/landing_page/fitnance-phone-login.png";
import fitnancePhone from "../public/images/landing_page/fitnance-phone.png";
import fitnancePhoneFood from "../public/images/landing_page/fitnance-phone-food.png";
import fitnancePhoneMeal from "../public/images/landing_page/fitnance-phone-meal.png";
import ProjectImage1 from "../public/images/landing_page/Project 1.png";
import ProjectImage2 from "../public/images/landing_page/Project 2.png";
import ProjectImage3 from "../public/images/landing_page/Project 3.png";

const projects = [
  {
    title: "Cloak",
    stack: "ReactJS + TypeScript",
    url: "https://cloak.cloakchat.workers.dev",
    desktop: [cloakDesktopLogin, cloakDesktop, cloakDesktopCode, cloakDesktopSheet],
    phone: [cloakPhoneLogin, cloakPhone, cloakPhoneCode, cloakPhoneSheet],
  },
  {
    title: "MarketDesk",
    stack: "ReactJS + FastAPI",
    desktop: [marketdeskDesktopLogin, marketdeskDesktop, marketdeskDesktopOverview, marketdeskDesktopNews],
    phone: [marketdeskPhoneLogin, marketdeskPhoneRotation, marketdeskPhone, marketdeskPhoneNews],
  },
  {
    title: "FitNance",
    stack: "Angular + ASP.NET Core",
    desktop: [fitnanceDesktopLogin, fitnanceDesktop, fitnanceDesktopFood, fitnanceDesktopMeal],
    phone: [fitnancePhoneLogin, fitnancePhone, fitnancePhoneFood, fitnancePhoneMeal],
  },
  { title: "DepEd SDO Laguna", stack: "Laravel + Bootstrap", desktop: [ProjectImage1] },
  { title: "Lazapee ECommerce Website", stack: "ReactJS + Laravel", desktop: [ProjectImage2] },
  { title: "Online Employment System", stack: "Flask", desktop: [ProjectImage3] },
];

// Stacks a project's screenshots in one frame and crossfades to the current one.
function Screens({ images, shot, alt, className, sizes }) {
  return (
    <div className="relative">
      {images.map((image, index) => (
        <Image
          key={image.src}
          className={`${className} transition-opacity duration-700 motion-reduce:transition-none ${
            index === 0 ? "" : "absolute inset-0 h-full object-cover object-top"
          } ${index === shot ? "opacity-100" : "opacity-0"}`}
          src={image}
          alt={index === 0 ? alt : ""}
          sizes={sizes}
        />
      ))}
    </div>
  );
}

function Mockup({ project, shot }) {
  return (
    <div className="relative">
      {/* Browser */}
      <div
        className={`w-[91%] overflow-hidden rounded-lg bg-[#24222b] shadow-xl ring-1 ring-black/20 dark:ring-white/20 sm:rounded-xl ${
          project.phone ? "" : "mx-auto"
        }`}
      >
        <div className="flex h-5 items-center gap-1 px-2.5 sm:h-8 sm:gap-1.5 sm:px-4" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57] sm:h-2.5 sm:w-2.5" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e] sm:h-2.5 sm:w-2.5" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840] sm:h-2.5 sm:w-2.5" />
        </div>
        <Screens
          className="aspect-[1280/676] w-full object-cover object-top"
          images={project.desktop}
          shot={shot}
          alt={`${project.title} on a desktop screen`}
          sizes="(min-width: 1536px) 1220px, 90vw"
        />
      </div>

      {/* Phone */}
      {project.phone && (
        <div className="absolute -bottom-3 right-0 w-[19%] rounded-[12%/5.5%] bg-[#17151c] p-[0.6%] shadow-lg ring-1 ring-white/30">
          <Screens
            className="w-full rounded-[10%/4.6%]"
            images={project.phone}
            shot={shot}
            alt={`${project.title} on a phone`}
            sizes="(min-width: 1536px) 260px, 20vw"
            />
        </div>
      )}
    </div>
  );
}

// A project with several screenshots shows each one before the carousel moves on.
const SHOT_MS = 2000;
const SINGLE_SHOT_MS = 4000;

const arrowClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-grayLight/30 text-grayLight transition-colors hover:border-violet hover:bg-violet hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet dark:border-grayLightest/40 dark:text-grayLightest dark:hover:text-white";

function ProjectCarousel() {
  const trackRef = useRef(null);
  const settleRef = useRef(null);
  const dragRef = useRef(null);
  const [active, setActive] = useState(0);
  const [shots, setShots] = useState({});
  const previousRef = useRef(0);
  const shot = shots[active] || 0;
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const paused = !visible || held || focused || stopped;

  useEffect(() => () => clearTimeout(settleRef.current), []);

  const goTo = (index) => {
    const next = (index + projects.length) % projects.length;
    const track = trackRef.current;
    setActive(next);
    track.scrollTo({ left: next * track.clientWidth });
  };

  // Wait until the carousel is on screen, so visitors start at the first project.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  // Projects start again at their first screenshot, except the one still sliding out of view.
  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = active;
    if (previous !== active) {
      setShots((current) => ({ [previous]: current[previous], [active]: current[active] }));
    }
  }, [active]);

  // Every change or pause restarts the timer, so each screenshot gets its full time.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = projects[active].desktop.length;
    const timer = setInterval(() => {
      if (document.hidden) return;
      if (shot + 1 < count) setShots((current) => ({ ...current, [active]: shot + 1 }));
      else goTo(active + 1);
    }, count > 1 ? SHOT_MS : SINGLE_SHOT_MS);
    return () => clearInterval(timer);
  }, [active, shot, paused]);

  // Follow a swipe once it settles, so quick arrow clicks are not undone midway.
  const handleScroll = () => {
    clearTimeout(settleRef.current);
    settleRef.current = setTimeout(() => {
      const track = trackRef.current;
      if (!track || dragRef.current) return;
      track.style.scrollSnapType = "";
      setActive(Math.round(track.scrollLeft / track.clientWidth));
    }, 120);
  };

  // Touch and trackpads scroll the track natively. A mouse needs its own drag.
  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    track.setPointerCapture(event.pointerId);
    track.style.scrollSnapType = "none";
    track.style.scrollBehavior = "auto";
    dragRef.current = { x: event.clientX, left: track.scrollLeft, moved: 0 };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    drag.moved = drag.x - event.clientX;
    trackRef.current.scrollLeft = drag.left + drag.moved;
  };

  const handleDragEnd = () => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    const track = trackRef.current;
    track.style.scrollBehavior = "";
    const start = Math.round(drag.left / track.clientWidth);
    const step = Math.abs(drag.moved) > 60 ? Math.sign(drag.moved) : 0;
    goTo(Math.min(projects.length - 1, Math.max(0, start + step)));
    // Turns snapping back on once the glide settles, so it is not cut short.
    handleScroll();
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Recent projects"
      className="pt-4 pb-16"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setHeld(false)}
      onTouchCancel={() => setHeld(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onLostPointerCapture={handleDragEnd}
        onDragStart={(event) => event.preventDefault()}
        tabIndex={0}
        aria-label="Project screenshots"
        role="group"
        className="flex cursor-grab select-none active:cursor-grabbing snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth pb-10 pt-2 [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, index) => (
          <div
            key={project.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
            className="w-full shrink-0 snap-center snap-always px-1 sm:px-3"
          >
            <Mockup project={project} shot={shots[index] || 0} />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-between sm:px-3">
        <div className="min-h-[6rem] text-center sm:text-left" aria-live={paused ? "polite" : "off"}>
          <h3 className="font-sansSB text-xl text-grayLight dark:text-white sm:text-2xl">
            {projects[active].title}
          </h3>
          <p className="mt-1 text-sm text-grayLighter dark:text-grayLightest sm:text-base">
            {projects[active].stack}
          </p>
          {projects[active].url && (
            <a
              href={projects[active].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[2.75rem] items-center text-sm text-grayLight underline underline-offset-4 hover:no-underline dark:text-white sm:text-base"
            >
              {projects[active].url.replace("https://", "")}
            </a>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className={`${arrowClass} motion-reduce:hidden`}
            aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setStopped(!stopped)}
          >
            {stopped ? (
              <PlayIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <PauseIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <button type="button" className={arrowClass} aria-label="Previous project" onClick={() => goTo(active - 1)}>
            <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="flex">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                aria-label={`Show ${project.title}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => goTo(index)}
                className="group flex h-11 w-6 items-center justify-center"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    index === active
                      ? "w-5 bg-violet"
                      : "w-2 bg-grayLight/40 group-hover:bg-violet dark:bg-grayLightest/50"
                  }`}
                />
              </button>
            ))}
          </div>
          <button type="button" className={arrowClass} aria-label="Next project" onClick={() => goTo(active + 1)}>
            <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectCarousel;
