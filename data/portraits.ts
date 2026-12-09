export type PortraitCategory =
  | 'All'
  | 'Editorial'
  | 'Studio'
  | 'Natural Light'
  | 'Monochrome';

export type VisualTreatment = 'original' | 'silver-edition' | 'warm-plate';

export interface ExifMetadata {
  camera: string;
  lens: string;
  aperture: string;
  iso: string;
  shutter: string;
  focalLength: string;
}

export interface PortraitItem {
  id: string;
  index: string;
  title: string;
  subject: string;
  category: Exclude<PortraitCategory, 'All'>;
  year: string;
  location: string;
  imageUrl: string;
  treatment: VisualTreatment;
  aspectClass: string;
  accentTint: string;
  story: string;
  client: string;
  exif: ExifMetadata;
}

export const PORTRAIT_CATEGORIES: PortraitCategory[] = [
  'All',
  'Editorial',
  'Studio',
  'Natural Light',
  'Monochrome',
];

export const portraits: PortraitItem[] = [
  {
    id: 'caustic-silk-01',
    index: '01',
    title: 'Caustic Study in Ivory Silk',
    subject: 'Naomi K.',
    category: 'Editorial',
    year: '2026',
    location: 'Le Marais Loft, Paris',
    imageUrl: '/images/editorial-silk.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#E8DFD5',
    client: 'Vogue France · Autumn Supplement',
    story:
      'Captured at 10:15 AM as high-angle winter sun passed through a hand-beveled optical crown-glass prism suspended two meters from the subject, tracing delicate spectral ribbons across sculpted raw silk.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 90mm f/2.5V',
      aperture: 'f/2.8',
      iso: 'ISO 64',
      shutter: '1/320s',
      focalLength: '90mm',
    },
  },
  {
    id: 'obsidian-profile-02',
    index: '02',
    title: 'Obsidian Rim Profile',
    subject: 'Amara D.',
    category: 'Studio',
    year: '2026',
    location: 'Studio 04, Pantin',
    imageUrl: '/images/studio-obsidian.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[4/5]',
    accentTint: '#C8D0D8',
    client: 'Lemaire · Sculptural Knits',
    story:
      'A study in negative space and precision rim illumination. A single strip softbox behind the profile carves a razor-thin specular edge along fine merino wool against hand-troweled mineral plaster.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 80mm f/1.9',
      aperture: 'f/4.0',
      iso: 'ISO 64',
      shutter: '1/250s',
      focalLength: '80mm',
    },
  },
  {
    id: 'parisian-linen-03',
    index: '03',
    title: 'Late Afternoon on Rue de Turenne',
    subject: 'Camille L.',
    category: 'Natural Light',
    year: '2025',
    location: '3rd Arrondissement, Paris',
    imageUrl: '/images/natural-golden.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#EAD8C3',
    client: 'Kinfolk Monograph Issue',
    story:
      'Photographed entirely with ambient fourth-floor window light diffused through unbleached linen curtains during the final twenty minutes of October golden hour.',
    exif: {
      camera: 'Leica SL3',
      lens: 'Summilux-M 50mm f/1.4 ASPH',
      aperture: 'f/1.8',
      iso: 'ISO 200',
      shutter: '1/500s',
      focalLength: '50mm',
    },
  },
  {
    id: 'silver-chiaroscuro-04',
    index: '04',
    title: 'Silver Gelatin Study IV',
    subject: 'Maren S.',
    category: 'Monochrome',
    year: '2026',
    location: 'Stockholm Residency',
    imageUrl: '/images/monochrome-silver.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#D2D4D9',
    client: 'Fotografiska Permanent Collection',
    story:
      'Shot on a dedicated monochrome sensor without a Bayer filter to preserve micro-contrast across deep shadow roll-off, then proofed on fiber-based baryta paper.',
    exif: {
      camera: 'Leica M11 Monochrom',
      lens: 'APO-Summicron 50mm f/2',
      aperture: 'f/2.0',
      iso: 'ISO 400',
      shutter: '1/160s',
      focalLength: '50mm',
    },
  },
  {
    id: 'crystal-refraction-05',
    index: '05',
    title: 'Serene Prism Refraction',
    subject: 'Freja V.',
    category: 'Editorial',
    year: '2026',
    location: 'SoHo Daylight Loft, New York',
    imageUrl: '/images/editorial-prism.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#D4E4F0',
    client: 'Maison Solis · Lumière Campaign',
    story:
      'An in-camera optical split-frame achieved by positioning a custom 14-centimeter leaded crystal monolith inches from the front element, bending ice-blue daylight without digital compositing.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 55mm f/2.5V',
      aperture: 'f/3.2',
      iso: 'ISO 100',
      shutter: '1/400s',
      focalLength: '55mm',
    },
  },
  {
    id: 'atelier-skylight-06',
    index: '06',
    title: 'North Skylight Self-Portrait',
    subject: 'Claire Moreau',
    category: 'Natural Light',
    year: '2026',
    location: 'Rue de Turenne Studio, Paris',
    imageUrl: '/images/photographer-atelier.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[4/5]',
    accentTint: '#E5DDD2',
    client: 'Aperture · Studio Visits Series',
    story:
      'Documented beneath the angled skylight of the Paris loft before a morning printing session, surrounded by raw Belgian backdrop linen and reference monographs.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 38mm f/2.5V',
      aperture: 'f/2.8',
      iso: 'ISO 125',
      shutter: '1/200s',
      focalLength: '38mm',
    },
  },
  {
    id: 'obsidian-silver-07',
    index: '07',
    title: 'Profile in Graphite & Silver',
    subject: 'Amara D. (Darkroom Plate)',
    category: 'Monochrome',
    year: '2026',
    location: 'Pantin Darkroom, Paris',
    imageUrl: '/images/studio-obsidian.jpg',
    treatment: 'silver-edition',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#C9CDD4',
    client: 'Alabaster & Shadow Monograph',
    story:
      'The monochrome darkroom plate from the Pantin sitting. Stripping away chromatic warmth isolates the pure geometric tension between the rim-lit silhouette and soft matte backdrop.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 80mm f/1.9',
      aperture: 'f/4.0',
      iso: 'ISO 64',
      shutter: '1/250s',
      focalLength: '80mm',
    },
  },
  {
    id: 'silk-warm-plate-08',
    index: '08',
    title: 'Alabaster Coat Contact Plate',
    subject: 'Naomi K. (Studio Plate)',
    category: 'Studio',
    year: '2026',
    location: 'Le Marais Loft, Paris',
    imageUrl: '/images/editorial-silk.jpg',
    treatment: 'warm-plate',
    aspectClass: 'aspect-[4/5]',
    accentTint: '#E9DFD3',
    client: 'The Row · Archival Study',
    story:
      'An alternate studio contact proof printed with warm selenium-toned highlights to accentuate the architectural pleating of the ivory silk drapery.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 90mm f/2.5V',
      aperture: 'f/3.5',
      iso: 'ISO 64',
      shutter: '1/250s',
      focalLength: '90mm',
    },
  },
];

/**
 * Returns an 8-card carousel deck for the 3D ring.
 * When a specific category is selected, fills the 8 glass frames cleanly
 * by cycling the filtered category portraits so the 360° ring remains balanced.
 */
export function getCarouselPortraits(category: PortraitCategory): PortraitItem[] {
  if (category === 'All') {
    return portraits;
  }
  const filtered = portraits.filter((item) => item.category === category);
  if (filtered.length === 0) return portraits;

  const ring: PortraitItem[] = [];
  for (let i = 0; i < 8; i++) {
    ring.push(filtered[i % filtered.length]);
  }
  return ring;
}
