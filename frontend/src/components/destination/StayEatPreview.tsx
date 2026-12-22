import Link from "next/link";
import { ArrowRight, BedDouble, MapPin, UtensilsCrossed } from "lucide-react";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface StayEatPreviewProps {
  destination: FullDestinationRecord;
}

export function StayEatPreview({ destination }: StayEatPreviewProps) {

  return (
    <section
      aria-labelledby="detail-stay-eat-heading"
      className="py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              Stay &amp; Eat Discovery
            </p>
            <h2
              id="detail-stay-eat-heading"
              className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
            >
              Where to stay &amp; what to eat in {destination.name}
            </h2>
          </div>
          <p className="text-xs text-ucg-charcoal/70">
            Sample discovery categories · Verified partner listings arrive in
            upcoming phases
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Stay Column */}
          <div className="rounded-2xl border border-ucg-mist bg-card p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-ucg-teal">
                  <BedDouble className="size-5 text-ucg-teal" aria-hidden="true" />
                  Stay Ideas
                </h3>
                <span className="rounded-full bg-ucg-mist px-2.5 py-0.5 text-[11px] font-medium text-ucg-teal">
                  Sample preview
                </span>
              </div>

              <div className="space-y-3.5">
                {destination.stayPreview.map((stay) => (
                  <div
                    key={stay.id}
                    className="rounded-xl border border-ucg-mist bg-ucg-ivory/65 p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ucg-teal/80">
                        {stay.stayType}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-ucg-charcoal/70">
                        <MapPin className="size-3 text-ucg-teal" aria-hidden="true" />
                        {stay.location}
                      </span>
                    </div>
                    <p className="font-heading text-base font-bold text-ucg-teal">
                      {stay.name}
                    </p>
                    <p className="text-sm leading-relaxed text-ucg-charcoal/80">
                      {stay.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={`/stay-eat/${destination.slug}?tab=stays`}
                className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-ucg-teal/25 bg-ucg-ivory text-sm font-semibold text-ucg-teal hover:bg-ucg-teal hover:text-ucg-ivory gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
              >
                <span>Explore Stays</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Eat Column */}
          <div className="rounded-2xl border border-ucg-mist bg-card p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-ucg-teal">
                  <UtensilsCrossed
                    className="size-5 text-ucg-teal"
                    aria-hidden="true"
                  />
                  Eat &amp; Local Flavours
                </h3>
                <span className="rounded-full bg-ucg-mist px-2.5 py-0.5 text-[11px] font-medium text-ucg-teal">
                  Sample preview
                </span>
              </div>

              <div className="space-y-3.5">
                {destination.eatPreview.map((eat) => (
                  <div
                    key={eat.id}
                    className="rounded-xl border border-ucg-mist bg-ucg-ivory/65 p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ucg-teal/80">
                        {eat.cuisine}
                      </span>
                      <span className="text-xs font-medium text-ucg-charcoal/70">
                        Try: {eat.specialty}
                      </span>
                    </div>
                    <p className="font-heading text-base font-bold text-ucg-teal">
                      {eat.name}
                    </p>
                    <p className="text-sm leading-relaxed text-ucg-charcoal/80">
                      {eat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={`/stay-eat/${destination.slug}?tab=food`}
                className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-ucg-teal/25 bg-ucg-ivory text-sm font-semibold text-ucg-teal hover:bg-ucg-teal hover:text-ucg-ivory gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
              >
                <span>Explore Food</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
