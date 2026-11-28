"use client";

import { useEffect } from "react";

export function MotionEffects() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add("is-revealed");
        observer.unobserve(target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("main > section > .site-container").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
