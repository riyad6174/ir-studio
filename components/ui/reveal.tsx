"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children?: React.ReactNode;
  className?: string;
  /** Stagger delay in ms */
  delay?: number;
  /** "fade" = rise + fade · "clip" = clip-path reveal for imagery */
  variant?: "fade" | "clip";
};

export function Reveal({ children, className, delay = 0, variant = "fade" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* The observed wrapper stays unclipped — clip-path on the observed
       element itself would zero out its intersection area in Chrome. */
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(variant === "clip" && "overflow-hidden", className)}
    >
      <div
        style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
        className={cn(
          variant === "clip"
            ? "img-reveal h-full w-full"
            : "reveal",
          visible && "is-visible",
        )}
      >
        {children}
      </div>
    </div>
  );
}
