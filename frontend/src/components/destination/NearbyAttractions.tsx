import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { getTravelImage } from "@/data/images";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface NearbyAttractionsProps {
  destination: FullDestinationRecord;
}

export function NearbyAttractions({ destination }: NearbyAttractionsProps) {
  if (destination.nearbyAttractions.length === 0) return null;

  return (
    <section
      aria-labelledby="nearby-heading"
      className="py-10 sm:py-12 border-t border-ucg-mist/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            Around {destination.name}
          </p>
          <h2
            id="nearby-heading"
            className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ucg-teal"
          >
            Nearby places worth combining
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {destination.nearbyAttractions.map((spot) => {
            const verifiedImg = spot.imageKey
              ? getTravelImage(spot.imageKey)
              : null;

            return (
              <article
                key={spot.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-ucg-mist bg-card"
              >
                {verifiedImg && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-ucg-mist">
                    <Image
                      src={verifiedImg.src}
                      alt={verifiedImg.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-mist px-2.5 py-0.5 text-[11px] font-semibold text-ucg-teal">
                      <MapPin className="size-3" aria-hidden="true" />
                      {spot.category}
                    </span>
                    <h3 className="mt-2.5 font-heading text-lg font-bold text-ucg-teal">
                      {spot.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ucg-charcoal/80">
                      {spot.description}
                    </p>
                  </div>

                  {spot.approxDistance && (
                    <p className="pt-3 border-t border-ucg-mist inline-flex items-center gap-1.5 text-xs font-medium text-ucg-charcoal/70">
                      <Navigation
                        className="size-3.5 text-ucg-teal/80"
                        aria-hidden="true"
                      />
                      {spot.approxDistance}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
