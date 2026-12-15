import type { Locale } from '../../types';

export type JournalLang = 'ru' | 'uz' | 'en';
export type L3 = Record<Locale, string>;

/** One language version of an article's front matter, as printed in the issue. */
export interface JournalArticleVersion {
  title: string;
  /** Uzbek versions are printed in Latin or Cyrillic script. */
  script: 'latn' | 'cyrl';
  affiliations: string[];
  /** Paragraphs; a leading "**Label:**" is shown in bold. */
  abstract: string[];
  keywords: string[];
}

export interface JournalAuthor {
  ru?: string;
  uz?: string;
  en?: string;
  orcid?: string;
}

export type JournalArticleType = 'review' | 'original' | 'case';
export type JournalRubric = 'oncology' | 'inflammatory' | 'systemic';

export interface JournalArticle {
  slug: string;
  order: number;
  /** Printed page numbers in the issue. */
  firstPage: number;
  lastPage: number;
  type: JournalArticleType;
  rubric: JournalRubric;
  /** Language of the full text. */
  textLang: JournalLang;
  pdf: { href: string; bytes: number };
  authors: JournalAuthor[];
  versions: Partial<Record<JournalLang, JournalArticleVersion>>;
  references: string[];
}

export interface JournalIssue {
  /** URL key, e.g. "2026-2". */
  id: string;
  year: number;
  number: number;
  /** Special issue (conference materials). */
  special?: boolean;
  label: L3;
  note: L3;
  pageCount?: number;
  cover?: { webp: string; jpg: string };
  pdf?: { href: string; bytes: number };
  /** Empty while the issue's files are not on the site yet. */
  articles: JournalArticle[];
}

export interface JournalBoardMember {
  id: string;
  photo: string;
  name: L3;
  role: 'editor-in-chief' | 'deputy' | 'member';
  /** ISO country code. */
  country: 'UZ' | 'RU' | 'KZ' | 'KG' | 'BY';
  position: L3;
  orcid?: string;
}
