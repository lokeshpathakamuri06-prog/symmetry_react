import { 
  Compass, 
  ShieldCheck, 
  Gem, 
  Truck, 
  Box 
} from 'lucide-react';

// The 5 Curated Global Sourcing Countries
export const sourcingCountries = [
  {
    id: 'italy',
    anchorId: 'sourcing-italy',
    chapter: '01',
    name: 'Italy',
    flag: '🇮🇹',
    region: 'Milan, Verona & Carrara',
    coordinates: '45.4642° N, 9.1900° E',
    mapCoords: { x: 50.5, y: 31 }, // % on stylized map
    tagline: 'Timeless Italian Furniture, Natural Marble & Architectural Lighting',
    description:
      'Italy represents the pinnacle of refined design, material excellence, and timeless craftsmanship. From the legendary marble quarries of Carrara to Italy’s renowned furniture ateliers, we curate exceptional pieces that bring together Italian artistry, contemporary sophistication, and enduring luxury.',
    largeImage: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1600&q=85',
        caption: 'Verona & Carrara Marble Extraction Quarries',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
        caption: 'Calacatta Borghini Bookmatched Stone Slab',
      },
      {
        url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
        caption: 'Hand-Stretched Full-Grain Tuscan Saddle Leather',
      },
    ],
    productsSourced: [
      'Luxury Italian Sofas, Sculptural Lounge Chairs & Bespoke Upholstered Furniture',
      'Premium Natural Marble, Travertine & Onyx Slabs (Carrara, Calacatta & Beyond)',
      'Designer Dining Tables, Coffee Tables, Consoles & Sculptural Furniture',
      'Architectural Chandeliers, Designer Pendant Lights & Contemporary Lighting Fixtures',
      'Luxury Bedroom Furniture, Handcrafted Décor & Exclusive Interior Accessories',
    ],
    craftsmanshipHighlights: [
      'Hand-selected marble blocks inspected at the quarry wire before slicing',
      'Bookmatching tolerance calibrated within 0.5mm across consecutive slabs',
      'Aniline vegetable tanning preserving natural leather breathability & patina',
      'Ancestral free-blown Murano glass shaping using wooden pontil rods',
    ],
    provenanceYears: '25 Years Direct Alliance',
    partnerAteliers: '18 Vetted Italian Workshops',
  },
  {
    id: 'china',
    anchorId: 'sourcing-china',
    chapter: '02',
    name: 'China',
    flag: '🇨🇳',
    region: 'Foshan & Greater Bay Area',
    coordinates: '23.0215° N, 113.1214° E',
    mapCoords: { x: 79, y: 44 },
    tagline: 'Contemporary Furniture, Custom Manufacturing & Innovative Interior Solutions',
    description:
      'China is a global destination for contemporary furniture, advanced manufacturing, and limitless customization. We collaborate with established manufacturers and specialist suppliers to curate versatile furniture, refined finishes, architectural hardware, and decorative elements. From statement furniture pieces to bespoke interior solutions, our collections combine modern aesthetics, functionality, and exceptional design flexibility.',
    largeImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
        caption: 'Shenzhen Architectural Metal & Curved Glass Hub',
      },
      {
        url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
        caption: 'Sub-Millimeter 5-Axis CNC Laser Machining Center',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        caption: 'Titanium PVD Coated Architectural Pivot Portals',
      },
    ],
    productsSourced: [
      'Contemporary Sofas, Sectionals, Accent Chairs & Luxury Upholstered Furniture',
      'Designer Dining Tables, Coffee Tables, Consoles & Bedroom Furniture',
      'Custom-Made Wardrobes, Kitchen Cabinets & Modular Storage Systems',
      'Decorative Lighting, Chandeliers, Architectural Hardware & Fittings',
      'Premium Interior Décor, Sculptures, Wall Panels & Customized Furniture Solutions',
    ],
    craftsmanshipHighlights: [
      'Sub-millimeter CNC tolerances (±0.3mm) across extruded profiles',
      'Multi-coat titanium PVD treatment resistant to oxidation & coastal corrosion',
      'Double-laminated acoustic interlayer glass achieving STC 48+ isolation',
      'Laser-welded corner miters invisible to the naked eye',
    ],
    provenanceYears: '18 Years Direct Alliance',
    partnerAteliers: '12 Technological Manufacturing Centers',
  },
  {
    id: 'malaysia',
    anchorId: 'sourcing-malaysia',
    chapter: '03',
    name: 'Malaysia',
    flag: '🇲🇾',
    region: 'Selangor & Penang',
    coordinates: '3.0738° N, 101.5183° E',
    mapCoords: { x: 77.5, y: 56 },
    tagline: 'FSC-Certified Plantation Teak & Vacuum Kiln-Dried Hardwoods',
    description:
      'Southeast Asian tropical hardwood reserves produce some of the most dimensionally stable timbers on earth. We contract directly with FSC-certified plantations, seasoning raw Golden Teak and Balau logs in computerized vacuum kilns to precisely 8–10% moisture content—ensuring zero monsoonal warping in luxury homes.',
    largeImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1600&q=85',
        caption: 'FSC-Certified Old-Growth Plantation Reserves',
      },
      {
        url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
        caption: 'Computerized Vacuum Kiln-Dried Teak Grain',
      },
      {
        url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
        caption: 'Single-Slab Monolithic Hardwood Dining Masterpiece',
      },
    ],
    productsSourced: [
      'Vacuum Kiln-Dried Golden Teak Structural Beams & Decking',
      'Quarter-Sawn Exotic Veneers (Merbau, Balau & Red Meranti)',
      'Marine-Grade Outdoor Architectural Louvers & Pergolas',
      'Solid Monolithic Hardwood Dining Tables (Single Slab)',
      'Hand-Carved Acoustic Ceiling Grilles & Privacy Screens',
    ],
    craftsmanshipHighlights: [
      '100% FSC-certified ethical plantation forestry with full chain of custody',
      'Vacuum drying chamber calibration down to 8–10% internal equilibrium moisture',
      'Naturally high silica & natural oil content for perpetual pest resistance',
      'Continuous wide-plank wood selection avoiding patchwork finger joints',
    ],
    provenanceYears: '21 Years Direct Alliance',
    partnerAteliers: '8 Certified Timber Estates',
  },
  {
    id: 'vietnam',
    anchorId: 'sourcing-vietnam',
    chapter: '04',
    name: 'Vietnam',
    flag: '🇻🇳',
    region: 'Binh Duong & Da Nang',
    coordinates: '11.0168° N, 106.6663° E',
    mapCoords: { x: 79.5, y: 49 },
    tagline: 'Handcrafted Cane, Natural Rattan & Deep Ceramic Glazes',
    description:
      'Vietnam’s multi-generational artisanal craft villages hold irreplaceable heritage knowledge. Our curation teams partner with generational weavers who transform natural split rattan and cane into micro-woven acoustic wall panels, and master ceramicists wood-firing architectural stoneware planters in traditional dragon kilns.',
    largeImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=85',
        caption: 'Generational Craft Villages & Dragon Kiln Enclaves',
      },
      {
        url: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80',
        caption: 'Handwoven Natural Cane & Micro-Rattan Paneling',
      },
      {
        url: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80',
        caption: 'High-Fired Vitrified Architectural Stoneware Planters',
      },
    ],
    productsSourced: [
      'Hand-Woven Natural Rattan & Octagonal Cane Paneling',
      'Wood-Fired Architectural Stoneware Urns & Planters (Up to 1.8m)',
      'Acoustic Woven Grasscloth & Natural Cordage Wallcoverings',
      'Sculptural Indoor-Outdoor Lounge Seating with Weathered Patina',
      'Hand-Hammered Water Hyacinth & Jute Sculptural Baskets',
    ],
    craftsmanshipHighlights: [
      'Multi-generational hand-weaving techniques utilizing untreated wild rattan',
      'High-temperature dragon kiln firing (1,280°C) producing frostproof vitrified stoneware',
      'Deep organic wood-ash and iron-slip reduction glazes with tactile depth',
      'Natural fungal-inhibiting treatments without hazardous chemical biocides',
    ],
    provenanceYears: '14 Years Direct Alliance',
    partnerAteliers: '14 Artisanal Craft Guilds',
  },
  {
    id: 'bali',
    anchorId: 'sourcing-bali',
    chapter: '05',
    name: 'Bali',
    flag: '🇮🇩',
    region: 'Gianyar & Ubud',
    coordinates: '8.5069° S, 115.2625° E',
    mapCoords: { x: 81.5, y: 64 },
    tagline: 'Hand-Carved Stone, Artisanal Furniture & Organic Sculptural Décor',
    description:
      'Bali is celebrated for its rich artistic heritage, natural materials, and generations of skilled craftsmanship. From traditional stone-carving villages to independent artisan workshops, the island offers a distinctive collection of handcrafted furniture, sculptural objects, and organic decorative elements. We work with skilled local artisans to source intricately carved stone sculptures, natural stone furniture, handcrafted wooden pieces, and statement décor inspired by Bali’s tropical landscapes and cultural traditions. Each creation brings together raw textures, organic forms, and authentic craftsmanship, adding a sense of warmth, character, and understated luxury to contemporary spaces.',
    largeImage: '/images/projects/bali1.webp',
    galleryImages: [
      {
        url: '/images/projects/bali1.webp',
        caption: 'Hand-Carved Balinese Stone Sculptures',
      },
      {
        url: '/images/projects/bali2.png',
        caption: 'Bespoke Lounge Chair in a Tropical Courtyard',
      },
      {
        url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
        caption: 'Balinese Stone Craft & Tropical Atelier',
      },
    ],
    productsSourced: [
      'Hand-Carved Natural Stone Sculptures, Statues & Architectural Artifacts',
      'Carved Stone Basins, Bathtubs, Consoles & Statement Furniture',
      'Handcrafted Solid Wood Furniture, Dining Tables & Organic Seating',
      'Artisanal Outdoor Furniture, Natural Rattan & Tropical Lounge Pieces',
      'Sculptural Planters, Decorative Urns, Stone Vases & Handcrafted Accessories',
    ],
    craftsmanshipHighlights: [
      'Single-boulder stone carving preserving the raw natural volcanic exterior skin',
      'Artisanal wet-polishing achieving velvety matte interiors without chemical sealers',
      'Reclaimed ancient teak root salvage supporting zero-deforestation principles',
      'Every organic sculptural piece is inherently one-of-a-kind and serialized',
    ],
    provenanceYears: '16 Years Direct Alliance',
    partnerAteliers: '9 Master Carver Ateliers',
  },
];

// Sourcing Process (The 5 exact steps requested)
export const sourcingProcess = [
  {
    name: 'Discover',
    tagline: 'Choosing the Right Materials',
    desc: 'Translating design intent into precise engineering drawings, tactile moodboards, and material specifications calibrated to client lifestyle and climate.',
    deliverables: ['3D Material Mood Trays', 'Dimensional Tolerances', 'Origin Feasibility Matrix'],
    icon: Compass,
  },
  {
    name: 'Select',
    tagline: 'Visiting Quarries & Workshops',
    desc: 'Our sourcing directors travel to Verona quarries, Brianza workshops, and Balinese stone ateliers to hand-inspect raw blocks and commission custom prototypes.',
    deliverables: ['Quarry Slab Vein Approval', 'Prototype Rub-Count Vetting', 'Direct Factory Booking'],
    icon: Gem,
  },
  {
    name: 'Quality Check',
    tagline: 'Quality Checks Before Shipping',
    desc: 'Conducting non-destructive ultrasound stone testing, timber moisture verification (8–10% EMC), and laser alignment audits before crating at the origin atelier.',
    deliverables: ['Moisture Equilibrium Audit', 'Laser Reveal Calibration', 'Certificate of Provenance'],
    icon: ShieldCheck,
  },
  {
    name: 'Logistics',
    tagline: 'Sealed Climate-Controlled Freight & Customs Clearance',
    desc: 'Delicate veneers and stones travel in moisture-stabilized sea containers with GPS tracking and shock and temperature sensors. Licensed expeditors manage port clearance.',
    deliverables: ['Climate-Sealed Maritime Box', 'GPS Tracking', 'Port Duty Documentation'],
    icon: Truck,
  },
  {
    name: 'Delivery',
    tagline: 'White-Glove Placement & Archival Handover',
    desc: 'Our white-glove logistics squad unpacks, structurally anchors, and cleans every piece in your home, presenting an archival provenance passport for your collection.',
    deliverables: ['Room-of-Choice Installation', 'Microfiber Surface Treatment', 'Archival Warranty Binder'],
    icon: Box,
  },
];

// Stats Bar
export const sourcingStats = [
  { value: '25+', label: 'Years Direct Sourcing', sub: 'Est. 1999' },
  { value: '0%', label: 'Middlemen Markups', sub: 'Direct Quarry & Factory' },
  { value: '100%', label: 'In-Person Vetting', sub: 'Before Crating & Dispatch' },
  { value: '14', label: 'Global Sourcing Hubs', sub: 'Europe & Pan-Asia' },
];
