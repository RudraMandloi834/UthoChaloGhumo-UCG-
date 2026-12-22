export type TravelImageKey =
  | "hero-escape"
  | "mood-mountains"
  | "mood-beaches"
  | "mood-waterfalls"
  | "mood-roadtrips"
  | "mood-adventure"
  | "mood-heritage"
  | "dest-rishikesh"
  | "dest-coorg"
  | "dest-udaipur"
  | "dest-spiti"
  | "dest-hampi"
  | "dest-cherrapunji"
  | "dest-varkala"
  | "dest-varanasi"
  | "weekend-pondicherry"
  | "weekend-munnar"
  | "weekend-lonavala"
  | "stay-courtyard"
  | "stay-backwaters"
  | "eat-chai"
  | "eat-meal";

export interface TravelImageAsset {
  src: string;
  alt: string;
  captionLocation: string;
  sourceName: string;
  sourceFile?: string;
  license: string;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface MoodCategory {
  id: string;
  title: string;
  description: string;
  vibeTag: string;
  imageKey: TravelImageKey;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  approxDistance: string;
  suggestedDuration: string;
  description: string;
  moodId: string;
  imageKey: TravelImageKey;
  isSampleNote: string;
}

export interface WeekendEscapeItem {
  id: string;
  title: string;
  region: string;
  windowLabel: string;
  summary: string;
  imageKey: TravelImageKey;
}

export interface StayEatItem {
  id: string;
  kind: "Stay" | "Eat";
  title: string;
  location: string;
  description: string;
  tag: string;
  imageKey: TravelImageKey;
}

export interface WhyUcgBenefit {
  id: string;
  title: string;
  description: string;
  iconName: "compass" | "wallet" | "utensils" | "shield";
}

export interface FooterLinkGroup {
  heading: string;
  links: { label: string; href: string }[];
}
