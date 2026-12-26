import React, { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownTrayIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

// Components
import ThemeToggler from "./ThemeToggler";

// Hooks
import useScrollSpy, { NAV_SECTIONS } from "../hooks/useScrollSpy";

// Images
import monogram from "../public/navbar-monogram.svg";
import wordmark from "../public/navbar-wordmark.svg";
import verifiedBadge from "../public/Twitter_Verified_Badge.svg";

function DownloadCV({ onClick }) {
  return (
    <a
      href="/downloads/Carl Caraan - Resume (2026).pdf"
      download
      onClick={onClick}
      className="outline-btn group shrink-0 gap-2"
    >
      Download CV
      <ArrowDownTrayIcon
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
      />
    </a>
  );
}

const scrollToTop = (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0 });
  window.history.pushState(null, "", window.location.pathname);
};

function Navbar() {
  const activeSection = useScrollSpy();
  const menuRef = useRef(null);
  const closeMenu = () => menuRef.current.close();

  // The menu is a modal dialog, so close it when the desktop links take over.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => desktop.matches && menuRef.current?.close();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const syncScroll = () => setIsScrolled(window.scrollY > 0);

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  return (
    <Fragment>
      <header
        className="portfolio-navbar sticky top-0 z-40 w-full"
        data-scrolled={isScrolled}
      >
        <nav
          id="navbar"
          aria-label="Main"
          className="container mx-auto py-4 px-6 md:px-8 lg:py-6 xl:px-24"
        >
          <div className="flex justify-between items-center">
            {/* Brand */}
            <a href="#" onClick={scrollToTop}>
              <div className="flex flex-row space-x-2">
                <Image
                  className="w-[2.6rem] h-[2.6rem] mt-1 lg:w-12 lg:h-12"
                  src={monogram}
                  alt=""
                  loading="eager"
                />

                <div className="flex flex-col select-none">
                  <div className="flex h-7 items-center space-x-1 lg:h-8">
                    <Image
                      className="h-auto w-[7.5rem] lg:w-36 dark:brightness-0 dark:invert"
                      src={wordmark}
                      alt="Carl Caraan"
                      loading="eager"
                    />
                    <Image className="w-5 h-5" src={verifiedBadge} alt="" loading="eager" />
                  </div>
                  <span className="job-title whitespace-nowrap">AI | Full-Stack Developer</span>
                </div>
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden items-center lg:flex lg:gap-6 xl:gap-10">
              {NAV_SECTIONS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={activeSection === id ? "true" : undefined}
                  className="nav-link group"
                >
                  {id}
                  <span className="nav-underline" />
                </a>
              ))}
              <DownloadCV />
              <ThemeToggler />
            </div>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              className="icon-btn -mr-2.5 lg:hidden"
              onClick={() => menuRef.current.showModal()}
            >
              <Bars3Icon aria-hidden="true" className="h-7 w-7" />
            </button>
          </div>
        </nav>
      </header>

      {/* ========= Start Mobile Navigation ========= */}
      <dialog ref={menuRef} aria-label="Navigation menu" className="mobile-navigation">
        <div className="flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => {
              closeMenu();
              scrollToTop(e);
            }}
          >
            <Image className="h-12 w-12" src={monogram} alt="Carl Caraan, back to top" />
          </a>
          <button
            type="button"
            className="icon-btn -mr-2.5"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          >
            <XMarkIcon aria-hidden="true" className="h-7 w-7" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-8 flex flex-col">
          {NAV_SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              aria-current={activeSection === id ? "true" : undefined}
              className="py-3 font-sansSB text-3xl capitalize transition-colors duration-200 hover:text-accent aria-[current]:text-accent"
            >
              {id}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex items-center gap-4">
          <DownloadCV onClick={closeMenu} />
          <ThemeToggler />
        </div>
      </dialog>
      {/* ========= End Mobile Navigation ========= */}
    </Fragment>
  );
}

export default Navbar;
