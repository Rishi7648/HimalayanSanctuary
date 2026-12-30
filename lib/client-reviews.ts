export type ClientReview = {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
  country: string;
  date: string;
  tripName: string;
  tripHref: string;
  reviewer?: string;
  rating?: number; // 1 to 5, as given by the client
  image: string;
  imageAlt: string;
};

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "khopra-ridge-taiwan",
    title: "Helpful, responsive, and professional!",
    summary: "We had an amazing trekking experience with Himalayan Sanctuary Adventure.",
    paragraphs: [
      "Due to unexpected weather and trail issues, we had to change our itinerary just a month before our trip.",
      "Bishnu was extremely helpful, responsive, and professional in rearranging everything for us.",
      "Their pricing was completely transparent and fair with no hidden surprises.",
    ],
    // rating: 5,
    country: "Taiwan",
    date: "October 31, 2026",
    tripName: "Khopra Ridge Trek",
    tripHref: "https://himalayasanctuary.com/khopra-khayer-lake-trek/",
    image: "/images/review/review1.jpg",
    imageAlt: "Travelers at Khopra Danda with Himalayan mountain views",
  },
  {
    id: "khopra-danda-korea",
    title: "An excellent choice",
    summary: "The Khopra Danda Trek was a wonderful experience from start to finish.",
    paragraphs: [
      "I was very worried because the trek took place during the rainy (monsoon) season, but I felt incredibly reassured because they checked local conditions in real time and responded accordingly.",
      "The accommodations were always comfortable, and the food was delicious.",
      "I would like to thank our guide, Bishnu, in particular. He was consistently kind and attentive.",
    ],
    // rating: 5,
    country: "Korea",
    date: "September 9, 2026",
    tripName: "5-day Khopra Danda Trek",
    tripHref: "https://himalayasanctuary.com/khopra-khayer-lake-trek/",
    image: "/images/review/review2.jpg",
    imageAlt: "Travelers preparing for a trek at an Annapurna-area checkpoint",
  },
  {
    id: "manaslu-circuit-argentina",
    title: "An incredible 13-day experience",
    summary: "We had an incredible 13-day experience doing the Manaslu Circuit with Bishnu.",
    paragraphs: [
      "From the very beginning, he was professional, kind, patient, and always made us feel safe and comfortable during the whole trek.",
      "His knowledge about the mountains, local culture, villages, and trekking routes was amazing.",
      "Thanks to him, this trek became much more than just a hike—it was an unforgettable life experience.",
    ],
    reviewer: "Matias Godoy",
    // rating: 5,
    country: "Argentina",
    date: "August 12, 2026",
    tripName: "Manaslu Circuit",
    tripHref: "https://himalayasanctuary.com/manaslu-circuit-trek/",
    image: "/images/review/review3.jpg",
    imageAlt: "Manaslu Circuit trekker walking beneath a Himalayan peak",
  },
];