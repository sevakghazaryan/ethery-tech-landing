"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// The revealed state is an attribute, not a class: React rewrites className
// on re-render and would hide an element again.
//
// Fades [data-reveal] elements up once as they scroll into view (styles in
// globals.css). Elements already on screen when a page opens are shown at
// once, so the first paint never flashes. Without JavaScript, with reduced
// motion or in print, everything is simply visible.
export default function RevealObserver() {
  const path = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-revealed", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    const vh = window.innerHeight;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      // On first load, anything above the fold is already painted: keep it.
      if (!root.classList.contains("reveal-ready") && r.top < vh) el.setAttribute("data-revealed", "");
      else io.observe(el);
    }
    root.classList.add("reveal-ready");

    // A route change unmounts the old elements; the next run observes the new page.
    return () => io.disconnect();
  }, [path]);

  return null;
}
