import hero from "@/assets/hero-biryani.jpg";
import mutton from "@/assets/mutton-biryani.jpg";
import tandoori from "@/assets/tandoori.jpg";

export const categories = [
  "All", "Biryani", "Chicken", "Mutton", "Starters", "Tandoori",
  "Vegetarian", "Curries", "Breads", "Desserts", "Beverages",
] as const;
export type Category = (typeof categories)[number];

export type MenuItem = {
  id: string;
  name: string;
  nameTe?: string;
  categories: Category[];
  price: number | null; // INR; null until confirmed by the restaurant
  description?: string; // only owner-approved copy
  diet?: "veg" | "nonveg";
  available: boolean | null; // null = not yet verified
  allergens?: string[];
  image?: string;
};

// Candidate dishes from supplied info — prices, descriptions and availability
// must be confirmed with the restaurant before publishing.
export const menu: MenuItem[] = [
  { id: "mutton-biryani", name: "Mutton Biryani", nameTe: "మటన్ బిర్యానీ", categories: ["Biryani", "Mutton"], price: null, diet: "nonveg", available: null, image: mutton },
  { id: "special-chicken-biryani", name: "Special Chicken Biryani", nameTe: "స్పెషల్ చికెన్ బిర్యానీ", categories: ["Biryani", "Chicken"], price: null, diet: "nonveg", available: null, image: hero },
  { id: "haleem", name: "Haleem", nameTe: "హలీమ్", categories: ["Mutton"], price: null, available: null },
  { id: "chilli-chicken", name: "Chilli Chicken", nameTe: "చిల్లీ చికెన్", categories: ["Chicken", "Starters"], price: null, diet: "nonveg", available: null },
  { id: "tandoori-chicken", name: "Tandoori Chicken", nameTe: "తందూరి చికెన్", categories: ["Tandoori", "Chicken"], price: null, diet: "nonveg", available: null, image: tandoori },
  { id: "pakora", name: "Pakora", nameTe: "పకోడీ", categories: ["Starters"], price: null, available: null },
];
