import type { FullDestinationRecord } from "@/types/destination-detail";

export type PlannerStep = "preferences" | "recommendations" | "itinerary";

export type DateMode = "weekend" | "custom" | "flexible";

export type WeekendChoice = "this-weekend" | "next-weekend" | "long-weekend";

export type DurationPreset = "1" | "2" | "3" | "4-5" | "custom";

export type PlannerBudgetTier = "budget" | "balanced" | "premium" | "custom";

export type TravellerGroupPreset =
  | "solo"
  | "couple"
  | "friends"
  | "family"
  | "custom";

export type TravelMode = "car" | "bike" | "bus" | "train" | "flight";

export type PlannerMood =
  | "mountains"
  | "beaches"
  | "waterfalls"
  | "adventure"
  | "heritage"
  | "spiritual"
  | "relaxation"
  | "roadtrips";

export interface TripPreferences {
  startingLocation: string;
  dateMode: DateMode;
  weekendChoice: WeekendChoice;
  departureDate: string;
  returnDate: string;
  durationPreset: DurationPreset;
  customDays: number;
  budgetTier: PlannerBudgetTier;
  customBudgetPerPerson: number;
  travellerGroup: TravellerGroupPreset;
  travellerCount: number;
  travelMode: TravelMode;
  moods: PlannerMood[];
}

export interface DestinationRecommendation {
  destination: FullDestinationRecord;
  score: number;
  reasons: string[];
  cautions: string[];
  isStrongMatch: boolean;
}

export type ItinerarySlot = "Morning" | "Afternoon" | "Evening";

export interface ItineraryActivity {
  id: string;
  slot: ItinerarySlot;
  title: string;
  description: string;
  approxTimeLabel: string;
  travelNote?: string;
  mealSuggestion?: string;
  notes: string;
  isCustom?: boolean;
}

export interface ItineraryDayPlan {
  dayNumber: number;
  title: string;
  activities: ItineraryActivity[];
}

export interface RoadTripStopover {
  name: string;
  purpose: string;
  suggestedBreak: string;
}

export interface IllustrativeRoutePlan {
  startingLocation: string;
  destinationName: string;
  corridorLabel: string;
  approxDistanceLabel: string;
  estimatedJourneyNote: string;
  stopovers: RoadTripStopover[];
  suggestedBreaks: string[];
  travelTips: string[];
  mapReadyMetadata: {
    originLabel: string;
    destinationSlug: string;
    state: string;
    corridorTags: string[];
  };
}

export type BudgetLineKey =
  | "transportation"
  | "accommodation"
  | "food"
  | "activities"
  | "miscellaneous";

export interface BudgetLineItem {
  key: BudgetLineKey;
  label: string;
  amountGroup: number;
  note: string;
}

export interface SavedTripRecord {
  id: string;
  savedAtIso: string;
  preferences: TripPreferences;
  destinationSlug: string;
  destinationName: string;
  destinationState: string;
  itinerary: ItineraryDayPlan[];
  budgetItems: BudgetLineItem[];
}
