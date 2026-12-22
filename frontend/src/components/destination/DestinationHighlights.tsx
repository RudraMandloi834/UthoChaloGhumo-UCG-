import { CheckCircle2, Compass, Footprints, Landmark } from "lucide-react";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface DestinationHighlightsProps {
  destination: FullDestinationRecord;
}

export function DestinationHighlights({
  destination,
}: DestinationHighlightsProps) {
  const { overview, highlights } = destination;

  return (
    <section
      aria-labelledby="highlights-heading"
      className="py-10 sm:py-12 bg-ucg-mist/35 border-y border-ucg-mist"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            Experiences &amp; Sights
          </p>
          <h2
            id="highlights-heading"
            className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
          >
            Highlights &amp; things to do
          </h2>
        </div>

        {/* Popular Attractions */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {overview.popularAttractions.map((spot) => (
            <div
              key={spot.name}
              className="rounded-2xl border border-ucg-mist bg-card p-5 space-y-2"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-sage/25 px-2.5 py-0.5 text-[11px] font-semibold text-ucg-teal">
                <Landmark className="size-3" aria-hidden="true" />
                {spot.category}
              </span>
              <h3 className="font-heading text-lg font-bold text-ucg-teal pt-1">
                {spot.name}
              </h3>
              <p className="text-sm leading-relaxed text-ucg-charcoal/80">
                {spot.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Top Highlights, Main Experiences & Recommended Activities */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-3.5">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
              <CheckCircle2 className="size-4 text-ucg-teal" aria-hidden="true" />
              Top highlights
            </h3>
            <ul className="space-y-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ucg-charcoal/82"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-teal"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-3.5">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
              <Compass className="size-4 text-ucg-teal" aria-hidden="true" />
              Main experiences
            </h3>
            <ul className="space-y-2.5">
              {overview.experiences.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ucg-charcoal/82"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-sage"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-3.5">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
              <Footprints className="size-4 text-ucg-teal" aria-hidden="true" />
              Recommended activities
            </h3>
            <ul className="space-y-2.5">
              {overview.recommendedActivities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ucg-charcoal/82"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-champagne"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
