"use client";

import Image from "next/image";
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { getTravelImage } from "@/data/images";
import type { DiscoverDestination } from "@/types/discover";
import { cn } from "@/lib/utils";

interface DestinationDetailSheetProps {
  destination: DiscoverDestination | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
}

export function DestinationDetailSheet({
  destination,
  isSaved,
  onClose,
  onToggleSave,
}: DestinationDetailSheetProps) {
  const image = destination ? getTravelImage(destination.imageKey) : null;

  return (
    <Sheet open={Boolean(destination)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg overflow-y-auto bg-ucg-ivory border-l border-ucg-mist p-6"
      >
        {destination && image && (
          <div className="space-y-6">
            <SheetHeader className="text-left space-y-2 pr-6">
              <span className="inline-flex w-fit rounded-full bg-ucg-sage/25 px-3 py-1 text-xs font-semibold text-ucg-teal">
                {destination.categoryLabel} · Sample Guide
              </span>
              <SheetTitle className="font-heading text-2xl sm:text-3xl font-bold text-ucg-teal">
                {destination.name}
              </SheetTitle>
              <SheetDescription className="flex items-center gap-1.5 text-sm font-medium text-ucg-charcoal/75">
                <MapPin className="size-4 text-ucg-teal" aria-hidden="true" />
                {destination.state}
              </SheetDescription>
            </SheetHeader>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ucg-mist">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-ucg-charcoal/85">
              {destination.description}
            </p>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                  <Navigation className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Approx. Distance
                </p>
                <p className="mt-1 text-sm font-semibold text-ucg-teal">
                  {destination.approxDistanceLabel}
                </p>
              </div>
              <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                  <Clock className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Suggested Stay
                </p>
                <p className="mt-1 text-sm font-semibold text-ucg-teal">
                  {destination.suggestedDurationLabel}
                </p>
              </div>
              <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                  <Wallet className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Budget Style
                </p>
                <p className="mt-1 text-sm font-semibold text-ucg-teal">
                  {destination.budgetLabel}
                </p>
              </div>
              <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                  <Calendar className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Typical Window
                </p>
                <p className="mt-1 text-xs font-semibold text-ucg-teal">
                  {destination.bestSeasonNote}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-ucg-teal">
                What makes it worth the trip
              </h4>
              <ul className="space-y-2">
                {destination.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ucg-charcoal/85"
                  >
                    <CheckCircle2
                      className="size-4 shrink-0 text-ucg-teal mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suitable for */}
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/70">
                <Users className="size-3.5 text-ucg-teal" aria-hidden="true" />
                Suitable for
              </p>
              <div className="flex flex-wrap gap-1.5">
                {destination.suitableTravelTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full border border-ucg-mist bg-card px-3 py-1 text-xs font-medium text-ucg-teal"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <Button
                type="button"
                onClick={() => onToggleSave(destination.id)}
                className={cn(
                  "h-11 w-full rounded-xl gap-2 font-semibold transition-colors",
                  isSaved
                    ? "bg-ucg-champagne text-ucg-teal hover:bg-ucg-champagne/85"
                    : "bg-ucg-teal text-ucg-ivory hover:bg-ucg-teal-dark"
                )}
              >
                <Bookmark
                  className={cn("size-4", isSaved && "fill-current")}
                  aria-hidden="true"
                />
                <span>
                  {isSaved
                    ? "Saved in your session"
                    : "Save to session shortlist"}
                </span>
              </Button>
            </div>

            {/* Transparent sample & attribution note */}
            <div className="rounded-xl border border-ucg-mist bg-card/70 p-3.5 text-xs text-ucg-charcoal/70 space-y-1">
              <p>
                <strong>Sample data note:</strong> Distances, durations, and
                seasonal windows are approximate guides only — not live routing
                or verified pricing.
              </p>
              <p>
                <strong>Photo credit:</strong> {destination.imageSource} ·
                License: {destination.imageLicense}
              </p>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
