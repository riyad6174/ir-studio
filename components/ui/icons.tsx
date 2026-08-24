import Image from "next/image";
import { cn } from "@/lib/utils";

export function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 12h17M15 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export function IconArrowUp({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21V4M6 10l6-6 6 6" />
    </svg>
  );
}

export function IconSend({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 3 3 10.5l7 3 3 7L21 3ZM10 13.5 21 3" />
    </svg>
  );
}

export function IconCheck({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="m4 12.5 5.5 5.5L20 6.5" />
    </svg>
  );
}

export function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="m5 9 7 7 7-7" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className="inline-flex select-none items-center">
      <Image
        src="/logo.png"
        alt=""
        width={359}
        height={417}
        sizes="160px"
        className={cn("h-10 w-auto md:h-11", className)}
      />
      <span className="sr-only">IR Interior Studio</span>
    </span>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center select-none", className)}>
      <span className="font-display text-[1.4rem] leading-none tracking-[0.14em] text-ink">
        IR<span aria-hidden="true" className="text-leaf">.</span>
      </span>
      <span className="mt-1.5 font-sans text-[0.5rem] uppercase leading-none tracking-[0.34em] text-moss">
        Interior&nbsp;Studio
      </span>
    </span>
  );
}
