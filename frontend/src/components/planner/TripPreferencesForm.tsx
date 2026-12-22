"use client";

import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Compass,
  MapPin,
  TrainFront,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BUDGET_TIER_OPTIONS,
  DURATION_PRESET_OPTIONS,
  PLANNER_MOOD_OPTIONS,
  PLANNER_STARTING_CITIES,
  TRAVEL_MODE_OPTIONS,
  TRAVELLER_GROUP_OPTIONS,
  WEEKEND_DATE_OPTIONS,
} from "@/data/planner";
import type {
  DateMode,
  PlannerMood,
  TripPreferences,
  WeekendChoice,
} from "@/types/trip-planner";
import { cn } from "@/lib/utils";

interface TripPreferencesFormProps {
  preferences: TripPreferences;
  onChange: Dispatch<SetStateAction<TripPreferences>>;
  onSubmit: () => void;
}

export function TripPreferencesForm({
  preferences,
  onChange,
  onSubmit,
}: TripPreferencesFormProps) {
  const [errors, setErrors] = useState<string[]>([]);

  const updateField = <K extends keyof TripPreferences>(
    key: K,
    value: TripPreferences[K]
  ) => {
    onChange((prev) => ({ ...prev, [key]: value }));
    if (errors.length > 0) setErrors([]);
  };

  const toggleMood = (mood: PlannerMood) => {
    onChange((prev) => {
      const exists = prev.moods.includes(mood);
      const nextMoods = exists
        ? prev.moods.filter((m) => m !== mood)
        : [...prev.moods, mood];
      return { ...prev, moods: nextMoods };
    });
    if (errors.length > 0) setErrors([]);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors: string[] = [];

    if (!preferences.startingLocation.trim()) {
      validationErrors.push(
        "Please select or enter your starting city before generating recommendations."
      );
    }

    if (preferences.dateMode === "custom") {
      if (!preferences.departureDate) {
        validationErrors.push("Please select a departure date for custom dates.");
      } else if (
        preferences.returnDate &&
        preferences.returnDate < preferences.departureDate
      ) {
        validationErrors.push(
          "Return date cannot be earlier than your departure date."
        );
      }
    }

    if (
      preferences.durationPreset === "custom" &&
      (!preferences.customDays || preferences.customDays < 1 || preferences.customDays > 14)
    ) {
      validationErrors.push("Custom trip duration must be between 1 and 14 days.");
    }

    if (
      preferences.budgetTier === "custom" &&
      (!preferences.customBudgetPerPerson || preferences.customBudgetPerPerson < 1000)
    ) {
      validationErrors.push(
        "Please enter a custom per-person budget of at least ₹1,000."
      );
    }

    if (
      preferences.travellerGroup === "custom" &&
      (!preferences.travellerCount || preferences.travellerCount < 1 || preferences.travellerCount > 20)
    ) {
      validationErrors.push("Custom traveller count must be between 1 and 20.");
    }

    if (preferences.moods.length === 0) {
      validationErrors.push("Pick at least one travel mood so we know your vibe.");
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    onSubmit();
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      aria-label="Trip planning preferences"
      className="rounded-[24px] border border-[rgba(213,201,168,0.65)] bg-[#F6F3EB] p-5 sm:p-8 shadow-[0_16px_38px_-14px_rgba(16,42,40,0.16),inset_0_1px_0_rgba(255,255,255,0.8)] space-y-8"
    >
      {/* A. Starting Location */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="planner-starting-location"
            className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal"
          >
            <MapPin className="size-4 text-ucg-teal" aria-hidden="true" />
            1. Where are you starting from?
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            {PLANNER_STARTING_CITIES.map((city) => {
              const selected = preferences.startingLocation === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => updateField("startingLocation", city)}
                  aria-pressed={selected}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
                    selected
                      ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                      : "border-[rgba(213,201,168,0.65)] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                  )}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>
        <Input
          id="planner-starting-location"
          type="text"
          value={preferences.startingLocation}
          onChange={(e) => updateField("startingLocation", e.target.value)}
          placeholder="Select a quick city above or type your city (e.g. Bengaluru, Pune)"
          className="h-12 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-4 text-sm font-medium text-ucg-charcoal placeholder:text-ucg-charcoal/45"
        />
      </div>

      {/* B & C. Dates + Duration */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 pt-6 border-t border-[rgba(213,201,168,0.45)]">
        {/* B. Travel Dates */}
        <div className="space-y-3">
          <p className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
            <CalendarDays className="size-4 text-ucg-teal" aria-hidden="true" />
            2. When are you thinking of going?
          </p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "weekend", label: "Weekend Option" },
                { value: "custom", label: "Specific Dates" },
                { value: "flexible", label: "Flexible Dates" },
              ] as { value: DateMode; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateField("dateMode", opt.value)}
                aria-pressed={preferences.dateMode === opt.value}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  preferences.dateMode === opt.value
                    ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                    : "border-[#DCE1D8] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {preferences.dateMode === "weekend" && (
            <Select
              value={preferences.weekendChoice}
              onValueChange={(val) => {
                if (val) updateField("weekendChoice", val as WeekendChoice);
              }}
            >
              <SelectTrigger
                aria-label="Weekend option"
                className="h-11 data-[size=default]:h-11 w-full rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3.5 text-sm font-medium"
              >
                <SelectValue>
                  {WEEKEND_DATE_OPTIONS.find(
                    (w) => w.value === preferences.weekendChoice
                  )?.label ?? "This Weekend"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-ucg-mist bg-[#FBF9F4]">
                {WEEKEND_DATE_OPTIONS.map((w) => (
                  <SelectItem key={w.value} value={w.value}>
                    {w.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {preferences.dateMode === "custom" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="planner-departure-date"
                  className="text-xs font-medium text-ucg-charcoal/75"
                >
                  Departure date
                </label>
                <input
                  id="planner-departure-date"
                  type="date"
                  value={preferences.departureDate}
                  onChange={(e) => updateField("departureDate", e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#DCE1D8] bg-[#FBF9F4] px-3 text-sm text-ucg-charcoal"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="planner-return-date"
                  className="text-xs font-medium text-ucg-charcoal/75"
                >
                  Return date (optional)
                </label>
                <input
                  id="planner-return-date"
                  type="date"
                  value={preferences.returnDate}
                  onChange={(e) => updateField("returnDate", e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#DCE1D8] bg-[#FBF9F4] px-3 text-sm text-ucg-charcoal"
                />
              </div>
            </div>
          )}

          {preferences.dateMode === "flexible" && (
            <p className="rounded-xl border border-ucg-mist bg-[#FBF9F4] px-3.5 py-2.5 text-xs text-ucg-charcoal/75">
              Flexible dates selected — we&apos;ll prioritize the destination&apos;s
              typical best season window in your plan.
            </p>
          )}
        </div>

        {/* C. Trip Duration */}
        <div className="space-y-3">
          <p className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
            <Clock className="size-4 text-ucg-teal" aria-hidden="true" />
            3. Trip duration
          </p>
          <div className="flex flex-wrap gap-2">
            {DURATION_PRESET_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateField("durationPreset", opt.value)}
                aria-pressed={preferences.durationPreset === opt.value}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  preferences.durationPreset === opt.value
                    ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                    : "border-[#DCE1D8] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {preferences.durationPreset === "custom" && (
            <div className="flex items-center gap-3">
              <label
                htmlFor="planner-custom-days"
                className="text-xs font-medium text-ucg-charcoal/80"
              >
                Number of days (1–14):
              </label>
              <Input
                id="planner-custom-days"
                type="number"
                min={1}
                max={14}
                value={preferences.customDays}
                onChange={(e) =>
                  updateField("customDays", Number(e.target.value))
                }
                className="h-10 w-24 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] text-sm font-semibold"
              />
            </div>
          )}
        </div>
      </div>

      {/* D. Budget */}
      <div className="space-y-3 pt-6 border-t border-[rgba(213,201,168,0.45)]">
        <p className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
          <Wallet className="size-4 text-ucg-teal" aria-hidden="true" />
          4. Budget preference (illustrative tier)
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {BUDGET_TIER_OPTIONS.map((tier) => {
            const active = preferences.budgetTier === tier.value;
            return (
              <button
                key={tier.value}
                type="button"
                onClick={() => updateField("budgetTier", tier.value)}
                aria-pressed={active}
                className={cn(
                  "rounded-2xl border p-3.5 text-left transition-all",
                  active
                    ? "border-ucg-teal bg-ucg-teal text-ucg-ivory shadow-xs"
                    : "border-[#DCE1D8] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                )}
              >
                <p className="font-heading text-sm font-bold">{tier.label}</p>
                <p
                  className={cn(
                    "mt-1 text-xs leading-snug",
                    active ? "text-ucg-ivory/80" : "text-ucg-charcoal/70"
                  )}
                >
                  {tier.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {preferences.budgetTier === "custom" && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <label
              htmlFor="planner-custom-budget"
              className="text-xs font-medium text-ucg-charcoal/80"
            >
              Target budget per person (INR):
            </label>
            <Input
              id="planner-custom-budget"
              type="number"
              min={1000}
              step={500}
              value={preferences.customBudgetPerPerson}
              onChange={(e) =>
                updateField("customBudgetPerPerson", Number(e.target.value))
              }
              className="h-10 w-36 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] text-sm font-semibold"
            />
          </div>
        )}
      </div>

      {/* E & F. Travellers + Travel Mode */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 pt-6 border-t border-[rgba(213,201,168,0.45)]">
        {/* E. Travellers */}
        <div className="space-y-3">
          <p className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
            <Users className="size-4 text-ucg-teal" aria-hidden="true" />
            5. Who is travelling?
          </p>
          <div className="flex flex-wrap gap-2">
            {TRAVELLER_GROUP_OPTIONS.map((grp) => (
              <button
                key={grp.value}
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    travellerGroup: grp.value,
                    travellerCount:
                      grp.value === "custom"
                        ? prev.travellerCount
                        : grp.defaultCount,
                  }))
                }
                aria-pressed={preferences.travellerGroup === grp.value}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  preferences.travellerGroup === grp.value
                    ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                    : "border-[#DCE1D8] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                )}
              >
                {grp.label}
              </button>
            ))}
          </div>
          {preferences.travellerGroup === "custom" && (
            <div className="flex items-center gap-3">
              <label
                htmlFor="planner-custom-travellers"
                className="text-xs font-medium text-ucg-charcoal/80"
              >
                Traveller count (1–20):
              </label>
              <Input
                id="planner-custom-travellers"
                type="number"
                min={1}
                max={20}
                value={preferences.travellerCount}
                onChange={(e) =>
                  updateField("travellerCount", Number(e.target.value))
                }
                className="h-10 w-24 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] text-sm font-semibold"
              />
            </div>
          )}
        </div>

        {/* F. Travel Mode */}
        <div className="space-y-3">
          <p className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
            <TrainFront className="size-4 text-ucg-teal" aria-hidden="true" />
            6. Preferred travel mode
          </p>
          <div className="flex flex-wrap gap-2">
            {TRAVEL_MODE_OPTIONS.map((mode) => (
              <button
                key={mode.value}
                type="button"
                onClick={() => updateField("travelMode", mode.value)}
                aria-pressed={preferences.travelMode === mode.value}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                  preferences.travelMode === mode.value
                    ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                    : "border-[#DCE1D8] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                )}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* G. Travel Moods */}
      <div className="space-y-3 pt-6 border-t border-[rgba(213,201,168,0.45)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-heading text-base font-bold text-ucg-teal">
            <Compass className="size-4 text-ucg-teal" aria-hidden="true" />
            7. Travel mood (pick one or more)
          </p>
          <span className="text-xs text-ucg-charcoal/65">
            {preferences.moods.length} selected
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PLANNER_MOOD_OPTIONS.map((mood) => {
            const active = preferences.moods.includes(mood.value);
            return (
              <button
                key={mood.value}
                type="button"
                onClick={() => toggleMood(mood.value)}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-ucg-teal bg-ucg-teal text-ucg-ivory"
                    : "border-[#DCE1D8] bg-[#FBF9F4] text-ucg-charcoal hover:border-ucg-sage"
                )}
              >
                {mood.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Validation Errors */}
      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-2xl border border-[#a13a2d]/30 bg-[#a13a2d]/8 p-4 text-xs sm:text-sm text-[#7f281d] space-y-1"
        >
          {errors.map((err) => (
            <p key={err}>• {err}</p>
          ))}
        </div>
      )}

      {/* Submit */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-ucg-charcoal/70">
          Rule-based recommendations using UCG&apos;s curated 14-destination sample
          dataset. No fake live prices or AI claims.
        </p>
        <Button
          type="submit"
          className="h-12 rounded-xl bg-ucg-teal px-6 text-sm sm:text-base font-semibold text-ucg-ivory hover:bg-ucg-teal-dark shadow-sm gap-2"
        >
          <span>Get Smart Recommendations</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
