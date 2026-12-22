"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItineraryDay } from "@/components/planner/ItineraryDay";
import type { ItineraryDayPlan, ItinerarySlot } from "@/types/trip-planner";

interface ItineraryTimelineProps {
  destinationName: string;
  days: ItineraryDayPlan[];
  onRegenerate: () => void;
  onAddActivity: (
    dayNumber: number,
    slot: ItinerarySlot,
    title: string,
    notes: string
  ) => void;
  onRemoveActivity: (dayNumber: number, activityId: string) => void;
  onMoveActivity: (
    dayNumber: number,
    activityId: string,
    direction: "up" | "down"
  ) => void;
  onUpdateActivityNote: (
    dayNumber: number,
    activityId: string,
    notes: string
  ) => void;
}

export function ItineraryTimeline({
  destinationName,
  days,
  onRegenerate,
  onAddActivity,
  onRemoveActivity,
  onMoveActivity,
  onUpdateActivityNote,
}: ItineraryTimelineProps) {
  return (
    <section aria-labelledby="itinerary-heading" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            Day-Wise Flow
          </p>
          <h2
            id="itinerary-heading"
            className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-ucg-teal"
          >
            Your {days.length}-day {destinationName} itinerary
          </h2>
          <p className="mt-1 text-sm text-ucg-charcoal/78">
            Organized into Morning, Afternoon, and Evening slots. Add, remove,
            reorder, or add personal notes anytime.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onRegenerate}
          className="self-start sm:self-auto h-10 rounded-xl border-ucg-teal/25 bg-card px-4 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist gap-1.5"
        >
          <RefreshCw className="size-3.5" aria-hidden="true" />
          <span>Shuffle / Regenerate Plan</span>
        </Button>
      </div>

      <div className="space-y-5">
        {days.map((day) => (
          <ItineraryDay
            key={day.dayNumber}
            day={day}
            onAddActivity={onAddActivity}
            onRemoveActivity={onRemoveActivity}
            onMoveActivity={onMoveActivity}
            onUpdateActivityNote={onUpdateActivityNote}
          />
        ))}
      </div>
    </section>
  );
}
