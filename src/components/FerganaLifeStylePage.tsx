import { Sparkles } from 'lucide-react';
import type { Locale } from '../types';
import InstitutionalSectionPage from './InstitutionalSectionPage';

interface FerganaLifeStylePageProps {
  locale: Locale;
}

export default function FerganaLifeStylePage({ locale }: FerganaLifeStylePageProps) {
  return (
    <InstitutionalSectionPage
      locale={locale}
      sectionId="fergana-life-style"
      icon={<Sparkles className="h-8 w-8 text-brand-gold" strokeWidth={1.75} />}
    />
  );
}
