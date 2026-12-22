import Image from "next/image";
import { CalendarRange, MapPin } from "lucide-react";
import { WEEKEND_ESCAPES, WEEKEND_SECTION } from "@/data/homepage";
import { getTravelImage } from "@/data/images";

export function WeekendEscapes() {
  const [featured, ...secondary] = WEEKEND_ESCAPES;
  const featuredImage = getTravelImage(featured.imageKey);

  return (
    <section
      aria-labelledby="weekend-heading"
      className="py-12 sm:py-16 bg-ucg-mist/45 border-y border-ucg-mist"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              {WEEKEND_SECTION.eyebrow}
            </p>
            <h2
              id="weekend-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ucg-teal"
            >
              {WEEKEND_SECTION.heading}
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-ucg-charcoal/80">
              {WEEKEND_SECTION.supportingCopy}
            </p>
          </div>
          <p className="text-sm font-medium text-ucg-teal/85">
            {WEEKEND_SECTION.helperNote}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Weekend Escape */}
          <article className="group relative lg:col-span-7 overflow-hidden rounded-2xl border border-ucg-mist bg-card flex flex-col justify-end min-h-[340px] sm:min-h-[420px]">
            <Image
              src={featuredImage.src}
              alt={featuredImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#102a28]/88 via-[#173b38]/35 to-transparent"
            />
            <div className="relative z-10 p-6 sm:p-8 text-ucg-ivory">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-champagne/95 px-3 py-1 text-xs font-semibold text-ucg-teal">
                <CalendarRange className="size-3.5" aria-hidden="true" />
                {featured.windowLabel}
              </span>
              <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-ucg-ivory">
                {featured.title}
              </h3>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm text-ucg-champagne/95">
                <MapPin className="size-3.5" aria-hidden="true" />
                {featured.region}
              </p>
              <p className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-ucg-ivory/88">
                {featured.summary}
              </p>
            </div>
          </article>

          {/* Stacked Short-Trip Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {secondary.map((item) => {
              const img = getTravelImage(item.imageKey);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col sm:flex-col lg:flex-row overflow-hidden rounded-2xl border border-ucg-mist bg-card transition-all duration-200 hover:border-ucg-sage hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:w-48 shrink-0 overflow-hidden bg-ucg-mist">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 220px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-5">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-ucg-sage/25 px-2.5 py-0.5 text-[11px] font-semibold text-ucg-teal">
                      {item.windowLabel}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-bold text-ucg-teal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-ucg-charcoal/70">
                      {item.region}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ucg-charcoal/80">
                      {item.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
