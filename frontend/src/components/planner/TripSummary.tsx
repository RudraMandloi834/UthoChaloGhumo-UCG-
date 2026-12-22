"use client";

import { BookmarkPlus, Check, Edit, RefreshCw, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatDatesSummary,
  formatInr,
  resolveEffectiveDays,
  resolveEffectiveTravellers,
} from "@/data/planner";
import type { FullDestinationRecord } from "@/types/destination-detail";
import type {
  BudgetLineItem,
  IllustrativeRoutePlan,
  ItineraryDayPlan,
  TripPreferences,
} from "@/types/trip-planner";

interface TripSummaryProps {
  preferences: TripPreferences;
  destination: FullDestinationRecord;
  itinerary: ItineraryDayPlan[];
  route: IllustrativeRoutePlan;
  budgetItems: BudgetLineItem[];
  justSaved: boolean;
  onEditTrip: () => void;
  onRegeneratePlan: () => void;
  onSaveTrip: () => void;
  onStartNewTrip: () => void;
}

export function TripSummary({
  preferences,
  destination,
  itinerary,
  route,
  budgetItems,
  justSaved,
  onEditTrip,
  onRegeneratePlan,
  onSaveTrip,
  onStartNewTrip,
}: TripSummaryProps) {
  const days = resolveEffectiveDays(preferences);
  const travellers = resolveEffectiveTravellers(preferences);
  const totalBudget = budgetItems.reduce(
    (sum, item) => sum + item.amountGroup,
    0
  );

  return (
    <section
      aria-labelledby="trip-summary-heading"
      className="rounded-3xl bg-ucg-teal text-ucg-ivory p-6 sm:p-10 space-y-6 shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-ucg-ivory/15 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-champagne">
            Your Trip Summary
          </p>
          <h2
            id="trip-summary-heading"
            className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold"
          >
            {preferences.startingLocation || route.startingLocation} →{" "}
            {destination.name}, {destination.state}
          </h2>
          <p className="mt-1.5 text-sm text-ucg-ivory/80">
            {formatDatesSummary(preferences)} · {days}{" "}
            {days === 1 ? "day" : "days"} · {travellers}{" "}
            {travellers === 1 ? "traveller" : "travellers"} · Mode:{" "}
            <span className="capitalize">{preferences.travelMode}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-ucg-champagne/30 bg-ucg-teal-dark/70 px-5 py-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ucg-champagne">
            Illustrative Group Estimate
          </p>
          <p className="mt-0.5 font-heading text-2xl font-bold text-ucg-ivory">
            {formatInr(totalBudget)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 text-sm">
        <div className="rounded-2xl border border-ucg-ivory/15 bg-ucg-teal-dark/55 p-4 space-y-2">
          <p className="font-heading text-xs font-semibold uppercase tracking-wider text-ucg-champagne">
            Itinerary Snapshot
          </p>
          <ul className="space-y-1.5 text-ucg-ivory/88">
            {itinerary.map((d) => (
              <li key={d.dayNumber}>
                <strong>Day {d.dayNumber}:</strong> {d.activities.length}{" "}
                planned{" "}
                {d.activities.length === 1 ? "activity" : "activities"}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ucg-ivory/15 bg-ucg-teal-dark/55 p-4 space-y-2">
          <p className="font-heading text-xs font-semibold uppercase tracking-wider text-ucg-champagne">
            Route Overview
          </p>
          <p className="text-ucg-ivory/88 leading-relaxed">
            {route.corridorLabel}
          </p>
          <p className="text-xs text-ucg-champagne/90">
            {route.approxDistanceLabel}
          </p>
        </div>

        <div className="rounded-2xl border border-ucg-ivory/15 bg-ucg-teal-dark/55 p-4 space-y-2">
          <p className="font-heading text-xs font-semibold uppercase tracking-wider text-ucg-champagne">
            Key Reminders
          </p>
          <ul className="space-y-1 text-xs text-ucg-ivory/85">
            {destination.travelInfo.importantConsiderations
              .slice(0, 2)
              .map((item) => (
                <li key={item}>• {item}</li>
              ))}
          </ul>
        </div>
      </div>

      {/* Functional Action Buttons */}
      <div className="pt-2 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          onClick={onSaveTrip}
          className="h-11 rounded-xl bg-ucg-champagne px-5 text-sm font-semibold text-ucg-teal hover:bg-ucg-ivory gap-2"
        >
          {justSaved ? (
            <>
              <Check className="size-4" aria-hidden="true" />
              <span>Trip Saved!</span>
            </>
          ) : (
            <>
              <BookmarkPlus className="size-4" aria-hidden="true" />
              <span>Save Trip</span>
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={onEditTrip}
          className="h-11 rounded-xl border-ucg-ivory/35 bg-ucg-teal-dark/70 px-4 text-sm font-medium text-ucg-ivory hover:bg-ucg-ivory/15 hover:text-ucg-ivory gap-2"
        >
          <Edit className="size-4" aria-hidden="true" />
          <span>Edit Trip</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={onRegeneratePlan}
          className="h-11 rounded-xl border-ucg-ivory/35 bg-ucg-teal-dark/70 px-4 text-sm font-medium text-ucg-ivory hover:bg-ucg-ivory/15 hover:text-ucg-ivory gap-2"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          <span>Regenerate Plan</span>
        </Button>

        <Button
          type="button"
          variant="ghost"
          onClick={onStartNewTrip}
          className="h-11 rounded-xl px-4 text-sm font-medium text-ucg-ivory/85 hover:bg-ucg-ivory/10 hover:text-ucg-ivory gap-2"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          <span>Start New Trip</span>
        </Button>
      </div>
    </section>
  );
}
