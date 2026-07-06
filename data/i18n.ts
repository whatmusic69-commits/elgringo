import type { Category } from "@/data/categories";
import type { Product } from "@/data/products";
import type { Testimonial } from "@/data/testimonials";

export type Language = "lv" | "en";

export type SiteCopy = {
  nav: string[];
  header: {
    openNavigation: string;
    search: string;
    account: string;
    cart: string;
    logoSubtitle: string;
  };
  hero: {
    label: string;
    titleTop: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    showcaseBadge: string;
    benefits: { title: string; text: string }[];
  };
  categoriesTitle: string;
  viewAll: string;
  categories: Category[];
  popular: {
    title: string;
    link: string;
    addToCart: string;
    badges: Record<Product["badge"], string>;
  };
  products: Product[];
  visit: {
    title: string;
    text: string;
    cta: string;
  };
  why: {
    label: string;
    title: string;
    reasons: { title: string; text: string }[];
  };
  instagram: {
    title: string;
    subtitle: string;
    cta: string;
    post: string;
    tiles: string[];
  };
  testimonials: {
    title: string;
    link: string;
    source: string;
    items: Testimonial[];
  };
  brands: {
    title: string;
    subtitle: string;
    items: string[];
  };
  promo: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
  };
  arrivals: {
    title: string;
    subtitle: string;
    items: string[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  newsletter: {
    title: string;
    text: string;
    placeholder: string;
    cta: string;
  };
  footer: {
    description: string;
    catalogTitle: string;
    catalog: string[];
    infoTitle: string;
    info: string[];
    contactsTitle: string;
    address: string;
    phone: string;
    email: string;
    followTitle: string;
    copyright: string;
  };
};

export const translations: Record<Language, SiteCopy> = {
  lv: {
    nav: ["Katalogs", "Par mums", "Piegāde", "Kontakti", "Veikals"],
    header: {
      openNavigation: "Atvērt navigāciju",
      search: "Meklēt",
      account: "Konts",
      cart: "Grozs",
      logoSubtitle: "Īsto garšu veikals"
    },
    hero: {
      label: "Tieši no ASV un Meksikas",
      titleTop: "Authentic American &",
      titleAccent: "Mexican Foods",
      description:
        "Oriģināli produkti, īstas garšas un kvalitāte, kuru nevar atrast parastajos veikalos.",
      primaryCta: "Iepirkties tagad",
      secondaryCta: "Apmeklēt veikalu",
      showcaseBadge: "1000+ produkti",
      benefits: [
        { title: "Ātra piegāde", text: "1-3 darba dienas" },
        { title: "Plašs klāsts", text: "1000+ produktu" },
        { title: "Uzticēts veikals", text: "Google novērtējums 4.9★" }
      ]
    },
    categoriesTitle: "Iepērcies pēc kategorijas",
    viewAll: "Skatīt visus",
    categories: [
      {
        title: "USA",
        flag: "US",
        tone: "from-[#19110d] via-[#292018] to-[#782518]",
        description: "Lielas garšas, limonādes, BBQ un kino vakaru uzkodas.",
        flagImage: "/flags/us.svg",
        items: ["Uzkodas", "Saldumi", "Dzērieni", "BBQ un mērces", "Brokastu pārslas", "Zemesriekstu sviests"]
      },
      {
        title: "Mexico",
        flag: "MX",
        tone: "from-[#11100d] via-[#203118] to-[#b13b19]",
        description: "Asās mērces, kukurūza, garšvielas un īsta taco vakara enerģija.",
        flagImage: "/flags/mx.svg",
        items: ["Asās mērces", "Tortiljas", "Salsas", "Garšvielas", "Kukurūzas milti", "Meksikāņu saldumi"]
      },
      {
        title: "Europe",
        flag: "EU",
        tone: "from-[#11100d] via-[#252018] to-[#8b6724]",
        description: "Premium produkti ikdienas virtuvei, delikateses un zeltaina klasika.",
        flagImage: "/flags/eu.svg",
        items: ["Olīveļļa", "Pasta", "Delikateses", "Sieri", "Gaļas produkti", "Premium produkti"]
      }
    ],
    popular: {
      title: "Populārākie produkti",
      link: "Skatīt visus produktus",
      addToCart: "Pievienot grozam",
      badges: {
        "Best Seller": "Top prece",
        "TOP PRECE": "Top prece",
        Hot: "Ass",
        New: "Jauns"
      }
    },
    products: [
      { name: "Takis Fuego 113.4g", price: "€2.99", badge: "Best Seller", image: "/products/takis-fuego.png", hasImage: true, colors: ["#6636d4", "#e0552b"] },
      { name: "Tapatio Hot Sauce 296ml", price: "€5.49", badge: "Hot", image: "/products/tapatio-hot-sauce.png", hasImage: true, colors: ["#bd2a16", "#d6a24a"] },
      { name: "Dr Pepper Classic 330ml", price: "€1.49", badge: "New", image: "/products/dr-pepper-classic.png", hasImage: true, colors: ["#331011", "#b5192d"] },
      { name: "Reese's Peanut Butter Cups 39g", price: "€1.29", badge: "Best Seller", image: "/products/reeses-cups.png", hasImage: true, colors: ["#e66a1f", "#6b3b13"] },
      { name: "Old El Paso Taco Kit", price: "€4.99", badge: "New", image: "/products/old-el-paso-taco-kit.png", hasImage: true, colors: ["#f1c24d", "#c94a24"] }
    ],
    visit: {
      title: "Apmeklē mūsu veikalu pie Rīgas!",
      text: "Plašs klāsts klātienē un draudzīga atmosfēra.",
      cta: "Kā mūs atrast"
    },
    why: {
      label: "Premium garšu veikals",
      title: "Kāpēc izvēlas El Gringo?",
      reasons: [
        { title: "Īsti produkti", text: "Tikai oriģināli produkti no ASV un Meksikas" },
        { title: "Liels izvēles klāsts", text: "Vairāk nekā 1000 produktu dažādām gaumēm" },
        { title: "Ātra piegāde", text: "Piegāde visā Latvijā 1-3 darba dienu laikā" },
        { title: "Fiziskais veikals", text: "Apmeklē mūsu veikalu pie Rīgas" },
        { title: "Draudzīgs serviss", text: "Mēs vienmēr palīdzēsim izvēlēties labāko" }
      ]
    },
    instagram: {
      title: "Seko mums Instagram",
      subtitle: "@elgringoveikals",
      cta: "Sekot mums Instagram",
      post: "Instagram ieraksts",
      tiles: ["Veikals", "Takis", "Dzērieni", "Mērces", "Plaukti"]
    },
    testimonials: {
      title: "Ko saka mūsu klienti",
      link: "Skatīt visas atsauksmes",
      source: "Google atsauksme",
      items: [
        { text: "Labākais veikals ar amerikāņu produktiem Latvijā! Vienmēr svaigi un ātra piegāde.", name: "Jānis P." },
        { text: "Beidzot atradu īstas meksikāņu mērces un tortiljas. Veikals izskatās lieliski un komanda palīdz izvēlēties.", name: "Laura K." },
        { text: "Pasūtījums atnāca nākamajā dienā, viss rūpīgi sapakots. Takis un Dr Pepper vienmēr ir topā.", name: "Mārtiņš R." }
      ]
    },
    brands: {
      title: "Mūsu zīmoli",
      subtitle: "Kulta klasika, pikanti jaunumi un produkti, kurus Latvijā parasti ir grūti atrast.",
      items: ["Takis", "Pringles", "Reese's", "Dr Pepper", "Mountain Dew", "Doritos", "Old El Paso", "Heinz"]
    },
    promo: {
      eyebrow: "Nedēļas nogales piedāvājums",
      title: "Pērc 2, saņem 1 bez maksas",
      text: "Izvēlies uzkodas, dzērienus un mērces ballītei. Akcijas sortiments mainās katru nedēļu.",
      cta: "Skatīt akcijas"
    },
    arrivals: {
      title: "Jaunumi",
      subtitle: "Jaunas garšas, limitētie dzērieni un karstākās mērces tikko noliktavā.",
      items: ["Ghost Pepper mērces", "Limitētie dzērieni", "Loaded Nacho čipsi", "Taco vakara komplekti"]
    },
    faq: {
      title: "BUJ",
      items: [
        { question: "Vai piegādājat visā Latvijā?", answer: "Jā, pasūtījumus piegādājam visā Latvijā 1-3 darba dienu laikā." },
        { question: "Vai produkti ir oriģināli?", answer: "Jā, sortimentā ir tikai oriģināli produkti no uzticamiem piegādātājiem." },
        { question: "Vai var iepirkties klātienē?", answer: "Jā, vari apmeklēt mūsu veikalu pie Rīgas un izvēlēties produktus uz vietas." }
      ]
    },
    newsletter: {
      title: "Saņem 10% atlaidi pirmajam pasūtījumam",
      text: "Pievienojies El Gringo klubam un saņem jaunumus par pievedumiem, akcijām un limitētiem produktiem.",
      placeholder: "Tavs e-pasts",
      cta: "Pieteikties"
    },
    footer: {
      description: "Autentisks amerikāņu un meksikāņu pārtikas veikals ar izteiksmīgām uzkodām, mērcēm un dzērieniem.",
      catalogTitle: "Katalogs",
      catalog: ["USA", "Mexico", "Europe", "Jaunumi", "Akcijas"],
      infoTitle: "Informācija",
      info: ["Par mums", "Piegāde un apmaksa", "Atgriešana", "Privātuma politika", "Lietošanas noteikumi"],
      contactsTitle: "Kontakti",
      address: "Tallinas šoseja 72, Baltezers, Ādažu nov. Latvija",
      phone: "+371 25 123 123",
      email: "info@elgringo.lv",
      followTitle: "Seko mums",
      copyright: "© 2026 El Gringo Country Store. Frontend concept."
    }
  },
  en: {
    nav: ["Catalog", "About", "Delivery", "Contacts", "Store"],
    header: {
      openNavigation: "Open navigation",
      search: "Search",
      account: "Account",
      cart: "Cart",
      logoSubtitle: "Country Store"
    },
    hero: {
      label: "Direct from the USA and Mexico",
      titleTop: "Authentic American &",
      titleAccent: "Mexican Foods",
      description:
        "Original products, real flavors and quality you will not find in ordinary grocery stores.",
      primaryCta: "Shop now",
      secondaryCta: "Visit the store",
      showcaseBadge: "1000+ products",
      benefits: [
        { title: "Fast delivery", text: "1-3 business days" },
        { title: "Wide selection", text: "1000+ products" },
        { title: "Trusted store", text: "Google rating 4.9★" }
      ]
    },
    categoriesTitle: "Shop by category",
    viewAll: "View all",
    categories: [
      {
        title: "USA",
        flag: "US",
        tone: "from-[#19110d] via-[#292018] to-[#782518]",
        description: "Big flavors, soda cans, smoky BBQ and movie-night snacks.",
        flagImage: "/flags/us.svg",
        items: ["Snacks", "Candy", "Drinks", "BBQ & Sauces", "Cereals", "Peanut Butter"]
      },
      {
        title: "Mexico",
        flag: "MX",
        tone: "from-[#11100d] via-[#203118] to-[#b13b19]",
        description: "Hot sauces, corn, spice and real taco-night energy.",
        flagImage: "/flags/mx.svg",
        items: ["Hot Sauces", "Tortillas", "Salsas", "Spices & Seasonings", "Corn Flour", "Mexican Candy"]
      },
      {
        title: "Europe",
        flag: "EU",
        tone: "from-[#11100d] via-[#252018] to-[#8b6724]",
        description: "Premium pantry staples, deli mood and golden comfort.",
        flagImage: "/flags/eu.svg",
        items: ["Olive Oil", "Pasta", "Delicacies", "Cheese", "Meats", "Premium Products"]
      }
    ],
    popular: {
      title: "Popular products",
      link: "View all products",
      addToCart: "Add to cart",
      badges: {
        "Best Seller": "Best Seller",
        "TOP PRECE": "Top product",
        Hot: "Hot",
        New: "New"
      }
    },
    products: [
      { name: "Takis Fuego 113.4g", price: "€2.99", badge: "Best Seller", image: "/products/takis-fuego.png", hasImage: true, colors: ["#6636d4", "#e0552b"] },
      { name: "Tapatio Hot Sauce 296ml", price: "€5.49", badge: "Hot", image: "/products/tapatio-hot-sauce.png", hasImage: true, colors: ["#bd2a16", "#d6a24a"] },
      { name: "Dr Pepper Classic 330ml", price: "€1.49", badge: "New", image: "/products/dr-pepper-classic.png", hasImage: true, colors: ["#331011", "#b5192d"] },
      { name: "Reese's Peanut Butter Cups 39g", price: "€1.29", badge: "Best Seller", image: "/products/reeses-cups.png", hasImage: true, colors: ["#e66a1f", "#6b3b13"] },
      { name: "Old El Paso Taco Kit", price: "€4.99", badge: "New", image: "/products/old-el-paso-taco-kit.png", hasImage: true, colors: ["#f1c24d", "#c94a24"] }
    ],
    visit: {
      title: "Visit our store near Riga!",
      text: "A wide selection in person and a friendly atmosphere.",
      cta: "How to find us"
    },
    why: {
      label: "Premium country store",
      title: "Why choose El Gringo?",
      reasons: [
        { title: "Authentic products", text: "Only original products from the USA and Mexico" },
        { title: "Wide selection", text: "More than 1000 products for different tastes" },
        { title: "Fast delivery", text: "Delivery across Latvia within 1-3 business days" },
        { title: "Physical store", text: "Visit our store near Riga" },
        { title: "Friendly service", text: "We will always help you choose the best option" }
      ]
    },
    instagram: {
      title: "Follow us on Instagram",
      subtitle: "@elgringoveikals",
      cta: "Follow us on Instagram",
      post: "Instagram post",
      tiles: ["Store", "Takis", "Soda", "Sauce", "Shelf"]
    },
    testimonials: {
      title: "What our customers say",
      link: "View all reviews",
      source: "Google review",
      items: [
        { text: "The best store for American products in Latvia! Always fresh products and fast delivery.", name: "Jānis P." },
        { text: "I finally found real Mexican sauces and tortillas. The store looks great and the team helps you choose.", name: "Laura K." },
        { text: "The order arrived the next day and everything was packed carefully. Takis and Dr Pepper are always a hit.", name: "Mārtiņš R." }
      ]
    },
    brands: {
      title: "Our brands",
      subtitle: "Cult classics, spicy new drops and hard-to-find products brought closer to Latvia.",
      items: ["Takis", "Pringles", "Reese's", "Dr Pepper", "Mountain Dew", "Doritos", "Old El Paso", "Heinz"]
    },
    promo: {
      eyebrow: "Weekend deal",
      title: "Buy 2 get 1 free",
      text: "Pick snacks, drinks and sauces for the next party. The promo selection changes every week.",
      cta: "View deals"
    },
    arrivals: {
      title: "New arrivals",
      subtitle: "Fresh flavors, limited drinks and the hottest sauces just landed in stock.",
      items: ["Ghost Pepper Sauces", "Limited Sodas", "Loaded Nacho Chips", "Taco Night Kits"]
    },
    faq: {
      title: "FAQ",
      items: [
        { question: "Do you deliver across Latvia?", answer: "Yes, orders are delivered across Latvia within 1-3 business days." },
        { question: "Are the products authentic?", answer: "Yes, the assortment includes only original products from trusted suppliers." },
        { question: "Can I shop in person?", answer: "Yes, you can visit our store near Riga and choose products on site." }
      ]
    },
    newsletter: {
      title: "Get 10% off your first order",
      text: "Join the El Gringo club for new drops, deals and limited product alerts.",
      placeholder: "Your email",
      cta: "Sign up"
    },
    footer: {
      description: "Authentic American and Mexican food store with bold snacks, sauces and drinks for every craving.",
      catalogTitle: "Catalog",
      catalog: ["USA", "Mexico", "Europe", "New arrivals", "Deals"],
      infoTitle: "Information",
      info: ["About us", "Delivery and payment", "Returns", "Privacy policy", "Terms of use"],
      contactsTitle: "Contacts",
      address: "Tallinas šoseja 72, Baltezers, Ādaži, Latvia",
      phone: "+371 25 123 123",
      email: "info@elgringo.lv",
      followTitle: "Follow us",
      copyright: "© 2026 El Gringo Country Store. Frontend concept."
    }
  }
};
