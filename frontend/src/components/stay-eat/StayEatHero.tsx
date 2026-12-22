"use client";

import type { FormEvent } from "react";
import { BedDouble, MapPin, Search, Sparkles, UtensilsCrossed, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { StayEatTab } from "@/types/stay-eat";
import { cn } from "@/lib/utils";

interface DestinationOption {
  slug: string;
  name: string;
}

interface StayEatHeroProps {
  searchQuery: string;
  selectedDestinationSlug: string;
  activeTab: StayEatTab;
  destinations: DestinationOption[];
  onSearchQueryChange: (val: string) => void;
  onDestinationChange: (slug: string) => void;
  onTabChange: (tab: StayEatTab) => void;
  onExploreSubmit: () => void;
}

export function StayEatHero({
  searchQuery,
  selectedDestinationSlug,
  activeTab,
  destinations,
  onSearchQueryChange,
  onDestinationChange,
  onTabChange,
  onExploreSubmit,
}: StayEatHeroProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onExploreSubmit();
  };

  const selectedLabel =
    selectedDestinationSlug === "all"
      ? "All Destinations"
      : destinations.find((d) => d.slug === selectedDestinationSlug)?.name ??
        "All Destinations";

  return (
    <section
      aria-labelledby="stay-eat-hero-heading"
      className="relative pt-4 sm:pt-6 pb-8 sm:pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl sm:rounded-3xl bg-ucg-teal px-6 py-10 sm:px-10 sm:py-14 lg:px-14 text-ucg-ivory">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ucg-champagne/35 bg-ucg-teal-dark/65 px-3.5 py-1.5 text-xs font-medium text-ucg-champagne">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Stay &amp; Eat Discovery · Transparent Curation
            </span>
            <h1
              id="stay-eat-hero-heading"
              className="mt-4 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ucg-ivory leading-[1.1]"
            >
              Stay Somewhere Special. Eat Something Amazing.
            </h1>
            <p className="mt-3.5 max-w-2xl text-base sm:text-lg leading-relaxed text-ucg-ivory/85">
              Discover lovely stays, local favourites and food worth travelling
              for.
            </p>
          </div>
          <div className="h-6 sm:h-10" aria-hidden="true" />
        </div>

        {/* Floating Search & Mode Card */}
        <div className="relative z-20 -mt-10 sm:-mt-12 mx-auto max-w-6xl px-1 sm:px-4">
          <form
            onSubmit={handleSubmit}
            aria-label="Search stays and food"
            className="rounded-[24px] border border-[rgba(213,201,168,0.65)] bg-[#F6F3EB] p-4 sm:p-6 shadow-[0_12px_28px_-10px_rgba(16,42,40,0.16),0_4px_10px_-4px_rgba(23,59,56,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] sm:shadow-[0_20px_44px_-14px_rgba(16,42,40,0.22),0_8px_18px_-8px_rgba(23,59,56,0.1),inset_0_1px_0_rgba(255,255,255,0.85)] space-y-4"
          >
            {/* Mode Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[rgba(213,201,168,0.45)]">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose Stay or Food">
                {(
                  [
                    { id: "all", label: "All Stay & Eat", icon: Sparkles },
                    { id: "stays", label: "Places to Stay", icon: BedDouble },
                    { id: "food", label: "Food & Cafés", icon: UtensilsCrossed },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onTabChange(tab.id)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                        active
                          ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                          : "border-[rgba(213,201,168,0.65)] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-ucg-charcoal/65">
                Sample concepts &amp; Wikimedia-verified entries · No fake prices or ratings
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
              <div className="sm:col-span-2 lg:col-span-5 space-y-1.5">
                <label
                  htmlFor="stay-eat-search"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <Search className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Search stay, dish, or locality
                </label>
                <div className="relative">
                  <Input
                    id="stay-eat-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchQueryChange(e.target.value)}
                    placeholder="e.g. Homestay, dosa, coffee, Tapovan, Coorg"
                    className="h-11 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] pl-3.5 pr-9 text-sm font-medium text-ucg-charcoal placeholder:text-ucg-charcoal/45"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchQueryChange("")}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ucg-charcoal/55 hover:bg-ucg-mist"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-1.5">
                <label
                  htmlFor="stay-eat-destination"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Destination
                </label>
                <div>
                  <Select
                    value={selectedDestinationSlug}
                    onValueChange={(val) => {
                      if (val) onDestinationChange(val);
                    }}
                  >
                    <SelectTrigger
                      id="stay-eat-destination"
                      className="h-11 data-[size=default]:h-11 w-full rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3 text-sm font-medium"
                    >
                      <SelectValue>{selectedLabel}</SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-ucg-mist bg-[#FBF9F4] shadow-lg">
                      <SelectItem value="all">All Destinations</SelectItem>
                      {destinations.map((d) => (
                        <SelectItem key={d.slug} value={d.slug}>
                          {d.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="lg:col-span-3">
                <Button
                  type="submit"
                  className="h-11 w-full rounded-xl bg-ucg-teal px-5 text-sm font-semibold text-ucg-ivory hover:bg-ucg-teal-dark shadow-sm gap-2"
                >
                  <Search className="size-4" aria-hidden="true" />
                  <span>Explore</span>
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
