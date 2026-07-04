export type Product = {
  slug?: string;
  name: string;
  price: string | number;
  badge: "Best Seller" | "Hot" | "New" | "TOP PRECE";
  image: string;
  hasImage?: boolean;
  colors: [string, string];
  category?: string;
  brand?: string;
  weight?: string;
  origin?: string;
  flavour?: string;
  inStock?: boolean;
  description?: string;
};

export const products: Product[] = [
  {
    slug: "takis-fuego-113g",
    name: "Takis Fuego 113.4g",
    price: 2.99,
    badge: "TOP PRECE",
    image: "/products/takis-fuego.png",
    hasImage: true,
    colors: ["#6636d4", "#e0552b"],
    category: "Snacks",
    brand: "Takis",
    weight: "113.4g",
    origin: "USA",
    flavour: "Chili & Lime",
    inStock: true,
    description:
      "Takis Fuego ir kraukšķīgas rullētas kukurūzas uzkodas ar intensīvu čili un laima garšu. Pikants, skābens un izteiksmīgs našķis filmu vakaram, ballītei vai brīdim, kad gribas kaut ko spilgtāku par parastajiem čipsiem."
  },
  {
    name: "Tapatio Hot Sauce 296ml",
    price: "€5.49",
    badge: "Hot",
    image: "/products/tapatio-hot-sauce.png",
    hasImage: true,
    colors: ["#bd2a16", "#d6a24a"],
    category: "Sauces",
    brand: "Tapatio",
    weight: "296ml",
    origin: "Mexico",
    flavour: "Hot Sauce",
    inStock: true
  },
  {
    name: "Dr Pepper Classic 330ml",
    price: "€1.49",
    badge: "New",
    image: "/products/dr-pepper-classic.png",
    hasImage: true,
    colors: ["#331011", "#b5192d"],
    category: "Drinks",
    brand: "Dr Pepper",
    weight: "330ml",
    origin: "USA",
    flavour: "Classic",
    inStock: true
  },
  {
    name: "Reese's Peanut Butter Cups 39g",
    price: "€1.29",
    badge: "Best Seller",
    image: "/products/reeses-cups.png",
    hasImage: true,
    colors: ["#e66a1f", "#6b3b13"],
    category: "Candy",
    brand: "Reese's",
    weight: "39g",
    origin: "USA",
    flavour: "Peanut Butter",
    inStock: true
  },
  {
    name: "Old El Paso Taco Kit",
    price: "€4.99",
    badge: "New",
    image: "/products/old-el-paso-taco-kit.png",
    hasImage: true,
    colors: ["#f1c24d", "#c94a24"],
    category: "Meal Kits",
    brand: "Old El Paso",
    weight: "308g",
    origin: "Mexico",
    flavour: "Taco",
    inStock: true
  }
];
