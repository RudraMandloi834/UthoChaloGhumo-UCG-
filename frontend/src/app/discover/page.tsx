import type { Metadata } from "next";
import { DiscoverPageClient } from "@/components/discover/DiscoverPageClient";

export const metadata: Metadata = {
  title: "Discover Escapes — UthoChaloGhumo (UCG)",
  description:
    "Explore Indian travel destinations by mood, approximate distance, duration, and budget on UthoChaloGhumo.",
};

export default function DiscoverPage() {
  return <DiscoverPageClient />;
}
