export type Category = {
  title: string;
  flag: string;
  tone: string;
  description?: string;
  flagImage?: string;
  items: string[];
};

export const categories: Category[] = [
  {
    title: "USA",
    flag: "US",
    tone: "from-[#19110d] via-[#292018] to-[#782518]",
    items: ["Snacks", "Candy", "Drinks", "BBQ & Sauces", "Cereals", "Peanut Butter"]
  },
  {
    title: "Mexico",
    flag: "MX",
    tone: "from-[#11100d] via-[#203118] to-[#b13b19]",
    items: ["Hot Sauces", "Tortillas", "Salsas", "Spices & Seasonings", "Corn Flour", "Mexican Candy"]
  },
  {
    title: "Europe",
    flag: "EU",
    tone: "from-[#11100d] via-[#252018] to-[#8b6724]",
    items: ["Olive Oil", "Pasta", "Delicacies", "Cheese", "Meats", "Premium Products"]
  }
];
