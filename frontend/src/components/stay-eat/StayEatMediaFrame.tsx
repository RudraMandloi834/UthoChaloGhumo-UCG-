import Image from "next/image";
import { BedDouble, ShieldCheck, UtensilsCrossed } from "lucide-react";
import type { StayEatMediaMetadata } from "@/types/stay-eat";

interface StayEatMediaFrameProps {
  media: StayEatMediaMetadata;
  kind: "stay" | "food";
  destinationName: string;
  sizes?: string;
}

export function StayEatMediaFrame({
  media,
  kind,
  destinationName,
  sizes = "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw",
}: StayEatMediaFrameProps) {
  if (media.verificationStatus === "verified-commons" && media.src) {
    return (
      <div className="relative size-full bg-ucg-mist">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102a28]/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  const Icon = kind === "stay" ? BedDouble : UtensilsCrossed;

  return (
    <div className="relative flex size-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE2] via-[#E8EBE5] to-[#DFDDD1] p-6 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl border border-[rgba(213,201,168,0.7)] bg-[#F6F3EB] text-ucg-teal shadow-xs">
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <p className="mt-3 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-ucg-teal/80">
        {destinationName} · {kind === "stay" ? "Stay Concept" : "Dining Concept"}
      </p>
      <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-ucg-charcoal/65">
        <ShieldCheck className="size-3 text-ucg-teal/75" aria-hidden="true" />
        Illustrative guide · Property photo not fabricated
      </p>
    </div>
  );
}
