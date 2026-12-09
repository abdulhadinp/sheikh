import type { Metadata } from 'next';
import { PortraitsArchive } from '@/components/portraits/PortraitsArchive';

export const metadata: Metadata = {
  title: 'Portraits Archive',
  description:
    'Explore editorial, studio, natural light, and monochrome portrait commissions with full camera EXIF telemetry.',
};

export default function PortraitsPage() {
  return <PortraitsArchive />;
}
