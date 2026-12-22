import { Suspense } from "react";
import type { Metadata } from "next";
import { StayEatPageClient } from "@/components/stay-eat/StayEatPageClient";

export const metadata: Metadata = {
  title: "Stay & Eat — UthoChaloGhumo (UCG)",
  description:
    "Stay Somewhere Special. Eat Something Amazing. Discover lovely stays, local favourites, regional cuisine, and cafés across India's favourite travel escapes.",
};

export default function StayEatPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ucg-ivory flex items-center justify-center p-8 text-sm font-medium text-ucg-teal">
          Loading UCG Stay &amp; Eat...
        </div>
      }
    >
      <StayEatPageClient />
    </Suspense>
  );
}
