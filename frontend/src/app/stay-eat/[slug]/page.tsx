import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinationStayEatClient } from "@/components/stay-eat/DestinationStayEatClient";
import {
  getAllDestinationSlugs,
  getAllFullDestinations,
  getDestinationBySlug,
} from "@/data/destinations";
import {
  getFoodsByDestinationSlug,
  getStaysByDestinationSlug,
} from "@/data/stay-eat";

interface DestinationStayEatPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDestinationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DestinationStayEatPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Stay & Eat Guide Not Found — UthoChaloGhumo (UCG)",
      description:
        "Explore curated stays and local food favourites across India's favourite travel destinations on UthoChaloGhumo.",
    };
  }

  return {
    title: `Stay & Eat in ${destination.name}, ${destination.state} — UthoChaloGhumo (UCG)`,
    description: `Explore curated stay styles, regional food, and café recommendations in ${destination.name}, ${destination.state}.`,
  };
}

export default async function DestinationStayEatPage({
  params,
}: DestinationStayEatPageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const stays = getStaysByDestinationSlug(destination.slug);
  const foods = getFoodsByDestinationSlug(destination.slug);
  const otherDestinations = getAllFullDestinations()
    .filter((d) => d.slug !== destination.slug)
    .map((d) => ({ slug: d.slug, name: d.name }));

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ucg-ivory flex items-center justify-center p-8 text-sm font-medium text-ucg-teal">
          Loading Stay &amp; Eat guide for {destination.name}...
        </div>
      }
    >
      <DestinationStayEatClient
        destination={destination}
        stays={stays}
        foods={foods}
        otherDestinations={otherDestinations}
      />
    </Suspense>
  );
}
