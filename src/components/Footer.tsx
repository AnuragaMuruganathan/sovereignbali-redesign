import { NAV, CONTACT } from "@/lib/site";
import { Facebook, Instagram } from "./icons";

const social =
  "grid h-11 w-11 place-items-center rounded-full border border-black/15 transition-colors hover:border-green hover:bg-green hover:text-ivory";

export default function Footer() {
  return (
    <footer data-site-footer className="bg-ivory text-[#1c211e]">
      <div className="flex flex-col gap-5 px-[var(--gutter)] pb-4 pt-6 lg:gap-4">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <a href="#home" aria-label="Sovereign Bali Hotel, back to top" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Sovereign Bali" width={640} height={334} loading="lazy" className="h-[54px] w-auto" />
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-[clamp(16px,2vw,32px)] gap-y-1">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="navlink transition-colors hover:text-green">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-[var(--seam)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/chse.webp"
              alt="Certified CHSE: clean, healthy, safe and environmentally sustainable"
              width={300}
              height={169}
              loading="lazy"
              className="mr-3 h-[40px] w-auto"
            />
            <a href={CONTACT.instagram} target="_blank" rel="noopener" aria-label="Instagram (opens in a new tab)" className={social}>
              <Instagram />
            </a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener" aria-label="Facebook (opens in a new tab)" className={social}>
              <Facebook />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-1 border-t border-black/10 pt-3 text-[13px] text-[var(--muted-dark)] sm:flex-row sm:justify-between">
          <p>© 2026 Sovereign Bali Hotel. All rights reserved.</p>
          <p>{CONTACT.addressShort}</p>
        </div>
      </div>
    </footer>
  );
}
