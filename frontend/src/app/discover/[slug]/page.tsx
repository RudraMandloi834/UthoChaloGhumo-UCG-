import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinationDetailClient } from "@/components/destination/DestinationDetailClient";
import {
  getAllDestinationSlugs,
  getDestinationBySlug,
  getRelatedDestinations,
} from "@/data/destinations";

interface DestinationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDestinationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Destination Not Found — UthoChaloGhumo (UCG)",
      description:
        "We couldn't find that travel guide on UthoChaloGhumo. Explore other Indian escapes on Discover.",
    };
  }

  return {
    title: `${destination.name}, ${destination.state} — UthoChaloGhumo (UCG)`,
    description: `${destination.heroIntro} Suggested duration: ${destination.suggestedDurationLabel}.`,
  };
}

export default async function DestinationDetailPage({
  params,
}: DestinationPageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const relatedDestinations = getRelatedDestinations(destination);

  return (
    <DestinationDetailClient
      destination={destination}
      relatedDestinations={relatedDestinations}
    />
  );
}
