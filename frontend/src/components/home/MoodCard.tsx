"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getTravelImage } from "@/data/images";
import type { MoodCategory } from "@/types/homepage";
import { cn } from "@/lib/utils";

interface MoodCardProps {
  mood: MoodCategory;
  isSelected: boolean;
  onSelect: (moodId: string) => void;
}

export function MoodCard({ mood, isSelected, onSelect }: MoodCardProps) {
  const image = getTravelImage(mood.imageKey);

  return (
    <button
      type="button"
      onClick={() => onSelect(mood.id)}
      aria-pressed={isSelected}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ucg-teal",
        isSelected
          ? "border-ucg-teal ring-2 ring-ucg-teal shadow-md"
          : "border-ucg-mist hover:border-ucg-sage hover:-translate-y-0.5 hover:shadow-md"
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ucg-mist">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102a28]/60 via-transparent to-transparent"
        />
        <span
          className={cn(
            "absolute top-3 left-3 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm transition-colors",
            isSelected
              ? "bg-ucg-champagne text-ucg-teal font-semibold"
              : "bg-ucg-ivory/90 text-ucg-teal"
          )}
        >
          {mood.vibeTag}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-lg font-semibold text-ucg-teal">
              {mood.title}
            </h3>
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "size-4 shrink-0 transition-transform duration-200",
                isSelected
                  ? "text-ucg-teal translate-x-0.5 -translate-y-0.5"
                  : "text-ucg-charcoal/45 group-hover:text-ucg-teal group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              )}
            />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ucg-charcoal/78">
            {mood.description}
          </p>
        </div>

        <p className="mt-4 text-xs font-medium text-ucg-teal/80">
          {isSelected ? "Selected mood · Showing matches below" : "Explore this vibe"}
        </p>
      </div>
    </button>
  );
}
