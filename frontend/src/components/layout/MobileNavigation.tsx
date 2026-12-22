"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { UcgLogo } from "@/components/brand/UcgLogo";
import { BRAND_INFO, NAV_ITEMS } from "@/data/homepage";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  activeNavId: string;
  savedCount: number;
  onSelectNav: (id: string) => void;
  onProfileAction: () => void;
}

export function MobileNavigation({
  activeNavId,
  savedCount,
  onSelectNav,
  onProfileAction,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation menu"
            className="md:hidden size-10 rounded-lg text-ucg-teal hover:bg-ucg-mist"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[300px] sm:w-[340px] bg-ucg-ivory border-l border-ucg-mist p-6 flex flex-col justify-between"
      >
        <div>
          <SheetHeader className="text-left pb-6 border-b border-ucg-mist">
            <SheetTitle className="sr-only">{BRAND_INFO.name} Navigation</SheetTitle>
            <SheetDescription className="sr-only">
              Navigate between UCG pages and sections
            </SheetDescription>
            <UcgLogo variant="dark" href="/" />
          </SheetHeader>

          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    onSelectNav(item.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors",
                    isActive
                      ? "bg-ucg-teal text-ucg-ivory"
                      : "text-ucg-charcoal hover:bg-ucg-mist"
                  )}
                >
                  <span>{item.label}</span>
                  {item.id === "my-ucg" && savedCount > 0 && (
                    <span
                      className={cn(
                        "inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold",
                        isActive
                          ? "bg-ucg-champagne text-ucg-teal"
                          : "bg-ucg-teal/10 text-ucg-teal"
                      )}
                    >
                      {savedCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-ucg-mist space-y-4">
          <Button
            type="button"
            onClick={() => {
              setOpen(false);
              onProfileAction();
            }}
            className="w-full h-11 rounded-lg bg-ucg-teal text-ucg-ivory hover:bg-ucg-teal-dark gap-2 font-medium"
          >
            <User className="size-4" />
            <span>Login / Profile</span>
          </Button>
          <p className="text-xs text-ucg-charcoal/70 text-center">
            {BRAND_INFO.tagline}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
