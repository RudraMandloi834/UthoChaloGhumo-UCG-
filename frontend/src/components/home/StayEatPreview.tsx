import Image from "next/image";
import { BedDouble, UtensilsCrossed } from "lucide-react";
import { STAY_EAT_ITEMS, STAY_EAT_SECTION } from "@/data/homepage";
import { getTravelImage } from "@/data/images";

export function StayEatPreview() {
  return (
    <section
      id="stay-eat"
      aria-labelledby="stay-eat-heading"
      className="py-12 sm:py-16 border-t border-ucg-mist/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            {STAY_EAT_SECTION.eyebrow}
          </p>
          <h2
            id="stay-eat-heading"
            className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ucg-teal"
          >
            {STAY_EAT_SECTION.heading}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-ucg-charcoal/80">
            {STAY_EAT_SECTION.supportingText}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAY_EAT_ITEMS.map((item) => {
            const image = getTravelImage(item.imageKey);
            const isStay = item.kind === "Stay";

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-ucg-mist bg-card transition-all duration-200 hover:border-ucg-sage hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ucg-mist">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ucg-ivory/94 px-2.5 py-1 text-[11px] font-semibold text-ucg-teal backdrop-blur-sm">
                    {isStay ? (
                      <BedDouble className="size-3.5" aria-hidden="true" />
                    ) : (
                      <UtensilsCrossed className="size-3.5" aria-hidden="true" />
                    )}
                    {item.kind}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/60">
                      {item.tag}
                    </p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-ucg-teal leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ucg-charcoal/80">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-4 pt-3 border-t border-ucg-mist text-xs font-medium text-ucg-charcoal/65">
                    {item.location}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
