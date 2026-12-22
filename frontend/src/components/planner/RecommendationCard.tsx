"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTravelImage } from "@/data/images";
import type { DestinationRecommendation } from "@/types/trip-planner";
import { cn } from "@/lib/utils";

interface RecommendationCardProps {
  recommendation: DestinationRecommendation;
  isSelected: boolean;
  isSaved: boolean;
  onSelect: (slug: string) => void;
  onToggleSave: (id: string) => void;
}

export function RecommendationCard({
  recommendation,
  isSelected,
  isSaved,
  onSelect,
  onToggleSave,
}: RecommendationCardProps) {
  const { destination, score, reasons, cautions } = recommendation;
  const image = getTravelImage(destination.imageKey);

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-200",
        isSelected
          ? "border-ucg-teal ring-2 ring-ucg-teal shadow-md"
          : "border-ucg-mist hover:border-ucg-sage hover:shadow-md"
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ucg-mist">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102a28]/60 via-transparent to-transparent"
        />

        <span className="absolute top-3 left-3 rounded-full bg-ucg-champagne px-3 py-1 text-xs font-bold text-ucg-teal shadow-xs">
          {score}% rule-based match
        </span>

        <button
          type="button"
          onClick={() => onToggleSave(destination.id)}
          aria-pressed={isSaved}
          aria-label={
            isSaved ? `Remove ${destination.name} bookmark` : `Bookmark ${destination.name}`
          }
          className={cn(
            "absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors",
            isSaved
              ? "border-ucg-champagne bg-ucg-teal text-ucg-champagne"
              : "border-ucg-ivory/40 bg-ucg-ivory/92 text-ucg-teal hover:bg-ucg-ivory"
          )}
        >
          <Bookmark
            className={cn("size-4", isSaved && "fill-current")}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-ucg-charcoal/70">
              <span className="inline-flex items-center gap-1 font-medium">
                <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
                {destination.state}
              </span>
              <span>{destination.categoryLabel}</span>
            </div>
            <h3 className="mt-1 font-heading text-xl font-bold text-ucg-teal">
              {destination.name}
            </h3>
          </div>

          {/* Explanation */}
          <div className="rounded-xl border border-ucg-mist bg-ucg-ivory/75 p-3.5 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ucg-teal">
              Picked for your travel vibe
            </p>
            <ul className="space-y-1.5">
              {reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2 text-xs leading-snug text-ucg-charcoal/85"
                >
                  <CheckCircle2
                    className="size-3.5 shrink-0 text-ucg-teal mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{reason}</span>
                </li>
              ))}
              {cautions.map((caution) => (
                <li
                  key={caution}
                  className="flex items-start gap-2 text-xs leading-snug text-ucg-charcoal/70"
                >
                  <AlertTriangle
                    className="size-3.5 shrink-0 text-ucg-charcoal/60 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{caution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-ucg-mist">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ucg-charcoal/75">
            <span className="inline-flex items-center gap-1">
              <Navigation className="size-3.5 text-ucg-teal" aria-hidden="true" />
              {destination.approxDistanceLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-ucg-mist px-2.5 py-0.5 font-medium text-ucg-teal">
              <Clock className="size-3" aria-hidden="true" />
              {destination.suggestedDurationLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              onClick={() => onSelect(destination.slug)}
              className="h-10 flex-1 rounded-xl bg-ucg-teal text-xs font-semibold text-ucg-ivory hover:bg-ucg-teal-dark gap-1.5"
            >
              <span>{isSelected ? "Selected Plan" : "Build Trip Plan"}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Button>
            <Link
              href={`/discover/${destination.slug}`}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-ucg-mist bg-ucg-ivory px-3 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors"
            >
              Guide
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
