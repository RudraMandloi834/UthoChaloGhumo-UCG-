import type { DestinationDetailContent } from "@/types/destination-detail";

export const EAST_ISLANDS_DETAILS: Record<string, DestinationDetailContent> = {
  cherrapunji: {
    id: "cherrapunji",
    regionLabel: "East Khasi Hills · Meghalaya",
    heroIntro:
      "Thundering cliffside waterfalls plunging into emerald gorges, drifting cloud banks, and ancient Khasi living root bridges.",
    overview: {
      about:
        "Cherrapunji (traditionally Sohra) sits along a dramatic plateau edge in Meghalaya's East Khasi Hills. Looking out over vast canyons and lush green slopes toward the plains below, it is famed for towering waterfalls, limestone caves, and living root bridges woven by Khasi communities.",
      whatMakesSpecial:
        "Few places let you watch clouds roll directly across your walking trail before parting to reveal thousand-foot waterfalls dropping into deep forest valleys.",
      experiences: [
        "Standing above Nohkalikai Falls as mist rises from the gorge below",
        "Trekking down stone steps to Nongriat's Double Decker Living Root Bridge",
        "Walking inside ancient fossil-rich limestone caverns like Mawsmai",
        "Watching dramatic sunset cliffs from Laitlum or Wei Sawdong ridges",
      ],
      popularAttractions: [
        {
          name: "Nohkalikai Falls",
          category: "Plunge Waterfall",
          summary:
            "One of India's tallest plunge waterfalls, dropping down sheer forested cliffs into a turquoise pool.",
        },
        {
          name: "Nongriat Double Decker Root Bridge",
          category: "Living Heritage & Trek",
          summary:
            "Hand-guided rubber-tree root bridges spanning emerald forest streams deep in the valley.",
        },
        {
          name: "Mawsmai & Arwah Caves",
          category: "Natural Caves",
          summary:
            "Illuminated limestone cave passages nestled amidst misty Sohra forests.",
        },
      ],
      recommendedActivities: [
        "Full-day trek down to Nongriat root bridge & Rainbow Falls",
        "Waterfall circuit connecting Nohkalikai, Seven Sisters & Wei Sawdong",
        "Slow tea halts watching valley clouds shift across Sohra",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Road drive or shared cab from Shillong (~2 hours winding hill drive)",
        "Flights into Shillong (Umroi) or Guwahati Airport, followed by scenic road ascent",
      ],
      travelTips: [
        "Stay in Sohra for at least two nights rather than rushing a Shillong day trip—cloud visibility changes hour by hour.",
        "Start the Nongriat trek by 7:00 AM with sturdy grip shoes and light snacks.",
        "Always carry a light rain jacket and quick-dry layers.",
      ],
      importantConsiderations: [
        "Peak monsoon (June–August) brings torrential rains and dense fog that can hide canyon viewpoints completely.",
        "The Nongriat trek involves roughly 3,000+ steep stone steps each way—pace yourself comfortably.",
      ],
    },
    prosCons: {
      pros: [
        "Spectacular canyon waterfalls and one-of-a-kind living root bridges",
        "Warm Khasi hospitality and remarkably clean village surroundings",
        "Cool, misty climate far removed from mainland city heat",
      ],
      cons: [
        "Thick fog can obscure waterfall views unexpectedly, even in shoulder seasons",
        "Steep valley treks require moderate fitness and knee comfort",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Nature & Waterfall Lovers",
          reason:
            "Unmatched lush canyons, forest streams, and dramatic cliffside drops.",
        },
        {
          profile: "Friends & Active Travellers",
          reason:
            "Root-bridge treks and canyon viewpoints feel deeply rewarding.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers avoiding stairs or unpredictable rain",
          reason:
            "Key valley experiences involve steep stone steps and sudden mist.",
        },
      ],
    },
    stayPreview: [
      {
        id: "sohra-stay-1",
        name: "Sohra Plateau Ridge Cottages",
        stayType: "Sample Viewpoint Stays",
        location: "Cherrapunji Plateau",
        description:
          "Warm timber cabins positioned near open canyon rims and waterfall drives.",
      },
      {
        id: "sohra-stay-2",
        name: "Tyrna & Nongriat Village Homestays",
        stayType: "Sample Trekker Homestays",
        location: "Valley Trailhead",
        description:
          "Simple, welcoming community homes ideal for breaking up the root-bridge trek.",
      },
    ],
    eatPreview: [
      {
        id: "sohra-eat-1",
        name: "Local Khasi Kitchens",
        cuisine: "Khasi & Northeast Indian",
        specialty: "Jadoh rice, black sesame pork/veg sides & red tea",
        description:
          "Warm, comforting hillside plates often prepared fresh in small roadside kitchens.",
      },
      {
        id: "sohra-eat-2",
        name: "Highway Tea & Bamboo-Shoot Stalls",
        cuisine: "Local Mountain Snacks",
        specialty: "Pukhlein rice cakes & hot ginger tea",
        description:
          "Cozy mist-side halts between Shillong and Sohra.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Mawlynnong Village",
        category: "Community Heritage",
        approxDistance: "~80 km southeast of Sohra",
        description:
          "Renowned clean Khasi village with manicured bamboo walkways and nearby balancing rock.",
      },
      {
        name: "Dawki (Umngot River)",
        category: "River Gorge",
        approxDistance: "~85 km from Sohra",
        description:
          "Crystal-clear emerald river border waters best seen in post-monsoon winter months.",
      },
    ],
    relatedSlugs: ["coorg", "munnar", "lonavala"],
  },

  havelock: {
    id: "havelock",
    regionLabel: "Ritchie's Archipelago · Andaman & Nicobar Islands",
    heroIntro:
      "Rainforest canopy leaning over powdery white sand, calm turquoise lagoons, and unhurried island evenings far from the mainland.",
    overview: {
      about:
        "Havelock Island (officially Swaraj Dweep) is the serene jewel of the Andaman archipelago, reached by ferry from Port Blair. Dense tropical mahua forests run right down to wide crescent beaches like Radhanagar and calm coral-sheltered coves.",
      whatMakesSpecial:
        "With minimal commercial clutter and strict coastal conservation, Havelock preserves clean turquoise shallows, quiet cycling lanes, and deeply restorative island sunsets.",
      experiences: [
        "Walking barefoot at sunset along Radhanagar Beach's forest-backed shore",
        "Snorkelling over calm coral gardens near Elephant Beach",
        "Cycling along shaded village roads past coconut groves and mangroves",
        "Stargazing from dark, quiet eastern beaches after dinner",
      ],
      popularAttractions: [
        {
          name: "Radhanagar Beach (Beach No. 7)",
          category: "Signature Beach",
          summary:
            "Wide, powdery white-sand shore backed by towering tropical trees and gentle sunset surf.",
        },
        {
          name: "Kalapathar Beach",
          category: "Sunrise Coastline",
          summary:
            "Quiet eastern cove framed by black coastal rocks and bright turquoise mornings.",
        },
        {
          name: "Elephant Beach Reefs",
          category: "Snorkelling & Forest Trail",
          summary:
            "Shallow coral bay accessible via boat or a short guided mangrove forest trek.",
        },
      ],
      recommendedActivities: [
        "Introductory scuba dive or snorkelling session in clear morning water",
        "Sunrise cycling along the Kalapathar coastal road",
        "Unhurried forest-and-beach afternoons at Radhanagar",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Flights into Veer Savarkar International Airport (Port Blair), followed by high-speed catamaran ferry",
        "Pre-booked island ferries connecting Port Blair, Swaraj Dweep, and Shaheed Dweep (Neil)",
      ],
      travelTips: [
        "Keep a buffer night in Port Blair before your return flight in case rough sea swells shift ferry timings.",
        "Carry reef-safe sun protection and sufficient cash—card networks can dip on the islands.",
        "Rent a scooter to explore Kalapathar, Vijaynagar, and Radhanagar at your own pace.",
      ],
      importantConsiderations: [
        "Mobile data and Wi-Fi speeds on the islands are slower than mainland cities—treat it as a welcome digital detox.",
        "Monsoon months (May–September) bring heavy rain and occasional ferry cancellations.",
      ],
    },
    prosCons: {
      pros: [
        "Extraordinarily clean beaches, clear water, and calm tropical forests",
        "Relaxed, safe pace ideal for couples, families, and slow island breaks",
        "Fantastic beginner snorkelling and diving conditions in winter",
      ],
      cons: [
        "Requires flight + ferry coordination, making short 2-day trips impractical",
        "Patchy mobile connectivity and weather-dependent ferry schedules",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Couples & Slow Travellers",
          reason:
            "Quiet sunsets, forest-lined beaches, and low-key island evenings feel deeply restorative.",
        },
        {
          profile: "Families & Nature Lovers",
          reason:
            "Calm shallow water zones, clean beaches, and lush tropical trees.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers needing constant high-speed work connectivity or nightlife",
          reason:
            "Island internet can be intermittent and evenings wind down softly.",
        },
      ],
    },
    stayPreview: [
      {
        id: "havelock-stay-1",
        name: "Vijaynagar Lagoon Cottages",
        stayType: "Sample Beachfront Retreats",
        location: "Vijaynagar & Govind Nagar",
        description:
          "Timber cottages shaded by coconut palms facing calm eastern sunrise shores.",
      },
      {
        id: "havelock-stay-2",
        name: "Radhanagar Forest-Edge Eco Lodges",
        stayType: "Sample Boutique Nature Stays",
        location: "West Coast Canopy",
        description:
          "Quiet boutique bungalows minutes away from sunset walks on Beach No. 7.",
      },
    ],
    eatPreview: [
      {
        id: "havelock-eat-1",
        name: "Island Seafood & Garden Kitchens",
        cuisine: "Coastal Indian & Island Fresh",
        specialty: "Grilled reef fish, coconut curries & fresh tropical juices",
        description:
          "Relaxed bamboo-roofed cafés tucked along Govind Nagar and Vijaynagar roads.",
      },
      {
        id: "havelock-eat-2",
        name: "Morning Island Bakeries",
        cuisine: "Bakery & South Indian",
        specialty: "Fresh coffee, dosas & warm banana bread",
        description:
          "Easy fuel before heading out for early snorkelling or Kalapathar sunrises.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Neil Island (Shaheed Dweep)",
        category: "Neighbouring Island",
        approxDistance: "~45-minute ferry ride",
        description:
          "Smaller, ultra-calm coral island known for Natural Bridge and Laxmanpur sunset.",
      },
      {
        name: "Port Blair (Ross Island / Cellular Jail)",
        category: "Historical Gateway",
        approxDistance: "Mainland ferry hub (~55 km)",
        description:
          "Historic island capital visited at the start or end of your Andaman trip.",
      },
    ],
    relatedSlugs: ["varkala", "pondicherry", "udaipur"],
  },
};
