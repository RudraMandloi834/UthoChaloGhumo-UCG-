"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Sparkles,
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
import { HERO_CONTENT } from "@/data/homepage";
import { getTravelImage } from "@/data/images";

interface HeroSectionProps {
  onExplorePreview?: () => void;
}

export function HeroSection({ onExplorePreview }: HeroSectionProps) {
  const heroImage = getTravelImage(HERO_CONTENT.imageKey);

  const [startingCity, setStartingCity] = useState("Delhi NCR");
  const [travelWindow, setTravelWindow] = useState("this-weekend");
  const [budgetTier, setBudgetTier] = useState("balanced-comfort");
  const [customDate, setCustomDate] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const selectedWindow =
      HERO_CONTENT.weekendOptions.find((w) => w.value === travelWindow)
        ?.label ?? "Flexible Dates";
    const selectedBudget =
      HERO_CONTENT.budgetOptions.find((b) => b.value === budgetTier)?.label ??
      "Balanced Comfort";
    const datePart = customDate ? `${selectedWindow} (${customDate})` : selectedWindow;

    setSubmittedSummary(
      `Ready for ${startingCity.trim() || "your city"} · ${datePart} · ${selectedBudget}. Live search launches in Phase 2 — browse our curated sample escapes below.`
    );
    onExplorePreview?.();
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-4 sm:pt-6 pb-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Visual Hero Frame */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-ucg-teal shadow-sm">
          <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex flex-col justify-between p-6 sm:p-10 lg:p-14">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
            {/* Restrained directional scrim for clear, accessible contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#102a28]/88 via-[#173b38]/68 to-[#173b38]/28"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#102a28]/78 via-transparent to-[#102a28]/25"
            />

            {/* Top microcopy + verified photo caption */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-ucg-champagne/40 bg-ucg-teal-dark/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ucg-champagne backdrop-blur-sm">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {HERO_CONTENT.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ucg-teal-dark/65 px-3 py-1 text-xs text-ucg-ivory/90 backdrop-blur-sm">
                <MapPin className="size-3 text-ucg-champagne" aria-hidden="true" />
                {heroImage.captionLocation}
              </span>
            </div>

            {/* Centerpiece Headline */}
            <div className="relative z-10 max-w-3xl my-auto py-8 sm:py-10">
              <h1
                id="hero-heading"
                className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-ucg-ivory leading-[1.08]"
              >
                <span className="block">{HERO_CONTENT.headingPrimary}</span>
                <span className="mt-1.5 block text-ucg-champagne">
                  Bas Utho, Chalo,{" "}
                  <span className="whitespace-nowrap">
                    Ghumo! <span aria-hidden="true">🌍</span>
                  </span>
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-ucg-ivory/90">
                {HERO_CONTENT.supportingText}
              </p>
            </div>

            {/* Spacer so search panel overlaps cleanly */}
            <div className="h-4 sm:h-10" aria-hidden="true" />
          </div>
        </div>

        {/* Prominent Travel Discovery Search Panel */}
        <div className="relative z-20 -mt-12 sm:-mt-16 mx-auto max-w-6xl px-1 sm:px-4">
          <form
            onSubmit={handleSearchSubmit}
            aria-label="Travel discovery preferences"
            className="rounded-2xl border border-ucg-mist bg-card p-5 sm:p-6 shadow-[0_14px_40px_-14px_rgba(23,59,56,0.16)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ucg-mist">
              <p className="font-heading text-base sm:text-lg font-semibold text-ucg-teal">
                {HERO_CONTENT.searchIntro}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-ucg-charcoal/65 mr-1">
                  Quick pick:
                </span>
                {HERO_CONTENT.startingCitySuggestions.slice(0, 4).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setStartingCity(city)}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                      startingCity === city
                        ? "bg-ucg-teal text-ucg-ivory"
                        : "bg-ucg-mist/80 text-ucg-charcoal/80 hover:bg-ucg-sage/40 hover:text-ucg-teal"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
              {/* 1. Starting location */}
              <div className="lg:col-span-3 space-y-1.5">
                <label
                  htmlFor="ucg-start-location"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <MapPin className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Starting from
                </label>
                <Input
                  id="ucg-start-location"
                  type="text"
                  value={startingCity}
                  onChange={(e) => setStartingCity(e.target.value)}
                  placeholder="Enter your city (e.g. Delhi, Mumbai)"
                  className="h-11 rounded-xl border-ucg-mist bg-ucg-ivory/60 px-3.5 text-sm text-ucg-charcoal placeholder:text-ucg-charcoal/45 focus-visible:border-ucg-teal focus-visible:ring-ucg-teal/20"
                />
              </div>

              {/* 2. Travel date / weekend */}
              <div className="lg:col-span-3 space-y-1.5">
                <label
                  htmlFor="ucg-travel-window"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <CalendarDays
                    className="size-3.5 text-ucg-teal"
                    aria-hidden="true"
                  />
                  When &amp; Weekend
                </label>
                <div className="space-y-1.5">
                  <Select
                    value={travelWindow}
                    onValueChange={(value) => {
                      if (value) setTravelWindow(value);
                    }}
                  >
                    <SelectTrigger
                      id="ucg-travel-window"
                      className="h-11 w-full rounded-xl border-ucg-mist bg-ucg-ivory/60 px-3 text-sm text-ucg-charcoal focus:ring-ucg-teal/20"
                    >
                      <SelectValue placeholder="Choose weekend">
                        {HERO_CONTENT.weekendOptions.find(
                          (o) => o.value === travelWindow
                        )?.label ?? "Choose weekend"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="bg-card border-ucg-mist">
                      {HERO_CONTENT.weekendOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* 3. Budget preference */}
              <div className="lg:col-span-3 space-y-1.5">
                <label
                  htmlFor="ucg-budget-pref"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <Wallet className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Budget Vibe
                </label>
                <Select
                  value={budgetTier}
                  onValueChange={(value) => {
                    if (value) setBudgetTier(value);
                  }}
                >
                  <SelectTrigger
                    id="ucg-budget-pref"
                    className="h-11 w-full rounded-xl border-ucg-mist bg-ucg-ivory/60 px-3 text-sm text-ucg-charcoal focus:ring-ucg-teal/20"
                  >
                    <SelectValue placeholder="Choose budget style">
                      {HERO_CONTENT.budgetOptions.find(
                        (o) => o.value === budgetTier
                      )?.label ?? "Choose budget style"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="bg-card border-ucg-mist">
                    {HERO_CONTENT.budgetOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* 4. Main CTA */}
              <div className="lg:col-span-3">
                <Button
                  type="submit"
                  className="h-11 w-full rounded-xl bg-ucg-teal px-5 text-sm font-semibold text-ucg-ivory hover:bg-ucg-teal-dark transition-colors gap-2 shadow-sm"
                >
                  <span>{HERO_CONTENT.ctaLabel}</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Optional exact date row + Phase 1 frontend feedback */}
            <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ucg-charcoal/70">
              <div className="flex items-center gap-2">
                <label htmlFor="ucg-exact-date" className="whitespace-nowrap">
                  Optional start date:
                </label>
                <input
                  id="ucg-exact-date"
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="rounded-lg border border-ucg-mist bg-ucg-ivory/60 px-2.5 py-1 text-xs text-ucg-charcoal focus:border-ucg-teal focus:outline-none"
                />
              </div>
              <span>
                Frontend preview controls · Live route matching arrives in Phase 2
              </span>
            </div>

            {submittedSummary && (
              <div
                role="status"
                className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-ucg-sage/50 bg-ucg-sage/18 px-4 py-3 text-xs sm:text-sm text-ucg-teal"
              >
                <p>{submittedSummary}</p>
                <a
                  href="#recommended-escapes"
                  className="shrink-0 font-semibold underline underline-offset-4 hover:text-ucg-teal-dark"
                >
                  View sample escapes ↓
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
