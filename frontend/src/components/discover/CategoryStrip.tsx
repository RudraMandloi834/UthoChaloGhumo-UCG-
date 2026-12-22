"use client";

import {
  Compass,
  Droplets,
  Footprints,
  Landmark,
  Mountain,
  RotateCcw,
  Route,
  Sparkles,
  Waves,
} from "lucide-react";
import {
  DISCOVER_CATEGORIES,
  DISCOVER_CATEGORIES_HEADER,
} from "@/data/discover";
import type { DiscoverCategoryId, DiscoverCategoryItem } from "@/types/discover";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<
  DiscoverCategoryItem["iconName"],
  typeof Compass
> = {
  compass: Compass,
  mountain: Mountain,
  waves: Waves,
  droplets: Droplets,
  route: Route,
  footprints: Footprints,
  landmark: Landmark,
  sparkles: Sparkles,
};

interface CategoryStripProps {
  selectedCategory: DiscoverCategoryId;
  categoryCounts: Record<DiscoverCategoryId, number>;
  onSelectCategory: (id: DiscoverCategoryId) => void;
}

export function CategoryStrip({
  selectedCategory,
  categoryCounts,
  onSelectCategory,
}: CategoryStripProps) {
  return (
    <section
      aria-labelledby="discover-mood-heading"
      className="py-6 sm:py-8 border-b border-ucg-mist/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <h2
              id="discover-mood-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
            >
              {DISCOVER_CATEGORIES_HEADER.heading}
            </h2>
            <p className="mt-1 text-sm sm:text-base text-ucg-charcoal/78">
              {DISCOVER_CATEGORIES_HEADER.supportingText}
            </p>
          </div>

          {selectedCategory !== "all" && (
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full border border-ucg-teal/25 bg-card px-3.5 py-1.5 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset mood
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {DISCOVER_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const isActive = selectedCategory === category.id;
            const count = categoryCounts[category.id] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-pressed={isActive}
                className={cn(
                  "group flex flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
                  isActive
                    ? "border-ucg-teal bg-ucg-teal text-ucg-ivory shadow-sm"
                    : "border-ucg-mist bg-card text-ucg-charcoal hover:border-ucg-sage hover:bg-ucg-mist/45"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-lg transition-colors",
                      isActive
                        ? "bg-ucg-ivory/15 text-ucg-champagne"
                        : "bg-ucg-mist/80 text-ucg-teal group-hover:bg-ucg-sage/35"
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                      isActive
                        ? "bg-ucg-champagne text-ucg-teal"
                        : "bg-ucg-mist text-ucg-charcoal/70"
                    )}
                  >
                    {count}
                  </span>
                </div>

                <div className="mt-3">
                  <p
                    className={cn(
                      "font-heading text-xs sm:text-[13px] font-semibold leading-snug",
                      isActive ? "text-ucg-ivory" : "text-ucg-teal"
                    )}
                  >
                    {category.label}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 text-[11px] leading-tight line-clamp-1",
                      isActive ? "text-ucg-ivory/78" : "text-ucg-charcoal/65"
                    )}
                  >
                    {category.shortDescription}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
