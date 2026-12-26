import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const INTERVAL_MS = 4000;

// Crossfades through screenshots in one fixed frame, only while at least half of it is on
// screen. Pauses while the card is hovered, and stays on the first screenshot for people
// who prefer reduced motion.
function RotatingImage({ images, alt, delay = 0, priority }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.intersectionRatio >= 0.5);
        // Fully out of view, so the next look starts at the first screenshot.
        if (!entry.isIntersecting) setActive(0);
      },
      { threshold: [0, 0.5] }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer;
    const next = () => {
      if (!document.hidden && !ref.current?.closest(".group")?.matches(":hover")) {
        setActive((index) => (index + 1) % images.length);
      }
      timer = setTimeout(next, INTERVAL_MS);
    };
    timer = setTimeout(next, INTERVAL_MS + delay);
    return () => clearTimeout(timer);
  }, [visible, images.length, delay]);

  return (
    <div ref={ref} className="relative">
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt={index === 0 ? alt : ""}
          sizes="(min-width: 1024px) 45vw, 90vw"
          priority={priority && index === 0}
          className={`w-full transition-opacity duration-700 ${
            index === 0 ? "" : "absolute inset-0 h-full object-cover object-top"
          } ${index === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}

export default RotatingImage;
