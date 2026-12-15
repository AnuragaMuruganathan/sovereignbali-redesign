"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, BOOK_URL, CONTACT } from "@/lib/site";
import { Arrow, NewTab, Whatsapp } from "./icons";

function Logo({ className }: { className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo.png" alt="Sovereign Bali" width={640} height={334} className={className} />
  );
}

/** Non-sticky header: it scrolls away with the page, so it never covers a section. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // while the mobile menu is open: lock scroll and make everything behind it inert
  useEffect(() => {
    const behind = document.querySelectorAll("[data-site-header], main, [data-site-footer]");
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    behind.forEach((el) => el.toggleAttribute("inert", open));
    if (open) closeRef.current?.focus();
    // return focus to the toggle when the menu closes without a jump
    if (wasOpen.current && !open && document.activeElement === document.body) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <header data-site-header className="relative z-10 h-[var(--header-h)] bg-ivory text-[#1c211e]">
        <div className="flex h-full items-center justify-between gap-6 px-[var(--gutter)]">
          <a href="#home" aria-label="Sovereign Bali Hotel, home" className="flex shrink-0 items-center">
            <Logo className="h-[44px] w-auto lg:h-[54px]" />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-[clamp(18px,2.2vw,36px)]">
              {NAV.slice(1).map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="navlink transition-colors hover:text-green">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-[var(--seam)]">
            <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-green hidden sm:inline-flex">
              Book now <Arrow />
              <NewTab />
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open menu"
              className="relative grid h-11 w-11 place-items-center transition-colors hover:text-green lg:hidden"
            >
              <span className="absolute h-px w-6 -translate-y-[5px] bg-current" />
              <span className="absolute h-px w-6 translate-y-[5px] bg-current" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="on-light fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-ivory lg:hidden"
          >
            <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-[var(--gutter)]">
              <a href="#home" onClick={() => setOpen(false)} aria-label="Sovereign Bali Hotel, home">
                <Logo className="h-[44px] w-auto" />
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="relative grid h-11 w-11 place-items-center transition-colors hover:text-green"
              >
                <span className="absolute h-px w-6 rotate-45 bg-current" />
                <span className="absolute h-px w-6 -rotate-45 bg-current" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col px-[var(--gutter)] pb-[var(--gutter)]">
              <ul className="flex flex-col border-t border-black/10">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + 0.04 * i, duration: 0.35 }}
                    className="border-b border-black/10"
                  >
                    <a
                      href={`#${n.id}`}
                      onClick={() => setOpen(false)}
                      className="display flex min-h-[54px] items-center justify-between text-[20px] transition-colors hover:text-green"
                    >
                      {n.label}
                      <Arrow />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="arch relative mt-6 min-h-[120px] flex-1 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/hero-facade-sm.webp"
                  alt=""
                  width={900}
                  height={1200}
                  className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
                />
              </div>
              <div className="grid grid-cols-2 gap-[var(--seam)] pt-[var(--seam)]">
                <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-green">
                  Book now
                  <NewTab />
                </a>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-line-dark">
                  <Whatsapp /> WhatsApp
                  <NewTab />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
