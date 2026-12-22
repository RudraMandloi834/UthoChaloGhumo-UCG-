import { Compass, ShieldCheck, Utensils, Wallet } from "lucide-react";
import { WHY_UCG_BENEFITS, WHY_UCG_SECTION } from "@/data/homepage";
import type { WhyUcgBenefit } from "@/types/homepage";

const BENEFIT_ICONS: Record<WhyUcgBenefit["iconName"], typeof Compass> = {
  compass: Compass,
  wallet: Wallet,
  utensils: Utensils,
  shield: ShieldCheck,
};

export function WhyUCG() {
  return (
    <section
      id="why-ucg"
      aria-labelledby="why-ucg-heading"
      className="py-12 sm:py-16 bg-ucg-mist/35 border-t border-ucg-mist"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            {WHY_UCG_SECTION.eyebrow}
          </p>
          <h2
            id="why-ucg-heading"
            className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ucg-teal"
          >
            {WHY_UCG_SECTION.heading}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-ucg-charcoal/80">
            {WHY_UCG_SECTION.supportingCopy}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_UCG_BENEFITS.map((benefit) => {
            const Icon = BENEFIT_ICONS[benefit.iconName];
            return (
              <div
                key={benefit.id}
                className="rounded-2xl border border-ucg-mist bg-card p-6 transition-colors hover:border-ucg-sage"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-ucg-teal/8 text-ucg-teal">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-ucg-teal leading-snug">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ucg-charcoal/78">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
