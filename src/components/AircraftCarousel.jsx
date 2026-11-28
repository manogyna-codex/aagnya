"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { DirectoryButton } from "./SiteInteractions";

const slides = [
  { name: "LCA Tejas", src: "/aircraft/tejas.webp", position: "50% 47%" },
  { name: "NAL Saras", src: "/aircraft/saras.webp", position: "50% 50%" },
  { name: "HAL Prachand", src: "/aircraft/prachand.webp", position: "50% 48%" },
  { name: "HAL Dhruv", src: "/aircraft/dhruv.webp", position: "50% 42%" },
];

function wrapIndex(index) {
  return (index + slides.length) % slides.length;
}

export function AircraftCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const slide = slides[index];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updatePlayback() {
      if (preference.matches) setPlaying(false);
    }
    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    return () => preference.removeEventListener("change", updatePlayback);
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const timer = window.setTimeout(() => setIndex((current) => wrapIndex(current + 1)), 5000);
    return () => window.clearTimeout(timer);
  }, [playing, hovered, focused, index]);

  return (
    <div
      aria-label="Aerospace platform gallery"
      aria-roledescription="carousel"
      role="region"
      className="aircraft-panel min-w-0 overflow-hidden rounded-2xl border border-white/20 bg-[#0d1d36] shadow-xl"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="aircraft-label"><span>AEROSPACE / PLATFORM GALLERY</span><span>{String(index + 1).padStart(2, "0")} / 04</span></div>
      <figure className="relative aspect-[1.48] overflow-hidden bg-slate-800 sm:aspect-[1.65]">
        <Image
          key={slide.src}
          alt={slide.name}
          src={slide.src}
          fill
          preload={index === 0}
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 100vw"
          className="aircraft-image object-cover"
          style={{ objectPosition: slide.position }}
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/90 to-transparent px-4 pt-10 pb-4 sm:px-5">
          <span aria-live={playing && !hovered && !focused ? "off" : "polite"} className="font-display text-lg font-bold text-white">{slide.name}</span>
        </figcaption>
      </figure>
      <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-white/10 px-3 py-1.5 text-sm font-semibold sm:px-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <button type="button" onClick={() => setIndex(wrapIndex(index - 1))} aria-label="Previous photo" className="min-h-10 rounded px-1.5 text-sky-100 hover:text-white">Prev</button>
          {slides.map(({ name }, slideIndex) => (
            <button key={name} type="button" aria-label={`Show ${name}`} aria-current={slideIndex === index ? "true" : undefined} className="grid min-h-10 min-w-6 place-items-center rounded" onClick={() => setIndex(slideIndex)}>
              <span className={`block h-2 rounded-full ${slideIndex === index ? "w-4 bg-sky-300" : "w-2 bg-slate-400"}`} />
            </button>
          ))}
          <button type="button" onClick={() => setIndex(wrapIndex(index + 1))} aria-label="Next photo" className="min-h-10 rounded px-1.5 text-sky-100 hover:text-white">Next</button>
          <button type="button" onClick={() => setPlaying((active) => !active)} className="min-h-10 rounded px-1.5 text-slate-300 hover:text-white">{playing ? "Pause" : "Play"}</button>
        </div>
        <DirectoryButton tab="sectors" className="min-h-10 rounded px-1.5 text-sky-200 hover:text-white">View sector scope</DirectoryButton>
      </div>
    </div>
  );
}
