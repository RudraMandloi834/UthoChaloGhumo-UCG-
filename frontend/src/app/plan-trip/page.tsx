import { Suspense } from "react";
import type { Metadata } from "next";
import { TripPlannerClient } from "@/components/planner/TripPlannerClient";

export const metadata: Metadata = {
  title: "Smart Trip Planner — UthoChaloGhumo (UCG)",
  description:
    "Plan your next Indian getaway by starting city, dates, duration, budget comfort, and travel mood with UthoChaloGhumo.",
};

export default function PlanTripPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ucg-ivory flex items-center justify-center p-8 text-sm font-medium text-ucg-teal">
          Loading UCG Trip Planner...
        </div>
      }
    >
      <TripPlannerClient />
    </Suspense>
  );
}
