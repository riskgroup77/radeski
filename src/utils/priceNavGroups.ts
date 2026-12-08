import type { Locale, PriceItem, ServiceCategory } from '../types';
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
  /** 'direction': one of the Services menu's areas; 'extra': lab tests, skincare, other. */
  kind: 'direction' | 'extra';
  categories: PriceNavCategory[];
};

/**
 * The header "Prices" menu follows the Services menu: the same areas, in the same order and
 * with the same names, and hovering an area lists the price-list sections that belong to it.
 * Each section sits under the area its CMS rows are filed under (category_id), with two
 * exceptions: the podologist visit goes to nails and feet, and histology (pathomorphology)
 * also appears under dermatopathology. The trichologist visit includes trichoscopy, so the
 * Trichoscopy area shows it too.
 */
const DIRECTION_SECTIONS: Record<string, string[]> = {
  'apparatnaya-kosmetologiya': [
    'fotoomolozhenie-ipl-lumecca',
    'derma-v-sosudistyy-lazer-lechenie-sosudistyh-zvezdochek-kuperoza-i-rozatsii',
    'hooywood-spectra-lechenie-pigmentatsii-post-akne',
    'morpheus-8-mikroigolchatyy-rf-lifting',
    'healinte-fotodinamicheskoe-omolozhenie',
    'esteticheskaya-kosmetologiya',
    'daavlin-neolux',
    'm-series',
    '1-series',
    'daavlin-dermapal',
    'eksimer',
    'fizioterapiya',
    'arenda-apparatov',
  ],
  'clinika-patologii-nogtej': ['podolog', 'podologiya'],
  dermatologiya: ['dermatologiya', 'dermatokosmetolog', 'allergo-proba-10-punktov', 'dnevnoy-statsionar'],
  dermatoonkologiya: [
    'dermatoonkologiya',
    'dermatoonkologiya-2',
    'pasport-kozhi',
    'pigmentatsiya',
    'transplantatsiya-melanotsitov',
  ],
  dermatopatologiya: ['laboratoriya-patomorfologiya'],
  'hirurgicheskaya-dermatologiya': [
    'hirurgicheskaya-dematologiya',
    'hirurgicheskaya-dermatologiya',
    'lazernoe-udalenie-dobrokachestvennyh-novoobrazovaniy-na-deka-smarxide-punto-so2-lazere',
    'kriohirurgiya',
    'lazernaya-ablyatsionnaya-shlifovka-kozhi-poverhnostnaya',
    'lazernaya-ablyatsionnaya-shlifovka-kozhi-srednyaya',
    'lazernaya-ablyatsionnaya-shlifovka-kozhi-glubokaya',
  ],
  'in-ekcionnaya-kosmetologiya': ['inektsionnaya-kosmetologiya', 'teosyal', 'rejuran'],
  'lazernaya-epilyaciya': ['lazernaya-epilyatsiya'],
  'trihologiya-centr-lechenie-volos': ['trihologiya', 'trihologiya-2'],
  trixoskopiya: ['trihologiya'],
};

/** Sections that are not a medical area of their own: listed after the areas. */
const EXTRA_GROUPS: { id: string; label: L; categories: string[] }[] = [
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
 * Groups for the menu: every Services area (in the Services menu's order), then lab tests,
 * skincare and, if the CMS gained a section nobody placed yet, "Other services". With the
 * price list loaded, only sections that have prices are shown, each with its lowest price;
 * before it loads every known section is listed without prices. An area without priced
 * sections stays in the list (as a plain link to the price list), like it does in Services.
 */
export function buildPriceNavGroups(
  prices: PriceItem[],
  locale: Locale,
  serviceCategories: ServiceCategory[],
): PriceNavGroup[] {
  const stats = new Map<string, { min: number | null; count: number }>();
  for (const item of prices) {
    const entry = stats.get(item.category) ?? { min: null, count: 0 };
    entry.count += 1;
    const value = item.priceValue;
    if (typeof value === 'number' && value > 0 && (entry.min === null || value < entry.min)) entry.min = value;
    stats.set(item.category, entry);
  }
  const loaded = stats.size > 0;
  const placed = new Set<string>();

  const toCategories = (ids: string[], groupId: string): PriceNavCategory[] =>
    ids
      .filter((id) => !loaded || stats.has(id))
      .map((id) => ({
        id,
        label: sectionLabel(id, groupId, locale),
        minPrice: stats.get(id)?.min ?? null,
        count: stats.get(id)?.count ?? 0,
      }));

  const directions: PriceNavGroup[] = serviceCategories.map((category) => {
    const ids = DIRECTION_SECTIONS[category.id] ?? [];
    ids.forEach((id) => placed.add(id));
    const uz = category.title.uz;
    return {
      id: category.id,
      label: { uz, ru: category.title.ru || uz, en: category.title.en || uz },
      kind: 'direction',
      categories: toCategories(ids, category.id),
    };
  });

  const extras: PriceNavGroup[] = EXTRA_GROUPS.map((group): PriceNavGroup => {
    group.categories.forEach((id) => placed.add(id));
    return { id: group.id, label: group.label, kind: 'extra', categories: toCategories(group.categories, group.id) };
  }).filter((group) => group.categories.length > 0);

  const others = [...stats.keys()].filter((id) => !placed.has(id));
  if (others.length > 0) {
    extras.push({ id: 'boshqa', label: OTHER_GROUP, kind: 'extra', categories: toCategories(others, 'boshqa') });
  }

  return [...directions, ...extras];
}

/** "100 000 so'mdan" / "от 100 000 сум" / "from 100,000 UZS". */
export function formatPriceFrom(value: number, locale: Locale): string {
  if (locale === 'en') return `from ${value.toLocaleString('en-US')} UZS`;
  const amount = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return locale === 'ru' ? `от ${amount} сум` : `${amount} so'mdan`;
}

/** Hash prefix of a whole area (or extra group) on the price list: /uz/prices#soha-dermatologiya. */
export const PRICE_AREA_HASH_PREFIX = 'soha-';

/** Link to the price list showing every section of one menu area (the page reads the hash). */
export function priceAreaHash(groupId: string): string {
  return `#${PRICE_AREA_HASH_PREFIX}${encodeURIComponent(groupId)}`;
}

/** The menu area a price-list filter value names ("soha-dermatologiya"), if it names one. */
export function findPriceAreaGroup(filter: string, groups: PriceNavGroup[]): PriceNavGroup | null {
  if (!filter.startsWith(PRICE_AREA_HASH_PREFIX)) return null;
  const id = filter.slice(PRICE_AREA_HASH_PREFIX.length);
  return groups.find((group) => group.id === id) ?? null;
}

/** Link to the price list showing one section (the page reads the hash). */
export function priceSectionHash(categoryId: string): string {
  return `#${encodeURIComponent(categoryId)}`;
}
