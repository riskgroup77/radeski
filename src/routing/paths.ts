import { Locale } from '../types';
import { normalizeLocaleParam } from './locale';
import { canonicalSubServiceLink, isMergedSubServiceLink } from '../utils/serviceSubSlug';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'conditions'
  | 'doctors'
  | 'prices'
  | 'articles'
  | 'videos'
  | 'branches'
  | 'qoqon'
  | 'fargona'
  | 'results'
  | 'technologies'
  | 'daavlin-foto-kabinalari'
  | 'dermoscan'
  | 'science'
  | 'obrazovaniya'
  | 'malaka-oshirish'
  | 'tele-dermatology'
  | 'skin-pathology-center'
  | 'journal'
  | 'fergana-life-style'
  | 'konferensiya'
  | 'brend'
  | 'terms'
  | 'privacy'
  | 'admin'
  | 'fikr'
  | 'not-found';

export const PUBLIC_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'doctors',
  'prices',
  'articles',
  'videos',
  'branches',
  'results',
];

export const SITE_ORIGIN = 'https://radeski.uz';

export function pagePath(locale: Locale, page: PageId): string {
  if (page === 'admin') return '/admin';
  if (page === 'home') return `/${locale}`;
  return `/${locale}/${page}`;
}

export function articlePath(locale: Locale, articleId: string): string {
  return `/${locale}/articles/${encodeURIComponent(articleId)}`;
}

export function articlesListPath(locale: Locale): string {
  return `/${locale}/articles`;
}

export function doctorPath(locale: Locale, doctorId: string): string {
  return `/${locale}/doctors/${encodeURIComponent(doctorId)}`;
}

export function doctorsListPath(locale: Locale): string {
  return pagePath(locale, 'doctors');
}

export function getDoctorIdFromPathname(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length >= 3 && segments[1] === 'doctors') {
    try {
      return decodeURIComponent(segments[2]);
    } catch {
      return segments[2];
    }
  }
  return null;
}

export function getArticleIdFromPathname(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length >= 3 && segments[1] === 'articles') {
    try {
      return decodeURIComponent(segments[2]);
    } catch {
      return segments[2];
    }
  }
  return null;
}

export function getLocaleFromPathname(pathname: string): Locale {
  const segments = pathname.split('/').filter(Boolean);
  return normalizeLocaleParam(segments[0]) ?? 'uz';
}

/** @deprecated Use getArticleIdFromPathname */
export const getArticleSlugFromPathname = getArticleIdFromPathname;

export type DaavlinSectionId =
  | 'about'
  | 'radeski-skin-clinic'
  | 'cabins'
  | 'clinical-results'
  | 'skin-diseases'
  | 'contacts';

export const DAAVLIN_SECTION_IDS: DaavlinSectionId[] = [
  'about',
  'radeski-skin-clinic',
  'cabins',
  'clinical-results',
  'skin-diseases',
  'contacts',
];

/** Map legacy Phothera-era slugs → distributor sections */
const DAAVLIN_SECTION_ALIASES: Record<string, DaavlinSectionId> = {
  conditions: 'skin-diseases',
  faq: 'about',
  options: 'cabins',
  access: 'contacts',
  'find-dermatologist': 'radeski-skin-clinic',
  produkciya: 'cabins',
  'o-nas': 'about',
  'kozhnye-bolezni': 'skin-diseases',
  kontakty: 'contacts',
  'klinicheskie-rezultaty': 'clinical-results',
};

export function daavlinSectionPath(locale: Locale, section: DaavlinSectionId = 'about'): string {
  const base = pagePath(locale, 'daavlin-foto-kabinalari');
  if (section === 'contacts') return `${base}#aloqa`;
  return base;
}

export type DaavlinModelId =
  | '1-series'
  | '7-series'
  | 'uv-series'
  | 'dermapal'
  | 'm-series'
  | 'deka-co2-laser'
  | 'deka-alexandrite-laser'
  | 'surgitron-radiofrequency'
  | 'neolux'
  | 'aquex';

export const DAAVLIN_MODEL_IDS: DaavlinModelId[] = [
  '1-series',
  '7-series',
  'uv-series',
  'dermapal',
  'm-series',
  'deka-co2-laser',
  'deka-alexandrite-laser',
  'surgitron-radiofrequency',
  'neolux',
  'aquex',
];

export function daavlinModelPath(locale: Locale, modelId: DaavlinModelId): string {
  return `${pagePath(locale, 'daavlin-foto-kabinalari')}/models/${modelId}`;
}

export function getDaavlinModelIdFromPathname(pathname: string): DaavlinModelId | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[1] !== 'daavlin-foto-kabinalari' || segments[2] !== 'models' || !segments[3]) {
    return null;
  }
  const id = segments[3];
  return (DAAVLIN_MODEL_IDS as string[]).includes(id) ? (id as DaavlinModelId) : null;
}

/** Retired Daavlin model slugs → replacement canonical model page. */
export const LEGACY_DAAVLIN_MODEL_REDIRECTS: Record<string, DaavlinModelId> = {};

export function getClinicLaserModelRedirectPath(pathname: string): string | null {
  const modelId = getDaavlinModelIdFromPathname(pathname);
  if (
    !modelId ||
    !(['deka-co2-laser', 'deka-alexandrite-laser', 'surgitron-radiofrequency'] as const).includes(
      modelId as 'deka-co2-laser' | 'deka-alexandrite-laser' | 'surgitron-radiofrequency',
    )
  ) {
    return null;
  }
  const locale = getLocaleFromPathname(pathname);
  return serviceEquipmentPath(locale, modelId);
}

export function getLegacyDaavlinModelRedirectPath(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[1] !== 'daavlin-foto-kabinalari' || segments[2] !== 'models' || !segments[3]) {
    return null;
  }
  if (segments[3] === 'ml24000') {
    const locale = getLocaleFromPathname(pathname);
    return serviceEquipmentPath(locale, 'deka-co2-laser');
  }
  const target = LEGACY_DAAVLIN_MODEL_REDIRECTS[segments[3]];
  if (!target) return null;
  return daavlinModelPath(getLocaleFromPathname(pathname), target);
}

export function getDaavlinSectionFromPathname(pathname: string): DaavlinSectionId {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[1] !== 'daavlin-foto-kabinalari') return 'about';
  const sub = segments[2];
  if (!sub) return 'about';
  if (sub === 'models') return 'cabins';
  if ((DAAVLIN_SECTION_IDS as string[]).includes(sub)) return sub as DaavlinSectionId;
  if (DAAVLIN_SECTION_ALIASES[sub]) return DAAVLIN_SECTION_ALIASES[sub];
  return 'about';
}

export function getPageFromPathname(pathname: string): PageId {
  const segments = pathname.split('/').filter(Boolean);

  if (segments[0] === 'admin') return 'admin';

  const pageSegment = segments[1];
  if (!pageSegment) return 'home';

  if (pageSegment === 'articles') return 'articles';

  if (
    pageSegment === 'about' ||
    pageSegment === 'services' ||
    pageSegment === 'conditions' ||
    pageSegment === 'doctors' ||
    pageSegment === 'prices' ||
    pageSegment === 'videos' ||
    pageSegment === 'branches' ||
    pageSegment === 'qoqon' ||
    pageSegment === 'fargona' ||
    pageSegment === 'results' ||
    pageSegment === 'technologies' ||
    pageSegment === 'daavlin-foto-kabinalari' ||
    pageSegment === 'dermoscan' ||
    pageSegment === 'science' ||
    pageSegment === 'obrazovaniya' ||
    pageSegment === 'malaka-oshirish' ||
    pageSegment === 'tele-dermatology' ||
    pageSegment === 'skin-pathology-center' ||
    pageSegment === 'journal' ||
    pageSegment === 'fergana-life-style' ||
    pageSegment === 'konferensiya' ||
    pageSegment === 'brend' ||
    pageSegment === 'terms' ||
    pageSegment === 'privacy' ||
    pageSegment === 'fikr'
  ) {
    return pageSegment;
  }

  // Promo landings render on top of the home shell (see App.tsx).
  if (pageSegment === 'promo') return 'home';

  // Anything else is not a page of this site — render a real 404 (noindex) instead of
  // silently showing the home page, which Google indexed as endless duplicates.
  return 'not-found';
}

/** Categories the CMS no longer has → the category that took over their services. */
const LEGACY_SERVICE_CATEGORY_IDS: Record<string, string> = {
  dermatoskopiya: 'dermatoonkologiya',
};

export function serviceCategoryPath(locale: Locale, categoryId: string): string {
  const id = LEGACY_SERVICE_CATEGORY_IDS[categoryId] ?? categoryId;
  return `/${locale}/services/${encodeURIComponent(id)}`;
}

export function servicesListPath(locale: Locale): string {
  return pagePath(locale, 'services');
}

export function promoServicePath(locale: Locale, promoSlug: string): string {
  return `/${locale}/promo/${encodeURIComponent(promoSlug)}`;
}

export function getPromoSlugFromPathname(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length >= 3 && segments[1] === 'promo') {
    try {
      return decodeURIComponent(segments[2]);
    } catch {
      return segments[2];
    }
  }
  return null;
}

export function conditionPath(locale: Locale, slug: string): string {
  return `/${locale}/conditions/${encodeURIComponent(slug)}`;
}

export function getConditionSlugFromPathname(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length >= 3 && segments[1] === 'conditions') {
    try {
      return decodeURIComponent(segments[2]);
    } catch {
      return segments[2];
    }
  }
  return null;
}

export function serviceSubPath(locale: Locale, categoryId: string, subId: string): string {
  const link = canonicalSubServiceLink(categoryId, subId);
  // Folded into the category page (MERGED_SUB_SERVICES): link there, not through the 301.
  if (isMergedSubServiceLink(link.categoryId, link.subId)) {
    return `/${locale}/services/${encodeURIComponent(link.categoryId)}`;
  }
  return `/${locale}/services/${encodeURIComponent(link.categoryId)}/${encodeURIComponent(link.subId)}`;
}

export function serviceEquipmentPath(locale: Locale, equipmentId: string): string {
  return serviceSubPath(locale, 'apparatnaya-kosmetologiya', equipmentId);
}

export function getServiceCategoryIdFromPathname(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length >= 3 && segments[1] === 'services') {
    try {
      return decodeURIComponent(segments[2]);
    } catch {
      return segments[2];
    }
  }
  return null;
}

export function getServiceSubIdFromPathname(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length >= 4 && segments[1] === 'services') {
    try {
      return decodeURIComponent(segments[3]);
    } catch {
      return segments[3];
    }
  }
  return null;
}

export function switchLocaleInPath(pathname: string, nextLocale: Locale): string {
  const segments = pathname.split('/').filter(Boolean);

  if (segments[0] === 'admin') {
    return '/admin';
  }

  if (segments.length === 0) {
    return pagePath(nextLocale, 'home');
  }

  segments[0] = nextLocale;
  return `/${segments.join('/')}`;
}

export function brandPath(locale: Locale, section?: string): string {
  const base = pagePath(locale, 'brend');
  return section ? `${base}#${section}` : base;
}

export function feedbackPath(locale: Locale): string {
  return `/${locale}/fikr`;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Strip query/hash and trailing slash for stable canonical URLs. */
export function normalizeCanonicalPath(pathname: string): string {
  const path = pathname.split('?')[0].split('#')[0];
  if (!path || path === '/') return '/uz';
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

export function pagePathForAllLocales(page: PageId): Record<Locale, string> {
  return {
    uz: pagePath('uz', page),
    ru: pagePath('ru', page),
    en: pagePath('en', page),
  };
}
