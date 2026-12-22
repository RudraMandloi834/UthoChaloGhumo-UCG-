import { resolveEffectiveDays } from "@/data/planner/constants";
import type { FullDestinationRecord } from "@/types/destination-detail";
import type {
  ItineraryActivity,
  ItineraryDayPlan,
  ItinerarySlot,
  TripPreferences,
} from "@/types/trip-planner";

function makeId(day: number, slot: ItinerarySlot, idx: number): string {
  return `day-${day}-${slot.toLowerCase()}-${idx}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

export function generateItinerary(
  destination: FullDestinationRecord,
  prefs: TripPreferences,
  variantSeed = 0
): ItineraryDayPlan[] {
  const daysCount = resolveEffectiveDays(prefs);
  const attractions = destination.overview.popularAttractions;
  const activities = destination.overview.recommendedActivities;
  const experiences = destination.overview.experiences;
  const eats = destination.eatPreview;
  const nearby = destination.nearbyAttractions;

  const days: ItineraryDayPlan[] = [];

  for (let d = 1; d <= daysCount; d++) {
    const dayActivities: ItineraryActivity[] = [];
    const rot = (d - 1 + variantSeed) % Math.max(1, attractions.length);

    if (d === 1) {
      // Day 1: Arrival, calm settle-in & signature local experience
      const primaryAttraction = attractions[rot % attractions.length];
      const eveningExp =
        experiences[(d - 1 + variantSeed) % experiences.length] ??
        `Evening stroll through ${destination.name}`;
      const mealOne = eats[0];

      dayActivities.push({
        id: makeId(d, "Morning", 0),
        slot: "Morning",
        title: `Arrival from ${prefs.startingLocation || destination.approxDistanceOrigin} & check-in`,
        description: `Reach ${destination.name}, settle into your stay, and take an unhurried breather before stepping out.`,
        approxTimeLabel: "Morning · ~2 hrs settle-in",
        travelNote: `Arrive via ${prefs.travelMode} (${destination.approxDistanceLabel})`,
        notes: "",
      });

      dayActivities.push({
        id: makeId(d, "Afternoon", 1),
        slot: "Afternoon",
        title: primaryAttraction
          ? `Explore ${primaryAttraction.name}`
          : `First look around ${destination.name}`,
        description:
          primaryAttraction?.summary ??
          `Take an easy afternoon walk around central ${destination.name}.`,
        approxTimeLabel: "Afternoon · ~2.5 hrs",
        mealSuggestion: mealOne
          ? `${mealOne.name} (${mealOne.specialty})`
          : undefined,
        notes: "",
      });

      dayActivities.push({
        id: makeId(d, "Evening", 2),
        slot: "Evening",
        title: "Golden hour & unhurried local evening",
        description: eveningExp,
        approxTimeLabel: "Evening · ~2 hrs",
        mealSuggestion: eats[1]
          ? `Dinner idea: ${eats[1].name} — ${eats[1].specialty}`
          : undefined,
        notes: "",
      });
    } else if (d === daysCount && daysCount > 1) {
      // Final Day: Calm morning walk, local souvenirs/breakfast & return journey
      const finalActivity =
        activities[(d - 1 + variantSeed) % activities.length] ??
        `Morning coffee and last walk in ${destination.name}`;
      const morningEat = eats[(d + variantSeed) % eats.length];

      dayActivities.push({
        id: makeId(d, "Morning", 0),
        slot: "Morning",
        title: "Slow final morning & local breakfast",
        description: finalActivity,
        approxTimeLabel: "Morning · ~2 hrs",
        mealSuggestion: morningEat
          ? `${morningEat.name} (${morningEat.specialty})`
          : undefined,
        notes: "",
      });

      dayActivities.push({
        id: makeId(d, "Afternoon", 1),
        slot: "Afternoon",
        title: `Pack up & begin return toward ${prefs.startingLocation || "home"}`,
        description:
          "Check out calmly after lunch and leave buffer time for traffic or highway tea breaks.",
        approxTimeLabel: "Afternoon · Departure leg",
        travelNote: `Return journey by ${prefs.travelMode}`,
        notes: "",
      });
    } else {
      // Middle exploration days: Focused zone exploration without unrealistic cross-region hopping
      const spot = attractions[(d - 1 + variantSeed) % attractions.length];
      const act = activities[(d - 1 + variantSeed) % activities.length];
      const exp = experiences[(d + variantSeed) % experiences.length];
      const nearbySpot =
        d >= 3 && nearby.length > 0
          ? nearby[(d - 3 + variantSeed) % nearby.length]
          : undefined;
      const eatSpot = eats[(d + variantSeed) % eats.length];

      dayActivities.push({
        id: makeId(d, "Morning", 0),
        slot: "Morning",
        title: spot ? `Morning at ${spot.name}` : `Morning exploration`,
        description:
          spot?.summary ??
          act ??
          `Start early when light is crisp and crowds are light.`,
        approxTimeLabel: "Morning · ~2.5–3 hrs",
        notes: "",
      });

      dayActivities.push({
        id: makeId(d, "Afternoon", 1),
        slot: "Afternoon",
        title: nearbySpot
          ? `Optional nearby detour: ${nearbySpot.name}`
          : act ?? `Slow local afternoon`,
        description: nearbySpot
          ? nearbySpot.description
          : `Unwind at a relaxed pace with local food and unhurried scenery.`,
        approxTimeLabel: "Afternoon · ~2.5 hrs",
        travelNote: nearbySpot?.approxDistance,
        mealSuggestion: eatSpot
          ? `${eatSpot.name} (${eatSpot.specialty})`
          : undefined,
        notes: "",
      });

      dayActivities.push({
        id: makeId(d, "Evening", 2),
        slot: "Evening",
        title: `Evening unwind in ${destination.name}`,
        description:
          exp ??
          "Watch the sky shift at dusk and wrap up with a warm local dinner.",
        approxTimeLabel: "Evening · ~2 hrs",
        notes: "",
      });
    }

    const dayTitle =
      d === 1
        ? `Arrival & settling into ${destination.name}`
        : d === daysCount && daysCount > 1
        ? `Morning wrap-up & journey back`
        : `Exploring ${destination.name}'s signature trails & culture`;

    days.push({
      dayNumber: d,
      title: dayTitle,
      activities: dayActivities,
    });
  }

  return days;
}
