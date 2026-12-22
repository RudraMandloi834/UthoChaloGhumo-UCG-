import Link from "next/link";
import { cn } from "@/lib/utils";

interface UcgLogoProps {
  variant?: "light" | "dark";
  href?: string;
  className?: string;
}

export function UcgLogo({
  variant = "dark",
  href = "/",
  className,
}: UcgLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      aria-label="UthoChaloGhumo home"
      className={cn(
        "inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md",
        className
      )}
    >
      <span
        className={cn(
          "relative flex size-9 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-[1.03]",
          isLight
            ? "border-ucg-champagne/40 bg-ucg-ivory/10 text-ucg-champagne"
            : "border-ucg-teal/15 bg-ucg-teal text-ucg-ivory"
        )}
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="size-5"
        >
          {/* Minimal rising sun + winding path mark representing Utho, Chalo, Ghumo */}
          <circle
            cx="14"
            cy="10"
            r="3.2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M4.5 18.5C8.5 14.5 12.2 14.5 15.5 17.5C18.2 20 21.2 19.5 23.5 16.5"
            stroke={isLight ? "#D5C9A8" : "#A8B9A2"}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M6.5 22.5H21.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-lg font-bold tracking-tight",
            isLight ? "text-ucg-ivory" : "text-ucg-teal"
          )}
        >
          UthoChaloGhumo
        </span>
        <span
          className={cn(
            "text-[10px] font-medium tracking-[0.14em] uppercase mt-0.5",
            isLight ? "text-ucg-champagne/85" : "text-ucg-charcoal/65"
          )}
        >
          UCG · Travel Discovery
        </span>
      </span>
    </Link>
  );
}
