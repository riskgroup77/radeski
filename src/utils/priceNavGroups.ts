import type { Locale, PriceItem } from '../types';
import { getPriceCategoryLabel, PRICE_CATEGORY_ORDER } from '../data/priceCategoryLabels';

type L = Record<Locale, string>;

export type PriceNavCategory = {
  id: string;
  label: string;
  /** Lowest non-zero price in the section, when the price list has loaded. */
  minPrice: number | null;
  count: number;
};

export type PriceNavGroup = {
  id: string;
  label: L;
  categories: PriceNavCategory[];
};

/**
 * The header "Prices" menu: the price list's ~50 sections gathered into a few groups a
 * visitor recognises. A section missing here (a new one added in the CMS) goes to "Other".
 */
const GROUPS: { id: string; label: L; categories: string[] }[] = [
  {
    id: 'konsultatsiya',
    label: { uz: 'Konsultatsiya va davolash', ru: 'Консультации и лечение', en: 'Consultations and treatment' },
    categories: [
      'dermatologiya',
      'trihologiya',
      'trihologiya-2',
      'dermatoonkologiya',
      'dermatoonkologiya-2',
      'dermatokosmetolog',
      'podolog',
      'podologiya',
      'allergo-proba-10-punktov',
      'pasport-kozhi',
      'fizioterapiya',
      'dnevnoy-statsionar',
    ],
  },
  {
    id: 'xirurgiya',
    label: {
      uz: "Xirurgiya va o'smalarni olib tashlash",
      ru: 'Хирургия и удаление образований',
      en: 'Surgery and growth removal',
    },
    categories: [
      'hirurgicheskaya-dematologiya',
      'lazernoe-udalenie-dobrokachestvennyh-novoobrazovaniy-na-deka-smarxide-punto-so2-lazere',
      'kriohirurgiya',
      'transplantatsiya-melanotsitov',
    ],
  },
  {
    id: 'lazer',
    label: { uz: 'Lazer va apparat muolajalari', ru: 'Лазерные и аппаратные процедуры', en: 'Laser and device treatments' },
    categories: [
      'lazernaya-epilyatsiya',
      'lazernaya-ablyatsionnaya-shlifovka-kozhi-poverhnostnaya',
      'lazernaya-ablyatsionnaya-shlifovka-kozhi-srednyaya',
      'lazernaya-ablyatsionnaya-shlifovka-kozhi-glubokaya',
      'derma-v-sosudistyy-lazer-lechenie-sosudistyh-zvezdochek-kuperoza-i-rozatsii',
      'hooywood-spectra-lechenie-pigmentatsii-post-akne',
      'fotoomolozhenie-ipl-lumecca',
      'morpheus-8-mikroigolchatyy-rf-lifting',
      'healinte-fotodinamicheskoe-omolozhenie',
    ],
  },
  {
    id: 'kosmetologiya',
    label: { uz: 'Kosmetologiya', ru: 'Косметология', en: 'Cosmetology' },
    categories: ['inektsionnaya-kosmetologiya', 'teosyal', 'rejuran', 'esteticheskaya-kosmetologiya', 'pigmentatsiya'],
  },
  {
    id: 'daavlin',
    label: { uz: 'Daavlin fototerapiya', ru: 'Фототерапия Daavlin', en: 'Daavlin phototherapy' },
    categories: ['daavlin-neolux', 'm-series', '1-series', 'daavlin-dermapal', 'eksimer', 'arenda-apparatov'],
  },
  {
    id: 'laboratoriya',
    label: { uz: 'Laboratoriya tahlillari', ru: 'Лабораторные анализы', en: 'Laboratory tests' },
    categories: PRICE_CATEGORY_ORDER.filter((id) => id.startsWith('laboratoriya')),
  },
  {
    id: 'vositalar',
    label: { uz: 'Kosmetik vositalar', ru: 'Косметические средства', en: 'Skincare products' },
    categories: [
      'kosmeticheskie-sredstva',
      'lrp-antigelios-spf',
      'lrp-tsikoplast-lipikar',
      'cerave',
      'vichi-dercos',
      'vichi-uhodovaya-kosmetika',
    ],
  },
];

const OTHER_GROUP: L = { uz: 'Boshqa xizmatlar', ru: 'Другие услуги', en: 'Other services' };

/** "Laboratoriya: gormonal tahlillar" → "Gormonal tahlillar" inside the Laboratory group. */
function sectionLabel(categoryId: string, groupId: string, locale: Locale): string {
  const label = getPriceCategoryLabel(categoryId, locale);
  if (groupId !== 'laboratoriya') return label;
  const short = label.replace(/^(laboratoriya|лаборатория|laboratory)\s*:\s*/i, '');
  return short.charAt(0).toUpperCase() + short.slice(1);
}

/**
 * Groups for the menu. With the price list loaded, only sections that have prices are shown,
 * each with its lowest price; before it loads every known section is listed without prices.
 */
export function buildPriceNavGroups(prices: PriceItem[], locale: Locale): PriceNavGroup[] {
  const stats = new Map<string, { min: number | null; count: number }>();
  for (const item of prices) {
    const entry = stats.get(item.category) ?? { min: null, count: 0 };
    entry.count += 1;
    const value = item.priceValue;
    if (typeof value === 'number' && value > 0 && (entry.min === null || value < entry.min)) entry.min = value;
    stats.set(item.category, entry);
  }
  const loaded = stats.size > 0;
  const grouped = new Set<string>();

  const toCategory = (id: string, groupId: string): PriceNavCategory => ({
    id,
    label: sectionLabel(id, groupId, locale),
    minPrice: stats.get(id)?.min ?? null,
    count: stats.get(id)?.count ?? 0,
  });

  const groups: PriceNavGroup[] = GROUPS.map((group) => {
    group.categories.forEach((id) => grouped.add(id));
    return {
      id: group.id,
      label: group.label,
      categories: group.categories
        .filter((id) => !loaded || stats.has(id))
        .map((id) => toCategory(id, group.id)),
    };
  });

  const others = [...stats.keys()].filter((id) => !grouped.has(id));
  if (others.length > 0) {
    groups.push({ id: 'boshqa', label: OTHER_GROUP, categories: others.map((id) => toCategory(id, 'boshqa')) });
  }

  return groups.filter((group) => group.categories.length > 0);
}

/** "100 000 so'mdan" / "от 100 000 сум" / "from 100,000 UZS". */
export function formatPriceFrom(value: number, locale: Locale): string {
  if (locale === 'en') return `from ${value.toLocaleString('en-US')} UZS`;
  const amount = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return locale === 'ru' ? `от ${amount} сум` : `${amount} so'mdan`;
}

/** Link to the price list showing one section (the page reads the hash). */
export function priceSectionHash(categoryId: string): string {
  return `#${encodeURIComponent(categoryId)}`;
}
