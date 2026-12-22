"use client";

import Link from "next/link";
import { ArrowUpRight, Bookmark, MapPin, ShieldCheck } from "lucide-react";
import { StayEatMediaFrame } from "@/components/stay-eat/StayEatMediaFrame";
import type { StayOption } from "@/types/stay-eat";
import { cn } from "@/lib/utils";

interface StayCardProps {
  stay: StayOption;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onViewDetails: (stay: StayOption) => void;
}

export function StayCard({
  stay,
  isSaved,
  onToggleSave,
  onViewDetails,
}: StayCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ucg-mist bg-card transition-all duration-200 hover:border-ucg-sage hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <StayEatMediaFrame
          media={stay.media}
          kind="stay"
          destinationName={stay.destinationName}
        />

        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ucg-ivory/95 px-2.5 py-1 text-[11px] font-semibold text-ucg-teal shadow-xs">
          {stay.category}
        </span>

        <button
          type="button"
          onClick={() => onToggleSave(stay.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${stay.name} from saved` : `Save ${stay.name}`}
          className={cn(
            "absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border transition-all backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
            isSaved
              ? "border-ucg-champagne bg-ucg-teal text-ucg-champagne shadow-sm"
              : "border-ucg-ivory/50 bg-ucg-ivory/92 text-ucg-teal hover:bg-ucg-ivory"
          )}
        >
          <Bookmark
            className={cn("size-4", isSaved && "fill-current")}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs text-ucg-charcoal/70">
            <Link
              href={`/stay-eat/${stay.destinationSlug}`}
              className="inline-flex items-center gap-1 font-medium hover:text-ucg-teal hover:underline"
            >
              <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
              {stay.destinationName} · {stay.locality}
            </Link>
          </div>

          <h3 className="font-heading text-lg font-bold text-ucg-teal leading-snug">
            {stay.name}
          </h3>

          <p className="text-sm leading-relaxed text-ucg-charcoal/80">
            {stay.description}
          </p>

          {stay.verifiedAmenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {stay.verifiedAmenities.map((amenity) => (
                <span
                  key={amenity}
                  className="rounded-full bg-ucg-mist/80 px-2.5 py-0.5 text-[11px] font-medium text-ucg-teal"
                >
                  {amenity}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 space-y-3 pt-4 border-t border-ucg-mist">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ucg-charcoal/70">
            <span className="font-medium text-ucg-teal">
              {stay.indicativeBudgetLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="size-3 text-ucg-teal" aria-hidden="true" />
              {stay.verificationLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(stay)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-ucg-teal/20 bg-ucg-ivory/75 px-3.5 py-2.5 text-xs font-semibold text-ucg-teal transition-colors hover:bg-ucg-teal hover:text-ucg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
          >
            <span>View details</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
