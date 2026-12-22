import {
  resolveEffectiveDays,
  resolveEffectiveTravellers,
} from "@/data/planner/constants";
import type { FullDestinationRecord } from "@/types/destination-detail";
import type {
  BudgetLineItem,
  PlannerBudgetTier,
  TravelMode,
  TripPreferences,
} from "@/types/trip-planner";

const TIER_DAILY_RATES_INR: Record<
  Exclude<PlannerBudgetTier, "custom">,
  { stayPerPersonNight: number; foodPerPersonDay: number; actPerPersonDay: number; miscPerPersonTrip: number }
> = {
  budget: {
    stayPerPersonNight: 1100,
    foodPerPersonDay: 700,
    actPerPersonDay: 450,
    miscPerPersonTrip: 600,
  },
  balanced: {
    stayPerPersonNight: 2400,
    foodPerPersonDay: 1200,
    actPerPersonDay: 850,
    miscPerPersonTrip: 1000,
  },
  premium: {
    stayPerPersonNight: 5200,
    foodPerPersonDay: 2100,
    actPerPersonDay: 1500,
    miscPerPersonTrip: 1800,
  },
};

function estimateTransportGroupCost(
  mode: TravelMode,
  approxKm: number,
  travellers: number,
  tier: PlannerBudgetTier
): number {
  const roundTripKm = Math.max(120, approxKm * 2);
  const tierFactor = tier === "premium" ? 1.35 : tier === "budget" ? 0.85 : 1;

  switch (mode) {
    case "car":
      // Illustrative fuel + toll rough estimate shared across group
      return Math.round((roundTripKm * 9.5 + 800) * tierFactor / 100) * 100;
    case "bike":
      return Math.round((roundTripKm * 4.2 + 300) / 100) * 100;
    case "bus":
      return Math.round(roundTripKm * 2.5 * tierFactor / 100) * 100 * travellers;
    case "train":
      return Math.round((900 + roundTripKm * 1.9) * tierFactor / 100) * 100 * travellers;
    case "flight":
      return Math.round((6800 + roundTripKm * 2.2) * tierFactor / 100) * 100 * travellers;
  }
}

export function calculateIllustrativeBudget(
  prefs: TripPreferences,
  destination: FullDestinationRecord
): BudgetLineItem[] {
  const days = resolveEffectiveDays(prefs);
  const nights = Math.max(1, days - 1);
  const travellers = resolveEffectiveTravellers(prefs);

  if (prefs.budgetTier === "custom") {
    const groupTarget = Math.max(1500, prefs.customBudgetPerPerson || 5000) * travellers;
    return [
      {
        key: "transportation",
        label: "Transportation",
        amountGroup: Math.round((groupTarget * 0.28) / 100) * 100,
        note: `Illustrative ${prefs.travelMode} share of your custom target`,
      },
      {
        key: "accommodation",
        label: "Accommodation",
        amountGroup: Math.round((groupTarget * 0.34) / 100) * 100,
        note: `${nights} night(s) for ${travellers} traveller(s) (illustrative)`,
      },
      {
        key: "food",
        label: "Food",
        amountGroup: Math.round((groupTarget * 0.2) / 100) * 100,
        note: "Meals, highway chai & café stops (illustrative)",
      },
      {
        key: "activities",
        label: "Activities",
        amountGroup: Math.round((groupTarget * 0.1) / 100) * 100,
        note: "Entry passes, guides & local experiences",
      },
      {
        key: "miscellaneous",
        label: "Miscellaneous",
        amountGroup: Math.round((groupTarget * 0.08) / 100) * 100,
        note: "Buffer for parking, local autos & emergencies",
      },
    ];
  }

  const rates = TIER_DAILY_RATES_INR[prefs.budgetTier];
  const transportGroup = estimateTransportGroupCost(
    prefs.travelMode,
    destination.approxDistanceKm,
    travellers,
    prefs.budgetTier
  );
  const accommodationGroup =
    Math.round((rates.stayPerPersonNight * nights * travellers) / 100) * 100;
  const foodGroup =
    Math.round((rates.foodPerPersonDay * days * travellers) / 100) * 100;
  const activitiesGroup =
    Math.round((rates.actPerPersonDay * days * travellers) / 100) * 100;
  const miscGroup =
    Math.round((rates.miscPerPersonTrip * travellers) / 100) * 100;

  return [
    {
      key: "transportation",
      label: "Transportation",
      amountGroup: transportGroup,
      note: `Illustrative ${prefs.travelMode} round-trip estimate (~${destination.approxDistanceKm * 2} km)`,
    },
    {
      key: "accommodation",
      label: "Accommodation",
      amountGroup: accommodationGroup,
      note: `Illustrative ${nights} night(s) for ${travellers} traveller(s)`,
    },
    {
      key: "food",
      label: "Food",
      amountGroup: foodGroup,
      note: `Illustrative ${days} day(s) of meals & local stops`,
    },
    {
      key: "activities",
      label: "Activities",
      amountGroup: activitiesGroup,
      note: "Illustrative sightseeing, permits & local activities",
    },
    {
      key: "miscellaneous",
      label: "Miscellaneous",
      amountGroup: miscGroup,
      note: "Local transport, tips & contingency buffer",
    },
  ];
}

export function formatInr(amount: number): string {
  return `₹${Math.max(0, Math.round(amount)).toLocaleString("en-IN")}`;
}
