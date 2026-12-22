import { MinusCircle, PlusCircle } from "lucide-react";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface ProsConsSectionProps {
  destination: FullDestinationRecord;
}

export function ProsConsSection({ destination }: ProsConsSectionProps) {
  const { pros, cons } = destination.prosCons;

  return (
    <section
      aria-labelledby="pros-cons-heading"
      className="py-10 sm:py-12 border-t border-ucg-mist/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            Balanced Perspective
          </p>
          <h2
            id="pros-cons-heading"
            className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
          >
            What to love &amp; what to keep in mind
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-ucg-sage/60 bg-card p-6 space-y-4">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-ucg-teal">
              <PlusCircle className="size-5 text-ucg-teal" aria-hidden="true" />
              Why travellers love {destination.name}
            </h3>
            <ul className="space-y-3">
              {pros.map((pro) => (
                <li
                  key={pro}
                  className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-ucg-charcoal/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-teal"
                  />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[rgba(213,201,168,0.75)] bg-card p-6 space-y-4">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-ucg-charcoal">
              <MinusCircle
                className="size-5 text-ucg-charcoal/75"
                aria-hidden="true"
              />
              Trade-offs &amp; limitations
            </h3>
            <ul className="space-y-3">
              {cons.map((con) => (
                <li
                  key={con}
                  className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-ucg-charcoal/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-champagne"
                  />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
