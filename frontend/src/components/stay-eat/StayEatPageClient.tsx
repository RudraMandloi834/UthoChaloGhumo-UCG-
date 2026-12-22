"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BedDouble,
  Bookmark,
  Compass,
  MapPin,
  RotateCcw,
  UtensilsCrossed,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FoodCard } from "@/components/stay-eat/FoodCard";
import { StayCard } from "@/components/stay-eat/StayCard";
import { StayEatDetailModal } from "@/components/stay-eat/StayEatDetailModal";
import {
  MobileStayEatFilterSheet,
  StayEatActiveFiltersBar,
  StayEatFilterSidebar,
  type StayEatFilterState,
  matchesStayAmenityFilter,
} from "@/components/stay-eat/StayEatFilters";
import { StayEatHero } from "@/components/stay-eat/StayEatHero";
import { Button } from "@/components/ui/button";
import { getAllFullDestinations } from "@/data/destinations";
import { FOOD_OPTIONS, STAY_OPTIONS } from "@/data/stay-eat";
import { useSavedDestinations } from "@/hooks/useSavedDestinations";
import { useSavedStayEat } from "@/hooks/useSavedStayEat";
import type {
  FoodOption,
  StayEatBudgetTier,
  StayEatTab,
  StayOption,
} from "@/types/stay-eat";
import { cn } from "@/lib/utils";

const BUDGET_WEIGHT: Record<StayEatBudgetTier, number> = {
  value: 1,
  balanced: 2,
  premium: 3,
};

function createDefaultFilterState(
  initialTab: StayEatTab,
  initialDestinationSlug: string
): StayEatFilterState {
  return {
    searchQuery: "",
    destinationSlug: initialDestinationSlug,
    activeTab: initialTab,
    stayCategory: "all",
    stayBudget: "all",
    stayAmenity: "all",
    staySort: "name-az",
    foodCategory: "all",
    cuisine: "all",
    vegOnly: false,
    foodBudget: "all",
    foodSort: "name-az",
  };
}

export function StayEatPageClient() {
  const searchParams = useSearchParams();
  const resultsRef = useRef<HTMLDivElement>(null);

  const destinations = useMemo(() => getAllFullDestinations(), []);
  const destinationOptions = useMemo(
    () => destinations.map((d) => ({ slug: d.slug, name: d.name })),
    [destinations]
  );
  const destinationNamesBySlug = useMemo(() => {
    const map: Record<string, string> = {};
    for (const d of destinations) {
      map[d.slug] = d.name;
    }
    return map;
  }, [destinations]);

  const cuisineOptions = useMemo(() => {
    const set = new Set<string>();
    for (const item of FOOD_OPTIONS) {
      set.add(item.cuisineType);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const [filters, setFilters] = useState<StayEatFilterState>(() => {
    const tabParam = searchParams.get("tab");
    const destParam = searchParams.get("destination");
    const validTab: StayEatTab =
      tabParam === "stays" || tabParam === "food" ? tabParam : "all";
    const validSlug =
      destParam && destinations.some((d) => d.slug === destParam)
        ? destParam
        : "all";
    return createDefaultFilterState(validTab, validSlug);
  });

  const [savedOnly, setSavedOnly] = useState(false);
  const [activeModal, setActiveModal] = useState<
    | { kind: "stay"; item: StayOption }
    | { kind: "food"; item: FoodOption }
    | null
  >(null);

  const { savedCount } = useSavedDestinations();
  const { savedPlaceIds, savedPlaceCount, toggleSavePlace, isPlaceSaved } =
    useSavedStayEat();

  const updateFilter = <K extends keyof StayEatFilterState>(
    key: K,
    value: StayEatFilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    setFilters((prev) => createDefaultFilterState(prev.activeTab, "all"));
    setSavedOnly(false);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery.trim()) count++;
    if (filters.destinationSlug !== "all") count++;
    if (filters.activeTab !== "food") {
      if (filters.stayCategory !== "all") count++;
      if (filters.stayBudget !== "all") count++;
      if (filters.stayAmenity !== "all") count++;
    }
    if (filters.activeTab !== "stays") {
      if (filters.foodCategory !== "all") count++;
      if (filters.cuisine !== "all") count++;
      if (filters.vegOnly) count++;
      if (filters.foodBudget !== "all") count++;
    }
    if (savedOnly) count++;
    return count;
  }, [filters, savedOnly]);

  const filteredStays = useMemo(() => {
    if (filters.activeTab === "food") return [];
    const q = filters.searchQuery.trim().toLowerCase();

    const list = STAY_OPTIONS.filter((stay) => {
      if (
        filters.destinationSlug !== "all" &&
        stay.destinationSlug !== filters.destinationSlug
      ) {
        return false;
      }
      if (savedOnly && !savedPlaceIds.includes(stay.id)) {
        return false;
      }
      if (
        filters.stayCategory !== "all" &&
        stay.category !== filters.stayCategory
      ) {
        return false;
      }
      if (
        filters.stayBudget !== "all" &&
        stay.budgetTier !== filters.stayBudget
      ) {
        return false;
      }
      if (
        !matchesStayAmenityFilter(stay.verifiedAmenities, filters.stayAmenity)
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          stay.name,
          stay.destinationName,
          stay.state,
          stay.locality,
          stay.category,
          stay.description,
          ...stay.verifiedAmenities,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.staySort === "budget-low") {
        return (
          BUDGET_WEIGHT[a.budgetTier] - BUDGET_WEIGHT[b.budgetTier] ||
          a.name.localeCompare(b.name)
        );
      }
      if (filters.staySort === "budget-high") {
        return (
          BUDGET_WEIGHT[b.budgetTier] - BUDGET_WEIGHT[a.budgetTier] ||
          a.name.localeCompare(b.name)
        );
      }
      return a.name.localeCompare(b.name);
    });
  }, [filters, savedOnly, savedPlaceIds]);

  const filteredFoods = useMemo(() => {
    if (filters.activeTab === "stays") return [];
    const q = filters.searchQuery.trim().toLowerCase();

    const list = FOOD_OPTIONS.filter((food) => {
      if (
        filters.destinationSlug !== "all" &&
        food.destinationSlug !== filters.destinationSlug
      ) {
        return false;
      }
      if (savedOnly && !savedPlaceIds.includes(food.id)) {
        return false;
      }
      if (
        filters.foodCategory !== "all" &&
        food.category !== filters.foodCategory
      ) {
        return false;
      }
      if (filters.cuisine !== "all" && food.cuisineType !== filters.cuisine) {
        return false;
      }
      if (filters.vegOnly && !food.vegetarianFriendly) {
        return false;
      }
      if (
        filters.foodBudget !== "all" &&
        food.budgetTier !== filters.foodBudget
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          food.name,
          food.destinationName,
          food.state,
          food.locality,
          food.cuisineType,
          food.category,
          food.description,
          ...food.foodRecommendations,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.foodSort === "budget-low") {
        return (
          BUDGET_WEIGHT[a.budgetTier] - BUDGET_WEIGHT[b.budgetTier] ||
          a.name.localeCompare(b.name)
        );
      }
      if (filters.foodSort === "veg-first") {
        if (a.vegetarianFriendly !== b.vegetarianFriendly) {
          return a.vegetarianFriendly ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });
  }, [filters, savedOnly, savedPlaceIds]);

  const totalMatches = filteredStays.length + filteredFoods.length;

  const handleExploreSubmit = () => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-ucg-ivory text-ucg-charcoal">
      <Header savedCount={savedCount} />

      <main id="main-content" className="flex-1">
        <StayEatHero
          searchQuery={filters.searchQuery}
          selectedDestinationSlug={filters.destinationSlug}
          activeTab={filters.activeTab}
          destinations={destinationOptions}
          onSearchQueryChange={(val) => updateFilter("searchQuery", val)}
          onDestinationChange={(slug) => updateFilter("destinationSlug", slug)}
          onTabChange={(tab) => updateFilter("activeTab", tab)}
          onExploreSubmit={handleExploreSubmit}
        />

        {/* Destination-Specific Stay & Eat Directory */}
        <section
          aria-labelledby="stay-eat-destinations-heading"
          className="pb-6 sm:pb-8"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-ucg-mist bg-card/80 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2
                  id="stay-eat-destinations-heading"
                  className="font-heading text-sm font-bold text-ucg-teal flex items-center gap-2"
                >
                  <MapPin className="size-4 text-ucg-teal" aria-hidden="true" />
                  Destination Stay &amp; Eat Guides
                </h2>
                <span className="text-xs text-ucg-charcoal/65">
                  Open a dedicated guide for any of UCG&apos;s 14 escapes
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {destinations.map((dest) => (
                  <Link
                    key={dest.slug}
                    href={`/stay-eat/${dest.slug}`}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      filters.destinationSlug === dest.slug
                        ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                        : "border-ucg-mist bg-ucg-ivory text-ucg-teal hover:border-ucg-sage hover:bg-ucg-mist/65"
                    )}
                  >
                    <span>{dest.name}</span>
                    <ArrowRight className="size-3 opacity-70" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main Filter + Results Area */}
        <section
          ref={resultsRef}
          aria-label="Stay and Eat discovery results"
          className="pb-16 sm:pb-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-ucg-teal">
                  {filters.activeTab === "stays"
                    ? "Places to Stay"
                    : filters.activeTab === "food"
                    ? "Local Food, Restaurants & Cafés"
                    : "Curated Stays & Local Food"}
                </h2>
                <p className="mt-0.5 text-sm text-ucg-charcoal/75">
                  Showing {totalMatches}{" "}
                  {totalMatches === 1 ? "entry" : "entries"} (
                  {filteredStays.length} stays · {filteredFoods.length} food
                  spots)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSavedOnly((prev) => !prev)}
                  aria-pressed={savedOnly}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                    savedOnly
                      ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                      : "border-ucg-mist bg-card text-ucg-teal hover:border-ucg-sage"
                  )}
                >
                  <Bookmark
                    className={cn("size-3.5", savedOnly && "fill-current")}
                    aria-hidden="true"
                  />
                  <span>Saved Places ({savedPlaceCount})</span>
                </button>

                <MobileStayEatFilterSheet
                  state={filters}
                  cuisineOptions={cuisineOptions}
                  activeFilterCount={activeFilterCount}
                  onUpdate={updateFilter}
                  onClearAll={clearAllFilters}
                />
              </div>
            </div>

            <StayEatActiveFiltersBar
              state={filters}
              destinationNamesBySlug={destinationNamesBySlug}
              onUpdate={updateFilter}
              onClearAll={clearAllFilters}
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <StayEatFilterSidebar
                  state={filters}
                  cuisineOptions={cuisineOptions}
                  activeFilterCount={activeFilterCount}
                  onUpdate={updateFilter}
                  onClearAll={clearAllFilters}
                />
              </div>

              <div className="lg:col-span-9 space-y-12">
                {totalMatches === 0 ? (
                  <div className="rounded-3xl border border-ucg-mist bg-card p-8 sm:p-12 text-center space-y-4">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-ucg-mist text-ucg-teal">
                      <Compass className="size-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-ucg-teal">
                      No stays or food spots match those exact filters.
                    </h3>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-ucg-charcoal/75">
                      Try clearing a category, dietary toggle, or search term to
                      explore all curated Stay &amp; Eat concepts across India.
                    </p>
                    <div className="pt-1">
                      <Button
                        type="button"
                        onClick={clearAllFilters}
                        className="h-10 rounded-xl bg-ucg-teal px-5 text-sm font-semibold text-ucg-ivory hover:bg-ucg-teal-dark gap-2"
                      >
                        <RotateCcw className="size-4" aria-hidden="true" />
                        <span>Reset all filters</span>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    {filteredStays.length > 0 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-ucg-mist pb-3">
                          <h3 className="font-heading text-lg sm:text-xl font-bold text-ucg-teal flex items-center gap-2">
                            <BedDouble className="size-5" aria-hidden="true" />
                            Accommodation Discovery ({filteredStays.length})
                          </h3>
                          <span className="text-xs text-ucg-charcoal/65">
                            Sample stay styles &amp; Wikimedia locale photos
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          {filteredStays.map((stay) => (
                            <StayCard
                              key={stay.id}
                              stay={stay}
                              isSaved={isPlaceSaved(stay.id)}
                              onToggleSave={toggleSavePlace}
                              onViewDetails={(item) =>
                                setActiveModal({ kind: "stay", item })
                              }
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {filteredFoods.length > 0 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-ucg-mist pb-3">
                          <h3 className="font-heading text-lg sm:text-xl font-bold text-ucg-teal flex items-center gap-2">
                            <UtensilsCrossed
                              className="size-5"
                              aria-hidden="true"
                            />
                            Food, Cafés &amp; Regional Dishes (
                            {filteredFoods.length})
                          </h3>
                          <span className="text-xs text-ucg-charcoal/65">
                            Verified Commons dishes &amp; curated café styles
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          {filteredFoods.map((food) => (
                            <FoodCard
                              key={food.id}
                              food={food}
                              isSaved={isPlaceSaved(food.id)}
                              onToggleSave={toggleSavePlace}
                              onViewDetails={(item) =>
                                setActiveModal({ kind: "food", item })
                              }
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <StayEatDetailModal
        active={activeModal}
        isSaved={isPlaceSaved}
        onClose={() => setActiveModal(null)}
        onToggleSave={toggleSavePlace}
      />
    </div>
  );
}
