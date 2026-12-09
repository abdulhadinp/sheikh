export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: 'Claire Moreau',
  title: 'Claire Moreau — Portrait & Documentary Photography',
  description:
    'Portrait and street photography shaped by patient observation, everyday life, and the stories found in small moments.',
  email: 'studio@clairemoreau.photo',
  photographerHeroCutout: '/images/photographer-hero-cutout.png',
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
    kicker: 'Behind the Lens',
    headline: 'Photography is a way of noticing what might pass us by.',
    lead:
      'I am drawn to people, places, and the stories that unfold around us. For me, photography is a way of observing the world and finding meaning in little moments that often go unnoticed.',
    body: [
      'My relationship with photography began at home, through my father. A photojournalist, he photographed for newspapers and documented political and social issues, while also preserving the ordinary moments of family life. Looking through old albums, I still marvel at his love of portraiture and the way he saw people.',
      'During my teenage years, he gave me a film camera for my birthday. That gift planted a seed that later grew while I studied photography as part of my undergraduate journalism studies.',
      'Saturday photowalks in Kathmandu, alongside a community of photographers led by Om Yadav, helped me find the confidence to explore and photograph freely. Those walks remain an important part of my creative life.',
      'I am drawn to portraiture and street photography: personal milestones, weddings, pregnancies, expressions, surroundings, and details often overlooked. I also care about photographic archiving and photo stories that allow images to live beyond a single frame.',
      'I work with modest equipment and believe photography is less about gear than the eye behind the lens. One of my photographs was selected for a UNESCO Nepal photography competition, and I have taken part in workshops and programmes by Photo.Circle Nepal and Nepal Picture Library.',
      'Photography is a personal journey, a form of therapy, and a visual journal. It is also a way of continuing something that began with my father. I hope one day to bring these photographs and stories together in a solo exhibition; until then, I keep walking, observing, and documenting.',
    ],
  },
};
