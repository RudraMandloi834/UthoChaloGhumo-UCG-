import { Check, Users, X } from "lucide-react";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface SuitableTravellersProps {
  destination: FullDestinationRecord;
}

export function SuitableTravellers({ destination }: SuitableTravellersProps) {
  const { travellerFit, suitableTravelTypes } = destination;

  return (
    <section
      aria-labelledby="traveller-fit-heading"
      className="py-10 sm:py-12 bg-ucg-mist/35 border-y border-ucg-mist"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              Traveller Fit
            </p>
            <h2
              id="traveller-fit-heading"
              className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
            >
              Is this place your kind of escape?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ucg-charcoal/70 mr-1">
              <Users className="size-3.5 text-ucg-teal" aria-hidden="true" />
              Best suited for:
            </span>
            {suitableTravelTypes.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ucg-sage/70 bg-card px-3 py-1 text-xs font-semibold text-ucg-teal"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-4">
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-ucg-teal">
              Great match for
            </h3>
            <div className="space-y-4">
              {travellerFit.greatFor.map((item) => (
                <div key={item.profile} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ucg-teal text-ucg-ivory">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-ucg-teal">
                      {item.profile}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ucg-charcoal/80">
                      {item.reason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-ucg-mist bg-card p-6 space-y-4">
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-ucg-charcoal/80">
              Think twice if
            </h3>
            <div className="space-y-4">
              {travellerFit.lessIdealFor.map((item) => (
                <div key={item.profile} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ucg-mist text-ucg-charcoal">
                    <X className="size-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-ucg-charcoal">
                      {item.profile}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ucg-charcoal/78">
                      {item.reason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
