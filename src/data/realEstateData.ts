export type PropertyCategory = 'all' | 'residential' | 'commercial' | 'plots';

export interface PropertyItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<PropertyCategory, 'all'>;
  propertyType: string;
  configuration: string;
  area: string;
  priceLabel: string;
  listingStatus: 'Verified Project' | 'Sample Format';
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  alt: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface BusinessInfo {
  name: string;
  website: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  addressLine1: string;
  addressLine2: string;
  googleRating: string;
  googleReviewCount: number;
  socialLinks: SocialLink[];
}

export interface HeroImage {
  src: string;
  alt: string;
}

export interface WhyChoosePillar {
  title: string;
  detail: string;
}

export interface FeedbackTheme {
  heading: string;
  summary: string;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Dream Home Estates',
  website: 'https://dreamhomesestates.in',
  phoneDisplay: '+91 92631 49148',
  phoneHref: 'tel:+919263149148',
  whatsappNumber: '919263149148',
  addressLine1: '1st Floor, Tiwari Chowk, Deoghar College Road',
  addressLine2: 'Near Bajrangbali Mandir, Deoghar, Jharkhand',
  googleRating: '5.0',
  googleReviewCount: 14,
  socialLinks: [
    {label: 'Website', href: 'https://dreamhomesestates.in'},
    {label: 'Facebook', href: 'https://www.facebook.com'},
    {label: 'Instagram', href: 'https://www.instagram.com'},
    {label: 'LinkedIn', href: 'https://www.linkedin.com'},
    {label: 'YouTube', href: 'https://www.youtube.com'},
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE: HeroImage = {
  src: './src/assets/images/hero_modern_residence_1796043676813.jpg',
  alt: 'Contemporary sandstone and glass residential apartment building with landscaped courtyard at golden hour',
};

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'krd-enclave',
    title: 'KRD Enclave',
    location: 'Jasidih, near Aram Bhavan, Deoghar',
    category: 'residential',
    propertyType: 'Residential Apartment',
    configuration: '2 BHK',
    area: 'Approx. 1,313 Sq. Ft.',
    priceLabel: 'Price on Request',
    listingStatus: 'Verified Project',
    description:
      'Well-proportioned 2 BHK residences situated in Jasidih near Aram Bhavan, offering practical connectivity to Jasidih Junction and Deoghar city roads.',
    highlights: [
      '2 BHK residential layout (~1,313 Sq. Ft.)',
      'Located near Aram Bhavan in Jasidih',
      'Suitable for family residence and long-term holding',
      'Guided site visit available through our Deoghar office',
    ],
    image: './src/assets/images/residential_apartment_exterior_1796043676732.jpg',
    imageAlt: 'Modern multi-storey residential apartment building exterior with glass balconies and palm landscaping',
  },
  {
    id: 'tejaswani-height',
    title: 'Tejaswani Height',
    location: 'Chhattisi, near Baba Baidyanath Dham, Deoghar',
    category: 'residential',
    propertyType: 'Residential Apartment',
    configuration: '3 BHK',
    area: 'Approx. 1,350 Sq. Ft.',
    priceLabel: 'Price on Request',
    listingStatus: 'Verified Project',
    description:
      'Spacious 3-bedroom apartment residences positioned in Chhattisi, close to Baba Baidyanath Dham and established central Deoghar neighbourhoods.',
    highlights: [
      '3-bedroom floor plan (~1,350 Sq. Ft.)',
      'Situated in Chhattisi near Baba Baidyanath Dham',
      'Convenient access to daily markets, schools, and transit',
      'Complete floor-plan and availability briefing on enquiry',
    ],
    image: './src/assets/images/residential_interior_living_1796043676918.jpg',
    imageAlt: 'Sunlit modern apartment living and dining room with marble flooring and teak accents',
  },
  {
    id: 'bhagwati-shree',
    title: 'Bhagwati Shree',
    location: 'Opposite HR Garden, Darsaniya Mode, Deoghar',
    category: 'residential',
    propertyType: 'Residential Apartment',
    configuration: '3 BHK',
    area: 'Approx. 1,458 Sq. Ft.',
    priceLabel: 'Price on Request',
    listingStatus: 'Verified Project',
    description:
      'Generously sized 3-bedroom residences located opposite HR Garden at Darsaniya Mode, designed for comfortable family living in a growing residential pocket.',
    highlights: [
      'Spacious 3-bedroom configuration (~1,458 Sq. Ft.)',
      'Opposite HR Garden, Darsaniya Mode, Deoghar',
      'Balanced natural light and residential neighbourhood setting',
      'Assistance with site inspection and booking formalities',
    ],
    image: './src/assets/images/hero_modern_residence_1796043676813.jpg',
    imageAlt: 'Warm sandstone and glass residential elevation overlooking landscaped garden courtyard',
  },
  {
    id: 'sample-airport-villa',
    title: 'Independent Villa Showcase',
    location: 'Deoghar Airport Growth Corridor (Sample Showcase)',
    category: 'residential',
    propertyType: 'Independent Home / Villa',
    configuration: '4 BHK Sample Format',
    area: 'Custom Plot & Built-Up',
    priceLabel: 'Sample Format · Enquire for Live Options',
    listingStatus: 'Sample Format',
    description:
      'Illustrative showcase representing independent duplexes and family villas we help source along Deoghar’s expanding airport and residential corridors.',
    highlights: [
      'Sample representation of independent residential inventory',
      'Covers standalone homes and duplex opportunities in Deoghar',
      'Contact our team for currently available independent houses',
    ],
    image: './src/assets/images/residential_villa_exterior_1796043677506.jpg',
    imageAlt: 'Contemporary two-storey independent villa with stone cladding, wood louvers, and green lawn',
  },
  {
    id: 'sample-commercial-plaza',
    title: 'Commercial Retail & Office Showcase',
    location: 'Central Deoghar Business Zones (Sample Showcase)',
    category: 'commercial',
    propertyType: 'Commercial Space',
    configuration: 'Retail & Office Units',
    area: 'Flexible Floor Plates',
    priceLabel: 'Sample Format · Enquire for Live Options',
    listingStatus: 'Sample Format',
    description:
      'Illustrative format for commercial shops, showroom frontages, and office floors in high-footfall corridors across Deoghar and Jasidih.',
    highlights: [
      'Sample representation of commercial consultancy inventory',
      'High-visibility road frontage and commercial zoning guidance',
      'Reach out for verified commercial listings matching your budget',
    ],
    image: './src/assets/images/commercial_building_exterior_1796043677324.jpg',
    imageAlt: 'Modern mid-rise glass and stone commercial complex with landscaped pedestrian plaza',
  },
  {
    id: 'sample-plotted-enclave',
    title: 'Residential & Investment Plots Showcase',
    location: 'AIIMS & Airport Road Corridor (Sample Showcase)',
    category: 'plots',
    propertyType: 'Plotted Land',
    configuration: 'Freehold Residential Plots',
    area: 'Multiple Plot Dimensions',
    priceLabel: 'Sample Format · Enquire for Live Options',
    listingStatus: 'Sample Format',
    description:
      'Illustrative showcase for residential and investment land parcels positioned near key infrastructure drivers including Deoghar International Airport and AIIMS Deoghar.',
    highlights: [
      'Sample representation of residential and investment land options',
      'Clear guidance on road access, surroundings, and local documentation',
      'Enquire directly for current plot availability and site visits',
    ],
    image: './src/assets/images/residential_plot_land_1796043677389.jpg',
    imageAlt: 'Well-planned residential plotted development with wide concrete avenue and green verges',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Residential Buying Guidance',
    description:
      'Structured advisory for families and homebuyers searching for 2 BHK and 3 BHK apartments, independent houses, and residential villas across Deoghar and Jasidih.',
    deliverables: ['Requirement shortlisting', 'Locality comparison', 'Builder project walkthroughs'],
  },
  {
    number: '02',
    title: 'Property Selling Support',
    description:
      'Dedicated representation for property owners looking to sell flats, houses, or plots cleanly through qualified buyer introductions and transparent coordination.',
    deliverables: ['Property listing assessment', 'Qualified buyer visits', 'Negotiation support'],
  },
  {
    number: '03',
    title: 'Commercial & Land Investment',
    description:
      'Focused evaluation of commercial spaces and residential plots positioned around Deoghar International Airport, AIIMS Deoghar, and central transit corridors.',
    deliverables: ['Growth-corridor insights', 'Commercial frontage matching', 'Plot suitability review'],
  },
  {
    number: '04',
    title: 'Site Visits & Documentation Assistance',
    description:
      'Hands-on coordination from your first scheduled property inspection at site through paperwork review and registration guidance with local clarity.',
    deliverables: ['Accompanied site inspections', 'Document checklist support', 'Closing coordination'],
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    title: 'Grounded Local Presence in Deoghar',
    detail:
      'Operating from Tiwari Chowk on Deoghar College Road, our team works directly across Jasidih, Chhattisi, Darsaniya Mode, and emerging city corridors.',
  },
  {
    title: 'Infrastructure-Led Location Focus',
    detail:
      'We evaluate residential and land opportunities with clear attention to connectivity around Baba Baidyanath Dham, Deoghar International Airport, and AIIMS Deoghar.',
  },
  {
    title: 'Transparent Property Briefings',
    detail:
      'Every enquiry receives direct, factual communication regarding carpet/super built-up dimensions, neighbourhood context, and current availability before you commit.',
  },
  {
    title: 'Single-Point Support for Buyers & Sellers',
    detail:
      'Whether acquiring a home or listing a property for sale, you work with one accountable consultancy from initial call to site inspection.',
  },
];

export const FEEDBACK_THEMES: FeedbackTheme[] = [
  {
    heading: 'Clear Communication & Trust',
    summary:
      'Clients highlight straightforward discussions around property dimensions, locality suitability, and honest guidance without unnecessary sales pressure.',
  },
  {
    heading: 'Reliable Local Documentation Knowledge',
    summary:
      'Feedback reflects confidence in the team’s familiarity with regional land norms, verification steps, and paperwork coordination in Deoghar.',
  },
  {
    heading: 'Attentive Site-Visit Coordination',
    summary:
      'Homebuyers and investors note punctual scheduling, accompanied inspections across Jasidih and Deoghar projects, and responsive follow-ups.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Contemporary Apartment Elevation',
    category: 'Residential Exterior',
    location: 'Deoghar & Jasidih Residential Format',
    image: './src/assets/images/hero_modern_residence_1796043676813.jpg',
    alt: 'Contemporary sandstone and glass residential building courtyard at sunset',
  },
  {
    id: 'gal-2',
    title: 'Multi-Storey Family Residences',
    category: 'Apartments & Flats',
    location: 'Jasidih & Central Deoghar',
    image: './src/assets/images/residential_apartment_exterior_1796043676732.jpg',
    alt: 'Modern residential apartment building facade with glass balconies',
  },
  {
    id: 'gal-3',
    title: 'Sunlit Living & Dining Interior',
    category: 'Interior Design',
    location: '3 BHK Residence Concept',
    image: './src/assets/images/residential_interior_living_1796043676918.jpg',
    alt: 'Modern apartment living room interior with marble floor and warm wood finishes',
  },
  {
    id: 'gal-4',
    title: 'Independent Villa Architecture',
    category: 'Villas & Bungalows',
    location: 'Residential Growth Zone',
    image: './src/assets/images/residential_villa_exterior_1796043677506.jpg',
    alt: 'Two-storey modern residential villa with stone cladding and green garden',
  },
  {
    id: 'gal-5',
    title: 'Commercial Office & Retail Plaza',
    category: 'Commercial Properties',
    location: 'Urban Business Corridor',
    image: './src/assets/images/commercial_building_exterior_1796043677324.jpg',
    alt: 'Glass and stone commercial office building with landscaped plaza',
  },
  {
    id: 'gal-6',
    title: 'Demarcated Plotted Development',
    category: 'Residential Plots & Land',
    location: 'Deoghar Expansion Corridor',
    image: './src/assets/images/residential_plot_land_1796043677389.jpg',
    alt: 'Aerial view of tree-lined concrete avenue and demarcated residential land plots',
  },
];
