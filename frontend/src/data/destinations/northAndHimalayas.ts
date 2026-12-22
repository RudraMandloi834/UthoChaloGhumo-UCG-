import type { DestinationDetailContent } from "@/types/destination-detail";

export const NORTH_HIMALAYAS_DETAILS: Record<
  string,
  DestinationDetailContent
> = {
  rishikesh: {
    id: "rishikesh",
    regionLabel: "Garhwal Foothills · Uttarakhand",
    heroIntro:
      "Where the emerald Ganga leaves the Shivalik hills, blending brisk morning rapids with quiet riverfront cafés and suspension bridges.",
    overview: {
      about:
        "Rishikesh sits in the Himalayan foothills of Uttarakhand along the banks of the Ganga. It draws both adventure seekers heading out onto river rapids and travellers looking for a calm reset along quiet ghats, forest trails, and foothill ashram lanes.",
      whatMakesSpecial:
        "Very few towns let you spend the morning navigating Class III–IV river rapids and the evening watching diya lamps drift across the Ganga at Triveni Ghat, all within a compact, walkable stretch.",
      experiences: [
        "Walking across Ram Jhula and watching the river breeze pass through Swarg Ashram",
        "Morning or sunset Ganga Aarti along the riverfront steps",
        "Unhurried café hours overlooking the river valley in Tapovan",
        "White-water rafting stretches along the Shivpuri–Nim Beach corridor",
      ],
      popularAttractions: [
        {
          name: "Triveni Ghat",
          category: "Riverfront & Ritual",
          summary:
            "A lively confluence ghat known for evening Ganga Aarti and peaceful morning steps.",
        },
        {
          name: "Ram Jhula & Swarg Ashram",
          category: "Footbridge & Walk",
          summary:
            "Pedestrian suspension bridge connecting bookshops, ghats, and quiet riverside walkways.",
        },
        {
          name: "Beatles Ashram (Chaurasi Kutia)",
          category: "Culture & Forest",
          summary:
            "Abandoned meditation domes set amidst Rajaji forest edge with murals and quiet pathways.",
        },
      ],
      recommendedActivities: [
        "White-water rafting & cliff-side river stops (seasonal)",
        "Early morning riverside yoga or meditation drop-in",
        "Short forest waterfall trail toward Neer Garh",
        "Café-hopping and sunset photography around Tapovan",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Road drive or intercity bus via NH 334 from Delhi NCR / Haridwar",
        "Train to Haridwar Junction followed by a short local cab or auto",
        "Flights to Jolly Grant Airport (Dehradun), followed by a road transfer",
      ],
      travelTips: [
        "Stay around Tapovan or Jonk if you prefer quieter cafés and rafting access; stay near Swarg Ashram for walkable ghats.",
        "Start river drives early on weekends to skip highway bottlenecks near Haridwar.",
        "Carry a light jacket for river evenings even in shoulder months.",
      ],
      importantConsiderations: [
        "River rafting usually pauses during peak monsoon months (roughly July–August) for safety.",
        "Alcohol and non-vegetarian food are traditionally restricted inside municipal limits.",
        "Weekend highway traffic from Delhi NCR can extend typical road journeys.",
      ],
    },
    prosCons: {
      pros: [
        "Easy 2–3 day weekend reach from Delhi NCR and nearby northern cities",
        "Balanced mix of outdoor adventure, river scenery, and slow café culture",
        "Wide range of budget hostels, riverside camps, and boutique retreats",
      ],
      cons: [
        "Main bridge approaches and Tapovan lanes get congested on long weekends",
        "Summer afternoons (May–June) can feel warm down in the valley",
        "Monsoon shuts down rafting and makes steep waterfall paths slippery",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Friends & Adventure Lovers",
          reason:
            "Rafting stretches, riverside camps, and foothill trails make it an energetic group getaway.",
        },
        {
          profile: "Solo Travellers",
          reason:
            "Walkable bridges, social hostels, and calm yoga-friendly cafés feel welcoming solo.",
        },
        {
          profile: "Slow & Spiritual Travellers",
          reason:
            "Dawn river walks and evening ghat rituals offer a grounded, reflective pace.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers seeking nightlife",
          reason:
            "Evenings wind down calmly around ghats and cafés rather than late-night clubs.",
        },
        {
          profile: "Mobility-sensitive elders on Tapovan slopes",
          reason:
            "Several ghats, bridges, and upper Tapovan stays involve steep pedestrian steps.",
        },
      ],
    },
    stayPreview: [
      {
        id: "rishikesh-stay-1",
        name: "Tapovan Foothill Homestays & Hostels",
        stayType: "Sample Budget / Boutique Stays",
        location: "Tapovan & Upper Jonk",
        description:
          "Quiet balcony stays tucked slightly above the main road, convenient for cafés and morning walks.",
      },
      {
        id: "rishikesh-stay-2",
        name: "Swarg Ashram Riverside Guesthouses",
        stayType: "Sample Calm Riverfront Stays",
        location: "Swarg Ashram Bank",
        description:
          "Peaceful lanes steps away from the river ghats with easy pedestrian bridge access.",
      },
    ],
    eatPreview: [
      {
        id: "rishikesh-eat-1",
        name: "River-View Breakfast & Bakery Cafés",
        cuisine: "Café & Continental / Indian",
        specialty: "Sourdough toast, herbal teas & fresh fruit bowls",
        description:
          "Relaxed hillside terraces along Tapovan and Laxman Jhula Road built for slow mornings.",
      },
      {
        id: "rishikesh-eat-2",
        name: "Old Ghat Sweet & Snack Stalls",
        cuisine: "North Indian Vegetarian",
        specialty: "Aloo puri, jalebi & hot kulhad chai",
        description:
          "Simple, comforting local plates near Triveni Ghat and Ram Jhula market lanes.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Haridwar (Har Ki Pauri)",
        category: "Spiritual Heritage",
        approxDistance: "~25 km south along the Ganga",
        description:
          "Historic riverfront ghat and bustling old bazaar at the plains gateway.",
      },
      {
        name: "Rajaji Tiger Reserve (Chilla Range)",
        category: "Wildlife & Forest",
        approxDistance: "~20 km from Rishikesh",
        description:
          "Sal forest tracks at the Shivalik foothills known for wild elephants and birdlife.",
      },
      {
        name: "Devprayag Confluence",
        category: "Scenic River Drive",
        approxDistance: "~70 km upstream",
        description:
          "Dramatic mountain confluence where the Bhagirathi and Alaknanda meet to form the Ganga.",
      },
    ],
    relatedSlugs: ["varanasi", "spiti-valley", "jaipur-amer"],
  },

  spiti: {
    id: "spiti",
    regionLabel: "Trans-Himalayan Cold Desert · Himachal Pradesh",
    heroIntro:
      "Wind-carved valleys, 1,000-year-old mud-brick monasteries, and quiet high-altitude villages beneath razor-clear night skies.",
    overview: {
      about:
        "Spiti Valley is a high-altitude cold desert valley in northeastern Himachal Pradesh bordering Tibet. Surrounded by towering barren ridges and fed by glacial rivers, its scattered whitewashed villages move to an unhurried mountain rhythm.",
      whatMakesSpecial:
        "Few road trips in India transition so dramatically from pine valleys into stark, lunar-like Trans-Himalayan plateaus dotted with ancient Tibetan Buddhist monasteries.",
      experiences: [
        "Approaching Key Monastery perched high above the braided Spiti River",
        "Mailing postcards from Hikkim and gazing over fossils near Langza",
        "Stargazing in crisp, light-pollution-free mountain air",
        "Sharing butter tea and local stews in family-run mud-brick homestays",
      ],
      popularAttractions: [
        {
          name: "Key Monastery (Kye Gompa)",
          category: "Monastic Heritage",
          summary:
            "Centuries-old hillside monastery complex offering panoramic views across the valley.",
        },
        {
          name: "Langza & Hikkim Villages",
          category: "High-Altitude Culture",
          summary:
            "Quiet plateau villages famed for giant Buddha statues, fossil trails, and high-altitude post office.",
        },
        {
          name: "Dhankar Monastery",
          category: "Cliffside Heritage",
          summary:
            "Historic fort-monastery overlooking the confluence of the Spiti and Pin rivers.",
        },
      ],
      recommendedActivities: [
        "Slow multi-day overland circuit via Shimla–Kinnaur or Manali–Atal Tunnel",
        "Acclimatized day walks between Komic, Hikkim, and Langza",
        "Exploring Pin Valley's green summer trails",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Self-drive SUV or hired mountain taxi via Shimla–Kinnaur (gradual elevation gain)",
        "Seasonal highway access via Manali–Kunzum Pass (typically summer/early autumn)",
        "HRTC mountain buses connecting Shimla, Reckong Peo, and Kaza",
      ],
      travelTips: [
        "Enter via the Shimla–Kinnaur route if possible so your body acclimatizes gradually to the altitude.",
        "Carry sufficient cash, basic first-aid, warm layers, and sun protection—ATMs in Kaza can run dry.",
        "Keep a buffer day in your plan for mountain road clearances or weather shifts.",
      ],
      importantConsiderations: [
        "High altitudes (above 3,600–4,200 m) require calm pacing and hydration to avoid altitude sickness.",
        "Kunzum Pass closes for long stretches in winter due to snow; winter travel is rugged and sub-zero.",
        "Mobile connectivity outside Kaza can be patchy depending on carrier.",
      ],
    },
    prosCons: {
      pros: [
        "Unmatched raw Trans-Himalayan landscapes and serene monastic atmosphere",
        "Warm local homestay hospitality and minimal commercial clutter",
        "Bucket-list mountain road trip with unforgettable stargazing",
      ],
      cons: [
        "Long, demanding mountain drives not suited for rushed 2–3 day breaks",
        "High elevation and sparse medical facilities require careful preparation",
        "Seasonal pass closures limit full-circuit access outside May–October",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Road Trippers & Adventure Lovers",
          reason:
            "Winding cliff roads, high passes, and remote villages reward patient overland explorers.",
        },
        {
          profile: "Photographers & Solo Travellers",
          reason:
            "Dramatic golden-hour light, quiet monasteries, and welcoming homestay tables.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Short-weekend travellers",
          reason:
            "Travel time alone takes multiple days; rushing increases altitude discomfort.",
        },
        {
          profile: "Travellers needing resort luxury or smooth highways",
          reason:
            "Expect simple homestays, bumpy mountain stretches, and unpredictable weather.",
        },
      ],
    },
    stayPreview: [
      {
        id: "spiti-stay-1",
        name: "Kaza Boutique Eco-Stays",
        stayType: "Sample Basecamp Stays",
        location: "Kaza Town",
        description:
          "Warm timber-and-stone guesthouses serving as a comfortable base for day loops.",
      },
      {
        id: "spiti-stay-2",
        name: "Langza & Kibber Village Homestays",
        stayType: "Sample Cultural Homestays",
        location: "Upper Spiti Villages",
        description:
          "Traditional family homes offering thick blankets, home-cooked meals, and valley views.",
      },
    ],
    eatPreview: [
      {
        id: "spiti-eat-1",
        name: "Kaza Bakery & Mountain Cafés",
        cuisine: "Tibetan & Café Fare",
        specialty: "Thukpa, steamed momos & sea-buckthorn juice",
        description:
          "Cozy small-town cafés where road trippers swap route updates over hot bowls.",
      },
      {
        id: "spiti-eat-2",
        name: "Homestay Kitchen Tables",
        cuisine: "Traditional Spitian",
        specialty: "Tsampa, local rajma-chawal & salted butter tea",
        description:
          "Simple, hearty warmth prepared fresh by host families at high altitude.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Pin Valley National Park",
        category: "Mountain Valley",
        approxDistance: "~45 km from Kaza",
        description:
          "Green summer valley famous for Mud village, wildflowers, and alpine trails.",
      },
      {
        name: "Tabo Monastery",
        category: "Ancient Heritage",
        approxDistance: "~48 km southeast of Kaza",
        description:
          "Over a millennium old mud-walled monastery complex with preserved murals.",
      },
      {
        name: "Chandratal Lake",
        category: "Alpine Lake",
        description:
          "Crescent-shaped high-altitude glacial lake accessible off the Kunzum Pass road in summer.",
      },
    ],
    relatedSlugs: ["pangong-tso", "rishikesh", "cherrapunji"],
  },

  varanasi: {
    id: "varanasi",
    regionLabel: "Eastern Ganga Plains · Uttar Pradesh",
    heroIntro:
      "Dawn oars cutting across quiet river mist, centuries-old stone ghats, and narrow lanes humming with classical music and street food.",
    overview: {
      about:
        "Varanasi (Kashi) is one of the world's oldest continuously inhabited cities, curving along the western bank of the Ganga. Life revolves around more than eighty riverfront ghats where morning rituals, boatmen, pilgrims, and artisans meet.",
      whatMakesSpecial:
        "No other Indian city concentrates centuries of living ritual, riverside architecture, Banarasi handloom heritage, and culinary warmth into a single crescent-shaped riverfront.",
      experiences: [
        "Drifting past Assi to Manikarnika Ghat in a wooden rowboat at sunrise",
        "Watching the synchronized evening Ganga Aarti at Dashashwamedh Ghat",
        "Wandering narrow old-city galis lined with silk weavers and sweet shops",
        "Visiting serene Buddhist ruins at nearby Sarnath",
      ],
      popularAttractions: [
        {
          name: "Dashashwamedh & Assi Ghats",
          category: "Riverfront & Ritual",
          summary:
            "Iconic riverfront steps anchoring Varanasi's dawn Subah-e-Banaras and evening aarti.",
        },
        {
          name: "Kashi Vishwanath Corridor",
          category: "Sacred Heritage",
          summary:
            "Historic temple precinct linking the Ganga directly to one of India's most revered shrines.",
        },
        {
          name: "Sarnath",
          category: "Buddhist Heritage",
          summary:
            "Quiet archaeological park and Dhamek Stupa just outside the old city rush.",
        },
      ],
      recommendedActivities: [
        "Sunrise boat ride starting from Assi Ghat",
        "Guided heritage walk through Vishwanath Gali and weaver quarters",
        "Evening street-food trail sampling kachori-sabzi, tamatar chaat, and malaiyo",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Direct flights to Lal Bahadur Shastri Airport (Babatpur)",
        "Express and Vande Bharat trains into Varanasi Junction / Banaras station",
        "Road connectivity from Lucknow, Prayagraj, and nearby eastern cities",
      ],
      travelTips: [
        "Wake up before sunrise at least one morning—the ghats are calmest and most magical between 5:30 and 8:00 AM.",
        "Wear comfortable slip-off footwear for ghats, boats, and temple visits.",
        "Base yourself near Assi Ghat if you want a quieter riverfront atmosphere with easy walks.",
      ],
      importantConsiderations: [
        "Old-city lanes near Dashashwamedh are pedestrian-only or narrow; expect brisk walking and crowds.",
        "Monsoon floods (typically July–September) submerge lower ghats and pause boat rides.",
        "Festival weeks like Dev Deepavali draw massive crowds—plan months ahead if visiting then.",
      ],
    },
    prosCons: {
      pros: [
        "Deeply evocative cultural, spiritual, and culinary heritage unlike anywhere else",
        "Well connected by air and rail to major Indian metros",
        "Rewarding for walkers, photographers, and food enthusiasts",
      ],
      cons: [
        "High sensory intensity, traffic, and crowds near central ghats",
        "Peak summer heat (April–June) makes daytime exploring tiring",
        "Persistent touts around popular ghats require calm polite boundaries",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Culture & Heritage Seekers",
          reason:
            "Living traditions, classical music roots, and centuries-old ghats at every turn.",
        },
        {
          profile: "Solo & Slow Travellers",
          reason:
            "Dawn river walks, chai by Assi Ghat, and unhurried mornings reward mindful exploration.",
        },
        {
          profile: "Food Lovers",
          reason:
            "Distinctive Banarasi breakfast kachoris, chaats, lassi, and winter malaiyo.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers wanting quiet resorts or empty beaches",
          reason:
            "Varanasi is vibrant, dense, and bustling rather than secluded.",
        },
      ],
    },
    stayPreview: [
      {
        id: "varanasi-stay-1",
        name: "Assi Ghat Boutique Guesthouses",
        stayType: "Sample Riverfront Stays",
        location: "Assi Ghat Area",
        description:
          "Calm heritage houses and sunlit terraces within steps of the morning ghat steps.",
      },
      {
        id: "varanasi-stay-2",
        name: "Restored Old-City Havelis",
        stayType: "Sample Heritage Stays",
        location: "Central Ghats",
        description:
          "Intimate courtyard rooms perched directly above the river with rooftop Ganga views.",
      },
    ],
    eatPreview: [
      {
        id: "varanasi-eat-1",
        name: "Old-City Kachori & Chaat Corners",
        cuisine: "Banarasi Street Food",
        specialty: "Kachori-sabzi, tamatar chaat & kulhad lassi",
        description:
          "Time-honoured morning and evening stalls tucked near Godowlia and Lanka.",
      },
      {
        id: "varanasi-eat-2",
        name: "Assi Ghat Riverfront Cafés",
        cuisine: "North Indian & Café",
        specialty: "Ginger lemon honey tea & thalis",
        description:
          "Relaxed stops after sunrise boat rides with peaceful neighborhood seating.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Sarnath Archaeological Site",
        category: "Buddhist Heritage",
        approxDistance: "~10 km northeast of Varanasi",
        description:
          "Serene monastery ruins, Ashoka pillar remnants, and museum.",
      },
      {
        name: "Ramnagar Fort",
        category: "Historic Fort",
        approxDistance: "~14 km across the Ganga",
        description:
          "18th-century sandstone riverside fort overlooking the eastern bank.",
      },
    ],
    relatedSlugs: ["rishikesh", "hampi", "udaipur"],
  },

  "jaipur-amer": {
    id: "jaipur-amer",
    regionLabel: "Dhundhar & Aravalli Hills · Rajasthan",
    heroIntro:
      "Golden sandstone ramparts rising above Maota Lake, intricate stepwells, and terracotta bazaars rich in craft and culinary tradition.",
    overview: {
      about:
        "Jaipur and its historic hilltop citadel of Amer blend Rajput military architecture with planned walled-city markets. Just north of the Pink City, Amer's sandstone walls wind along Aravalli ridges above tranquil stepwells and lakes.",
      whatMakesSpecial:
        "You can explore quiet 16th-century courtyards and geometric stepwells in the Aravalli hills by morning, then browse block-print studios and bustling johari bazaars by afternoon.",
      experiences: [
        "Walking up the cobbled ramparts of Amer Fort at opening hour",
        "Admiring the criss-cross staircase symmetry at Panna Meena ka Kund",
        "Sunset skyline views across Jaipur from Nahargarh Fort",
        "Tasting traditional Rajasthani thalis and kachoris in the old walled city",
      ],
      popularAttractions: [
        {
          name: "Amer Fort & Maota Lake",
          category: "Hilltop Fort",
          summary:
            "Expansive sandstone palace complex featuring Sheesh Mahal and sweeping Aravalli ramparts.",
        },
        {
          name: "Panna Meena ka Kund",
          category: "Historic Stepwell",
          summary:
            "Restored 16th-century octagonal stepwell nestled calmly behind Amer town.",
        },
        {
          name: "Hawa Mahal & Old City Bazaars",
          category: "Walled City Heritage",
          summary:
            "Iconic honeycomb façade surrounded by textile, gemstone, and pottery lanes.",
        },
      ],
      recommendedActivities: [
        "Early morning Amer Fort & Jaigarh ridge circuit",
        "Block-printing or blue-pottery craft studio visit",
        "Golden-hour drive up to Nahargarh Fort",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Expressway drive via NH 48 / Delhi–Mumbai Expressway from Delhi NCR",
        "Fast rail connections (Shatabdi / Vande Bharat) into Jaipur Junction",
        "Direct domestic flights into Jaipur International Airport",
      ],
      travelTips: [
        "Reach Amer Fort early in the morning for cooler light and fewer tour buses.",
        "Pair Amer Fort with Panna Meena ka Kund and Anokhi Museum on foot while in Amer.",
        "Prefer walking or e-rickshaws inside the narrow walled-city bazaars.",
      ],
      importantConsiderations: [
        "April through June brings intense Rajasthan heat—stick to October–March if possible.",
        "Long weekends see heavy traffic around Hawa Mahal and Amer Road.",
      ],
    },
    prosCons: {
      pros: [
        "Effortless 2–3 day road or rail weekend from Delhi NCR",
        "Rich mix of monumental forts, craft heritage, and standout local food",
        "Excellent stays across every budget—from hostels to restored havelis",
      ],
      cons: [
        "Popular monument entrances can get crowded mid-day in winter peak season",
        "Summer midday heat limits outdoor fort walking",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Families & First-Time Heritage Travellers",
          reason:
            "Accessible transport, grand architecture, and comfortable stays for all age groups.",
        },
        {
          profile: "Couples & Friends",
          reason:
            "Sunset ridge forts, courtyard cafés, and lively craft shopping.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Travellers seeking cool forests or waterfalls",
          reason:
            "Jaipur is a vibrant arid-hill city rather than a lush nature retreat.",
        },
      ],
    },
    stayPreview: [
      {
        id: "jaipur-stay-1",
        name: "Restored Heritage Havelis",
        stayType: "Sample Boutique Stays",
        location: "Bani Park & Civil Lines",
        description:
          "Tree-shaded courtyard rooms blending traditional arches with calm modern comfort.",
      },
      {
        id: "jaipur-stay-2",
        name: "Amer Valley Boutique Retreats",
        stayType: "Sample Hill-Edge Stays",
        location: "Amer Road & Kukas",
        description:
          "Peaceful stays tucked near the Aravalli foothills away from downtown traffic.",
      },
    ],
    eatPreview: [
      {
        id: "jaipur-eat-1",
        name: "Traditional Rajasthani Thali Dining",
        cuisine: "Rajasthani",
        specialty: "Dal baati churma, gatte ki sabzi & ker sangri",
        description:
          "Warm, slow-paced regional meals showcasing desert grains and spices.",
      },
      {
        id: "jaipur-eat-2",
        name: "Walled-City Morning Kachori & Lassi",
        cuisine: "Jaipur Street Classics",
        specialty: "Pyaaz kachori, mirchi vada & kulhad lassi",
        description:
          "Iconic old-city stops along MI Road and Johari Bazaar.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Jaigarh Fort",
        category: "Hilltop Fortification",
        approxDistance: "Connected above Amer Fort ridge",
        description:
          "Elevated military fort overlooking Amer with panoramic valley walls.",
      },
      {
        name: "Sambhar Salt Lake",
        category: "Open Landscape",
        approxDistance: "~80 km west of Jaipur",
        description:
          "Expansive inland salt flats and winter migratory bird habitat.",
      },
    ],
    relatedSlugs: ["udaipur", "hampi", "rishikesh"],
  },

  "leh-pangong": {
    id: "leh-pangong",
    regionLabel: "High-Altitude Ladakh · Union Territory of Ladakh",
    heroIntro:
      "Shifting sapphire waters framed by sunlit ochre mountains at over 4,200 metres—one of India's most unforgettable high-altitude road journeys.",
    overview: {
      about:
        "Pangong Tso stretches across eastern Ladakh at roughly 4,225 metres, reached after dramatic mountain passes from Leh. Paired with Leh's whitewashed monasteries and apricot-lined valleys, it offers a vast, quiet sense of scale.",
      whatMakesSpecial:
        "Few landscapes match the contrast between Pangong's electric blue-green water and the stark golden-brown Changthang mountains surrounding it.",
      experiences: [
        "Spending your first two days acclimatizing slowly in Leh's cafes and monasteries",
        "Crossing high mountain passes like Chang La toward Pangong Tso",
        "Watching the lake shift from pale turquoise to deep cobalt across the afternoon",
        "Exploring Sham Valley and Nubra's sand dunes on a multi-day loop",
      ],
      popularAttractions: [
        {
          name: "Pangong Tso Shoreline",
          category: "High-Altitude Lake",
          summary:
            "Brackish glacial lake famous for clear reflections and migratory birds in summer.",
        },
        {
          name: "Thiksey & Hemis Monasteries",
          category: "Ladakhi Heritage",
          summary:
            "Hillside monastic complexes near Leh showcasing prayer halls and valley vistas.",
        },
        {
          name: "Leh Old Town & Shanti Stupa",
          category: "Town & Viewpoint",
          summary:
            "Walkable hilltop stupa and mud-brick heritage lanes overlooking the Stok range.",
        },
      ],
      recommendedActivities: [
        "Gradual 48-hour acclimatization in Leh before heading to Pangong",
        "Overland road circuit connecting Leh, Nubra Valley, and Pangong Tso",
        "Evening stargazing in crystal-clear Ladakh air",
      ],
    },
    travelInfo: {
      suitableModes: [
        "Flights into Kushok Bakula Rimpochee Airport (Leh), followed by local cab circuits",
        "Overland summer road trip via Manali–Leh or Srinagar–Leh Highways",
      ],
      travelTips: [
        "Never rush straight to Pangong on Day 1—rest in Leh first so your body adapts safely to altitude.",
        "Carry windproof layers even in July–August; lake winds drop temperatures sharply after sunset.",
        "Check local inner-line / protected-area permit requirements before departing Leh.",
      ],
      importantConsiderations: [
        "Extreme altitude requires genuine acclimatization and hydration; avoid strenuous exertion early on.",
        "Lakeside accommodation is mostly seasonal camps/homestays; winter freezes the lake and limits access.",
        "Highway routes via Manali and Srinagar open seasonally (typically late May to September/October).",
      ],
    },
    prosCons: {
      pros: [
        "Awe-inspiring Himalayan scale, vivid lake colours, and serene monasteries",
        "Iconic summer road-trip territory with well-established local driver networks",
        "Warm Ladakhi homestay culture and unforgettable night skies",
      ],
      cons: [
        "Requires 6+ days minimum due to acclimatization and long valley drives",
        "High altitude can cause discomfort if itinerary is rushed",
        "Limited phone signal and basic heating near the lake",
      ],
    },
    travellerFit: {
      greatFor: [
        {
          profile: "Road Trippers & Adventure Travellers",
          reason:
            "High passes, vast valleys, and remote camps create an unforgettable expedition feel.",
        },
        {
          profile: "Friends & Photographers",
          reason:
            "Dramatic changing light across the lake and mountains all day long.",
        },
      ],
      lessIdealFor: [
        {
          profile: "Short-weekend travellers or infants/altitude-sensitive guests",
          reason:
            "High elevation and long rugged drives make short stays unsafe and tiring.",
        },
      ],
    },
    stayPreview: [
      {
        id: "leh-stay-1",
        name: "Leh Garden Homestays & Boutique Inns",
        stayType: "Sample Acclimatization Stays",
        location: "Leh Valley",
        description:
          "Quiet Ladakhi-style stone and mud-brick stays framed by poplar trees and mountain views.",
      },
      {
        id: "leh-stay-2",
        name: "Spangmik & Merak Lakeside Homestays",
        stayType: "Sample Simple Lake Stays",
        location: "Pangong Shore Villages",
        description:
          "Modest family-run rooms and seasonal camps facing the blue expanse of Pangong Tso.",
      },
    ],
    eatPreview: [
      {
        id: "leh-eat-1",
        name: "Leh Main Market Kitchens",
        cuisine: "Ladakhi & Tibetan",
        specialty: "Skyu, thukpa, mokthuk & apricot jam",
        description:
          "Warming noodle soups and traditional Ladakhi stews ideal for crisp evenings.",
      },
      {
        id: "leh-eat-2",
        name: "Artisanal Leh Cafés",
        cuisine: "Bakery & Mountain Café",
        specialty: "Sea-buckthorn tea, local bread & fresh coffee",
        description:
          "Sunlit courtyard cafés perfect for unhurried acclimatization afternoons.",
      },
    ],
    nearbyAttractions: [
      {
        name: "Nubra Valley (Hunder & Diskit)",
        category: "High-Altitude Valley",
        description:
          "Crosses Khardung La from Leh to sweeping river plains, monasteries, and sand dunes.",
      },
      {
        name: "Leh–Manali Highway Scenic Stretches",
        category: "Overland Road Route",
        imageKey: "mood-roadtrips",
        description:
          "High mountain plains and dramatic passes linking Himachal Pradesh to Ladakh.",
      },
    ],
    relatedSlugs: ["spiti-valley", "cherrapunji", "rishikesh"],
  },
};
