import type { Metadata } from 'next';
import { AboutStudio } from '@/components/about/AboutStudio';

export const metadata: Metadata = {
  title: 'About & Studio',
  description:
    'Artistic philosophy, medium-format optical kit, exhibitions, and client collaborations of portrait photographer Claire Moreau.',
};

export default function AboutPage() {
  return <AboutStudio />;
}
