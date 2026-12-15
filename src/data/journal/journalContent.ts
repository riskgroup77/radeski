/*
 * Journal of Dermatooncopathology (JDOP): facts printed on the issue's title page and editorial
 * pages and the issues on the site. Article metadata: jdop2026n2Articles.ts; editorial board:
 * journalBoard.ts.
 */
import type { JournalIssue, L3 } from './journalTypes';
import { JDOP_2026_2_ARTICLES } from './jdop2026n2Articles';

const L = (uz: string, ru: string, en: string): L3 => ({ uz, ru, en });

export const JOURNAL_INFO = {
  shortName: 'JDOP',
  name: 'Journal of Dermatooncopathology',
  localNames: { ru: 'Дерматоонкопатология', uz: 'Dermatoonkopatologiya', en: 'Dermatooncopathology' },
  issn: '2181-4627',
  registration: {
    date: '2023-01-25',
    certificate: '060124',
    text: L(
      "Jurnal O'zbekiston Respublikasi Prezidenti Administratsiyasi huzuridagi Axborot va ommaviy kommunikatsiyalar agentligida 2023-yil 25-yanvarda ro'yxatdan o'tgan (guvohnoma № 060124).",
      'Журнал зарегистрирован Агентством информации и массовых коммуникаций при Администрации Президента Республики Узбекистан 25 января 2023 г. (регистрационное свидетельство № 060124).',
      'Registered with the Agency of Information and Mass Communications under the Administration of the President of the Republic of Uzbekistan on 25 January 2023 (certificate No. 060124).',
    ),
  },
  languages: ['ru', 'uz', 'en'] as const,
  founderAddress: {
    address: L("Farg'ona shahri, Yangi Turon ko'chasi, 2-a uy", 'г. Фергана, ул. Янги Турон, дом 2-а', 'Yangi Turon street 2a, Fergana'),
    emails: ['info@fjsti.uz', 'fmioz@mail.ru'],
  },
  editorialOffice: {
    address: L(
      "Toshkent tibbiyot akademiyasi, 100109, Toshkent, Olmazor tumani, Farobiy ko'chasi, 2",
      'Ташкентская медицинская академия, 100109, Ташкент, Алмазарский район, ул. Фараби, 2',
      'Tashkent Medical Academy, 2 Farobiy street, Almazar district, Tashkent 100109',
    ),
    phone: '+998 78 150-78-25',
    fax: '+998 78 150-78-28',
    email: 'asmehrid@gmail.com',
  },
  /** From the editor-in-chief's introduction to the first issue. */
  about: L(
    "Dermatoonkopatologiya bir nechta tibbiy fanlar — dermatologiya, onkologiya, patologik anatomiya, molekulyar biologiya va genetika tutashgan joyda turadi. Jurnal fundamental va klinik tadqiqotlar natijalari, analitik sharhlar, noyob klinik holatlar va munozarali materiallar uchun ochiq ilmiy maydon sifatida tashkil etilgan.",
    'Дерматоонкопатология находится на стыке нескольких медицинских дисциплин — дерматологии, онкологии, патологической анатомии, молекулярной биологии и генетики. Журнал задуман как открытая научная площадка для публикации результатов фундаментальных и клинических исследований, аналитических обзоров, редких клинических случаев и дискуссионных материалов.',
    'Dermatooncopathology lies at the junction of several medical disciplines — dermatology, oncology, pathological anatomy, molecular biology and genetics. The journal is an open scientific platform for the results of fundamental and clinical research, analytical reviews, rare clinical cases and discussion papers.',
  ),
  focus: [
    L("Teri o'smalarining erta diagnostikasi", 'Ранняя диагностика опухолей кожи', 'Early diagnosis of skin tumours'),
    L('Kanserogenezning molekulyar mexanizmlari', 'Молекулярные механизмы канцерогенеза', 'Molecular mechanisms of carcinogenesis'),
    L('Morfologik va immunogistokimyoviy verifikatsiya', 'Морфологическая и иммуногистохимическая верификация', 'Morphological and immunohistochemical verification'),
    L('Dermatoskopiya va dermatopatologiya', 'Дерматоскопия и дерматопатология', 'Dermoscopy and dermatopathology'),
    L('Innovatsion davolash va shaxsiylashtirilgan tibbiyot', 'Инновационное лечение и персонализированная медицина', 'Innovative treatment and personalised medicine'),
    L("Yallig'lanishli va tizimli dermatozlar", 'Воспалительные и системные дерматозы', 'Inflammatory and systemic dermatoses'),
  ],
};

export const JOURNAL_ISSUES: JournalIssue[] = [
  {
    id: '2026-2',
    year: 2026,
    number: 2,
    label: L('№2 · 2026', '№2 · 2026', 'No. 2 · 2026'),
    note: L(
      "13 ta ilmiy maqola: atopik dermatit, vitiligo, psoriaz, aktinik keratoz, bazal hujayrali rak, teri metastazlari va boshqalar.",
      '13 научных статей: атопический дерматит, витилиго, псориаз, актинический кератоз, базальноклеточный рак, кожные метастазы и другие.',
      '13 papers: atopic dermatitis, vitiligo, psoriasis, actinic keratosis, basal cell carcinoma, cutaneous metastases and more.',
    ),
    pageCount: 73,
    cover: { webp: '/journal/2026-2/cover.webp', jpg: '/journal/2026-2/cover.jpg' },
    pdf: { href: '/journal/2026-2/jdop-2026-2.pdf', bytes: 2235885 },
    articles: JDOP_2026_2_ARTICLES,
  },
  {
    id: '2026-1',
    year: 2026,
    number: 1,
    special: true,
    label: L('№1 · 2026', '№1 · 2026', 'No. 1 · 2026'),
    note: L(
      "Maxsus son: «Amaliy dermatovenerologiyaning zamonaviy muammolari» konferensiyasi materiallari. Son materiallari tez orada joylanadi.",
      'Спецвыпуск: материалы конференции «Современные проблемы прикладной дерматовенерологии». Материалы выпуска скоро будут размещены.',
      'Special issue: proceedings of the conference "Current Problems of Applied Dermatovenereology". The issue will be added soon.',
    ),
    pageCount: 97,
    articles: [],
  },
];

export const CURRENT_JOURNAL_ISSUE = JOURNAL_ISSUES[0];

export function findJournalIssue(id: string | null | undefined): JournalIssue | null {
  if (!id) return null;
  return JOURNAL_ISSUES.find((issue) => issue.id === id && issue.articles.length > 0) ?? null;
}
