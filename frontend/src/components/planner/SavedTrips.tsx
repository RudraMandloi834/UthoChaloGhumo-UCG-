"use client";

import { FolderHeart, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatInr } from "@/data/planner";
import type { SavedTripRecord } from "@/types/trip-planner";

interface SavedTripsProps {
  savedTrips: SavedTripRecord[];
  onLoadTrip: (trip: SavedTripRecord) => void;
  onDeleteTrip: (id: string) => void;
}

export function SavedTrips({
  savedTrips,
  onLoadTrip,
  onDeleteTrip,
}: SavedTripsProps) {
  return (
    <section
      aria-labelledby="saved-trips-heading"
      className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FolderHeart className="size-5 text-ucg-teal" aria-hidden="true" />
          <h2
            id="saved-trips-heading"
            className="font-heading text-lg font-bold text-ucg-teal"
          >
            Saved trips in this browser ({savedTrips.length})
          </h2>
        </div>
        <span className="text-xs text-ucg-charcoal/65">
          Stored locally in localStorage · Persists across page refreshes
        </span>
      </div>

      {savedTrips.length === 0 ? (
        <p className="text-sm text-ucg-charcoal/70">
          No trips saved yet. Generate a plan and click{" "}
          <strong>Save Trip</strong> to keep your custom itinerary and budget
          here.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {savedTrips.map((trip) => {
            const totalGroup = trip.budgetItems.reduce(
              (acc, item) => acc + item.amountGroup,
              0
            );
            return (
              <article
                key={trip.id}
                className="rounded-xl border border-ucg-mist bg-ucg-ivory/75 p-4 flex flex-col justify-between space-y-3"
              >
                <div>
                  <p className="text-xs font-medium text-ucg-charcoal/65">
                    {trip.preferences.startingLocation} → {trip.destinationState}
                  </p>
                  <h3 className="mt-0.5 font-heading text-base font-bold text-ucg-teal">
                    {trip.destinationName}
                  </h3>
                  <p className="mt-1 text-xs text-ucg-charcoal/78">
                    {trip.itinerary.length} day(s) · {trip.preferences.travelMode} ·{" "}
                    Est. {formatInr(totalGroup)} group
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => onLoadTrip(trip)}
                    className="flex-1 h-9 rounded-lg bg-ucg-teal text-xs font-semibold text-ucg-ivory hover:bg-ucg-teal-dark gap-1.5"
                  >
                    <Upload className="size-3.5" aria-hidden="true" />
                    <span>Open Plan</span>
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    aria-label={`Delete saved trip to ${trip.destinationName}`}
                    onClick={() => onDeleteTrip(trip.id)}
                    className="size-9 rounded-lg border-ucg-mist text-ucg-charcoal/70 hover:text-destructive"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
