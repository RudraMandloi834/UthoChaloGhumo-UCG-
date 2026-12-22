"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Check,
  MapPin,
  Route,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TripPreferencesForm } from "@/components/planner/TripPreferencesForm";
import { DestinationRecommendations } from "@/components/planner/DestinationRecommendations";
import { ItineraryTimeline } from "@/components/planner/ItineraryTimeline";
import { RoadTripOverview } from "@/components/planner/RoadTripOverview";
import { BudgetBreakdown } from "@/components/planner/BudgetBreakdown";
import { TripSummary } from "@/components/planner/TripSummary";
import { SavedTrips } from "@/components/planner/SavedTrips";
import {
  getAllFullDestinations,
  getDestinationBySlug,
} from "@/data/destinations";
import { getTravelImage } from "@/data/images";
import {
  BUDGET_TIER_OPTIONS,
  INITIAL_TRIP_PREFERENCES,
  buildIllustrativeRoutePlan,
  calculateIllustrativeBudget,
  formatDatesSummary,
  generateItinerary,
  rankDestinations,
  resolveEffectiveDays,
  resolveEffectiveTravellers,
} from "@/data/planner";
import { useSavedDestinations } from "@/hooks/useSavedDestinations";
import { useSavedTrips } from "@/hooks/useSavedTrips";
import type {
  BudgetLineItem,
  BudgetLineKey,
  ItineraryDayPlan,
  ItinerarySlot,
  PlannerMood,
  PlannerStep,
  SavedTripRecord,
  TripPreferences,
} from "@/types/trip-planner";
import { cn } from "@/lib/utils";

const STEPS: { id: PlannerStep; num: number; label: string }[] = [
  { id: "preferences", num: 1, label: "Trip Preferences" },
  { id: "recommendations", num: 2, label: "Pick Destination" },
  { id: "itinerary", num: 3, label: "Itinerary & Budget" },
];

function buildInitialState(initialDestSlug: string | null): {
  step: PlannerStep;
  preferences: TripPreferences;
  selectedSlug: string | null;
  itinerary: ItineraryDayPlan[];
  budgetItems: BudgetLineItem[];
} {
  if (initialDestSlug) {
    const target = getDestinationBySlug(initialDestSlug);
    if (target) {
      const prefillPrefs: TripPreferences = {
        ...INITIAL_TRIP_PREFERENCES,
        startingLocation: target.approxDistanceOrigin.includes("Delhi")
          ? "Delhi NCR"
          : target.approxDistanceOrigin.includes("Bengaluru")
          ? "Bengaluru"
          : target.approxDistanceOrigin.includes("Mumbai")
          ? "Mumbai"
          : target.approxDistanceOrigin.includes("Jaipur")
          ? "Jaipur"
          : target.approxDistanceOrigin,
        moods: [target.category as PlannerMood],
      };
      return {
        step: "itinerary",
        preferences: prefillPrefs,
        selectedSlug: target.slug,
        itinerary: generateItinerary(target, prefillPrefs, 0),
        budgetItems: calculateIllustrativeBudget(prefillPrefs, target),
      };
    }
  }
  return {
    step: "preferences",
    preferences: INITIAL_TRIP_PREFERENCES,
    selectedSlug: null,
    itinerary: [],
    budgetItems: [],
  };
}

export function TripPlannerClient() {
  const searchParams = useSearchParams();
  const initialDestSlug = searchParams.get("destination");

  const allDestinations = useMemo(() => getAllFullDestinations(), []);
  const { savedCount, isSaved, toggleSave } = useSavedDestinations();
  const { savedTrips, saveTrip, deleteTrip } = useSavedTrips();

  const [initial] = useState(() => buildInitialState(initialDestSlug));
  const [step, setStep] = useState<PlannerStep>(initial.step);
  const [preferences, setPreferences] = useState<TripPreferences>(
    initial.preferences
  );
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    initial.selectedSlug
  );
  const [itinerary, setItinerary] = useState<ItineraryDayPlan[]>(
    initial.itinerary
  );
  const [budgetItems, setBudgetItems] = useState<BudgetLineItem[]>(
    initial.budgetItems
  );
  const [variantSeed, setVariantSeed] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const genTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const recommendations = useMemo(
    () => rankDestinations(preferences, allDestinations),
    [preferences, allDestinations]
  );

  const selectedDestination = useMemo(
    () => (selectedSlug ? getDestinationBySlug(selectedSlug) ?? null : null),
    [selectedSlug]
  );

  const routePlan = useMemo(() => {
    if (!selectedDestination) return null;
    return buildIllustrativeRoutePlan(
      preferences.startingLocation,
      selectedDestination,
      preferences.travelMode
    );
  }, [selectedDestination, preferences.startingLocation, preferences.travelMode]);

  const budgetCategoryLabel = useMemo(() => {
    return (
      BUDGET_TIER_OPTIONS.find((b) => b.value === preferences.budgetTier)
        ?.label ?? "Balanced comfort"
    );
  }, [preferences.budgetTier]);

  const triggerLoadingTransition = (callback: () => void) => {
    if (genTimerRef.current) clearTimeout(genTimerRef.current);
    setIsGenerating(true);
    genTimerRef.current = setTimeout(() => {
      callback();
      setIsGenerating(false);
    }, 220);
  };

  const handlePreferencesSubmit = () => {
    triggerLoadingTransition(() => {
      setStep("recommendations");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  const handleSelectDestination = (slug: string) => {
    const dest = getDestinationBySlug(slug);
    if (!dest) return;
    triggerLoadingTransition(() => {
      setSelectedSlug(slug);
      setVariantSeed(0);
      setItinerary(generateItinerary(dest, preferences, 0));
      setBudgetItems(calculateIllustrativeBudget(preferences, dest));
      setJustSaved(false);
      setStep("itinerary");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  const handleRegeneratePlan = () => {
    if (!selectedDestination) return;
    const nextSeed = variantSeed + 1;
    setVariantSeed(nextSeed);
    setItinerary(generateItinerary(selectedDestination, preferences, nextSeed));
    setBudgetItems(
      calculateIllustrativeBudget(preferences, selectedDestination)
    );
    setJustSaved(false);
  };

  const handleAddActivity = (
    dayNumber: number,
    slot: ItinerarySlot,
    title: string,
    notes: string
  ) => {
    setItinerary((prev) =>
      prev.map((day) => {
        if (day.dayNumber !== dayNumber) return day;
        return {
          ...day,
          activities: [
            ...day.activities,
            {
              id: `custom-${dayNumber}-${Date.now()}`,
              slot,
              title,
              description: "Custom activity added to your itinerary.",
              approxTimeLabel: `${slot} · Custom`,
              notes,
              isCustom: true,
            },
          ],
        };
      })
    );
    setJustSaved(false);
  };

  const handleRemoveActivity = (dayNumber: number, activityId: string) => {
    setItinerary((prev) =>
      prev.map((day) => {
        if (day.dayNumber !== dayNumber) return day;
        return {
          ...day,
          activities: day.activities.filter((a) => a.id !== activityId),
        };
      })
    );
    setJustSaved(false);
  };

  const handleMoveActivity = (
    dayNumber: number,
    activityId: string,
    direction: "up" | "down"
  ) => {
    setItinerary((prev) =>
      prev.map((day) => {
        if (day.dayNumber !== dayNumber) return day;
        const idx = day.activities.findIndex((a) => a.id === activityId);
        if (idx === -1) return day;
        const swapIdx = direction === "up" ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= day.activities.length) return day;
        const copy = [...day.activities];
        [copy[idx], copy[swapIdx]] = [copy[swapIdx], copy[idx]];
        return { ...day, activities: copy };
      })
    );
    setJustSaved(false);
  };

  const handleUpdateActivityNote = (
    dayNumber: number,
    activityId: string,
    notes: string
  ) => {
    setItinerary((prev) =>
      prev.map((day) => {
        if (day.dayNumber !== dayNumber) return day;
        return {
          ...day,
          activities: day.activities.map((a) =>
            a.id === activityId ? { ...a, notes } : a
          ),
        };
      })
    );
    setJustSaved(false);
  };

  const handleUpdateBudgetAmount = (
    key: BudgetLineKey,
    amountGroup: number
  ) => {
    setBudgetItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, amountGroup } : item
      )
    );
    setJustSaved(false);
  };

  const handleResetBudget = () => {
    if (!selectedDestination) return;
    setBudgetItems(
      calculateIllustrativeBudget(preferences, selectedDestination)
    );
    setJustSaved(false);
  };

  const handleSaveTrip = () => {
    if (!selectedDestination) return;
    const record: SavedTripRecord = {
      id: `${selectedDestination.slug}-${Date.now()}`,
      savedAtIso: new Date().toISOString(),
      preferences,
      destinationSlug: selectedDestination.slug,
      destinationName: selectedDestination.name,
      destinationState: selectedDestination.state,
      itinerary,
      budgetItems,
    };
    saveTrip(record);
    setJustSaved(true);
  };

  const handleLoadSavedTrip = (trip: SavedTripRecord) => {
    const dest = getDestinationBySlug(trip.destinationSlug);
    if (!dest) return;
    setPreferences(trip.preferences);
    setSelectedSlug(dest.slug);
    setItinerary(trip.itinerary);
    setBudgetItems(trip.budgetItems);
    setJustSaved(false);
    setStep("itinerary");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartNewTrip = () => {
    setPreferences(INITIAL_TRIP_PREFERENCES);
    setSelectedSlug(null);
    setItinerary([]);
    setBudgetItems([]);
    setJustSaved(false);
    setStep("preferences");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-ucg-ivory text-ucg-charcoal">
      <Header savedCount={savedCount} />

      <main className="flex-1 pb-16">
        {/* Hero Banner */}
        <section
          aria-labelledby="planner-page-heading"
          className="pt-4 sm:pt-6 pb-8"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl sm:rounded-3xl bg-ucg-teal px-6 py-9 sm:px-10 sm:py-12 text-ucg-ivory">
              <span className="inline-flex items-center gap-2 rounded-full border border-ucg-champagne/35 bg-ucg-teal-dark/65 px-3.5 py-1 text-xs font-semibold text-ucg-champagne">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Smart Trip Planner · Transparent Rule-Based Guidance
              </span>
              <h1
                id="planner-page-heading"
                className="mt-3.5 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ucg-ivory leading-[1.1]"
              >
                From &lsquo;Kahan chalein?&rsquo; to &lsquo;Trip sorted!&rsquo;
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ucg-ivory/85">
                Pick your starting city, days off, budget style, and mood. We&apos;ll
                match UCG destinations, build an editable day-wise itinerary,
                outline route stops, and calculate illustrative expenses.
              </p>

              {/* Stepper */}
              <div
                aria-label="Planner steps"
                className="mt-7 flex flex-wrap items-center gap-2.5"
              >
                {STEPS.map((s) => {
                  const isCurrent = step === s.id;
                  const canJump =
                    s.id === "preferences" ||
                    (s.id === "recommendations" &&
                      Boolean(preferences.startingLocation.trim())) ||
                    (s.id === "itinerary" && Boolean(selectedDestination));

                  return (
                    <button
                      key={s.id}
                      type="button"
                      disabled={!canJump}
                      onClick={() => canJump && setStep(s.id)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-45",
                        isCurrent
                          ? "border-ucg-champagne bg-ucg-champagne text-ucg-teal"
                          : "border-ucg-ivory/25 bg-ucg-teal-dark/60 text-ucg-ivory hover:bg-ucg-teal-dark"
                      )}
                    >
                      <span className="flex size-5 items-center justify-center rounded-full bg-ucg-teal text-[11px] font-bold text-ucg-ivory">
                        {isCurrent ? s.num : canJump && step === "itinerary" ? (
                          <Check className="size-3" />
                        ) : (
                          s.num
                        )}
                      </span>
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Loading state */}
          {isGenerating ? (
            <div
              role="status"
              aria-busy="true"
              className="rounded-3xl border border-ucg-mist bg-card p-10 text-center space-y-3"
            >
              <div className="mx-auto size-10 animate-pulse rounded-full bg-ucg-teal/15 flex items-center justify-center text-ucg-teal">
                <Route className="size-5" aria-hidden="true" />
              </div>
              <p className="font-heading text-lg font-bold text-ucg-teal">
                Putting your travel plan together...
              </p>
              <p className="text-sm text-ucg-charcoal/70">
                Matching preferences against UCG&apos;s curated destinations.
              </p>
            </div>
          ) : step === "preferences" ? (
            <TripPreferencesForm
              preferences={preferences}
              onChange={setPreferences}
              onSubmit={handlePreferencesSubmit}
            />
          ) : step === "recommendations" ? (
            <DestinationRecommendations
              recommendations={recommendations}
              selectedSlug={selectedSlug}
              isSaved={isSaved}
              onSelectDestination={handleSelectDestination}
              onToggleSave={toggleSave}
              onEditPreferences={() => setStep("preferences")}
            />
          ) : selectedDestination && routePlan ? (
            <div className="space-y-8">
              {/* Selected Destination Header Bar */}
              <div className="rounded-2xl border border-ucg-mist bg-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <div className="relative size-20 sm:size-24 shrink-0 overflow-hidden rounded-xl bg-ucg-mist">
                    <Image
                      src={getTravelImage(selectedDestination.imageKey).src}
                      alt={getTravelImage(selectedDestination.imageKey).alt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ucg-charcoal/70">
                      <span className="inline-flex items-center gap-1 font-medium text-ucg-teal">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {selectedDestination.state}
                      </span>
                      <span>·</span>
                      <span>{formatDatesSummary(preferences)}</span>
                      <span>·</span>
                      <span>
                        {resolveEffectiveDays(preferences)} day(s)
                      </span>
                    </div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ucg-teal">
                      {selectedDestination.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-ucg-charcoal/78 max-w-2xl">
                      {selectedDestination.heroIntro}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleSave(selectedDestination.id)}
                    aria-pressed={isSaved(selectedDestination.id)}
                    className={cn(
                      "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                      isSaved(selectedDestination.id)
                        ? "border-ucg-champagne bg-ucg-teal text-ucg-champagne"
                        : "border-ucg-mist bg-ucg-ivory text-ucg-teal hover:bg-ucg-mist"
                    )}
                  >
                    <Bookmark
                      className={cn(
                        "size-4",
                        isSaved(selectedDestination.id) && "fill-current"
                      )}
                      aria-hidden="true"
                    />
                    <span>
                      {isSaved(selectedDestination.id)
                        ? "Saved Escape"
                        : "Save Place"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep("recommendations")}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-ucg-mist bg-ucg-ivory px-3.5 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors"
                  >
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    <span>Change Destination</span>
                  </button>

                  <Link
                    href={`/discover/${selectedDestination.slug}`}
                    className="inline-flex h-10 items-center rounded-xl border border-ucg-mist bg-card px-3.5 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors"
                  >
                    Full Guide
                  </Link>
                </div>
              </div>

              <ItineraryTimeline
                destinationName={selectedDestination.name}
                days={itinerary}
                onRegenerate={handleRegeneratePlan}
                onAddActivity={handleAddActivity}
                onRemoveActivity={handleRemoveActivity}
                onMoveActivity={handleMoveActivity}
                onUpdateActivityNote={handleUpdateActivityNote}
              />

              <RoadTripOverview route={routePlan} />

              <BudgetBreakdown
                items={budgetItems}
                travellers={resolveEffectiveTravellers(preferences)}
                budgetCategoryLabel={budgetCategoryLabel}
                onUpdateAmount={handleUpdateBudgetAmount}
                onResetBudget={handleResetBudget}
              />

              <TripSummary
                preferences={preferences}
                destination={selectedDestination}
                itinerary={itinerary}
                route={routePlan}
                budgetItems={budgetItems}
                justSaved={justSaved}
                onEditTrip={() => setStep("preferences")}
                onRegeneratePlan={handleRegeneratePlan}
                onSaveTrip={handleSaveTrip}
                onStartNewTrip={handleStartNewTrip}
              />
            </div>
          ) : null}

          <SavedTrips
            savedTrips={savedTrips}
            onLoadTrip={handleLoadSavedTrip}
            onDeleteTrip={deleteTrip}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
