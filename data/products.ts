export type Product = {
  name: string;
  price: string;
  badge: "Best Seller" | "Hot" | "New";
  image: string;
  hasImage?: boolean;
  colors: [string, string];
};

export const products: Product[] = [
  {
    name: "Takis Fuego 113.4g",
    price: "€2.99",
    badge: "Best Seller",
    image: "/products/takis-fuego.png",
    hasImage: true,
    colors: ["#6636d4", "#e0552b"]
  },
  {
    name: "Tapatio Hot Sauce 296ml",
    price: "€5.49",
    badge: "Hot",
    image: "/products/tapatio-hot-sauce.png",
    hasImage: true,
    colors: ["#bd2a16", "#d6a24a"]
  },
  {
    name: "Dr Pepper Classic 330ml",
    price: "€1.49",
    badge: "New",
    image: "/products/dr-pepper-classic.png",
    hasImage: true,
    colors: ["#331011", "#b5192d"]
  },
  {
    name: "Reese's Peanut Butter Cups 39g",
    price: "€1.29",
    badge: "Best Seller",
    image: "/products/reeses-cups.png",
    hasImage: true,
    colors: ["#e66a1f", "#6b3b13"]
  },
  {
    name: "Old El Paso Taco Kit",
    price: "€4.99",
    badge: "New",
    image: "/products/old-el-paso-taco-kit.png",
    hasImage: true,
    colors: ["#f1c24d", "#c94a24"]
  }
];
