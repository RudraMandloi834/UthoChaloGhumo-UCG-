import { DISCOVER_DESTINATIONS } from "@/data/discover";
import { EAST_ISLANDS_DETAILS } from "@/data/destinations/eastAndIslands";
import { NORTH_HIMALAYAS_DETAILS } from "@/data/destinations/northAndHimalayas";
import { SOUTH_WEST_DETAILS } from "@/data/destinations/southAndWest";
import type {
  DestinationDetailContent,
  FullDestinationRecord,
} from "@/types/destination-detail";

const DETAIL_MAP: Record<string, DestinationDetailContent> = {
  ...NORTH_HIMALAYAS_DETAILS,
  ...SOUTH_WEST_DETAILS,
  ...EAST_ISLANDS_DETAILS,
};

const ALL_FULL_DESTINATIONS: FullDestinationRecord[] = DISCOVER_DESTINATIONS.map(
  (base) => {
    const detail = DETAIL_MAP[base.id];
    if (!detail) {
      throw new Error(`Missing destination detail record for id: ${base.id}`);
    }
    return {
      ...base,
      ...detail,
    };
  }
);

export function getAllFullDestinations(): FullDestinationRecord[] {
  return ALL_FULL_DESTINATIONS;
}

export function getAllDestinationSlugs(): string[] {
  return ALL_FULL_DESTINATIONS.map((d) => d.slug);
}

export function getDestinationBySlug(
  slug: string
): FullDestinationRecord | undefined {
  return ALL_FULL_DESTINATIONS.find((d) => d.slug === slug);
}

export function getRelatedDestinations(
  current: FullDestinationRecord
): FullDestinationRecord[] {
  const bySlug = current.relatedSlugs
    .map((slug) => getDestinationBySlug(slug))
    .filter((item): item is FullDestinationRecord => Boolean(item));

  if (bySlug.length >= 3) {
    return bySlug.slice(0, 3);
  }

  const fallback = ALL_FULL_DESTINATIONS.filter(
    (d) =>
      d.slug !== current.slug &&
      !bySlug.some((existing) => existing.slug === d.slug) &&
      d.category === current.category
  );

  return [...bySlug, ...fallback].slice(0, 3);
}
