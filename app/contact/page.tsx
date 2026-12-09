import type { Metadata } from 'next';
import { ContactStudio } from '@/components/contact/ContactStudio';

export const metadata: Metadata = {
  title: 'Share a Story',
  description:
    'Get in touch about portraits, personal milestones, street photography, or a photo story.',
};

export default function ContactPage() {
  return <ContactStudio />;
}
