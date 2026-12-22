"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Clock,
  MapPin,
  Navigation,
} from "lucide-react";
import { getTravelImage } from "@/data/images";
import type { DiscoverDestination } from "@/types/discover";
import { cn } from "@/lib/utils";

interface DiscoverDestinationCardProps {
  destination: DiscoverDestination;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onViewDetails?: (slug: string) => void;
}

export function DiscoverDestinationCard({
  destination,
  isSaved,
  onToggleSave,
  onViewDetails,
}: DiscoverDestinationCardProps) {
  const image = getTravelImage(destination.imageKey);
  const detailHref = `/discover/${destination.slug}`;

  const handleOpen = () => {
    onViewDetails?.(destination.slug);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ucg-mist bg-card transition-all duration-200 hover:border-ucg-sage hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ucg-mist">
        {onViewDetails ? (
          <button
            type="button"
            onClick={handleOpen}
            aria-label={`View ${destination.name} details`}
            className="block size-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#102a28]/45 via-transparent to-transparent"
            />
          </button>
        ) : (
          <Link
            href={detailHref}
            aria-label={`View ${destination.name} guide`}
            className="block size-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#102a28]/45 via-transparent to-transparent"
            />
          </Link>
        )}

        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ucg-ivory/94 px-2.5 py-1 text-[11px] font-semibold text-ucg-teal backdrop-blur-sm">
          {destination.categoryLabel}
        </span>

        <button
          type="button"
          onClick={() => onToggleSave(destination.id)}
          aria-pressed={isSaved}
          aria-label={
            isSaved
              ? `Remove ${destination.name} from saved places`
              : `Save ${destination.name}`
          }
          className={cn(
            "absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal backdrop-blur-sm",
            isSaved
              ? "border-ucg-champagne bg-ucg-teal text-ucg-champagne shadow-sm"
              : "border-ucg-ivory/40 bg-ucg-ivory/92 text-ucg-teal hover:bg-ucg-ivory"
          )}
        >
          <Bookmark
            className={cn("size-4", isSaved && "fill-current")}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-ucg-charcoal/70">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
              {destination.state}
            </span>
            <span className="text-[11px] text-ucg-charcoal/60">
              {destination.budgetLabel}
            </span>
          </div>

          <h3 className="mt-1.5 font-heading text-xl font-bold text-ucg-teal">
            {onViewDetails ? (
              <button
                type="button"
                onClick={handleOpen}
                className="text-left hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
              >
                {destination.name}
              </button>
            ) : (
              <Link
                href={detailHref}
                className="hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
              >
                {destination.name}
              </Link>
            )}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-ucg-charcoal/80">
            {destination.description}
          </p>
        </div>

        <div className="mt-5 space-y-3.5 pt-4 border-t border-ucg-mist">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ucg-charcoal/75">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Navigation
                className="size-3.5 text-ucg-teal/80"
                aria-hidden="true"
              />
              {destination.approxDistanceLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-mist/80 px-2.5 py-1 font-medium text-ucg-teal">
              <Clock className="size-3" aria-hidden="true" />
              {destination.suggestedDurationLabel}
            </span>
          </div>

          {onViewDetails ? (
            <button
              type="button"
              onClick={handleOpen}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-ucg-teal/20 bg-ucg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-ucg-teal transition-colors hover:bg-ucg-teal hover:text-ucg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
            >
              <span>View details</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          ) : (
            <Link
              href={detailHref}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-ucg-teal/20 bg-ucg-ivory/70 px-3.5 py-2.5 text-xs font-semibold text-ucg-teal transition-colors hover:bg-ucg-teal hover:text-ucg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
            >
              <span>View details</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
