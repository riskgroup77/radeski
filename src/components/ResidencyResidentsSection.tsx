import { Briefcase, ChevronDown, GraduationCap, Languages, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Locale } from '../types';
import {
  RESIDENCY_RESIDENTS,
  RESIDENTS_TEXT as T,
  residentYear,
  type ResidentTimelineItem,
} from '../data/residencyResidents';

function Timeline({
  icon,
  title,
  items,
  locale,
}: {
  icon: ReactNode;
  title: string;
  items: ResidentTimelineItem[];
  locale: Locale;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-dark-navy">
        {icon}
        {title}
      </p>
      <ul className="space-y-2 border-l border-brand-gold/30 pl-3">
        {items.map((item) => (
          <li key={item.period + item.text.uz} className="text-xs font-light leading-relaxed text-brand-text-secondary">
            <span className="block font-semibold text-brand-gold-dark">{item.period}</span>
            {item.text[locale]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ResidencyResidentsSection({ locale }: { locale: Locale }) {
  const count = RESIDENCY_RESIDENTS.length;

  return (
    <section
      id="ordinatorlar"
      aria-labelledby="residents-title"
      className="mb-6 scroll-mt-24 rounded-3xl border border-brand-sectiongray bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-gold/10">
          <Users className="h-5 w-5 text-brand-gold" />
        </span>
        <div>
          <h2 id="residents-title" className="text-lg font-extrabold text-brand-dark-navy sm:text-xl">
            {T.title[locale]}
          </h2>
          <p className="mt-1 max-w-3xl text-sm font-light leading-relaxed text-brand-text-secondary">
            {T.intro[locale].replace('{count}', String(count))}
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RESIDENCY_RESIDENTS.map((resident) => {
          const year = residentYear(resident.startYear);
          return (
            <li
              key={resident.id}
              id={`ordinator-${resident.id}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-brand-sectiongray bg-brand-offwhite"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-sectiongray">
                <img
                  src={resident.photo}
                  alt={`${resident.name[locale]} — ${T.role[locale]}, ${T.specialty[locale]}`}
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute left-3 top-3 rounded-xl bg-brand-dark-navy/85 px-3 py-1 text-xs font-bold text-brand-gold">
                  {T.role[locale]} · {T.year[locale].replace('{n}', String(year))}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-extrabold leading-snug text-brand-dark-navy">{resident.name[locale]}</h3>
                <p className="mt-0.5 text-xs font-semibold text-brand-gold-dark">{T.specialty[locale]}</p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {resident.focus.map((item) => (
                    <li
                      key={item.uz}
                      className="rounded-lg border border-brand-gold/25 bg-white px-2 py-0.5 text-[11px] font-medium text-brand-text-secondary"
                    >
                      {item[locale]}
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-sm font-light leading-relaxed text-brand-text-secondary">{resident.bio[locale]}</p>

                <details className="group mt-auto pt-3">
                  <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-bold text-brand-gold-dark hover:text-brand-gold [&::-webkit-details-marker]:hidden">
                    {T.more[locale]}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-3 space-y-4">
                    <Timeline
                      icon={<GraduationCap className="h-3.5 w-3.5 text-brand-gold" />}
                      title={T.education[locale]}
                      items={resident.education}
                      locale={locale}
                    />
                    <Timeline
                      icon={<Briefcase className="h-3.5 w-3.5 text-brand-gold" />}
                      title={T.experience[locale]}
                      items={resident.experience}
                      locale={locale}
                    />
                    {resident.languages ? (
                      <div>
                        <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-dark-navy">
                          <Languages className="h-3.5 w-3.5 text-brand-gold" />
                          {T.languages[locale]}
                        </p>
                        <p className="text-xs font-light leading-relaxed text-brand-text-secondary">
                          {resident.languages[locale]}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </details>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
