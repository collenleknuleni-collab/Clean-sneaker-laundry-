export type PackageId =
  | 'essential-clean'
  | 'premium-clean'
  | 'deep-restoration-clean'
  | 'white-sneaker-package';

export type RestorationId =
  | 'sole-whitening'
  | 'colour-restoration'
  | 'full-repaint'
  | 'glue-repair'
  | 'glue-stitch-repair'
  | 'stitch-repair'
  | 'heel-lining-repair'
  | 'suede-restoration';

export type AddOnId =
  | 'lace-refresh'
  | 'lace-replacement'
  | 'waterproof-protection'
  | 'odour-removal'
  | 'express-24hr'
  | 'same-day-service'
  | 'premium-sneaker-bag';

export type OtherItemId =
  | 'standard-cap-clean'
  | 'white-cap-restoration'
  | 'school-shoes-clean'
  | 'slippers-crocs-clean'
  | 'hand-bags-clean';

export interface CleaningPackage {
  id: PackageId;
  name: string;
  price: number;
  summary: string;
  includes: string[];
  recommended?: boolean;
  imagePath: string;
  imageAlt: string;
}

export interface PricedServiceItem<TId extends string = string> {
  id: TId;
  name: string;
  price: number;
  description: string;
  iconKey:
    | 'sole'
    | 'palette'
    | 'brush'
    | 'glue'
    | 'layers'
    | 'needle'
    | 'shield'
    | 'suede'
    | 'laces'
    | 'droplet'
    | 'wind'
    | 'clock'
    | 'zap'
    | 'bag';
}

export interface OtherCareItem {
  id: OtherItemId;
  name: string;
  price: number;
  description: string;
  imagePath: string;
  imageAlt: string;
  iconKey: 'cap' | 'white-cap' | 'shoe' | 'sandal' | 'handbag';
}

export interface GalleryPair {
  id: string;
  title: string;
  category: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImagePath: string;
  afterImagePath: string;
  flipAfterToMatchAngle?: boolean;
  summary: string;
}

export interface WhyChoosePillar {
  number: string;
  title: string;
  description: string;
}

export const HERO_FLOATING_SNEAKER_PATH =
  '/src/assets/images/hero_floating_sneaker_1797548224711.jpg';

export const CLEANING_PACKAGES: CleaningPackage[] = [
  {
    id: 'essential-clean',
    name: 'ESSENTIAL CLEAN',
    price: 120,
    summary: 'For slightly worn sneakers.',
    includes: ['Surface cleaning (upper, laces and midsoles)', 'Deodorizer'],
    imagePath: '/src/assets/images/service_deep_clean_1797404223633.jpg',
    imageAlt: 'White leather sneaker undergoing surface foam cleaning',
  },
  {
    id: 'premium-clean',
    name: 'PREMIUM CLEAN',
    price: 150,
    summary: 'Our complete clean.',
    includes: [
      'Upper cleaning',
      'Midsole cleaning',
      'Outsole cleaning',
      'Laces cleaned',
      'Insole cleaned',
      'Deodorizer',
    ],
    recommended: true,
    imagePath: '/src/assets/images/hero_sneaker_care_1797404224219.jpg',
    imageAlt: 'Blue and white leather sneaker prepared for complete premium cleaning',
  },
  {
    id: 'deep-restoration-clean',
    name: 'DEEP RESTORATION CLEAN',
    price: 220,
    summary: 'For heavily soiled sneakers.',
    includes: [
      'Full Premium Clean',
      'Stain treatment',
      'Deep sole cleaning',
      'Odour treatment',
      'Minor touch-ups',
    ],
    imagePath: '/src/assets/images/about_studio_craft_1797404224984.jpg',
    imageAlt: 'Technician performing deep restoration brushing on a leather sneaker',
  },
  {
    id: 'white-sneaker-package',
    name: 'WHITE SNEAKER PACKAGE',
    price: 180,
    summary: 'Specially for white sneakers such as Air Force 1 and Stan Smiths.',
    includes: ['Premium Clean', 'Whitening treatment'],
    imagePath: '/src/assets/images/white_sneaker_package_1797548227777.jpg',
    imageAlt: 'Crisp all-white leather court sneaker with bright whitening finish',
  },
];

export const RESTORATION_SERVICES: PricedServiceItem<RestorationId>[] = [
  {
    id: 'sole-whitening',
    name: 'Sole Whitening',
    price: 180,
    description: 'Targeted treatment to lift yellowing and restore crisp rubber sole brightness.',
    iconKey: 'sole',
  },
  {
    id: 'colour-restoration',
    name: 'Colour Restoration',
    price: 180,
    description: 'Targeted colour revival for scuffed or faded sneaker panels.',
    iconKey: 'palette',
  },
  {
    id: 'full-repaint',
    name: 'Full Repaint',
    price: 450,
    description: 'Comprehensive multi-panel leather or midsole repainting.',
    iconKey: 'brush',
  },
  {
    id: 'glue-repair',
    name: 'Glue Repair',
    price: 80,
    description: 'Precision bonding for minor sole or panel separation.',
    iconKey: 'glue',
  },
  {
    id: 'glue-stitch-repair',
    name: 'Glue + Stitch Repair',
    price: 250,
    description: 'Combined structural bonding and reinforced sole or upper stitching.',
    iconKey: 'layers',
  },
  {
    id: 'stitch-repair',
    name: 'Stitch Repair',
    price: 100,
    description: 'Clean thread repair for torn seams and loose panel stitching.',
    iconKey: 'needle',
  },
  {
    id: 'heel-lining-repair',
    name: 'Heel Lining Repair',
    price: 180,
    description: 'Interior collar patching and tidy reinforcement for worn heel linings.',
    iconKey: 'shield',
  },
  {
    id: 'suede-restoration',
    name: 'Suede Restoration',
    price: 180,
    description: 'Dry-care stain lifting, conditioning, and nap revival for suede and nubuck.',
    iconKey: 'suede',
  },
];

export const ADDON_SERVICES: PricedServiceItem<AddOnId>[] = [
  {
    id: 'lace-refresh',
    name: 'Lace Refresh',
    price: 30,
    description: 'Deep hand wash and brightening for original laces.',
    iconKey: 'laces',
  },
  {
    id: 'lace-replacement',
    name: 'Lace Replacement',
    price: 50,
    description: 'Fresh replacement laces fitted cleanly to your pair.',
    iconKey: 'laces',
  },
  {
    id: 'waterproof-protection',
    name: 'Waterproof Protection',
    price: 50,
    description: 'Protective hydrophobic spray shield against spills and stains.',
    iconKey: 'droplet',
  },
  {
    id: 'odour-removal',
    name: 'Odour Removal',
    price: 50,
    description: 'Targeted interior sanitising and deodorizing treatment.',
    iconKey: 'wind',
  },
  {
    id: 'express-24hr',
    name: 'Express 24hr Service',
    price: 80,
    description: 'Prioritized 24-hour turnaround subject to inspection.',
    iconKey: 'clock',
  },
  {
    id: 'same-day-service',
    name: 'Same-Day Service',
    price: 120,
    description: 'Fast-track same-day completion where pair condition allows.',
    iconKey: 'zap',
  },
  {
    id: 'premium-sneaker-bag',
    name: 'Premium Sneaker Bag',
    price: 80,
    description: 'Protective storage bag to keep cleaned kicks dust-free.',
    iconKey: 'bag',
  },
];

export const OTHER_ITEMS: OtherCareItem[] = [
  {
    id: 'standard-cap-clean',
    name: 'Standard Cap Clean',
    price: 70,
    description: 'Structured crown and sweatband hand cleaning while maintaining brim shape.',
    imagePath: '/src/assets/images/other_caps_care_1797548225193.jpg',
    imageAlt: 'Structured dark navy and white cap cleaned on a dark slate plinth',
    iconKey: 'cap',
  },
  {
    id: 'white-cap-restoration',
    name: 'White Cap Restoration',
    price: 50,
    description: 'Targeted brightening care for white caps and discoloured brim edges.',
    imagePath: '/src/assets/images/other_caps_care_1797548225193.jpg',
    imageAlt: 'Structured cap with bright white mesh panels on dark stone',
    iconKey: 'white-cap',
  },
  {
    id: 'school-shoes-clean',
    name: 'School Shoes Clean & Polish',
    price: 100,
    description: 'Full leather clean, scuff conditioning, and crisp high-shine polish.',
    imagePath: '/src/assets/images/other_school_shoes_1797548226972.jpg',
    imageAlt: 'Freshly polished glossy black leather lace-up school shoes with brush',
    iconKey: 'shoe',
  },
  {
    id: 'slippers-crocs-clean',
    name: 'Slippers/Crocs Clean & Sanitise',
    price: 80,
    description: 'Thorough scrub and hygienic sanitising for everyday slides and foam clogs.',
    imagePath: '/src/assets/images/other_slippers_crocs_1797548225909.jpg',
    imageAlt: 'Freshly cleaned black slides and orange foam clog on dark stone',
    iconKey: 'sandal',
  },
  {
    id: 'hand-bags-clean',
    name: 'Hand Bags Basic Clean',
    price: 250,
    description: 'Gentle exterior wipe-down, leather surface refresh, and care inspection.',
    imagePath: '/src/assets/images/other_handbag_care_1797548229038.jpg',
    imageAlt: 'Structured black pebbled leather handbag on a dark stone pedestal',
    iconKey: 'handbag',
  },
];

export const BEFORE_AFTER_GALLERY: GalleryPair[] = [
  {
    id: 'leather-sole-revival',
    title: 'White Leather & Midsole Brightening',
    category: 'Illustrative Studio Demonstration',
    beforeLabel: 'Soiled & Yellowed',
    afterLabel: 'Cleaned & Brightened',
    beforeImagePath: '/src/assets/images/transform_before_dirty_1797404225408.jpg',
    afterImagePath: '/src/assets/images/transform_after_clean_1797404225366.jpg',
    flipAfterToMatchAngle: true,
    summary:
      'Demonstrates removal of ingrained mud scuffs, stained laces, and dull midsole yellowing for a fresh court-ready appearance.',
  },
  {
    id: 'suede-upper-care',
    title: 'White Court & Suede Panel Care',
    category: 'Illustrative Studio Demonstration',
    beforeLabel: 'Worn Surface Condition',
    afterLabel: 'Studio Finish',
    beforeImagePath: '/src/assets/images/transform_before_dirty_1797404225408.jpg',
    afterImagePath: '/src/assets/images/white_sneaker_package_1797548227777.jpg',
    summary:
      'Contrasts heavily worn leather footwear against crisp all-white court presentation after structured surface and whitening care.',
  },
];

export const CLEAN_CLUB_BENEFITS = [
  '2 Premium Cleans per month',
  'Priority Turnaround',
  '10% benefit on Restoration Services (subject to confirmed membership terms)',
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    number: '01',
    title: 'Professional Sneaker Care',
    description:
      'Dedicated material-aware cleaning techniques tailored for leather, suede, mesh, and rubber soles.',
  },
  {
    number: '02',
    title: 'Multiple Cleaning Packages',
    description:
      'Four clear tiers—from Essential Clean to Deep Restoration and the White Sneaker Package—built around your pair’s condition.',
  },
  {
    number: '03',
    title: 'Restoration Services',
    description:
      'Sole whitening, colour restoration, full repaints, glue and stitch repairs, heel lining fixes, and suede revival.',
  },
  {
    number: '04',
    title: 'Affordable Transparent Pricing',
    description:
      'Upfront Rand pricing across packages, restoration options, add-ons, and additional items—with final confirmation after inspection.',
  },
  {
    number: '05',
    title: 'Additional Sneaker-Care Services',
    description:
      'Enhance any clean with lace care, waterproof protection, odour removal, express turnaround, or cap, school shoe, and handbag care.',
  },
];

export const BUSINESS_CONTACT_INFO = {
  businessName: 'CLEAN SNEAKER LAUNDRY',
  slogan: 'WE CLEAN. YOU FLEX.',
  phoneDisplay: '082 309 9640',
  phoneHref: 'tel:+27823099640',
  whatsappDigits: '27823099640',
  emailDisplay: 'lawrencex.sibiya@gmail.com',
  emailHref: 'mailto:lawrencex.sibiya@gmail.com',
  locationDisplay:
    'Cnr Samora Machel and Paul Kruger Street, Belmont Villas Building, Shop 108',
  socialStatus: 'Official social media handles pending owner confirmation',
};
