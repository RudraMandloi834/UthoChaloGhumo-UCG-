import type {
  DurationPreset,
  PlannerBudgetTier,
  PlannerMood,
  TravelMode,
  TravellerGroupPreset,
  TripPreferences,
  WeekendChoice,
} from "@/types/trip-planner";

export const PLANNER_STARTING_CITIES = [
  "Bengaluru",
  "Delhi NCR",
  "Mumbai",
  "Jaipur",
] as const;

export const WEEKEND_DATE_OPTIONS: { value: WeekendChoice; label: string }[] = [
  { value: "this-weekend", label: "This Weekend (Fri – Sun)" },
  { value: "next-weekend", label: "Next Weekend" },
  { value: "long-weekend", label: "Upcoming Long Weekend (3–4 Days)" },
];

export const DURATION_PRESET_OPTIONS: {
  value: DurationPreset;
  label: string;
  days: number;
}[] = [
  { value: "1", label: "1 Day", days: 1 },
  { value: "2", label: "2 Days", days: 2 },
  { value: "3", label: "3 Days", days: 3 },
  { value: "4-5", label: "4–5 Days", days: 4 },
  { value: "custom", label: "Custom", days: 4 },
];

export const BUDGET_TIER_OPTIONS: {
  value: PlannerBudgetTier;
  label: string;
  subtitle: string;
}[] = [
  {
    value: "budget",
    label: "Budget-friendly",
    subtitle: "Hostels, shared transit & local eateries",
  },
  {
    value: "balanced",
    label: "Balanced comfort",
    subtitle: "Cozy homestays, smooth transfers & cafés",
  },
  {
    value: "premium",
    label: "Premium",
    subtitle: "Boutique stays, private cab & slow luxury",
  },
  {
    value: "custom",
    label: "Custom per person",
    subtitle: "Set your own illustrative INR target",
  },
];

export const TRAVELLER_GROUP_OPTIONS: {
  value: TravellerGroupPreset;
  label: string;
  defaultCount: number;
}[] = [
  { value: "solo", label: "Solo", defaultCount: 1 },
  { value: "couple", label: "Couple", defaultCount: 2 },
  { value: "friends", label: "Friends", defaultCount: 4 },
  { value: "family", label: "Family", defaultCount: 4 },
  { value: "custom", label: "Custom count", defaultCount: 3 },
];

export const TRAVEL_MODE_OPTIONS: {
  value: TravelMode;
  label: string;
}[] = [
  { value: "car", label: "Car" },
  { value: "bike", label: "Bike" },
  { value: "bus", label: "Bus" },
  { value: "train", label: "Train" },
  { value: "flight", label: "Flight" },
];

export const PLANNER_MOOD_OPTIONS: {
  value: PlannerMood;
  label: string;
}[] = [
  { value: "mountains", label: "Mountains" },
  { value: "beaches", label: "Beaches" },
  { value: "waterfalls", label: "Nature & Waterfalls" },
  { value: "adventure", label: "Adventure" },
  { value: "heritage", label: "Heritage & Culture" },
  { value: "spiritual", label: "Spiritual" },
  { value: "relaxation", label: "Relaxation" },
  { value: "roadtrips", label: "Road Trips" },
];

export const INITIAL_TRIP_PREFERENCES: TripPreferences = {
  startingLocation: "",
  dateMode: "weekend",
  weekendChoice: "this-weekend",
  departureDate: "",
  returnDate: "",
  durationPreset: "3",
  customDays: 3,
  budgetTier: "balanced",
  customBudgetPerPerson: 9500,
  travellerGroup: "friends",
  travellerCount: 4,
  travelMode: "car",
  moods: ["mountains"],
};

export function resolveEffectiveDays(prefs: TripPreferences): number {
  if (prefs.durationPreset === "custom") {
    return Math.max(1, Math.min(14, prefs.customDays || 1));
  }
  const found = DURATION_PRESET_OPTIONS.find(
    (o) => o.value === prefs.durationPreset
  );
  return found?.days ?? 3;
}

export function resolveEffectiveTravellers(prefs: TripPreferences): number {
  if (prefs.travellerGroup === "custom") {
    return Math.max(1, Math.min(20, prefs.travellerCount || 1));
  }
  const found = TRAVELLER_GROUP_OPTIONS.find(
    (o) => o.value === prefs.travellerGroup
  );
  return found?.defaultCount ?? 2;
}

export function formatDatesSummary(prefs: TripPreferences): string {
  if (prefs.dateMode === "custom" && prefs.departureDate) {
    return prefs.returnDate
      ? `${prefs.departureDate} to ${prefs.returnDate}`
      : `Departing ${prefs.departureDate}`;
  }
  if (prefs.dateMode === "flexible") {
    return "Flexible Dates";
  }
  return (
    WEEKEND_DATE_OPTIONS.find((w) => w.value === prefs.weekendChoice)?.label ??
    "Upcoming Weekend"
  );
}
