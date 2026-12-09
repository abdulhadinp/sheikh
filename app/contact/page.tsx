import type { Metadata } from 'next';
import { ContactStudio } from '@/components/contact/ContactStudio';

export const metadata: Metadata = {
  title: 'Contact & Booking',
  description:
    'Book a portrait, editorial, or commercial photography session with Claire Moreau in Paris or New York.',
};

export default function ContactPage() {
  return <ContactStudio />;
}
