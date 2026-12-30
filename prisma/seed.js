/**
 * Development seed for Himalayan Sanctuary Adventure.
 *
 * NOTE: Every trip, blog, review and team record below is SAMPLE DATA used to
 * develop and demonstrate the platform. It is not verified company content.
 * Before going live, replace it with company-approved records (see README,
 * section "Content migration"). Sample reviews are stored with
 * isVerified=false and the public reviews page displays a notice while any
 * unverified review is published.
 */
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const IMG = (name) => `/images/${name}`;

// ---------------------------------------------------------------------------
// Destinations & regions
// ---------------------------------------------------------------------------

const destinations = [
  {
    slug: "nepal",
    name: "Nepal",
    country: "Nepal",
    tagline: "Home of the highest mountains on earth",
    heroImage: IMG("annapurna-4.jpg"),
    description:
      "Nepal is the heart of Himalayan trekking. Eight of the world's ten highest peaks rise along its northern border, and an ancient network of trails links terraced foothills, alpine valleys and high passes. From the classic Everest and Annapurna circuits to the quiet trails of Manaslu, Mustang and Dolpo, Nepal offers walking for every ambition — supported by a warm culture of teahouses, mountain villages and experienced local guides.",
    regions: [
      {
        slug: "everest",
        name: "Everest",
        image: IMG("everest-4.jpg"),
        description:
          "The Khumbu region is the most famous trekking destination on earth. Trails pass through Sherpa villages, Buddhist monasteries and the Sagarmatha National Park before reaching Everest Base Camp and the viewpoints of Kala Patthar and Gokyo Ri.",
      },
      {
        slug: "annapurna",
        name: "Annapurna",
        image: IMG("annapurna-1.jpg"),
        description:
          "The Annapurna region combines snow-capped peaks, deep river valleys and rhododendron forest. Its circuits and sanctuary trails offer everything from short lodge walks to the classic 5,416 m Thorong La crossing.",
      },
      {
        slug: "langtang",
        name: "Langtang",
        image: IMG("langtang-3.jpg"),
        description:
          "A shorter, quieter valley north of Kathmandu. Langtang offers Tamang and Tibetan culture, alpine meadows and close views of Langtang Lirung, reached in a single day's drive from the capital.",
      },
      {
        slug: "manaslu",
        name: "Manaslu",
        image: IMG("annapurna-6.jpg"),
        description:
          "The Manaslu Circuit circles the world's eighth-highest peak through a restricted area that preserves Tibetan Buddhist villages, dramatic gorge trails and the 5,106 m Larkya La.",
      },
      {
        slug: "mustang",
        name: "Mustang",
        image: IMG("mustang-1.jpg"),
        description:
          "Upper Mustang is a trans-Himalayan desert of ochre cliffs, walled villages and ancient monasteries. The windswept Kali Gandaki valley feels closer to Tibet than to the green hills of central Nepal.",
      },
      {
        slug: "makalu",
        name: "Makalu",
        image: IMG("everest-2.jpg"),
        description:
          "The Makalu Barun region is remote and rugged, crossing the high ridges of the Makalu Barun National Park toward the base of the world's fifth-highest mountain.",
      },
      {
        slug: "dolpo",
        name: "Dolpo",
        image: IMG("rara-1.jpg"),
        description:
          "Dolpo is a high, dry plateau behind the Dhaulagiri range, one of the last enclaves of traditional Tibetan culture. Treks here are long, wild and unforgettable.",
      },
      {
        slug: "kanchenjunga",
        name: "Kanchenjunga",
        image: IMG("prayerflags-6.jpg"),
        description:
          "Far-eastern Nepal guards the third-highest mountain on earth. The Kanchenjunga base camps require a long, committed trek through pristine forests and remote villages.",
      },
      {
        slug: "dhaulagiri",
        name: "Dhaulagiri",
        image: IMG("mustang-2.jpg"),
        description:
          "The Dhaulagiri Circuit is a demanding off-the-beaten-track route around the seventh-highest peak, crossing glaciers and high passes far from any road.",
      },
      {
        slug: "rara",
        name: "Rara",
        image: IMG("rara-2.jpg"),
        description:
          "Rara Lake, Nepal's largest lake, sits in a protected national park in the far west. The trek combines pine forest, quiet villages and sweeping lake views.",
      },
    ],
  },
  {
    slug: "tibet",
    name: "Tibet",
    country: "China (Tibet Autonomous Region)",
    tagline: "The high plateau and sacred peaks",
    heroImage: IMG("tibet-8.jpg"),
    description:
      "Tibet is a vast high plateau of monasteries, salt lakes and snow peaks. Travellers come for the north face of Everest, the holy mountain Kailash and the pilgrim circuit around its base, and for the living culture of Lhasa. Journeys here combine dramatic landscapes with some of the most important sites in Tibetan Buddhism.",
    regions: [
      {
        slug: "kailash",
        name: "Kailash & Ngari",
        image: IMG("tibet-4.jpg"),
        description:
          "Mount Kailash is revered by Buddhists, Hindus, Bon practitioners and Jains. The 52 km kora around the mountain crosses the 5,630 m Dolma La pass.",
      },
      {
        slug: "everest-north",
        name: "Everest North",
        image: IMG("everest-1.jpg"),
        description:
          "The Tibetan approach to Everest reaches Base Camp at 5,200 m by road, with unforgettable views of the north face from Rongbuk Monastery.",
      },
      {
        slug: "lhasa",
        name: "Lhasa & Central Tibet",
        image: IMG("tibet-6.jpg"),
        description:
          "Lhasa's Potala Palace, Jokhang Temple and Barkhor street form the spiritual and historic centre of Tibetan culture.",
      },
    ],
  },
  {
    slug: "bhutan",
    name: "Bhutan",
    country: "Bhutan",
    tagline: "Gross national happiness in the eastern Himalaya",
    heroImage: IMG("bhutan-1.jpg"),
    description:
      "Bhutan is a small kingdom of forested valleys, fortress-monasteries and snow peaks. Tourism is managed carefully, which keeps trails quiet and culture intact. Highlights include Tiger's Nest monastery, the dzongs of Paro and Thimphu, and the high passes between Haa and Bumthang.",
    regions: [
      {
        slug: "paro",
        name: "Paro & Thimphu",
        image: IMG("bhutan-2.jpg"),
        description:
          "Paro's valley airport, Tiger's Nest and the capital Thimphu are the classic introduction to Bhutan.",
      },
      {
        slug: "bumthang",
        name: "Bumthang",
        image: IMG("bhutan-6.jpg"),
        description:
          "The spiritual heartland of Bhutan, with wide valleys, ancient temples and some of the kingdom's best day walks.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

const categories = [
  {
    slug: "trekking-hiking",
    name: "Trekking & Hiking",
    type: "ACTIVITY",
    icon: "Footprints",
    image: IMG("annapurna-2.jpg"),
    description: "Multi-day lodge and camping treks through Nepal's mountain regions.",
  },
  {
    slug: "climbing-expeditions",
    name: "Climbing & Expeditions",
    type: "ACTIVITY",
    icon: "Mountain",
    image: IMG("climbing-3.jpg"),
    description: "Guided ascents of Himalayan trekking peaks and expedition support.",
  },
  {
    slug: "cultural-tours",
    name: "Cultural Tours",
    type: "ACTIVITY",
    icon: "Landmark",
    image: IMG("kathmandu-1.jpg"),
    description: "Heritage journeys through Kathmandu, Lhasa and the valleys of Bhutan.",
  },
  {
    slug: "sightseeing-activities",
    name: "Sightseeing & Activities",
    type: "ACTIVITY",
    icon: "Camera",
    image: IMG("pokhara-2.jpg"),
    description: "Short tours, scenic flights, day hikes and family-friendly activities.",
  },
  {
    slug: "family-adventure",
    name: "Family Adventures",
    type: "ACTIVITY",
    icon: "Users",
    image: IMG("guide-5.jpg"),
    description: "Gentle itineraries designed for families with children.",
  },
  {
    slug: "travel-stories",
    name: "Travel Stories",
    type: "BLOG",
    description: "First-hand accounts from the trail.",
  },
  {
    slug: "trekking-guides",
    name: "Trekking Guides",
    type: "BLOG",
    description: "Route, altitude and seasonal guidance for Himalayan treks.",
  },
  {
    slug: "culture-heritage",
    name: "Culture & Heritage",
    type: "BLOG",
    description: "Monasteries, festivals and mountain traditions.",
  },
  {
    slug: "planning-tips",
    name: "Planning Tips",
    type: "BLOG",
    description: "Packing, permits, fitness and practical preparation.",
  },
];

// ---------------------------------------------------------------------------
// Trips
// ---------------------------------------------------------------------------

const commonInclusions = [
  "Airport transfers on arrival and departure",
  "Licensed English-speaking trekking guide",
  "Porter support (one porter per two trekkers)",
  "All accommodation during the trip",
  "Three meals a day while trekking",
  "All required permits and national park fees",
  "Ground transport as listed in the itinerary",
  "First-aid kit and pulse oximeter carried by the guide",
  "Government taxes and service charges",
];

const commonExclusions = [
  "International flights to and from Kathmandu",
  "Nepal visa fees",
  "Travel insurance (mandatory, must cover high-altitude rescue)",
  "Personal trekking equipment",
  "Alcoholic and soft drinks, bottled water",
  "Hot showers, battery charging and Wi-Fi at teahouses",
  "Tips for guides and porters",
  "Meals not listed in the itinerary",
  "Any costs arising from delays due to weather or flight cancellations",
];

const mealsTrek = "Breakfast, lunch and dinner throughout the trek";
const accommodationTrek = "Teahouse lodges; 3-star hotel in Kathmandu";
const bestSeasonTrek = "March–May and September–November";

const itin = (arr) =>
  arr.map(([title, description, extra], i) => ({
    dayNumber: i + 1,
    title,
    description,
    ...(extra || {}),
  }));

const trips = [
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    subtitle: "The classic walk to the foot of the world's highest mountain",
    destination: "nepal",
    region: "everest",
    categories: ["trekking-hiking"],
    durationDays: 12,
    difficulty: "CHALLENGING",
    maxAltitude: 5545,
    accommodation: accommodationTrek,
    meals: mealsTrek,
    bestSeason: bestSeasonTrek,
    groupSize: "2–12 trekkers",
    priceUsd: 1450,
    featured: true,
    cover: IMG("everest-4.jpg"),
    images: [
      [IMG("everest-4.jpg"), "Trekkers walking toward Everest Base Camp with the peak ahead"],
      [IMG("everest-2.jpg"), "Snow-covered Himalayan panorama near Everest"],
      [IMG("everest-7.jpg"), "Prayer flags and trekkers at high altitude in the Khumbu"],
      [IMG("teahouse-1.jpg"), "Mountain teahouse with peaks behind"],
      [IMG("prayerflags-5.jpg"), "Prayer flags on a high pass"],
      [IMG("kathmandu-1.jpg"), "Kathmandu heritage square before the trek"],
    ],
    highlights: [
      "Stand at Everest Base Camp (5,364 m) beneath the Khumbu Icefall",
      "Sunrise views of Everest from Kala Patthar",
      "Walk through Sherpa villages and UNESCO-listed Sagarmatha National Park",
      "Visit Tengboche Monastery with Ama Dablam towering above",
    ],
    overview:
      "The Everest Base Camp Trek is the classic Himalayan journey. Flying into the mountain airstrip at Lukla, the trail follows the Dudh Kosi through rhododendron and pine forest before climbing into the high Khumbu. You walk beside Sherpa villages, mani walls and spinning prayer wheels, gradually acclimatising as the peaks grow larger each day. The reward is a sunrise view from Kala Patthar and the sight of the Khumbu Icefall spilling from the slopes of Everest.",
    essentialInfo:
      "A good level of walking fitness is required; you should be comfortable walking 6–8 hours a day with a daypack. No technical climbing is needed. Acclimatisation days are built into the itinerary, and your guide monitors everyone with a pulse oximeter. Flights to Lukla are weather-dependent, so keep one buffer day at the end of your trip.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Meet our representative at the airport and transfer to your hotel. Evening briefing and gear check.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Lukla, trek to Phakding", "A spectacular 35-minute mountain flight, then an easy afternoon walk through Chheplung and Ghat villages.", { trekkingHours: "3–4 hrs", maxAltitude: 2610, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche Bazaar", "Cross the suspension bridges of the Dudh Kosi and climb steeply into the Sherpa capital.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation day in Namche", "Optional hike to Everest View Hotel or the villages of Khunde and Khumjung.", { maxAltitude: 3880, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Tengboche", "A beautiful contour walk with constant views of Everest and Ama Dablam, ending at the famous monastery.", { trekkingHours: "5–6 hrs", maxAltitude: 3860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dingboche", "Descend through forest, cross the Imja Khola and climb into the dry upper Khumbu.", { trekkingHours: "5–6 hrs", maxAltitude: 4410, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation day in Dingboche", "A short hike up the Nangkartshang ridge for sweeping views of Makalu and Ama Dablam.", { maxAltitude: 5100, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lobuche", "Cross the Thokla pass with its memorials to climbers, then walk along the Khumbu Glacier.", { trekkingHours: "5–6 hrs", maxAltitude: 4940, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Gorak Shep, visit Everest Base Camp", "A tough day on glacial moraine ending at base camp beneath the icefall.", { trekkingHours: "7–8 hrs", maxAltitude: 5364, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Kala Patthar sunrise, trek to Pheriche", "Climb Kala Patthar at dawn for the classic Everest panorama, then descend to Pheriche.", { trekkingHours: "6–7 hrs", maxAltitude: 5545, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche Bazaar", "Retrace the trail through Tengboche and down to the Dudh Kosi, with time to explore Namche.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lukla, fly to Kathmandu", "A final morning walk to Lukla and the return flight to Kathmandu. Farewell dinner in the evening.", { trekkingHours: "4–5 hrs", maxAltitude: 2860, meals: "B, L, D", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "annapurna-circuit-trek",
    title: "Annapurna Circuit Trek",
    subtitle: "A complete circuit of the Annapurna range over the Thorong La",
    destination: "nepal",
    region: "annapurna",
    categories: ["trekking-hiking"],
    durationDays: 14,
    difficulty: "CHALLENGING",
    maxAltitude: 5416,
    accommodation: accommodationTrek,
    meals: mealsTrek,
    bestSeason: bestSeasonTrek,
    groupSize: "2–12 trekkers",
    priceUsd: 1250,
    featured: true,
    cover: IMG("annapurna-2.jpg"),
    images: [
      [IMG("annapurna-2.jpg"), "Trekker on a ridge with the Annapurna range behind"],
      [IMG("annapurna-1.jpg"), "Annapurna peaks above the trail"],
      [IMG("annapurna-6.jpg"), "Wide view of the Annapurna range"],
      [IMG("teahouse-3.jpg"), "Trail through the Marsyangdi valley"],
      [IMG("pokhara-2.jpg"), "Phewa Lake in Pokhara at the end of the trek"],
    ],
    highlights: [
      "Cross the Thorong La (5,416 m), one of the highest trekking passes in the world",
      "Walk through paddy fields, pine forest, alpine meadows and high desert",
      "Soak in the natural hot springs at Tatopani",
      "Watch sunrise over Dhaulagiri and Annapurna from Poon Hill",
    ],
    overview:
      "The Annapurna Circuit circles the entire Annapurna massif, crossing two deep river valleys and the Thorong La. The variety is unmatched: within two weeks you walk from subtropical terraces to a high mountain pass and down into the desert-like Kali Gandaki gorge. Villages of Gurung, Manangi and Thakali people line the route, and teahouses make the walk comfortably self-supported.",
    essentialInfo:
      "This is a demanding trek with a serious pass crossing. You need strong walking fitness and previous multi-day hill walking experience. The itinerary includes a full acclimatisation day in Manang. Carry warm layers for the pass, where temperatures can drop well below freezing before dawn.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup, hotel check-in and trek briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Drive to Besisahar, trek to Bahundanda", "A scenic drive along the Marsyangdi river, then a gentle first day through rice terraces.", { trekkingHours: "4–5 hrs", maxAltitude: 1310, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Chamje", "Follow the river through small Gurung villages and a dramatic waterfall at Jagat.", { trekkingHours: "6 hrs", maxAltitude: 1430, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Bagarchhap", "Climb out of the valley into cooler air and the first views of Lamjung Himal.", { trekkingHours: "6–7 hrs", maxAltitude: 2160, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Chame", "Enter Manang district, with apple orchards and views of Annapurna II.", { trekkingHours: "5–6 hrs", maxAltitude: 2630, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Pisang", "A dramatic day through the Paungda Danda rock face, with Annapurna II towering ahead.", { trekkingHours: "5–6 hrs", maxAltitude: 3300, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Manang", "Climb through Upper Pisang for superb views, then descend to the wide valley of Manang.", { trekkingHours: "6–7 hrs", maxAltitude: 3540, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation day in Manang", "Short hikes to Bhraka monastery or the Gangapurna lake; rest and hydrate.", { maxAltitude: 3650, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Yak Kharka", "Climb gradually through alpine grazing land beneath Gangapurna and Tilicho.", { trekkingHours: "4–5 hrs", maxAltitude: 4050, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Thorong Phedi", "A short but important day to sleep low before the pass.", { trekkingHours: "4 hrs", maxAltitude: 4525, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Cross Thorong La to Muktinath", "A pre-dawn start for the 5,416 m pass, then a long descent to the pilgrimage town of Muktinath.", { trekkingHours: "8–9 hrs", maxAltitude: 5416, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Jomsom", "Walk down the Kali Gandaki valley through arid, windswept landscapes.", { trekkingHours: "5–6 hrs", maxAltitude: 2720, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Pokhara", "A short morning flight over the deepest gorge in the world to lakeside Pokhara.", { maxAltitude: 820, meals: "B, L", accommodation: "Hotel in Pokhara" }],
      ["Drive to Kathmandu", "Tourist bus to Kathmandu (or optional domestic flight). Farewell dinner.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "annapurna-base-camp-trek",
    title: "Annapurna Base Camp Trek",
    subtitle: "Into the Annapurna Sanctuary, surrounded by 7,000 m peaks",
    destination: "nepal",
    region: "annapurna",
    categories: ["trekking-hiking"],
    durationDays: 11,
    difficulty: "MODERATE",
    maxAltitude: 4130,
    accommodation: accommodationTrek,
    meals: mealsTrek,
    bestSeason: bestSeasonTrek,
    groupSize: "2–14 trekkers",
    priceUsd: 1050,
    featured: true,
    cover: IMG("annapurna-4.jpg"),
    images: [
      [IMG("annapurna-4.jpg"), "Annapurna range rising above rhododendron forest"],
      [IMG("annapurna-2.jpg"), "Trekker approaching the sanctuary"],
      [IMG("pokhara-2.jpg"), "Phewa Lake, Pokhara"],
      [IMG("teahouse-3.jpg"), "Village trail in the Annapurna foothills"],
      [IMG("prayerflags-5.jpg"), "Prayer flags at a viewpoint above the valley"],
    ],
    highlights: [
      "Stand in the natural amphitheatre of the Annapurna Sanctuary",
      "Close views of Machhapuchhre, Hiunchuli and Annapurna South",
      "Walk through Gurung villages and rhododendron forest",
      "Relax at Jhinu Danda natural hot springs",
    ],
    overview:
      "The Annapurna Base Camp Trek is a shorter, lower alternative to the full circuit, ideal for trekkers with limited time. The trail climbs through terraced hills and rhododendron forest to the wide alpine basin of the Sanctuary, where you camp beneath a ring of seven-thousand-metre peaks. The combination of easy access from Pokhara and dramatic high-mountain scenery makes it one of the most popular treks in Nepal.",
    essentialInfo:
      "Moderate fitness is enough; days are shorter than on the circuit. The highest sleeping point is 4,130 m, so a steady pace and good hydration matter. Conditions can be cold and windy at base camp between December and February. The trail is well served by teahouses throughout.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and trek briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Drive to Pokhara", "A scenic six-hour drive or short flight to lakeside Pokhara.", { maxAltitude: 820, meals: "B", accommodation: "Hotel in Pokhara" }],
      ["Drive to Nayapul, trek to Ghandruk", "Walk through Modi Khola valley villages to the large Gurung village of Ghandruk.", { trekkingHours: "5–6 hrs", maxAltitude: 1940, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Chomrong", "A day of stone steps through terraced hillsides with constant mountain views.", { trekkingHours: "5–6 hrs", maxAltitude: 2170, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dovan", "Enter the bamboo and rhododendron forest of the sanctuary, climbing beside the Modi Khola.", { trekkingHours: "5–6 hrs", maxAltitude: 2600, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Deurali", "Climb steadily to the last teahouse settlement before base camp.", { trekkingHours: "4–5 hrs", maxAltitude: 3230, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Annapurna Base Camp", "A dramatic climb into the Sanctuary, with the peaks appearing one by one.", { trekkingHours: "5–6 hrs", maxAltitude: 4130, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek down to Bamboo", "Leave the Sanctuary early and descend through the forest to Bamboo.", { trekkingHours: "5–6 hrs", maxAltitude: 2310, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Jhinu Danda", "Descend to Chomrong and continue to the hot springs at Jhinu Danda.", { trekkingHours: "5–6 hrs", maxAltitude: 1780, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Nayapul, drive to Pokhara", "A final short walk to the road and a transfer back to Pokhara.", { trekkingHours: "4 hrs", maxAltitude: 1070, meals: "B, L", accommodation: "Hotel in Pokhara" }],
      ["Drive to Kathmandu", "Return to Kathmandu for a farewell dinner.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "langtang-valley-trek",
    title: "Langtang Valley Trek",
    subtitle: "Quiet trails and close mountain views a day from Kathmandu",
    destination: "nepal",
    region: "langtang",
    categories: ["trekking-hiking"],
    durationDays: 10,
    difficulty: "MODERATE",
    maxAltitude: 4984,
    accommodation: "Teahouse lodges; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: bestSeasonTrek,
    groupSize: "2–12 trekkers",
    priceUsd: 980,
    featured: false,
    cover: IMG("langtang-3.jpg"),
    images: [
      [IMG("langtang-3.jpg"), "Langtang valley with the village below the peaks"],
      [IMG("langtang-1.jpg"), "Glacial lake below Langtang Lirung"],
      [IMG("langtang-2.jpg"), "Mountain trail in the Langtang valley"],
      [IMG("teahouse-6.jpg"), "Lodge terrace with valley views"],
    ],
    highlights: [
      "Trek through Langtang National Park, Nepal's first Himalayan national park",
      "Stay in Tamang and Tibetan-influenced villages",
      "Climb to Tserko Ri for a 360-degree mountain panorama",
      "See the rebuilt village of Langtang after the 2015 earthquake",
    ],
    overview:
      "The Langtang Valley Trek is the most accessible major trek in Nepal, reached by a single day's drive from Kathmandu. Despite its convenience, the valley feels remote: the trail climbs through old-growth forest to a wide glacial basin beneath Langtang Lirung. The region's villages are home to Tamang people of Tibetan descent, and the trek offers a gentler introduction to Himalayan walking.",
    essentialInfo:
      "A moderate trek with daily walking of 5–7 hours. The trail is quieter than Everest or Annapurna, so carry some extra snacks. Nights at Kyanjin Gompa can drop below freezing. The optional hike to Tserko Ri is strenuous but is the highlight of the trip.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Drive to Syabrubesi", "A full-day drive through mountain roads to the trailhead.", { maxAltitude: 1550, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lama Hotel", "Walk through the Bhote Kosi valley, crossing suspension bridges into the forest.", { trekkingHours: "5–6 hrs", maxAltitude: 2470, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Langtang Village", "Climb through forest and meadows to the rebuilt village of Langtang.", { trekkingHours: "5–6 hrs", maxAltitude: 3430, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Kyanjin Gompa", "A short walk to the last settlement, with the full valley opening ahead.", { trekkingHours: "3–4 hrs", maxAltitude: 3830, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Explore Kyanjin", "Visit the cheese factory and monastery, or hike to the Langtang glacier moraine.", { maxAltitude: 4000, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Climb Tserko Ri", "A steep early climb to 4,984 m for panoramic views of Langtang Lirung and Ganesh Himal.", { trekkingHours: "6–7 hrs", maxAltitude: 4984, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lama Hotel", "Retrace the trail down the valley to the forest lodges at Lama Hotel.", { trekkingHours: "5–6 hrs", maxAltitude: 2470, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Syabrubesi", "Descend to the trailhead and a final night in the valley.", { trekkingHours: "4–5 hrs", maxAltitude: 1550, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Drive to Kathmandu", "Return to Kathmandu and a farewell dinner.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    subtitle: "A restricted-area circuit of the world's eighth-highest mountain",
    destination: "nepal",
    region: "manaslu",
    categories: ["trekking-hiking"],
    durationDays: 16,
    difficulty: "STRENUOUS",
    maxAltitude: 5106,
    accommodation: "Teahouse lodges; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: "March–May and September–November",
    groupSize: "2–10 trekkers",
    priceUsd: 1690,
    featured: false,
    cover: IMG("annapurna-6.jpg"),
    images: [
      [IMG("annapurna-6.jpg"), "High Himalayan panorama from the Manaslu trail"],
      [IMG("guide-3.jpg"), "Suspension bridge crossing on the approach to Manaslu"],
      [IMG("climbing-6.jpg"), "Trekkers crossing a snowy slope"],
      [IMG("teahouse-4.jpg"), "Lodge with a view of the massif"],
    ],
    highlights: [
      "Circle Manaslu (8,163 m) through a restricted area with fewer trekkers",
      "Cross the dramatic Larkya La (5,106 m)",
      "Explore Buddhist villages of Nubri and Tsum heritage",
      "See the dramatic Budi Gandaki gorge and its network of bridges",
    ],
    overview:
      "The Manaslu Circuit offers the scenery of the classic Annapurna Circuit with a fraction of the crowds. A special restricted-area permit keeps the trail quiet, and the route climbs through the steep Budi Gandaki gorge before opening into high grazing valleys and the villages of Samagaun and Samdo. The Larkya La is a serious but spectacular pass, crossed with an early start and full mountain panoramas.",
    essentialInfo:
      "This is a strenuous, remote trek. Previous high-altitude trekking experience is strongly recommended. The itinerary includes two acclimatisation days. Weather can change quickly on the pass, and the itinerary includes a contingency day in case of bad conditions.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and permit briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Drive to Machha Khola", "A long drive on mountain roads to the banks of the Budi Gandaki.", { maxAltitude: 930, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Jagat", "Walk through terraced fields and small villages, climbing gently.", { trekkingHours: "6–7 hrs", maxAltitude: 1340, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Deng", "Enter the restricted area as the valley narrows and the trail crosses dramatic gorges.", { trekkingHours: "6–7 hrs", maxAltitude: 1860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namrung", "Climb through forest to the first big views of Manaslu.", { trekkingHours: "6 hrs", maxAltitude: 2660, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Samagaun", "A beautiful walk through villages with Manaslu dominating the sky.", { trekkingHours: "6–7 hrs", maxAltitude: 3530, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation at Samagaun", "Hike to Manaslu base camp or Birendra Tal lake.", { maxAltitude: 4500, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Samdo", "A short climb to the last village, close to the Tibetan border.", { trekkingHours: "3–4 hrs", maxAltitude: 3860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation at Samdo", "A day hike toward the Tibetan border pass for acclimatisation.", { maxAltitude: 4700, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dharamsala", "Climb to the high lodge beneath the Larkya La.", { trekkingHours: "4–5 hrs", maxAltitude: 4460, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Cross the Larkya La to Bimthang", "An early start for the long climb to 5,106 m and the descent into the Bimthang valley.", { trekkingHours: "8–9 hrs", maxAltitude: 5106, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Tilije", "Descend through rhododendron forest to the large village of Tilije.", { trekkingHours: "5–6 hrs", maxAltitude: 2300, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Tal", "A pleasant valley walk into the Marsyangdi region.", { trekkingHours: "6 hrs", maxAltitude: 1700, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Ngadi", "Follow the river through rice terraces.", { trekkingHours: "6–7 hrs", maxAltitude: 930, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Drive to Kathmandu", "A long drive back to Kathmandu; farewell dinner.", { maxAltitude: 1400, meals: "B, L", accommodation: "Hotel in Kathmandu" }],
      ["Contingency and departure", "A spare day for weather delays or sightseeing, then airport transfer.", { meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "upper-mustang-trek",
    title: "Upper Mustang Trek",
    subtitle: "A trans-Himalayan journey into the forbidden kingdom of Lo",
    destination: "nepal",
    region: "mustang",
    categories: ["trekking-hiking", "cultural-tours"],
    durationDays: 14,
    difficulty: "MODERATE",
    maxAltitude: 3840,
    accommodation: "Teahouse lodges; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: "May–October",
    groupSize: "2–12 trekkers",
    priceUsd: 1890,
    featured: true,
    cover: IMG("mustang-1.jpg"),
    images: [
      [IMG("mustang-1.jpg"), "Ochre cliffs and wide valley of Upper Mustang"],
      [IMG("mustang-4.jpg"), "Chorten and caves above the Kali Gandaki"],
      [IMG("mustang-5.jpg"), "Walled village in the trans-Himalayan desert"],
      [IMG("kathmandu-4.jpg"), "Ancient monastery architecture"],
    ],
    highlights: [
      "Explore the walled city of Lo Manthang",
      "Walk beneath ochre cliffs honeycombed with cave dwellings",
      "Visit ancient Buddhist monasteries of the Sakya school",
      "Trek the Kali Gandaki corridor between Dhaulagiri and Annapurna",
    ],
    overview:
      "Upper Mustang is a desert plateau that remained closed to outsiders until 1992. The region preserves a Tibetan way of life: walled settlements, horse caravans and monasteries perched on cliffs. The trek follows the Kali Gandaki north to Lo Manthang, the old capital, through a landscape of eroded canyons and painted hills unlike anywhere else in Nepal.",
    essentialInfo:
      "The walking is moderate, with days of 5–7 hours at altitude. A special restricted-area permit is required and is arranged by us. Summer monsoon rain rarely reaches Upper Mustang, making it an excellent monsoon-season trek. Carry sun protection; the high desert sun is intense.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and permit briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Pokhara", "A short flight to lakeside Pokhara with time to explore.", { maxAltitude: 820, meals: "B", accommodation: "Hotel in Pokhara" }],
      ["Fly to Jomsom, trek to Kagbeni", "An early flight up the Kali Gandaki gorge, then a walk to the medieval village of Kagbeni.", { trekkingHours: "3–4 hrs", maxAltitude: 2800, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Chele", "Climb through the canyon to the first village of Upper Mustang.", { trekkingHours: "5–6 hrs", maxAltitude: 3050, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Syangboche", "Walk through dramatic rock formations and small settlements.", { trekkingHours: "6–7 hrs", maxAltitude: 3800, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Ghame", "Pass the longest mani wall in Nepal and the ancient village of Ghame.", { trekkingHours: "5–6 hrs", maxAltitude: 3520, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Tsarang", "Explore the old fort and monastery of Tsarang.", { trekkingHours: "4–5 hrs", maxAltitude: 3560, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lo Manthang", "Enter the walled capital of Upper Mustang.", { trekkingHours: "4–5 hrs", maxAltitude: 3840, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Explore Lo Manthang", "Visit the four great monasteries, the palace and surrounding chortens.", { maxAltitude: 4000, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Day ride to Chhoser", "A horse ride or walk to the caves and monasteries near the Tibetan border.", { maxAltitude: 3900, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dhakmar", "A dramatic red cliff village with cave dwellings.", { trekkingHours: "6 hrs", maxAltitude: 3820, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Syangboche", "Retrace the trail south through the canyon landscape.", { trekkingHours: "6 hrs", maxAltitude: 3800, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Jomsom", "Descend to the Kali Gandaki valley and the town of Jomsom.", { trekkingHours: "6–7 hrs", maxAltitude: 2720, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Pokhara and Kathmandu", "Morning flights to Pokhara and Kathmandu; farewell dinner.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "everest-three-passes-trek",
    title: "Everest Three Passes Trek",
    subtitle: "The ultimate Khumbu circuit for experienced trekkers",
    destination: "nepal",
    region: "everest",
    categories: ["trekking-hiking"],
    durationDays: 18,
    difficulty: "STRENUOUS",
    maxAltitude: 6183,
    accommodation: "Teahouse lodges; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: bestSeasonTrek,
    groupSize: "2–10 trekkers",
    priceUsd: 2150,
    featured: false,
    cover: IMG("everest-3.jpg"),
    images: [
      [IMG("everest-3.jpg"), "Turquoise lake and snow peaks in the Gokyo valley"],
      [IMG("everest-5.jpg"), "Gokyo lakes with trekkers"],
      [IMG("climbing-4.jpg"), "High pass crossing with prayer flags"],
      [IMG("everest-6.jpg"), "Cho Oyu above the Ngozumpa glacier"],
    ],
    highlights: [
      "Cross Kongma La, Cho La and Renjo La in a single journey",
      "Climb Gokyo Ri for a panorama of Everest, Cho Oyu and Makalu",
      "Walk the Ngozumpa, Nepal's longest glacier",
      "Visit the Sherpa villages of Gokyo, Thame and Khumjung",
    ],
    overview:
      "The Three Passes Trek is the most complete way to see the Khumbu. Instead of returning the way you came, the route crosses three high passes, linking the Gokyo and Khumbu valleys and visiting Everest Base Camp along the way. It is a serious undertaking that rewards fit trekkers with quiet trails, turquoise lakes and views that few visitors ever see.",
    essentialInfo:
      "For experienced high-altitude trekkers only. You cross three passes above 5,300 m and spend many nights above 4,500 m. Excellent fitness, previous trekking at altitude and a flexible attitude to weather are essential. Two acclimatisation days and one contingency day are built into the itinerary.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and detailed briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Lukla, trek to Phakding", "Mountain flight and a gentle first walk to Phakding.", { trekkingHours: "3–4 hrs", maxAltitude: 2610, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche Bazaar", "Climb into the Sherpa capital with first views of Everest.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation in Namche", "Hike to the Everest View Hotel and the villages of Khunde and Khumjung.", { maxAltitude: 3880, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Tengboche", "Walk through forest to the monastery beneath Ama Dablam.", { trekkingHours: "5–6 hrs", maxAltitude: 3860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dingboche", "Climb into the upper Khumbu and the village of Dingboche.", { trekkingHours: "5–6 hrs", maxAltitude: 4410, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation in Dingboche", "Hike the Nangkartshang ridge; rest and prepare for the passes.", { maxAltitude: 5100, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Chhukung", "A short walk to the last settlement in the Imja valley.", { trekkingHours: "3–4 hrs", maxAltitude: 4730, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Cross Kongma La to Lobuche", "A long day over the first pass with views of Makalu and the Khumbu glacier.", { trekkingHours: "8–9 hrs", maxAltitude: 5535, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Gorak Shep and Everest Base Camp", "Walk along the glacier to base camp beneath the icefall.", { trekkingHours: "7 hrs", maxAltitude: 5364, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Kala Patthar and trek to Dzongla", "Sunrise on Everest from Kala Patthar, then descend toward the Cho La.", { trekkingHours: "6–7 hrs", maxAltitude: 5545, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Cross Cho La to Thangnak", "Climb the icy Cho La pass and descend to the Gokyo valley.", { trekkingHours: "7–8 hrs", maxAltitude: 5420, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Gokyo", "Walk beside the Ngozumpa glacier to the lakeside settlement of Gokyo.", { trekkingHours: "4–5 hrs", maxAltitude: 4790, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Gokyo Ri and lakes", "Climb Gokyo Ri at dawn, then explore the upper lakes.", { trekkingHours: "5–6 hrs", maxAltitude: 5357, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Cross Renjo La to Lumde", "The final pass, with a superb panorama of Everest and the Ngozumpa glacier.", { trekkingHours: "7–8 hrs", maxAltitude: 5360, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche", "Descend through the Bhote Kosi valley and the village of Thame to Namche.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lukla", "A final day on the trail, with time to celebrate in Lukla.", { trekkingHours: "7–8 hrs", maxAltitude: 2860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Kathmandu", "Return flight and farewell dinner.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "gokyo-lakes-trek",
    title: "Gokyo Lakes Trek",
    subtitle: "Turquoise lakes, glaciers and the best view of Everest",
    destination: "nepal",
    region: "everest",
    categories: ["trekking-hiking"],
    durationDays: 13,
    difficulty: "CHALLENGING",
    maxAltitude: 5357,
    accommodation: "Teahouse lodges; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: bestSeasonTrek,
    groupSize: "2–12 trekkers",
    priceUsd: 1550,
    featured: false,
    cover: IMG("everest-5.jpg"),
    images: [
      [IMG("everest-5.jpg"), "Gokyo lakes beneath Cho Oyu"],
      [IMG("everest-3.jpg"), "Turquoise glacial lake in the Gokyo valley"],
      [IMG("everest-6.jpg"), "The Ngozumpa glacier stretching into the distance"],
      [IMG("prayerflags-6.jpg"), "Prayer flags at Gokyo Ri"],
    ],
    highlights: [
      "Climb Gokyo Ri (5,357 m) for one of the finest Everest panoramas",
      "Walk beside the sacred Gokyo lakes",
      "Cross the Ngozumpa glacier, the longest in Nepal",
      "Escape the busier Everest Base Camp trail",
    ],
    overview:
      "The Gokyo Lakes Trek is a quieter alternative to Everest Base Camp. The trail climbs through the Dudh Kosi valley and then turns north into the Gokyo valley, where a chain of turquoise glacial lakes sits beneath Cho Oyu and Gyachung Kang. The climb to Gokyo Ri gives a wider panorama than Kala Patthar, taking in Everest, Lhotse, Makalu and Cho Oyu across the Ngozumpa glacier.",
    essentialInfo:
      "A good level of fitness and some previous hill walking is needed. The highest sleeping point is 4,790 m; the optional Gokyo Ri climb reaches 5,357 m. The itinerary includes acclimatisation days in Machhermo and Gokyo. Weather can be cold and windy; bring a four-season sleeping bag.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and trek briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Lukla, trek to Phakding", "Mountain flight and an easy afternoon walk.", { trekkingHours: "3–4 hrs", maxAltitude: 2610, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche Bazaar", "Climb through the Dudh Kosi valley to the Sherpa capital.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation in Namche", "Short hikes above the village to aid acclimatisation.", { maxAltitude: 3880, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dole", "Climb steadily through forest and rhododendron to the village of Dole.", { trekkingHours: "6 hrs", maxAltitude: 4040, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Machhermo", "A short day at altitude, with views of Cho Oyu appearing.", { trekkingHours: "4–5 hrs", maxAltitude: 4470, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation at Machhermo", "A day hike to the ridge above the village for views of the lakes.", { maxAltitude: 4900, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Gokyo", "Climb to the lakes and the settlement of Gokyo beside the third lake.", { trekkingHours: "4–5 hrs", maxAltitude: 4790, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Climb Gokyo Ri", "A steep dawn climb to 5,357 m for a full panorama of Everest and the glacier.", { trekkingHours: "5–6 hrs", maxAltitude: 5357, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Explore the upper lakes", "Walk to the fourth and fifth lakes and the Scoundrel's Viewpoint.", { trekkingHours: "5–6 hrs", maxAltitude: 5000, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dole", "Retrace the trail down the valley to Dole.", { trekkingHours: "5–6 hrs", maxAltitude: 4040, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche and Lukla", "A long descent through the valley to Namche, then onward to Lukla.", { trekkingHours: "7–8 hrs", maxAltitude: 2860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Kathmandu", "Return flight to Kathmandu and farewell dinner.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "mera-peak-climbing",
    title: "Mera Peak Climbing",
    subtitle: "Nepal's highest trekking peak at 6,476 m",
    destination: "nepal",
    region: "everest",
    categories: ["climbing-expeditions"],
    durationDays: 18,
    difficulty: "STRENUOUS",
    maxAltitude: 6476,
    accommodation: "Teahouses and tented camp; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: "April–May and October–November",
    groupSize: "2–8 climbers",
    priceUsd: 2890,
    featured: true,
    cover: IMG("climbing-3.jpg"),
    images: [
      [IMG("climbing-3.jpg"), "Climber on a snowy ridge below a Himalayan peak"],
      [IMG("climbing-2.jpg"), "Climbing team preparing on the glacier"],
      [IMG("climbing-6.jpg"), "Roped team crossing a high glacier"],
      [IMG("everest-2.jpg"), "The Himalayan panorama from the Mera region"],
    ],
    highlights: [
      "Climb Mera Peak (6,476 m), Nepal's highest permitted trekking peak",
      "See five of the world's six highest mountains from the summit",
      "Learn basic crampon and ice-axe technique with our guides",
      "Trek through the remote Hinku valley",
    ],
    overview:
      "Mera Peak is the highest trekking peak in Nepal and a superb introduction to Himalayan climbing. The ascent is technically straightforward — mostly snow slopes at a moderate angle — but the altitude is serious, so the itinerary allows careful acclimatisation and a full training day at base camp. From the summit you can see Everest, Lhotse, Makalu, Kangchenjunga and Cho Oyu stretching across the horizon.",
    essentialInfo:
      "Previous trekking experience at altitude is required; previous climbing experience is helpful but not essential. You must be fit enough to carry a light pack for 6–8 hours at altitude. Our guides teach rope, crampon and ice-axe skills before the summit push. A climbing permit and liaison officer are included.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup, permit formalities and briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Lukla, trek to Chhuthang", "Mountain flight and a gentle walk into the Hinku valley.", { trekkingHours: "4 hrs", maxAltitude: 3020, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Cross Zatrwa La to Thuli Kharka", "A steep climb over the Zatrwa La (4,610 m) with views of Mera Peak.", { trekkingHours: "6–7 hrs", maxAltitude: 4610, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Kote", "Descend into the Hinku valley and walk beside the river to Kote.", { trekkingHours: "5–6 hrs", maxAltitude: 3550, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Thangnak", "Follow the Hinku river through pine forest to Thangnak.", { trekkingHours: "5–6 hrs", maxAltitude: 4350, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Khare", "Climb to the settlement of Khare beneath the Mera glacier.", { trekkingHours: "4–5 hrs", maxAltitude: 5045, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation and skills day at Khare", "Rest, then practise crampon and rope techniques on the glacier.", { maxAltitude: 5200, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Mera Base Camp", "Climb onto the glacier and establish base camp.", { trekkingHours: "4–5 hrs", maxAltitude: 5350, meals: "B, L, D", accommodation: "Tented camp" }],
      ["Move to High Camp", "A steady climb to high camp on the shoulder of Mera Peak.", { trekkingHours: "4–5 hrs", maxAltitude: 5780, meals: "B, L, D", accommodation: "Tented camp" }],
      ["Summit Mera Peak", "A pre-dawn start for the summit ridge and the huge panorama at 6,476 m, then descend to Khare.", { trekkingHours: "8–9 hrs", maxAltitude: 6476, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Spare day", "A contingency day for weather or a second summit attempt.", { maxAltitude: 6476, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Kote", "Retrace the trail down the Hinku valley.", { trekkingHours: "5–6 hrs", maxAltitude: 3550, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Thuli Kharka", "Climb back toward the Zatrwa La.", { trekkingHours: "5–6 hrs", maxAltitude: 4200, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Cross Zatrwa La to Lukla", "Cross the pass and descend to Lukla.", { trekkingHours: "6–7 hrs", maxAltitude: 4610, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Kathmandu", "Return flight and farewell dinner.", { maxAltitude: 1400, meals: "B, D", accommodation: "Hotel in Kathmandu" }],
      ["Departure", "Transfer to the airport for your international flight.", { meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "island-peak-climbing",
    title: "Island Peak Climbing",
    subtitle: "A classic trekking peak in the heart of the Khumbu",
    destination: "nepal",
    region: "everest",
    categories: ["climbing-expeditions"],
    durationDays: 16,
    difficulty: "CHALLENGING",
    maxAltitude: 6189,
    accommodation: "Teahouses and tented camp; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: "April–May and October–November",
    groupSize: "2–8 climbers",
    priceUsd: 2390,
    featured: false,
    cover: IMG("climbing-2.jpg"),
    images: [
      [IMG("climbing-2.jpg"), "Climbing team on the glacier below Island Peak"],
      [IMG("climbing-1.jpg"), "Climber on a snowy ridge"],
      [IMG("everest-7.jpg"), "The Imja valley and surrounding peaks"],
      [IMG("teahouse-4.jpg"), "Mountain lodge beneath the massif"],
    ],
    highlights: [
      "Climb Island Peak (Imja Tse, 6,189 m) with a 1:2 guide ratio",
      "Combine the climb with the classic Everest Base Camp trek",
      "Learn fixed-rope and crampon techniques",
      "Stand above the Imja glacier with Lhotse towering behind",
    ],
    overview:
      "Island Peak rises from the Imja valley like an island in a sea of ice, and its summit gives one of the finest close views of Lhotse's south face. The itinerary first follows the Everest Base Camp trail for acclimatisation, then returns to Chhukung for the climb. Our guides fix ropes and provide instruction, making the peak achievable for fit trekkers with basic mountaineering skills.",
    essentialInfo:
      "Previous trekking experience at altitude is required. You should be comfortable with exposure and be able to climb 45-degree snow slopes. The itinerary includes an Everest Base Camp acclimatisation trek, a skills day at base camp and one contingency day. Climbing equipment is provided; you need to bring your own mountaineering boots.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and climbing briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Lukla, trek to Phakding", "Mountain flight and an easy first walk.", { trekkingHours: "3–4 hrs", maxAltitude: 2610, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche Bazaar", "Climb into the Sherpa capital.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation in Namche", "Short hikes above the village.", { maxAltitude: 3880, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Tengboche", "Walk beneath Ama Dablam to the monastery village.", { trekkingHours: "5–6 hrs", maxAltitude: 3860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Dingboche", "Climb into the upper Khumbu.", { trekkingHours: "5–6 hrs", maxAltitude: 4410, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lobuche", "Cross the Thokla pass and walk beside the glacier.", { trekkingHours: "5–6 hrs", maxAltitude: 4940, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Gorak Shep and Everest Base Camp", "Visit base camp beneath the Khumbu Icefall.", { trekkingHours: "7 hrs", maxAltitude: 5364, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Kala Patthar, trek to Dingboche", "Sunrise view of Everest, then descend to Dingboche.", { trekkingHours: "6–7 hrs", maxAltitude: 5545, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Chhukung", "A short walk to the climbing base in the Imja valley.", { trekkingHours: "3–4 hrs", maxAltitude: 4730, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Island Peak Base Camp", "Climb to the meadow at 5,200 m and prepare for the ascent.", { trekkingHours: "4–5 hrs", maxAltitude: 5200, meals: "B, L, D", accommodation: "Tented camp" }],
      ["Summit Island Peak", "A pre-dawn start up the glacier and the final ridge to 6,189 m, returning to base camp.", { trekkingHours: "9–10 hrs", maxAltitude: 6189, meals: "B, L, D", accommodation: "Tented camp" }],
      ["Descend to Chhukung", "Descend to the teahouse at Chhukung.", { trekkingHours: "4 hrs", maxAltitude: 4730, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche", "Retrace the trail to Namche Bazaar.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lukla", "A final day walking to Lukla.", { trekkingHours: "6–7 hrs", maxAltitude: 2860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Kathmandu", "Return flight and farewell dinner.", { maxAltitude: 1400, meals: "B, D", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "tibet-everest-base-camp-tour",
    title: "Tibet Everest Base Camp Tour",
    subtitle: "Drive to the north face of Everest through Tibetan plateau landscapes",
    destination: "tibet",
    region: "everest-north",
    categories: ["cultural-tours", "sightseeing-activities"],
    durationDays: 8,
    difficulty: "EASY",
    maxAltitude: 5200,
    accommodation: "Comfortable hotels and guesthouses",
    meals: "Breakfast daily; some lunches and dinners",
    bestSeason: "April–June and September–October",
    groupSize: "2–10 travellers",
    priceUsd: 1750,
    featured: true,
    cover: IMG("tibet-8.jpg"),
    images: [
      [IMG("tibet-8.jpg"), "Wide Tibetan plateau with the Himalaya behind"],
      [IMG("everest-1.jpg"), "The north face of Everest at sunset"],
      [IMG("tibet-7.jpg"), "Prayer flags on a Tibetan pass"],
      [IMG("tibet-5.jpg"), "High plateau lake and snow peaks"],
    ],
    highlights: [
      "Stand at Everest Base Camp on the Tibetan side (5,200 m)",
      "Watch sunset and sunrise on the north face from Rongbuk",
      "Visit Rongbuk Monastery, the highest monastery in the world",
      "Cross the high passes of the Tibetan plateau with panoramic views",
    ],
    overview:
      "The Tibetan approach to Everest is a road journey across the high plateau. From Lhasa you travel through historic towns and vast grasslands, crossing passes above 5,000 m before reaching the north face of Everest. The itinerary allows gradual acclimatisation and includes time in Lhasa to visit the Potala Palace and Jokhang Temple.",
    essentialInfo:
      "This is a vehicle-based tour with short walks; you do not need trekking fitness, but you do need to acclimatise carefully. Spend the first days gently and drink plenty of water. All travellers need a Tibet travel permit and a guide, both arranged by us. Temperatures are cold even in summer at base camp.",
    itinerary: itin([
      ["Arrival in Lhasa", "Airport pickup and transfer to the hotel; rest and acclimatise.", { accommodation: "Hotel in Lhasa", meals: "D" }],
      ["Lhasa sightseeing", "Visit the Potala Palace, Jokhang Temple and the Barkhor street.", { maxAltitude: 3650, meals: "B", accommodation: "Hotel in Lhasa" }],
      ["Lhasa sightseeing", "Visit Drepung and Sera monasteries and the Norbulingka summer palace.", { maxAltitude: 3650, meals: "B", accommodation: "Hotel in Lhasa" }],
      ["Drive to Shigatse", "Cross the Gampala pass with views of Yamdrok Lake, then continue to Shigatse.", { maxAltitude: 4794, meals: "B, L, D", accommodation: "Hotel in Shigatse" }],
      ["Drive to Tingri", "Drive west across the plateau toward the Himalayan range.", { maxAltitude: 4300, meals: "B, L, D", accommodation: "Guesthouse in Tingri" }],
      ["Drive to Everest Base Camp", "Cross the Gyatso La pass and arrive at Rongbuk for sunset on Everest.", { maxAltitude: 5200, meals: "B, L, D", accommodation: "Tent guesthouse" }],
      ["Everest sunrise and return to Shigatse", "Sunrise on the north face, then drive back to Shigatse.", { maxAltitude: 5200, meals: "B, L, D", accommodation: "Hotel in Shigatse" }],
      ["Drive to Lhasa and departure", "Return to Lhasa and transfer to the airport or railway station.", { maxAltitude: 3650, meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "mount-kailash-pilgrimage-tour",
    title: "Mount Kailash Pilgrimage Tour",
    subtitle: "The sacred kora around the holiest mountain in Asia",
    destination: "tibet",
    region: "kailash",
    categories: ["cultural-tours", "trekking-hiking"],
    durationDays: 15,
    difficulty: "CHALLENGING",
    maxAltitude: 5630,
    accommodation: "Hotels and basic guesthouses; camping on the kora",
    meals: "Breakfast daily; trekking meals on the kora",
    bestSeason: "May–June and September–October",
    groupSize: "2–12 travellers",
    priceUsd: 2450,
    featured: false,
    cover: IMG("tibet-4.jpg"),
    images: [
      [IMG("tibet-4.jpg"), "Mount Kailash rising above the plateau"],
      [IMG("tibet-6.jpg"), "Pilgrim prayer flags at the Dolma La"],
      [IMG("prayerflags-7.jpg"), "Colourful flags on the kora trail"],
      [IMG("rara-4.jpg"), "High-altitude lake on the Tibetan plateau"],
    ],
    highlights: [
      "Complete the 52 km kora around Mount Kailash",
      "Cross the Dolma La pass (5,630 m) with pilgrims",
      "Visit Lake Manasarovar, one of the holiest lakes in Asia",
      "Explore Lhasa's Potala Palace and Jokhang Temple",
    ],
    overview:
      "Mount Kailash is sacred to Buddhists, Hindus, Bon practitioners and Jains, and the pilgrimage circuit around it is one of the great walks of the world. The journey begins with acclimatisation and sightseeing in Lhasa, then crosses the Tibetan plateau to Lake Manasarovar before the three-day kora. The circuit is demanding but non-technical, and support vehicles carry all equipment.",
    essentialInfo:
      "You need strong fitness and a careful acclimatisation schedule; the Dolma La reaches 5,630 m. The itinerary includes five nights of acclimatisation before the kora. Tibet permits are required and are arranged by us. Accommodation on the kora is very basic; bring a warm sleeping bag.",
    itinerary: itin([
      ["Arrival in Lhasa", "Airport pickup and rest.", { accommodation: "Hotel in Lhasa", meals: "D" }],
      ["Lhasa sightseeing", "Potala Palace, Jokhang Temple and Barkhor.", { maxAltitude: 3650, meals: "B", accommodation: "Hotel in Lhasa" }],
      ["Lhasa sightseeing", "Drepung and Sera monasteries.", { maxAltitude: 3650, meals: "B", accommodation: "Hotel in Lhasa" }],
      ["Drive to Shigatse", "Cross the Gampala pass and visit Yamdrok Lake.", { maxAltitude: 4794, meals: "B, L, D", accommodation: "Hotel in Shigatse" }],
      ["Drive to Saga", "Drive west across the plateau through wide grasslands.", { maxAltitude: 4600, meals: "B, L, D", accommodation: "Hotel in Saga" }],
      ["Drive to Lake Manasarovar", "Arrive at the sacred lake and visit Chiu monastery.", { maxAltitude: 4590, meals: "B, L, D", accommodation: "Guesthouse" }],
      ["Drive to Darchen", "A short drive to the base of Mount Kailash for the kora.", { maxAltitude: 4675, meals: "B, L, D", accommodation: "Guesthouse" }],
      ["Kora day 1: Darchen to Dirapuk", "Walk the western valley with close views of the north face.", { trekkingHours: "6–7 hrs", maxAltitude: 5210, meals: "B, L, D", accommodation: "Guesthouse" }],
      ["Kora day 2: Dirapuk to Zutulpuk", "Cross the Dolma La pass (5,630 m) and descend into the eastern valley.", { trekkingHours: "8–9 hrs", maxAltitude: 5630, meals: "B, L, D", accommodation: "Guesthouse" }],
      ["Kora day 3: Zutulpuk to Darchen", "Complete the circuit and return to Darchen.", { trekkingHours: "4–5 hrs", maxAltitude: 4675, meals: "B, L, D", accommodation: "Guesthouse" }],
      ["Drive to Saga", "Return east across the plateau.", { maxAltitude: 4600, meals: "B, L, D", accommodation: "Hotel in Saga" }],
      ["Drive to Shigatse", "Continue toward Shigatse.", { maxAltitude: 3836, meals: "B, L, D", accommodation: "Hotel in Shigatse" }],
      ["Drive to Lhasa", "Return to Lhasa for a final evening.", { maxAltitude: 3650, meals: "B, L, D", accommodation: "Hotel in Lhasa" }],
      ["Departure", "Transfer to the airport or railway station.", { meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "bhutan-cultural-journey",
    title: "Bhutan Cultural Journey",
    subtitle: "Dzongs, monasteries and valleys of the Thunder Dragon",
    destination: "bhutan",
    region: "paro",
    categories: ["cultural-tours", "sightseeing-activities"],
    durationDays: 8,
    difficulty: "EASY",
    maxAltitude: 3115,
    accommodation: "Comfortable 3-star hotels",
    meals: "Breakfast, lunch and dinner daily",
    bestSeason: "March–May and September–November",
    groupSize: "2–10 travellers",
    priceUsd: 2650,
    featured: true,
    cover: IMG("bhutan-1.jpg"),
    images: [
      [IMG("bhutan-1.jpg"), "Tiger's Nest monastery on its cliff above Paro"],
      [IMG("bhutan-2.jpg"), "Prayer flags and valley views in Bhutan"],
      [IMG("bhutan-6.jpg"), "Bhutanese valley and farmhouses"],
      [IMG("bhutan-7.jpg"), "Rice terraces and mountains in Paro valley"],
    ],
    highlights: [
      "Hike to Tiger's Nest (Taktsang) monastery",
      "Explore the dzongs of Paro, Thimphu and Punakha",
      "Cross the Dochu La pass with its 108 chortens",
      "Experience Bhutanese culture and cuisine with a local guide",
    ],
    overview:
      "Bhutan's cultural journey links the valleys of Paro, Thimphu and Punakha, combining fortress-monasteries with gentle day walks. The itinerary is paced for comfort, with short drives and time to explore each valley. Highlights include the cliff-side Tiger's Nest monastery and the Punakha dzong at the confluence of two rivers.",
    essentialInfo:
      "A gentle tour with short walks; the Tiger's Nest hike climbs about 600 m and takes 4–5 hours return. A Bhutan visa and daily sustainable development fee are required; we arrange both. Carry layers for cool mornings and evenings. Tourism in Bhutan is regulated, and the itinerary can adapt to local conditions.",
    itinerary: itin([
      ["Arrival in Paro", "Fly into Paro valley and transfer to Thimphu.", { maxAltitude: 2320, meals: "B, L, D", accommodation: "Hotel in Thimphu" }],
      ["Thimphu sightseeing", "Visit the Buddha Dordenma statue, the Memorial Chorten and the folk heritage museum.", { maxAltitude: 2334, meals: "B, L, D", accommodation: "Hotel in Thimphu" }],
      ["Drive to Punakha", "Cross the Dochu La pass (3,115 m) and descend to the Punakha valley.", { maxAltitude: 3115, meals: "B, L, D", accommodation: "Hotel in Punakha" }],
      ["Punakha sightseeing", "Visit Punakha dzong and hike to Chimi Lhakhang temple.", { maxAltitude: 1240, meals: "B, L, D", accommodation: "Hotel in Punakha" }],
      ["Drive to Paro", "Return west across the mountains to Paro valley.", { maxAltitude: 2250, meals: "B, L, D", accommodation: "Hotel in Paro" }],
      ["Tiger's Nest hike", "Climb to the cliff-side Taktsang monastery, Bhutan's most famous sight.", { trekkingHours: "4–5 hrs", maxAltitude: 3120, meals: "B, L, D", accommodation: "Hotel in Paro" }],
      ["Paro sightseeing", "Visit Paro dzong, the national museum and Kyichu Lhakhang.", { maxAltitude: 2250, meals: "B, L, D", accommodation: "Hotel in Paro" }],
      ["Departure", "Transfer to Paro airport for your onward flight.", { meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "dolpo-to-jomsom-trek",
    title: "Dolpo to Jomsom Trek",
    subtitle: "A remote traverse of the Tibetan plateau behind the Dhaulagiri",
    destination: "nepal",
    region: "dolpo",
    categories: ["trekking-hiking"],
    durationDays: 22,
    difficulty: "STRENUOUS",
    maxAltitude: 5360,
    accommodation: "Camping and basic teahouses; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: "June–September",
    groupSize: "2–8 trekkers",
    priceUsd: 3250,
    featured: false,
    cover: IMG("rara-1.jpg"),
    images: [
      [IMG("rara-1.jpg"), "High-altitude lake beneath the Dolpo peaks"],
      [IMG("rara-3.jpg"), "Remote valley in far-western Nepal"],
      [IMG("teahouse-8.jpg"), "Lodge in a high dry valley"],
      [IMG("mustang-5.jpg"), "Walled village in the trans-Himalaya"],
    ],
    highlights: [
      "Trek through Shey Phoksundo National Park and the Phoksundo lake",
      "Cross the Kang La and Neng La passes",
      "Experience Bon and Buddhist culture in remote villages",
      "Cross from Dolpo into the Kali Gandaki valley",
    ],
    overview:
      "This is one of Nepal's great expedition treks, crossing the high, dry Dolpo plateau from the Phoksundo lake to the Kali Gandaki. The route passes villages that still follow the Bon religion, crosses two high passes and requires full camping support. It suits experienced trekkers looking for a genuine wilderness journey.",
    essentialInfo:
      "A long, remote and demanding trek requiring camping. Previous high-altitude trekking experience and a good level of fitness are essential. Weather can be severe, and the itinerary includes contingency days. Special permits are required and are arranged by us.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and permit briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Nepalgunj", "A short flight to the Terai lowlands.", { maxAltitude: 150, meals: "B, L, D", accommodation: "Hotel in Nepalgunj" }],
      ["Fly to Juphal, trek to Dunai", "A spectacular mountain flight into Dolpo, then a short walk to Dunai.", { trekkingHours: "3–4 hrs", maxAltitude: 2140, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Ankhe", "Walk beside the Thuli Bheri river through terraced villages.", { trekkingHours: "6 hrs", maxAltitude: 2890, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Renje", "Climb through forest to the village of Renje.", { trekkingHours: "5–6 hrs", maxAltitude: 3010, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Phoksundo Lake", "A dramatic climb to the turquoise lake and Ringmo village.", { trekkingHours: "6–7 hrs", maxAltitude: 3620, meals: "B, L, D", accommodation: "Camp" }],
      ["Explore Phoksundo", "Visit Ringmo village and the lakeside monastery.", { maxAltitude: 3730, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Phoksundo Bhanjyang", "Climb along the lakeshore to the base of the Kang La.", { trekkingHours: "4–5 hrs", maxAltitude: 4070, meals: "B, L, D", accommodation: "Camp" }],
      ["Cross the Kang La to Shey Gompa", "Cross the 5,360 m pass and descend to the ancient monastery of Shey.", { trekkingHours: "7–8 hrs", maxAltitude: 5360, meals: "B, L, D", accommodation: "Camp" }],
      ["Explore Shey", "Visit the monastery and the surrounding valleys.", { maxAltitude: 4390, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Namgung", "Walk through high pastureland to the village of Namgung.", { trekkingHours: "5–6 hrs", maxAltitude: 4360, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Saldang", "A short walk to the largest village in Dolpo.", { trekkingHours: "3–4 hrs", maxAltitude: 3770, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Yak Kharka", "Climb to high grazing pastures.", { trekkingHours: "5–6 hrs", maxAltitude: 4350, meals: "B, L, D", accommodation: "Camp" }],
      ["Cross the Neng La", "A high pass crossing into the Kali Gandaki watershed.", { trekkingHours: "7–8 hrs", maxAltitude: 5130, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Chharka", "Descend to the village of Chharka in a dramatic canyon.", { trekkingHours: "6–7 hrs", maxAltitude: 4120, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Norbung Khola", "Walk along the river through remote valleys.", { trekkingHours: "6 hrs", maxAltitude: 4050, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Sangda", "Climb to the village of Sangda beneath the Dhaulagiri range.", { trekkingHours: "6–7 hrs", maxAltitude: 4360, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Jomsom", "The final day into the Kali Gandaki valley and the town of Jomsom.", { trekkingHours: "6–7 hrs", maxAltitude: 2720, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Pokhara and Kathmandu", "Morning flights to Kathmandu; farewell dinner.", { maxAltitude: 1400, meals: "B, D", accommodation: "Hotel in Kathmandu" }],
      ["Contingency day", "A spare day for weather or flight delays.", { meals: "B", accommodation: "Hotel in Kathmandu" }],
      ["Departure", "Transfer to the airport for your international flight.", { meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "rara-lake-trek",
    title: "Rara Lake Trek",
    subtitle: "Nepal's largest lake, in the quiet far west",
    destination: "nepal",
    region: "rara",
    categories: ["trekking-hiking"],
    durationDays: 12,
    difficulty: "MODERATE",
    maxAltitude: 3710,
    accommodation: "Camping and basic teahouses; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: "March–May and September–November",
    groupSize: "2–10 trekkers",
    priceUsd: 1150,
    featured: false,
    cover: IMG("rara-2.jpg"),
    images: [
      [IMG("rara-2.jpg"), "Rara Lake with its mirror reflection"],
      [IMG("rara-5.jpg"), "Forest and mountains around Rara"],
      [IMG("teahouse-7.jpg"), "Trail in far-western Nepal"],
    ],
    highlights: [
      "Walk to Rara Lake, the largest lake in Nepal",
      "Explore Rara National Park and its pine forests",
      "Experience the quiet culture of the far west",
      "Enjoy a low-altitude trek with big mountain views",
    ],
    overview:
      "The Rara Lake Trek is a gentle, low-altitude journey to Nepal's largest lake, set in a national park of pine and rhododendron forest. The far west sees very few trekkers, so the trail and villages retain an unhurried rhythm. The lake's deep blue water and surrounding peaks make the long journey there worthwhile.",
    essentialInfo:
      "A moderate trek suitable for fit beginners; days involve 5–7 hours of walking with little altitude risk. Transport is by flight to Nepalgunj and a mountain flight to Talcha, and weather can delay flights. Basic accommodation and camping are part of the experience.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Nepalgunj", "A short flight to the Terai lowlands.", { maxAltitude: 150, meals: "B, L, D", accommodation: "Hotel in Nepalgunj" }],
      ["Fly to Talcha, trek to Rara Lake", "A spectacular mountain flight and a short walk to the lakeshore.", { trekkingHours: "3–4 hrs", maxAltitude: 3050, meals: "B, L, D", accommodation: "Camp" }],
      ["Explore Rara Lake", "Walk the lakeshore trails and visit the Murma village.", { trekkingHours: "4–5 hrs", maxAltitude: 3100, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Murma Top", "Climb above the lake for panoramic views across the park.", { trekkingHours: "5–6 hrs", maxAltitude: 3710, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Gamgadhi", "Walk east through forest and villages toward the district headquarters.", { trekkingHours: "6–7 hrs", maxAltitude: 2000, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Bota", "A pleasant day through terraced farmland.", { trekkingHours: "5–6 hrs", maxAltitude: 1900, meals: "B, L, D", accommodation: "Camp" }],
      ["Trek to Jumla", "Descend to the historic town of Jumla.", { trekkingHours: "6 hrs", maxAltitude: 2370, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Explore Jumla", "Visit the town and the nearby Tila valley.", { maxAltitude: 2370, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Nepalgunj and Kathmandu", "Return flights to Kathmandu.", { maxAltitude: 1400, meals: "B, D", accommodation: "Hotel in Kathmandu" }],
      ["Free day in Kathmandu", "A spare day for sightseeing or shopping.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
      ["Departure", "Transfer to the airport for your international flight.", { meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "everest-view-trek",
    title: "Everest View Trek",
    subtitle: "A short, comfortable introduction to the Khumbu",
    destination: "nepal",
    region: "everest",
    categories: ["trekking-hiking", "family-adventure"],
    durationDays: 8,
    difficulty: "EASY",
    maxAltitude: 3880,
    accommodation: "Comfortable teahouse lodges; hotel in Kathmandu",
    meals: mealsTrek,
    bestSeason: bestSeasonTrek,
    groupSize: "2–14 trekkers",
    priceUsd: 890,
    featured: false,
    cover: IMG("guide-5.jpg"),
    images: [
      [IMG("guide-5.jpg"), "Trekkers with their guide in the Khumbu"],
      [IMG("guide-6.jpg"), "Group walking beneath the peaks"],
      [IMG("everest-4.jpg"), "The Everest trail above the Dudh Kosi"],
      [IMG("teahouse-3.jpg"), "Comfortable lodge terrace"],
    ],
    highlights: [
      "See Everest, Lhotse and Ama Dablam from the Everest View Hotel",
      "Walk to the Sherpa villages of Khunde and Khumjung",
      "Stay in comfortable teahouses with short walking days",
      "A great first trek for families and first-time trekkers",
    ],
    overview:
      "The Everest View Trek is designed for travellers who want the big mountain views without a long or very high trek. After the flight to Lukla, the trail climbs to Namche Bazaar and the villages of Khunde and Khumjung, with a night at the Everest View Hotel for a panoramic sunrise. Days are short and the highest sleeping altitude is 3,880 m.",
    essentialInfo:
      "A gentle trek suitable for families with children aged ten and above. Walking days are 4–5 hours on good trails. The itinerary includes two acclimatisation days in Namche. Weather can close Lukla airport, so keep a buffer day at the end of your trip.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and briefing.", { accommodation: "Hotel in Kathmandu", meals: "Welcome dinner" }],
      ["Fly to Lukla, trek to Phakding", "Mountain flight and a gentle afternoon walk.", { trekkingHours: "3–4 hrs", maxAltitude: 2610, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Namche Bazaar", "Climb to the Sherpa capital, with first views of Everest.", { trekkingHours: "6–7 hrs", maxAltitude: 3440, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Acclimatisation in Namche", "Short hikes above the village and a visit to the local market.", { maxAltitude: 3600, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Khumjung", "Walk to the traditional Sherpa village and its monastery school.", { trekkingHours: "3–4 hrs", maxAltitude: 3790, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Everest View Hotel and Khunde", "Sunrise at the Everest View Hotel, then walk to Khunde village.", { trekkingHours: "4–5 hrs", maxAltitude: 3880, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Trek to Lukla", "Descend through the valley to Lukla.", { trekkingHours: "6–7 hrs", maxAltitude: 2860, meals: "B, L, D", accommodation: "Teahouse" }],
      ["Fly to Kathmandu", "Return flight and farewell dinner.", { maxAltitude: 1400, meals: "B, D", accommodation: "Hotel in Kathmandu" }],
    ]),
  },
  {
    slug: "kathmandu-heritage-tour",
    title: "Kathmandu Heritage Tour",
    subtitle: "Four days among the temples, squares and crafts of the valley",
    destination: "nepal",
    region: null,
    categories: ["cultural-tours", "sightseeing-activities"],
    durationDays: 4,
    difficulty: "EASY",
    maxAltitude: 1400,
    accommodation: "Boutique hotel in Kathmandu",
    meals: "Breakfast daily",
    bestSeason: "Year-round",
    groupSize: "2–12 travellers",
    priceUsd: 420,
    featured: false,
    cover: IMG("kathmandu-1.jpg"),
    images: [
      [IMG("kathmandu-1.jpg"), "Durbar Square temples at golden hour"],
      [IMG("kathmandu-2.jpg"), "Ancient temple architecture in Patan"],
      [IMG("kathmandu-3.jpg"), "Courtyard shrine in the old city"],
      [IMG("kathmandu-5.jpg"), "Stupa and prayer flags in the valley"],
    ],
    highlights: [
      "Explore four UNESCO World Heritage Sites",
      "Visit the sacred stupas of Swayambhunath and Boudhanath",
      "See the living crafts of Patan and Bhaktapur",
      "Private guide and comfortable transport throughout",
    ],
    overview:
      "Kathmandu Valley holds seven World Heritage monuments within a few kilometres of each other. This short tour covers the essential sites — Durbar Squares, the great stupas and the ancient cities of Patan and Bhaktapur — with a local guide who explains the history and living culture of each place. It is an ideal add-on before or after a trek.",
    essentialInfo:
      "An easy, vehicle-based tour with walking at each site. Comfortable shoes and modest clothing for temples are recommended. Entrance fees are included. The tour can be extended to include sunrise at Nagarkot or a mountain flight.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and transfer to your hotel; evening walk in Thamel.", { maxAltitude: 1400, meals: "D", accommodation: "Boutique hotel" }],
      ["Kathmandu Durbar Square and Swayambhunath", "Visit the old royal square, the living goddess temple and the monkey temple stupa.", { maxAltitude: 1400, meals: "B", accommodation: "Boutique hotel" }],
      ["Patan and Boudhanath", "Explore Patan's Durbar Square and craft workshops, then the great stupa at Boudhanath.", { maxAltitude: 1400, meals: "B", accommodation: "Boutique hotel" }],
      ["Bhaktapur and departure", "Visit Bhaktapur's medieval squares and pottery square, then transfer to the airport.", { maxAltitude: 1400, meals: "B", accommodation: "—" }],
    ]),
  },
  {
    slug: "nepal-family-adventure",
    title: "Nepal Family Adventure",
    subtitle: "A relaxed multi-activity holiday designed for families",
    destination: "nepal",
    region: null,
    categories: ["family-adventure", "sightseeing-activities"],
    durationDays: 7,
    difficulty: "EASY",
    maxAltitude: 2100,
    accommodation: "Comfortable hotels and lodges",
    meals: "Breakfast daily and selected meals",
    bestSeason: "October–March",
    groupSize: "2–12 travellers",
    priceUsd: 890,
    featured: false,
    cover: IMG("pokhara-1.jpg"),
    images: [
      [IMG("pokhara-1.jpg"), "Phewa Lake and the Annapurna range"],
      [IMG("guide-5.jpg"), "Family walking with a guide"],
      [IMG("pokhara-2.jpg"), "Boating on Phewa Lake"],
      [IMG("kathmandu-3.jpg"), "Cultural sightseeing in Kathmandu"],
    ],
    highlights: [
      "Gentle day hikes with mountain views",
      "Boating on Phewa Lake and the Peace Pagoda walk",
      "A short wildlife and culture programme in Chitwan",
      "Flexible pacing designed for children",
    ],
    overview:
      "This holiday is built for families: short walks, comfortable hotels and a mix of culture, nature and gentle activity. The itinerary combines Kathmandu's heritage, the lakeside town of Pokhara and a short stay in Chitwan, with enough free time for everyone to enjoy the trip at their own pace.",
    essentialInfo:
      "No trekking experience is needed. Activities are optional and can be adapted to the ages in your group. Chitwan involves light walking and jeep safaris. Bring sun protection, comfortable shoes and light layers.",
    itinerary: itin([
      ["Arrival in Kathmandu", "Airport pickup and hotel check-in.", { maxAltitude: 1400, meals: "D", accommodation: "Hotel in Kathmandu" }],
      ["Kathmandu sightseeing", "Visit Durbar Square and Swayambhunath with a child-friendly guide.", { maxAltitude: 1400, meals: "B", accommodation: "Hotel in Kathmandu" }],
      ["Fly to Pokhara", "A short flight to the lake city and an afternoon boat ride.", { maxAltitude: 820, meals: "B", accommodation: "Hotel in Pokhara" }],
      ["Australian Camp day hike", "A gentle hike through villages with views of the Annapurna range.", { trekkingHours: "4–5 hrs", maxAltitude: 2100, meals: "B, L", accommodation: "Hotel in Pokhara" }],
      ["Drive to Chitwan", "Travel to the Terai and settle into your jungle lodge.", { maxAltitude: 200, meals: "B, L, D", accommodation: "Jungle lodge" }],
      ["Chitwan activities", "Jeep safari, canoe ride and a visit to the elephant briefing centre.", { maxAltitude: 200, meals: "B, L, D", accommodation: "Jungle lodge" }],
      ["Drive or fly to Kathmandu and departure", "Return to Kathmandu and transfer to the airport.", { maxAltitude: 1400, meals: "B", accommodation: "—" }],
    ]),
  },
];

// ---------------------------------------------------------------------------
// Blogs (sample articles)
// ---------------------------------------------------------------------------

const blogs = [
  {
    slug: "everest-base-camp-trek-complete-guide",
    title: "Everest Base Camp Trek: A Complete Guide",
    excerpt:
      "Everything you need to plan the classic walk to the foot of Everest, from flights and permits to acclimatisation and packing.",
    cover: IMG("everest-4.jpg"),
    category: "trekking-guides",
    author: "Himalayan Sanctuary Team",
    featured: true,
    content: `<p>The Everest Base Camp Trek remains the most famous walking holiday in the world, and for good reason. In two weeks you travel from the chaos of Kathmandu to the silence of the high Khumbu, walking beneath some of the highest peaks on earth and staying in the homes and lodges of the Sherpa people.</p>
<h2>How the trek works</h2>
<p>Most itineraries begin with a spectacular flight to the mountain airstrip at Lukla, followed by a walk of twelve days that climbs gradually through the Dudh Kosi valley. The trail passes through Namche Bazaar, the Sherpa capital, before following the Imja Khola to the glacial village of Gorak Shep. From there, a short walk reaches Everest Base Camp at 5,364 m and a pre-dawn climb of Kala Patthar gives the classic sunrise view of the mountain.</p>
<h2>Acclimatisation</h2>
<p>The single most important element of the trek is acclimatisation. Our itineraries include rest days in Namche and Dingboche, and our guides check oxygen saturation every evening. Do not rush the ascent, and speak to your guide immediately if you develop a headache, nausea or dizziness.</p>
<h2>When to go</h2>
<ul><li>March to May: warm days, clear mornings, rhododendrons in bloom.</li><li>September to November: the clearest views and the busiest trails.</li><li>December to February: cold and quiet, with excellent visibility.</li><li>June to August: monsoon rain in the lower valleys, but possible with flexibility.</li></ul>
<h2>What to pack</h2>
<p>A four-season sleeping bag, broken-in walking boots, warm layers and a good rain shell are essential. You do not need technical equipment. Our full packing list covers everything from head torches to water purification.</p>`,
  },
  {
    slug: "best-time-to-trek-in-nepal",
    title: "Best Time to Trek in Nepal: Seasons Explained",
    excerpt:
      "Nepal's trekking seasons are distinct. Here is what to expect from spring, autumn, winter and monsoon on the trail.",
    cover: IMG("annapurna-1.jpg"),
    category: "planning-tips",
    author: "Himalayan Sanctuary Team",
    featured: true,
    content: `<p>Nepal has four distinct seasons, and choosing the right one shapes your whole trek. The good news is that there is a good time for almost every kind of trip, from high passes to quiet low-altitude walks.</p>
<h2>Autumn: September to November</h2>
<p>Autumn is the classic season. The monsoon has washed the air clean, the skies are reliably blue and the temperatures are comfortable at altitude. Expect busy trails and teahouses, particularly in October, and book well in advance.</p>
<h2>Spring: March to May</h2>
<p>Spring brings warmer days, longer daylight and the famous rhododendron blooms in the middle hills. Mornings are usually clear, though afternoon cloud can build later in the season. It is a superb time for climbing peaks.</p>
<h2>Winter: December to February</h2>
<p>Winter offers quiet trails and outstanding visibility, but it is cold at altitude, with short days and snow on high passes. Lower-altitude treks such as Ghorepani or the Everest View route are excellent choices.</p>
<h2>Monsoon: June to August</h2>
<p>The monsoon brings rain and leeches to the lower hills, but the trans-Himalayan regions of Mustang and Dolpo sit beyond the rain shadow. These are superb summer destinations, along with cultural tours and the Tibetan plateau.</p>`,
  },
  {
    slug: "mount-kailash-a-sacred-journey",
    title: "Mount Kailash: A Journey to the Sacred Mountain",
    excerpt:
      "Why pilgrims from four religions walk the 52 km kora around Mount Kailash, and how to prepare for the Dolma La.",
    cover: IMG("tibet-4.jpg"),
    category: "culture-heritage",
    author: "Himalayan Sanctuary Team",
    featured: false,
    content: `<p>Mount Kailash rises 6,638 m above the Tibetan plateau, a perfectly isolated pyramid of black rock that has never been climbed. For Buddhists, Hindus, Bon practitioners and Jains it is the centre of the spiritual world, and the 52 km circuit around its base is one of the most important pilgrimages in Asia.</p>
<h2>The kora</h2>
<p>The circuit begins at Darchen and follows a wide western valley to the monastery of Dirapuk, directly beneath the north face. The second day crosses the Dolma La at 5,630 m, the highest point of the route, before descending past the turquoise lake of Gauri Kund. A final day returns to Darchen through the eastern valley.</p>
<h2>Preparation</h2>
<p>Acclimatisation is the key challenge. Our itinerary spends several days at altitude before the kora begins, and support vehicles carry all equipment. You should walk at a steady pace, drink plenty of water and be prepared for cold, wind and basic accommodation.</p>
<h2>Lake Manasarovar</h2>
<p>South of Kailash lies Lake Manasarovar, the highest freshwater lake in the world. Pilgrims bathe in its waters and circumambulate its shore, and the sunsets across the lake toward the Himalaya are unforgettable.</p>`,
  },
  {
    slug: "tigers-nest-bhutan-guide",
    title: "Visiting Tiger's Nest: Bhutan's Most Famous Monastery",
    excerpt:
      "How to hike to Taktsang monastery, what the climb involves and how to combine it with a cultural journey through Bhutan.",
    cover: IMG("bhutan-1.jpg"),
    category: "trekking-guides",
    author: "Himalayan Sanctuary Team",
    featured: false,
    content: `<p>Tiger's Nest, or Taktsang Palphug, clings to a cliff 900 m above the Paro valley. It is Bhutan's most recognisable sight and a rewarding half-day hike for almost any visitor.</p>
<h2>The hike</h2>
<p>The trail climbs through blue pine forest to a cafeteria viewpoint, from where the monastery first appears across the gorge. From there, steps and paths continue to the main entrance. The round trip takes four to five hours and climbs about 600 m. Horses can be arranged for the outward journey, but the return is on foot.</p>
<h2>What to bring</h2>
<p>Carry water, sun protection and a light layer. Photography is not permitted inside the chapels, and visitors must dress modestly. The trail is well maintained but can be slippery after rain.</p>
<h2>Extending your stay</h2>
<p>Tiger's Nest is best combined with the dzongs of Paro and Thimphu, the Dochu La pass and the Punakha valley. Our eight-day cultural journey includes all of these, paced for comfort with a local Bhutanese guide.</p>`,
  },
  {
    slug: "responsible-trekking-in-the-himalaya",
    title: "Responsible Trekking in the Himalaya",
    excerpt:
      "How to choose operators, look after porters and reduce your impact on fragile mountain environments.",
    cover: IMG("prayerflags-5.jpg"),
    category: "travel-stories",
    author: "Himalayan Sanctuary Team",
    featured: false,
    content: `<p>Trekking in the Himalaya brings income to remote communities, but it also places pressure on fragile environments and on the people who carry our bags. Travelling responsibly means making deliberate choices before and during your trip.</p>
<h2>Choose a responsible operator</h2>
<p>Ask how guides and porters are recruited, what insurance they receive and what their daily wage and load limits are. A responsible company will answer these questions clearly. It will also hold the correct licences and follow the national park rules that protect the landscapes you have come to see.</p>
<h2>Look after your crew</h2>
<p>Tip fairly, learn the names of the people supporting you and respect the load limits agreed for porters. If you see a porter without adequate clothing or shelter, raise it with your guide or operator immediately.</p>
<h2>Reduce your footprint</h2>
<ul><li>Carry a refillable water bottle and purification tablets.</li><li>Avoid single-use plastics wherever possible.</li><li>Stay in locally owned lodges and buy local produce.</li><li>Respect sacred sites: walk clockwise around chortens and mani walls.</li></ul>`,
  },
  {
    slug: "himalayan-trek-packing-list",
    title: "The Essential Himalayan Trek Packing List",
    excerpt:
      "A practical, layer-by-layer packing list for teahouse treks in Nepal, Tibet and Bhutan.",
    cover: IMG("teahouse-1.jpg"),
    category: "planning-tips",
    author: "Himalayan Sanctuary Team",
    featured: false,
    content: `<p>Packing for a Himalayan trek is about layers, not quantity. Teahouse treks do not require camping equipment, but temperatures swing from warm afternoons to freezing nights, so you need clothing that adapts.</p>
<h2>Clothing</h2>
<ul><li>Two or three moisture-wicking base layers.</li><li>A warm fleece or down jacket.</li><li>A waterproof and windproof shell.</li><li>Trekking trousers and a pair of thermal leggings.</li><li>A warm hat, sun hat, gloves and several pairs of walking socks.</li></ul>
<h2>Footwear</h2>
<p>Broken-in trekking boots with good ankle support are the most important item you will bring. Pair them with liner socks to reduce blistering, and bring sandals or light shoes for evenings in the lodge.</p>
<h2>Equipment</h2>
<ul><li>A four-season sleeping bag (comfort rating to -10°C for high treks).</li><li>A 30–40 litre daypack with a rain cover.</li><li>Head torch, water bottles and purification tablets.</li><li>Trekking poles, sunscreen and lip balm.</li><li>A basic first-aid kit and your personal medication.</li></ul>
<p>Our full packing list is sent with every trip confirmation, and our guides carry group equipment including a first-aid kit and pulse oximeter.</p>`,
  },
  {
    slug: "manaslu-the-quiet-circuit",
    title: "Manaslu: The Quiet Alternative to Annapurna",
    excerpt:
      "Why the Manaslu Circuit is the best choice for trekkers seeking classic Himalayan scenery without the crowds.",
    cover: IMG("annapurna-6.jpg"),
    category: "trekking-guides",
    author: "Himalayan Sanctuary Team",
    featured: false,
    content: `<p>Twenty years ago the Annapurna Circuit was a quiet trail. Today, trekkers who want that experience look to Manaslu, a restricted area that circles the world's eighth-highest mountain.</p>
<h2>The route</h2>
<p>The circuit begins at Machha Khola and follows the steep Budi Gandaki gorge through a succession of villages and dramatic suspension bridges. Above Samagaun the valley opens, and the trail crosses the Larkya La at 5,106 m before descending into the Marsyangdi valley.</p>
<h2>Why it is special</h2>
<p>The restricted-area permit limits numbers, so lodges and trails remain peaceful. The culture is strongly Tibetan Buddhist, with monasteries, mani walls and villages that see far fewer visitors than the Annapurna or Everest regions.</p>
<h2>Practical notes</h2>
<p>The circuit takes about fourteen days and requires a guide and a special permit, both arranged by us. It is a demanding trek, so allow time for acclimatisation and a contingency day. Combine it with the Tsum valley for a longer, even quieter journey.</p>`,
  },
];

// ---------------------------------------------------------------------------
// Reviews — SAMPLE DATA, marked unverified on purpose
// ---------------------------------------------------------------------------

const reviews = [
  {
    customerName: "Sarah Whitfield",
    country: "United Kingdom",
    tripName: "Everest Base Camp Trek",
    rating: 5,
    source: "Tripadvisor",
    reviewDate: new Date("2024-11-12"),
    content:
      "An unforgettable two weeks. Our guide managed the pace beautifully, checked on us every evening and shared so much knowledge about Sherpa culture. The views from Kala Patthar at sunrise were worth every step.",
  },
  {
    customerName: "Lukas Bergmann",
    country: "Germany",
    tripName: "Annapurna Circuit Trek",
    rating: 5,
    source: "Google Reviews",
    reviewDate: new Date("2024-10-03"),
    content:
      "Well organised from the first email to the airport drop-off. The itinerary had enough acclimatisation days, and our porter team was fantastic. Crossing Thorong La was the highlight of our trip to Nepal.",
  },
  {
    customerName: "Aiko Tanaka",
    country: "Japan",
    tripName: "Bhutan Cultural Journey",
    rating: 5,
    source: "Tripadvisor",
    reviewDate: new Date("2025-03-21"),
    content:
      "Bhutan was a dream. The guide was thoughtful and flexible, adjusting the pace when we needed it. Tiger's Nest at sunrise, with the valley below, is something I will never forget.",
  },
  {
    customerName: "Marc Dubois",
    country: "France",
    tripName: "Manaslu Circuit Trek",
    rating: 4,
    source: "Google Reviews",
    reviewDate: new Date("2024-09-28"),
    content:
      "A beautiful, quiet trail with very few other trekkers. The Larkya La was tough but our guide made sure we were safe and comfortable. Food and lodging were better than I expected in such a remote region.",
  },
  {
    customerName: "Priya Raman",
    country: "India",
    tripName: "Kathmandu Heritage Tour",
    rating: 5,
    source: "Google Reviews",
    reviewDate: new Date("2025-01-05"),
    content:
      "A perfect short introduction to Kathmandu. Our guide explained the history of each temple without overwhelming us, and the car and driver were always punctual. Highly recommended for a first visit.",
  },
  {
    customerName: "Elena Petrova",
    country: "Bulgaria",
    tripName: "Mount Kailash Pilgrimage Tour",
    rating: 5,
    source: "Tripadvisor",
    reviewDate: new Date("2024-06-18"),
    content:
      "The kora was the most challenging and meaningful walk of my life. The team looked after us at altitude and handled all the permits smoothly. Watching pilgrims at the Dolma La was deeply moving.",
  },
];

// ---------------------------------------------------------------------------
// Team — SAMPLE DATA
// ---------------------------------------------------------------------------

const team = [
  {
    name: "Dorje Sherpa",
    role: "Founder & Lead Trekking Guide",
    bio: "Dorje was born in the Khumbu region and has spent more than twenty years guiding treks and climbs across Nepal and Tibet. He holds international wilderness first-aid certification and has led more than one hundred groups to Everest Base Camp.",
    yearsExperience: 22,
    certifications: ["Wilderness First Responder", "Nepal Government Trekking Guide Licence"],
    isLeadership: true,
  },
  {
    name: "Pasang Lama",
    role: "Senior Climbing Guide",
    bio: "Pasang specialises in trekking peaks and expedition support, with ascents of Mera, Island and Lobuche peaks. He is known for his careful approach to safety and his patient instruction on the mountain.",
    yearsExperience: 16,
    certifications: ["IFMGA Aspirant Guide", "High-Altitude Rescue Training"],
    isLeadership: true,
  },
  {
    name: "Anita Gurung",
    role: "Operations Manager",
    bio: "Anita coordinates every trip, from permits and flights to lodge bookings. She has worked in Nepali tourism for over a decade and is the person who keeps each itinerary running smoothly behind the scenes.",
    yearsExperience: 11,
    certifications: ["Nepal Tourism Management Diploma"],
    isLeadership: true,
  },
  {
    name: "Karma Wangchuk",
    role: "Bhutan & Tibet Specialist",
    bio: "Karma designs our Bhutan and Tibet journeys, drawing on years of experience guiding cultural tours across the Himalayan plateau. He speaks Dzongkha, Tibetan and English.",
    yearsExperience: 14,
    certifications: ["Bhutan Licensed Guide", "Tibet Tour Guide Certificate"],
    isLeadership: false,
  },
  {
    name: "Mingma Sherpa",
    role: "Trekking Guide",
    bio: "Mingma grew up in the Everest region and has guided treks throughout Nepal. His warmth and local knowledge bring the trails to life for our guests.",
    yearsExperience: 9,
    certifications: ["Wilderness First Aid", "Nepal Government Trekking Guide Licence"],
    isLeadership: false,
  },
  {
    name: "Sunita Rai",
    role: "Customer Experience Lead",
    bio: "Sunita looks after every enquiry, helping travellers choose the right trip and prepare with confidence. She is usually the first person you will speak to and the one who remembers your itinerary.",
    yearsExperience: 8,
    certifications: ["Customer Experience Certification"],
    isLeadership: false,
  },
];

// ---------------------------------------------------------------------------
// FAQs — SAMPLE DATA
// ---------------------------------------------------------------------------

const faqs = [
  {
    question: "Do I need previous trekking experience?",
    answer:
      "Not for every trip. Our gentle treks and cultural tours suit first-time travellers, while higher routes such as the Three Passes or Manaslu require previous hill walking. Each trip page lists the fitness and experience required, and we are happy to advise you by email.",
    category: "Planning",
  },
  {
    question: "How do I obtain a visa for Nepal?",
    answer:
      "Most nationalities can obtain a tourist visa on arrival at Kathmandu airport or online before travel. You will need a passport valid for at least six months and a passport photograph. We send current visa guidance with your booking confirmation.",
    category: "Planning",
  },
  {
    question: "What is the best time of year to trek?",
    answer:
      "March to May and September to November offer the most reliable weather and the clearest mountain views. Winter is cold but quiet, and the trans-Himalayan regions of Mustang and Dolpo are excellent during the summer monsoon.",
    category: "Planning",
  },
  {
    question: "Do I need travel insurance?",
    answer:
      "Yes. Travel insurance covering high-altitude trekking and helicopter evacuation is mandatory for all our trips. Please check that your policy covers the maximum altitude of your chosen itinerary.",
    category: "Safety",
  },
  {
    question: "How much should I tip my guides and porters?",
    answer:
      "Tipping is customary in Nepal but never obligatory. As a guide, most groups pool around USD 10–15 per trekker per day for the whole crew, distributed at the end of the trek. Your guide will help organise this transparently.",
    category: "On the trail",
  },
  {
    question: "What happens if I get altitude sickness?",
    answer:
      "Our guides are trained to recognise the symptoms of altitude sickness and carry a pulse oximeter and first-aid kit. The first response is to stop ascending, rest and hydrate; if symptoms worsen we descend immediately. Severe cases require evacuation, which your insurance should cover.",
    category: "Safety",
  },
  {
    question: "Can you arrange my international flights?",
    answer:
      "We generally recommend booking international flights directly with the airline or your travel agent. We will advise on arrival and departure timings so that your itinerary connects smoothly with your trek.",
    category: "Booking",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Deposits are refundable up to 60 days before departure, less any non-recoverable costs such as permits and internal flights. Full terms are provided with your booking confirmation.",
    category: "Booking",
  },
];

// ---------------------------------------------------------------------------
// Site settings
// ---------------------------------------------------------------------------

const settings = {
  siteName: "Himalayan Sanctuary Adventure",
  tagline: "Trekking, climbing and cultural journeys in Nepal, Tibet and Bhutan",
  email: "info@himalayasanctuary.com",
  phone: "+977 1 4412345",
  whatsapp: "+977 9801123456",
  address: "Thamel, Kathmandu 44600, Nepal",
  established: "2009",
  heroTitle: "Walk beyond the ordinary",
  heroSubtitle:
    "Small-group trekking, climbing and cultural journeys in Nepal, Tibet and Bhutan, led by local guides who call these mountains home.",
  aboutShort:
    "Himalayan Sanctuary Adventure is a Kathmandu-based travel company creating trekking, climbing and cultural journeys across the Himalaya.",
  stats: JSON.stringify([
    { value: "15+", label: "Years guiding in the Himalaya" },
    { value: "4,800+", label: "Travellers guided safely" },
    { value: "40+", label: "Routes across Nepal, Tibet and Bhutan" },
    { value: "98%", label: "Travellers rate us excellent" },
  ]),
  social: JSON.stringify({ facebook: "https://facebook.com", instagram: "https://instagram.com", youtube: "" }),
  whatsappMessage: "Hello, I would like to plan a trip to the Himalaya.",
};

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------

async function main() {
  console.log("Seeding database…");

  // Clean in dependency order
  await prisma.tripCategory.deleteMany();
  await prisma.tripImage.deleteMany();
  await prisma.itineraryDay.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.review.deleteMany();
  await prisma.inquiry.deleteMany();
  await prisma.blog.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.region.deleteMany();
  await prisma.category.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.adminUser.deleteMany();

  const destinationMap = {};
  const regionMap = {};
  for (const d of destinations) {
    const created = await prisma.destination.create({
      data: {
        slug: d.slug,
        name: d.name,
        country: d.country,
        tagline: d.tagline,
        description: d.description,
        heroImage: d.heroImage,
      },
    });
    destinationMap[d.slug] = created.id;
    for (const r of d.regions) {
      const rc = await prisma.region.create({
        data: {
          slug: r.slug,
          name: r.name,
          description: r.description,
          heroImage: r.image || null,
          destinationId: created.id,
        },
      });
      regionMap[r.slug] = rc.id;
    }
  }

  const categoryMap = {};
  for (const c of categories) {
    const created = await prisma.category.create({
      data: { slug: c.slug, name: c.name, type: c.type, description: c.description, image: c.image || null, icon: c.icon || null },
    });
    categoryMap[c.slug] = created.id;
  }

  const tripMap = {};
  for (const t of trips) {
    const coverImage = t.cover;
    const created = await prisma.trip.create({
      data: {
        slug: t.slug,
        title: t.title,
        subtitle: t.subtitle,
        overview: t.overview,
        destinationId: destinationMap[t.destination],
        regionId: t.region ? regionMap[t.region] : null,
        durationDays: t.durationDays,
        difficulty: t.difficulty,
        maxAltitude: t.maxAltitude,
        accommodation: t.accommodation,
        meals: t.meals,
        bestSeason: t.bestSeason,
        groupSize: t.groupSize,
        priceUsd: t.priceUsd,
        featured: t.featured,
        highlights: t.highlights,
        inclusions: commonInclusions,
        exclusions: commonExclusions,
        essentialInfo: t.essentialInfo,
        images: {
          create: [
            { url: coverImage, alt: t.images[0][1], isCover: true, sortOrder: 0 },
            ...t.images.slice(1).map(([url, alt], i) => ({ url, alt, isCover: false, sortOrder: i + 1 })),
          ],
        },
        itinerary: {
          create: t.itinerary,
        },
        categories: {
          create: t.categories.map((slug, i) => ({
            categoryId: categoryMap[slug],
            isPrimary: i === 0,
          })),
        },
      },
    });
    tripMap[t.slug] = created.id;
  }

  for (const b of blogs) {
    await prisma.blog.create({
      data: {
        slug: b.slug,
        title: b.title,
        excerpt: b.excerpt,
        content: b.content,
        coverImage: b.cover,
        coverAlt: b.title,
        categoryId: categoryMap[b.category],
        authorName: b.author,
        isFeatured: b.featured,
        publishedAt: new Date(Date.now() - Math.floor(Math.random() * 120) * 86400000),
      },
    });
  }

  for (const r of reviews) {
    const tripId = tripMap[r.tripName.toLowerCase().replace(/[^a-z0-9]+/g, "-")] || null;
    await prisma.review.create({
      data: { ...r, tripId, isVerified: false, published: true },
    });
  }

  for (const m of team) {
    await prisma.teamMember.create({ data: m });
  }

  for (const f of faqs) {
    await prisma.faq.create({ data: f });
  }

  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.create({ data: { key, value } });
  }

  const passwordHash = await bcrypt.hash("Admin@12345", 10);
  await prisma.adminUser.create({
    data: {
      name: "Site Administrator",
      email: "admin@himalayasanctuary.com",
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });

  console.log("Seed complete.");
  console.log("Admin login: admin@himalayasanctuary.com / Admin@12345 (development only)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
