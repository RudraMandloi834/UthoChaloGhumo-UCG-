import { Sparkles } from "lucide-react";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface DestinationOverviewProps {
  destination: FullDestinationRecord;
}

export function DestinationOverview({ destination }: DestinationOverviewProps) {
  return (
    <section
      aria-labelledby="overview-heading"
      className="py-10 sm:py-12 border-t border-ucg-mist/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              Destination Overview
            </p>
            <h2
              id="overview-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
            >
              About {destination.name}
            </h2>
            <p className="text-base leading-relaxed text-ucg-charcoal/85">
              {destination.overview.about}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[rgba(213,201,168,0.6)] bg-card p-6 shadow-xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-teal">
                <Sparkles className="size-3.5 text-ucg-teal" aria-hidden="true" />
                What makes it special
              </span>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ucg-charcoal/85">
                {destination.overview.whatMakesSpecial}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
