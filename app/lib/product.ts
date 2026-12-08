
export type Category =
  | "smartphones"
  | "laptops"
  | "tablets"
  | "smartwatches"
  | "audio"
  | "gaming"
  | "accessories"
  | "home-appliances";

export type Product = {
  id: string;
  name: string;
  category: Category;
  tagline: string;
  description: string;
  price: number;
  images: string[];
  colors: string[];
  specs: { label: string; value: string }[];
};

export const categories: { id: Category; name: string }[] = [
  { id: "smartphones", name: "Smartphones" },
  { id: "laptops", name: "Laptops" },
  { id: "tablets", name: "Tablets" },
  { id: "smartwatches", name: "Smartwatches" },
  { id: "audio", name: "Audio" },
  { id: "gaming", name: "Gaming" },
  { id: "accessories", name: "Accessories" },
  { id: "home-appliances", name: "Home Appliances" },
];

const IMG =
  "https://i.guim.co.uk/img/media/18badfc0b64b09f917fd14bbe47d73fd92feeb27/189_335_5080_3048/master/5080.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=1562112c7a64da36ae0a5e75075a0d12";

export const products: Product[] = [
  {
    id: "iphone-18-pro",
    name: "iPhone 18 Pro",
    category: "smartphones",
    tagline: "Created to change the way you see the world.",
    description:
      "A powerful camera system, all-day battery life and a stunning display, in a durable titanium design.",
    price: 1199,
    images: [IMG, IMG, IMG],
    colors: ["#1f1f1f", "#d9d9d9", "#c9a27a"],
    specs: [
      { label: "Display", value: '6.3" OLED' },
      { label: "Storage", value: "256GB" },
      { label: "Battery", value: "Up to 28 hrs" },
    ],
  },
];

export const getProduct = (id: string) =>
  products.find((p) => p.id === id);
