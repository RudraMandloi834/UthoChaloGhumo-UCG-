"use client";

import Link from "next/link";
import { ArrowUpRight, Bookmark, Leaf, MapPin, ShieldCheck } from "lucide-react";
import { StayEatMediaFrame } from "@/components/stay-eat/StayEatMediaFrame";
import type { FoodOption } from "@/types/stay-eat";
import { cn } from "@/lib/utils";

interface FoodCardProps {
  food: FoodOption;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onViewDetails: (food: FoodOption) => void;
}

export function FoodCard({
  food,
  isSaved,
  onToggleSave,
  onViewDetails,
}: FoodCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ucg-mist bg-card transition-all duration-200 hover:border-ucg-sage hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <StayEatMediaFrame
          media={food.media}
          kind="food"
          destinationName={food.destinationName}
        />

        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ucg-ivory/95 px-2.5 py-1 text-[11px] font-semibold text-ucg-teal shadow-xs">
          {food.category}
        </span>

        <button
          type="button"
          onClick={() => onToggleSave(food.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${food.name} from saved` : `Save ${food.name}`}
          className={cn(
            "absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border transition-all backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
            isSaved
              ? "border-ucg-champagne bg-ucg-teal text-ucg-champagne shadow-sm"
              : "border-ucg-ivory/50 bg-ucg-ivory/92 text-ucg-teal hover:bg-ucg-ivory"
          )}
        >
          <Bookmark
            className={cn("size-4", isSaved && "fill-current")}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ucg-charcoal/70">
            <Link
              href={`/stay-eat/${food.destinationSlug}`}
              className="inline-flex items-center gap-1 font-medium hover:text-ucg-teal hover:underline"
            >
              <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
              {food.destinationName} · {food.locality}
            </Link>
            {food.vegetarianFriendly && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ucg-sage/25 px-2 py-0.5 text-[10px] font-semibold text-ucg-teal">
                <Leaf className="size-3" aria-hidden="true" />
                Veg-Friendly
              </span>
            )}
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/60">
            {food.cuisineType}
          </p>

          <h3 className="font-heading text-lg font-bold text-ucg-teal leading-snug">
            {food.name}
          </h3>

          <p className="text-sm leading-relaxed text-ucg-charcoal/80">
            {food.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {food.foodRecommendations.map((dish) => (
              <span
                key={dish}
                className="rounded-full bg-ucg-mist/80 px-2.5 py-0.5 text-[11px] font-medium text-ucg-teal"
              >
                Try: {dish}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-3 pt-4 border-t border-ucg-mist">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ucg-charcoal/70">
            <span className="font-medium text-ucg-teal">
              {food.indicativeBudgetLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="size-3 text-ucg-teal" aria-hidden="true" />
              {food.verificationLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(food)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-ucg-teal/20 bg-ucg-ivory/75 px-3.5 py-2.5 text-xs font-semibold text-ucg-teal transition-colors hover:bg-ucg-teal hover:text-ucg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
          >
            <span>View details</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
