// A fictional restaurant concept. Replace sample menu/prices and empty contact fields before publishing.
export const restaurant = {
  name: "Maison Wendy",
  tagline: "Good food. Unhurried moments.",
  currency: "XAF",
  locale: "en-CM",
  timeZone: "Africa/Douala",
  address: "",
  phone: "",
  email: "",
  mapUrl: "",
  instagram: "",
  hours: [
    {
      days: "Tuesday - Sunday",
      lunch: "12:00 - 14:30",
      dinner: "19:00 - 22:00",
    },
    { days: "Monday", lunch: "Closed", dinner: "Closed" },
  ],
  closedWeekdays: [1],
  timeSlots: [
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
  ],
  story:
    "A table worth gathering around. Bright seasonal ingredients, food from the fire, and a little Mediterranean generosity. Maison Wendy is a restaurant concept built around the pleasure of sharing a meal.",
};

export type Dish = {
  id: string;
  name: string;
  category: "Starters" | "Mains" | "Desserts";
  price: number;
  description: string;
  ingredients: string[];
  image: string;
  imageAlt: string;
  label?: string;
};

export const dishes: Dish[] = [
  {
    id: "garden",
    name: "The garden plate",
    category: "Starters",
    price: 4500,
    description:
      "Crisp leaves, market vegetables, toasted seeds, and our citrus dressing.",
    ingredients: [
      "Seasonal leaves",
      "Market vegetables",
      "Toasted seeds",
      "Citrus dressing",
    ],
    image: "/images/garden.jpg",
    imageAlt: "A colourful bowl of fresh vegetables and salad",
    label: "From the garden",
  },
  {
    id: "salmon",
    name: "Salmon & market greens",
    category: "Mains",
    price: 11500,
    description:
      "Roasted salmon, seasonal greens, fluffy grains, and a bright herb dressing.",
    ingredients: [
      "Salmon",
      "Seasonal greens",
      "Grains",
      "Tomatoes",
      "Herb dressing",
    ],
    image: "/images/tomatoes.jpg",
    imageAlt:
      "Roasted salmon served with grains, green beans, and cherry tomatoes",
  },
  {
    id: "grill",
    name: "From the open fire",
    category: "Mains",
    price: 12500,
    description:
      "Marinated grilled skewers with roasted vegetables and a bright herb sauce.",
    ingredients: [
      "Marinated chicken",
      "Seasonal vegetables",
      "Herb sauce",
      "Lemon",
    ],
    image: "/images/fire-grill.jpg",
    imageAlt: "Skewers and vegetables cooking over an open grill",
    label: "House favourite",
  },
  {
    id: "pasta",
    name: "Garden pesto pasta",
    category: "Mains",
    price: 8500,
    description:
      "Pasta tossed with basil pesto, cherry tomatoes, fresh leaves, and parmesan.",
    ingredients: ["Wheat pasta", "Cherry tomatoes", "Basil pesto", "Parmesan"],
    image: "/images/pasta.jpg",
    imageAlt: "Basil pesto pasta with cherry tomatoes and fresh leaves",
  },
  {
    id: "chocolate",
    name: "A little chocolate",
    category: "Desserts",
    price: 4000,
    description:
      "Chocolate sponge, rich chocolate cream, and a glossy chocolate finish.",
    ingredients: ["Dark chocolate", "Butter", "Wheat flour", "Eggs", "Cream"],
    image: "/images/chocolate.jpg",
    imageAlt: "A chocolate cake with piped chocolate cream",
  },
  {
    id: "sweet",
    name: "Vanilla & strawberries",
    category: "Desserts",
    price: 3500,
    description:
      "A pot of vanilla cream topped with fresh strawberries. A sweet little finish.",
    ingredients: ["Vanilla cream", "Strawberries", "Sugar"],
    image: "/images/dessert.jpg",
    imageAlt: "Vanilla cream desserts topped with fresh strawberries",
  },
];

export const categories = [
  "All dishes",
  "Starters",
  "Mains",
  "Desserts",
] as const;
export const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("en-US").format(price)} FCFA`;
