export type StayCategory =
  | "Resorts"
  | "Boutique Hotels"
  | "Homestays"
  | "Hostels"
  | "Nature Stays"
  | "Luxury Stays"
  | "Budget Stays";

export type FoodCategory =
  | "Local Cuisine"
  | "Popular Restaurants"
  | "Cafes"
  | "Street Food"
  | "Traditional Food"
  | "Vegetarian-Friendly Options";

export type StayEatBudgetTier = "value" | "balanced" | "premium";

export type StayEatTab = "all" | "stays" | "food";

export type StaySortOption = "name-az" | "budget-low" | "budget-high";

export type FoodSortOption = "name-az" | "budget-low" | "veg-first";

export type MediaVerificationStatus =
  | "verified-commons"
  | "tasteful-placeholder";

export interface StayEatMediaMetadata {
  src?: string;
  alt: string;
  sourceUrl?: string;
  photographer?: string;
  license?: string;
  associatedEntity: string;
  verificationStatus: MediaVerificationStatus;
}

export interface StayOption {
  id: string;
  destinationSlug: string;
  destinationName: string;
  state: string;
  name: string;
  locality: string;
  category: StayCategory;
  description: string;
  budgetTier: StayEatBudgetTier;
  indicativeBudgetLabel: string;
  verifiedAmenities: string[];
  isSampleConcept: boolean;
  verificationLabel: string;
  media: StayEatMediaMetadata;
}

export interface FoodOption {
  id: string;
  destinationSlug: string;
  destinationName: string;
  state: string;
  name: string;
  locality: string;
  cuisineType: string;
  category: FoodCategory;
  vegetarianFriendly: boolean;
  description: string;
  budgetTier: StayEatBudgetTier;
  indicativeBudgetLabel: string;
  foodRecommendations: string[];
  isSampleConcept: boolean;
  verificationLabel: string;
  media: StayEatMediaMetadata;
}
