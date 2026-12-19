/*
 * Page head for /journal pages: title, description, breadcrumbs, JSON-LD (Periodical,
 * PublicationIssue, ScholarlyArticle, ProfilePage of a board member, Service of an editorial service) and the Highwire citation_* tags Google Scholar reads.
 */
import type { Locale } from '../types';
import { JDOP_ARTICLE_HEADS } from '../data/journal/jdopArticleHeads';
import { findJournalBoardMember } from '../data/journal/journalBoard';
import { findJournalService } from '../data/journal/journalServices';
import type { JournalBoardMember } from '../data/journal/journalTypes';
import {
  JOURNAL_ISSN,
  JOURNAL_NAME,
  JOURNAL_PUBLISHED_ISSUES,
  JOURNAL_SHORT_NAME,
  journalArticlePath,
  journalBoardPath,
  journalIssueLabel,
  journalIssuePath,
  journalPath,
  journalServicePath,
  pickJournalText,
  type JournalArticleHead,
  type JournalRoute,
} from '../data/journal/journalRoutes';
import { absoluteUrl, pagePath, SITE_ORIGIN } from '../routing/paths';
import { DICTIONARY } from '../data';

export type JournalMetaTag = { name: string; content: string };

export interface JournalHead {
  /** The URL names an issue or article that is not on the site. */
  notFound: boolean;
  title?: string;
  description?: string;
  keywords?: string;
  ogType: 'article' | 'website';
  ogImage?: string;
  breadcrumbs: { name: string; path: string }[];
  jsonLd: Record<string, unknown>[];
  metaTags: JournalMetaTag[];
}

const ISSUE_TITLE: Record<Locale, (year: number, number: number) => string> = {
  uz: (year, number) => `${JOURNAL_NAME}, ${year}-yil ${number}-son`,
  ru: (year, number) => `${JOURNAL_NAME}, ${year}, выпуск ${number}`,
  en: (year, number) => `${JOURNAL_NAME}, ${year}, Issue ${number}`,
};

/** Paper titles run long: cut at a word end so the <title> stays within 60 characters. */
function paperTitle(title: string): string {
  const full = `${title} | ${JOURNAL_SHORT_NAME}`;
  if (full.length <= 60) return full;
  if (title.length <= 60) return title;
  const cut = title.slice(0, 59);
  const end = cut.lastIndexOf(' ');
  return `${cut.slice(0, end > 35 ? end : 59).replace(/[\s,;:—–-]+$/, '')}…`;
}

const LANG_CODE: Record<'ru' | 'uz' | 'en', string> = { ru: 'ru', uz: 'uz', en: 'en' };
const IN_LANGUAGE: Record<Locale, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-US' };

const JOURNAL_LABEL: Record<Locale, string> = {
  uz: 'Ilmiy jurnal',
  ru: 'Научный журнал',
  en: 'Scientific journal',
};

const ISSUE_DESC: Record<Locale, (label: string, count: number, pages: number) => string> = {
  uz: (label, count, pages) =>
    `${JOURNAL_NAME} (ISSN ${JOURNAL_ISSN}), ${label}: ${count} ta ilmiy maqola, ${pages} bet. Mundarija, uch tildagi annotatsiyalar va har bir maqolaning PDF fayli.`,
  ru: (label, count, pages) =>
    `${JOURNAL_NAME} (ISSN ${JOURNAL_ISSN}), ${label}: ${count} научных статей, ${pages} стр. Содержание, аннотации на трёх языках и PDF каждой статьи.`,
  en: (label, count, pages) =>
    `${JOURNAL_NAME} (ISSN ${JOURNAL_ISSN}), ${label}: ${count} papers, ${pages} pages. Contents, abstracts in three languages and a PDF of every paper.`,
};

export function journalArticlesOfIssue(issueId: string): JournalArticleHead[] {
  return JDOP_ARTICLE_HEADS.filter((article) => article.issue === issueId).sort((a, b) => a.order - b.order);
}

export function findJournalArticleHead(issueId: string, slug: string): JournalArticleHead | null {
  return JDOP_ARTICLE_HEADS.find((article) => article.issue === issueId && article.slug === slug) ?? null;
}

function periodicalSchema(): Record<string, unknown> {
  return {
    '@type': 'Periodical',
    '@id': `${SITE_ORIGIN}${journalPath('en')}#periodical`,
    name: JOURNAL_NAME,
    alternateName: [JOURNAL_SHORT_NAME, 'Дерматоонкопатология', 'Dermatoonkopatologiya'],
    issn: JOURNAL_ISSN,
    inLanguage: ['ru', 'uz', 'en'],
  };
}

function issueSchema(locale: Locale, issueId: string): Record<string, unknown> {
  const issue = JOURNAL_PUBLISHED_ISSUES[issueId];
  return {
    '@type': 'PublicationIssue',
    '@id': `${absoluteUrl(journalIssuePath(locale, issueId))}#issue`,
    issueNumber: String(issue.number),
    datePublished: String(issue.year),
    url: absoluteUrl(journalIssuePath(locale, issueId)),
    isPartOf: periodicalSchema(),
  };
}

const BOARD_TITLE: Record<Locale, string> = { uz: 'JDOP tahririyati', ru: 'Редколлегия JDOP', en: 'JDOP Editorial Board' };

const BOARD_ROLE: Record<JournalBoardMember['role'], Record<Locale, string>> = {
  'editor-in-chief': { uz: 'JDOP bosh muharriri', ru: 'главный редактор JDOP', en: 'Editor-in-Chief of JDOP' },
  deputy: { uz: "JDOP bosh muharriri o'rinbosari", ru: 'заместитель главного редактора JDOP', en: 'Deputy Editor-in-Chief of JDOP' },
  member: { uz: "JDOP tahririyat hay'ati a'zosi", ru: 'член редколлегии JDOP', en: 'JDOP editorial board member' },
};

/** Full name first; a long three-part name drops the journal name before it loses a part of itself. */
function boardTitle(name: string, locale: Locale): string {
  const full = `${name} | ${BOARD_TITLE[locale]}`;
  return full.length <= 60 ? full : `${name} | ${JOURNAL_SHORT_NAME}`;
}

function clipWords(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:«(—–-]+$/, '')}…`;
}

function boardMemberHead(locale: Locale, member: JournalBoardMember): Pick<JournalHead, 'title' | 'description' | 'keywords' | 'ogImage' | 'jsonLd'> {
  const name = member.name[locale];
  const url = absoluteUrl(journalBoardPath(locale, member.id));
  return {
    title: boardTitle(name, locale),
    description: clipWords(`${name}, ${BOARD_ROLE[member.role][locale]}: ${member.position[locale]}`, 158),
    keywords: [...new Set([name, member.name.ru, member.name.en, JOURNAL_NAME, BOARD_TITLE[locale]])].join(', '),
    ogImage: member.photo,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        inLanguage: IN_LANGUAGE[locale],
        isPartOf: periodicalSchema(),
        mainEntity: {
          '@type': 'Person',
          '@id': `${SITE_ORIGIN}${journalBoardPath('en', member.id)}#person`,
          name,
          alternateName: [member.name.uz, member.name.ru, member.name.en].filter((value, index, all) => value !== name && all.indexOf(value) === index),
          description: member.position[locale],
          image: absoluteUrl(member.photo),
          url,
          ...(member.orcid ? { sameAs: [`https://orcid.org/${member.orcid}`] } : {}),
        },
      },
    ],
  };
}

export function resolveJournalHead(locale: Locale, route: JournalRoute): JournalHead {
  const d = DICTIONARY[locale] as Record<string, string>;
  const home = { name: d.navHome, path: pagePath(locale, 'home') };
  const journalCrumb = { name: JOURNAL_NAME, path: journalPath(locale) };
  const empty: JournalHead = { notFound: false, ogType: 'website', breadcrumbs: [], jsonLd: [], metaTags: [] };

  if (route.extra) return { ...empty, notFound: true };

  if (route.boardId) {
    const member = findJournalBoardMember(route.boardId);
    if (!member) return { ...empty, notFound: true };
    return {
      ...empty,
      ...boardMemberHead(locale, member),
      breadcrumbs: [home, journalCrumb, { name: member.name[locale], path: '' }],
    };
  }

  if (route.serviceId) {
    const service = findJournalService(route.serviceId);
    if (!service) return { ...empty, notFound: true };
    const url = absoluteUrl(journalServicePath(locale, service.id));
    return {
      ...empty,
      title: service.seoTitle[locale],
      description: service.seoDescription[locale],
      keywords: [service.title[locale], service.short[locale], JOURNAL_NAME, JOURNAL_SHORT_NAME].join(', '),
      breadcrumbs: [home, journalCrumb, { name: service.short[locale], path: '' }],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${url}#service`,
          name: service.title[locale],
          description: service.seoDescription[locale],
          url,
          inLanguage: IN_LANGUAGE[locale],
          areaServed: 'UZ',
          provider: periodicalSchema(),
        },
      ],
    };
  }

  if (!route.issueId) {
    const latest = Object.keys(JOURNAL_PUBLISHED_ISSUES)[0];
    return {
      ...empty,
      ogImage: JOURNAL_PUBLISHED_ISSUES[latest]?.cover,
      breadcrumbs: [home, { name: JOURNAL_NAME, path: '' }],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          ...periodicalSchema(),
          url: absoluteUrl(journalPath(locale)),
          description: JOURNAL_LABEL[locale],
          hasPart: Object.keys(JOURNAL_PUBLISHED_ISSUES).map((id) => ({
            '@type': 'PublicationIssue',
            '@id': `${absoluteUrl(journalIssuePath(locale, id))}#issue`,
            issueNumber: String(JOURNAL_PUBLISHED_ISSUES[id].number),
            datePublished: String(JOURNAL_PUBLISHED_ISSUES[id].year),
            url: absoluteUrl(journalIssuePath(locale, id)),
          })),
        },
      ],
    };
  }

  const issue = JOURNAL_PUBLISHED_ISSUES[route.issueId];
  // Only /journal/{issue} and /journal/{issue}/{article}: anything deeper is not a page.
  if (!issue) return { ...empty, notFound: true };
  const issueLabel = journalIssueLabel(locale, issue.year, issue.number);
  const issueCrumb = { name: issueLabel, path: journalIssuePath(locale, route.issueId) };
  const articles = journalArticlesOfIssue(route.issueId);

  if (!route.articleSlug) {
    return {
      ...empty,
      title: ISSUE_TITLE[locale](issue.year, issue.number),
      description: ISSUE_DESC[locale](issueLabel, articles.length, issue.pageCount),
      keywords: [JOURNAL_NAME, JOURNAL_SHORT_NAME, `ISSN ${JOURNAL_ISSN}`, issueLabel, ...articles.flatMap((a) => (pickJournalText(a.keywords, locale, a.textLang) ?? []).slice(0, 2))]
        .filter((value, index, all) => all.indexOf(value) === index)
        .slice(0, 16)
        .join(', '),
      ogImage: issue.cover,
      breadcrumbs: [home, journalCrumb, { name: issueLabel, path: '' }],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          ...issueSchema(locale, route.issueId),
          hasPart: articles.map((article) => ({
            '@type': 'ScholarlyArticle',
            headline: pickJournalText(article.title, locale, article.textLang),
            url: absoluteUrl(journalArticlePath(locale, route.issueId!, article.slug)),
            pageStart: String(article.firstPage),
            pageEnd: String(article.lastPage),
          })),
        },
      ],
      metaTags: [
        { name: 'citation_journal_title', content: JOURNAL_NAME },
        { name: 'citation_issn', content: JOURNAL_ISSN },
        { name: 'citation_issue', content: String(issue.number) },
        { name: 'citation_publication_date', content: String(issue.year) },
        { name: 'citation_pdf_url', content: absoluteUrl(issue.pdf) },
      ],
    };
  }

  const article = findJournalArticleHead(route.issueId, route.articleSlug);
  if (!article) return { ...empty, notFound: true };

  const title = pickJournalText(article.title, locale, article.textLang) ?? '';
  const authors = pickJournalText(article.authors, locale, article.textLang) ?? [];
  const summary = pickJournalText(article.summary, locale, article.textLang) ?? '';
  const keywords = pickJournalText(article.keywords, locale, article.textLang) ?? [];
  const pageUrl = absoluteUrl(journalArticlePath(locale, route.issueId, article.slug));
  const pdfUrl = absoluteUrl(article.pdf);
  // Scholar wants the title and authors in the language of the full text.
  const textTitle = article.title[article.textLang] ?? title;
  const textAuthors = article.authors[article.textLang] ?? authors;
  const textKeywords = article.keywords[article.textLang] ?? keywords;

  const metaTags: JournalMetaTag[] = [
    { name: 'citation_title', content: textTitle },
    ...textAuthors.map((name) => ({ name: 'citation_author', content: name })),
    { name: 'citation_publication_date', content: String(issue.year) },
    { name: 'citation_journal_title', content: JOURNAL_NAME },
    { name: 'citation_journal_abbrev', content: JOURNAL_SHORT_NAME },
    { name: 'citation_issn', content: JOURNAL_ISSN },
    { name: 'citation_issue', content: String(issue.number) },
    { name: 'citation_firstpage', content: String(article.firstPage) },
    { name: 'citation_lastpage', content: String(article.lastPage) },
    { name: 'citation_language', content: LANG_CODE[article.textLang] },
    { name: 'citation_pdf_url', content: pdfUrl },
    { name: 'citation_abstract_html_url', content: pageUrl },
    ...(textKeywords.length ? [{ name: 'citation_keywords', content: textKeywords.join('; ') }] : []),
  ];

  return {
    ...empty,
    title: paperTitle(title),
    description: summary,
    keywords: [...keywords, JOURNAL_NAME].join(', '),
    ogType: 'article',
    ogImage: issue.cover,
    breadcrumbs: [home, journalCrumb, issueCrumb, { name: title, path: '' }],
    metaTags,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ScholarlyArticle',
        '@id': `${pageUrl}#article`,
        headline: title.length > 110 ? `${title.slice(0, 107).replace(/\s+\S*$/, '')}…` : title,
        name: title,
        alternativeHeadline: Object.entries(article.title)
          .filter(([lang]) => lang !== locale)
          .map(([, value]) => value),
        author: authors.map((name, index) => ({
          '@type': 'Person',
          name,
          ...(article.orcid[index] ? { sameAs: `https://orcid.org/${article.orcid[index]}` } : {}),
        })),
        abstract: summary,
        keywords: keywords.join(', '),
        inLanguage: IN_LANGUAGE[locale],
        datePublished: String(issue.year),
        pageStart: String(article.firstPage),
        pageEnd: String(article.lastPage),
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        encoding: { '@type': 'MediaObject', contentUrl: pdfUrl, encodingFormat: 'application/pdf' },
        isPartOf: issueSchema(locale, route.issueId),
        image: absoluteUrl(issue.cover),
      },
    ],
  };
}
