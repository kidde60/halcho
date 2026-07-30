import exteriorPhoto from "../assets/hotel/outsidedinning.webp";
import normalroom from "../assets/hotel/normalroom.png"
import roomPhoto from "../assets/hotel/room.png";
import executive from "../assets/hotel/standardroom.png";
import normalRoom from '../assets/hotel/guest.png'
import diningPhoto from '../assets/hotel/dining.webp'

export type RoomType = {
  name: string;
  price: number;
  description: string;
  features: string[];
  idealFor: string;
  image: string;
  imageAlt: string;
};

export const roomTypes: RoomType[] = [
  {
    name: "Premium Suite",
    price: 140000,
    description:
      "A bright suite with a private sitting area, king bed, and a calm view over the hotel gardens.",
    features: ["Garden view", "Breakfast included", "Balcony"],
    idealFor: "Couples and premium stays",
    image: roomPhoto,
    imageAlt: "Comfortable premium suite room at Halcho Holiday Hotel",
  },
  {
    name: "Deluxe Room",
    price: 120000,
    description:
      "A spacious room for families or small groups, with twin seating and extra bedding on request.",
    features: ["2-4 guests", "Extra bed option", "Fast Wi-Fi"],
    idealFor: "Families and small groups",
    image: normalroom,
    imageAlt: "Exterior view of Halcho Holiday Hotel with a welcoming frontage",
  },
  {
    name: "Executive Room",
    price: 80000,
    description:
      "Designed for business travelers who want comfort, quiet, and a convenient work setup.",
    features: ["Work desk", "Late checkout", "Airport transfer"],
    idealFor: "Corporate and solo travelers",
    image: executive,
    imageAlt: "Dining and lounge area at Halcho Holiday Hotel",
  },
  {
    name: "Luxury Room",
    price: 60000,
    description:
      "Designed for business travelers who want comfort, quiet, and a convenient work setup.",
    features: ["Work desk", "Late checkout", "Airport transfer"],
    idealFor: "Corporate and solo travelers",
    image: normalRoom,
    imageAlt: "Dining and lounge area at Halcho Holiday Hotel",
  },
];

export const highlights = [
  "24/7 reception and concierge support",
  "Secure parking and strong Wi-Fi throughout the property",
  "Fresh breakfast, outdoor dining, and room service",
];

export const amenities = [
  {
    title: "Dining Experience",
    text: "Enjoy breakfast, local dishes, and evening service at the hotel restaurant and terrace.",
  },
  {
    title: "Relaxation",
    text: "Quiet rooms, landscaped spaces, and a calm setting made for restful stays.",
  },
  {
    title: "Events",
    text: "Host meetings, intimate celebrations, and group bookings with flexible support.",
  },
  {
    title: "Travel Help",
    text: "Our team can help with transport, tour suggestions, and special requests.",
  },
];

export const testimonials = [
  {
    quote:
      "The room was spotless, the service was warm, and the stay in Lira made the whole trip feel special.",
    name: "Sarah N.",
    role: "Weekend guest",
  },
  {
    quote:
      "We booked for a family stopover and everything was handled smoothly from arrival to breakfast.",
    name: "Martin K.",
    role: "Family traveler",
  },
  {
    quote:
      "Professional staff, reliable Wi-Fi, and a quiet room for work. I will definitely book again.",
    name: "Grace A.",
    role: "Business guest",
  },
];

export const hotelFacts = [
  { label: "Guest rooms", value: "48" },
  { label: "Front desk", value: "24/7" },
  { label: "Guest rating", value: "4.8/5" },
];

export const photoGallery = [
  {
    src: exteriorPhoto,
    alt: "Halcho Holiday Hotel exterior in Lira",
    caption: "Welcoming exterior",
  },
  {
    src: roomPhoto,
    alt: "Stylish guest room at Halcho Holiday Hotel",
    caption: "Comfortable rooms",
  },
  {
    src: diningPhoto,
    alt: "Dining area and lounge at Halcho Holiday Hotel",
    caption: "Dining and lounge",
  },
 
   {
    src: executive,
    alt: "Stylish guest room at Halcho Holiday Hotel",
    caption: "Comfortable rooms",
  },
   {
    src: normalRoom,
    alt: "Stylish guest room at Halcho Holiday Hotel",
    caption: "Comfortable rooms",
  },
  {
    src: normalroom,
    alt: "Stylish guest room at Halcho Holiday Hotel",
    caption: "Comfortable rooms",
  },
 
];

export const hotelLocation = {
  address: "37 Juba/Maruzi Road, Lira",
  latitude: 2.249487,
  longitude: 32.882759,
  mapUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=32.872759%2C2.239487%2C32.892759%2C2.259487&layer=mapnik&marker=2.249487%2C32.882759",
  openMapUrl:
    "https://www.openstreetmap.org/?mlat=2.249487&mlon=32.882759#map=17/2.249487/32.882759",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=37%20Juba%2FMaruzi%20Road%2C%20Lira%2C%20Uganda",
};

export const formatCurrency = (value: number) =>
  `UGX ${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value)}`;

export const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next.toISOString().split("T")[0];
};
