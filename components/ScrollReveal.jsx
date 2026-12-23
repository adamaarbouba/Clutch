"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CARD = /(^|_|__)(teamCard|tournamentCard|newsCard|featuredCard|featureCard|playerCard|trendingCard|miniCard|mapCard|podiumCard|sidebarCard|widgetCard)(__[\w-]+)?$/;
const BLOCK = /(^|_|__)(homeSection|section|sectionDark|sectionHeader|teamsSection|podiumSection|bracketSectionTitle)(__[\w-]+)?$/;

function kind(el) {
  for (const c of el.classList) {
    if (CARD.test(c)) return "card";
    if (BLOCK.test(c)) return "block";
  }
  return null;
}

// Marks cards and sections for a one-time reveal on scroll and adds a lift/glow hover
// hook (data-fx). Pure DOM, so page components are untouched. Skipped for reduced motion.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet();
    const io = reduce
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                e.target.setAttribute("data-reveal", "in");
                io.unobserve(e.target);
              }
            }
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        );

    const scan = (root) => {
      root.querySelectorAll("main [class]").forEach((el) => {
        if (seen.has(el)) return;
        const k = kind(el);
        if (!k) return;
        seen.add(el);
        el.setAttribute("data-fx", k);
        if (reduce) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0 && k === "block") return;
        const idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--reveal-delay", `${Math.min(idx, 8) * 70}ms`);
        el.setAttribute("data-reveal", "out");
        io.observe(el);
      });
    };

    scan(document);
    const mo = new MutationObserver(() => scan(document));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io && io.disconnect();
    };
  }, [pathname]);

  return null;
}
