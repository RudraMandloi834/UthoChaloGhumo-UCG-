"use client";

import { useState } from "react";
import { Info, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecommendationCard } from "@/components/planner/RecommendationCard";
import type { DestinationRecommendation } from "@/types/trip-planner";

interface DestinationRecommendationsProps {
  recommendations: DestinationRecommendation[];
  selectedSlug: string | null;
  isSaved: (id: string) => boolean;
  onSelectDestination: (slug: string) => void;
  onToggleSave: (id: string) => void;
  onEditPreferences: () => void;
}

export function DestinationRecommendations({
  recommendations,
  selectedSlug,
  isSaved,
  onSelectDestination,
  onToggleSave,
  onEditPreferences,
}: DestinationRecommendationsProps) {
  const [showAllOptions, setShowAllOptions] = useState(false);

  const strongMatches = recommendations.filter((r) => r.isStrongMatch);
  const visibleList =
    showAllOptions || strongMatches.length === 0
      ? recommendations.slice(0, 6)
      : strongMatches.slice(0, 6);

  return (
    <section
      aria-labelledby="recommendations-heading"
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            Step 2 · Transparent Rule-Based Matches
          </p>
          <h2
            id="recommendations-heading"
            className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-ucg-teal"
          >
            Recommended destinations for your trip
          </h2>
          <p className="mt-1.5 text-sm text-ucg-charcoal/78">
            Ranked using mood, duration, budget tier, travel mode, and
            approximate origin alignment (sample estimates, not AI).
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onEditPreferences}
          className="self-start sm:self-auto h-10 rounded-xl border-ucg-teal/25 bg-card px-4 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist gap-1.5"
        >
          <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          <span>Edit Preferences</span>
        </Button>
      </div>

      {strongMatches.length === 0 && (
        <div
          role="status"
          className="rounded-2xl border border-[rgba(213,201,168,0.8)] bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <Info className="size-5 shrink-0 text-ucg-teal mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-ucg-teal">
                No destination matched every single preference strictly.
              </p>
              <p className="text-ucg-charcoal/78">
                Try adding an extra travel mood, extending duration by 1 day, or
                relaxing your travel mode. Below are the closest sample fits
                from our 14 destinations.
              </p>
            </div>
          </div>
          <Button
            type="button"
            onClick={onEditPreferences}
            className="shrink-0 h-10 rounded-xl bg-ucg-teal px-4 text-xs font-semibold text-ucg-ivory hover:bg-ucg-teal-dark"
          >
            Adjust Filters
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleList.map((rec) => (
          <RecommendationCard
            key={rec.destination.id}
            recommendation={rec}
            isSelected={selectedSlug === rec.destination.slug}
            isSaved={isSaved(rec.destination.id)}
            onSelect={onSelectDestination}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>

      {strongMatches.length > 0 && recommendations.length > strongMatches.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAllOptions((prev) => !prev)}
            className="rounded-full border border-ucg-mist bg-card px-4 py-2 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors"
          >
            {showAllOptions
              ? "Show top strong matches only"
              : "Explore closest alternative destinations too"}
          </button>
        </div>
      )}
    </section>
  );
}
