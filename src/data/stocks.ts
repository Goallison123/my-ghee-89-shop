import { Product } from '../types';
import WeddingCloth from "../assets/images/wedding-cloth.jpg";

console.log("WEDDING IMAGE:", WeddingCloth);

/**
 * ============================================================================
 * MY GHEE SHOP — MASTER INVENTORY
 * ============================================================================
 * What We Sell:
 *
 * 1. Wedding Clothes: Bridal gowns, bridesmaid dresses, suits, and shoes.
 * 2. Normal Clothes: Jeans, t-shirts, casual shirts, and work wear.
 * 3. Accessories: Belts, ties, and simple jewelry.
 */

export const STOCKS_INVENTORY: Product[] = [
  /* -------------------------------------------------------------------------- */
  /* WEDDING CLOTHES                                                            */
  /* -------------------------------------------------------------------------- */

  {
    id: 'prod-1',
    name: 'Lace & Satin Bridal Gown',
    category: 'wedding',
    price: 850,
    originalPrice: 1100,
    rating: 4.9,
    reviewsCount: 128,
    shortDesc:
      'Floor-length lace bridal gown with delicate sheer back, embroidered bodice, and flowing satin cathedral train.',
    tagline: 'Bridal Gowns • Royal Elegance & Tailored Fit',
    fullDescription:
      'Designed for wedding days, this hand-detailed bridal gown combines premium french lace detailing with a fluid satin skirt. Features hidden corset boning, sweetheart neckline, and a detachable train sash.',
    image: WeddingCloth,
    badge: 'WEDDING FAVOURITE',
    inStock: true,
    stockCount: 8,
    fabric: 'French Lace & High-Grade Bridal Satin',
    careInstructions: 'Specialist Bridal Dry Clean Only.',
    originCraft: 'My Ghee Shop Bridal Atelier',
    sizes: [
      'US 2',
      'US 4',
      'US 6',
      'US 8',
      'US 10',
      'US 12',
      'Custom Fit'
    ],
    colors: [
      { name: 'Pure Pearl White', hex: '#FFFFFF' },
      { name: 'Warm Ivory', hex: '#FDFBF7' }
    ],
    specs: [
      { label: 'Train Length', value: 'Cathedral 2.2 Metres' },
      { label: 'Neckline', value: 'Sweetheart Lace Overlay' },
      { label: 'Closure', value: 'Pearl Button Back & Concealed Zipper' },
      { label: 'Corset', value: 'Internal Soft Structure Boning' }
    ],
    featuredInHero: true
  },

  {
    id: 'prod-2',
    name: 'Silk Chiffon Bridesmaid Dress',
    category: 'wedding',
    price: 240,
    originalPrice: 290,
    rating: 4.8,
    reviewsCount: 94,
    shortDesc:
      'Flowing silk chiffon bridesmaid dress with pleated waistband and adjustable crossover neckline.',
    tagline: 'Bridesmaid Dresses • Graceful Silhouettes',
    fullDescription:
      'Crafted for wedding parties, this elegant bridesmaid dress features lightweight silk chiffon over a soft satin lining. Comes in versatile wedding palette tones with a flattering waist pleat.',
    image: WeddingCloth,
    badge: 'BRIDESMAID PICK',
    inStock: true,
    stockCount: 15,
    fabric: '100% Silk Chiffon & Satin Lining',
    careInstructions: 'Gentle Dry Clean or Hand Wash Cold.',
    originCraft: 'My Ghee Shop Bridal Guild',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Blush Rose', hex: '#E8C5C8' },
      { name: 'Sage Green', hex: '#9CAF88' },
      { name: 'Dusty Lavender', hex: '#BDB2CE' }
    ],
    specs: [
      { label: 'Fit', value: 'A-Line Draped Fit' },
      { label: 'Waist', value: 'Empire Pleated Band' },
      { label: 'Length', value: 'Floor Length' }
    ],
    featuredInHero: true
  },

  {
    id: 'prod-3',
    name: 'Tailored Tuxedo Wedding Suit',
    category: 'wedding',
    price: 480,
    originalPrice: 580,
    rating: 4.9,
    reviewsCount: 112,
    shortDesc:
      'Three-piece formal wedding tuxedo suit in fine wool-silk blend with satin peak lapels and tailored trousers.',
    tagline: 'Suits • Precision Tailored Wedding Suits',
    fullDescription:
      'A classic formal tuxedo suit tailored for grooms and groomsmen. Features satin peak lapels, a single-button jacket closure, double-breasted vest, and flat-front trousers.',
    image: WeddingCloth,
    badge: 'GROOM ESSENTIAL',
    inStock: true,
    stockCount: 10,
    fabric: '70% Fine Merino Wool & 30% Mulberry Silk',
    careInstructions: 'Professional Dry Clean Only.',
    originCraft: 'My Ghee Shop Master Tailors',
    sizes: [
      '38R',
      '40R',
      '42R',
      '44R',
      '46R',
      'Custom Measurement'
    ],
    colors: [
      { name: 'Midnight Tuxedo Black', hex: '#000000' },
      { name: 'Royal Navy Blue', hex: '#0C1B33' }
    ],
    specs: [
      {
        label: 'Includes',
        value: 'Jacket, Vest & Tailored Trousers'
      },
      { label: 'Lapel', value: 'Satin Peak Lapel' },
      { label: 'Pockets', value: 'Satin Welt Pockets' }
    ],
    featuredInHero: true
  },

  {
    id: 'prod-4',
    name: 'Handcrafted Italian Leather Wedding Shoes',
    category: 'wedding',
    price: 190,
    originalPrice: 230,
    rating: 4.8,
    reviewsCount: 76,
    shortDesc:
      'Hand-finished calfskin leather oxford shoes with cushioned insoles for comfortable wedding wear.',
    tagline: 'Wedding Shoes • Handcrafted Italian Leather',
    fullDescription:
      'Classic closed-lace oxford shoes crafted from full-grain calfskin leather with a high-shine finish. Built with stitched leather soles and padded insoles for maximum comfort during long wedding celebrations.',
    image: WeddingCloth,
    badge: 'WEDDING SHOES',
    inStock: true,
    stockCount: 14,
    fabric: '100% Full Grain Calfskin Leather',
    careInstructions:
      'Wipe clean and polish with natural leather wax.',
    originCraft: 'My Ghee Shop Shoemakers',
    sizes: [
      'US 7',
      'US 8',
      'US 9',
      'US 10',
      'US 11',
      'US 12'
    ],
    colors: [
      { name: 'Polished Black', hex: '#111111' },
      { name: 'Cognac Brown', hex: '#5A2A18' }
    ],
    specs: [
      {
        label: 'Sole',
        value: 'Hand-Stitched Leather & Anti-Slip Heel'
      },
      { label: 'Insole', value: 'Memory Foam Cushioning' }
    ]
  },

  /* -------------------------------------------------------------------------- */
  /* NORMAL CLOTHES                                                             */
  /* -------------------------------------------------------------------------- */

  {
    id: 'prod-5',
    name: 'Classic Slim Fit Denim Jeans',
    category: 'normal',
    price: 85,
    originalPrice: 110,
    rating: 4.8,
    reviewsCount: 210,
    shortDesc:
      'Durable stretch cotton denim jeans in deep indigo wash with traditional 5-pocket design.',
    tagline: 'Jeans • Everyday Slim Fit Stretch Denim',
    fullDescription:
      'Versatile everyday jeans crafted from premium ring-spun cotton denim with a hint of stretch for comfort and ease of movement. Classic 5-pocket style with heavy-duty copper rivets.',
    image: WeddingCloth,
    badge: 'POPULAR',
    inStock: true,
    stockCount: 30,
    fabric: '98% Cotton Denim & 2% Elastane',
    careInstructions:
      'Machine wash cold inside out with similar colors.',
    originCraft: 'My Ghee Shop Denim Mill',
    sizes: [
      '30/30',
      '32/32',
      '34/32',
      '36/34',
      '38/34'
    ],
    colors: [
      { name: 'Deep Indigo Blue', hex: '#1C2D42' },
      { name: 'Washed Black', hex: '#2B2B2B' }
    ],
    specs: [
      { label: 'Fit', value: 'Slim Straight Leg' },
      {
        label: 'Closure',
        value: 'Heavy Duty Metal Zip Fly'
      }
    ]
  },

  {
    id: 'prod-6',
    name: 'Essential Organic Cotton T-Shirt',
    category: 'normal',
    price: 35,
    originalPrice: 45,
    rating: 4.9,
    reviewsCount: 340,
    shortDesc:
      'Ultra-soft 100% organic combed cotton everyday t-shirt with reinforced crew neck collar.',
    tagline: 'T-Shirts • Everyday Premium Organic Cotton',
    fullDescription:
      'A wardrobe staple made from combed organic cotton. Lightweight, super soft, breathable, and designed to maintain shape wash after wash.',
    image: WeddingCloth,
    badge: 'BESTSELLER',
    inStock: true,
    stockCount: 50,
    fabric: '100% Combed Organic Cotton (180 GSM)',
    careInstructions:
      'Machine wash warm, tumble dry low.',
    originCraft: 'My Ghee Shop Casuals',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Crisp White', hex: '#FFFFFF' },
      { name: 'Heather Grey', hex: '#D1D5DB' },
      { name: 'Obsidian Black', hex: '#111827' }
    ],
    specs: [
      { label: 'Weight', value: '180 GSM Medium Density' },
      { label: 'Collar', value: 'Ribbed Crew Collar' }
    ]
  },

  {
    id: 'prod-7',
    name: 'Relaxed Fit Casual Linen Shirt',
    category: 'normal',
    price: 68,
    originalPrice: 85,
    rating: 4.7,
    reviewsCount: 145,
    shortDesc:
      'Breathable pre-washed linen button-down casual shirt with chest pocket.',
    tagline: 'Casual Shirts • Lightweight & Breathable',
    fullDescription:
      'Keep cool and casual in this relaxed-fit linen shirt. Pre-washed for a soft worn-in feel, featuring a spread collar, button cuffs, and single chest pocket.',
    image: WeddingCloth,
    badge: 'CASUAL FAVOURITE',
    inStock: true,
    stockCount: 22,
    fabric: '100% Pure Organic Linen',
    careInstructions:
      'Machine wash gentle cold or hand wash.',
    originCraft: 'My Ghee Shop Apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sky Blue', hex: '#A4C3D2' },
      { name: 'Sand Beige', hex: '#D2C4B3' },
      { name: 'Classic White', hex: '#FAFAFA' }
    ],
    specs: [
      {
        label: 'Sleeves',
        value: 'Long Sleeve with Roll-Up Tab'
      },
      {
        label: 'Pocket',
        value: 'Single Left Chest Pocket'
      }
    ]
  },

  {
    id: 'prod-8',
    name: 'Tailored Office Workwear Shirt & Trousers',
    category: 'normal',
    price: 135,
    originalPrice: 165,
    rating: 4.8,
    reviewsCount: 88,
    shortDesc:
      'Crisp wrinkle-resistant formal workwear shirt paired with comfortable stretch chino trousers.',
    tagline: 'Work Wear • Sharp Office & Professional Apparel',
    fullDescription:
      'Designed for daily office wear and meetings. Includes a non-iron crisp button-up dress shirt paired with flat-front tailored stretch chino trousers.',
    image: WeddingCloth,
    badge: 'WORKWEAR',
    inStock: true,
    stockCount: 18,
    fabric: 'Cotton-Poly Stretch Blend (Wrinkle Resistant)',
    careInstructions:
      'Machine wash warm, easy iron.',
    originCraft: 'My Ghee Shop Workwear Line',
    sizes: [
      '38 (S)',
      '40 (M)',
      '42 (L)',
      '44 (XL)'
    ],
    colors: [
      {
        name: 'Blue Shirt & Navy Pants',
        hex: '#1D3557'
      },
      {
        name: 'White Shirt & Charcoal Pants',
        hex: '#333333'
      }
    ],
    specs: [
      {
        label: 'Set Includes',
        value: 'Formal Button Shirt & Tailored Pants'
      },
      {
        label: 'Technology',
        value: 'Wrinkle-Free Cotton Weave'
      }
    ]
  },

  /* -------------------------------------------------------------------------- */
  /* ACCESSORIES                                                                */
  /* -------------------------------------------------------------------------- */

  {
    id: 'prod-9',
    name: 'Handcrafted Full Grain Leather Belt',
    category: 'accessories',
    price: 45,
    originalPrice: 60,
    rating: 4.9,
    reviewsCount: 162,
    shortDesc:
      'Solid full-grain leather belt with heavy-duty brushed brass pin buckle.',
    tagline: 'Belts • Handcrafted Solid Leather',
    fullDescription:
      'Durable full-grain leather belt handcrafted to last decades. Features hand-beveled edges and a removable brushed solid brass buckle.',
    image: WeddingCloth,
    badge: 'ESSENTIAL ACCESSORY',
    inStock: true,
    stockCount: 40,
    fabric: '100% Full Grain Leather & Solid Brass Buckle',
    careInstructions:
      'Treat with leather conditioner periodically.',
    originCraft: 'My Ghee Shop Leather Crafters',
    sizes: [
      '30 - 32',
      '34 - 36',
      '38 - 40',
      '42 - 44'
    ],
    colors: [
      { name: 'Dark Mahogany Brown', hex: '#3E2723' },
      { name: 'Classic Black', hex: '#111111' }
    ],
    specs: [
      {
        label: 'Width',
        value: '38mm (Standard Trouser Fit)'
      },
      {
        label: 'Buckle',
        value: 'Solid Brushed Brass'
      }
    ]
  },

  {
    id: 'prod-10',
    name: 'Pure Woven Silk Necktie',
    category: 'accessories',
    price: 38,
    originalPrice: 50,
    rating: 4.8,
    reviewsCount: 104,
    shortDesc:
      'Hand-stitched 100% woven silk tie with subtle geometric texture.',
    tagline: 'Ties • Pure Silk Formal Neckties',
    fullDescription:
      'Elegant woven silk necktie tailored for weddings, office, or formal events. Hand-sewn with wool interlining for a perfect knot every time.',
    image: WeddingCloth,
    badge: 'FORMAL TIE',
    inStock: true,
    stockCount: 35,
    fabric: '100% Mulberry Woven Silk',
    careInstructions: 'Dry clean only.',
    originCraft: 'My Ghee Shop Silk Accessories',
    sizes: ['Standard 8cm Width'],
    colors: [
      { name: 'Burgundy Red', hex: '#800020' },
      { name: 'Midnight Navy', hex: '#0B1D3A' },
      { name: 'Silver Slate', hex: '#8E9AAF' }
    ],
    specs: [
      {
        label: 'Dimensions',
        value: '8cm Width x 148cm Length'
      },
      {
        label: 'Interlining',
        value: '100% Wool Cushion'
      }
    ]
  },

  {
    id: 'prod-11',
    name: 'Minimalist Pearl & Gold Jewelry Set',
    category: 'accessories',
    price: 55,
    originalPrice: 75,
    rating: 4.9,
    reviewsCount: 82,
    shortDesc:
      'Delicate 18K gold-plated chain necklace with natural freshwater pearl pendant and matching stud earrings.',
    tagline: 'Simple Jewelry • Elegant Minimalist Pieces',
    fullDescription:
      'Subtle and timeless simple jewelry set. Crafted with hypoallergenic 18K gold-plated stainless steel and genuine freshwater pearls. Perfect for daily wear or wedding celebrations.',
    image: WeddingCloth,
    badge: 'SIMPLE JEWELRY',
    inStock: true,
    stockCount: 25,
    fabric: '18K Gold Plated Stainless Steel & Freshwater Pearl',
    careInstructions:
      'Keep dry and store in soft pouch provided.',
    originCraft: 'My Ghee Shop Jewelry Studio',
    sizes: ['One Size (18" Chain + 2" Extender)'],
    colors: [
      { name: 'Warm Gold', hex: '#D4AF37' },
      { name: 'Rose Gold', hex: '#B76E79' }
    ],
    specs: [
      {
        label: 'Pearl Type',
        value: 'Natural Freshwater Baroque Pearl'
      },
      {
        label: 'Plating',
        value: '18K Vacuum Gold PVD (Anti-Tarnish)'
      }
    ]
  }
];

export const getAvailableStocks = (): Product[] => {
  return STOCKS_INVENTORY.filter(
    (item) => item.inStock && item.stockCount > 0
  );
};

export const getHeroFeaturedStocks = (): Product[] => {
  const heroItems = STOCKS_INVENTORY.filter(
    (item) => item.featuredInHero
  );

  return heroItems.length > 0
    ? heroItems
    : STOCKS_INVENTORY.slice(0, 3);
};

export const getStockById = (
  id: string
): Product | undefined => {
  return STOCKS_INVENTORY.find((item) => item.id === id);
};