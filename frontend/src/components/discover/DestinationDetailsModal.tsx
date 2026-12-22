"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Footprints,
  MapPin,
  MinusCircle,
  Navigation,
  PlusCircle,
  Sparkles,
  TrainFront,
  Users,
  UtensilsCrossed,
  Wallet,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { getDestinationBySlug, getRelatedDestinations } from "@/data/destinations";
import { getTravelImage } from "@/data/images";
import { cn } from "@/lib/utils";

interface DestinationDetailsModalProps {
  slug: string | null;
  isSaved: (id: string) => boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onSelectSlug: (slug: string) => void;
}

export function DestinationDetailsModal({
  slug,
  isSaved,
  onClose,
  onToggleSave,
  onSelectSlug,
}: DestinationDetailsModalProps) {
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const destination = slug ? getDestinationBySlug(slug) ?? null : null;
  const image = destination ? getTravelImage(destination.imageKey) : null;
  const related = destination ? getRelatedDestinations(destination) : [];
  const saved = destination ? isSaved(destination.id) : false;

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [slug]);

  return (
    <Dialog open={Boolean(destination)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        aria-modal="true"
        className="h-[100dvh] w-full rounded-none border-0 sm:h-auto sm:max-h-[88vh] sm:w-[calc(100vw-2rem)] sm:max-w-[980px] sm:rounded-[26px] sm:border sm:border-[rgba(213,201,168,0.72)] sm:shadow-[0_28px_70px_-16px_rgba(16,42,40,0.38),0_12px_28px_-10px_rgba(23,59,56,0.18)]"
      >
        {destination && image && (
          <>
            {/* Scrollable Body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto overscroll-contain"
            >
              {/* Hero Header */}
              <div className="relative h-60 sm:h-76 w-full overflow-hidden bg-ucg-teal">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 980px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#102a28]/92 via-[#173b38]/48 to-[#102a28]/35"
                />

                {/* Top Floating Action Row */}
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-4 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-ucg-champagne/40 bg-ucg-teal-dark/75 px-3 py-1 text-xs font-semibold text-ucg-champagne backdrop-blur-sm">
                      {destination.categoryLabel}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ucg-teal-dark/65 px-3 py-1 text-xs text-ucg-ivory/90 backdrop-blur-sm">
                      <MapPin
                        className="size-3.5 text-ucg-champagne"
                        aria-hidden="true"
                      />
                      {destination.regionLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(destination.id)}
                      aria-pressed={saved}
                      className={cn(
                        "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-champagne",
                        saved
                          ? "border-ucg-champagne bg-ucg-champagne text-ucg-teal"
                          : "border-ucg-ivory/40 bg-ucg-teal-dark/75 text-ucg-ivory hover:bg-ucg-teal-dark"
                      )}
                    >
                      <Bookmark
                        className={cn("size-3.5", saved && "fill-current")}
                        aria-hidden="true"
                      />
                      <span>{saved ? "Saved" : "Save"}</span>
                    </button>

                    <DialogClose
                      render={
                        <button
                          type="button"
                          aria-label="Close destination details"
                          className="inline-flex size-9 items-center justify-center rounded-full border border-ucg-ivory/40 bg-ucg-teal-dark/80 text-ucg-ivory transition-colors hover:bg-ucg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-champagne"
                        />
                      }
                    >
                      <X className="size-4" aria-hidden="true" />
                    </DialogClose>
                  </div>
                </div>

                {/* Title & Intro Overlay */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 text-ucg-ivory">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ucg-champagne/95">
                    {destination.state} · Sample Destination Guide
                  </p>
                  <DialogTitle className="mt-1 font-heading text-2xl sm:text-4xl font-bold tracking-tight text-ucg-ivory">
                    {destination.name}
                  </DialogTitle>
                  <DialogDescription className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-ucg-ivory/90 line-clamp-2 sm:line-clamp-none">
                    {destination.heroIntro}
                  </DialogDescription>
                </div>
              </div>

              {/* Main Content Container */}
              <div className="p-5 sm:p-7 space-y-8">
                {/* Quick Travel Information Cards */}
                <section aria-label="Quick travel information" className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.15em] text-ucg-teal/80">
                      Quick Travel Information
                    </h3>
                    <span className="text-[11px] text-ucg-charcoal/65">
                      Illustrative sample guides · Not live timings or pricing
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                        <Navigation
                          className="size-3.5 text-ucg-teal"
                          aria-hidden="true"
                        />
                        Approx. Distance
                      </p>
                      <p className="mt-1 text-sm font-bold text-ucg-teal">
                        {destination.approxDistanceLabel}
                      </p>
                    </div>

                    <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                        <Clock
                          className="size-3.5 text-ucg-teal"
                          aria-hidden="true"
                        />
                        Suggested Stay
                      </p>
                      <p className="mt-1 text-sm font-bold text-ucg-teal">
                        {destination.suggestedDurationLabel}
                      </p>
                    </div>

                    <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                        <Wallet
                          className="size-3.5 text-ucg-teal"
                          aria-hidden="true"
                        />
                        Indicative Budget
                      </p>
                      <p className="mt-1 text-sm font-bold text-ucg-teal">
                        {destination.budgetLabel}
                      </p>
                    </div>

                    <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                        <Calendar
                          className="size-3.5 text-ucg-teal"
                          aria-hidden="true"
                        />
                        Best Window
                      </p>
                      <p className="mt-1 text-xs font-semibold text-ucg-teal leading-snug">
                        {destination.bestSeasonNote}
                      </p>
                    </div>
                  </div>

                  {/* Suitable Travel Modes */}
                  <div className="rounded-xl border border-ucg-mist bg-card p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-teal">
                      <TrainFront className="size-3.5" aria-hidden="true" />
                      Suitable travel modes
                    </p>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs sm:text-sm text-ucg-charcoal/82">
                      {destination.travelInfo.suitableModes.map((mode) => (
                        <li key={mode} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ucg-teal"
                          />
                          <span>{mode}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* Destination Experience: About & What Makes It Special */}
                <section aria-label="Destination overview" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-2.5">
                    <h3 className="font-heading text-xl font-bold text-ucg-teal">
                      About {destination.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-ucg-charcoal/85">
                      {destination.overview.about}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl border border-[rgba(213,201,168,0.65)] bg-card p-4.5 space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-teal">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      What makes it special
                    </p>
                    <p className="text-sm leading-relaxed text-ucg-charcoal/85">
                      {destination.overview.whatMakesSpecial}
                    </p>
                  </div>
                </section>

                {/* Highlights, Experiences & Activities */}
                <section
                  aria-label="Highlights and activities"
                  className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  <div className="rounded-2xl border border-ucg-mist bg-card p-5 space-y-3">
                    <h4 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Top Highlights
                    </h4>
                    <ul className="space-y-2 text-sm text-ucg-charcoal/82">
                      {destination.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-teal"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-ucg-mist bg-card p-5 space-y-3">
                    <h4 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
                      <Footprints className="size-4" aria-hidden="true" />
                      Experiences &amp; Activities
                    </h4>
                    <ul className="space-y-2 text-sm text-ucg-charcoal/82">
                      {destination.overview.recommendedActivities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-sage"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* Pros & Cons */}
                <section
                  aria-label="Pros and cons"
                  className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  <div className="rounded-2xl border border-ucg-sage/60 bg-card p-5 space-y-2.5">
                    <h4 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
                      <PlusCircle className="size-4" aria-hidden="true" />
                      Pros
                    </h4>
                    <ul className="space-y-2 text-sm text-ucg-charcoal/85">
                      {destination.prosCons.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-teal"
                          />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[rgba(213,201,168,0.75)] bg-card p-5 space-y-2.5">
                    <h4 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-charcoal">
                      <MinusCircle className="size-4" aria-hidden="true" />
                      Cons &amp; Things to Keep in Mind
                    </h4>
                    <ul className="space-y-2 text-sm text-ucg-charcoal/85">
                      {destination.prosCons.cons.map((con) => (
                        <li key={con} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-ucg-champagne"
                          />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* Suitable Traveller Types & Who Should Visit / Think Twice */}
                <section
                  aria-label="Traveller fit"
                  className="rounded-2xl border border-ucg-mist bg-card p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
                      <Users className="size-4" aria-hidden="true" />
                      Who should visit?
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {destination.suitableTravelTypes.map((type) => (
                        <span
                          key={type}
                          className="rounded-full border border-ucg-sage/70 bg-ucg-ivory px-2.5 py-0.5 text-xs font-semibold text-ucg-teal"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ucg-teal">
                        Who will enjoy it
                      </p>
                      {destination.travellerFit.greatFor.map((item) => (
                        <div key={item.profile} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ucg-teal text-ucg-ivory">
                            <Check className="size-3" aria-hidden="true" />
                          </span>
                          <div className="text-xs sm:text-sm">
                            <p className="font-semibold text-ucg-teal">
                              {item.profile}
                            </p>
                            <p className="text-ucg-charcoal/80">{item.reason}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75">
                        Who should think twice
                      </p>
                      {destination.travellerFit.lessIdealFor.map((item) => (
                        <div key={item.profile} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ucg-mist text-ucg-charcoal">
                            <X className="size-3" aria-hidden="true" />
                          </span>
                          <div className="text-xs sm:text-sm">
                            <p className="font-semibold text-ucg-charcoal">
                              {item.profile}
                            </p>
                            <p className="text-ucg-charcoal/78">{item.reason}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Stay, Food & Nearby Places */}
                <section
                  aria-label="Stay, food and nearby places"
                  className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  <div className="rounded-2xl border border-ucg-mist bg-card p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
                        <BedDouble className="size-4" aria-hidden="true" />
                        Stay Concepts
                      </h4>
                      <span className="text-[11px] text-ucg-charcoal/60">
                        Sample preview
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {destination.stayPreview.map((stay) => (
                        <div
                          key={stay.id}
                          className="rounded-xl border border-ucg-mist bg-ucg-ivory/70 p-3"
                        >
                          <p className="text-xs font-semibold text-ucg-teal">
                            {stay.name}
                          </p>
                          <p className="text-[11px] text-ucg-charcoal/65">
                            {stay.stayType} · {stay.location}
                          </p>
                          <p className="mt-1 text-xs text-ucg-charcoal/80">
                            {stay.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-ucg-mist bg-card p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
                        <UtensilsCrossed className="size-4" aria-hidden="true" />
                        Local Food Ideas
                      </h4>
                      <span className="text-[11px] text-ucg-charcoal/60">
                        Sample preview
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {destination.eatPreview.map((eat) => (
                        <div
                          key={eat.id}
                          className="rounded-xl border border-ucg-mist bg-ucg-ivory/70 p-3"
                        >
                          <p className="text-xs font-semibold text-ucg-teal">
                            {eat.name}
                          </p>
                          <p className="text-[11px] text-ucg-charcoal/65">
                            {eat.cuisine} · Try: {eat.specialty}
                          </p>
                          <p className="mt-1 text-xs text-ucg-charcoal/80">
                            {eat.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Nearby Attractions */}
                {destination.nearbyAttractions.length > 0 && (
                  <section aria-label="Nearby attractions" className="space-y-3">
                    <h4 className="font-heading text-base font-bold text-ucg-teal">
                      Nearby Places to Combine
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {destination.nearbyAttractions.map((spot) => (
                        <div
                          key={spot.name}
                          className="rounded-xl border border-ucg-mist bg-card p-3.5 space-y-1"
                        >
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-ucg-teal/80">
                            {spot.category}
                          </span>
                          <p className="font-heading text-sm font-bold text-ucg-teal">
                            {spot.name}
                          </p>
                          <p className="text-xs leading-relaxed text-ucg-charcoal/80">
                            {spot.description}
                          </p>
                          {spot.approxDistance && (
                            <p className="pt-1 text-[11px] font-medium text-ucg-charcoal/65">
                              {spot.approxDistance}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Related Destinations */}
                {related.length > 0 && (
                  <section aria-label="Related destinations" className="space-y-3">
                    <h4 className="font-heading text-base font-bold text-ucg-teal">
                      Related Escapes You Might Like
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {related.map((rel) => {
                        const relImg = getTravelImage(rel.imageKey);
                        return (
                          <button
                            key={rel.slug}
                            type="button"
                            onClick={() => onSelectSlug(rel.slug)}
                            className="group flex items-center gap-3 rounded-xl border border-ucg-mist bg-card p-2.5 text-left transition-colors hover:border-ucg-sage hover:bg-ucg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
                          >
                            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-ucg-mist">
                              <Image
                                src={relImg.src}
                                alt={relImg.alt}
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-heading text-sm font-bold text-ucg-teal group-hover:underline">
                                {rel.name}
                              </p>
                              <p className="truncate text-[11px] text-ucg-charcoal/70">
                                {rel.state} · {rel.suggestedDurationLabel}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Attribution */}
                <p className="text-[11px] text-ucg-charcoal/60">
                  Photo credit: {destination.imageSource} · License:{" "}
                  {destination.imageLicense}
                </p>
              </div>
            </div>

            {/* Sticky Footer Actions */}
            <div className="border-t border-[rgba(213,201,168,0.65)] bg-[#F6F3EB]/98 px-5 py-3.5 sm:px-7 sm:py-4 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:pb-4">
              <Link
                href={`/discover/${destination.slug}`}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-ucg-teal/25 bg-card px-5 text-sm font-semibold text-ucg-teal transition-colors hover:bg-ucg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
              >
                <Compass className="size-4" aria-hidden="true" />
                <span>Explore Full Guide</span>
              </Link>

              <Link
                href={`/plan-trip?destination=${destination.slug}`}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ucg-teal px-6 text-sm font-semibold text-ucg-ivory shadow-sm transition-colors hover:bg-ucg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal"
              >
                <span>Plan This Trip</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
