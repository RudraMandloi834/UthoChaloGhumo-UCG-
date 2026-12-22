"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DiscoverDestinationCard } from "@/components/discover/DiscoverDestinationCard";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface RelatedDestinationsProps {
  destinations: FullDestinationRecord[];
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}

export function RelatedDestinations({
  destinations,
  isSaved,
  onToggleSave,
}: RelatedDestinationsProps) {
  if (destinations.length === 0) return null;

  return (
    <section
      aria-labelledby="related-heading"
      className="py-12 sm:py-16 bg-ucg-mist/40 border-t border-ucg-mist"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              Keep Exploring
            </p>
            <h2
              id="related-heading"
              className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
            >
              You might also love
            </h2>
          </div>

          <Link
            href="/discover"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ucg-teal hover:underline underline-offset-4"
          >
            <span>Browse all destinations</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <DiscoverDestinationCard
              key={dest.id}
              destination={dest}
              isSaved={isSaved(dest.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
