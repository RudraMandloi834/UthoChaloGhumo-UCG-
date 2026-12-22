"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  ChevronRight,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FoodCard } from "@/components/stay-eat/FoodCard";
import { StayCard } from "@/components/stay-eat/StayCard";
import { StayEatDetailModal } from "@/components/stay-eat/StayEatDetailModal";
import { getTravelImage } from "@/data/images";
import { useSavedDestinations } from "@/hooks/useSavedDestinations";
import { useSavedStayEat } from "@/hooks/useSavedStayEat";
import type { FullDestinationRecord } from "@/types/destination-detail";
import type { FoodOption, StayOption } from "@/types/stay-eat";
import { cn } from "@/lib/utils";

type DestinationSectionTab = "all" | "stays" | "food" | "local-dishes";

interface DestinationStayEatClientProps {
  destination: FullDestinationRecord;
  stays: StayOption[];
  foods: FoodOption[];
  otherDestinations: { slug: string; name: string }[];
}

export function DestinationStayEatClient({
  destination,
  stays,
  foods,
  otherDestinations,
}: DestinationStayEatClientProps) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<DestinationSectionTab>(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "stays") return "stays";
    if (tabParam === "food") return "food";
    return "all";
  });

  const [activeModal, setActiveModal] = useState<
    | { kind: "stay"; item: StayOption }
    | { kind: "food"; item: FoodOption }
    | null
  >(null);

  const { savedCount } = useSavedDestinations();
  const { savedPlaceCount, toggleSavePlace, isPlaceSaved } = useSavedStayEat();

  const heroImage = getTravelImage(destination.imageKey);

  const localDishes = useMemo(() => {
    const dishSet = new Set<string>();
    for (const f of foods) {
      for (const dish of f.foodRecommendations) {
        dishSet.add(dish);
      }
    }
    return Array.from(dishSet);
  }, [foods]);

  const showStays = activeTab === "all" || activeTab === "stays";
  const showFoods = activeTab === "all" || activeTab === "food";
  const showLocalDishes = activeTab === "all" || activeTab === "local-dishes";

  return (
    <div className="flex min-h-screen flex-col bg-ucg-ivory text-ucg-charcoal">
      <Header savedCount={savedCount} />

      <main id="main-content" className="flex-1 pb-16 sm:pb-24">
        {/* Hero Banner */}
        <section
          aria-labelledby="dest-stay-eat-heading"
          className="pt-4 sm:pt-6 pb-8 sm:pb-10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
              <Link
                href="/stay-eat"
                className="hover:text-ucg-teal transition-colors focus-visible:outline-none focus-visible:underline"
              >
                Stay &amp; Eat
              </Link>
              <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
              <span className="font-medium text-ucg-teal">
                {destination.name}
              </span>
            </nav>

            <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-ucg-mist bg-card shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative h-56 sm:h-72 lg:h-auto lg:min-h-[320px] lg:col-span-5 bg-ucg-teal/15">
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ucg-teal-dark/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ucg-teal-dark/15"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-ucg-ivory/95 px-3 py-1 text-[11px] font-semibold text-ucg-teal shadow-xs">
                    {destination.regionLabel}
                  </span>
                </div>

                <div className="p-6 sm:p-8 lg:p-10 lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ucg-teal font-semibold">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-mist px-3 py-1">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        Stay &amp; Eat in {destination.name}
                      </span>
                      <span className="inline-flex items-center gap-1 text-ucg-charcoal/70 font-normal">
                        <ShieldCheck
                          className="size-3.5 text-ucg-teal"
                          aria-hidden="true"
                        />
                        {savedPlaceCount} saved across Stay &amp; Eat
                      </span>
                    </div>

                    <h1
                      id="dest-stay-eat-heading"
                      className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-ucg-teal"
                    >
                      Where to Stay &amp; Eat in {destination.name}
                    </h1>

                    <p className="text-sm sm:text-base leading-relaxed text-ucg-charcoal/80">
                      {destination.heroIntro} Explore curated stay styles, local
                      cafés, and regional dishes without inflated ratings or
                      fabricated prices.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/discover/${destination.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-xl border border-ucg-teal/25 bg-ucg-ivory px-4 text-xs sm:text-sm font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors"
                    >
                      <Compass className="size-4" aria-hidden="true" />
                      <span>Destination Overview</span>
                    </Link>

                    <Link
                      href={`/plan-trip?destination=${destination.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-ucg-teal px-4 text-xs sm:text-sm font-semibold text-ucg-ivory hover:bg-ucg-teal-dark transition-colors"
                    >
                      <span>Plan a Trip to {destination.name}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>

                    <Link
                      href="/stay-eat"
                      className="inline-flex h-10 items-center gap-1.5 px-2 text-xs font-semibold text-ucg-teal underline underline-offset-4 hover:text-ucg-teal-dark"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                      <span>All Stay &amp; Eat</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sub-Navigation Between Destination Overview, Stays, Food & Local Dishes */}
        <section aria-label="Stay and Eat sections" className="pb-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-ucg-mist bg-card p-2.5 sm:p-3">
              <Link
                href={`/discover/${destination.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium text-ucg-charcoal/80 hover:bg-ucg-mist/70 hover:text-ucg-teal transition-colors"
              >
                <Compass className="size-4" aria-hidden="true" />
                <span>Destination Overview</span>
              </Link>

              {(
                [
                  { id: "all", label: `All (${stays.length + foods.length})`, icon: Sparkles },
                  { id: "stays", label: `Places to Stay (${stays.length})`, icon: BedDouble },
                  { id: "food", label: `Places to Eat (${foods.length})`, icon: UtensilsCrossed },
                  { id: "local-dishes", label: `Local Food Recommendations (${localDishes.length})`, icon: Sparkles },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-pressed={active}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors",
                      active
                        ? "bg-ucg-teal text-ucg-ivory shadow-xs"
                        : "text-ucg-charcoal/80 hover:bg-ucg-mist/70 hover:text-ucg-teal"
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Places to Stay */}
          {showStays && (
            <section id="places-to-stay" aria-labelledby="dest-stays-heading" className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ucg-mist pb-3">
                <div>
                  <h2
                    id="dest-stays-heading"
                    className="font-heading text-xl sm:text-2xl font-bold text-ucg-teal flex items-center gap-2"
                  >
                    <BedDouble className="size-5" aria-hidden="true" />
                    Places to Stay in {destination.name}
                  </h2>
                  <p className="mt-1 text-sm text-ucg-charcoal/75">
                    Curated neighbourhood stay concepts &amp; Phase 3 overview notes
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {stays.map((stay) => (
                  <StayCard
                    key={stay.id}
                    stay={stay}
                    isSaved={isPlaceSaved(stay.id)}
                    onToggleSave={toggleSavePlace}
                    onViewDetails={(item) =>
                      setActiveModal({ kind: "stay", item })
                    }
                  />
                ))}
              </div>

              {destination.stayPreview.length > 0 && (
                <div className="rounded-2xl border border-ucg-mist bg-card/85 p-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ucg-teal/75">
                    Area Stay Context (Phase 3 Editorial Notes)
                  </p>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {destination.stayPreview.map((preview) => (
                      <div
                        key={preview.id}
                        className="rounded-xl border border-ucg-mist bg-ucg-ivory/75 p-4 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-heading text-sm font-bold text-ucg-teal">
                            {preview.name}
                          </span>
                          <span className="rounded-full bg-ucg-mist px-2.5 py-0.5 text-[11px] font-medium text-ucg-teal">
                            {preview.stayType}
                          </span>
                        </div>
                        <p className="text-xs text-ucg-charcoal/65">
                          Locality: {preview.location}
                        </p>
                        <p className="text-xs leading-relaxed text-ucg-charcoal/80">
                          {preview.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Places to Eat */}
          {showFoods && (
            <section id="places-to-eat" aria-labelledby="dest-food-heading" className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ucg-mist pb-3">
                <div>
                  <h2
                    id="dest-food-heading"
                    className="font-heading text-xl sm:text-2xl font-bold text-ucg-teal flex items-center gap-2"
                  >
                    <UtensilsCrossed className="size-5" aria-hidden="true" />
                    Places to Eat &amp; Regional Food in {destination.name}
                  </h2>
                  <p className="mt-1 text-sm text-ucg-charcoal/75">
                    Authentic dishes, local café zones, and dietary guidance
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {foods.map((food) => (
                  <FoodCard
                    key={food.id}
                    food={food}
                    isSaved={isPlaceSaved(food.id)}
                    onToggleSave={toggleSavePlace}
                    onViewDetails={(item) =>
                      setActiveModal({ kind: "food", item })
                    }
                  />
                ))}
              </div>
            </section>
          )}

          {/* Local Food Recommendations */}
          {showLocalDishes && (
            <section
              id="local-food-recommendations"
              aria-labelledby="dest-local-food-heading"
              className="rounded-3xl border border-[rgba(213,201,168,0.65)] bg-card p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-champagne/35 px-3 py-1 text-xs font-semibold text-ucg-teal">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  Local Food Recommendations
                </span>
                <h2
                  id="dest-local-food-heading"
                  className="font-heading text-xl sm:text-2xl font-bold text-ucg-teal"
                >
                  What to Try Around {destination.name}
                </h2>
                <p className="text-sm text-ucg-charcoal/75">
                  Regional dishes and local food traditions to look out for — check
                  timings and ingredient notes locally on arrival.
                </p>
              </div>

              {localDishes.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {localDishes.map((dish) => (
                    <span
                      key={dish}
                      className="rounded-full border border-ucg-sage/70 bg-ucg-ivory px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ucg-teal"
                    >
                      {dish}
                    </span>
                  ))}
                </div>
              )}

              {destination.eatPreview.length > 0 && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-2">
                  {destination.eatPreview.map((eat) => (
                    <div
                      key={eat.id}
                      className="rounded-2xl border border-ucg-mist bg-ucg-ivory/80 p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-sm font-bold text-ucg-teal">
                          {eat.name}
                        </h3>
                        <span className="rounded-full bg-ucg-champagne/35 px-2.5 py-0.5 text-[11px] font-medium text-ucg-teal">
                          {eat.cuisine}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-ucg-teal/80">
                        Known for: {eat.specialty}
                      </p>
                      <p className="text-xs leading-relaxed text-ucg-charcoal/80">
                        {eat.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Switch Destination Strip */}
          <section aria-label="Explore Stay and Eat in other destinations" className="pt-2">
            <div className="rounded-2xl border border-ucg-mist bg-card/85 p-5 space-y-3">
              <h2 className="font-heading text-sm font-bold text-ucg-teal">
                Explore Stay &amp; Eat in Other UCG Escapes
              </h2>
              <div className="flex flex-wrap gap-2">
                {otherDestinations.map((dest) => (
                  <Link
                    key={dest.slug}
                    href={`/stay-eat/${dest.slug}`}
                    className="rounded-full border border-ucg-mist bg-ucg-ivory px-3 py-1 text-xs font-medium text-ucg-teal hover:border-ucg-sage hover:bg-ucg-mist/65 transition-colors"
                  >
                    {dest.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <StayEatDetailModal
        active={activeModal}
        isSaved={isPlaceSaved}
        onClose={() => setActiveModal(null)}
        onToggleSave={toggleSavePlace}
      />
    </div>
  );
}
