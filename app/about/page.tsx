import type { Metadata } from 'next';
import { AboutStudio } from '@/components/about/AboutStudio';

export const metadata: Metadata = {
  title: 'Behind the Lens',
  description:
    'The personal story behind a photographer drawn to portraiture, street photography, and the details of everyday life.',
};

export default function AboutPage() {
  return <AboutStudio />;
}
