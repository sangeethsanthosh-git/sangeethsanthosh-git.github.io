"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type MotionTier = "full" | "lite" | "reduced";

export function detectMotionTier(): MotionTier {
  if (typeof window === "undefined") return "full";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "reduced";
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  const saveData = Boolean(nav.connection?.saveData);
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

  if (saveData || lowMemory || lowCores || coarsePointer) {
    return "lite";
  }

  return "full";
}

export function MotionSystemInit() {
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyTier = () => {
      root.dataset.motion = detectMotionTier();
    };

    applyTier();
    mq.addEventListener("change", applyTier);
    return () => {
      mq.removeEventListener("change", applyTier);
    };
  }, []);

  return null;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  y?: number;
}

/**
 * Lightweight IntersectionObserver reveal using compositor-only transform & opacity.
 * Content remains visible if JS/IO is unavailable or prefers-reduced-motion is active.
 */
export function Reveal({ children, className = "", delayMs = 0, y = 18 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={shown ? "visible" : "hidden"}
      style={
        {
          "--reveal-delay": `${delayMs}ms`,
          "--reveal-y": `${y}px`,
        } as React.CSSProperties
      }
      className={`mw-reveal ${shown ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
