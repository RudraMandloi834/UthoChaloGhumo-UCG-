"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BedDouble, Bookmark, Compass, Map as MapIcon } from "lucide-react";
import { useSavedDestinations } from "@/hooks/useSavedDestinations";
import { cn } from "@/lib/utils";

type BottomNavId = "discover" | "plan-trip" | "stay-eat" | "my-ucg";

interface BottomNavItem {
  id: BottomNavId;
  label: string;
  ariaLabel: string;
  href: string;
  icon: typeof Compass;
}

const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  {
    id: "discover",
    label: "Discover",
    ariaLabel: "Discover destinations",
    href: "/discover",
    icon: Compass,
  },
  {
    id: "plan-trip",
    label: "Plan",
    ariaLabel: "Plan a Trip",
    href: "/plan-trip",
    icon: MapIcon,
  },
  {
    id: "stay-eat",
    label: "Stay & Eat",
    ariaLabel: "Stay and Eat discovery",
    href: "/stay-eat",
    icon: BedDouble,
  },
  {
    id: "my-ucg",
    label: "My UCG",
    ariaLabel: "My UCG saved escapes",
    href: "/#saved-escapes",
    icon: Bookmark,
  },
];

export function FloatingBottomNav() {
  const pathname = usePathname();
  const { savedCount } = useSavedDestinations();
  const [selectedAnchor, setSelectedAnchor] = useState<BottomNavId | null>(null);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const updateHashState = () => {
      const hash = window.location.hash;
      if (hash === "#stay-eat") {
        setSelectedAnchor("stay-eat");
      } else if (hash === "#saved-escapes") {
        setSelectedAnchor("my-ucg");
      } else {
        setSelectedAnchor(null);
      }
    };

    updateHashState();
    window.addEventListener("hashchange", updateHashState);
    return () => window.removeEventListener("hashchange", updateHashState);
  }, [pathname]);

  useEffect(() => {
    const isTextInput = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      if (tag === "TEXTAREA") return true;
      if (tag === "INPUT") {
        const type = (el as HTMLInputElement).type;
        return !["button", "submit", "reset", "checkbox", "radio"].includes(
          type
        );
      }
      return el.isContentEditable;
    };

    const syncKeyboardState = () => {
      const vv = window.visualViewport;
      if (!vv) {
        setKeyboardOpen(false);
        return;
      }
      const heightDiff = window.innerHeight - vv.height;
      const isRealSoftKeyboard =
        heightDiff > 140 && vv.height < window.innerHeight * 0.78;
      setKeyboardOpen(
        isRealSoftKeyboard && isTextInput(document.activeElement)
      );
    };

    const handleFocusOut = () => {
      setTimeout(() => {
        if (!isTextInput(document.activeElement)) {
          setKeyboardOpen(false);
        } else {
          syncKeyboardState();
        }
      }, 100);
    };

    window.addEventListener("focusin", syncKeyboardState);
    window.addEventListener("focusout", handleFocusOut);
    window.addEventListener("resize", syncKeyboardState);
    window.visualViewport?.addEventListener("resize", syncKeyboardState);

    return () => {
      window.removeEventListener("focusin", syncKeyboardState);
      window.removeEventListener("focusout", handleFocusOut);
      window.removeEventListener("resize", syncKeyboardState);
      window.visualViewport?.removeEventListener("resize", syncKeyboardState);
    };
  }, []);

  const isDiscoverRoute =
    pathname === "/discover" || pathname.startsWith("/discover/");
  const isPlanTripRoute =
    pathname === "/plan-trip" || pathname.startsWith("/plan-trip/");
  const isStayEatRoute =
    pathname === "/stay-eat" || pathname.startsWith("/stay-eat/");

  const activeId: BottomNavId | null = isDiscoverRoute
    ? "discover"
    : isPlanTripRoute
    ? "plan-trip"
    : isStayEatRoute
    ? "stay-eat"
    : pathname === "/"
    ? selectedAnchor
    : null;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 md:hidden pointer-events-none px-3.5 sm:px-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-200",
        keyboardOpen && "translate-y-24 opacity-0"
      )}
    >
      <nav
        aria-label="Mobile bottom navigation"
        className="pointer-events-auto mx-auto max-w-md rounded-[28px] border border-[rgba(213,201,168,0.75)] bg-[#F6F3EB]/95 p-1.5 backdrop-blur-md shadow-[0_14px_34px_-8px_rgba(16,42,40,0.22),0_4px_12px_-4px_rgba(23,59,56,0.12),inset_0_1px_0_rgba(255,255,255,0.88)]"
      >
        <ul className="grid grid-cols-4 gap-1">
          {BOTTOM_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            const isAnchor = item.href.startsWith("/#");

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-label={item.ariaLabel}
                  aria-current={isActive && !isAnchor ? "page" : undefined}
                  onClick={() => {
                    if (isAnchor) {
                      setSelectedAnchor(item.id);
                    } else {
                      setSelectedAnchor(null);
                    }
                  }}
                  className={cn(
                    "relative flex min-h-[50px] flex-col items-center justify-center rounded-full px-1.5 py-2 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
                    isActive
                      ? "bg-[#173B38] text-[#F6F3EB] shadow-[0_4px_10px_-3px_rgba(23,59,56,0.38)]"
                      : "text-[#52615c] hover:bg-[#E8EBE5]/75 hover:text-[#173B38]"
                  )}
                >
                  <span className="relative inline-flex items-center justify-center">
                    <Icon
                      className={cn("size-[19px]", isActive && "stroke-[2.2]")}
                      aria-hidden="true"
                    />
                    {item.id === "my-ucg" && savedCount > 0 && (
                      <span
                        aria-label={`${savedCount} saved`}
                        className={cn(
                          "absolute -top-1.5 -right-2.5 inline-flex min-w-4 h-4 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none",
                          isActive
                            ? "bg-[#D5C9A8] text-[#173B38]"
                            : "bg-[#173B38] text-[#F6F3EB]"
                        )}
                      >
                        {savedCount}
                      </span>
                    )}
                  </span>
                  <span
                    className={cn(
                      "mt-1 text-[11px] leading-none tracking-tight whitespace-nowrap",
                      isActive ? "font-semibold" : "font-medium"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
