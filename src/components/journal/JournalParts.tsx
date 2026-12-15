import { Link } from 'react-router-dom';
import { ChevronRight, Download, FileText } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Locale } from '../../types';
import type { JournalArticle, JournalIssue } from '../../data/journal/journalTypes';
import { JOURNAL_ISSN, journalArticlePath } from '../../data/journal/journalRoutes';
import { RUBRIC_LABEL, TYPE_LABEL, UI, articleTitle, authorNames, versionLang } from './journalUi';

/**
 * Radeski site colours (index.css @theme): dark navy and deep blue for dark blocks, gold for
 * accents, the site's text greys. The printed cover keeps its own colours (COVER).
 */
export const J = {
  navy: '#071B2E',
  deep: '#003251',
  gold: '#C09949',
  goldText: '#86662A',
  goldLight: '#D9B05B',
  goldSoft: '#FBF7EE',
  goldBorder: '#E6D6B3',
  ink: '#1A1A1A',
  line: '#E8ECEB',
  tint: '#F8F8F8',
};

/** Colours of the printed JDOP cover, for the drawn cover of an issue without a cover image. */
const COVER = { blue: '#1A2A8C', red: '#B3202A' };

/** Headings in the site's display font (Montserrat), as on every Radeski page. */
export const serif = 'font-display font-bold tracking-tight';

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em]"
      style={{ color: light ? J.goldLight : J.goldText }}
    >
      {children}
    </p>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="mb-5 text-[12px] text-white/70">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            {index > 0 ? <ChevronRight className="h-3 w-3 opacity-60" aria-hidden /> : null}
            {item.href ? (
              <Link to={item.href} className="hover:text-white hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="line-clamp-1 text-white/90" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Masthead({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="rounded-sm px-2 py-1 text-[11px] font-bold tracking-wide text-white" style={{ background: J.gold }}>
        ISSN {JOURNAL_ISSN}
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">{UI.kicker[locale]}</span>
      {compact ? null : (
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">· RU · UZ · EN</span>
      )}
    </div>
  );
}

export function HeroShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden text-white" style={{ background: `linear-gradient(135deg, ${J.navy} 0%, ${J.deep} 100%)` }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="site-container relative pb-14 pt-8 sm:pb-16 sm:pt-10">{children}</div>
      <div aria-hidden className="absolute bottom-0 left-0 right-0 h-2.5" style={{ background: J.gold }} />
    </div>
  );
}

/** Issue cover: the printed cover image, or a drawn JDOP cover when there is none. */
export function JournalCover({
  issue,
  locale,
  className = '',
  eager = false,
}: {
  issue: JournalIssue;
  locale: Locale;
  className?: string;
  eager?: boolean;
}) {
  if (issue.cover) {
    return (
      <picture>
        <source srcSet={issue.cover.webp} type="image/webp" />
        <img
          src={issue.cover.jpg}
          alt={`${'Journal of Dermatooncopathology'} ${issue.label[locale]}`}
          width={640}
          height={905}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`block h-auto w-full ${className}`}
        />
      </picture>
    );
  }
  return (
    <div
      className={`relative flex aspect-[640/905] w-full flex-col justify-between overflow-hidden p-[8%] text-white ${className}`}
      style={{ background: COVER.blue }}
      aria-label={`Journal of Dermatooncopathology ${issue.label[locale]}`}
      role="img"
    >
      <span className="self-end px-1.5 py-0.5 text-[clamp(6px,1.4vw,11px)] font-bold" style={{ background: COVER.red }}>
        ISSN {JOURNAL_ISSN}
      </span>
      <span className={`${serif} text-[clamp(18px,4.5vw,40px)] leading-none`}>JDOP</span>
      <span className="absolute left-0 right-0 top-[56%] h-[3%]" style={{ background: COVER.red }} />
      <span className="self-start px-1.5 py-0.5 text-[clamp(6px,1.4vw,11px)] font-bold" style={{ background: COVER.red }}>
        {issue.label[locale]}
      </span>
    </div>
  );
}

/** One line of a contents list: title, authors, rubric / type and the PDF link. */
export function ArticleRow({
  article,
  issue,
  locale,
}: {
  article: JournalArticle;
  issue: JournalIssue;
  locale: Locale;
}) {
  const lang = versionLang(article, locale);
  const href = journalArticlePath(locale, issue.id, article.slug);
  return (
    <li className="grid grid-cols-[1fr_auto] gap-x-5 gap-y-1 border-t py-5" style={{ borderColor: J.line }}>
      <div className="min-w-0">
        <Link
          to={href}
          className={`${serif} block text-[17px] leading-snug text-[#1A1A1A] transition-colors hover:text-[#86662A] sm:text-lg`}
          lang={lang === 'uz' && article.versions.uz?.script === 'cyrl' ? 'uz-Cyrl' : lang}
        >
          {articleTitle(article, locale)}
        </Link>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#6B6B6B]">
          {authorNames(article, lang)
            .map((name) => name.replace(/[¹²³]/g, ''))
            .join(', ')}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="rounded border px-2 py-0.5 text-[11px] font-medium" style={{ borderColor: J.goldBorder, color: J.goldText, background: J.goldSoft }}>
            {RUBRIC_LABEL[article.rubric][locale]}
          </span>
          <span className="rounded border px-2 py-0.5 text-[11px] font-medium" style={{ borderColor: J.goldBorder, color: J.goldText, background: J.goldSoft }}>
            {TYPE_LABEL[article.type][locale]}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2 whitespace-nowrap pt-0.5 text-right">
        <span className="text-[13px] font-semibold text-[#8A8A8A]">
          {article.firstPage}–{article.lastPage}
        </span>
        <a
          href={article.pdf.href}
          className="inline-flex items-center gap-1 text-[12px] font-semibold hover:underline"
          style={{ color: J.goldText }}
          aria-label={`${UI.articlePdf[locale]}: ${articleTitle(article, locale)}`}
          download
        >
          <Download className="h-3.5 w-3.5" aria-hidden /> PDF
        </a>
      </div>
    </li>
  );
}

export function IssueArchiveItem({ issue, locale, href }: { issue: JournalIssue; locale: Locale; href: string | null }) {
  const body = (
    <>
      <div className="w-12 shrink-0 shadow-sm">
        <JournalCover issue={issue} locale={locale} />
      </div>
      <div className="min-w-0">
        <p className="font-bold text-[#1A1A1A]">{issue.label[locale]}</p>
        <p className="text-[12px] text-[#6B6B6B]">
          {issue.articles.length > 0
            ? `${issue.articles.length} ${UI.articlesCount[locale]} · ${issue.pageCount} ${UI.pagesCount[locale]}`
            : `${UI.special[locale]} · ${UI.soon[locale]}`}
        </p>
      </div>
      {href ? <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-[#9A9A9A]" aria-hidden /> : null}
    </>
  );
  return href ? (
    <Link to={href} className="flex items-center gap-3 border-t py-3 transition-colors hover:bg-[#FBF7EE]" style={{ borderColor: '#EEE' }}>
      {body}
    </Link>
  ) : (
    <div className="flex items-center gap-3 border-t py-3" style={{ borderColor: '#EEE' }}>
      {body}
    </div>
  );
}

export function AsideBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-4 border bg-white p-5" style={{ borderColor: J.line }}>
      <SectionLabel>{title}</SectionLabel>
      {children}
    </div>
  );
}

export function PdfButton({ href, label, size, light = false }: { href: string; label: string; size: string; light?: boolean }) {
  return (
    <a
      href={href}
      download
      className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition-colors ${
        light ? 'bg-white text-[#071B2E] hover:bg-[#FBF7EE]' : 'text-white hover:opacity-90'
      }`}
      style={light ? undefined : { background: J.navy }}
    >
      <FileText className="h-4 w-4" aria-hidden />
      {label}
      <span className={`text-xs font-medium ${light ? 'text-[#6B6B6B]' : 'text-white/75'}`}>PDF · {size}</span>
    </a>
  );
}

/** Abstract paragraph: a leading **Label** is bold. */
export function RichParagraph({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <p className="mb-3 leading-relaxed last:mb-0">
      {parts.map((part, index) =>
        part.startsWith('**') ? (
          <strong key={index} className="font-semibold text-[#071B2E]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

export function OrcidLink({ orcid }: { orcid: string }) {
  return (
    <a
      href={`https://orcid.org/${orcid}`}
      target="_blank"
      rel="noopener noreferrer"
      title={`ORCID ${orcid}`}
      aria-label={`ORCID ${orcid}`}
      className="ml-1 inline-flex h-[15px] w-[15px] items-center justify-center rounded-full align-middle text-[8px] font-bold text-white"
      style={{ background: '#A6CE39' }}
    >
      iD
    </a>
  );
}
