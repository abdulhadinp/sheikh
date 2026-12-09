import type { Metadata } from 'next';
import { PortraitsArchive } from '@/components/portraits/PortraitsArchive';

export const metadata: Metadata = {
  title: 'Photography Archive',
  description:
    'Explore portraits, street photographs, and visual stories shaped by everyday life.',
};

export default function PortraitsPage() {
  return <PortraitsArchive />;
}
