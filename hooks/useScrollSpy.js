import { useEffect, useState } from "react";

export const NAV_SECTIONS = ["about", "projects", "experience", "contact"];
const OFFSET = 120;

function findActive() {
  // At the bottom of the page the last section is active, even when it is short.
  const { scrollHeight } = document.documentElement;
  if (window.innerHeight + window.scrollY >= scrollHeight - 80) {
    return NAV_SECTIONS[NAV_SECTIONS.length - 1];
  }
  // Above the first section (in the hero) nothing is active.
  return (
    NAV_SECTIONS.filter((id) => {
      const section = document.getElementById(id);
      return section && section.getBoundingClientRect().top <= OFFSET;
    }).pop() || ""
  );
}

export default function useScrollSpy() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveSection(findActive());
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return activeSection;
}
