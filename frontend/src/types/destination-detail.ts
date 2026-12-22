import type { DiscoverDestination } from "@/types/discover";
import type { TravelImageKey } from "@/types/homepage";

export interface DestinationOverviewData {
  about: string;
  whatMakesSpecial: string;
  experiences: string[];
  popularAttractions: {
    name: string;
    summary: string;
    category: string;
  }[];
  recommendedActivities: string[];
}

export interface DestinationTravelInfoData {
  suitableModes: string[];
  travelTips: string[];
  importantConsiderations: string[];
}

export interface DestinationProsConsData {
  pros: string[];
  cons: string[];
}

export interface TravellerProfileNote {
  profile: string;
  reason: string;
}

export interface DestinationTravellerFitData {
  greatFor: TravellerProfileNote[];
  lessIdealFor: TravellerProfileNote[];
}

export interface SampleStayPreviewItem {
  id: string;
  name: string;
  stayType: string;
  location: string;
  description: string;
}

export interface SampleEatPreviewItem {
  id: string;
  name: string;
  cuisine: string;
  specialty: string;
  description: string;
}

export interface NearbyAttractionItem {
  name: string;
  description: string;
  category: string;
  approxDistance?: string;
  imageKey?: TravelImageKey;
}

export interface DestinationDetailContent {
  id: string;
  regionLabel: string;
  heroIntro: string;
  overview: DestinationOverviewData;
  travelInfo: DestinationTravelInfoData;
  prosCons: DestinationProsConsData;
  travellerFit: DestinationTravellerFitData;
  stayPreview: SampleStayPreviewItem[];
  eatPreview: SampleEatPreviewItem[];
  nearbyAttractions: NearbyAttractionItem[];
  relatedSlugs: string[];
}

export interface FullDestinationRecord
  extends DiscoverDestination,
    DestinationDetailContent {}
