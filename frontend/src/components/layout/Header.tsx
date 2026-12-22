"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UcgLogo } from "@/components/brand/UcgLogo";
import { NAV_ITEMS } from "@/data/homepage";
import { cn } from "@/lib/utils";

interface HeaderProps {
  savedCount: number;
}

export function Header({ savedCount }: HeaderProps) {
  const pathname = usePathname();
  const [selectedAnchorId, setSelectedAnchorId] = useState<string>("discover");
  const [profileNotice, setProfileNotice] = useState(false);

  const isDiscoverRoute =
    pathname === "/discover" || pathname.startsWith("/discover/");
  const isPlanTripRoute =
    pathname === "/plan-trip" || pathname.startsWith("/plan-trip/");
  const isStayEatRoute =
    pathname === "/stay-eat" || pathname.startsWith("/stay-eat/");
  const activeNavId = isDiscoverRoute
    ? "discover"
    : isPlanTripRoute
    ? "plan-trip"
    : isStayEatRoute
    ? "stay-eat"
    : selectedAnchorId;

  const handleProfileClick = () => {
    setProfileNotice((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-ucg-mist/90 bg-ucg-ivory/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <UcgLogo variant="dark" href="/" />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setSelectedAnchorId(item.id)}
                aria-current={
                  (isDiscoverRoute && item.id === "discover") ||
                  (isPlanTripRoute && item.id === "plan-trip") ||
                  (isStayEatRoute && item.id === "stay-eat")
                    ? "page"
                    : undefined
                }
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
                  isActive
                    ? "bg-ucg-mist text-ucg-teal font-semibold"
                    : "text-ucg-charcoal/85 hover:bg-ucg-mist/60 hover:text-ucg-teal"
                )}
              >
                <span>{item.label}</span>
                {item.id === "my-ucg" && savedCount > 0 && (
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-ucg-teal text-[11px] font-semibold text-ucg-ivory">
                    {savedCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 relative">
          <Button
            type="button"
            variant="outline"
            onClick={handleProfileClick}
            className="hidden md:inline-flex h-10 rounded-lg border-ucg-teal/20 bg-ucg-ivory px-4 text-sm font-medium text-ucg-teal hover:bg-ucg-teal hover:text-ucg-ivory transition-colors gap-2"
          >
            <User className="size-4" />
            <span>Login / Profile</span>
          </Button>

          {profileNotice && (
            <div
              role="status"
              className="hidden md:block absolute right-0 top-13 w-72 rounded-xl border border-ucg-mist bg-card p-3.5 shadow-lg text-xs text-ucg-charcoal"
            >
              <p className="font-semibold text-ucg-teal">
                Accounts &amp; Saved Trips — Upcoming
              </p>
              <p className="mt-1 text-ucg-charcoal/75 leading-relaxed">
                For now, bookmark any destination card to build your session
                shortlist ({savedCount} saved).
              </p>
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            onClick={handleProfileClick}
            className="md:hidden h-9 rounded-lg border-ucg-teal/20 bg-ucg-ivory px-3 text-xs font-medium text-ucg-teal hover:bg-ucg-teal hover:text-ucg-ivory transition-colors gap-1.5"
          >
            <User className="size-3.5" aria-hidden="true" />
            <span>Profile</span>
          </Button>
        </div>
      </div>

      {profileNotice && (
        <div
          role="status"
          className="md:hidden border-t border-ucg-mist bg-ucg-mist/60 px-4 py-2.5 text-xs text-ucg-teal flex items-center justify-between"
        >
          <span>
            Profile &amp; login arrive in an upcoming phase — you currently have{" "}
            <strong>{savedCount}</strong> saved{" "}
            {savedCount === 1 ? "escape" : "escapes"}.
          </span>
          <button
            type="button"
            onClick={() => setProfileNotice(false)}
            className="ml-3 font-semibold underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      )}
    </header>
  );
}
