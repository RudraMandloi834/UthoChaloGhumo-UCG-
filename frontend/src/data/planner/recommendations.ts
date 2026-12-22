import { resolveEffectiveDays } from "@/data/planner/constants";
import type { FullDestinationRecord } from "@/types/destination-detail";
import type {
  DestinationRecommendation,
  PlannerMood,
  TravelMode,
  TravellerGroupPreset,
  TripPreferences,
} from "@/types/trip-planner";

const RELAXATION_IDS = new Set([
  "coorg",
  "pondicherry",
  "munnar",
  "varkala",
  "havelock",
  "udaipur",
]);

function matchesMood(
  dest: FullDestinationRecord,
  mood: PlannerMood
): boolean {
  if (mood === "relaxation") {
    return (
      RELAXATION_IDS.has(dest.id) ||
      dest.suitableTravelTypes.includes("Slow Travel")
    );
  }
  return dest.category === mood;
}

function matchesTravellerGroup(
  dest: FullDestinationRecord,
  group: TravellerGroupPreset
): boolean {
  switch (group) {
    case "solo":
      return dest.suitableTravelTypes.includes("Solo");
    case "couple":
      return dest.suitableTravelTypes.includes("Couples");
    case "friends":
      return dest.suitableTravelTypes.includes("Friends");
    case "family":
      return dest.suitableTravelTypes.includes("Family");
    case "custom":
      return true;
  }
}

function matchesTravelMode(
  dest: FullDestinationRecord,
  mode: TravelMode
): boolean {
  const modesText = dest.travelInfo.suitableModes.join(" ").toLowerCase();
  switch (mode) {
    case "car":
      return (
        modesText.includes("road") ||
        modesText.includes("drive") ||
        modesText.includes("highway") ||
        modesText.includes("cab")
      );
    case "bike":
      return (
        (modesText.includes("road") ||
          modesText.includes("drive") ||
          modesText.includes("highway")) &&
        dest.id !== "havelock"
      );
    case "bus":
      return modesText.includes("bus") || modesText.includes("road");
    case "train":
      return modesText.includes("train") || modesText.includes("rail");
    case "flight":
      return (
        modesText.includes("flight") ||
        modesText.includes("airport") ||
        dest.approxDistanceKm >= 250
      );
  }
}

function matchesBudgetTier(
  dest: FullDestinationRecord,
  prefs: TripPreferences
): boolean {
  if (prefs.budgetTier === "budget") {
    return dest.budgetCategory === "value";
  }
  if (prefs.budgetTier === "balanced") {
    return (
      dest.budgetCategory === "balanced" || dest.budgetCategory === "value"
    );
  }
  if (prefs.budgetTier === "premium") {
    return (
      dest.budgetCategory === "boutique" || dest.budgetCategory === "balanced"
    );
  }
  const days = resolveEffectiveDays(prefs);
  const perDay = prefs.customBudgetPerPerson / Math.max(1, days);
  if (perDay < 2600) return dest.budgetCategory === "value";
  if (perDay < 5200) return dest.budgetCategory !== "boutique";
  return true;
}

export function rankDestinations(
  prefs: TripPreferences,
  destinations: FullDestinationRecord[]
): DestinationRecommendation[] {
  const effectiveDays = resolveEffectiveDays(prefs);
  const normalizedStart = prefs.startingLocation
    .trim()
    .toLowerCase()
    .replace(" ncr", "");

  const scored = destinations.map((dest) => {
    let score = 20;
    const reasons: string[] = [];
    const cautions: string[] = [];

    // 1. Mood alignment (up to 32 pts)
    const matchedMoods = prefs.moods.filter((m) => matchesMood(dest, m));
    if (matchedMoods.length > 0) {
      score += 32;
      reasons.push(`Matches your ${dest.categoryLabel.toLowerCase()} vibe`);
    } else {
      cautions.push(
        `Categorized under ${dest.categoryLabel} rather than your selected moods`
      );
    }

    // 2. Duration suitability (up to 18 pts)
    if (effectiveDays >= dest.suggestedDurationDays) {
      score += 18;
      reasons.push(
        `Suitable for a ${effectiveDays}-day trip (typical ${dest.suggestedDurationLabel})`
      );
    } else if (dest.suggestedDurationDays - effectiveDays === 1) {
      score += 8;
      cautions.push(
        `A bit tight at ${effectiveDays} days (typically ${dest.suggestedDurationLabel})`
      );
    } else {
      score -= 8;
      cautions.push(
        `Usually needs ${dest.suggestedDurationLabel}; ${effectiveDays} day(s) may feel rushed`
      );
    }

    // 3. Budget category fit (up to 14 pts)
    if (matchesBudgetTier(dest, prefs)) {
      score += 14;
      reasons.push(`Aligns with ${dest.budgetLabel.toLowerCase()} planning`);
    } else {
      cautions.push(`Typically leans ${dest.budgetLabel.toLowerCase()}`);
    }

    // 4. Traveller style fit (up to 10 pts)
    if (matchesTravellerGroup(dest, prefs.travellerGroup)) {
      score += 10;
      const groupLabel =
        prefs.travellerGroup === "custom"
          ? "group"
          : prefs.travellerGroup;
      reasons.push(`Fits your ${groupLabel} travel style`);
    }

    // 5. Travel mode compatibility (up to 8 pts)
    if (matchesTravelMode(dest, prefs.travelMode)) {
      score += 8;
    } else {
      cautions.push(
        `Direct ${prefs.travelMode} access may need a hub transfer`
      );
    }

    // 6. Starting city proximity match (up to 12 pts)
    if (
      normalizedStart &&
      dest.approxDistanceOrigin.toLowerCase().includes(normalizedStart)
    ) {
      score += 12;
      reasons.push(`Accessible from ${dest.approxDistanceOrigin} (${dest.approxDistanceLabel})`);
    } else if (effectiveDays <= 2 && dest.approxDistanceKm > 350) {
      score -= 8;
      cautions.push(
        `Longer haul (${dest.approxDistanceLabel}) for a short ${effectiveDays}-day break`
      );
    }

    const clampedScore = Math.max(25, Math.min(99, score));
    return {
      destination: dest,
      score: clampedScore,
      reasons: reasons.slice(0, 4),
      cautions: cautions.slice(0, 2),
      isStrongMatch: clampedScore >= 65 && matchedMoods.length > 0,
    };
  });

  return scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.destination.recommendedRank - b.destination.recommendedRank;
  });
}
