export interface NavItem {
  label: string;
  href: string;
}

export interface GearItem {
  category: string;
  model: string;
  spec: string;
  notes: string;
}

export interface ExhibitionItem {
  year: string;
  title: string;
  venue: string;
  city: string;
  type: 'Exhibition' | 'Publication' | 'Award';
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export interface SessionPackage {
  id: 'portrait' | 'editorial' | 'commercial';
  name: string;
  subtitle: string;
  basePrice: number;
  duration: string;
  deliverables: string;
  turnaround: string;
  highlights: string[];
}

export const siteConfig = {
  brandName: 'Claire Moreau',
  title: 'Claire Moreau — Portrait & Editorial Photography',
  description:
    'Paris and New York portrait photographer crafting luminous, optical studies across fashion editorial, studio portraiture, and silver-gelatin monochrome.',
  email: 'studio@clairemoreau.photo',
  studioLocation: 'Rue de Turenne, Le Marais · Paris',
  secondaryBase: 'SoHo Daylight Loft · New York',
  availability: 'Booking Q1 & Q2 2027 Commissions',
  responseTime: 'Replies within 24 business hours',
  photographerPortrait: '/images/photographer-atelier.jpg',
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Portraits', href: '/portraits' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] as NavItem[],
  socialLinks: [
    { label: 'Instagram', handle: '@clairemoreau.studio', href: 'https://instagram.com' },
    { label: 'Behance', handle: 'clairemoreau', href: 'https://behance.net' },
    { label: 'Arena', handle: 'optical-archive', href: 'https://are.na' },
  ],
  philosophy: {
    kicker: 'Artistic Approach',
    headline: 'Light bends honesty before it bends glass.',
    lead: 'Every portrait begins with stillness. By shaping daylight through hand-cut optical prisms, unbleached linen, and medium-format glass, each frame captures presence without ornament.',
    body: [
      'Working between a north-facing loft in Le Marais and location shoots across Europe and New York, Claire Moreau treats portraiture as an architectural dialogue between subject, atmosphere, and lens physics.',
      'Whether photographing a solo monograph sitting or a 16-page seasonal fashion story, the process stays deliberately tactile—minimal crews, unhurried pacing, and museum-grade archival color discipline.',
    ],
  },
  gearKit: [
    {
      category: 'Medium Format Body',
      model: 'Hasselblad X2D 100C',
      spec: '100MP BSI CMOS · 16-bit Color',
      notes: 'Primary studio and editorial system for nuanced tonal transitions.',
    },
    {
      category: 'Rangefinder System',
      model: 'Leica M11 Monochrom',
      spec: '60MP Dedicated B&W Sensor',
      notes: 'Reserved for silver-gelatin darkroom studies and natural light portraits.',
    },
    {
      category: 'Portrait Optics',
      model: 'XCD 90mm f/2.5V & Summilux 50mm f/1.4',
      spec: 'Leaf Shutter · Optical Glass',
      notes: 'Paired with custom ground BK7 crystal prisms for subtle refraction.',
    },
    {
      category: 'Lighting & Modifiers',
      model: 'Profoto Pro-11 & Broncolor Para 177',
      spec: 'Daylight Balanced 5600K',
      notes: 'Sculptural specular wrap balanced with unbleached Belgian linen scrims.',
    },
  ] as GearItem[],
  exhibitions: [
    {
      year: '2026',
      title: 'Refractions of Stillness',
      venue: 'Maison Européenne de la Photographie',
      city: 'Paris',
      type: 'Exhibition',
    },
    {
      year: '2025',
      title: 'Alabaster & Shadow: Monograph Vol. II',
      venue: 'Mack Books',
      city: 'London',
      type: 'Publication',
    },
    {
      year: '2025',
      title: 'New Light in Contemporary Portraiture',
      venue: 'Aperture Foundation',
      city: 'New York',
      type: 'Publication',
    },
    {
      year: '2024',
      title: 'Glass Form & Human Figure',
      venue: 'Fotografiska',
      city: 'Stockholm',
      type: 'Exhibition',
    },
    {
      year: '2023',
      title: 'Grand Prix Portrait Distinction',
      venue: 'Festival Hyères',
      city: 'Hyères',
      type: 'Award',
    },
  ] as ExhibitionItem[],
  clients: [
    'Maison Margiela',
    'Vogue France',
    'Aesop',
    'Wallpaper*',
    'The Row',
    'Kinfolk',
    'Diptyque',
    'Lemaire',
  ],
  testimonials: [
    {
      quote:
        'Claire transformed our autumn fragrance campaign from a standard studio brief into an optical study that lifted editorial press placements by 60% across European print issues.',
      author: 'Hélène Vasseur',
      role: 'Global Creative Director',
      organization: 'Maison Solis Paris',
    },
    {
      quote:
        'Few portraitists create this level of calm on set. We moved from rigid lookbook frames to an intimate monograph series completed a full day ahead of schedule.',
      author: 'Jonas Lindholm',
      role: 'Visual Editor',
      organization: 'Nordic Architectural Review',
    },
  ] as TestimonialItem[],
  packages: [
    {
      id: 'portrait',
      name: 'Signature Portrait',
      subtitle: 'Individual, artist, or founder monograph sitting',
      basePrice: 1850,
      duration: 'Half-day · 3 hours',
      deliverables: '18 master retouched stills + archival print proofs',
      turnaround: '7 business days',
      highlights: [
        'Pre-shoot creative moodboard and wardrobe guidance',
        'Daylight loft studio or private on-location session',
        '16-bit medium-format capture with live tethered review',
      ],
    },
    {
      id: 'editorial',
      name: 'Editorial Commission',
      subtitle: 'Fashion stories, magazine covers, and talent features',
      basePrice: 4200,
      duration: 'Full-day · 8 hours',
      deliverables: '40 color-graded selects + print & digital licensing',
      turnaround: '10 business days',
      highlights: [
        'Custom optical prism and lighting direction',
        'Dedicated digital tech and lighting assistant included',
        'Global editorial print and press usage rights',
      ],
    },
    {
      id: 'commercial',
      name: 'Commercial Campaign',
      subtitle: 'Luxury beauty, fragrance, and brand identity launches',
      basePrice: 8900,
      duration: '2-day production',
      deliverables: '65 hero campaign assets + bespoke motion stills',
      turnaround: '14 business days',
      highlights: [
        'Full creative treatment, casting notes, and set direction',
        'Multi-format crops for OOH, print, and flagship digital',
        'Comprehensive multi-year commercial buyout options',
      ],
    },
  ] as SessionPackage[],
  addOns: [
    { id: 'analog', label: 'Medium-Format 120 Film Roll Add-On (4 Rolls)', price: 480 },
    { id: 'rush', label: '48-Hour Priority Color Grade & Delivery', price: 650 },
    { id: 'prints', label: 'Signed Archival Silver-Gelatin Print Box (5 Prints)', price: 920 },
  ],
};
