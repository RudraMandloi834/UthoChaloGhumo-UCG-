import {
  AlertCircle,
  Calendar,
  Clock,
  Info,
  Lightbulb,
  Navigation,
  Train,
  Wallet,
} from "lucide-react";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface TravelInformationProps {
  destination: FullDestinationRecord;
}

export function TravelInformation({ destination }: TravelInformationProps) {
  const { travelInfo } = destination;

  return (
    <section
      aria-labelledby="travel-info-heading"
      className="py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              Planning Essentials
            </p>
            <h2
              id="travel-info-heading"
              className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
            >
              Travel information
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full border border-ucg-mist bg-card px-3 py-1 text-xs text-ucg-charcoal/75">
            <Info className="size-3.5 text-ucg-teal" aria-hidden="true" />
            Sample-curated estimates · Not live timings or pricing
          </span>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-ucg-mist bg-card p-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
              <Clock className="size-3.5 text-ucg-teal" aria-hidden="true" />
              Suggested duration
            </p>
            <p className="mt-2 font-heading text-lg font-bold text-ucg-teal">
              {destination.suggestedDurationLabel}
            </p>
            <p className="mt-1 text-xs text-ucg-charcoal/65">
              Approximate trip window
            </p>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
              <Navigation className="size-3.5 text-ucg-teal" aria-hidden="true" />
              Approx. distance
            </p>
            <p className="mt-2 font-heading text-lg font-bold text-ucg-teal">
              {destination.approxDistanceLabel}
            </p>
            <p className="mt-1 text-xs text-ucg-charcoal/65">
              From {destination.approxDistanceOrigin} (estimated)
            </p>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
              <Calendar className="size-3.5 text-ucg-teal" aria-hidden="true" />
              Typical best window
            </p>
            <p className="mt-2 font-heading text-base font-bold text-ucg-teal leading-snug">
              {destination.bestSeasonNote}
            </p>
            <p className="mt-1 text-xs text-ucg-charcoal/65">
              General seasonal guide
            </p>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
              <Wallet className="size-3.5 text-ucg-teal" aria-hidden="true" />
              Budget category
            </p>
            <p className="mt-2 font-heading text-lg font-bold text-ucg-teal">
              {destination.budgetLabel}
            </p>
            <p className="mt-1 text-xs text-ucg-charcoal/65">
              Indicative comfort tier
            </p>
          </div>
        </div>

        {/* Modes, Tips, Considerations */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-3.5">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
              <Train className="size-4 text-ucg-teal" aria-hidden="true" />
              Suitable travel modes
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-ucg-charcoal/82">
              {travelInfo.suitableModes.map((mode) => (
                <li key={mode} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-teal"
                  />
                  <span>{mode}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-3.5">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
              <Lightbulb className="size-4 text-ucg-teal" aria-hidden="true" />
              Practical travel tips
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-ucg-charcoal/82">
              {travelInfo.travelTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-sage"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-3.5">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
              <AlertCircle className="size-4 text-ucg-teal" aria-hidden="true" />
              Important considerations
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-ucg-charcoal/82">
              {travelInfo.importantConsiderations.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-champagne"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
