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
            className="rounded-[24px] border border-[rgba(213,201,168,0.65)] bg-[#F6F3EB] p-5 sm:p-7 shadow-[0_12px_28px_-10px_rgba(16,42,40,0.18),0_4px_10px_-4px_rgba(23,59,56,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] sm:shadow-[0_22px_50px_-14px_rgba(16,42,40,0.26),0_10px_22px_-8px_rgba(23,59,56,0.12),inset_0_1px_0_rgba(255,255,255,0.85)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(213,201,168,0.45)]">
              <p className="font-heading text-base sm:text-lg font-semibold text-ucg-teal">
                {HERO_CONTENT.searchIntro}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-ucg-charcoal/65 mr-0.5">
                  Quick pick:
                </span>
                {HERO_CONTENT.startingCitySuggestions.slice(0, 4).map((city) => {
                  const isActive = startingCity === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setStartingCity(city)}
                      aria-pressed={isActive}
                      className={`rounded-full border px-3 py-1.5 sm:py-1 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal/35 ${
                        isActive
                          ? "border-[#173B38] bg-[#173B38] text-[#F6F3EB] shadow-[0_2px_6px_-1px_rgba(23,59,56,0.3)]"
                          : "border-[rgba(213,201,168,0.6)] bg-[#FBF9F4] text-[#293330]/85 hover:border-[#A8B9A2] hover:bg-[#E8EBE5]/75 hover:text-[#173B38]"
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
              {/* 1. Starting location */}
              <div className="lg:col-span-3 space-y-2">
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
                  className="h-12 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3.5 text-sm font-medium text-[#293330] placeholder:text-[#293330]/45 shadow-[inset_0_1px_2px_rgba(23,59,56,0.05),0_1px_0_rgba(255,255,255,0.7)] transition-all duration-200 hover:border-[#A8B9A2] focus-visible:border-[#173B38] focus-visible:bg-[#FDFCF9] focus-visible:ring-[3px] focus-visible:ring-[#173B38]/12"
                />
              </div>

              {/* 2. Travel date / weekend */}
              <div className="lg:col-span-3 space-y-2">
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
                <div>
                  <Select
                    value={travelWindow}
                    onValueChange={(value) => {
                      if (value) setTravelWindow(value);
                    }}
                  >
                    <SelectTrigger
                      id="ucg-travel-window"
                      className="h-12 data-[size=default]:h-12 w-full rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3.5 text-sm font-medium text-[#293330] shadow-[inset_0_1px_2px_rgba(23,59,56,0.05),0_1px_0_rgba(255,255,255,0.7)] transition-all duration-200 hover:border-[#A8B9A2] focus-visible:border-[#173B38] focus-visible:ring-[3px] focus-visible:ring-[#173B38]/12"
                    >
                      <SelectValue placeholder="Choose weekend">
                        {HERO_CONTENT.weekendOptions.find(
                          (o) => o.value === travelWindow
                        )?.label ?? "Choose weekend"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-[#E8EBE5] bg-[#FBF9F4] shadow-lg">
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
              <div className="lg:col-span-3 space-y-2">
                <label
                  htmlFor="ucg-budget-pref"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/75"
                >
                  <Wallet className="size-3.5 text-ucg-teal" aria-hidden="true" />
                  Budget Vibe
                </label>
                <div>
                  <Select
                    value={budgetTier}
                    onValueChange={(value) => {
                      if (value) setBudgetTier(value);
                    }}
                  >
                    <SelectTrigger
                      id="ucg-budget-pref"
                      className="h-12 data-[size=default]:h-12 w-full rounded-xl border-[#DCE1D8] bg-[#FBF9F4] px-3.5 text-sm font-medium text-[#293330] shadow-[inset_0_1px_2px_rgba(23,59,56,0.05),0_1px_0_rgba(255,255,255,0.7)] transition-all duration-200 hover:border-[#A8B9A2] focus-visible:border-[#173B38] focus-visible:ring-[3px] focus-visible:ring-[#173B38]/12"
                    >
                      <SelectValue placeholder="Choose budget style">
                        {HERO_CONTENT.budgetOptions.find(
                          (o) => o.value === budgetTier
                        )?.label ?? "Choose budget style"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-[#E8EBE5] bg-[#FBF9F4] shadow-lg">
                      {HERO_CONTENT.budgetOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* 4. Main CTA */}
              <div className="lg:col-span-3">
                <Button
                  type="submit"
                  className="group/cta h-12 w-full rounded-xl bg-[#173B38] px-5 text-sm font-semibold text-[#F6F3EB] shadow-[0_8px_18px_-6px_rgba(23,59,56,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#12302D] hover:shadow-[0_12px_24px_-6px_rgba(23,59,56,0.52),inset_0_1px_0_rgba(255,255,255,0.18)] active:translate-y-0 focus-visible:ring-[3px] focus-visible:ring-[#173B38]/30 gap-2"
                >
                  <span>{HERO_CONTENT.ctaLabel}</span>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </div>

            {/* Optional exact date row + Phase 1 frontend feedback */}
            <div className="mt-4 pt-3.5 border-t border-[#E8EBE5]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-ucg-charcoal/70">
              <div className="flex items-center gap-2">
                <label htmlFor="ucg-exact-date" className="whitespace-nowrap font-medium">
                  Optional start date:
                </label>
                <input
                  id="ucg-exact-date"
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="rounded-lg border border-[#DCE1D8] bg-[#FBF9F4] px-2.5 py-1.5 text-xs text-[#293330] shadow-[inset_0_1px_2px_rgba(23,59,56,0.04)] transition-colors hover:border-[#A8B9A2] focus:border-[#173B38] focus:outline-none focus:ring-2 focus:ring-[#173B38]/12"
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
