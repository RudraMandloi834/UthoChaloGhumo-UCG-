import type { TravelImageAsset, TravelImageKey } from "@/types/homepage";

/**
 * Modular image registry for UCG.
 * Every asset points to a verified Wikimedia Commons photograph stored locally
 * so Phase 2 can cleanly swap in a curated media CDN or verified database.
 */
export const TRAVEL_IMAGES: Record<TravelImageKey, TravelImageAsset> = {
  "hero-escape": {
    src: "/images/hero-escape.jpg",
    alt: "Turquoise waters of Pangong Lake framed by warm golden Himalayan peaks in Ladakh",
    captionLocation: "Pangong Tso, Ladakh",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "mood-mountains": {
    src: "/images/mood-mountains.jpg",
    alt: "Emerald alpine slopes and mist-kissed ridges in the Valley of Flowers, Uttarakhand",
    captionLocation: "Valley of Flowers, Uttarakhand",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "mood-beaches": {
    src: "/images/mood-beaches.jpg",
    alt: "Gentle turquoise waves washing along forest-lined Radhanagar Beach on Havelock Island",
    captionLocation: "Radhanagar Beach, Andaman",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "mood-waterfalls": {
    src: "/images/mood-waterfalls.jpg",
    alt: "Athirappilly waterfall cascading down dark basalt cliffs framed by rainforest foliage",
    captionLocation: "Athirappilly, Kerala",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "mood-roadtrips": {
    src: "/images/mood-roadtrips.jpg",
    alt: "Winding mountain highway cutting across an open high-altitude valley toward Ladakh",
    captionLocation: "Leh–Manali Highway",
    sourceName: "Wikimedia Commons",
    license: "CC BY 4.0",
  },
  "mood-adventure": {
    src: "/images/mood-adventure.jpg",
    alt: "Trekkers overlooking snow-draped Dhauladhar peaks from the grassy Triund ridge",
    captionLocation: "Triund Ridge, Himachal Pradesh",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "mood-heritage": {
    src: "/images/mood-heritage.jpg",
    alt: "Warm sandstone ramparts and domes of Amer Fort overlooking Maota Lake in Jaipur",
    captionLocation: "Amer Fort, Jaipur",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "dest-rishikesh": {
    src: "/images/dest-rishikesh.jpg",
    alt: "Lakshman Jhula suspension bridge stretching across the emerald Ganga river in Rishikesh",
    captionLocation: "Rishikesh, Uttarakhand",
    sourceName: "Wikimedia Commons",
    license: "CC BY 2.0",
  },
  "dest-coorg": {
    src: "/images/dest-coorg.jpg",
    alt: "Low clouds drifting across emerald grassy ridges of Mandalpatti in Coorg",
    captionLocation: "Mandalpatti, Coorg",
    sourceName: "Wikimedia Commons",
    license: "CC0",
  },
  "dest-udaipur": {
    src: "/images/dest-udaipur.jpg",
    alt: "White marble Lake Palace floating calmly on Lake Pichola in Udaipur",
    captionLocation: "Lake Pichola, Udaipur",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 3.0",
  },
  "dest-spiti": {
    src: "/images/dest-spiti.jpg",
    alt: "Key Monastery perched on a steep ridge above the snow-covered Spiti Valley",
    captionLocation: "Key Monastery, Spiti Valley",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "dest-hampi": {
    src: "/images/dest-hampi.jpg",
    alt: "Carved stone chariot inside the Vittala Temple complex at Hampi",
    captionLocation: "Vittala Temple, Hampi",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 3.0",
  },
  "dest-cherrapunji": {
    src: "/images/dest-cherrapunji.jpg",
    alt: "Nohkalikai Falls plunging down lush green cliff walls near Cherrapunji, Meghalaya",
    captionLocation: "Nohkalikai Falls, Meghalaya",
    sourceName: "Wikimedia Commons",
    sourceFile: "File:Nohkalikai Falls in Meghalaya, India.jpg",
    license: "CC BY-SA 4.0",
  },
  "dest-varkala": {
    src: "/images/dest-varkala.jpg",
    alt: "Golden coastline and red laterite cliffs overlooking Varkala Beach in Kerala",
    captionLocation: "Varkala Beach, Kerala",
    sourceName: "Wikimedia Commons",
    sourceFile: "File:Varkala Beach, Varkala, Kerala.jpg",
    license: "CC BY-SA 4.0",
  },
  "dest-varanasi": {
    src: "/images/dest-varanasi.jpg",
    alt: "Evening lights along Dashashwamedh Ghat and boats on the Ganga in Varanasi",
    captionLocation: "Dashashwamedh Ghat, Varanasi",
    sourceName: "Wikimedia Commons",
    sourceFile: "File:Dashashwamedh Ghat, Ganga, Varanasi.jpg",
    license: "CC BY-SA 4.0",
  },
  "weekend-pondicherry": {
    src: "/images/weekend-pondicherry.jpg",
    alt: "Evening lights along the seaside Beach Promenade and Le Café in Pondicherry",
    captionLocation: "Beach Promenade, Pondicherry",
    sourceName: "Wikimedia Commons",
    license: "CC BY 3.0",
  },
  "weekend-munnar": {
    src: "/images/weekend-munnar.jpg",
    alt: "Rolling green tea estates terraced along the misty hills of Munnar",
    captionLocation: "Munnar, Kerala",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
  "weekend-lonavala": {
    src: "/images/weekend-lonavala.jpg",
    alt: "Monsoon mist drifting past Duke's Nose cliff and Sahyadri forest near Lonavala",
    captionLocation: "Duke's Nose, Lonavala",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 2.0",
  },
  "stay-courtyard": {
    src: "/images/stay-courtyard.jpg",
    alt: "Terraced sandstone battlements and heritage pavilions at Neemrana Fort in Rajasthan",
    captionLocation: "Neemrana, Rajasthan",
    sourceName: "Wikimedia Commons",
    license: "CC BY 2.0",
  },
  "stay-backwaters": {
    src: "/images/stay-backwaters.jpg",
    alt: "Traditional wooden houseboat moored beside coconut palms on the Kerala backwaters",
    captionLocation: "Alleppey Backwaters, Kerala",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 1.0",
  },
  "eat-chai": {
    src: "/images/eat-chai.jpg",
    alt: "Two warm earthen kulhad cups filled with freshly brewed Indian masala chai",
    captionLocation: "Kulhad Masala Chai",
    sourceName: "Wikimedia Commons",
    license: "CC0",
  },
  "eat-meal": {
    src: "/images/eat-meal.jpg",
    alt: "Traditional South Indian organic thali served with rice, sambar, greens, and ragi roti",
    captionLocation: "Regional Indian Thali",
    sourceName: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
  },
};

export function getTravelImage(key: TravelImageKey): TravelImageAsset {
  return TRAVEL_IMAGES[key];
}
