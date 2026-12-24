export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  roast: string;
  origin: string;
  process: string;
  altitude: string;
  prices: Record<string, number>;
  image: string;
  brand?: string;
  /** Our own coffee, launching February 2027. Remove when it goes on sale. */
  comingSoon?: boolean;
  /** Partner coffee with no supply agreement yet. Remove when there is real stock. */
  notForSale?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  ingredients?: string;
  secondaryImage?: string;
}

export const products: Product[] = [
  // --- Mayan Origin private label (own brand, highest margin) ---
  {
    slug: 'balam',
    name: 'Balam',
    subtitle: 'El Jaguar',
    description:
      'Our own medium roast, launching in February 2027. Named for the Maya word for jaguar. We plan to source it from the highlands of Copán, Honduras, and will publish the producer, altitude and tasting notes before it goes on sale.',
    roast: 'Medium Roast',
    origin: 'Copán, Honduras (planned)',
    process: 'To be confirmed',
    altitude: 'To be confirmed',
    prices: { 'Whole Bean 16oz': 52 },
    image: '/images/balam.jpg',
    brand: 'Mayan Origin Coffee Co.',
    comingSoon: true,
    metaTitle: 'Balam Medium Roast Honduras Coffee, Launching 2027 | Mayan Origin',
    metaDescription: 'Balam is a medium roast from Mayan Origin, launching in February 2027. Named for the Maya word for jaguar. Join the list and we will email you when it is ready.',
  },
  {
    slug: 'mut',
    name: 'Mut',
    subtitle: 'El Ave Sagrada',
    description:
      'Our own light roast, launching in February 2027. Named for the bird and omen of Maya writing. We plan to source it from the highlands of Copán, Honduras, and will publish the producer, altitude and tasting notes before it goes on sale.',
    roast: 'Light Roast',
    origin: 'Copán, Honduras (planned)',
    process: 'To be confirmed',
    altitude: 'To be confirmed',
    prices: { 'Whole Bean 16oz': 52 },
    image: '/images/mut.jpg',
    brand: 'Mayan Origin Coffee Co.',
    comingSoon: true,
    metaTitle: 'Mut Light Roast Honduras Coffee, Launching 2027 | Mayan Origin',
    metaDescription: 'Mut is a light roast from Mayan Origin, launching in February 2027. Named for the bird and omen of Maya writing. Join the list and we will email you when it is ready.',
  },
  {
    slug: 'kukulkan',
    name: 'Kukulkan',
    subtitle: 'La Serpiente Emplumada',
    description:
      'Our own dark roast, launching in February 2027. Named for the feathered serpent of the Maya. We plan to source it from the highlands of Copán, Honduras, and will publish the producer, altitude and tasting notes before it goes on sale.',
    roast: 'Dark Roast',
    origin: 'Copán, Honduras (planned)',
    process: 'To be confirmed',
    altitude: 'To be confirmed',
    prices: { 'Whole Bean 16oz': 52 },
    image: '/images/kukulkan.jpg',
    brand: 'Mayan Origin Coffee Co.',
    comingSoon: true,
    metaTitle: 'Kukulkan Dark Roast Honduras Coffee, Launching 2027 | Mayan Origin',
    metaDescription: 'Kukulkan is a dark roast from Mayan Origin, launching in February 2027. Named for the feathered serpent of the Maya. Join the list and we will email you when it is ready.',
  },
  // --- Curated partners (price high → low for anchoring) ---
  {
    slug: 'mythoz-classic',
    name: 'Mythoz',
    subtitle: 'Legacy Blend',
    description:
      'National Winner at the Global Coffee Awards 2025. This Honduras specialty coffee is sourced direct-trade from 109+ producer families across five Honduran regions. A small-batch medium roast with creamy, nutty character and clean citrus acidity — award-winning Honduras coffee available in 12oz and 16oz.',
    roast: 'Medium Roast',
    origin: 'Honduras (5 regions)',
    process: 'Washed',
    altitude: 'Up to 1,800 masl',
    prices: { 'Whole Bean 16oz': 56, 'Ground 16oz': 56 },
    notForSale: true,
    image: '/images/mythoz-classic-whole-bean.jpeg',
    secondaryImage: '/images/mythoz-classic-ground.jpeg',
    brand: 'Mythoz Coffee Roasters',
    metaTitle: 'Mythoz — Award-Winning Honduras Specialty Coffee | Mayan Origin',
    metaDescription: 'Mythoz Legacy Blend — National Winner, Global Coffee Awards 2025. Small-batch Honduras specialty coffee sourced direct-trade from 109+ producer families. Creamy, nutty, clean citrus acidity.',
    ingredients: '100% Arabica Coffee — Honduras (multi-region blend). Direct-trade from 109+ producer families. Nothing added.',
  },
  {
    slug: 'welchez-signature-blend',
    name: 'Signature Blend',
    subtitle: 'Café Welchez',
    description:
      'The flagship blend from Café Welchez — fifth-generation coffee farmers in Copán, Honduras. A carefully crafted combination of their finest lots, available in light, medium, or dark roast. Smooth body with balanced sweetness and a clean finish. The 48oz bag is built for serious coffee drinkers who know what they want.',
    roast: 'Medium Roast',
    origin: 'Copán, Honduras',
    process: 'Natural + Washed',
    altitude: '1,000–1,300 masl',
    prices: { 'Ground 12oz': 45 },
    notForSale: true,
    image: '/images/welchez-signature-blend.jpeg',
    brand: 'Café Welchez',
    metaTitle: 'Café Welchez Signature Blend — Honduras Specialty Coffee | Mayan Origin',
    metaDescription: 'Café Welchez Signature Blend — the flagship Honduras specialty coffee from fifth-generation farmers in Copán. 48oz bag, smooth body, balanced sweetness, clean finish.',
    ingredients: '100% Arabica Coffee — Copán, Honduras. Blend of natural and washed process beans. Nothing added.',
  },
  {
    slug: 'welchez-house-blend',
    name: 'House Blend',
    subtitle: 'Café Welchez',
    description:
      'A Honduras specialty coffee blend crafted for espresso. This small-batch arabica marries the fruity body of natural process with the refined elegance of washed — dark chocolate, caramel, and clean citrus acidity in every cup. Roasted by Café Welchez, fifth-generation coffee farmers in Copán, Honduras.',
    roast: 'Medium Roast',
    origin: 'Copán, Honduras',
    process: 'Natural + Washed',
    altitude: '1,000–1,300 masl',
    prices: { 'Ground 12oz': 40 },
    notForSale: true,
    image: '/images/welchez-house-blend.jpeg',
    brand: 'Café Welchez',
    metaTitle: 'Café Welchez House Blend — Honduras Specialty Coffee | Mayan Origin',
    metaDescription: 'Café Welchez House Blend — small-batch Honduras specialty coffee from Copán. Natural + washed arabica blend: dark chocolate, caramel, bright acidity. Fifth-generation family farm.',
    ingredients: '100% Arabica Coffee — Copán, Honduras. Blend of natural and washed process beans. Nothing added.',
  },
  {
    slug: 'sigua-finca-el-zapote',
    name: 'Finca El Zapote',
    subtitle: 'Sigua Coffee',
    description:
      'A single origin specialty coffee from Finca El Zapote in Siguatepeque, Honduras — grown at 1,550 masl and hand-selected at harvest. Sigua Coffee has been farming and roasting in Honduras since 2013, using regenerative agriculture and direct-trade relationships to produce 100% arabica beans with full traceability back to the farm.',
    roast: 'Medium Roast',
    origin: 'Finca El Zapote, Siguatepeque, Honduras',
    process: 'Washed',
    altitude: '1,550 masl',
    prices: { 'Ground 16oz': 38 },
    notForSale: true,
    image: '/images/sigua-finca-el-zapote.webp',
    brand: 'Sigua Coffee',
    metaTitle: 'Sigua Coffee Finca El Zapote — Single Origin Honduras Coffee | Mayan Origin',
    metaDescription: 'Sigua Coffee Finca El Zapote — single origin specialty coffee from Siguatepeque, Honduras. 1,550 masl, hand-selected arabica. Farmers & roasters since 2013. Direct-trade, small-batch.',
    ingredients: '100% Single-Origin Arabica Coffee — Finca El Zapote, Siguatepeque, Honduras. Hand-selected at harvest. Nothing added.',
  },
  {
    slug: 'welchez-santa-isabel',
    name: 'Santa Isabel',
    subtitle: 'Café Welchez',
    description:
      'A single origin specialty coffee from Santa Isabel Farm in Honduras. Parainema, Catuaí, and Caturra varieties grown at 1,000–1,300 masl — sweet and acidic notes with a rich chocolatey aroma. Small-batch Honduras coffee at its most direct, roasted by Café Welchez.',
    roast: 'Light Roast',
    origin: 'Santa Isabel Farm, Copán, Honduras',
    process: 'Washed',
    altitude: '1,000–1,300 masl',
    prices: { 'Ground 12oz': 35 },
    notForSale: true,
    image: '/images/welchez-santa-isabel.jpeg',
    brand: 'Café Welchez',
    metaTitle: 'Café Welchez Santa Isabel — Single Origin Honduras Coffee | Mayan Origin',
    metaDescription: 'Santa Isabel is a single origin light roast from Santa Isabel Farm, Copán, Honduras. Varieties: Parainema, Catuaí, Caturra. Sweet, acidic, chocolatey aroma. Small-batch, direct-trade Honduras coffee.',
    ingredients: '100% Single-Origin Arabica Coffee — Santa Isabel Farm, Copán, Honduras. Varieties: Parainema, Catuaí, Caturra. Nothing added.',
  },
  {
    slug: 'cafe-maya-coffee-club',
    name: 'Coffee Club',
    subtitle: 'Café Maya',
    description:
      'Café Maya Coffee Club is a "Mayan Roast" — 100% Honduran arabica roasted to a smooth medium profile, available in whole bean or ground. Produced by Café Maya in Valle de Amarateca, Honduras, with over 63 years of roasting tradition. A well-rounded everyday Honduras coffee with a bold character.',
    roast: 'Medium Roast',
    origin: 'Honduras',
    process: 'Washed',
    altitude: 'High altitude Honduras',
    prices: { 'Whole Bean 12oz': 33, 'Ground 12oz': 31 },
    notForSale: true,
    image: '/images/cafe-maya-coffee-club.webp',
    secondaryImage: '/images/cafe-maya-coffee-club-ground.webp',
    brand: 'Café Maya',
    metaTitle: 'Café Maya Coffee Club — Mayan Roast Honduras Coffee | Mayan Origin',
    metaDescription: 'Café Maya Coffee Club — Mayan Roast 100% Honduran arabica, 340g. Available whole bean or ground. 63+ years of Honduran roasting tradition. Smooth medium roast, everyday Honduras coffee.',
    ingredients: '100% Arabica Coffee — Honduras. Available in whole bean or ground. Nothing added.',
  },
  {
    slug: 'cafe-maya-reserva',
    name: 'Reserva',
    subtitle: 'Café Maya',
    description:
      'Café Maya Reserva is a 100% Honduran arabica roasted to a "Mayan Medium Roast" — the premium tier of the Café Maya lineup. Produced in Valle de Amarateca, Honduras, with over 63 years of tradition. "Tu Café. A Tu Manera." — your coffee, your way.',
    roast: 'Medium Roast',
    origin: 'Honduras',
    process: 'Washed',
    altitude: 'High altitude Honduras',
    prices: { 'Ground 12oz': 27 },
    notForSale: true,
    image: '/images/cafe-maya-reserva.webp',
    brand: 'Café Maya',
    metaTitle: 'Café Maya Reserva — Premium Honduras Coffee | Mayan Origin',
    metaDescription: 'Café Maya Reserva — 100% Honduran arabica, Mayan Medium Roast, 340g. The premium line from Café Maya, with 63+ years of Honduran coffee tradition. "Tu Café. A Tu Manera."',
    ingredients: '100% Arabica Coffee — Honduras. Nothing added.',
  },
  {
    slug: 'cafe-maya-de-palo',
    name: 'De Palo',
    subtitle: 'Café Maya',
    description:
      'Café Maya De Palo is a 100% Honduran arabica with a traditional roast profile — bold, full-bodied, and made for the everyday coffee drinker. Produced in Valle de Amarateca, Honduras, with over 63 years of roasting tradition. "Tu Café. A Tu Manera." — your coffee, your way.',
    roast: 'Dark Roast',
    origin: 'Honduras',
    process: 'Washed',
    altitude: 'High altitude Honduras',
    prices: { 'Ground 12oz': 23 },
    notForSale: true,
    image: '/images/cafe-maya-de-palo.webp',
    brand: 'Café Maya',
    metaTitle: 'Café Maya De Palo — Traditional Honduras Coffee | Mayan Origin',
    metaDescription: 'Café Maya De Palo — 100% Honduran arabica, bold traditional roast, 340g. From Café Maya, with 63+ years of Honduran coffee tradition. "Tu Café. A Tu Manera."',
    ingredients: '100% Arabica Coffee — Honduras. Nothing added.',
  },
  {
    slug: 'cafe-1930',
    name: 'Café 1930',
    subtitle: '100% Hondureño',
    description:
      'Café 1930 is a 100% Honduran roasted and ground coffee — a smooth, well-rounded cup that honors nearly a century of Honduran coffee heritage. A 14oz bag of dependable, everyday Honduras coffee with a clean finish and no pretense.',
    roast: 'Medium Roast',
    origin: 'Honduras',
    process: 'Washed',
    altitude: 'High altitude Honduras',
    prices: { 'Ground 14oz': 27 },
    notForSale: true,
    image: '/images/cafe-1930.webp',
    brand: 'Café 1930',
    metaTitle: 'Café 1930 — 100% Hondureño Coffee | Mayan Origin',
    metaDescription: 'Café 1930 — 100% Honduran roasted and ground coffee, 397g (14oz). Smooth, well-rounded, everyday Honduras coffee with nearly a century of heritage.',
    ingredients: '100% Arabica Coffee — Honduras. Roasted and ground. Nothing added.',
  },
];

/** True only when we can actually sell and ship the product. */
export function isOrderable(p: Product): boolean {
  return !p.comingSoon && !p.notForSale;
}

/** The store is open once at least one product can be ordered. Cart, banner and shipping copy depend on it. */
export const STORE_OPEN = products.some(isOrderable);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getStartingPrice(product: Product): number {
  return Math.min(...Object.values(product.prices));
}
