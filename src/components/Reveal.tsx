import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { INTRO_FINISHED_EVENT } from "@/sections/HeroSection/components/HeroVideo";

type RevealProps = {
  children: ReactNode;
  className?: string;
  // Element to render, e.g. "li" inside lists.
  as?: ElementType;
  // Seconds to wait before the animation starts (use it to stagger items).
  delay?: number;
  duration?: number;
  variant?: "down" | "fade" | "scale" | "bloom";
  // "scroll": animate when scrolled into view (default).
  // "intro": animate once the intro has finished (for the hero).
  trigger?: "scroll" | "intro";
};

const hidden = {
  // Drops gently into place from above (all text).
  down: "opacity-0 -translate-y-8",
  fade: "opacity-0",
  scale: "opacity-0 scale-95",
  // Drops into focus from above (hero text, as the envelope opens).
  bloom: "opacity-0 -translate-y-7 blur-[4px]",
} as const;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth scroll-triggered entrance animation.
export const Reveal = ({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  duration = 0.75,
  variant = "down",
  trigger = "scroll",
}: RevealProps) => {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(trigger === "scroll" && prefersReducedMotion());

  useEffect(() => {
    if (shown) return;

    if (trigger === "intro") {
      const show = () => setShown(true);
      window.addEventListener(INTRO_FINISHED_EVENT, show);
      return () => window.removeEventListener(INTRO_FINISHED_EVENT, show);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shown, trigger]);

  // Hero text still waits its turn with reduced motion, but only fades.
  const look = trigger === "intro" && prefersReducedMotion() ? "fade" : variant;

  return (
    <Tag
      ref={ref}
      className={`transition-[opacity,transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown
          ? look === "fade"
            ? "opacity-100"
            : look === "bloom"
              ? "opacity-100 translate-y-0 blur-0"
              : "opacity-100 translate-y-0 scale-100"
          : hidden[look]
      } ${className}`}
      style={{ transitionDuration: `${duration}s`, transitionDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
};
