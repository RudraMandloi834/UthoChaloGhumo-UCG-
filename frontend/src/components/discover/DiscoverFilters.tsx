"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  BUDGET_FILTER_OPTIONS,
  DISCOVER_CATEGORIES,
  DISTANCE_FILTER_OPTIONS,
  DURATION_FILTER_OPTIONS,
  TRIP_TYPE_FILTER_OPTIONS,
} from "@/data/discover";
import type {
  BudgetCategory,
  DiscoverCategoryId,
  DiscoverFilterState,
  DistanceBucket,
  DurationBucket,
  SuitableTripType,
} from "@/types/discover";
import { cn } from "@/lib/utils";

interface DiscoverFiltersProps {
  filters: DiscoverFilterState;
  activeFilterCount: number;
  onUpdateFilter: <K extends keyof DiscoverFilterState>(
    key: K,
    value: DiscoverFilterState[K]
  ) => void;
  onClearAll: () => void;
}

interface FilterOptionGroupProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

function FilterOptionGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: FilterOptionGroupProps<T>) {
  return (
    <fieldset className="space-y-2.5">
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
                  : "border-ucg-mist bg-ucg-ivory/70 text-ucg-charcoal/85 hover:border-ucg-sage hover:bg-ucg-mist/60"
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
  filters,
  activeFilterCount,
  onUpdateFilter,
  onClearAll,
}: DiscoverFiltersProps) {
  const categoryOptions: { value: DiscoverCategoryId; label: string }[] =
    DISCOVER_CATEGORIES.map((c) => ({ value: c.id, label: c.label }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-ucg-mist pb-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="size-4 text-ucg-teal"
            aria-hidden="true"
          />
          <h3 className="font-heading text-base font-semibold text-ucg-teal">
            Refine escapes
          </h3>
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-semibold text-ucg-teal underline underline-offset-4 hover:text-ucg-teal-dark"
          >
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      <FilterOptionGroup
        label="Travel type / category"
        value={filters.category}
        options={categoryOptions}
        onChange={(v) => onUpdateFilter("category", v)}
      />

      <FilterOptionGroup<DistanceBucket>
        label="Approximate distance"
        value={filters.distance}
        options={DISTANCE_FILTER_OPTIONS}
        onChange={(v) => onUpdateFilter("distance", v)}
      />

      <FilterOptionGroup<DurationBucket | "all">
        label="Suggested duration"
        value={filters.duration}
        options={DURATION_FILTER_OPTIONS}
        onChange={(v) => onUpdateFilter("duration", v)}
      />

      <FilterOptionGroup<BudgetCategory | "all">
        label="Budget range"
        value={filters.budget}
        options={BUDGET_FILTER_OPTIONS}
        onChange={(v) => onUpdateFilter("budget", v)}
      />

      <FilterOptionGroup<SuitableTripType | "all">
        label="Suitable trip type"
        value={filters.tripType}
        options={TRIP_TYPE_FILTER_OPTIONS}
        onChange={(v) => onUpdateFilter("tripType", v)}
      />
    </div>
  );
}

export function DesktopFilterSidebar(props: DiscoverFiltersProps) {
  return (
    <aside
      aria-label="Filter destinations"
      className="hidden lg:block lg:col-span-3"
    >
      <div className="sticky top-24 rounded-2xl border border-ucg-mist bg-card p-5 shadow-xs">
        <FilterControls {...props} />
      </div>
    </aside>
  );
}

export function MobileFilterDrawer(props: DiscoverFiltersProps) {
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
        <span>Filters</span>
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
          <SheetTitle>Filter travel destinations</SheetTitle>
          <SheetDescription>
            Choose category, approximate distance, duration, budget, and trip type
          </SheetDescription>
        </SheetHeader>
        <FilterControls {...props} />
      </SheetContent>
    </Sheet>
  );
}

interface ActiveFilterChip {
  key: keyof DiscoverFilterState;
  label: string;
  resetValue: string;
}

export function ActiveFiltersBar({
  filters,
  onUpdateFilter,
  onClearAll,
}: Omit<DiscoverFiltersProps, "activeFilterCount">) {
  const chips: ActiveFilterChip[] = [];

  if (filters.searchQuery.trim()) {
    chips.push({
      key: "searchQuery",
      label: `Search: "${filters.searchQuery.trim()}"`,
      resetValue: "",
    });
  }
  if (filters.startingCity !== "All Cities") {
    chips.push({
      key: "startingCity",
      label: `From: ${filters.startingCity}`,
      resetValue: "All Cities",
    });
  }
  if (filters.category !== "all") {
    const cat = DISCOVER_CATEGORIES.find((c) => c.id === filters.category);
    chips.push({
      key: "category",
      label: cat?.label ?? filters.category,
      resetValue: "all",
    });
  }
  if (filters.distance !== "all") {
    const dist = DISTANCE_FILTER_OPTIONS.find((d) => d.value === filters.distance);
    chips.push({
      key: "distance",
      label: dist?.label ?? filters.distance,
      resetValue: "all",
    });
  }
  if (filters.duration !== "all") {
    const dur = DURATION_FILTER_OPTIONS.find((d) => d.value === filters.duration);
    chips.push({
      key: "duration",
      label: dur?.label ?? filters.duration,
      resetValue: "all",
    });
  }
  if (filters.budget !== "all") {
    const bud = BUDGET_FILTER_OPTIONS.find((b) => b.value === filters.budget);
    chips.push({
      key: "budget",
      label: bud?.label ?? filters.budget,
      resetValue: "all",
    });
  }
  if (filters.tripType !== "all") {
    chips.push({
      key: "tripType",
      label: `For: ${filters.tripType}`,
      resetValue: "all",
    });
  }

  if (chips.length === 0) return null;

  return (
    <div
      aria-label="Active filters"
      className="mb-6 flex flex-wrap items-center gap-2 rounded-xl border border-ucg-mist bg-card/80 px-3.5 py-2.5"
    >
      <span className="text-xs font-medium text-ucg-charcoal/70 mr-1">
        Active:
      </span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() =>
            onUpdateFilter(
              chip.key,
              chip.resetValue as DiscoverFilterState[typeof chip.key]
            )
          }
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
