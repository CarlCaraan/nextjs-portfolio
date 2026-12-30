import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const INTERVAL_MS = 4000;

// Crossfades through screenshots in one fixed frame, only while at least half of it is on
// screen. Pauses while a mouse is over the card. People who prefer reduced motion see the
// screenshots change without the fade.
function RotatingImage({ images, alt, delay = 0 }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const hoveredRef = useRef(false);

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

  // Only a mouse counts. After a tap, phones keep `:hover` on the card, which would pause it for good.
  useEffect(() => {
    const card = ref.current.closest(".group") || ref.current;
    const enter = (event) => {
      if (event.pointerType === "mouse") hoveredRef.current = true;
    };
    const leave = () => {
      hoveredRef.current = false;
    };
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    if (!visible || images.length < 2) return;

    let timer;
    const next = () => {
      if (!document.hidden && !hoveredRef.current) {
        setActive((index) => (index + 1) % images.length);
      }
      timer = setTimeout(next, INTERVAL_MS);
    };
    // The delay staggers cards that sit side by side. On phones there is one card per row.
    const sideBySide = window.matchMedia("(min-width: 768px)").matches;
    timer = setTimeout(next, INTERVAL_MS + (sideBySide ? delay : 0));
    return () => clearTimeout(timer);
  }, [visible, images.length, delay]);

  return (
    <div ref={ref} className="relative h-full">
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt={index === 0 ? alt : ""}
          sizes="(min-width: 768px) 45vw, 90vw"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 motion-reduce:transition-none ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default RotatingImage;
