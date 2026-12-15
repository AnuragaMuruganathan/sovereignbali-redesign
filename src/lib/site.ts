export const BOOK_URL =
  "https://www.swiftbook.io/inst/#/home?propertyId=421NIV3NQXykNxtUY1hP2GSWKTU3NDM=&JDRN=Y&ap=1&gsId=421NIV3NQXykNxtUY1hP2GSWKTU3NDM=";

export const CONTACT = {
  address: "Jl. Raya Tuban No. 2, Lingkungan Tuban Griya, Tuban, Bali 80361, Indonesia",
  addressShort: "Jl. Raya Tuban No. 2, Tuban, Bali 80361",
  phone: "+62\u00a0361\u00a0209\u00a00740",
  phoneHref: "tel:+623612090740",
  mobile: "+62\u00a0822\u00a03307\u00a07306",
  whatsapp: "https://wa.me/6282233077306",
  email: "info@sovereignbali.com",
  instagram: "https://www.instagram.com/sovereign_bali/",
  facebook: "https://www.facebook.com/people/Sovereign-Bali-Hotel/100090246163592/",
  map: "https://www.google.com/maps/search/?api=1&query=Sovereign+Bali+Hotel+Jl.+Raya+Tuban+No.+2",
  mapEmbed: "https://www.google.com/maps?q=Sovereign%20Bali%20Hotel%2C%20Jl.%20Raya%20Tuban%20No.%202%2C%20Tuban%2C%20Bali&z=15&output=embed",
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "rooms", label: "Rooms" },
  { id: "dining", label: "Dining" },
  { id: "facilities", label: "Facilities" },
  { id: "events", label: "Events" },
  { id: "destinations", label: "Destinations" },
  { id: "contact", label: "Contact" },
];

export type Room = {
  id: string;
  name: string;
  size: string;
  text: string;
  bath: string;
  images: { src: string; alt: string }[];
};

export const ROOMS: Room[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    size: "25\u00a0sqm",
    text: "An ideal space for leisure and business travellers, with king or twin beds.",
    bath: "Rain shower",
    images: [
      { src: "/img/deluxe-double.webp", alt: "Deluxe Room with king bed and city view" },
      { src: "/img/deluxe-twin.webp", alt: "Deluxe Room with twin beds" },
      { src: "/img/room-city.webp", alt: "Deluxe Room with work desk" },
    ],
  },
  {
    id: "club",
    name: "Club Premier Room",
    size: "29\u00a0sqm",
    text: "A more spacious living area with every modern amenity, in king or twin.",
    bath: "Bathtub",
    images: [
      { src: "/img/club-double.webp", alt: "Club Premier Room with king bed" },
      { src: "/img/club-bed.webp", alt: "Club Premier Room seating area" },
      { src: "/img/club-bath.webp", alt: "Club Premier Room bathroom with bathtub" },
    ],
  },
  {
    id: "junior",
    name: "Junior Suite",
    size: "39\u00a0sqm",
    text: "Generous living space and excellent facilities for a longer, slower stay.",
    bath: "Bathtub and shower",
    images: [
      { src: "/img/junior-room.webp", alt: "Junior Suite bedroom" },
      { src: "/img/junior-desk.webp", alt: "Junior Suite work desk by the window" },
      { src: "/img/junior-bath.webp", alt: "Junior Suite bathroom" },
    ],
  },
  {
    id: "executive",
    name: "Executive Suite",
    size: "56\u00a0sqm",
    text: "A one-bedroom suite blending modern design with Balinese style, with sitting and dining areas.",
    bath: "Bathtub and shower",
    images: [
      { src: "/img/exec-room.webp", alt: "Executive Suite bedroom" },
      { src: "/img/exec-living.webp", alt: "Executive Suite living and dining area" },
      { src: "/img/exec-bath.webp", alt: "Executive Suite bathroom" },
    ],
  },
];

export const ROOM_AMENITIES = ["Free Wi-Fi", "Coffee and tea maker", "Satellite TV", "Minibar", "Safe"];

export const DINING = [
  {
    name: "Maisa Restaurant",
    kind: "Japanese fine dining",
    text: "Japanese fine dining, delicate flavours and impeccable presentation.",
    src: "/img/maisa.webp",
    alt: "Plated dishes from the Maisa Restaurant kitchen",
  },
  {
    name: "Sky Pool Bar",
    kind: "Rooftop bar",
    text: "Sunset cocktails and candlelight dinners on the roof.",
    src: "/img/skypool-dinner.webp",
    alt: "Candlelit tables beside the sky pool at sunset",
  },
  {
    name: "Meliwis Restaurant",
    kind: "All-day dining",
    text: "All-day dining with international and Indonesian dishes.",
    src: "/img/meliwis.webp",
    alt: "Buffet and dining room at Meliwis Restaurant",
  },
  {
    name: "Owl Stone Cafe",
    kind: "Specialty coffee",
    text: "Specialty coffee, homemade croissants and big chunky cookies.",
    src: "/img/owlstone.webp",
    alt: "Owl Stone Cafe interior with pastry counter",
  },
];

export const FACILITIES = [
  {
    id: "spa",
    name: "Sovereign Spa",
    text: "Balinese, hot lava stone and signature massages using pure, fresh products. Couple rooms, salon, reflexology and steam rooms.",
    src: "/img/spa-petals.webp",
    alt: "Spa treatment room with flower bath",
  },
  {
    id: "skypool",
    name: "Sky Pool & Bar",
    text: "A generous rooftop pool and terrace high over Tuban, made for sunrise and sunset.",
    src: "/img/skypool-night.webp",
    alt: "Rooftop sky pool at dusk",
  },
  {
    id: "jacuzzi",
    name: "Jacuzzi & Sauna",
    text: "Unwind with friends and family after a day out. Easy on sore joints and muscles.",
    src: "/img/jacuzzi.webp",
    alt: "Jacuzzi with flower petals",
  },
  {
    id: "fitness",
    name: "Fitness Center",
    text: "On the sixth floor beside the spa, open 9\u00a0am to 9\u00a0pm, with showers and a changing area.",
    src: "/img/fitness.webp",
    alt: "Fitness center with cardio and weight equipment",
  },
];

export const BREAKOUT_ROOMS = ["Bougenvile", "Rose", "Lotus", "Tulip", "Orchid", "Edelweis"];

// ring: 0 = 2 minutes, 1 = 10–15 minutes, 2 = 20 minutes, 3 = an hour.
// bearing: rough compass direction from the hotel in Tuban, in degrees clockwise from north.
export const DESTINATIONS = [
  { name: "Ngurah Rai Airport", time: "2\u00a0minutes", ring: 0, bearing: 205, src: "/img/dest-airport.webp", text: "Bali’s international airport, right next door." },
  { name: "Souvenir Center", time: "2\u00a0minutes", ring: 0, bearing: 40, src: "/img/dest-souvenir.webp", text: "Local crafts, snacks and gifts to take home." },
  { name: "Kuta Beach", time: "10\u00a0minutes", ring: 1, bearing: 345, src: "/img/dest-kuta.webp", text: "Surf lessons by day and famous sunsets by evening." },
  { name: "Jimbaran Seafood", time: "15\u00a0minutes", ring: 1, bearing: 195, src: "/img/dest-jimbaran.webp", text: "Grilled seafood dinners on the sand at sunset." },
  { name: "Tanjung Benoa", time: "15\u00a0minutes", ring: 1, bearing: 110, src: "/img/dest-benoa.webp", text: "Calm water for parasailing, jet skis and diving." },
  { name: "Garuda Wisnu Kencana", time: "20\u00a0minutes", ring: 2, bearing: 172, src: "/img/dest-gwk.webp", text: "A cultural park around one of the world’s tallest statues." },
  { name: "Uluwatu Temple", time: "20\u00a0minutes", ring: 2, bearing: 235, src: "/img/dest-uluwatu.webp", text: "A clifftop sea temple, and the Kecak fire dance at sunset." },
  { name: "Sanur Beach", time: "20\u00a0minutes", ring: 2, bearing: 52, src: "/img/dest-sanur.webp", text: "A gentle shoreline for sunrise walks and cycling." },
  { name: "Ubud", time: "60\u00a0minutes", ring: 3, bearing: 18, src: "/img/dest-ubud.webp", text: "Rice terraces, art markets and Bali’s cultural heart." },
];
