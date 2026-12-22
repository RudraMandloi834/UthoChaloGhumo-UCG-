import type { DestinationDetailContent } from "@/types/destination-detail";

export const SOUTH_WEST_DETAILS: Record<string, DestinationDetailContent> = {
  coorg: {
    id: "coorg",
    regionLabel: "Kodagu Highlands · Western Ghats, Karnataka",
    heroIntro:
      "Rolling emerald hills wrapped in morning fog, shade-grown coffee estates, and unhurried Kodava hospitality in the Western Ghats.",
    overview: {
      about:
        "Coorg (officially Kodagu) is a misty highland district in southern Karnataka famed for endless coffee and pepper plantations, forest ridges, and the headwaters of the Cauvery River.",
      whatMakesSpecial:
        "Instead of a single crowded mall road, Coorg spreads peacefully across green estate valleys—making early morning estate walks and misty hill viewpoints the heart of every trip.",
      experiences: [
        "Watching low clouds drift across the grassy hills of Mandalpatti",
        "Walking beneath silver-oak shade inside a working coffee & cardamom estate",
        "Listening to waterfalls and forest streams after the rains",
        "Tasting rich filter coffee and traditional Kodava dishes",
      ],
      popularAttractions: [
        {
          name: "Mandalpatti Viewpoint",
          category: "Hill Ridge",
          summary:
            "Breezy green crest near Madikeri offering sweeping Western Ghats mist views.",
        },
        {
          name: "Abbey Falls",
          category: "Waterfall",
          summary:
            "Cascading forest waterfall surrounded by private coffee and spice estates.",
        },
        {
          name: "Dubare & Kushalnagar Valley",
          category: "River & Culture",
          summary:
            "Quiet Cauvery riverbanks and nearby Namdroling Tibetan monastery.",
        },
      ],
      recommendedActivities: [
        "Guided coffee plantation & spice-trail walk",
        "Sunrise jeep or trek outing to Mandalpatti",
        "Slow homestay afternoons with estate-grown coffee",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Road drive from Bengaluru or Mysuru via scenic state highways",
        "Overnight intercity buses to Madikeri or Kushalnagar",
        "Nearest rail/air hubs at Mysuru, Kannur, or Mangaluru followed by cab",
      ],
      travelTips: [
        "Book an estate homestay slightly outside Madikeri town for true forest-and-coffee quiet.",
        "Head to Mandalpatti right around sunrise before midday fog or weekend jeeps stack up.",
        "Carry light rain gear outside peak summer—Western Ghats weather shifts fast.",
      ],
      importantConsiderations: [
        "Peak monsoon (July–August) brings heavy rain and leeches on forest trails, though hills look dramatic.",
        "Local 4x4 jeeps are usually needed for the final steep stretch up to Mandalpatti.",
      ],
    },
    prosCons: {
      pros: [
        "Ideal 2–3 day weekend escape from Bengaluru and Mysuru",
        "Lush coffee-estate atmosphere with calm, restorative pace",
        "Great balance of light treks, viewpoints, and homestyle food",
      ],
      cons: [
        "Public transit between scattered estate sights is limited; a car or cab helps",
        "Long weekends see heavy traffic along the Bengaluru–Mysuru–Madikeri corridor",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Couples & Slow Travellers",
          reason:
            "Misty verandas, plantation walks, and zero city urgency make it deeply relaxing.",
        },
        {
          profile: "Families & Friends",
          reason:
            "Easy road drive from Bengaluru with nature viewpoints suitable across ages.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers looking for nightlife or compact walkable town life",
          reason:
            "Attractions are spread across hilly estates and wind down early in the evening.",
        },
      ],
    },
    stayPreview: [
      {
        id: "coorg-stay-1",
        name: "Madikeri Coffee Estate Homestays",
        stayType: "Sample Plantation Stays",
        location: "Around Madikeri & Galibeedu",
        description:
          "Veranda cottages nestled inside working arabica and robusta estates.",
      },
      {
        id: "coorg-stay-2",
        name: "Virajpet Forest-Edge Retreats",
        stayType: "Sample Boutique Nature Stays",
        location: "Southern Kodagu",
        description:
          "Quiet timber lodges surrounded by thick Western Ghats canopy.",
      },
    ],
    eatPreview: [
      {
        id: "coorg-eat-1",
        name: "Traditional Kodava Kitchens",
        cuisine: "Kodava Regional",
        specialty: "Akki roti, bamboo shoot curry & pandi curry",
        description:
          "Earthy, spice-rich home-style Coorg plates often served fresh at estate stays.",
      },
      {
        id: "coorg-eat-2",
        name: "Estate Filter Coffee Stops",
        cuisine: "South Indian & Bakery",
        specialty: "Fresh roasted Coorg filter coffee & homemade chocolates",
        description:
          "Warm highway and town stops perfect after cool ridge mornings.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Namdroling Monastery (Bylakuppe)",
        category: "Cultural Landmark",
        approxDistance: "~35 km east of Madikeri",
        description:
          "Peaceful Tibetan settlement and Golden Temple along the Mysuru road.",
      },
      {
        name: "Tadiandamol Peak",
        category: "Trekking",
        approxDistance: "~35 km from Madikeri",
        description:
          "Kodagu's highest summit offering shola grassland and forest trail views.",
      },
    ],
    relatedSlugs: ["munnar", "cherrapunji", "lonavala"],
  },

  udaipur: {
    id: "udaipur",
    regionLabel: "Mewar & Aravalli Lakes · Rajasthan",
    heroIntro:
      "Marble palaces shimmering across Lake Pichola, quiet Aravalli sunset hills, and sandstone haveli lanes made for slow evenings.",
    overview: {
      about:
        "Udaipur sits cupped inside gentle Aravalli hills in southern Rajasthan, built around a connected network of serene lakes. Known as the City of Lakes, it trades desert austerity for water reflections, whitewashed ghats, and ornate Mewar architecture.",
      whatMakesSpecial:
        "Evenings along Lake Pichola's ghats—watching lights glow across the Lake Palace and Aravalli ridges—give Udaipur one of the most romantic, calm urban rhythms in India.",
      experiences: [
        "Golden-hour boat rides across Lake Pichola past Jag Mandir",
        "Exploring the courtyards and balconies of the City Palace",
        "Watching dusk settle over the lakes from Monsoon Palace (Sajjangarh) or Karni Mata",
        "Sipping masala chai on rooftop haveli terraces in the old city",
      ],
      popularAttractions: [
        {
          name: "Lake Pichola & Gangaur Ghat",
          category: "Lakefront & Heritage",
          summary:
            "Udaipur's heart, lined with historic ghats and framed by the iconic marble Lake Palace.",
        },
        {
          name: "City Palace Complex",
          category: "Royal Architecture",
          summary:
            "Sprawling Mewar palace overlooking the lake with mosaic courtyards and museum halls.",
        },
        {
          name: "Fateh Sagar & Sahelion Ki Bari",
          category: "Promenade & Gardens",
          summary:
            "Breezy lakeside promenade beloved by locals for evening walks and street snacks.",
        },
      ],
      recommendedActivities: [
        "Old-city heritage walk around Lal Ghat and Bagore Ki Haveli",
        "Lakeside sunset watching at Ambrai Ghat",
        "Day excursion to Kumbhalgarh Fort walls",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Direct domestic flights to Maharana Pratap Airport (Dabok)",
        "Overnight trains and road expressways from Jaipur, Delhi NCR, and Ahmedabad",
      ],
      travelTips: [
        "Stay near Lal Ghat or Chandpole if you love walking to ghats, cafés, and City Palace.",
        "Old-city lanes are narrow—use autos or walk rather than driving a large car inside.",
        "Visit Sajjangarh roughly an hour before sunset for soft Aravalli views.",
      ],
      importantConsiderations: [
        "November–February is peak season; book central haveli rooms well in advance.",
        "Lake water levels look fullest right after monsoon (September–February).",
      ],
    },
    prosCons: {
      pros: [
        "Scenic lake-and-hill setting rarely seen in arid Rajasthan",
        "Walkable old-city ghats filled with calm rooftop dining",
        "Well-suited for both romantic escapes and multi-generational family trips",
      ],
      cons: [
        "Peak winter weekends bring crowded palace queues and narrow-lane traffic",
        "Summer (April–June) can be quite warm midday",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Couples & Slow Travellers",
          reason:
            "Lake reflections, quiet rooftop dinners, and heritage walks set an unhurried tone.",
        },
        {
          profile: "Families",
          reason:
            "Palaces, boat rides, and clean lakeside promenades work smoothly for all ages.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Backcountry adventure seekers",
          reason:
            "Udaipur focuses on heritage, lakes, and leisure rather than rugged wilderness.",
        },
      ],
    },
    stayPreview: [
      {
        id: "udaipur-stay-1",
        name: "Lal Ghat Heritage Havelis",
        stayType: "Sample Boutique Stays",
        location: "Lake Pichola East Bank",
        description:
          "Intimate sandstone rooms featuring painted arches and lake-facing terraces.",
      },
      {
        id: "udaipur-stay-2",
        name: "Fateh Sagar Hillside Retreats",
        stayType: "Sample Calm Retreats",
        location: "Aravalli Foothills",
        description:
          "Spacious gardens and quieter drives just outside the old walled lanes.",
      },
    ],
    eatPreview: [
      {
        id: "udaipur-eat-1",
        name: "Lakeside Rooftop Terraces",
        cuisine: "Mewari & North Indian",
        specialty: "Dal baati, gatte & sunset tea",
        description:
          "Candlelit terraces overlooking City Palace and Lake Pichola.",
      },
      {
        id: "udaipur-eat-2",
        name: "Fateh Sagar Promenade Stalls",
        cuisine: "Local Street Snacks",
        specialty: "Kulhad coffee, poha & street chaat",
        description:
          "Casual local evening hangout right along the breezy lake wall.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Kumbhalgarh Fort",
        category: "Hilltop Heritage",
        approxDistance: "~85 km north of Udaipur",
        description:
          "Dramatic Mewar fortress famed for its sweeping 36-km stone wall across the Aravallis.",
      },
      {
        name: "Ranakpur Jain Temple",
        category: "Architectural Marvel",
        approxDistance: "~95 km northwest",
        description:
          "Intricately carved 15th-century marble pillared temple in a quiet valley.",
      },
    ],
    relatedSlugs: ["jaipur-amer", "hampi", "pondicherry"],
  },

  hampi: {
    id: "hampi",
    regionLabel: "Tungabhadra Basin · Vijayanagara, Karnataka",
    heroIntro:
      "Surreal granite boulder hills, 14th-century Vijayanagara temples, and peaceful riverside sunsets along the Tungabhadra.",
    overview: {
      about:
        "Hampi is a UNESCO World Heritage landscape in northern Karnataka where ruins of the grand Vijayanagara Empire sit scattered amidst giant ochre boulders, banana plantations, and the winding Tungabhadra River.",
      whatMakesSpecial:
        "Unlike enclosed single monuments, Hampi feels like an open-air playground of ancient carved pillars, temple bazaars, and climbable boulder viewpoints.",
      experiences: [
        "Cycling between Vittala Temple's Stone Chariot and the Royal Enclosure",
        "Climbing Matanga Hill before dawn to watch mist rise over the boulders",
        "Crossing the river or drifting past granite banks at sunset",
        "Exploring ancient stepwells and lotus pavilions in calm afternoon light",
      ],
      popularAttractions: [
        {
          name: "Vittala Temple Complex",
          category: "Sculptural Heritage",
          summary:
            "Home to the iconic carved Stone Chariot and resonant musical stone pillars.",
        },
        {
          name: "Virupaksha Temple & Hampi Bazaar",
          category: "Living Heritage",
          summary:
            "Ancient active temple complex anchoring the main village and river steps.",
        },
        {
          name: "Lotus Mahal & Elephant Stables",
          category: "Royal Enclosure",
          summary:
            "Indo-Islamic sandstone pavilions set within peaceful manicured lawns.",
        },
      ],
      recommendedActivities: [
        "Renting a bicycle or scooter to loop the southern ruins",
        "Sunrise boulder climb at Matanga Hill or Anjanadri Hill",
        "Sunset watching at Hemakuta Hill temple pavilions",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Overnight trains into Hosapete Junction (~13 km from Hampi), followed by auto",
        "Road drive via NH 50 / NH 48 from Bengaluru or Hyderabad",
        "Regional flights into Hubballi or Jindal Vijaynagar (Toranagallu)",
      ],
      travelTips: [
        "Rent a cycle or scooter—distances between Vittala Temple, Royal Enclosure, and Hampi Bazaar add up quickly on foot.",
        "Start sightseeing by 7:00 AM and rest indoors during the sunny 12:30–3:30 PM hours.",
        "Carry a sun hat, sunglasses, and refillable water bottle.",
      ],
      importantConsiderations: [
        "Temperatures soar sharply between March and June; November–February is vastly more comfortable.",
        "River coracle crossings can pause during high Tungabhadra water levels.",
      ],
    },
    prosCons: {
      pros: [
        "Extraordinary boulder-and-ruin scenery unique in India",
        "Budget-friendly hostels, homestays, and easy bike exploration",
        "Deeply photogenic sunrises and sunsets with calm village vibes",
      ],
      cons: [
        "Very hot midday sun across open stone ruins outside winter months",
        "Evening dining choices are laid-back rather than urban fine dining",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Solo Travellers & Backpackers",
          reason:
            "Social cafés, affordable stays, and easy cycle-friendly exploration.",
        },
        {
          profile: "History & Photography Lovers",
          reason:
            "Every hilltop reveals centuries-old stone carvings against dramatic granite boulders.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers sensitive to heat or rough terrain",
          reason:
            "Extensive outdoor walking on stone steps and sun-exposed ruins is central to Hampi.",
        },
      ],
    },
    stayPreview: [
      {
        id: "hampi-stay-1",
        name: "Anegundi & Sanapur Homestays",
        stayType: "Sample Village Stays",
        location: "Across the Tungabhadra",
        description:
          "Quiet paddy-field guesthouses surrounded by serene boulder ridges.",
      },
      {
        id: "hampi-stay-2",
        name: "Kamalapura Heritage Cottages",
        stayType: "Sample Comfortable Stays",
        location: "Near Royal Enclosure",
        description:
          "Spacious garden stays convenient for early morning drives to Vittala Temple.",
      },
    ],
    eatPreview: [
      {
        id: "hampi-eat-1",
        name: "Hampi Bazaar Rooftop Cafés",
        cuisine: "South Indian & Backpacker Café",
        specialty: "Banana pancakes, dosas & fresh lime soda",
        description:
          "Breezy cushions and shaded seating facing Virupaksha gopuram and boulders.",
      },
      {
        id: "hampi-eat-2",
        name: "Local North Karnataka Meals",
        cuisine: "Regional Vegetarian",
        specialty: "Jolada rotti, ennegai & spiced chutneys",
        description:
          "Wholesome local thalis available in nearby Hosapete and Kamalapura.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Anegundi Historic Village",
        category: "Heritage Village",
        approxDistance: "North bank across the Tungabhadra",
        description:
          "Older settlement predating Hampi with quiet lanes, craft initiatives, and riverbanks.",
      },
      {
        name: "Daroji Sloth Bear Sanctuary",
        category: "Wildlife Reserve",
        approxDistance: "~20 km southeast of Hampi",
        description:
          "Scrub-forest rocky sanctuary best visited from watchtowers in late afternoon.",
      },
    ],
    relatedSlugs: ["udaipur", "jaipur-amer", "varanasi"],
  },

  pondicherry: {
    id: "pondicherry",
    regionLabel: "Coromandel Coast · Puducherry",
    heroIntro:
      "Quiet mustard-yellow colonial streets, breezy Bay of Bengal sunrises along Rock Beach, and unhurried neighbourhood cafés.",
    overview: {
      about:
        "Pondicherry (Puducherry) blends Tamil coastal culture with French-era grid-iron streets in White Town. Designed for slow walking and cycling, it trades big-city rush for shaded boulevards, seaside promenades, and nearby experimental Auroville.",
      whatMakesSpecial:
        "You can watch fishermen launch boats at sunrise from the Promenade, step into quiet tree-lined French Quarter lanes, and spend the afternoon browsing bakeries and pottery studios.",
      experiences: [
        "Evening and dawn vehicle-free strolls along Goubert Avenue (Beach Promenade)",
        "Cycling or walking through White Town's bougainvillea-draped streets",
        "Quiet reflection inside Sri Aurobindo Ashram and nearby Auroville",
        "Slow café lunches mixing South Indian filter coffee with French pastries",
      ],
      popularAttractions: [
        {
          name: "Rock Beach & Promenade",
          category: "Coastal Walk",
          summary:
            "Iconic 1.5 km seaside boulevard open solely to pedestrians during morning and evening hours.",
        },
        {
          name: "White Town (French Quarter)",
          category: "Architecture & Walk",
          summary:
            "Clean gridded streets lined with ochre villas, cafés, and boutique courtyards.",
        },
        {
          name: "Paradise & Serenity Beaches",
          category: "Sandy Shores",
          summary:
            "Clean sandy stretches just north and south of town for relaxed morning visits.",
        },
      ],
      recommendedActivities: [
        "Early morning sunrise walk along Rock Beach",
        "Guided heritage walk through White Town and Tamil Quarter",
        "Day visit to Auroville Visitor Centre and local craft studios",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Scenic East Coast Road (ECR) drive or bus from Chennai",
        "Direct trains into Puducherry station or nearby Villupuram Junction",
      ],
      travelTips: [
        "Explore White Town on foot or rented bicycle—parking cars along narrow heritage lanes is tricky.",
        "Rock Beach is rocky rather than swimmable; head to Serenity or Paradise Beach for sandy water access.",
        "Reserve popular courtyard cafés ahead on weekend evenings.",
      ],
      importantConsiderations: [
        "Mid-April to June and late October–November (northeast monsoon) bring heat or heavy coastal showers.",
        "Weekend influx from Chennai and Bengaluru raises Saturday footfall in White Town.",
      ],
    },
    prosCons: {
      pros: [
        "Effortless 2-day coastal getaway from Chennai and Bengaluru",
        "Charming pedestrian streets, seaside promenade, and standout cafés",
        "Balanced mix of leisure, coastal air, and creative workshops",
      ],
      cons: [
        "Main town promenade is rocky—sandy beaches lie 15–25 minutes outside centre",
        "Compact White Town can feel busy on long weekends",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Couples & Slow Travellers",
          reason:
            "Sunrises by the sea, quiet cafés, and pretty walkable lanes make it an easy reset.",
        },
        {
          profile: "Solo Travellers & Creatives",
          reason:
            "Safe walkable streets, bookstores, bakeries, and nearby Auroville studios.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Mountain or wildlife adventure seekers",
          reason:
            "Pondicherry is a gentle coastal town rather than an active wilderness destination.",
        },
      ],
    },
    stayPreview: [
      {
        id: "pondicherry-stay-1",
        name: "White Town Courtyard Villas",
        stayType: "Sample Heritage Stays",
        location: "French Quarter",
        description:
          "Shuttered colonial-style townhouses with leafy inner courtyards near the Promenade.",
      },
      {
        id: "pondicherry-stay-2",
        name: "Auroville & Serenity Beach Eco-Stays",
        stayType: "Sample Quiet Coastal Stays",
        location: "North Pondicherry / ECR",
        description:
          "Laid-back garden guesthouses minutes away from sandy coastal mornings.",
      },
    ],
    eatPreview: [
      {
        id: "pondicherry-eat-1",
        name: "White Town Boulangeries & Cafés",
        cuisine: "French Bakery & Café",
        specialty: "Croissants, wood-fired tarts & cold brew",
        description:
          "Sunlit heritage verandas built for unhurried weekend brunches.",
      },
      {
        id: "pondicherry-eat-2",
        name: "Tamil Quarter Mess & Coastal Kitchens",
        cuisine: "Tamil & Franco-Pondicherrian",
        specialty: "Fish curry, appam & filter coffee",
        description:
          "Warm local kitchens serving coastal classics just across the canal.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Auroville Visitor Centre",
        category: "Community & Gardens",
        approxDistance: "~12 km north of White Town",
        description:
          "Forested experimental township with craft boutiques and tranquil walking paths.",
      },
      {
        name: "Pichavaram Mangrove Forest",
        category: "Backwater Nature",
        approxDistance: "~75 km south along the coast",
        description:
          "Lush mangrove waterways explored quietly by wooden rowboat.",
      },
    ],
    relatedSlugs: ["varkala", "havelock-island", "udaipur"],
  },

  munnar: {
    id: "munnar",
    regionLabel: "Kannan Devan Hills · Idukki, Kerala",
    heroIntro:
      "Velvet carpets of manicured tea gardens rolling across misty Western Ghats ridges, crisp air, and winding valley roads.",
    overview: {
      about:
        "Munnar sits high in Kerala's Western Ghats at the confluence of three mountain streams. Once a summer retreat, its sweeping Kannan Devan Hills remain covered in lush green tea plantations, eucalyptus groves, and shola forests.",
      whatMakesSpecial:
        "The sheer uninterrupted scale of Munnar's emerald tea terraces—especially when morning fog drifts cleanly between the ridges—creates one of South India's calmest drives.",
      experiences: [
        "Winding along tea-covered hills toward Top Station and Kundala",
        "Spotting Nilgiri tahr on grassy slopes inside Eravikulam National Park",
        "Sipping fresh high-grown Orthodox tea straight from estate gardens",
        "Waking up to cool mountain silence inside spice-garden homestays",
      ],
      popularAttractions: [
        {
          name: "Eravikulam National Park",
          category: "Highland Wildlife",
          summary:
            "Protected rolling grasslands overlooking Anamudi peak and home to endangered Nilgiri tahr.",
        },
        {
          name: "Top Station & Mattupetty Valley",
          category: "Viewpoints & Tea Estates",
          summary:
            "Classic high-altitude viewpoints perched along the Kerala–Tamil Nadu ridge.",
        },
        {
          name: "Tea Museum (Nallathanni)",
          category: "Heritage & Craft",
          summary:
            "Walkthrough of Munnar's century-old tea processing history and tasting.",
        },
      ],
      recommendedActivities: [
        "Sunrise ridge walk or jeep trip near Kolukkumalai",
        "Unhurried scenic drive along Mattupetty–Top Station",
        "Spice-garden walk around Chinnakanal or Suryanelli",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Scenic hill drive from Kochi (Cochin International Airport / Ernakulam) or Madurai",
        "KSRTC intercity buses connecting Kochi, Aluva, and Munnar town",
      ],
      travelTips: [
        "Stay in Chinnakanal, Pallivasal, or Suryanelli rather than congested Munnar town centre for better tea views.",
        "Start early for Eravikulam National Park to beat bus queues.",
        "Pack a warm sweater for nights—temperatures dip pleasantly even when plains are hot.",
      ],
      importantConsiderations: [
        "Eravikulam National Park usually closes briefly in early spring (around Feb–Mar) for Nilgiri tahr calving season.",
        "Heavy monsoon rains (June–August) can cause misted-out viewpoints and occasional road caution.",
      ],
    },
    prosCons: {
      pros: [
        "Iconic, soothing tea-plantation scenery within easy reach of Kochi",
        "Pleasant cool weather across most of the year",
        "Great fit for couples, families, and relaxed scenic drives",
      ],
      cons: [
        "Main Munnar town streets and Mattupetty road bottleneck during peak holidays",
        "Curves along hill roads can feel slow for motion-sensitive travellers",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Couples & Families",
          reason:
            "Cool breezes, lush views, and cozy hillside resorts suit calm multi-age trips.",
        },
        {
          profile: "Nature & Photography Lovers",
          reason:
            "Rolling tea slopes, mist-filled valleys, and endemic Western Ghats flora.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers seeking energetic nightlife or beaches",
          reason:
            "Evenings in Munnar are quiet, cool, and best spent indoors over tea.",
        },
      ],
    },
    stayPreview: [
      {
        id: "munnar-stay-1",
        name: "Tea-Estate Hillside Cottages",
        stayType: "Sample Nature Stays",
        location: "Chinnakanal & Devikulam",
        description:
          "Balcony rooms looking straight across terraced tea slopes and valley mist.",
      },
      {
        id: "munnar-stay-2",
        name: "Pallivasal Spice-Garden Homestays",
        stayType: "Sample Warm Homestays",
        location: "Pallivasal Valley",
        description:
          "Family-hosted cottages tucked beside cardamom groves and mountain streams.",
      },
    ],
    eatPreview: [
      {
        id: "munnar-eat-1",
        name: "Kerala Hill-Town Kitchens",
        cuisine: "Kerala Regional",
        specialty: "Appam with vegetable/chicken stew & parotta",
        description:
          "Comforting, mildly spiced local breakfasts and warm evening curries.",
      },
      {
        id: "munnar-eat-2",
        name: "Estate Tea Tasting Rooms",
        cuisine: "Artisanal Tea & Snacks",
        specialty: "High-range Orthodox tea & cardamom biscuits",
        description:
          "Simple estate stops overlooking lush green hills.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Athirappilly Waterfalls",
        category: "Waterfall",
        approxDistance: "~145 km west toward Thrissur",
        imageKey: "mood-waterfalls",
        description:
          "Dramatic rainforest cascade along the Chalakudy river en route from central Kerala.",
      },
      {
        name: "Thekkady (Periyar Reserve)",
        category: "Forest & Spice Hills",
        approxDistance: "~90 km south via spice hills",
        description:
          "Forested wildlife sanctuary lake and aromatic cardamom plantations.",
      },
    ],
    relatedSlugs: ["coorg", "varkala", "cherrapunji"],
  },

  lonavala: {
    id: "lonavala",
    regionLabel: "Sahyadri Range · Maharashtra",
    heroIntro:
      "Basalt cliffs emerging through monsoon fog, ancient rock-cut Buddhist caves, and crisp hill-station drives right between Mumbai and Pune.",
    overview: {
      about:
        "Lonavala and neighbouring Khandala perch atop the Sahyadri ghats along the Mumbai–Pune corridor. Famous for lush monsoon greenery, steep cliff overlooks like Duke's Nose, and 2nd-century BCE rock-cut caves, they offer the quickest mountain reset in western India.",
      whatMakesSpecial:
        "Within under two hours from Mumbai or Pune, the Sahyadri plateau opens into dramatic cliff valleys, cascading seasonal streams, and ancient cave sanctuaries.",
      experiences: [
        "Hiking out to Duke's Nose cliff overlooking the Sahyadri valley",
        "Stepping inside the tranquil rock-cut halls of Bhaja and Karla Caves",
        "Driving misty ghat curves followed by hot bhutta and chai",
        "Exploring nearby Pawna Lake's open shoreline hills",
      ],
      popularAttractions: [
        {
          name: "Duke's Nose (Nagphani)",
          category: "Cliff Viewpoint & Hike",
          summary:
            "Distinctive basalt cliff crest beloved for panoramic valley fog and moderate ridge treks.",
        },
        {
          name: "Bhaja & Karla Caves",
          category: "Ancient Heritage",
          summary:
            "Remarkably preserved ancient rock-cut Buddhist chaitya halls carved into the hillside.",
        },
        {
          name: "Rajmachi & Lohagad Forts",
          category: "Hilltop Forts",
          summary:
            "Historic Maratha hill forts offering rewarding green-season hikes.",
        },
      ],
      recommendedActivities: [
        "Morning hike to Lohagad Fort or Duke's Nose",
        "Historical visit to Bhaja Caves",
        "Quiet sunset picnic near Pawna Lake",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Quick drive via Mumbai–Pune Expressway",
        "Frequent suburban/intercity trains into Lonavala Railway Station",
      ],
      travelTips: [
        "Skip main market traffic by staying near Pawna, Malavli, or quiet Khandala lanes.",
        "Start early on monsoon Saturdays—Expressway ghats and Tiger Point get busy by noon.",
        "Wear good grip shoes if hiking in July–September.",
      ],
      importantConsiderations: [
        "Monsoon weekends bring heavy crowds and traffic jams near Bhushi Dam and Lion's Point.",
        "March–May turns hills dry and warm compared to monsoon and winter.",
      ],
    },
    prosCons: {
      pros: [
        "Unbeatable 1–2 day proximity to both Mumbai and Pune",
        "Lush monsoon cliffs, waterfalls, and authentic rock-cut cave heritage",
        "Easy access by both train and expressway",
      ],
      cons: [
        "Popular monsoon viewpoints get very crowded on Saturdays and Sundays",
        "Summer landscapes are drier with fewer flowing streams",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Friends & Weekend Trekkers",
          reason:
            "Fort trails, cliff ridges, and easy expressway drives make spontaneous group trips effortless.",
        },
        {
          profile: "Families from Mumbai / Pune",
          reason:
            "Short travel time with pleasant hillside stays and heritage caves.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers wanting remote, silent wilderness on monsoon weekends",
          reason:
            "Main viewpoints draw large weekend crowds during peak rains unless you stick to quiet trails.",
        },
      ],
    },
    stayPreview: [
      {
        id: "lonavala-stay-1",
        name: "Pawna & Malavli Hillside Villas",
        stayType: "Sample Nature Stays",
        location: "Pawna Valley",
        description:
          "Open-lawn cottages overlooking calm lake waters and Sahyadri fort silhouettes.",
      },
      {
        id: "lonavala-stay-2",
        name: "Khandala Ridge Retreats",
        stayType: "Sample Boutique Stays",
        location: "Khandala",
        description:
          "Quiet tree-lined properties tucked off the old highway near valley overlooks.",
      },
    ],
    eatPreview: [
      {
        id: "lonavala-eat-1",
        name: "Ghat-Side Chai & Bhutta Halts",
        cuisine: "Maharashtrian Monsoon Classics",
        specialty: "Roasted corn, kanda bhaji & hot masala chai",
        description:
          "Simple roadside ritual made unforgettable by cool Sahyadri fog.",
      },
      {
        id: "lonavala-eat-2",
        name: "Local Chikki & Maharashtrian Thalis",
        cuisine: "Local Sweets & Comfort Food",
        specialty: "Fresh peanut chikki, pithla-bhakri & misal",
        description:
          "Classic Lonavala market snacks and hearty highway lunches.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Pawna Lake",
        category: "Lake & Hills",
        approxDistance: "~20 km southeast of Lonavala",
        description:
          "Scenic reservoir bordered by Lohagad, Tikona, and Tung hill forts.",
      },
      {
        name: "Kamshet Paragliding Ridges",
        category: "Outdoor Adventure",
        approxDistance: "~18 km east",
        description:
          "Breezy open hills popular for seasonal tandem paragliding.",
      },
    ],
    relatedSlugs: ["coorg", "cherrapunji", "munnar"],
  },

  varkala: {
    id: "varkala",
    regionLabel: "Malabar Coast Cliffs · Thiruvananthapuram, Kerala",
    heroIntro:
      "Dramatic red laterite cliffs meeting the Arabian Sea, relaxed cliff-top cafés, and golden-hour surf along Kerala's coastline.",
    overview: {
      about:
        "Varkala is a laid-back coastal town in southern Kerala distinguished by towering red laterite cliffs rising straight beside Papanasam Beach. A pedestrian cliff-top path links small guesthouses, surf schools, and sea-facing cafés overlooking the waves below.",
      whatMakesSpecial:
        "Unlike flat beaches elsewhere, watching the Arabian Sea from fifty feet up on Varkala's breezy red cliff path gives every sunrise and sunset a dramatic natural stage.",
      experiences: [
        "Walking the paved North Cliff trail above rolling Arabian Sea surf",
        "Trying beginner morning surf sessions or yoga by the sea",
        "Exploring quieter Black Beach and nearby Edava coastal lagoons",
        "Ending the day with grilled coastal seafood and sea breeze",
      ],
      popularAttractions: [
        {
          name: "Varkala North Cliff & Papanasam Beach",
          category: "Cliff & Beach",
          summary:
            "Scenic coastal promenade lined with palm trees, stalls, and steps down to the sand.",
        },
        {
          name: "Kappil Beach & Backwater Drive",
          category: "Lagoon & Coast",
          summary:
            "Narrow coastal road separating calm backwaters from the open sea just north of town.",
        },
        {
          name: "Janardanaswamy Temple",
          category: "Coastal Heritage",
          summary:
            "Centuries-old hillside shrine located just above the southern beach stretch.",
        },
      ],
      recommendedActivities: [
        "Cliff-top sunrise coffee and evening sunset walks",
        "Beginner surf lesson in calm winter swells",
        "Kayaking through nearby Paravur/Kappil backwaters",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Direct trains into Varkala Sivagiri Railway Station",
        "Flights into Trivandrum International Airport (~45 km south), followed by cab",
        "Coastal drive or bus from Kochi and Kollam",
      ],
      travelTips: [
        "North Cliff is lively and walkable; stay near Odayam or South Cliff if you prefer extra peace.",
        "Always check lifeguard flags before swimming—Arabian Sea currents here can be strong.",
        "Plan an evening drive along the Kappil backwater-sea strip.",
      ],
      importantConsiderations: [
        "Monsoon months (June–August) bring rough seas and closed cliff-edge shacks.",
        "Reaching the sand from North Cliff requires walking down steep stone steps.",
      ],
    },
    prosCons: {
      pros: [
        "Distinctive red-cliff seascape unlike typical flat beach towns",
        "Walkable, friendly solo-traveller and surf atmosphere",
        "Easy rail access directly to Varkala station",
      ],
      cons: [
        "Steep cliff stairs can challenge guests with knee or mobility issues",
        "Heavy rain shuts down beach swimming during southwest monsoon",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Solo Travellers & Couples",
          reason:
            "Walkable cliff cafés, sunset views, and calm surf mornings create an easygoing vibe.",
        },
        {
          profile: "Slow & Wellness Travellers",
          reason:
            "Great base for yoga, Ayurvedic resets, and reading by the ocean.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers wanting calm lake-flat swimming pools everywhere",
          reason:
            "Beach waves can be strong, and cliff stairs separate rooms from the shore.",
        },
      ],
    },
    stayPreview: [
      {
        id: "varkala-stay-1",
        name: "North Cliff Sea-View Cottages",
        stayType: "Sample Cliff Stays",
        location: "North Cliff Walkway",
        description:
          "Breezy palm-shaded rooms perched directly along the pedestrian cliff path.",
      },
      {
        id: "varkala-stay-2",
        name: "Odayam Beachfront Guesthouses",
        stayType: "Sample Quiet Beach Stays",
        location: "Odayam Coast",
        description:
          "Calm coastal homes steps from quieter sandy coves away from main café crowds.",
      },
    ],
    eatPreview: [
      {
        id: "varkala-eat-1",
        name: "Cliff-Top Coastal Cafés",
        cuisine: "Kerala Coastal & Café",
        specialty: "Fresh grilled catch, smoothie bowls & Kerala coffee",
        description:
          "Open-air seating perched above the waves—built for golden-hour sunsets.",
      },
      {
        id: "varkala-eat-2",
        name: "Local Banana-Leaf Sadhya & Tea Shops",
        cuisine: "Traditional Kerala",
        specialty: "Puttu-kadala, avial & pazham pori",
        description:
          "Honest local flavours found a short walk inland from the cliff.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Alleppey (Alappuzha) Backwaters",
        category: "Backwaters",
        approxDistance: "~115 km north along the coast",
        imageKey: "stay-backwaters",
        description:
          "Tranquil palm-lined canals and traditional wooden houseboat waterways.",
      },
      {
        name: "Jatayu Earth's Center (Chadayamangalam)",
        category: "Landmark",
        approxDistance: "~28 km inland",
        description:
          "Hilltop rock park featuring a monumental sculpture overlooking Kerala hills.",
      },
    ],
    relatedSlugs: ["pondicherry", "munnar", "havelock-island"],
  },
};
