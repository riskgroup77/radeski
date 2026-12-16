import type { Locale } from '../../types';
import type { JournalArticle, JournalArticleType, JournalBoardMember, JournalLang, JournalRubric } from '../../data/journal/journalTypes';
import { JOURNAL_ISSN, JOURNAL_NAME } from '../../data/journal/journalRoutes';

type T = Record<Locale, string>;
const L = (uz: string, ru: string, en: string): T => ({ uz, ru, en });

export const UI = {
  kicker: L('Ilmiy-amaliy jurnal', 'Научно-практический журнал', 'Scientific and practical journal'),
  heroText: L(
    "Dermatologiya, teri o'smalari, dermatoskopiya va teri patologiyasi bo'yicha ilmiy maqolalar. Har bir maqola rus, o'zbek va ingliz tillarida annotatsiya bilan, to'liq matni PDF'da.",
    'Научные статьи по дерматологии, опухолям кожи, дерматоскопии и патологии кожи. У каждой статьи — аннотация на русском, узбекском и английском языках и полный текст в PDF.',
    'Research papers on dermatology, skin tumours, dermoscopy and skin pathology. Every paper has an abstract in Russian, Uzbek and English and the full text as a PDF.',
  ),
  readIssue: L("Joriy sonni o'qish", 'Читать текущий выпуск', 'Read the current issue'),
  forAuthors: L('Mualliflar uchun', 'Авторам', 'For authors'),
  downloadIssue: L("To'liq sonni yuklab olish", 'Скачать выпуск целиком', 'Download the full issue'),
  statIssn: L('ISSN', 'ISSN', 'ISSN'),
  statSince: L("Ro'yxatdan o'tgan", 'Зарегистрирован', 'Registered'),
  statIssues: L('Son', 'Выпуски', 'Issues'),
  statLangs: L('Tillar', 'Языки', 'Languages'),
  statBoard: L("Tahririyat a'zolari", 'Члены редколлегии', 'Editorial board'),
  currentIssue: L('Joriy son', 'Текущий выпуск', 'Current issue'),
  contents: L('Mundarija', 'Содержание', 'Contents'),
  all: L('Hammasi', 'Все', 'All'),
  archive: L('Sonlar arxivi', 'Архив выпусков', 'Issue archive'),
  articlesCount: L('ta maqola', 'статей', 'papers'),
  pagesCount: L('bet', 'стр.', 'pages'),
  soon: L('Tez orada', 'Скоро', 'Coming soon'),
  special: L('Maxsus son', 'Спецвыпуск', 'Special issue'),
  newIssue: L('Yangi son', 'Новый выпуск', 'Latest issue'),
  about: L('Jurnal haqida', 'О журнале', 'About the journal'),
  focus: L("Asosiy yo'nalishlar", 'Основные направления', 'Scope'),
  board: L("Tahririyat hay'ati", 'Редакционная коллегия', 'Editorial board'),
  editorInChief: L('Bosh muharrir', 'Главный редактор', 'Editor-in-Chief'),
  deputy: L("Bosh muharrir o'rinbosari", 'Заместитель главного редактора', 'Deputy Editor-in-Chief'),
  members: L("Tahririyat hay'ati a'zolari", 'Члены редакционной коллегии', 'Members of the editorial board'),
  boardMember: L("Tahririyat hay'ati a'zosi", 'Член редакционной коллегии', 'Editorial board member'),
  more: L('Batafsil', 'Подробнее', 'View profile'),
  bio: L('Biografiya', 'Биография', 'Biography'),
  career: L('Ish faoliyati', 'Карьера', 'Career'),
  education: L("Ta'lim va ilmiy darajalar", 'Образование и учёные степени', 'Education and degrees'),
  present: L('hozirgacha', 'наст. время', 'present'),
  interests: L("Ilmiy yo'nalishlari", 'Научные интересы', 'Research interests'),
  memberships: L("Jamiyatlar va kengashlarga a'zolik", 'Членство в обществах и советах', 'Memberships'),
  awards: L('Mukofotlar va unvonlar', 'Награды и звания', 'Awards and honours'),
  publications: L('Tanlangan nashrlar', 'Избранные публикации', 'Selected publications'),
  papersHere: L('Jurnaldagi maqolalari', 'Статьи в журнале', 'Papers in the journal'),
  sources: L('Manbalar', 'Источники', 'Sources'),
  sourcesNote: L(
    "Ma'lumotlar ochiq manbalardan olingan, 2026-yil dekabr holatiga. Aniqlik kiritish uchun tahririyatga yozing.",
    'Сведения из открытых источников по состоянию на декабрь 2026 года. Чтобы уточнить их, напишите в редакцию.',
    'Compiled from open sources as of December 2026. To correct anything, write to the editorial office.',
  ),
  memberNote: L(
    "Ma'lumotlarni hay'at a'zosi taqdim etgan va ochiq manbalar bilan to'ldirilgan, 2026-yil dekabr holatiga.",
    'Сведения предоставлены членом редколлегии и дополнены по открытым источникам, по состоянию на декабрь 2026 года.',
    'Supplied by the board member and supplemented from open sources, as of December 2026.',
  ),
  allMembers: L("Barcha a'zolar", 'Все члены редколлегии', 'All members'),
  prevMember: L('Oldingi', 'Предыдущий', 'Previous'),
  nextMember: L('Keyingi', 'Следующий', 'Next'),
  contacts: L('Aloqa', 'Контакты', 'Contacts'),
  founderAddress: L('Muassis manzili', 'Адрес учредителя', 'Founder address'),
  editorialOffice: L('Tahririyat manzili', 'Адрес редакции', 'Editorial office'),
  phone: L('Telefon', 'Телефон', 'Phone'),
  fax: L('Faks', 'Факс', 'Fax'),
  authorsTitle: L('Mualliflar uchun', 'Авторам', 'For authors'),
  authorsIntro: L(
    "Jurnalda maqolalar quyidagi tuzilishda chop etiladi. Maqola yuborish va savollar uchun tahririyatga yozing.",
    'Статьи в журнале публикуются в следующем формате. Для подачи статьи и по вопросам публикации пишите в редакцию.',
    'Papers in the journal follow the format below. To submit a paper or ask about publication, write to the editorial office.',
  ),
  authorsRules: [
    L(
      "Sarlavha, mualliflar, muassasa, annotatsiya va kalit so'zlar — rus, o'zbek va ingliz tillarida",
      'Название, авторы, учреждение, аннотация и ключевые слова — на русском, узбекском и английском языках',
      'Title, authors, institution, abstract and keywords in Russian, Uzbek and English',
    ),
    L('Har bir muallifning ORCID raqami', 'ORCID каждого автора', 'An ORCID iD for every author'),
    L(
      'Tuzilma: kirish, maqsad, material va usullar, natijalar, xulosa',
      'Структура: введение, цель, материалы и методы, результаты, выводы',
      'Structure: introduction, aim, materials and methods, results, conclusions',
    ),
    L("Adabiyotlar ro'yxati (DOI yoki PMID bilan)", 'Список литературы (с DOI или PMID)', 'References (with DOI or PMID)'),
    L(
      "Format: A4, Times New Roman 12 pt, yakka interval, chegaralar 2 sm",
      'Оформление: A4, Times New Roman 12 pt, одинарный интервал, поля 2 см',
      'Layout: A4, Times New Roman 12 pt, single spacing, 2 cm margins',
    ),
  ],
  writeToEditors: L('Tahririyatga yozish', 'Написать в редакцию', 'Write to the editors'),
  pages: L('betlar', 'стр.', 'pp.'),
  pdf: L('PDF', 'PDF', 'PDF'),
  articlePdf: L('Maqola PDF', 'PDF статьи', 'Paper PDF'),
  abstract: L('Annotatsiya', 'Аннотация', 'Abstract'),
  keywords: L("Kalit so'zlar", 'Ключевые слова', 'Keywords'),
  references: L('Adabiyotlar', 'Литература', 'References'),
  cite: L('Iqtibos keltirish', 'Цитировать', 'Cite'),
  copy: L('Nusxa olish', 'Копировать', 'Copy'),
  copied: L('Nusxa olindi', 'Скопировано', 'Copied'),
  issue: L('Son', 'Выпуск', 'Issue'),
  textLanguage: L('Maqola matni', 'Язык статьи', 'Full text'),
  otherTitles: L('Boshqa tillarda', 'На других языках', 'In other languages'),
  affiliations: L('Muassasa', 'Учреждение', 'Affiliation'),
  prev: L('Oldingi maqola', 'Предыдущая статья', 'Previous paper'),
  next: L('Keyingi maqola', 'Следующая статья', 'Next paper'),
  backToIssue: L('Son mundarijasi', 'Содержание выпуска', 'Issue contents'),
  issueFacts: L("Son ma'lumotlari", 'О выпуске', 'About this issue'),
  issueOpen: L('Mundarijani ochish', 'Открыть содержание', 'Open contents'),
  inThisIssue: L('Shu sondagi boshqa maqolalar', 'Другие статьи выпуска', 'More from this issue'),
};

export const LANG_NAME: Record<JournalLang, T> = {
  ru: L('Ruscha', 'Русский', 'Russian'),
  uz: L("O'zbekcha", 'Узбекский', 'Uzbek'),
  en: L('Inglizcha', 'Английский', 'English'),
};

export const TYPE_LABEL: Record<JournalArticleType, T> = {
  review: L('Adabiyotlar sharhi', 'Обзор литературы', 'Review'),
  original: L('Ilmiy maqola', 'Оригинальная статья', 'Original article'),
  case: L('Klinik holat', 'Клинический случай', 'Case report'),
};

export const RUBRIC_LABEL: Record<JournalRubric, T> = {
  oncology: L('Dermatoonkologiya va dermatopatologiya', 'Дерматоонкология и дерматопатология', 'Dermato-oncology and dermatopathology'),
  inflammatory: L("Yallig'lanishli dermatozlar", 'Воспалительные дерматозы', 'Inflammatory dermatoses'),
  systemic: L('Tizimli va immunologik holatlar', 'Системные и иммунологические', 'Systemic and immunological'),
};

export function boardRole(member: JournalBoardMember, locale: Locale): string {
  if (member.role === 'editor-in-chief') return UI.editorInChief[locale];
  return member.role === 'deputy' ? UI.deputy[locale] : UI.boardMember[locale];
}

/** Which language version to show first on a page in this locale. */
export function versionLang(article: JournalArticle, locale: Locale): JournalLang {
  if (article.versions[locale]) return locale;
  return article.textLang;
}

export function articleTitle(article: JournalArticle, locale: Locale): string {
  return article.versions[versionLang(article, locale)]!.title;
}

export function authorNames(article: JournalArticle, lang: JournalLang): string[] {
  return article.authors.map((author) => author[lang] ?? author.en ?? author.ru ?? author.uz ?? '');
}

const stripSup = (value: string) => value.replace(/[¹²³]/g, '').trim();

export function formatBytes(bytes: number, locale: Locale): string {
  const mb = bytes / 1024 / 1024;
  const value = mb >= 1 ? mb.toFixed(1) : (bytes / 1024).toFixed(0);
  const unit = mb >= 1 ? (locale === 'ru' ? 'МБ' : 'MB') : locale === 'ru' ? 'КБ' : 'KB';
  return `${value.replace('.', locale === 'en' ? '.' : ',')} ${unit}`;
}

/** "Aliev A.Sh." → "Aliev, A. Sh." */
function apaName(name: string): string {
  const match = stripSup(name).match(/^(\S+)\s+(.+)$/);
  if (!match) return stripSup(name);
  const initials = match[2].replace(/\.(?=\S)/g, '. ').trim();
  return `${match[1]}, ${initials}`;
}

export function citations(article: JournalArticle, issue: { year: number; number: number }, url: string) {
  const textLang = article.textLang;
  const textVersion = article.versions[textLang]!;
  const enVersion = article.versions.en ?? textVersion;
  const pagesRange = `${article.firstPage}–${article.lastPage}`;
  const textAuthors = authorNames(article, textLang).map(stripSup);
  const enAuthors = authorNames(article, 'en').map(stripSup);
  const pageWord = textLang === 'ru' ? 'С.' : 'B.';
  const gost = `${textAuthors.join(', ')} ${textVersion.title} // ${JOURNAL_NAME}. — ${issue.year}. — № ${issue.number}. — ${pageWord} ${pagesRange}.`;
  const apaAuthors = enAuthors.map(apaName);
  const apaList =
    apaAuthors.length > 1 ? `${apaAuthors.slice(0, -1).join(', ')}, & ${apaAuthors[apaAuthors.length - 1]}` : apaAuthors[0];
  const apa = `${apaList} (${issue.year}). ${enVersion.title}. ${JOURNAL_NAME}, (${issue.number}), ${pagesRange}. ${url}`;
  const bibtex = [
    `@article{jdop${issue.year}-${issue.number}-${article.order},`,
    `  title   = {${enVersion.title}},`,
    `  author  = {${enAuthors.map(apaName).join(' and ')}},`,
    `  journal = {${JOURNAL_NAME}},`,
    `  year    = {${issue.year}},`,
    `  number  = {${issue.number}},`,
    `  pages   = {${article.firstPage}--${article.lastPage}},`,
    `  issn    = {${JOURNAL_ISSN}},`,
    `  url     = {${url}}`,
    '}',
  ].join('\n');
  return { gost, apa, bibtex };
}
