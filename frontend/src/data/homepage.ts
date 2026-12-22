import type {
  DestinationItem,
  FooterLinkGroup,
  MoodCategory,
  NavItem,
  StayEatItem,
  WeekendEscapeItem,
  WhyUcgBenefit,
} from "@/types/homepage";

export const BRAND_INFO = {
  name: "UthoChaloGhumo",
  shortName: "UCG",
  domain: "UthoChaloGhumo.com",
  tagline: "Search Mat Karo. Bas Utho, Chalo, Ghumo! 🌍",
  taglinePlain: "Search Mat Karo. Bas Utho, Chalo, Ghumo!",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "discover", label: "Discover", href: "/discover" },
  { id: "plan-trip", label: "Plan a Trip", href: "/#plan-trip" },
  { id: "stay-eat", label: "Stay & Eat", href: "/#stay-eat" },
  { id: "my-ucg", label: "My UCG", href: "/#saved-escapes" },
];

export const HERO_CONTENT = {
  eyebrow: "Your next adventure starts here",
  headingPrimary: "Search Mat Karo.",
  headingSecondary: "Bas Utho, Chalo, Ghumo!",
  supportingText:
    "Life's too short for the same old weekends. Discover places, find your vibe and plan your next escape.",
  searchIntro: "Toh kahan chalna hai?",
  ctaLabel: "Find My Next Escape",
  imageKey: "hero-escape" as const,
  startingCitySuggestions: [
    "Delhi NCR",
    "Mumbai",
    "Bengaluru",
    "Jaipur",
    "Pune",
    "Chandigarh",
  ],
  weekendOptions: [
    { value: "this-weekend", label: "This Weekend (Fri – Sun)" },
    { value: "next-weekend", label: "Next Long Weekend (3–4 Days)" },
    { value: "next-month", label: "Sometime Next Month" },
    { value: "flexible", label: "Flexible Dates" },
  ],
  budgetOptions: [
    { value: "relaxed-value", label: "Value & Backpacker Friendly" },
    { value: "balanced-comfort", label: "Balanced Comfort" },
    { value: "boutique-treat", label: "Boutique & Slow Luxury" },
  ],
} as const;

export const MOOD_SECTION = {
  eyebrow: "Picked for your travel vibe",
  heading: "What's your travel mood?",
  supportingCopy: "Har trip ka apna vibe hota hai. Find yours.",
};

export const MOOD_CATEGORIES: MoodCategory[] = [
  {
    id: "mountains",
    title: "Mountain Escapes",
    description: "Crisp pine air, quiet trails and slow mornings above the clouds.",
    vibeTag: "Cool & Quiet",
    imageKey: "mood-mountains",
  },
  {
    id: "beaches",
    title: "Beach Vibes",
    description: "Unhurried shorelines, salt breeze and uncrowded golden hours.",
    vibeTag: "Sun & Salt",
    imageKey: "mood-beaches",
  },
  {
    id: "waterfalls",
    title: "Nature & Waterfalls",
    description: "Misty forest treks, lush valleys and cascading monsoon streams.",
    vibeTag: "Green Trails",
    imageKey: "mood-waterfalls",
  },
  {
    id: "roadtrips",
    title: "Road Trips",
    description: "Open highways, scenic ghats and roadside chai halts worth the drive.",
    vibeTag: "Windows Down",
    imageKey: "mood-roadtrips",
  },
  {
    id: "adventure",
    title: "Adventure",
    description: "Ridge hikes, river rapids and days that earn a good night's sleep.",
    vibeTag: "Active Outdoors",
    imageKey: "mood-adventure",
  },
  {
    id: "heritage",
    title: "Heritage & Culture",
    description: "Sandstone forts, living craft lanes and stories etched in stone.",
    vibeTag: "Timeless Stories",
    imageKey: "mood-heritage",
  },
];

export const DESTINATIONS_SECTION = {
  eyebrow: "Sample Discovery Guide",
  heading: "Places you'll love.",
  supportingText: "Some beautiful escapes, picked to inspire your next trip.",
  disclaimer:
    "Sample curation for Phase 1 preview. Travel distances and durations are approximate planning guides.",
};

export const RECOMMENDED_DESTINATIONS: DestinationItem[] = [
  {
    id: "rishikesh",
    name: "Rishikesh",
    region: "Uttarakhand",
    approxDistance: "~240 km from Delhi",
    suggestedDuration: "2–3 days",
    description:
      "Riverside ghats, Ganga rapids and quiet foothill cafés where mornings start slow.",
    moodId: "adventure",
    imageKey: "dest-rishikesh",
    isSampleNote: "Sample trip card",
  },
  {
    id: "coorg",
    name: "Coorg (Kodagu)",
    region: "Karnataka",
    approxDistance: "~265 km from Bengaluru",
    suggestedDuration: "2–3 days",
    description:
      "Mist-draped hills, shade-grown coffee estates and rainy trails through the Western Ghats.",
    moodId: "mountains",
    imageKey: "dest-coorg",
    isSampleNote: "Sample trip card",
  },
  {
    id: "udaipur",
    name: "Udaipur",
    region: "Rajasthan",
    approxDistance: "~395 km from Jaipur",
    suggestedDuration: "3 days",
    description:
      "Calm lakes framed by Aravalli ridges, sandstone courtyards and sunset boat rides.",
    moodId: "heritage",
    imageKey: "dest-udaipur",
    isSampleNote: "Sample trip card",
  },
  {
    id: "spiti",
    name: "Spiti Valley",
    region: "Himachal Pradesh",
    approxDistance: "~410 km from Chandigarh",
    suggestedDuration: "5–6 days",
    description:
      "High-altitude desert roads, ancient hilltop monasteries and crystal-clear night skies.",
    moodId: "roadtrips",
    imageKey: "dest-spiti",
    isSampleNote: "Sample trip card",
  },
  {
    id: "hampi",
    name: "Hampi",
    region: "Karnataka",
    approxDistance: "~340 km from Bengaluru",
    suggestedDuration: "2–3 days",
    description:
      "Granite boulder landscapes, Vijayanagara ruins and peaceful riverside sunsets.",
    moodId: "heritage",
    imageKey: "dest-hampi",
    isSampleNote: "Sample trip card",
  },
  {
    id: "cherrapunji",
    name: "Cherrapunji (Sohra)",
    region: "Meghalaya",
    approxDistance: "~55 km from Shillong",
    suggestedDuration: "2–3 days",
    description:
      "Dramatic cliffside waterfalls, drifting clouds and lush Khasi hillside trails.",
    moodId: "waterfalls",
    imageKey: "dest-cherrapunji",
    isSampleNote: "Sample trip card",
  },
];

export const WEEKEND_SECTION = {
  eyebrow: "Weekend plans? We've got you.",
  heading: "Your weekend deserves better plans.",
  supportingCopy: "Close to home, far from the usual routine.",
  helperNote: "Chalo, explore something new!",
};

export const WEEKEND_ESCAPES: WeekendEscapeItem[] = [
  {
    id: "pondicherry",
    title: "Pondicherry Promenade",
    region: "Puducherry · ~150 km from Chennai",
    windowLabel: "2-Day Coastal Reset",
    summary:
      "Early morning sea walks, quiet boulevard cafés and a slower coastal rhythm.",
    imageKey: "weekend-pondicherry",
  },
  {
    id: "munnar",
    title: "Munnar Tea Hills",
    region: "Kerala · ~130 km from Kochi",
    windowLabel: "2–3 Day Hill Drive",
    summary:
      "Winding green slopes, cool mountain mist and unhurried estate viewpoints.",
    imageKey: "weekend-munnar",
  },
  {
    id: "lonavala",
    title: "Sahyadri Ridges & Lonavala",
    region: "Maharashtra · ~85 km from Mumbai",
    windowLabel: "Quick 48-Hour Break",
    summary:
      "Monsoon fog over basalt cliffs, forest trails and hot bhutta at the viewpoints.",
    imageKey: "weekend-lonavala",
  },
];

export const TRIP_PLANNER_BANNER = {
  eyebrow: "Upcoming UCG Smart Planner",
  heading: "From 'Kahan chalein?' to 'Trip sorted!'",
  supportingCopy:
    "Tell us your vibe, budget and travel plans. We'll help you put together a getaway that makes sense.",
  ctaLabel: "Plan My Trip",
  highlights: [
    "Match your travel pace & preferred budget tier",
    "Balance travel hours with actual rest & exploration",
    "Keep stays, food stops & viewpoints in one calm plan",
  ],
};

export const STAY_EAT_SECTION = {
  eyebrow: "Discover places worth the journey",
  heading: "Good stays. Great food. Better memories.",
  supportingText: "Find places to stay and spots worth stopping for.",
};

export const STAY_EAT_ITEMS: StayEatItem[] = [
  {
    id: "heritage-stay",
    kind: "Stay",
    title: "Heritage Courtyards & Hill Forts",
    location: "Rajasthan & Foothills · Sample Inspiration",
    description:
      "Characterful sandstone stays with quiet terraces, morning sun and local hospitality.",
    tag: "Character Stays",
    imageKey: "stay-courtyard",
  },
  {
    id: "backwater-stay",
    kind: "Stay",
    title: "Waterside & Nature Retreats",
    location: "Kerala Backwaters · Sample Inspiration",
    description:
      "Slow, unhurried mornings surrounded by palms, calm waters and zero city rush.",
    tag: "Slow Escapes",
    imageKey: "stay-backwaters",
  },
  {
    id: "highway-chai",
    kind: "Eat",
    title: "Kulhad Chai & Trailside Stops",
    location: "Highway & Hill Routes · Sample Inspiration",
    description:
      "The simple joy of stopping mid-journey for freshly brewed masala chai and conversation.",
    tag: "Roadside Rituals",
    imageKey: "eat-chai",
  },
  {
    id: "regional-thali",
    kind: "Eat",
    title: "Authentic Regional Kitchens",
    location: "Across India · Sample Inspiration",
    description:
      "Wholesome, home-style regional plates that let you taste the place you're visiting.",
    tag: "Local Flavours",
    imageKey: "eat-meal",
  },
];

export const WHY_UCG_SECTION = {
  eyebrow: "Built for real Indian travellers",
  heading: "Travel planning, minus the headache.",
  supportingCopy:
    "Less tabs, less guesswork — just clear inspiration tailored to how you actually like to travel.",
};

export const WHY_UCG_BENEFITS: WhyUcgBenefit[] = [
  {
    id: "mood-discovery",
    title: "Discover places matching your interests.",
    description:
      "Start with how you want to feel — calm hills, coastal air, or open roads — instead of scrolling endless lists.",
    iconName: "compass",
  },
  {
    id: "budget-time",
    title: "Plan trips around your budget and time.",
    description:
      "Realistic weekend and long-weekend ideas shaped around your starting city, days off and comfort level.",
    iconName: "wallet",
  },
  {
    id: "stays-food",
    title: "Explore stays, food and nearby attractions.",
    description:
      "Thoughtful stays, regional food stops and nearby sights brought together in one clean discovery flow.",
    iconName: "utensils",
  },
  {
    id: "transparent-insights",
    title: "Get transparent information and useful travel insights.",
    description:
      "Honest context without clutter, inflated promises or noisy marketplace pop-ups.",
    iconName: "shield",
  },
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    heading: "Explore UCG",
    links: [
      { label: "Discover", href: "/discover" },
      { label: "Plan a Trip", href: "/#plan-trip" },
      { label: "Stay & Eat", href: "/#stay-eat" },
    ],
  },
  {
    heading: "Company & Trust",
    links: [
      { label: "About UCG", href: "/#why-ucg" },
      { label: "Contact", href: "#footer-info" },
      { label: "Privacy Policy", href: "#footer-info" },
      { label: "Terms", href: "#footer-info" },
    ],
  },
];
