"use client";

import { MoodCard } from "@/components/home/MoodCard";
import { MOOD_CATEGORIES, MOOD_SECTION } from "@/data/homepage";

interface MoodCategoriesProps {
  selectedMoodId: string | null;
  onSelectMood: (moodId: string | null) => void;
}

export function MoodCategories({
  selectedMoodId,
  onSelectMood,
}: MoodCategoriesProps) {
  const handleToggle = (moodId: string) => {
    onSelectMood(selectedMoodId === moodId ? null : moodId);
  };

  return (
    <section
      id="discover"
      aria-labelledby="mood-heading"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              {MOOD_SECTION.eyebrow}
            </p>
            <h2
              id="mood-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ucg-teal"
            >
              {MOOD_SECTION.heading}
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-ucg-charcoal/80">
              {MOOD_SECTION.supportingCopy}
            </p>
          </div>

          {selectedMoodId && (
            <button
              type="button"
              onClick={() => onSelectMood(null)}
              className="self-start md:self-auto rounded-full border border-ucg-teal/25 bg-ucg-ivory px-4 py-1.5 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors"
            >
              Clear mood filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MOOD_CATEGORIES.map((mood) => (
            <MoodCard
              key={mood.id}
              mood={mood}
              isSelected={selectedMoodId === mood.id}
              onSelect={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
