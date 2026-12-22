"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TRIP_PLANNER_BANNER } from "@/data/homepage";

export function TripPlannerBanner() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      id="plan-trip"
      aria-labelledby="planner-heading"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ucg-teal text-ucg-ivory p-7 sm:p-11 lg:p-14 shadow-sm">
          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-ucg-champagne/35 bg-ucg-ivory/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-ucg-champagne">
                <Route className="size-3.5" aria-hidden="true" />
                {TRIP_PLANNER_BANNER.eyebrow}
              </span>

              <h2
                id="planner-heading"
                className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-ucg-ivory leading-[1.14]"
              >
                {TRIP_PLANNER_BANNER.heading}
              </h2>

              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-ucg-ivory/82">
                {TRIP_PLANNER_BANNER.supportingCopy}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  onClick={() => setPreviewOpen((prev) => !prev)}
                  className="h-12 rounded-xl bg-ucg-champagne px-6 text-sm sm:text-base font-semibold text-ucg-teal hover:bg-ucg-ivory transition-colors gap-2"
                >
                  <span>{TRIP_PLANNER_BANNER.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <span className="text-xs sm:text-sm text-ucg-ivory/70">
                  Interactive planner preview · Full builder arriving in Phase 2
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-ucg-ivory/15 bg-ucg-teal-dark/65 p-5 sm:p-6 space-y-4">
                <p className="font-heading text-sm font-semibold uppercase tracking-wider text-ucg-champagne">
                  How UCG keeps it simple
                </p>
                <ul className="space-y-3">
                  {TRIP_PLANNER_BANNER.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ucg-ivory/90"
                    >
                      <CheckCircle2
                        className="size-4 shrink-0 text-ucg-sage mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {previewOpen && (
                  <div
                    role="status"
                    className="mt-4 rounded-xl border border-ucg-champagne/35 bg-ucg-ivory/10 p-4 text-xs sm:text-sm text-ucg-ivory/95 space-y-1.5"
                  >
                    <p className="font-semibold text-ucg-champagne">
                      Planner Workflow Preview (Phase 2)
                    </p>
                    <p className="leading-relaxed text-ucg-ivory/85">
                      1. Pick your starting city &amp; days off → 2. Choose your
                      travel mood &amp; comfort budget → 3. Get a day-by-day
                      flow with realistic drive windows, stays and food stops.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
