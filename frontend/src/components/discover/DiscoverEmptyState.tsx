"use client";

import { Compass, RotateCcw, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DiscoverEmptyStateProps {
  hasSearchQuery: boolean;
  searchQuery: string;
  onResetAll: () => void;
  onClearSearchOnly: () => void;
}

export function DiscoverEmptyState({
  hasSearchQuery,
  searchQuery,
  onResetAll,
  onClearSearchOnly,
}: DiscoverEmptyStateProps) {
  return (
    <div
      role="status"
      className="rounded-2xl border border-ucg-mist bg-card px-6 py-12 text-center"
    >
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-ucg-mist text-ucg-teal">
        {hasSearchQuery ? (
          <SearchX className="size-6" aria-hidden="true" />
        ) : (
          <Compass className="size-6" aria-hidden="true" />
        )}
      </div>

      <h3 className="mt-4 font-heading text-xl font-bold text-ucg-teal">
        {hasSearchQuery
          ? `No escapes matched "${searchQuery.trim()}"`
          : "No places match this combination yet"}
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ucg-charcoal/75">
        {hasSearchQuery
          ? "Try a broader keyword (like hills, beach, Rajasthan, or waterfalls) or clear your active filters to explore our sample destinations."
          : "Koi baat nahi — relaxing one or two filters (like distance or budget range) will open up more travel ideas."}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {hasSearchQuery && (
          <Button
            type="button"
            variant="outline"
            onClick={onClearSearchOnly}
            className="h-10 rounded-xl border-ucg-teal/25 bg-ucg-ivory px-4 text-sm font-medium text-ucg-teal hover:bg-ucg-mist"
          >
            Clear search text
          </Button>
        )}
        <Button
          type="button"
          onClick={onResetAll}
          className="h-10 rounded-xl bg-ucg-teal px-5 text-sm font-semibold text-ucg-ivory hover:bg-ucg-teal-dark gap-2"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          <span>Reset all filters</span>
        </Button>
      </div>
    </div>
  );
}
