export type FeaturedTripFact = {
  label: string;
  value: string;
};

export type TripDetailItineraryDay = {
  day: string;
  title: string;
  description: string[];
  notes?: string[];
  meals?: string;
};

export type TripDetailBlock = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
};

export type TripDetails = {
  outline: string[];
  itinerary: TripDetailItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  essentialInfo: TripDetailBlock[];
  faq: Array<{ question: string; answer: string }>;
};

export type FeaturedTrip = {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  facts: FeaturedTripFact[];
  highlights: string[];
  overview: string[];
  details?: TripDetails;
};

export const FEATURED_TRIPS: FeaturedTrip[] = [
  {
    slug: "ghorepani-poon-hill-trek",
    title: "Ghorepani Poon Hill Trek",
    image: "/images/featured trip/ghorpani.jpg",
    imageAlt: "Trekkers near Poon Hill",
    facts: [
      { label: "Duration", value: "9 days" },
      { label: "Max altitude", value: "3210m" },
      { label: "Transportation", value: "Tourist Bus" },
      { label: "Grade", value: "Easy" },
      { label: "Accommodation", value: "3* Hotel in City & Teahouse During Trek" },
      { label: "Meals", value: "Breakfast in City & All meals during trek" },
      { label: "Best season", value: "Sep - Nov & Mar - May" },
      { label: "Group size", value: "Any" },
    ],
    highlights: [
      "One of Nepal's most visited and well-liked vantage points is Poon Hill. It offers stunning views of Ghorepani Village, Mt. Annapurna, Mt. Dhaulagiri, Mardi Himal, and other mountains from its elevation of 3210 meters.",
      "The Poon Hill Trek provides a variety of mountain vistas along its path, including over a dozen prominent peaks.",
      "Poon Hill is a short but captivating hike.",
      "Savor organic and locally grown food from the hills.",
    ],
    overview: [
      "Ghorepani Poon Hill Trek is also famous as Annapurna Panorama Trekking or Annapurna Sunrise Trekking because breathtaking panoramic views can be observed through this trek.",
      "One of the most well-liked short treks in Nepal, the Ghorepani Poon Hill Trek leads through verdant forests and traditional villages, including Ghorepani, to Poon Hill, where you can take in breathtaking views of the Annapurna ranges, Dhaulagiri, and Nilgiri mountains.",
      "From Pokhara, the energetic lake city, you take a picturesque drive through Tikhedunga to Ulleri, where you begin your easy hike to Ghorepani. The lower Annapurna foothills are vividly depicted by meandering river valleys, colorful rhododendron forests, and verdant terraced fields.",
      "The early-morning hike to the 3,210-meter Poon Hill is the trek's high point. Observe a stunning sunrise that covers the whole Annapurna range from this expansive viewpoint, with views of over 20 prominent peaks.",
      "After taking in these breathtaking views, the trail takes you to Tadapani, where the tranquil surroundings and varied forest ecosystems never cease to mesmerize.",
      "With a delightful blend of cultural immersion and breathtaking mountain views, this is an ideal first adventure in the Annapurna region without the strenuousness of a full Base Camp trek. It is perfect for families and novice hikers.",
      "Poon Hill Trekking lets people feel the Himalayan panorama while providing opportunities to get close to local culture. It is also known as the Photographer's Paradise because it offers remarkable views of the Annapurna and Dhaulagiri ranges.",
      "The landscape of the Dhaulagiri and Annapurna peaks from the Poon Hill viewpoint is one of the most incredible mountain escapes on earth.",
    ],
    details: GHORPANI_POON_HILL_DETAILS,
  },
  {
    slug: "mardi-base-camp-trek",
    title: "Mardi Base Camp Trek",
    image: "/images/featured trip/mardi.jpg",
    imageAlt: "Mardi Himal mountain landscape",
    facts: [
      { label: "Duration", value: "11 days" },
      { label: "Max altitude", value: "4,500m / 14,763ft" },
      { label: "Transportation", value: "Tourist Bus" },
      { label: "Grade", value: "Easy to Moderate" },
      {
        label: "Accommodation",
        value: "3* Category accommodation in Kathmandu and Pokhara and Tea houses during trek",
      },
      { label: "Meals", value: "Breakfast in Kathmandu, Pokhara and All meals during the trek" },
      { label: "Best season", value: "March - May and Sep - Nov (Recommended)" },
      { label: "Group size", value: "Any" },
    ],
    highlights: [
      "Stunning mountain vistas and a manageable pace for time-constrained individuals.",
      "The Mardi Himal Trek is the ideal short Himalayan adventure.",
      "This untraveled route offers a unique perspective of the Annapurna massif and up-close views of Machapuchare.",
      "It is tucked away in the eastern flanks of the Annapurna range.",
    ],
    overview: [
      "The Mardi Base Camp Trek route starts with a picturesque drive to Pokhara, then continues to the quaint village of Dhampus and the trailhead at Deurali.",
      "From there, you travel through thick rhododendron forests, which provide a striking introduction to the area due to their vibrant flora and traditional rural way of life.",
      "The trail climbs through Forest Camp, a peaceful and inspirational location that gradually opens into wide ridgelines, signaling the change from charming village streets and verdant forests to high, sunny views.",
      "The trek follows a clear ridgeline that provides expansive, panoramic views of the Annapurna range as it continues upward to High Camp and Mardi Himal Base Camp.",
      "The Mardi Himal ridge opens up here, offering breathtaking vantage points where the revered Machapuchare, also known as Fishtail Mountain, seems so close that it almost appears reachable.",
      "The sunrise experience from High Camp (3,550m) and Mardi Himal Base Camp (4,500m) rewards you with unmatched views of Annapurna South, Hiunchuli, and Machapuchare.",
      "The descent takes a different path via Jhinu Danda, guaranteeing a change of scenery and a new viewpoint on the area's varied terrain.",
      "Located just east of the Annapurna Base Camp trail, the Mardi Himal Trek begins at Phedi near Pokhara and gradually rises through high hills and alpine forests.",
      "For trekkers who are moderately fit and want to experience the Himalayas without the length of longer expeditions, this week-long trek is perfect.",
    ],
    details: MARDI_BASE_CAMP_DETAILS,
  },
  {
    slug: "road-free-annapurna-circuit-trek",
    title: "Road Free Annapurna Circuit Trek",
    image: "/images/featured trip/annapurna.jpg",
    imageAlt: "Annapurna Circuit mountain landscape",
    facts: [
      { label: "Duration", value: "14 days" },
      { label: "Max altitude", value: "5416m" },
      { label: "Transportation", value: "Bus / Jeep" },
      { label: "Grade", value: "Strenuous" },
      { label: "Accommodation", value: "3-star category in City and Tea houses during trek" },
      { label: "Meals", value: "Breakfast in City and all meals during the trek" },
      { label: "Best season", value: "Autumn (Aug - Nov) and Spring (March - May)" },
      { label: "Group size", value: "Any" },
    ],
    highlights: [
      "Breathtaking views of Annapurna I, Annapurna II, Dhaulagiri I, Machapuchare, and Manaslu.",
      "The Thorong La Pass is the highest point of the trek at 5,416 meters.",
      "You encounter Manange and Thakkali villages in the arid semi-desert region.",
      "Diverse landscapes, natural hot springs, and rich cultural experiences.",
    ],
    overview: [
      "The Road-free Annapurna Circuit Trek completes the round journey of the Annapurna Mountain Range in Nepal. The trail rises to 5,416m on Thorong La Pass, touching the edge of Tibet.",
      "The Annapurna Circuit offers an enthralling voyage through some of Nepal's most breathtaking scenery. It is among the world's ten most popular treks.",
      "During this trip, you encounter naturally decorated landscapes and breathtaking views of Annapurna I, II, and III, Dhaulagiri, Machhapuchhre, Nilgiri, Himchuli, Tukuche Peak, and Lamjung Himal.",
      "The Annapurna Circuit was first offered to trekkers traveling to Nepal over fifty years ago and has developed into one of the world's top trekking routes.",
      "The circuit travels through a variety of landscapes and terrains as it circles a large portion of the Nepal Himalayas.",
      "A range of communities, cultures, landscapes, terrains, climatic conditions, and ecosystems are encountered throughout the trek.",
      "The Annapurna Region is the second most popular destination for trekkers and tourists. Trekking, exploring breathtaking landscapes, and taking in the views of the surrounding peaks are all available here.",
      "This trek combines the warmth of local culture with the splendor of nature and offers a lifetime opportunity to explore diverse cultures, religions, villages, valleys, forests, waterfalls, lakes, rivers, temples, monasteries, and gompas.",
      "The diverse cultures of ethnic groups such as Brahmin, Chhetri, Gurung, Magar, Thakali, and Tibetan Buddhists are among the main attractions of this trek.",
    ],
    details: ROAD_FREE_ANNAPURNA_DETAILS,
  },
  {
    slug: "upper-mustang-trek",
    title: "Upper Mustang Trek",
    image: "/images/featured trip/mustang.jpg",
    imageAlt: "Upper Mustang's high desert landscape",
    facts: [
      { label: "Duration", value: "16 days" },
      { label: "Max altitude", value: "4,280m" },
      { label: "Transportation", value: "Tourist Coach / Flight" },
      { label: "Grade", value: "Moderate" },
      { label: "Accommodation", value: "3-star hotel in Kathmandu and teahouses during the trek" },
      { label: "Meals", value: "B/B in Kathmandu and Pokhara; all meals during the trek" },
      { label: "Best season", value: "March–May, August–November" },
      { label: "Group size", value: "Any" },
    ],
    highlights: [
      "Experience Tibetan Buddhist traditions in villages with chortens, prayer flags, and mani walls.",
      "Explore Lo Manthang's medieval architecture, monasteries, and former royal palace.",
      "See ancient cave dwellings, forts, gompas, and historic rock paintings.",
      "Trek through dramatic high-desert scenery, deep gorges, and colorful cliffs in the rain shadow of the Himalaya.",
      "Follow the route from Jomsom and Kagbeni toward the former Kingdom of Lo.",
    ],
    overview: [
      "The Upper Mustang Trek travels through the trans-Himalayan landscape of the former Kingdom of Lo, where Tibetan cultural traditions remain strong. Whitewashed villages, monasteries, and centuries-old customs make this a distinctive cultural journey.",
      "The route begins around Jomsom and Kagbeni before continuing through dry valleys and sculpted cliffs to Lo Manthang. Along the way, trekkers can visit monasteries, cave sites, and traditional settlements.",
      "Visits around Lo Manthang can include its former royal palace, Namgyal Gompa, Tingkhar, and Ghar Gompa, a monastery known for its history and rock paintings.",
    ],
    details: UPPER_MUSTANG_DETAILS,
  },
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    image: "/images/featured trip/everest.jpg",
    imageAlt: "Trekkers on the Everest Base Camp route",
    facts: [
      { label: "Duration", value: "15 days" },
      { label: "Max altitude", value: "5,550m / 18,204ft" },
      { label: "Transportation", value: "Flight" },
      { label: "Grade", value: "Moderate" },
      {
        label: "Accommodation",
        value: "3-star category hotel in Kathmandu and lodges/teahouses during the trek",
      },
      { label: "Meals", value: "Breakfast in Kathmandu; breakfast, lunch, and dinner during the trek" },
      { label: "Best season", value: "February–May, September–December" },
      { label: "Group size", value: "Any" },
    ],
    highlights: [
      "Reach Everest Base Camp and see the Khumbu Icefall and glacier.",
      "Hike to Kala Patthar for close views of Everest, Nuptse, and Pumori.",
      "Acclimatize in Namche Bazaar, the Sherpa hub of the Khumbu.",
      "Visit Tengboche Monastery, set among forest and high mountain views.",
      "Meet Sherpa communities and experience local monasteries, prayer flags, and chortens.",
    ],
    overview: [
      "The Everest Base Camp Trek follows the classic route from Lukla through the Khumbu region. The trail passes Sherpa villages, monasteries, forests, and mountain scenery, with time to acclimatize as altitude increases.",
      "The journey reaches Everest Base Camp beneath the Khumbu Icefall, with a hike to Kala Patthar offering a memorable viewpoint toward Everest and neighboring peaks. Namche Bazaar and Tengboche Monastery are among the notable stops along the way.",
    ],
    details: EVEREST_BASE_CAMP_DETAILS,
  },
  {
    slug: "annapurna-base-camp-trek",
    title: "Annapurna Base Camp Trek",
    image: "/images/featured trip/annapurnabase.jpg",
    imageAlt: "Annapurna Base Camp mountain scenery",
    facts: [
      { label: "Duration", value: "14 days" },
      { label: "Max altitude", value: "4,130m / 13,545ft" },
      { label: "Transportation", value: "Car / Bus / Flight" },
      { label: "Fitness level", value: "Moderate" },
      { label: "Accommodation", value: "3-star hotels in Kathmandu and Pokhara; teahouses/lodges during trek" },
      { label: "Meals", value: "Breakfast in Kathmandu and Pokhara; all meals during the trek" },
      { label: "Best season", value: "March–May, September–November" },
      { label: "Group size", value: "1–30" },
    ],
    highlights: [
      "Reach Annapurna Base Camp in the mountain-ringed Annapurna Sanctuary.",
      "See Machhapuchhre, Hiunchuli, Annapurna South, and surrounding peaks.",
      "Walk through rhododendron, oak, and bamboo forests, especially colorful in spring.",
      "Cross suspension bridges over rivers and streams on the way through the foothills.",
      "Experience villages and the culture of Gurung and Magar communities.",
    ],
    overview: [
      "The Annapurna Base Camp Trek leads from the Pokhara area through rural villages and forested foothills into the Annapurna Sanctuary. The route passes rhododendron, oak, and bamboo forests, river valleys, and suspension bridges.",
      "At 4,130 meters, Annapurna Base Camp sits beneath a dramatic ring of Himalayan peaks. Trekkers can also visit Machhapuchhre Base Camp and experience the changing scenery and local communities along the trail.",
    ],
    details: ANNAPURNA_BASE_CAMP_DETAILS,
  },
];

export type FeaturedTripCard = Pick<FeaturedTrip, "slug" | "title" | "image" | "imageAlt" | "facts"> & {
  href: string;
};

export const FEATURED_TRIP_CARDS: FeaturedTripCard[] = FEATURED_TRIPS.map(
  ({ slug, title, image, imageAlt, facts }) => ({
    slug,
    title,
    image,
    imageAlt,
    facts,
    href: `/trip-preview/${slug}`,
  }),
);

export function getFeaturedTrip(slug: string) {
  return FEATURED_TRIPS.find((trip) => trip.slug === slug);
}
import { ROAD_FREE_ANNAPURNA_DETAILS } from "@/lib/road-free-annapurna-details";
import { GHORPANI_POON_HILL_DETAILS } from "@/lib/ghorpani-poon-hill-details";
import { MARDI_BASE_CAMP_DETAILS } from "@/lib/mardi-base-camp-details";
import { UPPER_MUSTANG_DETAILS } from "@/lib/upper-mustang-details";
import { EVEREST_BASE_CAMP_DETAILS } from "@/lib/everest-base-camp-details";
import { ANNAPURNA_BASE_CAMP_DETAILS } from "@/lib/annapurna-base-camp-details";

