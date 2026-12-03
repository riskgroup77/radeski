import { Presentation } from 'lucide-react';
import type { Locale } from '../types';
import InstitutionalSectionPage from './InstitutionalSectionPage';

interface ConferencePageProps {
  locale: Locale;
}

export default function ConferencePage({ locale }: ConferencePageProps) {
  return (
    <InstitutionalSectionPage
      locale={locale}
      sectionId="konferensiya"
      icon={<Presentation className="h-8 w-8 text-brand-gold" strokeWidth={1.75} />}
    />
  );
}
