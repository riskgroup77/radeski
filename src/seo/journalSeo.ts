/*
 * Page head for /journal pages: title, description, breadcrumbs, JSON-LD (Periodical,
 * PublicationIssue, ScholarlyArticle) and the Highwire citation_* tags Google Scholar reads.
 */
import type { Locale } from '../types';
import { JDOP_ARTICLE_HEADS } from '../data/journal/jdopArticleHeads';
import {
  JOURNAL_ISSN,
  JOURNAL_NAME,
  JOURNAL_PUBLISHED_ISSUES,
  JOURNAL_SHORT_NAME,
  journalArticlePath,
  journalIssueLabel,
  journalIssuePath,
  journalPath,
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

export function resolveJournalHead(locale: Locale, route: JournalRoute): JournalHead {
  const d = DICTIONARY[locale] as Record<string, string>;
  const home = { name: d.navHome, path: pagePath(locale, 'home') };
  const journalCrumb = { name: JOURNAL_NAME, path: journalPath(locale) };
  const empty: JournalHead = { notFound: false, ogType: 'website', breadcrumbs: [], jsonLd: [], metaTags: [] };

  if (route.extra) return { ...empty, notFound: true };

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
