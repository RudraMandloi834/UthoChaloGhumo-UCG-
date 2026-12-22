"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DestinationHero } from "@/components/destination/DestinationHero";
import { DestinationOverview } from "@/components/destination/DestinationOverview";
import { DestinationHighlights } from "@/components/destination/DestinationHighlights";
import { TravelInformation } from "@/components/destination/TravelInformation";
import { ProsConsSection } from "@/components/destination/ProsConsSection";
import { SuitableTravellers } from "@/components/destination/SuitableTravellers";
import { StayEatPreview } from "@/components/destination/StayEatPreview";
import { NearbyAttractions } from "@/components/destination/NearbyAttractions";
import { RelatedDestinations } from "@/components/destination/RelatedDestinations";
import { useSavedDestinations } from "@/hooks/useSavedDestinations";
import type { FullDestinationRecord } from "@/types/destination-detail";

interface DestinationDetailClientProps {
  destination: FullDestinationRecord;
  relatedDestinations: FullDestinationRecord[];
}

export function DestinationDetailClient({
  destination,
  relatedDestinations,
}: DestinationDetailClientProps) {
  const { savedCount, isSaved, toggleSave } = useSavedDestinations();

  return (
    <div className="flex min-h-screen flex-col bg-ucg-ivory text-ucg-charcoal">
      <Header savedCount={savedCount} />

      <main className="flex-1">
        <DestinationHero
          destination={destination}
          isSaved={isSaved(destination.id)}
          onToggleSave={toggleSave}
        />
        <DestinationOverview destination={destination} />
        <DestinationHighlights destination={destination} />
        <TravelInformation destination={destination} />
        <ProsConsSection destination={destination} />
        <SuitableTravellers destination={destination} />
        <StayEatPreview destination={destination} />
        <NearbyAttractions destination={destination} />
        <RelatedDestinations
          destinations={relatedDestinations}
          isSaved={isSaved}
          onToggleSave={toggleSave}
        />
      </main>

      <Footer />
    </div>
  );
}
