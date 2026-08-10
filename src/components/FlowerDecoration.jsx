import { motion } from "framer-motion";
import { cn } from "../lib/cn";

// A small library of hand-drawn-feeling botanical SVG motifs.
// Every variant is pointer-events-none and purely decorative.

function FivePetal({ color }) {
  return (
    <svg viewBox="0 0 60 60" fill="none">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="30"
          cy="16"
          rx="7"
          ry="13"
          fill={color}
          fillOpacity="0.85"
          transform={`rotate(${deg} 30 30)`}
        />
      ))}
      <circle cx="30" cy="30" r="5" fill="#F4D6DE" />
    </svg>
  );
}

function Daisy({ color }) {
  return (
    <svg viewBox="0 0 60 60" fill="none">
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse
          key={i}
          cx="30"
          cy="14"
          rx="4"
          ry="12"
          fill={color}
          fillOpacity="0.75"
          transform={`rotate(${i * 36} 30 30)`}
        />
      ))}
      <circle cx="30" cy="30" r="6" fill="#A78BCE" fillOpacity="0.9" />
    </svg>
  );
}

function LeafCluster({ color }) {
  return (
    <svg viewBox="0 0 60 60" fill="none">
      <path
        d="M30 54C30 54 12 44 12 26C12 14 22 6 30 6C38 6 48 14 48 26C48 44 30 54 30 54Z"
        fill={color}
        fillOpacity="0.5"
      />
      <path d="M30 54V10" stroke="#718F71" strokeOpacity="0.6" strokeWidth="1.5" />
    </svg>
  );
}

function CurvedStem({ color }) {
  return (
    <svg viewBox="0 0 40 100" fill="none">
      <path
        d="M20 98C20 98 4 70 20 50C36 30 8 20 20 2"
        stroke={color}
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="12" cy="34" rx="6" ry="3" fill="#718F71" fillOpacity="0.5" transform="rotate(-30 12 34)" />
      <ellipse cx="28" cy="66" rx="6" ry="3" fill="#718F71" fillOpacity="0.5" transform="rotate(30 28 66)" />
    </svg>
  );
}

function ScatteredPetals({ color }) {
  return (
    <svg viewBox="0 0 80 80" fill="none">
      <ellipse cx="14" cy="18" rx="6" ry="3" fill={color} fillOpacity="0.6" transform="rotate(20 14 18)" />
      <ellipse cx="50" cy="10" rx="5" ry="2.5" fill={color} fillOpacity="0.5" transform="rotate(-15 50 10)" />
      <ellipse cx="66" cy="46" rx="6" ry="3" fill={color} fillOpacity="0.55" transform="rotate(60 66 46)" />
      <ellipse cx="24" cy="60" rx="5" ry="2.5" fill={color} fillOpacity="0.5" transform="rotate(-40 24 60)" />
      <ellipse cx="46" cy="70" rx="6" ry="3" fill={color} fillOpacity="0.6" transform="rotate(10 46 70)" />
    </svg>
  );
}

const VARIANTS = {
  "five-petal": FivePetal,
  daisy: Daisy,
  leaf: LeafCluster,
  stem: CurvedStem,
  scattered: ScatteredPetals,
};

const COLORS = ["#D98FA8", "#A78BCE", "#6F3D5A", "#F4D6DE"];

/**
 * FlowerDecoration
 * Purely decorative botanical motif. Never obstructs content:
 * pointer-events-none, low opacity, absolutely positioned by the caller.
 */
export default function FlowerDecoration({
  variant = "five-petal",
  size = 60,
  color,
  className,
  duration = 10,
  delay = 0,
  drift = 8,
  rotate = 6,
  style,
}) {
  const Variant = VARIANTS[variant] || FivePetal;
  const resolvedColor = color || COLORS[Math.abs(variant.length) % COLORS.length];

  return (
    <motion.div
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      style={{ width: size, height: size, ...style }}
      initial={{ opacity: 0, y: 0, rotate: 0 }}
      animate={{
        opacity: 1,
        y: [0, -drift, 0],
        rotate: [0, rotate, 0],
      }}
      transition={{
        opacity: { duration: 1.2, delay },
        y: { duration, repeat: Infinity, ease: "easeInOut", delay },
        rotate: { duration: duration * 1.3, repeat: Infinity, ease: "easeInOut", delay },
      }}
    >
      <Variant color={resolvedColor} />
    </motion.div>
  );
}
