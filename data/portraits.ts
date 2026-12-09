export type PortraitCategory =
  | 'All'
  | 'Editorial'
  | 'Studio'
  | 'Natural Light'
  | 'Monochrome';

export type VisualTreatment = 'original' | 'silver-edition' | 'warm-plate';

export interface PortraitItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<PortraitCategory, 'All'>;
  imageUrl: string;
  treatment: VisualTreatment;
  aspectClass: string;
  accentTint: string;
  story: string;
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
    id: 'portrait-study-01',
    index: '01',
    title: 'A Portrait in Soft Light',
    category: 'Editorial',
    imageUrl: '/images/editorial-silk.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#E8DFD5',
    story:
      'A portrait is an invitation to pause and meet someone as they are.',
  },
  {
    id: 'portrait-study-02',
    index: '02',
    title: 'A Quiet Profile',
    category: 'Studio',
    imageUrl: '/images/studio-obsidian.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[4/5]',
    accentTint: '#C8D0D8',
    story:
      'Expressions and small gestures can say what words leave out.',
  },
  {
    id: 'portrait-study-03',
    index: '03',
    title: 'An Afternoon Portrait',
    category: 'Natural Light',
    imageUrl: '/images/natural-golden.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#EAD8C3',
    story:
      'The atmosphere around a person becomes part of the portrait.',
  },
  {
    id: 'portrait-study-04',
    index: '04',
    title: 'A Study in Monochrome',
    category: 'Monochrome',
    imageUrl: '/images/monochrome-silver.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#D2D4D9',
    story:
      'In monochrome, light and shadow bring attention to expression.',
  },
  {
    id: 'portrait-study-05',
    index: '05',
    title: 'Light Across a Face',
    category: 'Editorial',
    imageUrl: '/images/editorial-prism.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#D4E4F0',
    story:
      'A moment in natural light, held in its own quiet rhythm.',
  },
  {
    id: 'portrait-study-06',
    index: '06',
    title: 'A Self-Portrait',
    category: 'Natural Light',
    imageUrl: '/images/photographer-atelier.jpg',
    treatment: 'original',
    aspectClass: 'aspect-[4/5]',
    accentTint: '#E5DDD2',
    story:
      'A self-portrait can become a visual note from one day to the next.',
  },
  {
    id: 'portrait-study-07',
    index: '07',
    title: 'A Profile in Shadow',
    category: 'Monochrome',
    imageUrl: '/images/studio-obsidian.jpg',
    treatment: 'silver-edition',
    aspectClass: 'aspect-[3/4]',
    accentTint: '#C9CDD4',
    story:
      'Removing color leaves room to notice shape, texture, and presence.',
  },
  {
    id: 'portrait-study-08',
    index: '08',
    title: 'An Everyday Detail',
    category: 'Studio',
    imageUrl: '/images/editorial-silk.jpg',
    treatment: 'warm-plate',
    aspectClass: 'aspect-[4/5]',
    accentTint: '#E9DFD3',
    story:
      'An everyday detail can hold the feeling of a much larger story.',
  },
];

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
