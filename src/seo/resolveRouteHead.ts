/**
 * Everything that goes into <head> for one URL — title, meta, canonical, hreflang, JSON-LD.
 *
 * Pure (no DOM): the app applies it in the browser (applyRouteHead) and the build-time
 * prerender writes it into each page's static HTML, so search engines that do not run
 * JavaScript (Yandex, social previews) see the same titles as Google does.
 */
import type { Article, Doctor, Locale, PriceItem, ServiceCategory } from '../types';
import { resolveDoctorPageDetails, type DoctorPageDetails } from '../utils/doctorPageDetails';
import { resolveCategoryImage, resolveSubServiceImage } from '../utils/serviceImages';
import { findSubServiceByRouteParam, subServiceRouteKey } from '../utils/serviceSubSlug';
import type { ClinicVideo } from '../data/sitePagesContent';
import { DICTIONARY } from '../data';
import { findArticleAuthorDoctor } from '../utils/articleAuthor';
import { getLocalizedImage } from '../utils/localizedImage';
import {
  getArticleIdFromPathname,
  getConditionSlugFromPathname,
  getDaavlinModelIdFromPathname,
  getDaavlinSectionFromPathname,
  getDoctorIdFromPathname,
  getPageFromPathname,
  getPromoSlugFromPathname,
  getServiceCategoryIdFromPathname,
  getServiceSubIdFromPathname,
  absoluteUrl,
  doctorPath,
  pagePath,
  serviceCategoryPath,
  type PageId,
} from '../routing/paths';
import { localeToOgLocale } from '../routing/locale';
import { findPromoSlideBySlug } from '../data/homePromoCarousel';
import { DAAVLIN_MODEL_DEEP } from '../data/daavlinModelDeepContent';
import { OBRAZOVANIYA } from '../data/obrazovaniyaContent';
import { getLocalizedEquipmentText, type ClinicEquipmentEntry } from '../data/clinicEquipmentCatalog';
import { getDermatologyConditionNavItem, isDermatologyConditionSlug } from '../data/dermatologyConditionsNav';
import {
  getLocalCommercialFromPathname,
  getLocalCommercialLanding,
  getLocalizedCopy,
  isCityCommercialPathAttempt,
} from '../data/localCommercialSeoCatalog';
import { getDermatologyConditionTopic } from '../utils/dermatologyConditions';
import { getEducationProgramSlugFromPathname, resolveEducationProgram } from '../utils/educationPrograms';
import { resolveClinicEquipment } from '../utils/clinicEquipmentRoutes';
import { filterPublicArticles, resolveArticleRedirectTarget, resolveArticleRouteKey } from '../utils/articles';
import { findArticleByRouteParam } from '../utils/articleCatalogLookup';
import { resolveArticleTags } from '../utils/articleContent';
import { getNotFoundTitle } from '../components/NotFoundPage';
import {
  TITLE_MAX_LENGTH,
  buildConditionPageSeoTitle,
  CONDITION_SEO_OVERRIDES,
  buildEntityKeywords,
  buildServicePageSeoTitle,
  buildServiceSeoTitle,
  fitDescription,
  fitTitle,
  getTabSeo,
  resolveArticleSeo,
} from './pageMeta';
import { SERVICE_CATEGORY_SEO } from './serviceCategorySeo';
import { getCategoryFaq } from '../data/serviceCategoryFaq';
import { getEquipmentDetails } from '../data/equipment/equipmentDetails';
import { getInstitutionalNavSection, type InstitutionalNavId } from '../data/institutionalNavContent';
import { buildHreflangLinks, getCanonicalUrl, type HreflangLink, type RouteSeoContext } from './routeSeo';
import { resolveJournalHead, type JournalMetaTag } from './journalSeo';
import { getJournalRouteFromPathname } from '../data/journal/journalRoutes';
import {
  buildArticleSchema,
  buildEducationCoursesSchema,
  buildMedicalBusinessSchema,
  buildBreadcrumbSchema,
  buildDoctorSchema,
  buildVideoListSchema,
  buildArticleListSchema,
  buildVideoObjectSchema,
  buildFaqSchema,
  buildLocalServiceSchema,
  type BreadcrumbItem,
} from './structuredData';
import { doctorRouteKey, findDoctorByRouteParam } from '../utils/doctorSlug';
import { VIDEO_SEO_TITLES } from './videoSeoTitles';
import { formatUzs, resolveLocalLandingDetails, type LocalLandingDetails } from '../utils/localLandingDetails';
import { LOCAL_LANDING_CONTENT_UPDATED } from '../data/localLandingTopics';
import type { LocalCommercialLanding } from '../data/localCommercialSeoCatalog';
import {
  findVideoByRouteParam,
  getVideoKeyFromPathname,
  videoDescription,
  videoPath,
  videoPoster,
  videoRouteKey,
  videoTitle,
} from '../utils/videoMeta';

/**
 * Menu sections whose page is still a "being prepared" placeholder (no topics yet): kept out of
 * the index until they get content, so they do not count as thin pages. Fills in automatically.
 */
const PLACEHOLDER_SECTION_PAGES = new Set<PageId>([
  'tele-dermatology',
  'skin-pathology-center',
  'fergana-life-style',
  'konferensiya',
]);

function isPlaceholderSection(page: PageId): boolean {
  if (!PLACEHOLDER_SECTION_PAGES.has(page)) return false;
  return getInstitutionalNavSection(page as InstitutionalNavId).topics.length === 0;
}

/**
 * Offer landings that repeat a city service page aimed at the same search ("IPL Farg'ona",
 * "lazer epilyatsiya Qo'qon"…): noindex, follow, so they pass their links on instead of
 * competing with the page that has the prices, doctors and FAQ. Same for offers whose full
 * page already exists: phototherapy (/services/dermatologiya/fototerapiya), CO₂ removal of
 * moles and growths (/fargona/osma-olib-tashlash, the DEKA CO₂ page) and carbon peel (the
 * Hollywood Spectra page) and hair transplant (/fargona/soch-ekish). An offer page is one
 * slide — a title, a sentence and a price.
 */
const PROMO_SLUGS_WITH_CITY_PAGES = new Set([
  'dermataskopiya',
  'ipl',
  'podologiya',
  'lazer-epilyatsiya',
  'fototerapiya',
  'co2-lazer',
  'karbon-peeling',
  'soch-ekish',
]);

/**
 * Device and video pages had 45–70 character descriptions (a device's one-line summary, a
 * video's caption): too short for a snippet. Under 100 characters, one sentence about the
 * clinic is added.
 */
const VIDEO_DESCRIPTION_TAIL: Record<Locale, string> = {
  uz: "Radeski Skin Clinic videosi. Farg'ona va Qo'qonda shifokor konsultatsiyasiga yoziling.",
  ru: 'Видео Radeski Skin Clinic. Запись на консультацию врача в Фергане и Коканде.',
  en: "A Radeski Skin Clinic video. Book a doctor's consultation in Fergana or Kokand.",
};
const EQUIPMENT_DESCRIPTION_TAIL: Record<Locale, string> = {
  uz: "Radeski Skin Clinic: shifokor ko'rigi, narxlar va onlayn yozilish.",
  ru: 'Radeski Skin Clinic: консультация врача, цены и онлайн-запись.',
  en: "Radeski Skin Clinic: doctor's consultation, prices and online booking.",
};
const CLINIC_DESCRIPTION_TAIL: Record<Locale, string> = {
  uz: "Radeski Skin Clinic — Farg'ona va Qo'qon.",
  ru: 'Radeski Skin Clinic — Фергана и Коканд.',
  en: 'Radeski Skin Clinic — Fergana and Kokand.',
};

function withDescriptionTail(text: string, tail: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length >= 100 || clean.includes(tail)) return clean;
  return `${/[.!?…]$/.test(clean) ? clean : `${clean}.`} ${tail}`;
}

/** schema.org MedicalSpecialty of the main service categories. */
const CATEGORY_MEDICAL_SPECIALTY: Record<string, string> = {
  dermatologiya: 'Dermatology',
  'apparatnaya-kosmetologiya': 'Dermatology',
  'clinika-patologii-nogtej': 'Podiatric',
};

export interface RouteHeadInput {
  pathname: string;
  locale: Locale;
  origin: string;
  forcePage?: 'admin';
  serviceCategories: ServiceCategory[];
  articles: Article[];
  doctors: Doctor[];
  clinicRatings: { id?: string; rating: string | number; count: number }[];
  /** While data is loading an unknown doctor id is not yet a 404. */
  dataLoading?: boolean;
  /** Clinic videos (videos page list + watch pages). Empty while still loading. */
  videos?: ClinicVideo[];
  /** Price list (city service pages show prices and "from" in their title/description). */
  prices?: PriceItem[];
}

export interface RouteHead {
  lang: Locale;
  title: string;
  description: string;
  keywords: string;
  robots: string;
  canonical: string;
  /** Share image for link previews (article cover / doctor photo / logo). */
  ogImage: string;
  /** Open Graph type: 'article' on article pages, 'website' elsewhere. */
  ogType: 'article' | 'website';
  /** article:published_time / article:modified_time on article pages (Open Graph). */
  articleMeta: { publishedTime: string; modifiedTime: string } | null;
  /** Extra <meta name> tags: Google Scholar citation_* tags on journal pages. */
  metaTags: JournalMetaTag[];
  hreflang: HreflangLink[];
  ogLocale: string;
  jsonLd: Record<string, unknown>[];
  /** Resolved route facts, reused by the prerender to build the page body. */
  /** Visible breadcrumb trail (also emitted as BreadcrumbList). Empty on the home page. */
  breadcrumbs: BreadcrumbItem[];
  route: {
    currentPage: PageId;
    article: Article | null;
    doctor: Doctor | null;
    serviceCategory: ServiceCategory | null;
    serviceSub: ServiceCategory['subServices'][number] | null;
    /** Device page under Apparat kosmetologiya (/services/apparatnaya-kosmetologiya/<id>). */
    equipment: ClinicEquipmentEntry | null;
    video: ClinicVideo | null;
    localLanding: LocalCommercialLanding | null;
    isErrorPage: boolean;
  };
}

export function resolveRouteHead(input: RouteHeadInput): RouteHead {
  const { pathname, locale, origin, forcePage, serviceCategories, articles, doctors, clinicRatings } = input;

  const currentPage: PageId = forcePage ?? getPageFromPathname(pathname);
  const articleId = getArticleIdFromPathname(pathname);
  const doctorId = getDoctorIdFromPathname(pathname);
  const serviceCategoryId = getServiceCategoryIdFromPathname(pathname);
  const serviceSubId = getServiceSubIdFromPathname(pathname);
  const promoSlug = getPromoSlugFromPathname(pathname);
  const conditionSlug = getConditionSlugFromPathname(pathname);
  const daavlinSection = getDaavlinSectionFromPathname(pathname);
  const daavlinModelId = getDaavlinModelIdFromPathname(pathname);
  const activeEducationProgram = resolveEducationProgram(getEducationProgramSlugFromPathname(pathname), locale);
  const localCommercialRoute = getLocalCommercialFromPathname(pathname);
  const activeLocalCommercial = localCommercialRoute
    ? getLocalCommercialLanding(localCommercialRoute.city, localCommercialRoute.slug) ?? null
    : null;
  const invalidCityCommercialSlug = isCityCommercialPathAttempt(pathname) && !activeLocalCommercial;
  const activePromoSlide = promoSlug ? findPromoSlideBySlug(promoSlug) : null;
  const landingDetails = activeLocalCommercial
    ? resolveLocalLandingDetails(activeLocalCommercial, input.prices ?? [], locale)
    : null;

  const activeServiceCategory = serviceCategoryId
    ? serviceCategories.find((category) => category.id === serviceCategoryId) ?? null
    : null;
  const activeEquipment = activeServiceCategory && serviceSubId ? resolveClinicEquipment(serviceSubId) : null;
  const activeServiceSub =
    activeServiceCategory && serviceSubId && !activeEquipment
      ? findSubServiceByRouteParam(serviceSubId, activeServiceCategory.subServices) ?? null
      : null;
  const activeArticle = articleId ? findArticleByRouteParam(articleId, articles) ?? null : null;
  const activeDoctor = doctorId ? findDoctorByRouteParam(doctorId, doctors) ?? null : null;
  const videoKey = currentPage === 'videos' ? getVideoKeyFromPathname(pathname) : null;
  const activeVideo = videoKey ? findVideoByRouteParam(videoKey, input.videos ?? []) ?? null : null;
  const journalRoute = currentPage === 'journal' ? getJournalRouteFromPathname(pathname) : null;
  const journalHead = journalRoute ? resolveJournalHead(locale, journalRoute) : null;

  const isErrorPage =
    currentPage === 'not-found' ||
    invalidCityCommercialSlug ||
    Boolean(promoSlug && !activePromoSlide) ||
    Boolean(conditionSlug && !isDermatologyConditionSlug(conditionSlug)) ||
    Boolean(doctorId && !input.dataLoading && !activeDoctor) ||
    // An article key that is neither an article nor an old alias (e.g. one scheduled for a
    // later date): noindex, instead of an indexable copy of the articles list.
    Boolean(articleId && !input.dataLoading && !activeArticle && !resolveArticleRedirectTarget(articleId)) ||
    Boolean(videoKey && input.videos?.length && !activeVideo) ||
    Boolean(journalHead?.notFound);

  // JSON-LD: MedicalBusiness + service FAQs (+ article / courses where relevant).
  // FAQ markup is only emitted where the questions are visible (article pages add their own),
  // never the old template FAQs for every service on every page.
  const jsonLd: Record<string, unknown>[] = [buildMedicalBusinessSchema(locale, origin, clinicRatings)];

  const doctorDetails = activeDoctor ? resolveDoctorPageDetails(activeDoctor, input.prices ?? [], locale) : null;
  if (activeDoctor && doctorDetails) {
    jsonLd.push(
      buildDoctorSchema(locale, activeDoctor, origin, absoluteUrl(doctorPath(locale, doctorRouteKey(activeDoctor))), {
        branchIds: doctorDetails.branches.map((branch) => (branch.id === 'kokand-branch' ? 'kokand' : 'fergana')),
        specialties: doctorDetails.specialtyLabels,
      }),
    );
    // The same FAQ is shown on the page (DoctorPracticeInfo).
    const doctorFaq = buildFaqSchema(doctorDetails.faqs);
    if (doctorFaq) jsonLd.push(doctorFaq);
  }
  if (activeArticle) {
    const authorDoctor = findArticleAuthorDoctor(activeArticle, doctors);
    const reviewerDoctor = activeArticle.review
      ? findArticleAuthorDoctor({ author: { uz: activeArticle.review.by, ru: '', en: '' } }, doctors)
      : undefined;
    jsonLd.push(
      buildArticleSchema(
        locale,
        activeArticle,
        origin,
        authorDoctor
          ? { doctor: authorDoctor, url: absoluteUrl(doctorPath(locale, doctorRouteKey(authorDoctor))) }
          : null,
        reviewerDoctor
          ? { doctor: reviewerDoctor, url: absoluteUrl(doctorPath(locale, doctorRouteKey(reviewerDoctor))) }
          : null,
      ),
    );
  }
  if (activeVideo) {
    const pageUrl = absoluteUrl(videoPath(locale, videoRouteKey(activeVideo)));
    const videoObject = buildVideoObjectSchema(locale, activeVideo, origin, pageUrl);
    if (videoObject) jsonLd.push(videoObject);
  } else if (currentPage === 'videos' && !videoKey && input.videos?.length) {
    const videoList = buildVideoListSchema(locale, input.videos, origin);
    if (videoList) jsonLd.push(videoList);
  }
  if (currentPage === 'obrazovaniya') {
    const programs = activeEducationProgram ? [activeEducationProgram] : OBRAZOVANIYA.programs.items;
    jsonLd.push(
      ...buildEducationCoursesSchema(
        locale,
        origin,
        programs.map((program) => ({
          id: program.id,
          title: program.title,
          description: program.seo.description,
          keywords: program.seo.keywords,
        })),
      ),
    );
  }

  const tabSeo = getTabSeo(locale, currentPage);
  const daavlinModelSeo = daavlinModelId ? DAAVLIN_MODEL_DEEP[daavlinModelId] : null;
  const resolvedArticleRouteKey = articleId
    ? resolveArticleRedirectTarget(articleId) ?? (activeArticle ? resolveArticleRouteKey(activeArticle) : undefined)
    : undefined;
  const articleTags = activeArticle ? resolveArticleTags(activeArticle, locale) : [];
  const articleSeo = activeArticle
    ? resolveArticleSeo(resolvedArticleRouteKey, activeArticle, locale, articleTags)
    : null;
  const activeCondition =
    conditionSlug && isDermatologyConditionSlug(conditionSlug)
      ? getDermatologyConditionTopic(conditionSlug, locale)
      : null;
  const educationSeo = activeEducationProgram
    ? {
        title: activeEducationProgram.seo.title[locale],
        desc: activeEducationProgram.seo.description[locale],
        keywords: activeEducationProgram.seo.keywords[locale],
      }
    : null;

  // Main categories (dermatology, device cosmetology, nail & foot) have copy written for search;
  // the category page only, not its sub-service or device pages.
  const categorySeo =
    activeServiceCategory && !activeServiceSub && !activeEquipment
      ? SERVICE_CATEGORY_SEO[activeServiceCategory.id]?.[locale] ?? null
      : null;
  const conditionLabel = conditionSlug
    ? getDermatologyConditionNavItem(conditionSlug)?.label[locale] ?? getDermatologyConditionNavItem(conditionSlug)?.label.uz ?? null
    : null;

  // Promo (offer) pages: their own title and description from the slide, instead of the home
  // page defaults (which made 30 pages share one title).
  const promoSeo = activePromoSlide
    ? {
        title: buildServicePageSeoTitle(activePromoSlide.title[locale], locale),
        desc: activePromoSlide.description[locale],
        keywords: buildEntityKeywords(activePromoSlide.title[locale], locale, [activePromoSlide.badge[locale]]),
      }
    : null;

  const title =
    currentPage === 'not-found' ||
    journalHead?.notFound ||
    (videoKey && !activeVideo && isErrorPage) ||
    (articleId && !activeArticle && isErrorPage)
      ? `${getNotFoundTitle(locale)} | Radeski Skin Clinic`
      : educationSeo?.title
        ? educationSeo.title
        : promoSeo
          ? promoSeo.title
        : activeLocalCommercial
          ? buildLandingSeoTitle(activeLocalCommercial, landingDetails, locale)
          : articleSeo?.title
            ? articleSeo.title
            : activeVideo
              ? buildVideoSeoTitle(
                  VIDEO_SEO_TITLES[activeVideo.id.slice(0, 8)]?.[locale] ?? videoTitle(activeVideo, locale),
                  locale,
                )
            : activeCondition && conditionSlug
              ? CONDITION_SEO_OVERRIDES[conditionSlug]?.[locale]?.title ??
                buildConditionPageSeoTitle(
                  getDermatologyConditionNavItem(conditionSlug)?.label[locale] ??
                    getDermatologyConditionNavItem(conditionSlug)?.label.uz ??
                    conditionSlug,
                  locale,
                )
              : activeDoctor
                ? buildDoctorSeoTitle(activeDoctor, doctorDetails, locale)
                : activeEquipment
                  ? activeEquipment.seo
                    ? getLocalizedEquipmentText(activeEquipment.seo.title, locale)
                    : buildServicePageSeoTitle(getLocalizedEquipmentText(activeEquipment.title, locale), locale)
                  : activeServiceSub
                    ? buildServicePageSeoTitle(activeServiceSub.name[locale], locale)
                    : activeServiceCategory
                      ? categorySeo?.title ?? buildServicePageSeoTitle(activeServiceCategory.title[locale], locale)
                      : daavlinModelSeo
                        ? daavlinModelSeo.seoTitle[locale]
                        : journalHead?.title ?? tabSeo.title;

  const baseDescription = educationSeo?.desc
    ? educationSeo.desc
    : promoSeo
      ? promoSeo.desc
    : activeLocalCommercial
      ? buildLandingSeoDescription(activeLocalCommercial, landingDetails, locale)
      : articleSeo?.desc
        ? articleSeo.desc
        : activeVideo
          ? videoDescription(activeVideo, locale)
        : activeCondition
          ? (conditionSlug && CONDITION_SEO_OVERRIDES[conditionSlug]?.[locale]?.desc) || activeCondition.description
          : activeDoctor
            ? buildDoctorSeoDescription(activeDoctor, doctorDetails, locale)
            : activeEquipment
              ? getLocalizedEquipmentText(activeEquipment.seo?.description ?? activeEquipment.shortDescription, locale)
              : activeServiceSub
                ? activeServiceSub.description[locale]
                : activeServiceCategory
                  ? categorySeo?.desc ?? activeServiceCategory.description[locale]
                  : daavlinModelSeo
                    ? daavlinModelSeo.seoDesc[locale]
                    : journalHead?.description ?? tabSeo.desc;
  const description = withDescriptionTail(
    baseDescription,
    activeVideo ? VIDEO_DESCRIPTION_TAIL[locale] : activeEquipment ? EQUIPMENT_DESCRIPTION_TAIL[locale] : CLINIC_DESCRIPTION_TAIL[locale],
  );

  const keywords = educationSeo?.keywords
    ? educationSeo.keywords
    : promoSeo
      ? promoSeo.keywords
    : activeLocalCommercial
      ? getLocalizedCopy(activeLocalCommercial.seo.keywords, locale)
      : articleSeo?.keywords
        ? articleSeo.keywords
        : activeArticle
          ? articleTags.join(', ')
          : activeEquipment?.seo
            ? getLocalizedEquipmentText(activeEquipment.seo.keywords, locale)
            : categorySeo
              ? categorySeo.keywords
              : activeDoctor
                ? buildEntityKeywords(
                    activeDoctor.name[locale],
                    locale,
                    [activeDoctor.role[locale]],
                    doctorDetails?.branches.length
                      ? doctorDetails.branches.map((branch) => (branch.id === 'kokand-branch' ? 'kokand' : 'fergana'))
                      : undefined,
                  )
                : activeVideo
                  ? buildEntityKeywords(videoTitle(activeVideo, locale), locale)
                  : activeCondition && conditionLabel
                    ? buildEntityKeywords(conditionLabel, locale)
                    : activeEquipment
                      ? buildEntityKeywords(getLocalizedEquipmentText(activeEquipment.title, locale), locale)
                      : activeServiceSub && activeServiceCategory
                        ? buildEntityKeywords(activeServiceSub.name[locale], locale, [activeServiceCategory.title[locale]])
                        : activeServiceCategory
                          ? buildEntityKeywords(activeServiceCategory.title[locale], locale)
                          : journalHead?.keywords ?? tabSeo.keywords;

  const seoContext: RouteSeoContext = {
    pathname,
    forcePage,
    currentPage,
    articleId,
    doctorId,
    serviceCategoryId,
    serviceSubId,
    promoSlug,
    conditionSlug,
    localCommercialCity: localCommercialRoute?.city ?? null,
    localCommercialSlug: localCommercialRoute?.slug ?? null,
    daavlinSection,
    daavlinModelId,
    resolvedArticleRouteKey,
    resolvedDoctorId: activeDoctor ? doctorRouteKey(activeDoctor) : doctorId ?? undefined,
    resolvedVideoKey: activeVideo ? videoRouteKey(activeVideo) : videoKey ?? undefined,
    resolvedServiceCategoryId: activeServiceCategory?.id ?? serviceCategoryId ?? undefined,
    // An unknown sub-path shows the category page, so it is canonical to the category.
    resolvedServiceSubId: activeEquipment?.id ?? (activeServiceSub ? subServiceRouteKey(activeServiceSub) : undefined),
  };

  const canonical = getCanonicalUrl(seoContext);
  const breadcrumbs = isErrorPage
    ? []
    : journalHead
      ? journalHead.breadcrumbs.map((item) => (item.path ? item : { ...item, path: canonical }))
      : buildBreadcrumbs({
        locale,
        currentPage,
        title,
        article: activeArticle,
        doctor: activeDoctor,
        videoName: activeVideo ? videoTitle(activeVideo, locale) : null,
        serviceCategory: activeServiceCategory,
        serviceSubName: activeEquipment
          ? getLocalizedEquipmentText(activeEquipment.title, locale)
          : activeServiceSub?.name[locale] ?? null,
        localCity: localCommercialRoute?.city ?? null,
        hasDetail: Boolean(activeLocalCommercial || activeEducationProgram || daavlinModelSeo || activeCondition),
        sectionTitle: tabSeo.title,
      }).map((item) => (item.path ? item : { ...item, path: canonical }));
  if (breadcrumbs.length > 1) jsonLd.push(buildBreadcrumbSchema(breadcrumbs));
  if (journalHead && !isErrorPage) jsonLd.push(...journalHead.jsonLd);
  if (currentPage === 'articles' && !articleId && !isErrorPage) {
    const articleList = buildArticleListSchema(locale, filterPublicArticles(articles), origin, canonical, trimBrandTail(title));
    if (articleList) jsonLd.push(articleList);
  }
  if (activeLocalCommercial && landingDetails) {
    jsonLd.push(buildLocalServiceSchema(locale, origin, canonical, activeLocalCommercial.city, landingDetails, fitDescription(description)));
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: trimBrandTail(title),
      inLanguage: locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-US',
      about: { '@id': `${canonical}#service` },
      author: { '@id': `${origin}/#clinic` },
      publisher: { '@id': `${origin}/#clinic` },
      dateModified: LOCAL_LANDING_CONTENT_UPDATED,
    });
    const faq = buildFaqSchema(landingDetails.faqs);
    if (faq) jsonLd.push(faq);
  }
  if (categorySeo && activeServiceCategory) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: trimBrandTail(title),
      description: fitDescription(description),
      inLanguage: locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-US',
      ...(CATEGORY_MEDICAL_SPECIALTY[activeServiceCategory.id]
        ? { specialty: `https://schema.org/${CATEGORY_MEDICAL_SPECIALTY[activeServiceCategory.id]}` }
        : {}),
      author: { '@id': `${origin}/#clinic` },
      publisher: { '@id': `${origin}/#clinic` },
    });
    // The same questions are shown on the category page (ServiceCategoryPage).
    const faq = buildFaqSchema(getCategoryFaq(activeServiceCategory.id, locale));
    if (faq) jsonLd.push(faq);
  }
  const equipmentDetails = activeEquipment ? getEquipmentDetails(activeEquipment.id) : undefined;
  if (equipmentDetails) {
    // The same questions are shown on the device page.
    const faq = buildFaqSchema(
      equipmentDetails.faq.map((item) => ({
        question: getLocalizedEquipmentText(item.question, locale),
        answer: getLocalizedEquipmentText(item.answer, locale),
      })),
    );
    if (faq) jsonLd.push(faq);
  }

  return {
    lang: locale,
    title: trimBrandTail(title),
    breadcrumbs,
    description: fitDescription(description),
    keywords,
    robots: isErrorPage
      ? 'noindex, nofollow'
      : isPlaceholderSection(currentPage) || (promoSlug && PROMO_SLUGS_WITH_CITY_PAGES.has(promoSlug))
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1',
    ogType: activeArticle || journalHead?.ogType === 'article' ? 'article' : 'website',
    articleMeta: activeArticle?.date
      ? {
          publishedTime: activeArticle.date,
          modifiedTime: activeArticle.updated || activeArticle.review?.date || activeArticle.date,
        }
      : null,
    metaTags: journalHead && !isErrorPage ? journalHead.metaTags : [],
    ogImage: journalHead?.ogImage && !isErrorPage
      ? absoluteOgPath(origin, journalHead.ogImage)
      : activeVideo && videoPoster(activeVideo)
      ? absoluteOgPath(origin, videoPoster(activeVideo)!)
      : resolveOgImage(origin, locale, activeArticle, activeDoctor, activeEquipment ?? activeServiceSub ?? activeServiceCategory) ??
        absoluteOgPath(
          origin,
          pageShareImage(locale, currentPage, activeServiceCategory, activeServiceSub, activeLocalCommercial, serviceCategories),
        ),
    canonical,
    hreflang: buildHreflangLinks(seoContext),
    ogLocale: localeToOgLocale(locale),
    jsonLd,
    route: {
      currentPage,
      article: activeArticle,
      doctor: activeDoctor,
      serviceCategory: activeServiceCategory,
      serviceSub: activeServiceSub,
      equipment: activeEquipment,
      video: activeVideo,
      localLanding: activeLocalCommercial,
      isErrorPage,
    },
  };
}

/**
 * Last resort for long titles: shorten or drop the brand tail so the page's own words are
 * what fits in the ~60 visible characters. The topic text itself is never cut.
 */
function trimBrandTail(title: string): string {
  if (title.length <= TITLE_MAX_LENGTH) return title;
  const tail = title.match(/\s+[|—–-]\s+Radeski(?: Skin Clinic)?$/);
  if (!tail) return title;
  const shorter = `${title.slice(0, tail.index)} | Radeski`;
  return shorter.length <= TITLE_MAX_LENGTH ? shorter : title.slice(0, tail.index);
}

function resolveOgImage(
  origin: string,
  locale: Locale,
  article: Article | null,
  doctor: Doctor | null,
  service: { image?: string | null; images?: Article['images'] } | null,
): string | null {
  const path = article
    ? getLocalizedImage(article.images, locale) ?? article.image
    : doctor
      ? doctor.photo
      : service
        ? getLocalizedImage(service.images, locale) ?? service.image
        : null;
  if (!path) return null;
  return absoluteOgPath(origin, path);
}

const BRANCH_PHOTOS = { fargona: '/gallery/rasmfilial1.jpg', qoqon: '/gallery/rasmfilial2.jpg' } as const;

/**
 * Share picture when the page has no photo of its own: the service picture the page shows,
 * the branch photo for city pages, otherwise a photo of the clinic (not the small logo).
 */
function pageShareImage(
  locale: Locale,
  currentPage: PageId,
  category: ServiceCategory | null,
  sub: ServiceCategory['subServices'][number] | null,
  landing: LocalCommercialLanding | null,
  serviceCategories: ServiceCategory[],
): string {
  if (category) {
    return (sub ? resolveSubServiceImage(category, sub, locale) : null) ?? resolveCategoryImage(category, locale) ?? BRANCH_PHOTOS.fargona;
  }
  if (landing) {
    const landingCategory = serviceCategories.find((item) => item.id === landing.serviceCategoryId);
    return (landingCategory ? resolveCategoryImage(landingCategory, locale) : null) ?? BRANCH_PHOTOS[landing.city];
  }
  if (currentPage === 'qoqon') return BRANCH_PHOTOS.qoqon;
  return BRANCH_PHOTOS.fargona;
}

function absoluteOgPath(origin: string, path: string): string {
  return path.startsWith('http') ? path : `${origin}${path.startsWith('/') ? '' : '/'}${path}`;
}

/** "<video title> — video | Radeski", shortened to the visible title length. */
function buildVideoSeoTitle(name: string, locale: Locale): string {
  const label = locale === 'ru' ? 'видео' : 'video';
  return fitTitle([
    `${name} — ${label} | Radeski Skin Clinic`,
    `${name} — ${label} | Radeski`,
    `${name} | Radeski`,
    name,
    shortenAtWord(name, TITLE_MAX_LENGTH),
  ]);
}

/** "Ashurov Dilshod Davlatovich — dermatoonkolog, Farg'ona | Radeski" (specialty + city searched together). */
function buildDoctorSeoTitle(doctor: Doctor, details: DoctorPageDetails | null, locale: Locale): string {
  const name = doctor.name[locale] || doctor.name.uz;
  const specialty = details?.specialtyLabels[0]?.toLowerCase();
  const city = details?.branches.length
    ? details.branches
        .map((branch) => (branch.id === 'kokand-branch' ? { uz: "Qo'qon", ru: 'Коканд', en: 'Kokand' } : { uz: "Farg'ona", ru: 'Фергана', en: 'Fergana' })[locale])
        .join(', ')
    : null;
  if (!specialty) return buildServiceSeoTitle(name, locale);
  const tail = city ? `${specialty}, ${city}` : specialty;
  return fitTitle([`${name} — ${tail} | Radeski Skin Clinic`, `${name} — ${tail} | Radeski`, `${name} — ${tail}`, buildServiceSeoTitle(name, locale)]);
}

function buildDoctorSeoDescription(doctor: Doctor, details: DoctorPageDetails | null, locale: Locale): string {
  const bio = doctor.bio[locale] || doctor.bio.uz;
  if (!details) return bio;
  const role = doctor.role[locale] || doctor.role.uz;
  const where = details.branches.map((branch) => branch.address[locale]).join('; ');
  const price = details.price
    ? locale === 'uz'
      ? ` Birinchi qabul — ${formatUzs(details.price, locale)}.`
      : locale === 'ru'
        ? ` Первичный приём — ${formatUzs(details.price, locale)}.`
        : ` First visit ${formatUzs(details.price, locale)}.`
    : '';
  const lead = `${doctor.name[locale] || doctor.name.uz} — ${role}.${price}`;
  return where ? `${lead} ${where}. ${bio}` : `${lead} ${bio}`;
}

const SPECIALIST_LANDINGS = new Set(['dermatolog', 'trixolog', 'podolog', 'onko-dermatolog', 'kosmetolog', 'bolalar-dermatologi']);

/** "Lazer epilyatsiya Farg'onada — narxlar | Radeski Skin Clinic" when prices are known. */
function buildLandingSeoTitle(
  landing: LocalCommercialLanding,
  details: LocalLandingDetails | null,
  locale: Locale,
): string {
  const base = getLocalizedCopy(landing.seo.title, locale);
  if (!details?.minPrice) return base;
  const h1 = getLocalizedCopy(landing.h1, locale);
  const tail = SPECIALIST_LANDINGS.has(landing.slug)
    ? { uz: 'qabul va narxlar', ru: 'запись и цены', en: 'booking & prices' }[locale]
    : { uz: 'narxlar', ru: 'цены', en: 'prices' }[locale];
  return fitTitle([`${h1} — ${tail} | Radeski Skin Clinic`, `${h1} — ${tail} | Radeski`, `${h1} — ${tail}`, base]);
}

/** Service, starting price and the first sentence about it — what searchers compare. */
function buildLandingSeoDescription(
  landing: LocalCommercialLanding,
  details: LocalLandingDetails | null,
  locale: Locale,
): string {
  const base = getLocalizedCopy(landing.seo.desc, locale);
  if (!details) return base;
  const h1 = getLocalizedCopy(landing.h1, locale);
  const unit = details.topic?.priceUnit ? getLocalizedCopy(details.topic.priceUnit, locale) : '';
  const price = details.minPrice
    ? locale === 'uz'
      ? ` — ${unit ? `${unit} ` : ''}${formatUzs(details.minPrice, locale)}dan`
      : locale === 'ru'
        ? ` — от ${formatUzs(details.minPrice, locale)}${unit ? ` за ${unit}` : ''}`
        : ` — from ${formatUzs(details.minPrice, locale)}${unit ? ` per ${unit}` : ''}`
    : '';
  const first = details.about[0]?.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? '';
  return first ? `${h1}${price}. ${first}` : `${h1}${price}. ${base}`;
}

/** Cuts a long headline at a word boundary, without a dangling "and"/"va"/"и" or comma. */
function shortenAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  let cut = text.slice(0, max + 1).replace(/\s+\S*$/, '');
  for (;;) {
    const trimmed = cut.replace(/[\s,;:—–-]+$/, '').replace(/\s+(va|yoki|bilan|и|или|от|для|and|or|a|the|of|for|from|to)$/i, '');
    if (trimmed === cut) break;
    cut = trimmed;
  }
  return cut;
}


const SECTION_PAGE: Partial<Record<PageId, keyof (typeof DICTIONARY)['uz']>> = {
  about: 'navAbout',
  services: 'navServices',
  doctors: 'navDoctors',
  prices: 'navPrices',
  articles: 'navArticles',
  videos: 'navVideos',
  branches: 'navBranches',
  results: 'navResults',
  dermoscan: 'navDermoScan',
  'daavlin-foto-kabinalari': 'navDaavlinShort',
};

function buildBreadcrumbs(ctx: {
  locale: Locale;
  currentPage: PageId;
  title: string;
  article: Article | null;
  doctor: Doctor | null;
  videoName: string | null;
  serviceCategory: ServiceCategory | null;
  serviceSubName: string | null;
  localCity: 'fargona' | 'qoqon' | null;
  hasDetail: boolean;
  /** Title of the section page itself (from the tab SEO table). */
  sectionTitle: string;
}): BreadcrumbItem[] {
  const { locale, currentPage } = ctx;
  const d = DICTIONARY[locale] as Record<string, string>;
  if (currentPage === 'home' && !ctx.localCity) return [];

  const items: BreadcrumbItem[] = [{ name: d.navHome, path: pagePath(locale, 'home') }];
  const shortTitle = ctx.title.split(' | ')[0].split(' — ')[0];

  if (ctx.localCity) {
    items.push({
      name: ctx.localCity === 'fargona' ? (locale === 'ru' ? 'Фергана' : locale === 'en' ? 'Fergana' : "Farg'ona") : locale === 'ru' ? 'Коканд' : locale === 'en' ? 'Kokand' : "Qo'qon",
      path: pagePath(locale, ctx.localCity),
    });
    if (currentPage !== ctx.localCity || ctx.hasDetail) items.push({ name: shortTitle, path: '' });
    return items;
  }

  const sectionKey = SECTION_PAGE[currentPage];
  const sectionName = sectionKey ? d[sectionKey] : ctx.sectionTitle.split(' | ')[0].split(' — ')[0];
  items.push({ name: sectionName, path: pagePath(locale, currentPage === 'conditions' ? 'services' : currentPage) });

  if (ctx.serviceCategory) {
    items.push({
      name: ctx.serviceCategory.title[locale] || ctx.serviceCategory.title.uz,
      path: serviceCategoryPath(locale, ctx.serviceCategory.id),
    });
    if (ctx.serviceSubName) items.push({ name: ctx.serviceSubName, path: '' });
  } else if (ctx.article) {
    items.push({ name: ctx.article.title[locale] || ctx.article.title.uz, path: '' });
  } else if (ctx.doctor) {
    items.push({ name: ctx.doctor.name[locale] || ctx.doctor.name.uz, path: '' });
  } else if (ctx.videoName) {
    items.push({ name: ctx.videoName, path: '' });
  } else if (ctx.hasDetail) {
    items.push({ name: shortTitle, path: '' });
  }
  return items;
}


/** Browser side: writes a RouteHead into the live document. */
export function applyRouteHead(head: RouteHead): void {
  document.title = head.title;
  document.documentElement.lang = head.lang;

  document.getElementById('clinical-schema-jsonld')?.remove();
  const script = document.createElement('script');
  script.id = 'clinical-schema-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(head.jsonLd);
  document.head.appendChild(script);

  const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
    let meta = document.querySelector(`meta[${attribute}="${key}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attribute, key);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  };

  setMeta('name', 'description', head.description);
  setMeta('name', 'keywords', head.keywords);
  setMeta('name', 'robots', head.robots);
  setMeta('property', 'og:title', head.title);
  setMeta('property', 'og:description', head.description);
  setMeta('property', 'og:url', head.canonical);
  setMeta('property', 'og:locale', head.ogLocale);
  setMeta('property', 'og:image', head.ogImage);
  setMeta('property', 'og:type', head.ogType);
  if (head.articleMeta) {
    setMeta('property', 'article:published_time', head.articleMeta.publishedTime);
    setMeta('property', 'article:modified_time', head.articleMeta.modifiedTime);
  } else {
    document.querySelectorAll('meta[property^="article:"]').forEach((node) => node.remove());
  }
  setMeta('name', 'twitter:title', head.title);
  setMeta('name', 'twitter:description', head.description);
  document.querySelectorAll('meta[name^="citation_"]').forEach((node) => node.remove());
  for (const tag of head.metaTags) {
    const meta = document.createElement('meta');
    meta.setAttribute('name', tag.name);
    meta.setAttribute('content', tag.content);
    document.head.appendChild(meta);
  }

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = head.canonical;

  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  for (const { hreflang, href } of head.hreflang) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    link.href = href;
    link.setAttribute('data-radeski-hreflang', 'true');
    document.head.appendChild(link);
  }
}
