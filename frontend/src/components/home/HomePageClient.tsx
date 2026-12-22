"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { MoodCategories } from "@/components/home/MoodCategories";
import { RecommendedDestinations } from "@/components/home/RecommendedDestinations";
import { WeekendEscapes } from "@/components/home/WeekendEscapes";
import { TripPlannerBanner } from "@/components/home/TripPlannerBanner";
import { StayEatPreview } from "@/components/home/StayEatPreview";
import { WhyUCG } from "@/components/home/WhyUCG";

export function HomePageClient() {
  const [selectedMoodId, setSelectedMoodId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-ucg-ivory text-ucg-charcoal">
      <Header savedCount={savedIds.length} />

      <main className="flex-1">
        <HeroSection />
        <MoodCategories
          selectedMoodId={selectedMoodId}
          onSelectMood={setSelectedMoodId}
        />
        <RecommendedDestinations
          selectedMoodId={selectedMoodId}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onResetMood={() => setSelectedMoodId(null)}
        />
        <WeekendEscapes />
        <TripPlannerBanner />
        <StayEatPreview />
        <WhyUCG />
      </main>

      <Footer />
    </div>
  );
}
