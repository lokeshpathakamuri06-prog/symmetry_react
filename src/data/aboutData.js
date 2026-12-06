import { 
  Building2, 
  ShieldCheck, 
  Globe2, 
  Cpu, 
  Clock, 
  Award,
  Gem
} from 'lucide-react';

// Official Company Details
export const companyDetails = {
  name: 'Symmetry Interiors & Building Solutions Private Limited',
  overview: 'Symmetry Interiors & Building Solutions Private Limited is an interior design and furniture solutions company with over 25 years of sourcing expertise. We create elegant, functional, and timeless spaces through global sourcing, thoughtful design, premium materials, and professional execution. From homes and offices to hotels, hospitals, clubs, and commercial spaces, we provide complete interior solutions from concept to completion.',
  officeAddress: 'Ground Floor, Surekha Chambers, Dharam Karan Road, Ameerpet, Hyderabad, Telangana – 500016',
  registeredOffice: 'Plot No. 65, Seva Mandal Shantiniketan Colony, M. Hills, Secunderabad, Hyderabad, Telangana – 500026, India.',
  cin: 'CIN: U51909TG2017PTC115299',
  heroTagline: 'Where Vision Meets Timeless Design',
  heroSub: 'Global sourcing, bespoke interiors, and end-to-end execution for spaces that inspire and endure.',
  brandMessageTitle: 'Your Space. Our Expertise.',
  brandMessageSub: 'From globally sourced furniture to complete interior execution, we create spaces designed around your vision.',
  brandMessagePillars: '25+ Years of Expertise | Global Sourcing | Bespoke Interiors | End-to-End Execution'
};

// Hero Stats
export const heroStats = [
  { value: '25+', label: 'Years of Expertise', sub: 'Proven Industry Legacy' },
  { value: 'Global', label: 'Sourcing Destinations', sub: 'Italy, Asia & Beyond' },
  { value: 'End-to-End', label: 'Turnkey Solutions', sub: 'Concept to Installation' },
  { value: 'Bespoke', label: 'Design & Craftsmanship', sub: 'Tailored to Each Client' },
];

// 3. Legacy & Experience Visual Timeline
export const timelineMilestones = [
  {
    year: '2006',
    phase: 'Furniture Sourcing',
    title: 'The Founding of Cache',
    subtitle: 'A New Chapter in Furniture Sourcing',
    desc: "Founded by Ranbir Singh Gandhi, Cache began its journey with an international furniture sourcing office in China, alongside a factory and warehouse in Moula Ali, Hyderabad. The company also established Cache Furniture, featuring one of Hyderabad's largest furniture showrooms at the time — a landmark 1 lakh sq. ft. store in Secunderabad, beside Manju Theatre. This laid the foundation for a growing furniture sourcing, retail and supply network.",
    image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1000&q=80',
    metric: '1 lakh sq. ft. Secunderabad showroom',
    location: 'China · Moula Ali · Secunderabad',
  },
  {
    year: '2010',
    phase: 'Portfolio Expansion',
    title: 'Beyond Furniture',
    subtitle: 'Expanding Our Horizons',
    desc: 'Building on its foundation in furniture sourcing, the company expanded into electronics and home appliances, broadening its product portfolio to serve evolving lifestyle and furnishing needs. This marked an important step towards becoming a more comprehensive home solutions provider.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    metric: 'Furniture · Electronics · Home Appliances',
    location: 'Home solutions',
  },
  {
    year: '2011',
    phase: 'Regional Expansion',
    title: 'From One Market to 50+ Cities',
    subtitle: 'A Growing Network Across Cities',
    desc: "With a vision to bring quality furniture and home solutions closer to customers, the company expanded its retail and franchise presence across Kurnool, Nandyal, Vijayawada, Visakhapatnam and Bengaluru, reaching over 50 cities across the then undivided Andhra Pradesh and beyond. This expansion marked a significant milestone in building a wider retail network and strengthening the brand's regional presence.",
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    metric: '50+ cities',
    location: 'Andhra Pradesh · Bengaluru',
  },
  {
    year: '2014',
    phase: 'International Sourcing',
    title: 'Introducing China Furniture Sourcing Tours',
    subtitle: 'Bringing Global Furniture Markets Closer to Our Clients',
    desc: 'Taking our sourcing expertise a step further, we began organising curated trips to China, inviting clients to experience international furniture markets firsthand. These visits allowed clients to explore extensive collections, discover new designs, select furniture personally and connect directly with manufacturers, making the sourcing journey more transparent, interactive and personalised.',
    image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1000&q=80',
    metric: 'Curated client sourcing tours',
    location: 'China',
  },
  {
    year: '2016',
    phase: 'Large-Scale Projects',
    title: 'Expanding Into Large-Scale Projects',
    subtitle: 'Bringing Global Furniture Expertise to Landmark Developments',
    desc: 'Marking a significant step beyond retail, we undertook furniture sourcing and execution for prestigious projects including Vasavi, Vishwasamudra and CMK Convention. These projects strengthened our capabilities in large-scale furniture procurement, project coordination and execution, expanding our presence in the commercial and hospitality sectors.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    metric: 'Vasavi · Vishwasamudra · CMK Convention',
    location: 'Commercial · Hospitality',
  },
  {
    year: '2017',
    phase: 'Company Launch',
    title: 'The Birth of Symmetry Interiors & Building Solutions',
    subtitle: 'From Furniture Sourcing to Complete Interior Solutions',
    desc: 'Building on years of sourcing and project experience, we launched Symmetry Interiors & Building Solutions in 2017, expanding into end-to-end interior design, planning, turnkey execution, bespoke furniture, and residential, hospitality, commercial and institutional projects. This marked our evolution into a comprehensive interior solutions company.',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
    metric: 'End-to-end interior solutions',
    location: 'Residential · Hospitality · Commercial · Institutional',
  },
  {
    year: '2020',
    phase: 'Healthcare Response',
    title: 'Stepping Up During the Pandemic',
    subtitle: 'Supporting Healthcare When It Mattered Most',
    desc: 'During COVID-19, we diversified our manufacturing efforts to produce masks, medical supplies and essential support systems, serving MedPlus and global businesses. This marked our commitment to adapting our capabilities to meet critical needs during challenging times.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    metric: 'Masks · Medical supplies · Support systems',
    location: 'MedPlus · Global businesses',
  },
  {
    year: '2023',
    phase: 'Execution Growth',
    title: 'Turning Renders Into Reality',
    subtitle: 'One Project at a Time',
    desc: '2023 marked a significant growth phase, with 20+ interior execution projects across hospitality, residential and commercial spaces. Key projects included Courtyard Marriott, Ginger Hotels, a spiritual stay in Tirupati, CMR, and farm villas, further strengthening our end-to-end execution capabilities.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    metric: '20+ interior execution projects',
    location: 'Hospitality · Residential · Commercial',
  },
];

// 4. 25+ Years of Global Sourcing Hubs
export const sourcingHubs = [
  {
    id: 'italy',
    country: 'Italy',
    city: 'Verona & Milan',
    flag: '🇮🇹',
    tag: 'Haute Marble & Tailored Leathers',
    desc: 'Quarter-century direct relationships with family-owned Carrara quarries and Brianza leather ateliers. Every block is hand-selected at the vein face before extraction.',
    materials: ['Roman Travertine', 'Calacatta Borghini', 'Full-Grain Saddle Hide', 'Murano Crystal'],
    experienceYears: '25 Years Direct',
    image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'china',
    country: 'China',
    city: 'Foshan & Shenzhen',
    flag: '🇨🇳',
    tag: '5-Axis CNC & Architectural Bronzes',
    desc: 'Direct tie-ups with leading aerospace-grade precision metal fabricators and curved architectural glass facilities, engineered to sub-millimeter tolerances.',
    materials: ['Anodized Architectural Bronzes', 'Curved Acoustic Glazing', 'Titanium PVD Finishes', 'Concealed Pivots'],
    experienceYears: '18 Years Direct',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'malaysia',
    country: 'Malaysia',
    city: 'Selangor & Penang',
    flag: '🇲🇾',
    tag: 'FSC-Certified Tropical Hardwoods',
    desc: 'Sustainable plantation teak and vacuum kiln-dried balau wood seasoned to withstand diverse climatic shifts without contraction or micro-fracturing.',
    materials: ['Kiln-Dried Golden Teak', 'Marine-Grade Joinery', 'Balau Structural Beams', 'Quarter-Sawn Veneers'],
    experienceYears: '21 Years Direct',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bali',
    country: 'Indonesia',
    city: 'Gianyar & Ubud',
    flag: '🇮🇩',
    tag: 'Monolithic Volcanic Stone & Reclaimed Roots',
    desc: 'Generational stonecutters carving volcanic basalt and sculptural teak root furnishings that bring raw, tactile soul to modern minimalist residences.',
    materials: ['Monolithic Basalt Sinks', 'Reclaimed Root Tables', 'Hand-Chiseled Andesite', 'Organic Lime Plaster'],
    experienceYears: '16 Years Direct',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'vietnam',
    country: 'Vietnam',
    city: 'Binh Duong & Da Nang',
    flag: '🇻🇳',
    tag: 'Artisanal Canework & Architectural Stoneware',
    desc: 'Heritage craft guilds producing micro-woven natural rattan panels, bespoke acoustic wall screens, and wood-fired high-temperature ceramic vessels.',
    materials: ['Tight Weave Natural Rattan', 'Acoustic Woven Screens', 'High-Fired Ceramic Urns', 'Water Hyacinth Weaves'],
    experienceYears: '14 Years Direct',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
  },
];

// Sourcing Guarantees
export const sourcingGuarantees = [
  {
    title: 'Zero Broker Markups',
    desc: 'Direct factory and quarry billing eliminates intermediary markups of 35-50%, channeling every rupee into premium material substance.',
    icon: ShieldCheck,
  },
  {
    title: 'Checked in Person at the Workshop',
    desc: 'Our sourcing directors inspect every stone slab at the cutting wire and every timber log at the kiln before crating.',
    icon: Gem,
  },
  {
    title: 'Climate-Controlled Transit',
    desc: 'From port of origin to our Hyderabad fabrication unit, delicate veneers and stones travel in moisture-calibrated sea containers.',
    icon: Globe2,
  },
];

// 5 & 6. Mission & Vision Data
export const missionData = {
  eyebrow: 'Our Purpose & Commitment',
  title: 'Our Mission',
  lead: 'To create functional, beautifully furnished spaces that combine quality, craftsmanship, and timeless design while delivering a seamless experience for every client.',
  statement:
    'Symmetry Interiors combines international sourcing, thoughtful planning, quality materials, and skilled craftsmanship to create distinctive interiors across residential, hospitality, commercial, healthcare, and institutional projects.',
  pillars: [
    {
      title: 'Global Quality & Sourcing',
      desc: 'Delivering furniture and materials sourced from leading design destinations with uncompromised craftsmanship.',
    },
    {
      title: 'Bespoke Design',
      desc: 'Solutions tailored precisely to each client’s vision, functional requirements, and lifestyle.',
    },
    {
      title: 'End-to-End Solutions',
      desc: 'One single partner from initial concept, design, and sourcing to final execution and styling.',
    },
  ],
};

export const visionData = {
  eyebrow: 'The Horizon Ahead',
  title: 'Our Vision',
  lead: 'To be a trusted name in interior design and furniture solutions by combining global design, innovative thinking, and exceptional craftsmanship.',
  statement:
    'We create spaces designed around your vision — from globally sourced furniture to complete interior execution for residential, commercial, hospitality, healthcare, and institutional environments.',
  commitments: [
    {
      label: 'Proven Expertise',
      value: '25+ Years Experience',
    },
    {
      label: 'Sourcing Hubs',
      value: 'Global Design Destinations',
    },
    {
      label: 'Turnkey Delivery',
      value: 'Concept to Completion',
    },
  ],
};

// 7. Design Philosophy (The 6 Pillars of Symmetry)
export const designPhilosophy = [
  {
    num: '01',
    roman: 'I',
    title: 'Silence Over Noise',
    subtitle: 'Acoustic Serenity & Visual Restraint',
    desc: 'True luxury does not clamor for attention. We cultivate serene spaces where natural light, balanced proportions, and concealed acoustic treatments allow the mind to decompress.',
    materials: 'Fluted Acoustic Felt, Honed Travertine, Recessed Linear Reveals',
  },
  {
    num: '02',
    roman: 'II',
    title: 'Authentic Materiality',
    subtitle: 'Zero Synthetic Pretenses',
    desc: 'We strictly reject printed laminates, faux marbles, and synthetic wood substitutes. Every touchpoint utilizes raw Roman travertine, solid European hardwoods, and full-grain natural leather.',
    materials: 'Open-Pore Travertine, Smoked White Oak, Solid Cast Bronze',
  },
  {
    num: '03',
    roman: 'III',
    title: 'Millimeter Tolerances',
    subtitle: 'Carpentry Made with Machine Precision',
    desc: 'Mastery lies in the reveals. Our German 5-axis CNC machining, laser alignment, and hand-tuned fittings achieve continuous grain runs and tolerances within 0.5mm.',
    materials: 'German Laser Edgebanding, Concealed Magnetic Closures, 0.5mm Shadowlines',
  },
  {
    num: '04',
    roman: 'IV',
    title: 'Tectonic Harmony',
    subtitle: 'The Dialogue of Mass and Light',
    desc: 'Balancing monolithic anchor volumes—such as 12-foot hand-chiseled stone kitchen islands—with weightless floating cabinetry and gossamer daylight illumination.',
    materials: 'Cantilevered Volcanic Slabs, Low-Iron Fluted Glass, Warm 2700K Glow',
  },
  {
    num: '05',
    roman: 'V',
    title: 'Humanized Ergonomics',
    subtitle: 'Spaces Tailored to Human Rituals',
    desc: 'Architecture must embrace the bodies inhabiting it. Every countertop radius, handle grip, and bench contour is calibrated for intuitive, comforting tactile interaction.',
    materials: 'Bullnose Stone Edge Profiles, Saddle-Stitched Handrails, Soft-Action Drawers',
  },
  {
    num: '06',
    roman: 'VI',
    title: 'Enduring Continuity',
    subtitle: 'Surfaces That Age With Dignity',
    desc: 'Rather than degrading, our spaces develop a rich, storied patina over time. Unlacquered brass matures, full-grain leather softens, and natural timber deepens in tonal warmth.',
    materials: 'Living Brass Finishes, Vegetable-Tanned Hides, Wax-Finished Timbers',
  },
];

// 8. Team Data
export const whyChoosePillars = [
  {
    number: '01',
    title: '25+ Years of Expertise',
    desc: 'Proven experience in sourcing, interiors, and turnkey execution with over two decades of industry leadership.',
    icon: Building2,
    stat: '25+ Years',
  },
  {
    number: '02',
    title: 'Global Sourcing',
    desc: 'Furniture and materials sourced directly from leading design destinations across Italy, China, Malaysia, and Bali.',
    icon: Globe2,
    stat: 'Global Hubs',
  },
  {
    number: '03',
    title: 'End-to-End Solutions',
    desc: 'One trusted partner from concept to final installation, ensuring smooth coordination and zero friction.',
    icon: ShieldCheck,
    stat: 'Turnkey Partner',
  },
  {
    number: '04',
    title: 'Bespoke Design',
    desc: 'Solutions tailored precisely to each client’s unique vision, functional requirements, and space.',
    icon: Cpu,
    stat: '100% Tailored',
  },
  {
    number: '05',
    title: 'Quality Craftsmanship',
    desc: 'Premium materials, refined finishes, and careful execution engineered for enduring permanence.',
    icon: Award,
    stat: 'Premium Quality',
  },
  {
    number: '06',
    title: 'Diverse Experience',
    desc: 'Proven expertise spanning residential, hospitality, commercial, healthcare, and institutional projects.',
    icon: Clock,
    stat: 'All Sectors',
  },
];

export const comparisonData = [
  {
    feature: 'Execution Model',
    traditional: 'Multiple fragmented subcontractors with conflicting schedules and finger-pointing',
    symmetry: 'Fully unified turnkey team with single-point engineering director accountability',
  },
  {
    feature: 'Material Sourcing',
    traditional: 'Bought from regional retail dealers with 30-50% markups and unknown provenance',
    symmetry: 'Direct quarry and atelier allocations in Italy, China, Malaysia with origin passports',
  },
  {
    feature: 'Fabrication Precision',
    traditional: 'Hand-sawed on dusty site floors with visible misalignments and 3-5mm gaps',
    symmetry: '25,000 sq.ft. cleanroom facility with German 5-axis CNC routers & 0.5mm tolerances',
  },
  {
    feature: 'Warranty & Support',
    traditional: 'Contractors vanish after final payment; zero after-sales maintenance support',
    symmetry: 'Formal 10-Year structural warranty + dedicated annual preventative maintenance team',
  },
];
