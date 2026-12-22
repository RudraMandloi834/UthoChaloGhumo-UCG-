"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  ChevronRight,
  Compass,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTravelImage } from "@/data/images";
import type { FullDestinationRecord } from "@/types/destination-detail";
import { cn } from "@/lib/utils";

interface DestinationHeroProps {
  destination: FullDestinationRecord;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export function DestinationHero({
  destination,
  isSaved,
  onToggleSave,
}: DestinationHeroProps) {
  const image = getTravelImage(destination.imageKey);

  return (
    <section
      aria-labelledby="destination-hero-title"
      className="pt-4 sm:pt-6 pb-10 sm:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ucg-charcoal/70"
        >
          <Link
            href="/"
            className="hover:text-ucg-teal transition-colors focus-visible:outline-none focus-visible:underline"
          >
            Home
          </Link>
          <ChevronRight className="size-3.5 text-ucg-charcoal/45" aria-hidden="true" />
          <Link
            href="/discover"
            className="hover:text-ucg-teal transition-colors focus-visible:outline-none focus-visible:underline"
          >
            Discover
          </Link>
          <ChevronRight className="size-3.5 text-ucg-charcoal/45" aria-hidden="true" />
          <span className="font-medium text-ucg-teal" aria-current="page">
            {destination.name}
          </span>
        </nav>

        {/* Immersive Hero Frame */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-ucg-teal shadow-sm">
          <div className="relative min-h-[460px] sm:min-h-[520px] flex flex-col justify-between p-6 sm:p-10 lg:p-14">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#102a28]/90 via-[#173b38]/70 to-[#173b38]/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#102a28]/82 via-transparent to-[#102a28]/30"
            />

            {/* Top badges & Save button */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-ucg-champagne/40 bg-ucg-teal-dark/75 px-3.5 py-1 text-xs font-semibold text-ucg-champagne backdrop-blur-sm">
                  {destination.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-teal-dark/65 px-3 py-1 text-xs text-ucg-ivory/90 backdrop-blur-sm">
                  <MapPin
                    className="size-3.5 text-ucg-champagne"
                    aria-hidden="true"
                  />
                  {destination.regionLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(destination.id)}
                aria-pressed={isSaved}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-champagne",
                  isSaved
                    ? "border-ucg-champagne bg-ucg-champagne text-ucg-teal shadow-sm"
                    : "border-ucg-ivory/40 bg-ucg-teal-dark/75 text-ucg-ivory hover:bg-ucg-teal-dark"
                )}
              >
                <Bookmark
                  className={cn("size-4", isSaved && "fill-current")}
                  aria-hidden="true"
                />
                <span>{isSaved ? "Saved Escape" : "Save Destination"}</span>
              </button>
            </div>

            {/* Destination Title & CTAs */}
            <div className="relative z-10 max-w-3xl pt-12 sm:pt-16">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-champagne/90">
                {destination.state} · Sample Destination Guide
              </p>
              <h1
                id="destination-hero-title"
                className="mt-2 font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-ucg-ivory leading-[1.08]"
              >
                {destination.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-ucg-ivory/90">
                {destination.heroIntro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/plan-trip?destination=${destination.slug}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ucg-champagne px-5 text-sm font-semibold text-ucg-teal transition-colors hover:bg-ucg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-ivory"
                >
                  <span>Plan a Trip</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>

                <Button
                  variant="outline"
                  render={<Link href="/discover" />}
                  className="h-11 rounded-xl border-ucg-ivory/35 bg-ucg-teal-dark/65 px-5 text-sm font-medium text-ucg-ivory hover:bg-ucg-ivory/15 hover:text-ucg-ivory gap-2 backdrop-blur-sm"
                >
                  <Compass className="size-4" aria-hidden="true" />
                  <span>Explore More Places</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-right text-[11px] text-ucg-charcoal/60">
          Photo: {destination.imageSource} · License: {destination.imageLicense}
        </p>
      </div>
    </section>
  );
}
