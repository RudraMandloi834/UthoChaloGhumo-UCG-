import { Coffee, Compass, MapPin, Navigation, Route } from "lucide-react";
import type { IllustrativeRoutePlan } from "@/types/trip-planner";

interface RoadTripOverviewProps {
  route: IllustrativeRoutePlan;
}

export function RoadTripOverview({ route }: RoadTripOverviewProps) {
  return (
    <section
      aria-labelledby="roadtrip-heading"
      className="rounded-2xl border border-ucg-mist bg-card p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-ucg-mist pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            Route &amp; Road Trip Overview
          </p>
          <h2
            id="roadtrip-heading"
            className="mt-1.5 font-heading text-2xl font-bold text-ucg-teal"
          >
            {route.startingLocation} → {route.destinationName}
          </h2>
          <p className="mt-1 text-sm text-ucg-charcoal/78">
            {route.corridorLabel}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full border border-ucg-mist bg-ucg-ivory px-3 py-1 text-xs font-medium text-ucg-teal">
          <Compass className="size-3.5" aria-hidden="true" />
          Illustrative route guide · OpenStreetMap ready
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-ucg-mist bg-ucg-ivory/70 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
            <Navigation className="size-3.5 text-ucg-teal" aria-hidden="true" />
            Approximate Distance
          </p>
          <p className="mt-1.5 font-heading text-lg font-bold text-ucg-teal">
            {route.approxDistanceLabel}
          </p>
        </div>

        <div className="rounded-xl border border-ucg-mist bg-ucg-ivory/70 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
            <Route className="size-3.5 text-ucg-teal" aria-hidden="true" />
            Journey Context
          </p>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-ucg-charcoal/85">
            {route.estimatedJourneyNote}
          </p>
        </div>
      </div>

      {/* Stopovers */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-ucg-teal">
          <MapPin className="size-4 text-ucg-teal" aria-hidden="true" />
          Suggested Stopovers &amp; Breaks
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {route.stopovers.map((stop) => (
            <div
              key={stop.name}
              className="rounded-xl border border-ucg-mist bg-ucg-ivory/65 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-heading text-base font-bold text-ucg-teal">
                  {stop.name}
                </p>
                <span className="rounded-full bg-ucg-sage/25 px-2.5 py-0.5 text-[11px] font-semibold text-ucg-teal">
                  {stop.suggestedBreak}
                </span>
              </div>
              <p className="text-sm text-ucg-charcoal/80">{stop.purpose}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested breaks + tips */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 pt-2">
        <div className="space-y-2">
          <h4 className="flex items-center gap-1.5 font-heading text-sm font-bold text-ucg-teal">
            <Coffee className="size-4" aria-hidden="true" />
            Suggested Driving / Break Tips
          </h4>
          <ul className="space-y-1.5 text-sm text-ucg-charcoal/80">
            {route.suggestedBreaks.map((brk) => (
              <li key={brk}>• {brk}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <h4 className="font-heading text-sm font-bold text-ucg-teal">
            Destination Travel Notes
          </h4>
          <ul className="space-y-1.5 text-sm text-ucg-charcoal/80">
            {route.travelTips.slice(0, 2).map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
