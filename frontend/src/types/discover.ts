import type { TravelImageKey } from "@/types/homepage";

export type DiscoverCategoryId =
  | "all"
  | "mountains"
  | "beaches"
  | "waterfalls"
  | "roadtrips"
  | "adventure"
  | "heritage"
  | "spiritual";

export type BudgetCategory = "value" | "balanced" | "boutique";

export type DurationBucket = "weekend" | "extended" | "long-escape";

export type DistanceBucket = "all" | "under-200" | "under-350" | "350-plus";

export type SuitableTripType =
  | "Solo"
  | "Couples"
  | "Friends"
  | "Family"
  | "Slow Travel";

export type DiscoverSortOption = "recommended" | "nearest" | "shortest" | "az";

export interface DiscoverCategoryItem {
  id: DiscoverCategoryId;
  label: string;
  shortDescription: string;
  iconName:
    | "compass"
    | "mountain"
    | "waves"
    | "droplets"
    | "route"
    | "footprints"
    | "landmark"
    | "sparkles";
}

export interface DiscoverDestination {
  id: string;
  slug: string;
  name: string;
  state: string;
  description: string;
  category: Exclude<DiscoverCategoryId, "all">;
  categoryLabel: string;
  imageKey: TravelImageKey;
  imageSource: string;
  imageLicense: string;
  approxDistanceKm: number;
  approxDistanceOrigin: string;
  approxDistanceLabel: string;
  suggestedDurationDays: number;
  suggestedDurationLabel: string;
  durationBucket: DurationBucket;
  budgetCategory: BudgetCategory;
  budgetLabel: string;
  suitableTravelTypes: SuitableTripType[];
  highlights: string[];
  bestSeasonNote: string;
  recommendedRank: number;
}

export interface DiscoverFilterState {
  searchQuery: string;
  startingCity: string;
  category: DiscoverCategoryId;
  distance: DistanceBucket;
  duration: DurationBucket | "all";
  budget: BudgetCategory | "all";
  tripType: SuitableTripType | "all";
  sortBy: DiscoverSortOption;
}
