import type { Locale, ServiceCategory } from '../types';
import type { ClinicBranch, ClinicVideo, TreatmentResult } from '../data/sitePagesContent';
import { pagePath } from '../routing/paths';
import { cleanVideoText, videoPath, videoRouteKey } from './videoMeta';
import { resolveBranchMapOpenUrl, resolveBranchTelHref } from './branchMap';

/**
 * Header menus for Videos, Results and Branches, built like the Prices menu: a list of
 * groups (for videos and results: the Services areas, in the Services order and with the
 * Services names); hovering a group lists its items, clicking a group or an item opens the
 * page on it.
 */

type L = Record<Locale, string>;

export type NavMediaItem = {
  id: string;
  label: string;
  /** Second line (a phone number, a duration...). */
  note?: string;
  /** No href: a line of information, not a link. */
  href?: string;
  /** Opens outside the site (map, phone): a plain <a>, not a router link. */
  external?: boolean;
};

export type NavMediaGroup = {
  id: string;
  label: string;
  href: string;
  kind: 'direction' | 'extra';
  items: NavMediaItem[];
};

/** /uz/videos#soha-dermatologiya, /uz/results#soha-dermatologiya: one area of the page. */
export const MEDIA_AREA_HASH_PREFIX = 'soha-';
/** /uz/results#natija-<id>: one result card. */
export const RESULT_HASH_PREFIX = 'natija-';
/** /uz/branches#filial-<id>: one branch card. */
export const BRANCH_HASH_PREFIX = 'filial-';

export function mediaAreaHash(areaId: string): string {
  return `#${MEDIA_AREA_HASH_PREFIX}${encodeURIComponent(areaId)}`;
}

/** The area id a page hash names ("soha-dermatologiya" → "dermatologiya"), if it names one. */
export function parseMediaAreaHash(hash: string): string | null {
  const value = decodeURIComponent(hash.replace(/^#/, '')).trim();
  return value.startsWith(MEDIA_AREA_HASH_PREFIX) ? value.slice(MEDIA_AREA_HASH_PREFIX.length) : null;
}

/** Items that are about the clinic itself (news, offers, patient stories): after the areas. */
export const CLINIC_LIFE_AREA = 'klinika';
const CLINIC_LIFE_LABEL: L = { uz: 'Klinika hayoti', ru: 'Жизнь клиники', en: 'Clinic life' };

/**
 * Areas by keyword, most specific first (laser hair removal is not hair loss, removing a mole
 * is dermato-oncology, phototherapy is dermatology). Matched against lower-case Uzbek and
 * Russian text with plain apostrophes.
 */
const AREA_RULES: { area: string; match: RegExp; exclude?: RegExp }[] = [
  { area: 'lazernaya-epilyaciya', match: /epilyats|epilyac|эпиляц|moveo|hair removal/ },
  { area: 'trixoskopiya', match: /trixoskop|trihoskop|трихоскоп|trichoscop/ },
  {
    area: 'trihologiya-centr-lechenie-volos',
    match: /soch|trix?olog|trihologi|трихолог|волос|alopes|alopec|алопец|soqol|kepak|перхот|bosh terisi|кожи головы/,
    exclude: /epilyats|эпиляц/,
  },
  {
    area: 'clinika-patologii-nogtej',
    match: /podolog|подолог|tirnoq|ногт|pedikyur|педикюр|tovon|пятк|mozol|мозол|qadoq|oyoq kafti|стоп[аыу]\b/,
  },
  {
    area: 'dermatoonkologiya',
    match: /onkolog|онколог|\bxol\b|xollar|xolni|nevus|невус|родинк|melanom|меланом|saraton|рак кожи|dermatoskop|дерматоскоп|bazaliom|базалиом/,
  },
  { area: 'dermatopatologiya', match: /gistolog|гистолог|biopsi|биопс|dermatopatolog|дерматопатолог/ },
  {
    area: 'hirurgicheskaya-dermatologiya',
    match: /jarroh|xirurg|хирург|co2|co₂|smartxide|olib tashla|удален|papillom|папиллом|kriodestr|криодестр|shlifov|шлифов|chandiq|рубц/,
  },
  {
    area: 'in-ekcionnaya-kosmetologiya',
    match: /botoks|ботокс|botulin|ботулин|filler|филлер|kontur|контур|biorevital|биоревит|mezoterap|мезотерап|inyeks|in'eks|инъекц|rejuran|teosyal|plazmolift|плазмолифт/,
  },
  {
    area: 'apparatnaya-kosmetologiya',
    match: /\bipl\b|apparat|аппарат|morpheus|hollywood|spectra|derma v|lumecca|piling|пилинг|karbon|карбон|fotoomolo|фотоомол|yuz tozala|чистк\S* лиц|lazer kosmetolog|лазерн\S* косметолог|janus|pigment|пигмент|sosud|сосуд|kuperoz|купероз|tomir|teri parvarish|уход\S* за кож/,
    exclude: /fototerap|фототерап/,
  },
  {
    area: 'dermatologiya',
    match: /dermatolog|дерматолог|psoriaz|псориаз|ekzema|экзем|akne|акне|vitiligo|витилиго|dermatit|дерматит|toshma|сыпь|qichish|зуд|fototerap|фототерап|uvb|daavlin|teri kasal|кожн\S* заболев|zamburug|грибок|giperhidroz|гипергидроз|terla|rozatse|розаце|allerg|аллерг/,
  },
  { area: 'apparatnaya-kosmetologiya', match: /kosmetolog|косметолог/ },
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/[‘’ʻʼ`]/g, "'");
}

/**
 * The Services area of an item: the CMS category decides when it names one, then the title,
 * then the title with the description. Nothing matched: clinic life.
 */
export function classifyServiceArea(texts: string[]): string {
  for (const raw of texts) {
    const text = normalize(raw);
    if (!text.trim()) continue;
    const rule = AREA_RULES.find((item) => item.match.test(text) && !item.exclude?.test(text));
    if (rule) return rule.area;
  }
  return CLINIC_LIFE_AREA;
}

export function videoServiceArea(video: ClinicVideo): string {
  const category = `${video.category.uz} ${video.category.ru}`;
  const title = `${video.title.uz} ${video.title.ru}`;
  return classifyServiceArea([category, title, `${title} ${video.description.uz} ${video.description.ru}`]);
}

export function resultServiceArea(result: TreatmentResult): string {
  const service = `${result.service.uz} ${result.service.ru}`;
  const title = `${result.title.uz} ${result.title.ru}`;
  return classifyServiceArea([service, title, `${title} ${result.description.uz} ${result.description.ru}`]);
}

function areaTitle(category: ServiceCategory, locale: Locale): string {
  return category.title[locale] || category.title.uz;
}

/** Areas that have items, in the Services order, then clinic life. */
function groupByArea<T>(
  items: T[],
  areaOf: (item: T) => string,
  serviceCategories: ServiceCategory[],
  locale: Locale,
  areaHref: (areaId: string) => string,
  toItem: (item: T) => NavMediaItem,
): NavMediaGroup[] {
  const byArea = new Map<string, T[]>();
  for (const item of items) {
    const area = areaOf(item);
    byArea.set(area, [...(byArea.get(area) ?? []), item]);
  }
  const groups: NavMediaGroup[] = serviceCategories
    .filter((category) => byArea.has(category.id))
    .map((category) => ({
      id: category.id,
      label: areaTitle(category, locale),
      href: areaHref(category.id),
      kind: 'direction',
      items: byArea.get(category.id)!.map(toItem),
    }));
  // An area that is not (or no longer) in Services: its items count as clinic life.
  const known = new Set(groups.map((group) => group.id));
  const rest = [...byArea.entries()].filter(([area]) => !known.has(area)).flatMap(([, list]) => list);
  if (rest.length > 0) {
    groups.push({
      id: CLINIC_LIFE_AREA,
      label: CLINIC_LIFE_LABEL[locale],
      href: areaHref(CLINIC_LIFE_AREA),
      kind: 'extra',
      items: rest.map(toItem),
    });
  }
  return groups;
}

/** The area every video belongs to, for the Videos page filter. */
export function videoAreaGroups(
  videos: ClinicVideo[],
  locale: Locale,
  serviceCategories: ServiceCategory[],
): NavMediaGroup[] {
  const videosHref = pagePath(locale, 'videos');
  return groupByArea(
    videos,
    videoServiceArea,
    serviceCategories,
    locale,
    (area) => `${videosHref}${mediaAreaHash(area)}`,
    (video) => ({
      id: video.id,
      label: cleanVideoText(video.title[locale] || video.title.uz) || video.title.uz,
      href: videoPath(locale, videoRouteKey(video)),
    }),
  );
}

export function resultAreaGroups(
  results: TreatmentResult[],
  locale: Locale,
  serviceCategories: ServiceCategory[],
): NavMediaGroup[] {
  const resultsHref = pagePath(locale, 'results');
  return groupByArea(
    results,
    resultServiceArea,
    serviceCategories,
    locale,
    (area) => `${resultsHref}${mediaAreaHash(area)}`,
    (result) => ({
      id: result.id,
      label: result.title[locale] || result.title.uz,
      href: `${resultsHref}#${RESULT_HASH_PREFIX}${encodeURIComponent(result.id)}`,
    }),
  );
}

type BranchCity = 'fergana' | 'kokand' | 'liege' | null;

export function branchCity(branch: ClinicBranch): BranchCity {
  const text = normalize(`${branch.id} ${branch.name.uz} ${branch.name.ru} ${branch.name.en} ${branch.address.uz}`);
  if (/liège|liege|belgi|льеж/.test(text)) return 'liege';
  if (/qo'?qon|коканд|kokand/.test(text)) return 'kokand';
  if (/farg'?ona|фергана|fergana/.test(text)) return 'fergana';
  return null;
}

export function branchAnchorId(branch: ClinicBranch): string {
  return `${BRANCH_HASH_PREFIX}${branch.id}`;
}

const BRANCH_TEXT = {
  address: { uz: 'Manzil — xaritada ochish', ru: 'Адрес — открыть на карте', en: 'Address — open in map' },
  phone: { uz: 'Telefon', ru: 'Телефон', en: 'Phone' },
  hours: { uz: 'Ish vaqti', ru: 'Часы работы', en: 'Opening hours' },
  website: { uz: 'Veb-sayt', ru: 'Сайт', en: 'Website' },
  cityPage: {
    fergana: { uz: "Farg'ona: dermatolog va xizmatlar", ru: 'Фергана: дерматолог и услуги', en: 'Fergana: dermatologist and services' },
    kokand: { uz: "Qo'qon: dermatolog va xizmatlar", ru: 'Коканд: дерматолог и услуги', en: 'Kokand: dermatologist and services' },
  },
} as const;

/** Each branch with its address (map), phone, hours, website and city page. */
export function branchNavGroups(branches: ClinicBranch[], locale: Locale): NavMediaGroup[] {
  const branchesHref = pagePath(locale, 'branches');
  return branches
    .filter((branch) => branch.isActive !== false)
    .map((branch) => {
      const city = branchCity(branch);
      const items: NavMediaItem[] = [
        {
          id: 'address',
          label: BRANCH_TEXT.address[locale],
          note: branch.address[locale] || branch.address.uz,
          href: resolveBranchMapOpenUrl(branch),
          external: true,
        },
        {
          id: 'phone',
          label: BRANCH_TEXT.phone[locale],
          note: branch.phone,
          href: resolveBranchTelHref(branch),
          external: true,
        },
        { id: 'hours', label: BRANCH_TEXT.hours[locale], note: branch.hours[locale] || branch.hours.uz },
      ];
      if (branch.website) {
        items.push({
          id: 'website',
          label: BRANCH_TEXT.website[locale],
          note: branch.website.replace(/^https?:\/\//, '').replace(/\/$/, ''),
          href: branch.website,
          external: true,
        });
      }
      if (city === 'fergana' || city === 'kokand') {
        items.push({
          id: 'city',
          label: BRANCH_TEXT.cityPage[city][locale],
          href: pagePath(locale, city === 'fergana' ? 'fargona' : 'qoqon'),
        });
      }
      return {
        id: branch.id,
        label: branch.name[locale] || branch.name.uz,
        href: `${branchesHref}#${branchAnchorId(branch)}`,
        kind: 'direction' as const,
        items,
      };
    });
}
