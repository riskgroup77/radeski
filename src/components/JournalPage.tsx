import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react';
import type { Locale } from '../types';
import { DICTIONARY } from '../data';
import { pagePath, absoluteUrl } from '../routing/paths';
import NotFoundPage from './NotFoundPage';
import { JOURNAL_BOARD, JOURNAL_COUNTRY_NAMES, findJournalBoardMember } from '../data/journal/journalBoard';
import { CURRENT_JOURNAL_ISSUE, JOURNAL_INFO, JOURNAL_ISSUES, findJournalIssue } from '../data/journal/journalContent';
import type { JournalArticle, JournalIssue, JournalLang, JournalRubric } from '../data/journal/journalTypes';
import {
  JOURNAL_ISSN,
  JOURNAL_NAME,
  getJournalRouteFromPathname,
  journalArticlePath,
  journalBoardPath,
  journalIssuePath,
  journalPath,
  journalServicePath,
} from '../data/journal/journalRoutes';
import {
  LANG_NAME,
  RUBRIC_LABEL,
  TYPE_LABEL,
  UI,
  articleTitle,
  authorNames,
  boardRole,
  citations,
  formatBytes,
  versionLang,
} from './journal/journalUi';
import BoardMemberView from './journal/BoardMemberView';
import JournalServiceView, { SERVICE_ICON } from './journal/JournalServiceView';
import { JOURNAL_SERVICES, findJournalService } from '../data/journal/journalServices';
import {
  ArticleRow,
  AsideBox,
  Crumbs,
  HeroShell,
  IssueArchiveItem,
  J,
  JournalCover,
  Masthead,
  OrcidLink,
  PdfButton,
  RichParagraph,
  SectionLabel,
  serif,
} from './journal/JournalParts';

interface JournalPageProps {
  locale: Locale;
}

const RUBRICS: JournalRubric[] = ['oncology', 'inflammatory', 'systemic'];

function langAttr(article: JournalArticle, lang: JournalLang): string {
  return lang === 'uz' && article.versions.uz?.script === 'cyrl' ? 'uz-Cyrl' : lang;
}

function issueHref(locale: Locale, issue: JournalIssue): string | null {
  return issue.articles.length > 0 ? journalIssuePath(locale, issue.id) : null;
}

export default function JournalPage({ locale }: JournalPageProps) {
  const { pathname } = useLocation();
  const route = getJournalRouteFromPathname(pathname) ?? { issueId: null, articleSlug: null };

  if (route.extra) return <NotFoundPage locale={locale} />;
  if (route.boardId) {
    const member = findJournalBoardMember(route.boardId);
    return member ? <BoardMemberView key={member.id} locale={locale} member={member} /> : <NotFoundPage locale={locale} />;
  }
  if (route.serviceId) {
    const service = findJournalService(route.serviceId);
    return service ? <JournalServiceView key={service.id} locale={locale} service={service} /> : <NotFoundPage locale={locale} />;
  }
  if (!route.issueId) return <JournalLanding locale={locale} />;

  const issue = findJournalIssue(route.issueId);
  if (!issue) return <NotFoundPage locale={locale} />;
  if (!route.articleSlug) return <JournalIssueView locale={locale} issue={issue} />;

  const article = issue.articles.find((item) => item.slug === route.articleSlug);
  if (!article) return <NotFoundPage locale={locale} />;
  return <JournalArticleView key={article.slug} locale={locale} issue={issue} article={article} />;
}

/* ------------------------------------------------------------------ shared blocks */

function JournalAside({ locale, current }: { locale: Locale; current?: string }) {
  const editorial = JOURNAL_INFO.editorialOffice;
  return (
    <aside className="lg:sticky lg:top-24">
      <AsideBox title={UI.archive[locale]}>
        {JOURNAL_ISSUES.map((issue) => (
          <IssueArchiveItem
            key={issue.id}
            issue={issue}
            locale={locale}
            href={issue.id === current ? null : issueHref(locale, issue)}
          />
        ))}
      </AsideBox>
      <AsideBox title={UI.authorsTitle[locale]}>
        <ul className="space-y-2 text-[13px] leading-relaxed text-[#2F2F2F]">
          {UI.authorsRules.map((rule, index) => (
            <li key={index} className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: J.gold }} aria-hidden />
              {rule[locale]}
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${editorial.email}`}
          className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold hover:underline"
          style={{ color: J.goldText }}
        >
          <Mail className="h-4 w-4" aria-hidden /> {UI.writeToEditors[locale]}
        </a>
      </AsideBox>
      <AsideBox title={UI.contacts[locale]}>
        <ContactLines locale={locale} />
      </AsideBox>
    </aside>
  );
}

function ContactLines({ locale }: { locale: Locale }) {
  const editorial = JOURNAL_INFO.editorialOffice;
  return (
    <div className="space-y-2.5 text-[13px] leading-relaxed text-[#2F2F2F]">
      <p className="flex gap-2">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: J.goldText }} aria-hidden />
        <span>{editorial.address[locale]}</span>
      </p>
      <p className="flex gap-2">
        <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: J.goldText }} aria-hidden />
        <a href={`tel:${editorial.phone.replace(/[^+\d]/g, '')}`} className="hover:underline">
          {editorial.phone}
        </a>
      </p>
      <p className="flex gap-2">
        <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: J.goldText }} aria-hidden />
        <a href={`mailto:${editorial.email}`} className="hover:underline">
          {editorial.email}
        </a>
      </p>
    </div>
  );
}

function RubricFilter({
  locale,
  articles,
  value,
  onChange,
}: {
  locale: Locale;
  articles: JournalArticle[];
  value: JournalRubric | 'all';
  onChange: (value: JournalRubric | 'all') => void;
}) {
  const options: (JournalRubric | 'all')[] = ['all', ...RUBRICS];
  return (
    <div className="mb-2 flex flex-wrap gap-2" role="group" aria-label={UI.contents[locale]}>
      {options.map((option) => {
        const count = option === 'all' ? articles.length : articles.filter((a) => a.rubric === option).length;
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            className="rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors"
            style={
              active
                ? { background: J.navy, borderColor: J.navy, color: '#fff' }
                : { background: '#fff', borderColor: J.goldBorder, color: J.goldText }
            }
          >
            {option === 'all' ? UI.all[locale] : RUBRIC_LABEL[option][locale]} <span className="opacity-70">{count}</span>
          </button>
        );
      })}
    </div>
  );
}

function IssueContents({ locale, issue }: { locale: Locale; issue: JournalIssue }) {
  const [rubric, setRubric] = useState<JournalRubric | 'all'>('all');
  const shown = rubric === 'all' ? issue.articles : issue.articles.filter((a) => a.rubric === rubric);
  return (
    <>
      <RubricFilter locale={locale} articles={issue.articles} value={rubric} onChange={setRubric} />
      <ol className="border-b" style={{ borderColor: J.line }}>
        {shown.map((article) => (
          <ArticleRow key={article.slug} article={article} issue={issue} locale={locale} />
        ))}
      </ol>
    </>
  );
}

/* ------------------------------------------------------------------ landing */

function JournalLanding({ locale }: { locale: Locale }) {
  const d = DICTIONARY[locale] as Record<string, string>;
  const issue = CURRENT_JOURNAL_ISSUE;
  const { hash } = useLocation();
  // "All members" on a board member's page comes back to the editorial board, not to the page top.
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' }), 80);
    return () => window.clearTimeout(timer);
  }, [hash]);
  const stats = [
    { label: UI.statIssn[locale], value: JOURNAL_ISSN },
    { label: UI.statSince[locale], value: '2023' },
    { label: UI.statIssues[locale], value: String(JOURNAL_ISSUES.length) },
    { label: UI.statLangs[locale], value: 'RU · UZ · EN' },
    { label: UI.statBoard[locale], value: String(JOURNAL_BOARD.length) },
  ];
  return (
    <div className="bg-[#F8F8F8] pb-16">
      <HeroShell>
        <Crumbs items={[{ label: d.navHome, href: pagePath(locale, 'home') }, { label: JOURNAL_NAME }]} />
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_260px]">
          <div>
            <Masthead locale={locale} />
            <h1 className={`${serif} mt-5 text-[26px] leading-[1.1] sm:text-[44px] lg:text-[52px]`}>
              Journal of
              <br />
              Dermatooncopathology
            </h1>
            <p className={"mt-3 text-base font-medium text-white/75"}>
              {JOURNAL_INFO.localNames.ru} · {JOURNAL_INFO.localNames.uz}
            </p>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/85">{UI.heroText[locale]}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={journalIssuePath(locale, issue.id)}
                className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                style={{ background: J.gold }}
              >
                {UI.readIssue[locale]} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href="#jdop-authors"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                {UI.forAuthors[locale]}
              </a>
              {JOURNAL_SERVICES.map((service) => {
                const Icon = SERVICE_ICON[service.icon];
                return (
                  <Link
                    key={service.id}
                    to={journalServicePath(locale, service.id)}
                    className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    <Icon className="h-4 w-4" style={{ color: J.goldLight }} aria-hidden /> {service.short[locale]}
                  </Link>
                );
              })}
            </div>
          </div>
          <Link
            to={journalIssuePath(locale, issue.id)}
            className="group mx-auto block w-[200px] sm:w-[240px] lg:w-full"
            aria-label={`${UI.currentIssue[locale]}: ${issue.label[locale]}`}
          >
            <div className="rotate-[2deg] shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:rotate-0">
              <JournalCover issue={issue} locale={locale} eager />
            </div>
            <p className="mt-4 text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">
              {UI.newIssue[locale]} · {issue.label[locale]}
            </p>
          </Link>
        </div>
      </HeroShell>

      <div className="border-b bg-white" style={{ borderColor: J.line }}>
        <dl className="site-container grid grid-cols-2 gap-y-4 py-5 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 text-center lg:border-l lg:first:border-l-0" style={{ borderColor: J.line }}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">{stat.label}</dt>
              <dd className={`${serif} mt-1 text-xl`} style={{ color: J.ink }}>
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="site-container mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <section aria-labelledby="jdop-current">
          <div className="border bg-white p-5 sm:p-7" style={{ borderColor: J.line }}>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionLabel>{UI.currentIssue[locale]}</SectionLabel>
                <h2 id="jdop-current" className={`${serif} text-2xl sm:text-3xl`} style={{ color: J.ink }}>
                  {UI.contents[locale]} · {issue.label[locale]}
                </h2>
                <p className="mt-1 text-[13px] text-[#6B6B6B]">
                  {issue.articles.length} {UI.articlesCount[locale]} · {issue.pageCount} {UI.pagesCount[locale]}
                </p>
              </div>
              {issue.pdf ? (
                <PdfButton href={issue.pdf.href} label={UI.downloadIssue[locale]} size={formatBytes(issue.pdf.bytes, locale)} />
              ) : null}
            </div>
            <IssueContents locale={locale} issue={issue} />
          </div>
        </section>
        <JournalAside locale={locale} current={undefined} />
      </div>

      <section className="site-container mt-14" aria-labelledby="jdop-about">
        <div className="grid gap-8 border bg-white p-6 sm:p-9 lg:grid-cols-[1.2fr_1fr]" style={{ borderColor: J.line }}>
          <div>
            <SectionLabel>{UI.about[locale]}</SectionLabel>
            <h2 id="jdop-about" className={`${serif} text-2xl sm:text-3xl`} style={{ color: J.ink }}>
              {JOURNAL_NAME}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#2F2F2F]">{JOURNAL_INFO.about[locale]}</p>
            <p className="mt-4 border-l-4 pl-4 text-[13px] leading-relaxed text-[#6B6B6B]" style={{ borderColor: J.gold }}>
              {JOURNAL_INFO.registration.text[locale]}
            </p>
          </div>
          <div>
            <SectionLabel>{UI.focus[locale]}</SectionLabel>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {JOURNAL_INFO.focus.map((item) => (
                <li
                  key={item.en}
                  className="flex items-start gap-3 border px-4 py-3 text-[14px] font-medium text-[#1A1A1A]"
                  style={{ borderColor: J.line, background: J.tint }}
                >
                  <span className="mt-[7px] h-2 w-2 shrink-0" style={{ background: J.gold }} aria-hidden />
                  {item[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <EditorialBoard locale={locale} />

      <section id="jdop-authors" className="site-container mt-14 scroll-mt-24" aria-labelledby="jdop-authors-title">
        <div className="grid gap-8 p-6 text-white sm:p-9 lg:grid-cols-[1.3fr_1fr]" style={{ background: J.navy }}>
          <div>
            <SectionLabel light>{UI.authorsTitle[locale]}</SectionLabel>
            <h2 id="jdop-authors-title" className={`${serif} text-2xl sm:text-3xl`}>
              {UI.authorsTitle[locale]}
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-white/80">{UI.authorsIntro[locale]}</p>
            <ol className="mt-5 space-y-2.5">
              {UI.authorsRules.map((rule, index) => (
                <li key={index} className="flex gap-3 text-[14px] leading-relaxed text-white/90">
                  <span className={`${serif} w-5 shrink-0 text-lg leading-6`} style={{ color: J.goldLight }}>
                    {index + 1}
                  </span>
                  {rule[locale]}
                </li>
              ))}
            </ol>
          </div>
          <div className="border border-white/15 bg-white/5 p-5">
            <SectionLabel light>{UI.editorialOffice[locale]}</SectionLabel>
            <p className="text-[14px] leading-relaxed text-white/90">{JOURNAL_INFO.editorialOffice.address[locale]}</p>
            <p className="mt-3 text-[14px] text-white/90">
              {UI.phone[locale]}:{' '}
              <a href={`tel:${JOURNAL_INFO.editorialOffice.phone.replace(/[^+\d]/g, '')}`} className="hover:underline">
                {JOURNAL_INFO.editorialOffice.phone}
              </a>
            </p>
            <a
              href={`mailto:${JOURNAL_INFO.editorialOffice.email}`}
              className="mt-5 inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold text-white hover:opacity-90"
              style={{ background: J.gold }}
            >
              <Mail className="h-4 w-4" aria-hidden /> {JOURNAL_INFO.editorialOffice.email}
            </a>
            <div className="mt-6 border-t border-white/15 pt-4">
              <SectionLabel light>{UI.founderAddress[locale]}</SectionLabel>
              <p className="text-[13px] leading-relaxed text-white/80">{JOURNAL_INFO.founderAddress.address[locale]}</p>
              <p className="mt-1 text-[13px] text-white/80">{JOURNAL_INFO.founderAddress.emails.join(' · ')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MoreHint({ locale }: { locale: Locale }) {
  return (
    <span className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-bold group-hover:underline" style={{ color: J.goldText }}>
      {UI.more[locale]} <ArrowRight className="h-3 w-3" aria-hidden />
    </span>
  );
}

function EditorialBoard({ locale }: { locale: Locale }) {
  const leaders = JOURNAL_BOARD.filter((member) => member.role !== 'member');
  const members = JOURNAL_BOARD.filter((member) => member.role === 'member');
  return (
    <section className="site-container mt-14" aria-labelledby="jdop-board">
      <SectionLabel>{UI.board[locale]}</SectionLabel>
      <h2 id="jdop-board" className={`${serif} mb-6 scroll-mt-28 text-2xl sm:text-3xl`} style={{ color: J.ink }}>
        {UI.board[locale]}
      </h2>
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {leaders.map((member) => (
          <Link
            key={member.id}
            to={journalBoardPath(locale, member.id)}
            className="group flex gap-5 border bg-white p-5 transition-shadow hover:shadow-[0_10px_30px_rgba(7,27,46,0.12)]"
            style={{ borderColor: J.line, borderTop: `4px solid ${J.gold}` }}
          >
            <img
              src={member.photo}
              alt={member.name[locale]}
              width={200}
              height={250}
              loading="lazy"
              decoding="async"
              className="h-[125px] w-[100px] shrink-0 object-cover"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: J.goldText }}>
                {boardRole(member, locale)}
              </p>
              <h3 className={`${serif} mt-1 text-lg leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#86662A]`}>
                {member.name[locale]}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#6B6B6B]">{member.position[locale]}</p>
              <p className="mt-2 text-[12px] font-semibold text-[#6B6B6B]">{JOURNAL_COUNTRY_NAMES[member.country][locale]}</p>
              <MoreHint locale={locale} />
            </div>
          </Link>
        ))}
      </div>
      <h3 className="mb-3 text-[13px] font-bold uppercase tracking-[0.12em] text-[#6B6B6B]">{UI.members[locale]}</h3>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member) => (
          <li key={member.id}>
            <Link
              to={journalBoardPath(locale, member.id)}
              className="group flex h-full gap-3 border bg-white p-3 transition-colors hover:border-[#86662A]"
              style={{ borderColor: J.line }}
            >
              <img
                src={member.photo}
                alt={member.name[locale]}
                width={200}
                height={250}
                loading="lazy"
                decoding="async"
                className="h-[70px] w-[56px] shrink-0 object-cover"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#86662A]">
                  {member.name[locale]}
                </p>
                <p className="mt-1 line-clamp-3 text-[11.5px] leading-snug text-[#6B6B6B]">
                  {member.position[locale]}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#6B6B6B]">{JOURNAL_COUNTRY_NAMES[member.country][locale]}</p>
                <MoreHint locale={locale} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ issue */

function JournalIssueView({ locale, issue }: { locale: Locale; issue: JournalIssue }) {
  const d = DICTIONARY[locale] as Record<string, string>;
  const counts = {
    review: issue.articles.filter((a) => a.type === 'review').length,
    original: issue.articles.filter((a) => a.type === 'original').length,
    case: issue.articles.filter((a) => a.type === 'case').length,
  };
  return (
    <div className="bg-[#F8F8F8] pb-16">
      <HeroShell>
        <Crumbs
          items={[
            { label: d.navHome, href: pagePath(locale, 'home') },
            { label: JOURNAL_NAME, href: journalPath(locale) },
            { label: issue.label[locale] },
          ]}
        />
        <div className="grid items-center gap-8 md:grid-cols-[200px_1fr]">
          <div className="mx-auto w-[170px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] md:w-full">
            <JournalCover issue={issue} locale={locale} eager />
          </div>
          <div>
            <Masthead locale={locale} compact />
            <h1 className={`${serif} mt-4 text-3xl leading-tight sm:text-[42px]`}>
              {JOURNAL_NAME}, {issue.label[locale]}
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/85">{issue.note[locale]}</p>
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[13px]">
              {(['review', 'original', 'case'] as const).map((type) => (
                <div key={type}>
                  <dt className="text-white/60">{TYPE_LABEL[type][locale]}</dt>
                  <dd className={`${serif} text-xl`}>{counts[type]}</dd>
                </div>
              ))}
              <div>
                <dt className="text-white/60">{UI.pagesCount[locale]}</dt>
                <dd className={`${serif} text-xl`}>{issue.pageCount}</dd>
              </div>
            </dl>
            {issue.pdf ? (
              <div className="mt-6">
                <PdfButton href={issue.pdf.href} label={UI.downloadIssue[locale]} size={formatBytes(issue.pdf.bytes, locale)} light />
              </div>
            ) : null}
          </div>
        </div>
      </HeroShell>

      <div className="site-container mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <section aria-labelledby="jdop-issue-contents" className="border bg-white p-5 sm:p-7" style={{ borderColor: J.line }}>
          <SectionLabel>{issue.label[locale]}</SectionLabel>
          <h2 id="jdop-issue-contents" className={`${serif} mb-5 text-2xl sm:text-3xl`} style={{ color: J.ink }}>
            {UI.contents[locale]}
          </h2>
          <IssueContents locale={locale} issue={issue} />
        </section>
        <JournalAside locale={locale} current={issue.id} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ article */

function CopyButton({ text, locale }: { text: string; locale: Locale }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        });
      }}
      className="inline-flex items-center gap-1.5 text-[12px] font-semibold hover:underline"
      style={{ color: J.goldText }}
    >
      {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      {copied ? UI.copied[locale] : UI.copy[locale]}
    </button>
  );
}

function CitationBox({ locale, article, issue }: { locale: Locale; article: JournalArticle; issue: JournalIssue }) {
  const url = absoluteUrl(journalArticlePath(locale, issue.id, article.slug));
  const cite = useMemo(() => citations(article, issue, url), [article, issue, url]);
  const [format, setFormat] = useState<'gost' | 'apa' | 'bibtex'>(locale === 'en' ? 'apa' : 'gost');
  const formats = [
    { id: 'gost' as const, label: 'ГОСТ' },
    { id: 'apa' as const, label: 'APA' },
    { id: 'bibtex' as const, label: 'BibTeX' },
  ];
  return (
    <div className="border bg-white p-5" style={{ borderColor: J.line }}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <SectionLabel>{UI.cite[locale]}</SectionLabel>
        <CopyButton text={cite[format]} locale={locale} />
      </div>
      <div className="mb-3 flex gap-1" role="tablist" aria-label={UI.cite[locale]}>
        {formats.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={format === item.id}
            onClick={() => setFormat(item.id)}
            className="rounded px-2.5 py-1 text-[12px] font-semibold"
            style={format === item.id ? { background: J.navy, color: '#fff' } : { background: J.goldSoft, color: J.goldText }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <pre className="whitespace-pre-wrap break-words bg-[#F8F8F8] p-3 font-sans text-[12.5px] leading-relaxed text-[#2F2F2F]">
        {cite[format]}
      </pre>
    </div>
  );
}

function JournalArticleView({ locale, issue, article }: { locale: Locale; issue: JournalIssue; article: JournalArticle }) {
  const d = DICTIONARY[locale] as Record<string, string>;
  const mainLang = versionLang(article, locale);
  const langs = (['ru', 'uz', 'en'] as JournalLang[]).filter((lang) => article.versions[lang]);
  const [tab, setTab] = useState<JournalLang>(mainLang);
  const main = article.versions[mainLang]!;
  const shown = article.versions[tab]!;
  const authors = authorNames(article, mainLang);
  const index = issue.articles.findIndex((item) => item.slug === article.slug);
  const prev = index > 0 ? issue.articles[index - 1] : null;
  const next = index < issue.articles.length - 1 ? issue.articles[index + 1] : null;
  const sameRubric = issue.articles.filter((item) => item.rubric === article.rubric && item.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-[#F8F8F8] pb-16">
      <HeroShell>
        <Crumbs
          items={[
            { label: d.navHome, href: pagePath(locale, 'home') },
            { label: JOURNAL_NAME, href: journalPath(locale) },
            { label: issue.label[locale], href: journalIssuePath(locale, issue.id) },
            { label: main.title },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <span className="rounded-sm px-2 py-1 text-[11px] font-bold text-white" style={{ background: J.gold }}>
            {TYPE_LABEL[article.type][locale]}
          </span>
          <span className="rounded-sm border border-white/30 px-2 py-1 text-[11px] font-semibold text-white/90">
            {RUBRIC_LABEL[article.rubric][locale]}
          </span>
          <span className="rounded-sm border border-white/30 px-2 py-1 text-[11px] font-semibold text-white/90">
            {issue.label[locale]} · {UI.pages[locale]} {article.firstPage}–{article.lastPage}
          </span>
        </div>
        <h1 lang={langAttr(article, mainLang)} className={`${serif} mt-5 max-w-4xl text-[26px] leading-tight sm:text-4xl`}>
          {main.title}
        </h1>
        <p className="mt-5 max-w-4xl text-[15px] leading-relaxed text-white/90">
          {authors.map((name, i) => (
            <span key={i} className="whitespace-nowrap">
              {name}
              {article.authors[i]?.orcid ? <OrcidLink orcid={article.authors[i].orcid!} /> : null}
              {i < authors.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
        {main.affiliations.length ? (
          <ul className="mt-3 max-w-4xl space-y-0.5 text-[13px] leading-relaxed text-white/65" lang={langAttr(article, mainLang)}>
            {main.affiliations.map((aff, i) => (
              <li key={i}>{aff}</li>
            ))}
          </ul>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <PdfButton href={article.pdf.href} label={UI.articlePdf[locale]} size={formatBytes(article.pdf.bytes, locale)} light />
          <Link
            to={journalIssuePath(locale, issue.id)}
            className="inline-flex items-center gap-2 rounded-md border border-white/40 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10"
          >
            {UI.backToIssue[locale]}
          </Link>
        </div>
      </HeroShell>

      <div className="site-container mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <section className="border bg-white p-5 sm:p-8" style={{ borderColor: J.line }} aria-labelledby="jdop-abstract">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="jdop-abstract" className={`${serif} text-2xl`} style={{ color: J.ink }}>
                {UI.abstract[locale]}
              </h2>
              <div className="flex gap-1" role="tablist" aria-label={UI.abstract[locale]}>
                {langs.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    role="tab"
                    aria-selected={tab === lang}
                    onClick={() => setTab(lang)}
                    className="rounded px-3 py-1.5 text-[12px] font-bold uppercase"
                    style={tab === lang ? { background: J.navy, color: '#fff' } : { background: J.goldSoft, color: J.goldText }}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
            <div lang={langAttr(article, tab)}>
              {tab !== mainLang ? (
                <h3 className={`${serif} mb-4 text-lg leading-snug`} style={{ color: J.ink }}>
                  {shown.title}
                </h3>
              ) : null}
              <div className="text-[15px] text-[#2F2F2F]">
                {shown.abstract.map((paragraph, i) => (
                  <RichParagraph key={i} text={paragraph} />
                ))}
              </div>
              {shown.keywords.length ? (
                <div className="mt-6 border-t pt-4" style={{ borderColor: J.line }}>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: J.goldText }}>
                    {UI.keywords[locale]}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {shown.keywords.map((keyword) => (
                      <li key={keyword} className="rounded border px-2.5 py-1 text-[12.5px] text-[#2F2F2F]" style={{ borderColor: J.goldBorder }}>
                        {keyword}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>

          {langs.length > 1 ? (
            <section className="mt-6 border bg-white p-5 sm:p-8" style={{ borderColor: J.line }} aria-labelledby="jdop-titles">
              <h2 id="jdop-titles" className={`${serif} mb-4 text-xl`} style={{ color: J.ink }}>
                {UI.otherTitles[locale]}
              </h2>
              <dl className="space-y-4">
                {langs
                  .filter((lang) => lang !== mainLang)
                  .map((lang) => (
                    <div key={lang} lang={langAttr(article, lang)}>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A8A8A]">{LANG_NAME[lang][locale]}</dt>
                      <dd className="mt-1 text-[15px] font-semibold leading-snug text-[#1A1A1A]">{article.versions[lang]!.title}</dd>
                      <dd className="mt-1 text-[13px] text-[#6B6B6B]">{authorNames(article, lang).join(', ')}</dd>
                    </div>
                  ))}
              </dl>
            </section>
          ) : null}

          {article.references.length ? (
            <section className="mt-6 border bg-white p-5 sm:p-8" style={{ borderColor: J.line }} aria-labelledby="jdop-refs">
              <h2 id="jdop-refs" className={`${serif} mb-4 text-xl`} style={{ color: J.ink }}>
                {UI.references[locale]} <span className="text-base text-[#9A9A9A]">({article.references.length})</span>
              </h2>
              <ol className="list-decimal space-y-2 pl-6 text-[13.5px] leading-relaxed text-[#2F2F2F] marker:font-semibold marker:text-[#9A9A9A]">
                {article.references.map((reference, i) => (
                  <li key={i} className="break-words pl-1">
                    {reference}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <nav className="mt-6 grid gap-3 sm:grid-cols-2" aria-label={UI.contents[locale]}>
            {prev ? (
              <Link
                to={journalArticlePath(locale, issue.id, prev.slug)}
                className="group border bg-white p-4 transition-colors hover:border-[#86662A]"
                style={{ borderColor: J.line }}
              >
                <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: J.goldText }}>
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> {UI.prev[locale]}
                </span>
                <span className="mt-1.5 line-clamp-2 block text-[14px] font-semibold text-[#1A1A1A] group-hover:text-[#86662A]">
                  {articleTitle(prev, locale)}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to={journalArticlePath(locale, issue.id, next.slug)}
                className="group border bg-white p-4 text-right transition-colors hover:border-[#86662A]"
                style={{ borderColor: J.line }}
              >
                <span className="flex items-center justify-end gap-1 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: J.goldText }}>
                  {UI.next[locale]} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="mt-1.5 line-clamp-2 block text-[14px] font-semibold text-[#1A1A1A] group-hover:text-[#86662A]">
                  {articleTitle(next, locale)}
                </span>
              </Link>
            ) : null}
          </nav>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="border bg-white p-5" style={{ borderColor: J.line }}>
            <SectionLabel>{UI.issueFacts[locale]}</SectionLabel>
            <Link to={journalIssuePath(locale, issue.id)} className="mb-4 flex items-center gap-3">
              <div className="w-14 shrink-0 shadow-sm">
                <JournalCover issue={issue} locale={locale} />
              </div>
              <div>
                <p className={`${serif} text-[15px] leading-snug`} style={{ color: J.ink }}>
                  {JOURNAL_NAME}
                </p>
                <p className="text-[12px] text-[#6B6B6B]">{issue.label[locale]}</p>
              </div>
            </Link>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]">
              <dt className="text-[#8A8A8A]">ISSN</dt>
              <dd className="font-semibold text-[#1A1A1A]">{JOURNAL_ISSN}</dd>
              <dt className="text-[#8A8A8A]">{UI.pages[locale]}</dt>
              <dd className="font-semibold text-[#1A1A1A]">
                {article.firstPage}–{article.lastPage}
              </dd>
              <dt className="text-[#8A8A8A]">{UI.textLanguage[locale]}</dt>
              <dd className="font-semibold text-[#1A1A1A]">{LANG_NAME[article.textLang][locale]}</dd>
              <dt className="text-[#8A8A8A]">{UI.references[locale]}</dt>
              <dd className="font-semibold text-[#1A1A1A]">{article.references.length}</dd>
            </dl>
            <a
              href={article.pdf.href}
              download
              className="mt-4 flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold text-white hover:opacity-90"
              style={{ background: J.gold }}
            >
              <Download className="h-4 w-4" aria-hidden /> {UI.articlePdf[locale]} · {formatBytes(article.pdf.bytes, locale)}
            </a>
          </div>
          <CitationBox locale={locale} article={article} issue={issue} />
          {sameRubric.length ? (
            <div className="border bg-white p-5" style={{ borderColor: J.line }}>
              <SectionLabel>{UI.inThisIssue[locale]}</SectionLabel>
              <ul className="space-y-3">
                {sameRubric.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={journalArticlePath(locale, issue.id, item.slug)}
                      className="block text-[13.5px] font-semibold leading-snug text-[#1A1A1A] hover:text-[#86662A]"
                    >
                      {articleTitle(item, locale)}
                    </Link>
                    <p className="mt-0.5 text-[12px] text-[#8A8A8A]">
                      {TYPE_LABEL[item.type][locale]} · {item.firstPage}–{item.lastPage}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
