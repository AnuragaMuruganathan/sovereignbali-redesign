import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const Arrow = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
export const Bell = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M10 6h4" />
  </svg>
);
export const Pin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const Bed = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5M6.5 11.5a1.5 1.5 0 1 0 0-.01" />
  </svg>
);
export const Glass = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 4h14l-7 8-7-8ZM12 12v8M8 20h8M15.5 4l2-2" />
  </svg>
);
export const Wifi = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0" />
    <circle cx="12" cy="19" r="0.6" fill="currentColor" />
  </svg>
);
export const Phone = (p: P) => (
  <svg {...base} width={18} height={18} {...p}>
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </svg>
);
export const Mail = (p: P) => (
  <svg {...base} width={18} height={18} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);
export const Whatsapp = (p: P) => (
  <svg {...base} width={18} height={18} {...p}>
    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z" />
    <path d="M9 9.5c.3 2.3 2.2 4.2 4.5 4.5l1.2-1.2 1.8.9c-.2 1.1-1.1 1.8-2.3 1.8A6 6 0 0 1 8.3 9.6c0-1.2.7-2.1 1.8-2.3l.9 1.8L9 9.5Z" />
  </svg>
);
export const Instagram = (p: P) => (
  <svg {...base} width={20} height={20} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);
export const Facebook = (p: P) => (
  <svg {...base} width={20} height={20} {...p}>
    <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8Z" />
  </svg>
);
export const Clock = (p: P) => (
  <svg {...base} width={14} height={14} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

/** Screen-reader cue for links that open a new tab. */
export const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;
export const Copy = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <rect x="8.5" y="8.5" width="12" height="12" rx="1.5" />
    <path d="M15.5 8.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v9A1.5 1.5 0 0 0 5 15.5h3.5" />
  </svg>
);
export const Check = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);
