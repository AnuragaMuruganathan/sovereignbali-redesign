"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
    __scrollToId?: (id: string) => void;
  }
}

/** The header scrolls away with the page, so a section lands flush with the top of the screen. */
function headerHeight() {
  return 0;
}

/** Smooth scrolling, header-aware anchor jumps, footer height and scroll reveals. */
export default function Experience() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- footer height -> CSS variable so the last section + footer fill one screen
    const footer = document.querySelector<HTMLElement>("[data-site-footer]");
    const ro = new ResizeObserver(() => {
      if (footer) root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);

    // --- smooth scroll
    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduce) {
      lenis = new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: false });
      window.__lenis = lenis;
      (window as unknown as { lenis: Lenis }).lenis = lenis; // lets QA tools reset scroll
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const scrollToId = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - headerHeight();
      if (lenis) lenis.scrollTo(y, { duration: 1.1 });
      else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
      // move keyboard focus to the section we jumped to
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };
    window.__scrollToId = scrollToId;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      // let the mobile menu close first so the layout is final before measuring
      requestAnimationFrame(() => scrollToId(id));
    };
    document.addEventListener("click", onClick);

    // initial hash
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - headerHeight();
          if (lenis) lenis.scrollTo(y, { immediate: true });
          else window.scrollTo(0, y);
        }
      }, 60);
    }

    // --- reveals (once, inside their own section, transform/opacity only)
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (reduce) {
        gsap.set(items, { opacity: 1 });
        return;
      }
      items.forEach((el) => {
        const kind = el.dataset.reveal;
        if (kind === "clip") gsap.set(el, { opacity: 1, clipPath: "inset(0 0 100% 0)" });
        else gsap.set(el, { opacity: 0, y: 22 });
      });
      ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => {
          const clips = batch.filter((b) => (b as HTMLElement).dataset.reveal === "clip");
          const ups = batch.filter((b) => (b as HTMLElement).dataset.reveal !== "clip");
          if (clips.length)
            gsap.to(clips, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power3.out", stagger: 0.07 });
          if (ups.length) gsap.to(ups, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.06 });
        },
      });

      // in-frame parallax: the photo drifts inside its own clipped frame, never past it
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5, scale: 1.12 },
          {
            yPercent: 5,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      ctx.revert();
      ro.disconnect();
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}
