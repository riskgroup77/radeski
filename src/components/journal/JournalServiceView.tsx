import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Info, Mail, PenLine, Phone, ShieldCheck } from 'lucide-react';
import type { Locale } from '../../types';
import { DICTIONARY } from '../../data';
import { pagePath } from '../../routing/paths';
import { JOURNAL_INFO } from '../../data/journal/journalContent';
import type { L3 } from '../../data/journal/journalTypes';
import { JOURNAL_NAME, journalPath, journalServicePath } from '../../data/journal/journalRoutes';
import {
  JOURNAL_SERVICES,
  JOURNAL_SERVICE_STEPS,
  type JournalService,
  type JournalServiceIcon,
} from '../../data/journal/journalServices';
import { AsideBox, Crumbs, HeroShell, J, Masthead, SectionLabel, serif } from './JournalParts';

const L = (uz: string, ru: string, en: string): L3 => ({ uz, ru, en });

const T = {
  kicker: L('Tahririyat xizmatlari', 'Услуги редакции', 'Editorial services'),
  forWhom: L('Kimlar uchun', 'Для кого', 'Who it is for'),
  includes: L('Xizmatga nimalar kiradi', 'Что входит в услугу', 'What is included'),
  needed: L('Boshlash uchun nima kerak', 'Что нужно для начала', 'What we need to start'),
  steps: L('Qanday ishlaymiz', 'Как мы работаем', 'How it works'),
  price: L('Narx va muddat', 'Стоимость и сроки', 'Price and time'),
  priceText: L(
    "Narx va muddat matn hajmi va ish turiga qarab tahririyat bilan kelishiladi. So'rov yuboring, javob beramiz.",
    'Стоимость и сроки зависят от объёма текста и вида работы и согласуются с редакцией. Отправьте заявку, мы ответим.',
    'Price and time depend on the length of the text and the kind of work and are agreed with the editorial office. Send a request and we will reply.',
  ),
  request: L("So'rov yuborish", 'Отправить заявку', 'Send a request'),
  call: L("Qo'ng'iroq qilish", 'Позвонить', 'Call'),
  contacts: L('Tahririyat bilan aloqa', 'Связаться с редакцией', 'Contact the editorial office'),
  others: L('Boshqa xizmatlar', 'Другие услуги', 'Other services'),
  backToJournal: L('Jurnal sahifasiga', 'На страницу журнала', 'Back to the journal'),
};

export const SERVICE_ICON: Record<JournalServiceIcon, typeof ShieldCheck> = {
  shield: ShieldCheck,
  pen: PenLine,
  book: BookOpen,
};

function mailHref(service: JournalService, locale: Locale): string {
  return `mailto:${JOURNAL_INFO.editorialOffice.email}?subject=${encodeURIComponent(`${service.mailSubject[locale]} — JDOP`)}`;
}

function telHref(): string {
  return `tel:${JOURNAL_INFO.editorialOffice.phone.replace(/[^+\d]/g, '')}`;
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="border bg-white p-5 sm:p-8" style={{ borderColor: J.line }} aria-labelledby={id}>
      <h2 id={id} className={`${serif} mb-5 text-xl sm:text-2xl`} style={{ color: J.ink }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function CheckList({ items, locale }: { items: L3[]; locale: Locale }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.en} className="flex gap-3 text-[15px] leading-relaxed text-[#2F2F2F]">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: J.goldSoft }}>
            <Check className="h-3.5 w-3.5" style={{ color: J.goldText }} aria-hidden />
          </span>
          {item[locale]}
        </li>
      ))}
    </ul>
  );
}

/** /journal/services/{id}: one editorial service (plagiarism check, paper writing, monograph). */
export default function JournalServiceView({ locale, service }: { locale: Locale; service: JournalService }) {
  const d = DICTIONARY[locale] as Record<string, string>;
  const Icon = SERVICE_ICON[service.icon];
  const others = JOURNAL_SERVICES.filter((item) => item.id !== service.id);
  const editorial = JOURNAL_INFO.editorialOffice;

  return (
    <div className="bg-[#F8F8F8] pb-16">
      <HeroShell>
        <Crumbs
          items={[
            { label: d.navHome, href: pagePath(locale, 'home') },
            { label: JOURNAL_NAME, href: journalPath(locale) },
            { label: service.short[locale] },
          ]}
        />
        <Masthead locale={locale} compact />
        <div className="mt-6 flex items-start gap-4 sm:gap-5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md sm:h-14 sm:w-14" style={{ background: J.gold }}>
            <Icon className="h-6 w-6 text-white sm:h-7 sm:w-7" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em]" style={{ color: J.goldLight }}>
              {T.kicker[locale]}
            </p>
            <h1 className={`${serif} mt-2 text-[26px] leading-tight sm:text-4xl`}>{service.title[locale]}</h1>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-white/85 sm:text-base">{service.lead[locale]}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={mailHref(service, locale)}
            className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            style={{ background: J.gold }}
          >
            <Mail className="h-4 w-4" aria-hidden /> {T.request[locale]}
          </a>
          <a
            href={telHref()}
            className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
          >
            <Phone className="h-4 w-4" aria-hidden /> {editorial.phone}
          </a>
        </div>
      </HeroShell>

      <div className="site-container mt-10 grid gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
        <div className="min-w-0 space-y-6">
          <Block id="service-includes" title={T.includes[locale]}>
            <CheckList items={service.includes} locale={locale} />
          </Block>

          <Block id="service-for" title={T.forWhom[locale]}>
            <CheckList items={service.forWhom} locale={locale} />
          </Block>

          <Block id="service-steps" title={T.steps[locale]}>
            <ol className="grid gap-4 sm:grid-cols-2">
              {JOURNAL_SERVICE_STEPS.map((step, index) => (
                <li key={step.title.en} className="flex gap-4 border p-4" style={{ borderColor: J.line }}>
                  <span className={`${serif} text-2xl leading-none`} style={{ color: J.gold }}>
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[15px] font-bold text-[#1A1A1A]">{step.title[locale]}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-[#4A4A4A]">{step.text[locale]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="service-needed" title={T.needed[locale]}>
            <CheckList items={service.needed} locale={locale} />
          </Block>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="mb-4 p-5 text-white" style={{ background: J.navy }}>
            <SectionLabel light>{T.price[locale]}</SectionLabel>
            <p className="text-[14px] leading-relaxed text-white/85">{T.priceText[locale]}</p>
            <p className="mt-4 flex gap-2 border-t border-white/15 pt-4 text-[13px] leading-relaxed text-white/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: J.goldLight }} aria-hidden />
              <span>{service.note[locale]}</span>
            </p>
            <a
              href={mailHref(service, locale)}
              className="mt-5 flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-bold text-white hover:opacity-90"
              style={{ background: J.gold }}
            >
              <Mail className="h-4 w-4" aria-hidden /> {T.request[locale]}
            </a>
          </div>

          <AsideBox title={T.contacts[locale]}>
            <div className="space-y-2.5 text-[14px] text-[#2F2F2F]">
              <a href={telHref()} className="flex items-center gap-2 hover:underline">
                <Phone className="h-4 w-4 shrink-0" style={{ color: J.goldText }} aria-hidden />
                {editorial.phone}
              </a>
              <a href={mailHref(service, locale)} className="flex items-center gap-2 break-all hover:underline">
                <Mail className="h-4 w-4 shrink-0" style={{ color: J.goldText }} aria-hidden />
                {editorial.email}
              </a>
            </div>
          </AsideBox>

          <AsideBox title={T.others[locale]}>
            <ul className="space-y-2">
              {others.map((item) => {
                const OtherIcon = SERVICE_ICON[item.icon];
                return (
                  <li key={item.id}>
                    <Link
                      to={journalServicePath(locale, item.id)}
                      className="group flex items-center gap-3 border p-3 transition-colors hover:border-[#C09949]"
                      style={{ borderColor: J.line }}
                    >
                      <OtherIcon className="h-5 w-5 shrink-0" style={{ color: J.goldText }} aria-hidden />
                      <span className="flex-1 text-[14px] font-semibold text-[#1A1A1A] group-hover:text-[#86662A]">{item.short[locale]}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" style={{ color: J.gold }} aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link to={journalPath(locale)} className="mt-4 inline-flex text-[13px] font-bold hover:underline" style={{ color: J.goldText }}>
              {T.backToJournal[locale]}
            </Link>
          </AsideBox>
        </aside>
      </div>
    </div>
  );
}
