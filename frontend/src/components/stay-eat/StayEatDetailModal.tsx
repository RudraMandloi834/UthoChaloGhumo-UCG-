"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  ExternalLink,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { StayEatMediaFrame } from "@/components/stay-eat/StayEatMediaFrame";
import type { FoodOption, StayOption } from "@/types/stay-eat";
import { cn } from "@/lib/utils";

type ActiveStayEatItem =
  | { kind: "stay"; item: StayOption }
  | { kind: "food"; item: FoodOption }
  | null;

interface StayEatDetailModalProps {
  active: ActiveStayEatItem;
  isSaved: (id: string) => boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
}

export function StayEatDetailModal({
  active,
  isSaved,
  onClose,
  onToggleSave,
}: StayEatDetailModalProps) {
  const item = active?.item ?? null;
  const saved = item ? isSaved(item.id) : false;

  return (
    <Dialog open={Boolean(active)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        aria-modal="true"
        className="h-[100dvh] w-full rounded-none border-0 sm:h-auto sm:max-h-[88vh] sm:w-[calc(100vw-2rem)] sm:max-w-[740px] sm:rounded-[26px] sm:border sm:border-[rgba(213,201,168,0.72)] sm:shadow-[0_28px_70px_-16px_rgba(16,42,40,0.38)]"
      >
        {active && item && (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="relative h-56 sm:h-68 w-full overflow-hidden">
                <StayEatMediaFrame
                  media={item.media}
                  kind={active.kind}
                  destinationName={item.destinationName}
                  sizes="(max-width: 640px) 100vw, 740px"
                />

                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-4 sm:p-5">
                  <span className="rounded-full bg-ucg-ivory/95 px-3 py-1 text-xs font-semibold text-ucg-teal shadow-xs">
                    {item.category}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-pressed={saved}
                      className={cn(
                        "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold backdrop-blur-sm transition-colors",
                        saved
                          ? "border-ucg-champagne bg-ucg-champagne text-ucg-teal"
                          : "border-ucg-ivory/50 bg-ucg-teal-dark/75 text-ucg-ivory hover:bg-ucg-teal-dark"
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
                          aria-label="Close details"
                          className="inline-flex size-9 items-center justify-center rounded-full border border-ucg-ivory/50 bg-ucg-teal-dark/80 text-ucg-ivory hover:bg-ucg-teal-dark"
                        />
                      }
                    >
                      <X className="size-4" aria-hidden="true" />
                    </DialogClose>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7 space-y-5">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ucg-charcoal/75">
                    <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
                    {item.destinationName}, {item.state} · {item.locality}
                  </p>
                  <DialogTitle className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-ucg-teal">
                    {item.name}
                  </DialogTitle>
                  <DialogDescription className="mt-2 text-sm sm:text-base leading-relaxed text-ucg-charcoal/85">
                    {item.description}
                  </DialogDescription>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                      Indicative Tier
                    </p>
                    <p className="mt-1 text-sm font-bold text-ucg-teal">
                      {item.indicativeBudgetLabel}
                    </p>
                  </div>
                  <div className="rounded-xl border border-ucg-mist bg-card p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ucg-charcoal/65">
                      Source &amp; Status
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-ucg-teal">
                      <ShieldCheck className="size-4" aria-hidden="true" />
                      {item.verificationLabel}
                    </p>
                  </div>
                </div>

                {active.kind === "stay" ? (
                  <div className="space-y-2">
                    <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-ucg-teal">
                      Noted Features / Setting
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {active.item.verifiedAmenities.map((am) => (
                        <span
                          key={am}
                          className="rounded-full border border-ucg-mist bg-card px-3 py-1 text-xs font-medium text-ucg-teal"
                        >
                          {am}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-ucg-teal">
                      Recommended Dishes / Items ({active.item.cuisineType})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {active.item.foodRecommendations.map((dish) => (
                        <span
                          key={dish}
                          className="rounded-full border border-ucg-mist bg-card px-3 py-1 text-xs font-medium text-ucg-teal"
                        >
                          {dish}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Media & Source Metadata */}
                <div className="rounded-xl border border-ucg-mist bg-card/75 p-3.5 text-xs text-ucg-charcoal/75 space-y-1">
                  <p>
                    <strong>Associated subject:</strong>{" "}
                    {item.media.associatedEntity}
                  </p>
                  {item.media.verificationStatus === "verified-commons" ? (
                    <>
                      <p>
                        <strong>Photographer / Creator:</strong>{" "}
                        {item.media.photographer} · <strong>License:</strong>{" "}
                        {item.media.license}
                      </p>
                      {item.media.sourceUrl && (
                        <a
                          href={item.media.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-ucg-teal underline underline-offset-2"
                        >
                          <span>Wikimedia Commons source</span>
                          <ExternalLink className="size-3" aria-hidden="true" />
                        </a>
                      )}
                    </>
                  ) : (
                    <p>
                      <strong>Image notice:</strong> Tasteful placeholder used
                      because an individual property/restaurant photograph is
                      not claimed without verification.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-[rgba(213,201,168,0.65)] bg-[#F6F3EB]/98 px-5 py-3.5 sm:px-7 sm:py-4 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:pb-4">
              <Link
                href={`/discover/${item.destinationSlug}`}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-ucg-teal/25 bg-card px-5 text-sm font-semibold text-ucg-teal hover:bg-ucg-mist"
              >
                Destination Guide
              </Link>
              <Link
                href={`/stay-eat/${item.destinationSlug}`}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ucg-teal px-5 text-sm font-semibold text-ucg-ivory hover:bg-ucg-teal-dark"
              >
                <span>All Stay &amp; Eat in {item.destinationName}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
