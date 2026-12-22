"use client";

import { Leaf, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FOOD_CATEGORIES, STAY_CATEGORIES } from "@/data/stay-eat";
import type {
  FoodCategory,
  FoodSortOption,
  StayCategory,
  StayEatBudgetTier,
  StayEatTab,
  StaySortOption,
} from "@/types/stay-eat";
import { cn } from "@/lib/utils";

export type StayAmenityFilter =
  | "all"
  | "quiet"
  | "walkable"
  | "views"
  | "meals"
  | "heritage"
  | "transit";

export const STAY_AMENITY_OPTIONS: { value: StayAmenityFilter; label: string }[] =
  [
    { value: "all", label: "All verified settings" },
    { value: "quiet", label: "Quiet & calm" },
    { value: "walkable", label: "Walkable access" },
    { value: "views", label: "Views & waterfront" },
    { value: "meals", label: "Local / home meals" },
    { value: "heritage", label: "Heritage & courtyard" },
    { value: "transit", label: "Road & central access" },
  ];

export const BUDGET_TIER_OPTIONS: {
  value: StayEatBudgetTier | "all";
  label: string;
}[] = [
  { value: "all", label: "Any budget" },
  { value: "value", label: "Value" },
  { value: "balanced", label: "Balanced" },
  { value: "premium", label: "Premium" },
];

export const STAY_SORT_OPTIONS: { value: StaySortOption; label: string }[] = [
  { value: "name-az", label: "Name (A–Z)" },
  { value: "budget-low", label: "Budget: Value first" },
  { value: "budget-high", label: "Budget: Premium first" },
];

export const FOOD_SORT_OPTIONS: { value: FoodSortOption; label: string }[] = [
  { value: "name-az", label: "Name (A–Z)" },
  { value: "budget-low", label: "Budget: Value first" },
  { value: "veg-first", label: "Vegetarian-friendly first" },
];

export function matchesStayAmenityFilter(
  amenities: string[],
  filter: StayAmenityFilter
): boolean {
  if (filter === "all") return true;
  const joined = amenities.join(" ").toLowerCase();
  switch (filter) {
    case "quiet":
      return /quiet|calm|low-density|acclimatization/.test(joined);
    case "walkable":
      return /walkable|short walk|pedestrian|cycle/.test(joined);
    case "views":
      return /view|lakefront|waterfront|beachfront|forest|hillside|cruising/.test(
        joined
      );
    case "meals":
      return /meals/.test(joined);
    case "heritage":
      return /heritage|courtyard|sandstone/.test(joined);
    case "transit":
      return /parking|expressway|central|ferry|boat/.test(joined);
    default:
      return true;
  }
}

export interface StayEatFilterState {
  searchQuery: string;
  destinationSlug: string;
  activeTab: StayEatTab;
  stayCategory: StayCategory | "all";
  stayBudget: StayEatBudgetTier | "all";
  stayAmenity: StayAmenityFilter;
  staySort: StaySortOption;
  foodCategory: FoodCategory | "all";
  cuisine: string;
  vegOnly: boolean;
  foodBudget: StayEatBudgetTier | "all";
  foodSort: FoodSortOption;
}

interface StayEatFiltersProps {
  state: StayEatFilterState;
  cuisineOptions: string[];
  activeFilterCount: number;
  onUpdate: <K extends keyof StayEatFilterState>(
    key: K,
    value: StayEatFilterState[K]
  ) => void;
  onClearAll: () => void;
}

function PillGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75">
        {label}
      </legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              aria-pressed={selected}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
                selected
                  ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                  : "border-ucg-mist bg-ucg-ivory/75 text-ucg-charcoal/85 hover:border-ucg-sage hover:bg-ucg-mist/60"
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function FilterControls({
  state,
  cuisineOptions,
  activeFilterCount,
  onUpdate,
  onClearAll,
}: StayEatFiltersProps) {
  const showStayFilters = state.activeTab !== "food";
  const showFoodFilters = state.activeTab !== "stays";

  const stayCategoryOptions: { value: StayCategory | "all"; label: string }[] =
    [{ value: "all", label: "All Stays" }, ...STAY_CATEGORIES.map((c) => ({ value: c, label: c }))];

  const foodCategoryOptions: { value: FoodCategory | "all"; label: string }[] =
    [{ value: "all", label: "All Food" }, ...FOOD_CATEGORIES.map((c) => ({ value: c, label: c }))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-ucg-mist pb-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="size-4 text-ucg-teal"
            aria-hidden="true"
          />
          <h2 className="font-heading text-base font-bold text-ucg-teal">
            Refine Stay &amp; Eat
          </h2>
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-semibold text-ucg-teal underline underline-offset-4 hover:text-ucg-teal-dark"
          >
            Reset ({activeFilterCount})
          </button>
        )}
      </div>

      {showStayFilters && (
        <div className="space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ucg-teal/80">
            Accommodation Filters
          </p>

          <PillGroup
            label="Stay category"
            value={state.stayCategory}
            options={stayCategoryOptions}
            onChange={(val) => onUpdate("stayCategory", val)}
          />

          <PillGroup
            label="Indicative stay budget"
            value={state.stayBudget}
            options={BUDGET_TIER_OPTIONS}
            onChange={(val) => onUpdate("stayBudget", val)}
          />

          <PillGroup
            label="Verified setting & amenities"
            value={state.stayAmenity}
            options={STAY_AMENITY_OPTIONS}
            onChange={(val) => onUpdate("stayAmenity", val)}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="stay-sort-select"
              className="block text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
            >
              Sort stays
            </label>
            <Select
              value={state.staySort}
              onValueChange={(val) => {
                if (val) onUpdate("staySort", val as StaySortOption);
              }}
            >
              <SelectTrigger
                id="stay-sort-select"
                className="h-10 w-full rounded-xl border-ucg-mist bg-ucg-ivory/80 text-xs font-medium text-ucg-charcoal"
              >
                <SelectValue>
                  {STAY_SORT_OPTIONS.find((s) => s.value === state.staySort)?.label}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-ucg-mist bg-card shadow-lg">
                {STAY_SORT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {showStayFilters && showFoodFilters && (
        <hr className="border-ucg-mist" />
      )}

      {showFoodFilters && (
        <div className="space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ucg-teal/80">
            Food &amp; Café Filters
          </p>

          <PillGroup
            label="Food category"
            value={state.foodCategory}
            options={foodCategoryOptions}
            onChange={(val) => onUpdate("foodCategory", val)}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="food-cuisine-select"
              className="block text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
            >
              Cuisine
            </label>
            <Select
              value={state.cuisine}
              onValueChange={(val) => {
                if (val) onUpdate("cuisine", val);
              }}
            >
              <SelectTrigger
                id="food-cuisine-select"
                className="h-10 w-full rounded-xl border-ucg-mist bg-ucg-ivory/80 text-xs font-medium text-ucg-charcoal"
              >
                <SelectValue>
                  {state.cuisine === "all" ? "All Cuisines" : state.cuisine}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-ucg-mist bg-card shadow-lg">
                <SelectItem value="all">All Cuisines</SelectItem>
                {cuisineOptions.map((cuisine) => (
                  <SelectItem key={cuisine} value={cuisine}>
                    {cuisine}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75">
              Dietary preference
            </span>
            <button
              type="button"
              onClick={() => onUpdate("vegOnly", !state.vegOnly)}
              aria-pressed={state.vegOnly}
              className={cn(
                "inline-flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors",
                state.vegOnly
                  ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                  : "border-ucg-mist bg-ucg-ivory/75 text-ucg-charcoal hover:border-ucg-sage"
              )}
            >
              <span className="inline-flex items-center gap-2">
                <Leaf className="size-3.5" aria-hidden="true" />
                Vegetarian-Friendly Options Only
              </span>
              <span>{state.vegOnly ? "On" : "Off"}</span>
            </button>
          </div>

          <PillGroup
            label="Indicative food budget"
            value={state.foodBudget}
            options={BUDGET_TIER_OPTIONS}
            onChange={(val) => onUpdate("foodBudget", val)}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="food-sort-select"
              className="block text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
            >
              Sort food &amp; cafés
            </label>
            <Select
              value={state.foodSort}
              onValueChange={(val) => {
                if (val) onUpdate("foodSort", val as FoodSortOption);
              }}
            >
              <SelectTrigger
                id="food-sort-select"
                className="h-10 w-full rounded-xl border-ucg-mist bg-ucg-ivory/80 text-xs font-medium text-ucg-charcoal"
              >
                <SelectValue>
                  {FOOD_SORT_OPTIONS.find((s) => s.value === state.foodSort)?.label}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-ucg-mist bg-card shadow-lg">
                {FOOD_SORT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}
    </div>
  );
}

export function StayEatFilterSidebar(props: StayEatFiltersProps) {
  return (
    <aside
      aria-label="Filter stay and food options"
      className="hidden lg:block rounded-2xl border border-ucg-mist bg-card p-5 sticky top-24 self-start"
    >
      <FilterControls {...props} />
    </aside>
  );
}

export function MobileStayEatFilterSheet(props: StayEatFiltersProps) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="lg:hidden h-10 rounded-xl border-ucg-teal/20 bg-card px-3.5 text-sm font-medium text-ucg-teal hover:bg-ucg-mist gap-2"
          />
        }
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        <span>Filters &amp; Sort</span>
        {props.activeFilterCount > 0 && (
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-ucg-teal text-[11px] font-semibold text-ucg-ivory">
            {props.activeFilterCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="max-h-[85vh] overflow-y-auto rounded-t-3xl bg-ucg-ivory border-t border-ucg-mist p-6"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Filter stays and food options</SheetTitle>
          <SheetDescription>
            Refine accommodation categories, amenities, cuisines, vegetarian options, budget, and sort order
          </SheetDescription>
        </SheetHeader>
        <FilterControls {...props} />
      </SheetContent>
    </Sheet>
  );
}

export function StayEatActiveFiltersBar({
  state,
  destinationNamesBySlug,
  onUpdate,
  onClearAll,
}: {
  state: StayEatFilterState;
  destinationNamesBySlug: Record<string, string>;
  onUpdate: <K extends keyof StayEatFilterState>(
    key: K,
    value: StayEatFilterState[K]
  ) => void;
  onClearAll: () => void;
}) {
  const chips: {
    key: keyof StayEatFilterState;
    label: string;
    reset: () => void;
  }[] = [];

  if (state.searchQuery.trim()) {
    chips.push({
      key: "searchQuery",
      label: `Search: "${state.searchQuery.trim()}"`,
      reset: () => onUpdate("searchQuery", ""),
    });
  }
  if (state.destinationSlug !== "all") {
    chips.push({
      key: "destinationSlug",
      label: destinationNamesBySlug[state.destinationSlug] ?? state.destinationSlug,
      reset: () => onUpdate("destinationSlug", "all"),
    });
  }
  if (state.stayCategory !== "all" && state.activeTab !== "food") {
    chips.push({
      key: "stayCategory",
      label: `Stay: ${state.stayCategory}`,
      reset: () => onUpdate("stayCategory", "all"),
    });
  }
  if (state.stayBudget !== "all" && state.activeTab !== "food") {
    chips.push({
      key: "stayBudget",
      label: `Stay budget: ${state.stayBudget}`,
      reset: () => onUpdate("stayBudget", "all"),
    });
  }
  if (state.stayAmenity !== "all" && state.activeTab !== "food") {
    const label =
      STAY_AMENITY_OPTIONS.find((a) => a.value === state.stayAmenity)?.label ??
      state.stayAmenity;
    chips.push({
      key: "stayAmenity",
      label,
      reset: () => onUpdate("stayAmenity", "all"),
    });
  }
  if (state.foodCategory !== "all" && state.activeTab !== "stays") {
    chips.push({
      key: "foodCategory",
      label: `Food: ${state.foodCategory}`,
      reset: () => onUpdate("foodCategory", "all"),
    });
  }
  if (state.cuisine !== "all" && state.activeTab !== "stays") {
    chips.push({
      key: "cuisine",
      label: state.cuisine,
      reset: () => onUpdate("cuisine", "all"),
    });
  }
  if (state.vegOnly && state.activeTab !== "stays") {
    chips.push({
      key: "vegOnly",
      label: "Veg-friendly only",
      reset: () => onUpdate("vegOnly", false),
    });
  }
  if (state.foodBudget !== "all" && state.activeTab !== "stays") {
    chips.push({
      key: "foodBudget",
      label: `Food budget: ${state.foodBudget}`,
      reset: () => onUpdate("foodBudget", "all"),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div
      aria-label="Active filters"
      className="mb-6 flex flex-wrap items-center gap-2 rounded-xl border border-ucg-mist bg-card/85 px-3.5 py-2.5"
    >
      <span className="text-xs font-medium text-ucg-charcoal/70 mr-1">
        Active:
      </span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-ucg-sage/70 bg-ucg-sage/20 px-2.5 py-1 text-xs font-medium text-ucg-teal hover:bg-ucg-sage/35 transition-colors"
        >
          <span>{chip.label}</span>
          <X className="size-3" aria-hidden="true" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-auto text-xs font-semibold text-ucg-teal underline underline-offset-4 hover:text-ucg-teal-dark"
      >
        Clear all
      </button>
    </div>
  );
}
