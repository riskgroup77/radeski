import type { Locale } from '../../types';

/*
 * Journal URLs and the few journal facts the app shell needs (no article text, so the main
 * bundle stays small): /{locale}/journal, /{locale}/journal/{issue}, /{locale}/journal/{issue}/{article},
 * /{locale}/journal/board/{member}, /{locale}/journal/services/{service}.
 */

export const JOURNAL_NAME = 'Journal of Dermatooncopathology';
export const JOURNAL_SHORT_NAME = 'JDOP';
export const JOURNAL_ISSN = '2181-4627';

export type JournalHeadLang = 'ru' | 'uz' | 'en';

export interface JournalArticleHead {
  issue: string;
  slug: string;
  order: number;
  firstPage: number;
  lastPage: number;
  type: 'review' | 'original' | 'case';
  textLang: JournalHeadLang;
  pdf: string;
  title: Partial<Record<JournalHeadLang, string>>;
  authors: Partial<Record<JournalHeadLang, string[]>>;
  /** Same order as authors; '' when the issue gives none. */
  orcid: string[];
  summary: Partial<Record<JournalHeadLang, string>>;
  keywords: Partial<Record<JournalHeadLang, string[]>>;
}

/** Issues that have their articles on the site (URL key → year / number / page count / PDF). */
export const JOURNAL_PUBLISHED_ISSUES: Record<string, { year: number; number: number; pageCount: number; pdf: string; cover: string }> = {
  '2026-2': { year: 2026, number: 2, pageCount: 73, pdf: '/journal/2026-2/jdop-2026-2.pdf', cover: '/journal/2026-2/cover.jpg' },
};

/** First segment of the editorial board member pages (never an issue key). */
const BOARD_SEGMENT = 'board';
/** First segment of the editorial service pages (never an issue key). */
const SERVICES_SEGMENT = 'services';

/** `boardId`: a board member page. `serviceId`: an editorial service page. `extra`: not a page (too deep, or /journal/board alone). */
export type JournalRoute = { issueId: string | null; articleSlug: string | null; boardId?: string | null; serviceId?: string | null; extra?: boolean };

export function journalPath(locale: Locale): string {
  return `/${locale}/journal`;
}

export function journalIssuePath(locale: Locale, issueId: string): string {
  return `/${locale}/journal/${encodeURIComponent(issueId)}`;
}

export function journalArticlePath(locale: Locale, issueId: string, slug: string): string {
  return `/${locale}/journal/${encodeURIComponent(issueId)}/${encodeURIComponent(slug)}`;
}

export function journalBoardPath(locale: Locale, memberId: string): string {
  return `/${locale}/journal/${BOARD_SEGMENT}/${encodeURIComponent(memberId)}`;
}

export function journalServicePath(locale: Locale, serviceId: string): string {
  return `/${locale}/journal/${SERVICES_SEGMENT}/${encodeURIComponent(serviceId)}`;
}

/** Issue / article keys of a /journal URL (null parts when absent). */
export function getJournalRouteFromPathname(pathname: string): JournalRoute | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[1] !== 'journal') return null;
  const decode = (value: string | undefined) => {
    if (!value) return null;
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  };
  if (segments[2] === BOARD_SEGMENT) {
    return { issueId: null, articleSlug: null, boardId: decode(segments[3]), extra: segments.length !== 4 };
  }
  if (segments[2] === SERVICES_SEGMENT) {
    return { issueId: null, articleSlug: null, serviceId: decode(segments[3]), extra: segments.length !== 4 };
  }
  return { issueId: decode(segments[2]), articleSlug: decode(segments[3]), extra: segments.length > 4 };
}

/** Same journal page in another language (the keys are the same in every language). */
export function journalAlternatePath(locale: Locale, route: JournalRoute): string {
  if (route.boardId) return journalBoardPath(locale, route.boardId);
  if (route.serviceId) return journalServicePath(locale, route.serviceId);
  if (route.issueId && route.articleSlug) return journalArticlePath(locale, route.issueId, route.articleSlug);
  if (route.issueId) return journalIssuePath(locale, route.issueId);
  return journalPath(locale);
}

/** Best title for a locale: the same language, else the full-text language, else any. */
export function pickJournalText<T>(values: Partial<Record<JournalHeadLang, T>>, locale: Locale, fallback?: JournalHeadLang): T | undefined {
  return values[locale] ?? (fallback ? values[fallback] : undefined) ?? values.ru ?? values.en ?? values.uz;
}

export function journalIssueLabel(locale: Locale, year: number, number: number): string {
  return locale === 'en' ? `No. ${number} · ${year}` : `№${number} · ${year}`;
}
