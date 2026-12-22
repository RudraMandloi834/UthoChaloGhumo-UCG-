"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowDownUp, BookmarkCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DiscoverHero } from "@/components/discover/DiscoverHero";
import { CategoryStrip } from "@/components/discover/CategoryStrip";
import {
  ActiveFiltersBar,
  DesktopFilterSidebar,
  MobileFilterDrawer,
} from "@/components/discover/DiscoverFilters";
import { DiscoverDestinationCard } from "@/components/discover/DiscoverDestinationCard";
import { DestinationDetailSheet } from "@/components/discover/DestinationDetailSheet";
import { DiscoverSkeletonGrid } from "@/components/discover/DiscoverSkeletonGrid";
import { DiscoverEmptyState } from "@/components/discover/DiscoverEmptyState";
import {
  DEFAULT_DISCOVER_FILTERS,
  DISCOVER_CATEGORIES,
  DISCOVER_DESTINATIONS,
  DISCOVER_RESULTS_HEADER,
  SORT_OPTIONS,
} from "@/data/discover";
import { useSavedDestinations } from "@/hooks/useSavedDestinations";
import type {
  DiscoverCategoryId,
  DiscoverDestination,
  DiscoverFilterState,
  DiscoverSortOption,
} from "@/types/discover";

function matchesStartingCity(
  destination: DiscoverDestination,
  startingCity: string
): boolean {
  if (startingCity === "All Cities") return true;
  const normalizedSelected = startingCity.toLowerCase().replace(" ncr", "");
  return destination.approxDistanceOrigin
    .toLowerCase()
    .includes(normalizedSelected);
}

function matchesSearch(
  destination: DiscoverDestination,
  rawQuery: string
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  return (
    destination.name.toLowerCase().includes(q) ||
    destination.state.toLowerCase().includes(q) ||
    destination.description.toLowerCase().includes(q) ||
    destination.categoryLabel.toLowerCase().includes(q) ||
    destination.approxDistanceOrigin.toLowerCase().includes(q) ||
    destination.highlights.some((h) => h.toLowerCase().includes(q))
  );
}

export function DiscoverPageClient() {
  const [filters, setFilters] = useState<DiscoverFilterState>(
    DEFAULT_DISCOVER_FILTERS
  );
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [activeDetail, setActiveDetail] = useState<DiscoverDestination | null>(
    null
  );
  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { savedCount, isSaved, toggleSave } = useSavedDestinations();

  const updateFilter = <K extends keyof DiscoverFilterState>(
    key: K,
    value: DiscoverFilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearAll = () => {
    setFilters(DEFAULT_DISCOVER_FILTERS);
  };

  const handleSubmitSearch = () => {
    if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
    setIsLoadingPreview(true);
    loadingTimerRef.current = setTimeout(() => {
      setIsLoadingPreview(false);
    }, 240);
  };

  const { searchQuery, startingCity } = filters;

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<DiscoverCategoryId, number>;
    for (const cat of DISCOVER_CATEGORIES) {
      counts[cat.id] = 0;
    }

    const baseList = DISCOVER_DESTINATIONS.filter(
      (dest) =>
        matchesSearch(dest, searchQuery) &&
        matchesStartingCity(dest, startingCity)
    );

    counts.all = baseList.length;
    for (const dest of baseList) {
      counts[dest.category] = (counts[dest.category] ?? 0) + 1;
    }
    return counts;
  }, [searchQuery, startingCity]);

  const filteredDestinations = useMemo(() => {
    const filtered = DISCOVER_DESTINATIONS.filter((dest) => {
      if (!matchesSearch(dest, filters.searchQuery)) return false;
      if (!matchesStartingCity(dest, filters.startingCity)) return false;
      if (filters.category !== "all" && dest.category !== filters.category) {
        return false;
      }
      if (filters.distance === "under-200" && dest.approxDistanceKm > 200) {
        return false;
      }
      if (filters.distance === "under-350" && dest.approxDistanceKm > 350) {
        return false;
      }
      if (filters.distance === "350-plus" && dest.approxDistanceKm < 350) {
        return false;
      }
      if (
        filters.duration !== "all" &&
        dest.durationBucket !== filters.duration
      ) {
        return false;
      }
      if (filters.budget !== "all" && dest.budgetCategory !== filters.budget) {
        return false;
      }
      if (
        filters.tripType !== "all" &&
        !dest.suitableTravelTypes.includes(filters.tripType)
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case "nearest":
          return a.approxDistanceKm - b.approxDistanceKm;
        case "shortest":
          return a.suggestedDurationDays - b.suggestedDurationDays;
        case "az":
          return a.name.localeCompare(b.name);
        case "recommended":
        default:
          return a.recommendedRank - b.recommendedRank;
      }
    });
  }, [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery.trim()) count += 1;
    if (filters.startingCity !== "All Cities") count += 1;
    if (filters.category !== "all") count += 1;
    if (filters.distance !== "all") count += 1;
    if (filters.duration !== "all") count += 1;
    if (filters.budget !== "all") count += 1;
    if (filters.tripType !== "all") count += 1;
    return count;
  }, [filters]);

  return (
    <div className="flex min-h-screen flex-col bg-ucg-ivory text-ucg-charcoal">
      <Header savedCount={savedCount} />

      <main className="flex-1">
        <DiscoverHero
          searchQuery={filters.searchQuery}
          startingCity={filters.startingCity}
          duration={filters.duration}
          budget={filters.budget}
          onSearchQueryChange={(val) => updateFilter("searchQuery", val)}
          onStartingCityChange={(val) => updateFilter("startingCity", val)}
          onDurationChange={(val) => updateFilter("duration", val)}
          onBudgetChange={(val) => updateFilter("budget", val)}
          onSubmitSearch={handleSubmitSearch}
        />

        <CategoryStrip
          selectedCategory={filters.category}
          categoryCounts={categoryCounts}
          onSelectCategory={(cat) => updateFilter("category", cat)}
        />

        <section
          aria-labelledby="discover-results-heading"
          className="py-10 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <h2
                  id="discover-results-heading"
                  className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ucg-teal"
                >
                  {DISCOVER_RESULTS_HEADER.heading}
                </h2>
                <p className="mt-2 text-base text-ucg-charcoal/80">
                  {DISCOVER_RESULTS_HEADER.supportingText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ucg-mist bg-card px-3 py-1.5 text-xs font-medium text-ucg-teal">
                  <BookmarkCheck className="size-3.5" aria-hidden="true" />
                  Saved: <strong>{savedCount}</strong>
                </span>

                <MobileFilterDrawer
                  filters={filters}
                  activeFilterCount={activeFilterCount}
                  onUpdateFilter={updateFilter}
                  onClearAll={handleClearAll}
                />

                <div className="flex items-center gap-2">
                  <label htmlFor="discover-sort-select" className="sr-only">
                    Sort destinations
                  </label>
                  <Select
                    value={filters.sortBy}
                    onValueChange={(value) => {
                      if (value) {
                        updateFilter("sortBy", value as DiscoverSortOption);
                      }
                    }}
                  >
                    <SelectTrigger
                      id="discover-sort-select"
                      className="h-10 data-[size=default]:h-10 min-w-[165px] rounded-xl border-ucg-mist bg-card px-3 text-sm font-medium text-ucg-teal"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <ArrowDownUp
                          className="size-3.5 text-ucg-teal/75"
                          aria-hidden="true"
                        />
                        <SelectValue placeholder="Recommended">
                          {SORT_OPTIONS.find((s) => s.value === filters.sortBy)
                            ?.label ?? "Recommended"}
                        </SelectValue>
                      </span>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-ucg-mist bg-card shadow-lg">
                      {SORT_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <DesktopFilterSidebar
                filters={filters}
                activeFilterCount={activeFilterCount}
                onUpdateFilter={updateFilter}
                onClearAll={handleClearAll}
              />

              <div className="lg:col-span-9">
                <ActiveFiltersBar
                  filters={filters}
                  onUpdateFilter={updateFilter}
                  onClearAll={handleClearAll}
                />

                <div className="mb-4 flex items-center justify-between text-xs text-ucg-charcoal/70">
                  <span>
                    Showing{" "}
                    <strong className="text-ucg-teal">
                      {filteredDestinations.length}
                    </strong>{" "}
                    {filteredDestinations.length === 1 ? "place" : "places"}
                    {filters.startingCity !== "All Cities"
                      ? ` · Starting near ${filters.startingCity}`
                      : ""}
                  </span>
                  <span>Sample dataset · Approximate guides</span>
                </div>

                {isLoadingPreview ? (
                  <DiscoverSkeletonGrid />
                ) : filteredDestinations.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredDestinations.map((destination) => (
                      <DiscoverDestinationCard
                        key={destination.id}
                        destination={destination}
                        isSaved={isSaved(destination.id)}
                        onToggleSave={toggleSave}
                        onViewDetails={setActiveDetail}
                      />
                    ))}
                  </div>
                ) : (
                  <DiscoverEmptyState
                    hasSearchQuery={Boolean(filters.searchQuery.trim())}
                    searchQuery={filters.searchQuery}
                    onResetAll={handleClearAll}
                    onClearSearchOnly={() => updateFilter("searchQuery", "")}
                  />
                )}

                <p className="mt-8 text-xs text-ucg-charcoal/65">
                  {DISCOVER_RESULTS_HEADER.sampleNote}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <DestinationDetailSheet
        destination={activeDetail}
        isSaved={activeDetail ? isSaved(activeDetail.id) : false}
        onClose={() => setActiveDetail(null)}
        onToggleSave={toggleSave}
      />

      <Footer />
    </div>
  );
}
