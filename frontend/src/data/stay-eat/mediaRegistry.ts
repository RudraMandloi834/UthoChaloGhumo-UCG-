import type { StayEatMediaMetadata } from "@/types/stay-eat";

export type VerifiedStayEatMediaKey =
  | "udaipur-lake-palace"
  | "kerala-houseboat"
  | "neemrana-courtyard"
  | "le-cafe-pondicherry"
  | "kulhad-chai"
  | "south-indian-thali"
  | "filter-coffee"
  | "masala-dosa"
  | "rajasthani-thali"
  | "steamed-momos";

export const VERIFIED_STAY_EAT_MEDIA: Record<
  VerifiedStayEatMediaKey,
  StayEatMediaMetadata
> = {
  "udaipur-lake-palace": {
    src: "/images/dest-udaipur.jpg",
    alt: "Taj Lake Palace rising on calm waters of Lake Pichola in Udaipur",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Udaipur_Lake_Palace.jpg",
    photographer: "user:Flicka",
    license: "CC BY-SA 3.0",
    associatedEntity: "Lake Palace / Udaipur Lakefront",
    verificationStatus: "verified-commons",
  },
  "kerala-houseboat": {
    src: "/images/stay-backwaters.jpg",
    alt: "Traditional wooden Kerala houseboat beside coconut palms",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kerala_houseboat.jpg",
    photographer: "Wesley Olson",
    license: "CC BY-SA 1.0",
    associatedEntity: "Kerala Backwater Houseboats",
    verificationStatus: "verified-commons",
  },
  "neemrana-courtyard": {
    src: "/images/stay-courtyard.jpg",
    alt: "Sandstone heritage terraces at Neemrana Fort Palace in Rajasthan",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Neemrana_fort.jpg",
    photographer: "Archit Ratan",
    license: "CC BY 2.0",
    associatedEntity: "Neemrana Fort Palace, Rajasthan",
    verificationStatus: "verified-commons",
  },
  "le-cafe-pondicherry": {
    src: "/images/weekend-pondicherry.jpg",
    alt: "Le Café along the seaside Beach Promenade in Pondicherry",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Beach_Promenade,_Pondicherry,_India.jpg",
    photographer: "Dey.sandip",
    license: "CC BY 3.0",
    associatedEntity: "Le Café, Beach Promenade, Pondicherry",
    verificationStatus: "verified-commons",
  },
  "kulhad-chai": {
    src: "/images/eat-chai.jpg",
    alt: "Two earthen kulhad cups filled with hot Indian masala chai",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Masala_chai_served_in_two_earthen_kulhad_cups_on_tray.jpg",
    photographer: "Gkm563",
    license: "CC0",
    associatedEntity: "Indian Kulhad Masala Chai",
    verificationStatus: "verified-commons",
  },
  "south-indian-thali": {
    src: "/images/eat-meal.jpg",
    alt: "South Indian organic thali served with rice, sambar, greens, and ragi roti",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:South_Indian_Organic_Thali.jpg",
    photographer: "Jugraj Singh Sehri",
    license: "CC BY-SA 4.0",
    associatedEntity: "Traditional South Indian Meal",
    verificationStatus: "verified-commons",
  },
  "filter-coffee": {
    src: "/images/eat-filter-coffee.jpg",
    alt: "Frothy South Indian filter coffee in a traditional brass dabara set",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Dabara_set_with_coffee.jpg",
    photographer: "DEEPAN RAJA .M",
    license: "CC BY-SA 4.0",
    associatedEntity: "South Indian Filter Coffee",
    verificationStatus: "verified-commons",
  },
  "masala-dosa": {
    src: "/images/eat-dosa.jpg",
    alt: "Crisp golden masala dosa served with coconut chutney and sambar",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Dosa-chutney-sambhar.jpg",
    photographer: "Roland",
    license: "CC BY 2.0",
    associatedEntity: "South Indian Masala Dosa",
    verificationStatus: "verified-commons",
  },
  "rajasthani-thali": {
    src: "/images/eat-rajasthani-thali.jpg",
    alt: "Traditional Rajasthani thali with rotis, curries, papad, and chutneys",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Famous_thali_of_rajasthan.jpg",
    photographer: "Srijon lahiri",
    license: "CC BY-SA 4.0",
    associatedEntity: "Traditional Rajasthani Thali",
    verificationStatus: "verified-commons",
  },
  "steamed-momos": {
    src: "/images/eat-momos.jpg",
    alt: "Freshly steamed Himalayan momos served hot in a bowl",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Steamed_Momos_-_KOLKATA.jpg",
    photographer: "TAPAS KUMAR HALDER",
    license: "CC BY-SA 4.0",
    associatedEntity: "Himalayan Steamed Momos",
    verificationStatus: "verified-commons",
  },
};

export function createPlaceholderMedia(
  associatedEntity: string
): StayEatMediaMetadata {
  return {
    alt: `Illustrative stay or dining concept placeholder for ${associatedEntity}`,
    associatedEntity,
    verificationStatus: "tasteful-placeholder",
  };
}
