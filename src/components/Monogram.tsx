"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Line drawing of the crown "M" from the Sovereign logo, drawn in bronze strokes. */
export default function Monogram({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const paths = [
    "M5 5 L50 67 L95 5 V115 H5 Z",
    "M17 38 V104 H29 L73 45",
    "M83 38 V104 H71 L27 45",
  ];
  return (
    <svg viewBox="0 0 100 120" className={className} fill="none" aria-hidden="true">
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={reduce ? { duration: 0 } : { duration: 1.8, delay: delay + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}
