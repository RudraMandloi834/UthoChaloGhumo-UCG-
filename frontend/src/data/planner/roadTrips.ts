import type { FullDestinationRecord } from "@/types/destination-detail";
import type {
  IllustrativeRoutePlan,
  RoadTripStopover,
  TravelMode,
} from "@/types/trip-planner";

const ILLUSTRATIVE_CORRIDORS: Record<
  string,
  {
    corridorLabel: string;
    estimatedJourneyNote: string;
    stopovers: RoadTripStopover[];
    suggestedBreaks: string[];
    corridorTags: string[];
  }
> = {
  rishikesh: {
    corridorLabel: "Northern Plains → Haridwar Gateway → Ganga Foothills",
    estimatedJourneyNote:
      "Illustrative estimate: ~5–6 hours by road from Delhi NCR depending on highway traffic.",
    stopovers: [
      {
        name: "Cheela / Khatauli Highway Halts",
        purpose: "Breakfast & kulhad chai stop",
        suggestedBreak: "30–40 min mid-highway pause",
      },
      {
        name: "Haridwar Bypass / Ganga Edge",
        purpose: "Quick stretch before entering foothill lanes",
        suggestedBreak: "20 min scenic pause",
      },
    ],
    suggestedBreaks: [
      "Depart before 6:00 AM on weekends to keep highway driving relaxed",
      "Take a hydration break at Haridwar before heading up to Tapovan",
    ],
    corridorTags: ["NH-334", "Foothills", "Riverfront"],
  },
  coorg: {
    corridorLabel: "Plateau Highway → Mysuru Ring → Western Ghats Ascent",
    estimatedJourneyNote:
      "Illustrative estimate: ~5.5–6.5 hours by road from Bengaluru via Mysuru.",
    stopovers: [
      {
        name: "Maddur / Bidadi Breakfast Corridor",
        purpose: "Classic South Indian breakfast stop (thatte idli / Maddur vada)",
        suggestedBreak: "35 min morning break",
      },
      {
        name: "Kushalnagar / Bylakuppe",
        purpose: "Peaceful Golden Temple stop before climbing into Madikeri",
        suggestedBreak: "45 min cultural halt",
      },
    ],
    suggestedBreaks: [
      "Refuel around Kushalnagar before winding into estate roads",
      "Keep daytime driving for narrow Western Ghats estate bends",
    ],
    corridorTags: ["Western Ghats", "Coffee Estates", "Plateau-to-Hills"],
  },
  lonavala: {
    corridorLabel: "Coastal Plains → Khandala Ghat Ascent → Sahyadri Plateau",
    estimatedJourneyNote:
      "Illustrative estimate: ~2–2.5 hours by road from Mumbai or ~1.5 hours from Pune.",
    stopovers: [
      {
        name: "Expressway Food Mall",
        purpose: "Quick coffee & snack stretch before ghat curves",
        suggestedBreak: "20 min pause",
      },
      {
        name: "Khandala Ghat Viewpoint",
        purpose: "Valley mist overlook before entering Lonavala",
        suggestedBreak: "20 min photo break",
      },
    ],
    suggestedBreaks: [
      "Avoid Saturday mid-morning expressway bottlenecks by starting early",
      "Pause at Malavli if combining with Bhaja Caves",
    ],
    corridorTags: ["Sahyadris", "Expressway", "Monsoon Ghats"],
  },
  munnar: {
    corridorLabel: "Kochi Plains → Neriamangalam Forest → High-Range Tea Hills",
    estimatedJourneyNote:
      "Illustrative estimate: ~4–4.5 hours by road from Kochi as roads climb steadily.",
    stopovers: [
      {
        name: "Neriamangalam Bridge & Forest Edge",
        purpose: "River view & tea break before hairpin ascent",
        suggestedBreak: "25 min rest",
      },
      {
        name: "Cheeyappara & Valara Cascades",
        purpose: "Roadside waterfall view right along the ascent",
        suggestedBreak: "20 min stretch",
      },
    ],
    suggestedBreaks: [
      "Allow extra time on winding ghat curves for comfortable hill driving",
      "Stop briefly at spice stalls near Adimali",
    ],
    corridorTags: ["Western Ghats", "Tea Hills", "Ghat Ascent"],
  },
  jaipur: {
    corridorLabel: "Aravalli Expressway → Shahpura → Amer Valley Gate",
    estimatedJourneyNote:
      "Illustrative estimate: ~4.5–5.5 hours by road from Delhi NCR via NH-48 / Expressway.",
    stopovers: [
      {
        name: "Behror / Neemrana Highway Plaza",
        purpose: "Midway tea, meals & rest",
        suggestedBreak: "30 min break",
      },
      {
        name: "Amer Road Lake Overlook",
        purpose: "First glimpse of Amer ramparts before city check-in",
        suggestedBreak: "20 min scenic pause",
      },
    ],
    suggestedBreaks: [
      "Top up fuel before entering older Jaipur traffic pockets",
      "Prefer morning highway departures for smoother city arrival",
    ],
    corridorTags: ["NH-48", "Aravalli", "Heritage Corridor"],
  },
};

function getCorridorKey(destId: string): string {
  if (destId === "jaipur-amer") return "jaipur";
  return destId;
}

export function buildIllustrativeRoutePlan(
  startingLocation: string,
  destination: FullDestinationRecord,
  travelMode: TravelMode
): IllustrativeRoutePlan {
  const customCorridor = ILLUSTRATIVE_CORRIDORS[getCorridorKey(destination.id)];
  const originDisplay = startingLocation.trim() || destination.approxDistanceOrigin;

  const isAirOrRail = travelMode === "flight" || travelMode === "train";
  const defaultJourneyNote = isAirOrRail
    ? `Illustrative access note: Travel via ${travelMode} to the nearest hub, followed by local road transfer to ${destination.name}. Exact schedules vary by carrier.`
    : `Illustrative road guide: ${destination.approxDistanceLabel}. Actual journey duration depends on your exact starting point, route choice, and traffic.`;

  return {
    startingLocation: originDisplay,
    destinationName: destination.name,
    corridorLabel:
      customCorridor?.corridorLabel ??
      `${originDisplay} → Regional Transit Corridor → ${destination.name}`,
    approxDistanceLabel: destination.approxDistanceLabel,
    estimatedJourneyNote:
      travelMode === "car" || travelMode === "bike" || travelMode === "bus"
        ? customCorridor?.estimatedJourneyNote ?? defaultJourneyNote
        : defaultJourneyNote,
    stopovers: customCorridor?.stopovers ?? [
      {
        name: `${destination.approxDistanceOrigin} Gateway Halt`,
        purpose: "Refreshments & route check before final stretch",
        suggestedBreak: "25–30 min pause",
      },
      {
        name:
          destination.nearbyAttractions[0]?.name ??
          `${destination.name} Scenic Approach`,
        purpose: "Optional nearby stopover along the final leg",
        suggestedBreak: "30–45 min exploration",
      },
    ],
    suggestedBreaks: customCorridor?.suggestedBreaks ?? [
      "Break up drives every 2.5–3 hours for hydration and driver rest",
      "Plan arrival in daylight so local check-in and last-mile roads stay effortless",
    ],
    travelTips: destination.travelInfo.travelTips,
    mapReadyMetadata: {
      originLabel: originDisplay,
      destinationSlug: destination.slug,
      state: destination.state,
      corridorTags: customCorridor?.corridorTags ?? [
        destination.state,
        destination.categoryLabel,
      ],
    },
  };
}
