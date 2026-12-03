import { BookOpen } from 'lucide-react';
import type { Locale } from '../types';
import InstitutionalSectionPage from './InstitutionalSectionPage';

interface JournalPageProps {
  locale: Locale;
}

export default function JournalPage({ locale }: JournalPageProps) {
  return (
    <InstitutionalSectionPage
      locale={locale}
      sectionId="journal"
      icon={<BookOpen className="h-8 w-8 text-brand-gold" strokeWidth={1.75} />}
    />
  );
}
