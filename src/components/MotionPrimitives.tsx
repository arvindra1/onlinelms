"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  type HTMLMotionProps,
} from "motion/react";

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

interface FadeInUpProps extends HTMLMotionProps<"div"> {
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function FadeInUp({
  children,
  delay = 0,
  duration = 0.55,
  yOffset = 22,
  className = "",
  ...props
}: FadeInUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EASE_SMOOTH }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = "",
  delayChildren = 0.05,
  staggerChildren = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren,
            staggerChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_SMOOTH },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FloatingElement({
  children,
  className = "",
  amplitude = 8,
  duration = 4.2,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [-amplitude / 2, amplitude / 2, -amplitude / 2] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
  durationMs = 1100,
}: {
  value: number;
  suffix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: durationMs / 1000,
      ease: EASE_SMOOTH,
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function DotGrid({
  className = "",
  cols = 5,
  rows = 4,
}: {
  className?: string;
  cols?: number;
  rows?: number;
}) {
  return (
    <div
      className={`pointer-events-none grid gap-3 ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-[#8AB6E6]/75"
        />
      ))}
    </div>
  );
}

export function TopLeftCornerBlob({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_SMOOTH }}
      className={`pointer-events-none absolute -top-6 -left-6 z-10 h-28 w-28 sm:h-36 sm:w-36 rounded-br-[88px] bg-gradient-to-br from-[#122442] to-[#0052A8] ${className}`}
      aria-hidden="true"
    />
  );
}

export function BottomRightCornerBlob({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: EASE_SMOOTH }}
      className={`pointer-events-none absolute -bottom-8 -right-8 z-10 h-28 w-32 sm:h-36 sm:w-40 rounded-tl-[96px] bg-gradient-to-tl from-[#122442] to-[#0052A8] ${className}`}
      aria-hidden="true"
    />
  );
}

export function BrushSplash({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M170 42C225 25 288 45 312 88C335 129 298 158 338 196C378 234 395 292 355 344C315 396 248 418 184 405C120 392 78 340 62 276C46 212 90 174 88 122C86 70 115 59 170 42Z"
        fill="#CFE3FA"
        fillOpacity="0.72"
      />
      <path
        d="M110 82L290 62L135 135L328 115L105 205L345 188L125 275L322 260L155 352L275 342"
        stroke="#9FC6F3"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.48"
      />
      <path
        d="M72 280C115 348 255 392 346 290"
        stroke="#F66A06"
        strokeWidth="8"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
    </svg>
  );
}
