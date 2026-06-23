export type Product = {
  id: string
  name: string
  collection: string
  scent: string
  description: string
  longDescription: string
  price: number
  sizes: { label: string; weight: string; price: number }[]
  notes: { top: string[]; heart: string[]; base: string[] }
  burnTime: string
  wax: string
  category: 'candle' | 'diffuser' | 'set'
  featured: boolean
  new: boolean
  bestseller: boolean
  slug: string
  gradient: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Noir Oud',
    collection: 'Signature',
    scent: 'Black Amber & Oud',
    description: 'A deep, resinous journey through ancient oud wood and warm amber.',
    longDescription:
      'Inspired by the mystique of the Orient, Noir Oud opens with a whisper of black pepper before revealing the rich heart of aged oud wood and smoky resins. As it settles, warm amber and musk create a lingering trail that transforms any space into a sanctuary of depth and elegance. Hand-poured in small batches using 100% natural coconut-soy wax for a clean, even burn.',
    price: 52,
    sizes: [
      { label: 'Small', weight: '150g', price: 38 },
      { label: 'Medium', weight: '250g', price: 52 },
      { label: 'Large', weight: '400g', price: 74 },
    ],
    notes: {
      top: ['Black Pepper', 'Bergamot'],
      heart: ['Oud Wood', 'Smoky Resin', 'Cardamom'],
      base: ['Black Amber', 'Musk', 'Sandalwood'],
    },
    burnTime: '45–55 hours (Medium)',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'candle',
    featured: true,
    new: false,
    bestseller: true,
    slug: 'noir-oud',
    gradient: 'from-[#1C1008] to-[#3D2B1A]',
  },
  {
    id: '2',
    name: 'Velvet Rose',
    collection: 'Signature',
    scent: 'Damask Rose & Patchouli',
    description: 'Opulent rose petals entwined with earthy patchouli and soft musk.',
    longDescription:
      'Velvet Rose captures the timeless allure of a blooming rose garden at dusk. The opening burst of fresh-cut Damask roses transitions seamlessly into a heart of rich patchouli and violet. The dry-down reveals a sensual base of vanilla musk and warm woods, creating a scent that is both romantic and deeply sophisticated. Crafted with natural coconut-soy wax to deliver a pure, consistent flame.',
    price: 48,
    sizes: [
      { label: 'Small', weight: '150g', price: 35 },
      { label: 'Medium', weight: '250g', price: 48 },
      { label: 'Large', weight: '400g', price: 68 },
    ],
    notes: {
      top: ['Damask Rose', 'Lychee'],
      heart: ['Patchouli', 'Violet', 'Peony'],
      base: ['Vanilla Musk', 'Warm Woods', 'Amber'],
    },
    burnTime: '45–55 hours (Medium)',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'candle',
    featured: true,
    new: false,
    bestseller: false,
    slug: 'velvet-rose',
    gradient: 'from-[#2A0A14] to-[#4D1A28]',
  },
  {
    id: '3',
    name: 'Coastal Mist',
    collection: 'Elements',
    scent: 'Sea Salt & Driftwood',
    description: 'The calming breath of ocean air and sun-bleached driftwood.',
    longDescription:
      'Close your eyes and let Coastal Mist transport you to a quiet shoreline at dawn. Fresh sea salt and marine accord mingle with the clean warmth of bleached driftwood and hints of white moss. Light, airy, and effortlessly serene — this candle brings the freedom of the coast indoors. Made with natural coconut-soy wax for an exceptionally clean burn.',
    price: 44,
    sizes: [
      { label: 'Small', weight: '150g', price: 32 },
      { label: 'Medium', weight: '250g', price: 44 },
      { label: 'Large', weight: '400g', price: 62 },
    ],
    notes: {
      top: ['Sea Salt', 'Marine Accord', 'Bergamot'],
      heart: ['Driftwood', 'White Tea', 'Jasmine'],
      base: ['White Moss', 'Cedarwood', 'Musk'],
    },
    burnTime: '45–55 hours (Medium)',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'candle',
    featured: false,
    new: true,
    bestseller: false,
    slug: 'coastal-mist',
    gradient: 'from-[#0A1C2A] to-[#1A3040]',
  },
  {
    id: '4',
    name: 'Golden Sandalwood',
    collection: 'Signature',
    scent: 'Sandalwood & Vanilla',
    description: 'Creamy sandalwood wrapped in golden vanilla and warm spice.',
    longDescription:
      'Golden Sandalwood is our most beloved comfort scent — a warm, enveloping embrace of creamy Indian sandalwood and rich vanilla absolute. Hints of cinnamon and clove add subtle complexity to this luxurious blend, while a whisper of tonka bean rounds out the finish. Poured into hand-blown glass using 100% natural coconut-soy wax, this is the scent of pure indulgence.',
    price: 55,
    sizes: [
      { label: 'Small', weight: '150g', price: 40 },
      { label: 'Medium', weight: '250g', price: 55 },
      { label: 'Large', weight: '400g', price: 78 },
    ],
    notes: {
      top: ['Cinnamon', 'Clove Bud', 'Cardamom'],
      heart: ['Indian Sandalwood', 'Vanilla Absolute', 'Orris'],
      base: ['Tonka Bean', 'Amber', 'White Musk'],
    },
    burnTime: '45–55 hours (Medium)',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'candle',
    featured: true,
    new: false,
    bestseller: true,
    slug: 'golden-sandalwood',
    gradient: 'from-[#2A1A08] to-[#4A3010]',
  },
  {
    id: '5',
    name: 'Midnight Jasmine',
    collection: 'Nocturne',
    scent: 'Jasmine & White Musk',
    description: 'Intoxicating night-blooming jasmine with a trail of silken musk.',
    longDescription:
      'Some flowers reveal their truest self after dark. Midnight Jasmine captures the heady, intoxicating bloom of sambac jasmine as it opens in the cool night air. A delicate floral heart unfolds over a silken base of white musk and a whisper of soft woods — feminine, hypnotic, and utterly unforgettable. Each candle is hand-poured with natural coconut-soy wax to ensure the finest scent throw.',
    price: 48,
    sizes: [
      { label: 'Small', weight: '150g', price: 35 },
      { label: 'Medium', weight: '250g', price: 48 },
      { label: 'Large', weight: '400g', price: 68 },
    ],
    notes: {
      top: ['Green Leaves', 'Neroli', 'Aldehyde'],
      heart: ['Sambac Jasmine', 'Ylang Ylang', 'Gardenia'],
      base: ['White Musk', 'Cedarwood', 'Benzoin'],
    },
    burnTime: '45–55 hours (Medium)',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'candle',
    featured: false,
    new: false,
    bestseller: false,
    slug: 'midnight-jasmine',
    gradient: 'from-[#0D0A1C] to-[#1C1830]',
  },
  {
    id: '6',
    name: 'Citrus Blanche',
    collection: 'Elements',
    scent: 'Bergamot & White Tea',
    description: 'Bright Italian bergamot lifted by the purity of white tea and musk.',
    longDescription:
      'Citrus Blanche is a breath of crisp, luminous freshness. Sparkling Italian bergamot and sun-ripened yuzu open the senses before giving way to the serene, clean elegance of white tea. The finish is airy and pure — a musky warmth that lingers delicately on the air. Crafted with natural coconut-soy wax, this is the perfect candle for bright morning moments or calm afternoon rituals.',
    price: 44,
    sizes: [
      { label: 'Small', weight: '150g', price: 32 },
      { label: 'Medium', weight: '250g', price: 44 },
      { label: 'Large', weight: '400g', price: 62 },
    ],
    notes: {
      top: ['Bergamot', 'Yuzu', 'Lemon Zest'],
      heart: ['White Tea', 'Jasmine', 'Iris'],
      base: ['Soft Musk', 'Vetiver', 'White Amber'],
    },
    burnTime: '45–55 hours (Medium)',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'candle',
    featured: false,
    new: true,
    bestseller: false,
    slug: 'citrus-blanche',
    gradient: 'from-[#1A1A0A] to-[#2E2E14]',
  },
  {
    id: '7',
    name: 'Forest Noir',
    collection: 'Nocturne',
    scent: 'Black Cedar & Pine Resin',
    description: 'A walk through an ancient, moonlit forest of cedar and pine.',
    longDescription:
      'Forest Noir evokes the primal beauty of an old-growth forest after rainfall. Dark, aromatic cedarwood and fresh pine resin open sharply, softening into heart notes of black spruce and earthy vetiver. The base is deep and grounding — labdanum, moss, and dark amber — creating an atmosphere of quiet power and ancient stillness. Natural coconut-soy wax ensures every drop of fragrance is released cleanly and evenly.',
    price: 50,
    sizes: [
      { label: 'Small', weight: '150g', price: 37 },
      { label: 'Medium', weight: '250g', price: 50 },
      { label: 'Large', weight: '400g', price: 70 },
    ],
    notes: {
      top: ['Pine Resin', 'Eucalyptus', 'Black Pepper'],
      heart: ['Black Cedar', 'Black Spruce', 'Vetiver'],
      base: ['Labdanum', 'Dark Moss', 'Amber'],
    },
    burnTime: '45–55 hours (Medium)',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'candle',
    featured: false,
    new: false,
    bestseller: false,
    slug: 'forest-noir',
    gradient: 'from-[#081408] to-[#142014]',
  },
  {
    id: '8',
    name: 'The Signature Collection',
    collection: 'Gift Sets',
    scent: 'Noir Oud · Velvet Rose · Golden Sandalwood',
    description: 'Three of our most celebrated scents, presented in a luxury gift box.',
    longDescription:
      'A curated trio of LUX SCENT\'s most beloved signature candles — Noir Oud, Velvet Rose, and Golden Sandalwood — presented in an elegant matte black gift box with gold foil detailing. Each candle is the 150g size, hand-poured with natural coconut-soy wax, and arrives ribbon-tied with a handwritten scent card. The perfect introduction to the world of LUX SCENT, or a timeless gift for someone who deserves the extraordinary.',
    price: 98,
    sizes: [{ label: 'Gift Set', weight: '3 × 150g', price: 98 }],
    notes: {
      top: [],
      heart: [],
      base: [],
    },
    burnTime: '35–40 hours each',
    wax: '100% Natural Coconut-Soy Wax',
    category: 'set',
    featured: true,
    new: false,
    bestseller: false,
    slug: 'signature-collection-set',
    gradient: 'from-[#1A1408] to-[#2E2410]',
  },
  {
    id: '9',
    name: 'Amber Room Diffuser',
    collection: 'Home',
    scent: 'Warm Amber & Vanilla',
    description: 'Long-lasting reed diffuser in our iconic Amber fragrance.',
    longDescription:
      'The LUX SCENT Amber Room Diffuser brings the warm, enveloping essence of amber and vanilla to every corner of your home. Our high-quality fragrance oil blend is designed for a slow, consistent release — filling rooms with a gentle, sophisticated scent for up to 12 weeks. Comes with 8 premium rattan reeds and is presented in a minimalist frosted glass vessel.',
    price: 65,
    sizes: [{ label: 'Standard', weight: '200ml', price: 65 }],
    notes: {
      top: ['Bergamot', 'Mandarin'],
      heart: ['Warm Amber', 'Rose'],
      base: ['Vanilla', 'Sandalwood', 'Musk'],
    },
    burnTime: 'Up to 12 weeks',
    wax: 'Premium Fragrance Oil',
    category: 'diffuser',
    featured: false,
    new: false,
    bestseller: false,
    slug: 'amber-room-diffuser',
    gradient: 'from-[#2A1808] to-[#402810]',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category)
}
