"use client";

import type { FormEvent } from "react";
import {
  CalendarClock,
  MapPin,
  Search,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BUDGET_FILTER_OPTIONS,
  DISCOVER_HERO_CONTENT,
  DURATION_FILTER_OPTIONS,
} from "@/data/discover";
import type { BudgetCategory, DurationBucket } from "@/types/discover";

interface DiscoverHeroProps {
  searchQuery: string;
  startingCity: string;
  duration: DurationBucket | "all";
  budget: BudgetCategory | "all";
  onSearchQueryChange: (value: string) => void;
  onStartingCityChange: (value: string) => void;
  onDurationChange: (value: DurationBucket | "all") => void;
  onBudgetChange: (value: BudgetCategory | "all") => void;
  onSubmitSearch: () => void;
}

export function DiscoverHero({
  searchQuery,
  startingCity,
  duration,
  budget,
  onSearchQueryChange,
  onStartingCityChange,
  onDurationChange,
  onBudgetChange,
  onSubmitSearch,
}: DiscoverHeroProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitSearch();
  };

  return (
    <section
      aria-labelledby="discover-hero-heading"
      className="relative pt-4 sm:pt-6 pb-8 sm:pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-ucg-teal px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 text-ucg-ivory">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ucg-champagne/35 bg-ucg-teal-dark/60 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ucg-champagne">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {DISCOVER_HERO_CONTENT.eyebrow}
            </span>
            <h1
              id="discover-hero-heading"
              className="mt-4 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ucg-ivory leading-[1.1]"
            >
              {DISCOVER_HERO_CONTENT.heading}
            </h1>
            <p className="mt-3.5 max-w-2xl text-base sm:text-lg leading-relaxed text-ucg-ivory/85">
              {DISCOVER_HERO_CONTENT.supportingText}
            </p>
          </div>
          <div className="h-6 sm:h-10" aria-hidden="true" />
        </div>

        {/* Floating compact search card */}
        <div className="relative z-20 -mt-10 sm:-mt-12 mx-auto max-w-6xl px-1 sm:px-4">
          <form
            onSubmit={handleSubmit}
            aria-label="Search and filter destinations"
            className="rounded-[24px] border border-[rgba(213,201,168,0.65)] bg-[#F6F3EB] p-4 sm:p-6 shadow-[0_12px_28px_-10px_rgba(16,42,40,0.16),0_4px_10px_-4px_rgba(23,59,56,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] sm:shadow-[0_20px_44px_-14px_rgba(16,42,40,0.22),0_8px_18px_-8px_rgba(23,59,56,0.1),inset_0_1px_0_rgba(255,255,255,0.85)]"
          >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
              {/* Place / keyword search */}
              <div className="sm:col-span-2 lg:col-span-4 space-y-1.5">
                <label
                  htmlFor="discover-search-input"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <Search className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Search destination
                </label>
                <div className="relative">
                  <Input
                    id="discover-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchQueryChange(e.target.value)}
                    placeholder={DISCOVER_HERO_CONTENT.searchPlaceholder}
                    className="h-11 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] pl-3.5 pr-9 text-sm font-medium text-[#293330] placeholder:text-[#293330]/45 shadow-[inset_0_1px_2px_rgba(23,59,56,0.05)] transition-all hover:border-[#A8B9A2] focus-visible:border-[#173B38] focus-visible:ring-[3px] focus-visible:ring-[#173B38]/12"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchQueryChange("")}
                      aria-label="Clear search text"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ucg-charcoal/55 hover:bg-ucg-mist hover:text-ucg-teal"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Starting location */}
              <div className="lg:col-span-2 space-y-1.5">
                <label
                  htmlFor="discover-starting-city"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Starting from
                </label>
                <div>
                  <Select
                    value={startingCity}
                    onValueChange={(value) => {
                      if (value) onStartingCityChange(value);
                    }}
                  >
                    <SelectTrigger
                      id="discover-starting-city"
                      className="h-11 data-[size=default]:h-11 w-full rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3 text-sm font-medium text-[#293330] shadow-[inset_0_1px_2px_rgba(23,59,56,0.05)] transition-all hover:border-[#A8B9A2]"
                    >
                      <SelectValue placeholder="All Cities">
                        {startingCity}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-[#E8EBE5] bg-[#FBF9F4] shadow-lg">
                      {DISCOVER_HERO_CONTENT.startingCities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Travel duration */}
              <div className="lg:col-span-2 space-y-1.5">
                <label
                  htmlFor="discover-duration"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <CalendarClock
                    className="size-3.5 text-ucg-teal"
                    aria-hidden="true"
                  />
                  Duration
                </label>
                <div>
                  <Select
                    value={duration}
                    onValueChange={(value) => {
                      if (value)
                        onDurationChange(value as DurationBucket | "all");
                    }}
                  >
                    <SelectTrigger
                      id="discover-duration"
                      className="h-11 data-[size=default]:h-11 w-full rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3 text-sm font-medium text-[#293330] shadow-[inset_0_1px_2px_rgba(23,59,56,0.05)] transition-all hover:border-[#A8B9A2]"
                    >
                      <SelectValue placeholder="Any duration">
                        {DURATION_FILTER_OPTIONS.find(
                          (o) => o.value === duration
                        )?.label ?? "Any duration"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-[#E8EBE5] bg-[#FBF9F4] shadow-lg">
                      {DURATION_FILTER_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Budget preference */}
              <div className="lg:col-span-2 space-y-1.5">
                <label
                  htmlFor="discover-budget"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <Wallet className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Budget
                </label>
                <div>
                  <Select
                    value={budget}
                    onValueChange={(value) => {
                      if (value)
                        onBudgetChange(value as BudgetCategory | "all");
                    }}
                  >
                    <SelectTrigger
                      id="discover-budget"
                      className="h-11 data-[size=default]:h-11 w-full rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3 text-sm font-medium text-[#293330] shadow-[inset_0_1px_2px_rgba(23,59,56,0.05)] transition-all hover:border-[#A8B9A2]"
                    >
                      <SelectValue placeholder="All budgets">
                        {BUDGET_FILTER_OPTIONS.find((o) => o.value === budget)
                          ?.label ?? "All budgets"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-[#E8EBE5] bg-[#FBF9F4] shadow-lg">
                      {BUDGET_FILTER_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Search CTA */}
              <div className="sm:col-span-2 lg:col-span-2">
                <Button
                  type="submit"
                  className="h-11 w-full rounded-xl bg-[#173B38] px-4 text-sm font-semibold text-[#F6F3EB] shadow-[0_8px_18px_-6px_rgba(23,59,56,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#12302D] gap-2"
                >
                  <Search className="size-4 shrink-0" aria-hidden="true" />
                  <span>Explore Places</span>
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
