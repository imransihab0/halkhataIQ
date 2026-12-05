"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One IntersectionObserver for every `[data-reveal]` element on the page.
 * Cheaper than a motion component per node, and it degrades to "always
 * visible" when prefers-reduced-motion is set (handled in globals.css).
 */
export function RevealProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );

    for (const node of nodes) {
      // Anything already on screen at mount reveals immediately, so the
      // first viewport never sits blank.
      const box = node.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.92) {
        node.setAttribute("data-reveal", "in");
      } else {
        io.observe(node);
      }
    }

    return () => io.disconnect();
  }, [pathname]);

  return <>{children}</>;
}
