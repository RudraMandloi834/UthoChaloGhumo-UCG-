"use client";

import { BookmarkCheck } from "lucide-react";
import { DestinationCard } from "@/components/home/DestinationCard";
import {
  DESTINATIONS_SECTION,
  MOOD_CATEGORIES,
  RECOMMENDED_DESTINATIONS,
} from "@/data/homepage";

interface RecommendedDestinationsProps {
  selectedMoodId: string | null;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onResetMood: () => void;
}

export function RecommendedDestinations({
  selectedMoodId,
  savedIds,
  onToggleSave,
  onResetMood,
}: RecommendedDestinationsProps) {
  const activeMood = selectedMoodId
    ? MOOD_CATEGORIES.find((m) => m.id === selectedMoodId)
    : null;

  const visibleDestinations = selectedMoodId
    ? RECOMMENDED_DESTINATIONS.filter((d) => d.moodId === selectedMoodId)
    : RECOMMENDED_DESTINATIONS;

  return (
    <section
      id="recommended-escapes"
      aria-labelledby="recommended-heading"
      className="py-12 sm:py-16 border-t border-ucg-mist/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              {DESTINATIONS_SECTION.eyebrow}
            </p>
            <h2
              id="recommended-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ucg-teal"
            >
              {DESTINATIONS_SECTION.heading}
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-ucg-charcoal/80">
              {DESTINATIONS_SECTION.supportingText}
            </p>
          </div>

          <div id="saved-escapes" className="flex flex-wrap items-center gap-3">
            {activeMood && (
              <span className="inline-flex items-center gap-2 rounded-full bg-ucg-sage/25 px-3.5 py-1.5 text-xs font-semibold text-ucg-teal">
                Mood: {activeMood.title}
                <button
                  type="button"
                  onClick={onResetMood}
                  className="underline underline-offset-2 hover:text-ucg-teal-dark"
                >
                  Show all
                </button>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ucg-mist bg-card px-3.5 py-1.5 text-xs font-medium text-ucg-teal">
              <BookmarkCheck className="size-3.5 text-ucg-teal" aria-hidden="true" />
              Saved in session: <strong>{savedIds.length}</strong>
            </span>
          </div>
        </div>

        {visibleDestinations.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                isSaved={savedIds.includes(destination.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-ucg-mist bg-card p-8 text-center">
            <p className="font-heading text-lg font-semibold text-ucg-teal">
              More {activeMood?.title} sample cards are coming in Phase 2.
            </p>
            <p className="mt-2 text-sm text-ucg-charcoal/75">
              We&apos;re keeping Phase 1 focused on a small set of authentic places.
            </p>
            <button
              type="button"
              onClick={onResetMood}
              className="mt-4 inline-flex items-center rounded-lg bg-ucg-teal px-4 py-2 text-sm font-medium text-ucg-ivory hover:bg-ucg-teal-dark transition-colors"
            >
              Show all sample destinations
            </button>
          </div>
        )}

        <p className="mt-6 text-xs text-ucg-charcoal/65">
          {DESTINATIONS_SECTION.disclaimer}
        </p>
      </div>
    </section>
  );
}
