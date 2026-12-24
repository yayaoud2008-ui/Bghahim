export type ProductCategory = 'Hoodies' | 'T-Shirts' | 'Jackets' | 'Accessories';

export type PlateVariant =
  | 'hoodie-constellation'
  | 'tee-lunar-back'
  | 'jacket-eclipse-coat'
  | 'accessory-crescent-ring'
  | 'accessory-star-cap';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subtitle: string;
  description: string;
  priceDzd: number;
  sizes: string[];
  defaultSize: string;
  imageUrl?: string;
  imageAlt: string;
  plateVariant?: PlateVariant;
  photoNote: string;
}

export interface LookbookFrame {
  id: string;
  title: string;
  edition: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  aspect: 'portrait' | 'landscape';
}

export const HERO_IMAGE = '/src/assets/images/hero_crescent_moon_1798138482579.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'eclipse-crescent-hoodie',
    name: 'Eclipse Crescent Hoodie',
    category: 'Hoodies',
    subtitle: 'Heavyweight cotton · Silver embroidery',
    description:
      'Relaxed drop-shoulder silhouette in deep obsidian cotton featuring a subtle embroidered crescent moon and four-point star on the chest.',
    priceDzd: 11800,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    imageUrl: '/src/assets/images/product_eclipse_hoodie_1798138483469.jpg',
    imageAlt: 'Obsidian black oversized hoodie with silver embroidered crescent moon and star motif',
    photoNote: 'Placeholder photo',
  },
  {
    id: 'starlight-constellation-tee',
    name: 'Starlight Constellation Tee',
    category: 'T-Shirts',
    subtitle: 'Combed organic cotton · Boxy drape',
    description:
      'Structured pitch-black jersey finished with fine ivory-silver constellation linework across the chest and a clean ribbed collar.',
    priceDzd: 5900,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/product_starlight_tee_1798138482779.jpg',
    imageAlt: 'Heavyweight black luxury T-shirt with fine silver constellation linework',
    photoNote: 'Placeholder photo',
  },
  {
    id: 'midnight-phase-jacket',
    name: 'Midnight Phase Jacket',
    category: 'Jackets',
    subtitle: 'Brushed wool blend · Tonal hardware',
    description:
      'Tailored matte-black bomber silhouette with dark brushed zipper hardware and subtle silver lunar phase embroidery along the cuff.',
    priceDzd: 21500,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    imageUrl: '/src/assets/images/product_midnight_jacket_1798138483593.jpg',
    imageAlt: 'Tailored matte black wool-blend jacket with tonal silver lunar phase cuff embroidery',
    photoNote: 'Placeholder photo',
  },
  {
    id: 'nocturne-star-hoodie',
    name: 'Nocturne Star Hoodie',
    category: 'Hoodies',
    subtitle: 'Brushed fleece · Back star map',
    description:
      'Quiet front profile balanced by a minimal vertical constellation diagram down the spine in matte ivory thread.',
    priceDzd: 12400,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    plateVariant: 'hoodie-constellation',
    imageAlt: 'Architectural sketch placeholder for Nocturne Star Hoodie',
    photoNote: 'Placeholder photo — studio shot pending',
  },
  {
    id: 'lunar-arc-tee',
    name: 'Lunar Arc Tee',
    category: 'T-Shirts',
    subtitle: 'Heavy jersey · Tonal moon crest',
    description:
      'Clean-cut everyday tee carrying a whisper-thin crescent arc printed in soft pearl ink at the upper back.',
    priceDzd: 5600,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    plateVariant: 'tee-lunar-back',
    imageAlt: 'Architectural sketch placeholder for Lunar Arc Tee',
    photoNote: 'Placeholder photo — studio shot pending',
  },
  {
    id: 'zenith-overcoat',
    name: 'Zenith Trench Coat',
    category: 'Jackets',
    subtitle: 'Matte technical shell · Fluid cut',
    description:
      'An elongated nightfall coat engineered for movement, lined with faint star-dusted jacquard fabric inside.',
    priceDzd: 26900,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    plateVariant: 'jacket-eclipse-coat',
    imageAlt: 'Architectural sketch placeholder for Zenith Trench Coat',
    photoNote: 'Placeholder photo — studio shot pending',
  },
  {
    id: 'selene-signet-ring',
    name: 'Selene Crescent Ring',
    category: 'Accessories',
    subtitle: 'Brushed silver tone · Engraved inner band',
    description:
      'Minimal sculpted band inlaid with a recessed crescent cutout and finished in satin moonlight polish.',
    priceDzd: 4800,
    sizes: ['56', '58', '60', '62'],
    defaultSize: '58',
    plateVariant: 'accessory-crescent-ring',
    imageAlt: 'Architectural sketch placeholder for Selene Crescent Ring',
    photoNote: 'Placeholder photo — studio shot pending',
  },
  {
    id: 'celeste-panel-cap',
    name: 'Celeste Six-Panel Cap',
    category: 'Accessories',
    subtitle: 'Matte cotton twill · Silver buckle',
    description:
      'Unstructured obsidian cap detailed with a compact four-point star embroidery on the crown and tonal clasp.',
    priceDzd: 4200,
    sizes: ['One Size'],
    defaultSize: 'One Size',
    plateVariant: 'accessory-star-cap',
    imageAlt: 'Architectural sketch placeholder for Celeste Six-Panel Cap',
    photoNote: 'Placeholder photo — studio shot pending',
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'look-01',
    title: 'Quiet Gaze',
    edition: 'Study I · Moonlit Portrait',
    caption: 'Tailored nightfall layers framed in cool silver rim light.',
    imageUrl: '/src/assets/images/lookbook_editorial_one_1798138486293.jpg',
    imageAlt: 'Monochrome editorial portrait looking upward under soft moonlight in black coat and hoodie',
    aspect: 'portrait',
  },
  {
    id: 'look-02',
    title: 'Midnight Ridge',
    edition: 'Study II · Horizon Campaign',
    caption: 'Black like the night, calm against an open crescent sky.',
    imageUrl: '/src/assets/images/lookbook_editorial_two_1798138484903.jpg',
    imageAlt: 'Wide campaign shot of a lone silhouette wearing a flowing black coat under a crescent moon',
    aspect: 'landscape',
  },
  {
    id: 'look-03',
    title: 'Silver Thread',
    edition: 'Study III · Garment Detail',
    caption: 'Fine crescent embroidery seated lightly on heavyweight obsidian cotton.',
    imageUrl: '/src/assets/images/product_eclipse_hoodie_1798138483469.jpg',
    imageAlt: 'Detail study of the black Eclipse Crescent Hoodie under silver studio lighting',
    aspect: 'portrait',
  },
  {
    id: 'look-04',
    title: 'Phases in Motion',
    edition: 'Study IV · Outerwear',
    caption: 'Structured wool-blend tailoring marked along the sleeve with lunar phases.',
    imageUrl: '/src/assets/images/product_midnight_jacket_1798138483593.jpg',
    imageAlt: 'Editorial study of the Midnight Phase Jacket showing sleeve moon phase embroidery',
    aspect: 'portrait',
  },
];

export function formatDzd(amount: number): string {
  return `${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount)} DZD`;
}
