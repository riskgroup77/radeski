/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * dkbkdsbc
 * hdkbscdbki
 */

import React, { Suspense, useState, useEffect, useMemo } from 'react';
import { trackEvent, trackPageView } from './utils/analytics';
import { invalidPhoneMessage, isPlausiblePhone, phoneUseNote } from './utils/phoneValidation';
import { findSubServiceByRouteParam, MERGED_SUB_SERVICES, subServiceRouteKey } from './utils/serviceSubSlug';
import { lazyPage } from './utils/lazyPage';
import { Routes, Route, Navigate, useParams, useLocation, Link } from 'react-router-dom';
import { Locale } from './types';
import ScrollToTop from './routing/ScrollToTop';
import RootRedirect from './routing/RootRedirect';
import LocaleAliasRedirect from './routing/LocaleAliasRedirect';
import {
  normalizeLocaleParam,
  saveLocale,
  getPreferredLocale,
} from './routing/locale';
import {
  PageId,
  getPageFromPathname,
  getArticleIdFromPathname,
  getDoctorIdFromPathname,
  getServiceCategoryIdFromPathname,
  getServiceSubIdFromPathname,
  getPromoSlugFromPathname,
  getConditionSlugFromPathname,
  getDaavlinSectionFromPathname,
  getDaavlinModelIdFromPathname,
  getLegacyDaavlinModelRedirectPath,
  getClinicLaserModelRedirectPath,
  pagePath,
  daavlinSectionPath,
  switchLocaleInPath,
  articlePath,
  doctorPath,
  serviceSubPath,
  serviceCategoryPath,
  servicesListPath,
} from './routing/paths';
import { useAppNavigation } from './routing/useAppNavigation';
import { DICTIONARY, getClinicRatingSummary } from './data';
import { clearAllLocalMedia } from './utils/localMediaStorage';
import Header from './components/Header';
import Hero from './components/Hero';
import { findPromoSlideBySlug } from './data/homePromoCarousel';
import { isDermatologyConditionSlug } from './data/dermatologyConditionsNav';
import Footer from './components/Footer';
import MediaImage from './components/MediaImage';
import { m, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Clock, ArrowRight, RefreshCw, AlertCircle, ExternalLink } from 'lucide-react';
import { useClinicData } from './hooks/useClinicData';
import { useCmsData } from './hooks/useCmsData';
import { createAppointment } from './api/publicApi';
import { clearPublicDataCache } from './api/publicDataSource';
import { submitAndPublishCustomerReview } from './api/submitCustomerReview';
import { fetchClientCountFromApi } from './utils/clientCount';
import { getPlatformLogo } from './utils/platformLogo';
import { ratingCountLabel } from './api/cmsMappers';
import { ApiError } from './api/client';
import { resolveArticleRouteKey, filterPublicArticles } from './utils/articles';
import { openAppointmentBooking, APPOINTMENT_LINK_REL, APPOINTMENT_LINK_TARGET, resolveClinicRatingUrl } from './config/links';
import { getLocalizedImage } from './utils/localizedImage';
import ArticleViewsBadge from './components/ArticleViewsBadge';
// Home-teaser hashtags need the article catalog index — loaded with the teaser, not the shell.
const ArticleHashtagList = React.lazy(() => import('./components/ArticleHashtagList'));

import HomeCarousel from './components/HomeCarousel';
import DoctorsHomeMarquee from './components/DoctorsHomeMarquee';
import ServiceTeaserCard from './components/ServiceTeaserCard';
import PartnersCarousel from './components/PartnersCarousel';
import CustomerReviewsSection from './components/CustomerReviewsSection';
import {
  getLocalCommercialFromPathname,
  getLocalCommercialLanding,
  isCityCommercialPathAttempt,
} from './data/localCommercialSeoCatalog';
import BookingChooser from './components/BookingChooser';
import ClinicAiChat from './components/ClinicAiChat';
import CityServiceLinks from './components/CityServiceLinks';

/** Main city service pages linked from the home page (each owns "<specialist> <city>"). */
const HOME_CITY_LANDING_SLUGS = ['dermatolog', 'kosmetolog', 'trixolog', 'podolog', 'lazer-epilyatsiya', 'dermatoskopiya', 'soch-ekish'];
import { buildClinicAiContext } from './utils/clinicAiContext';
import { sortDoctorsFeaturedFirst } from './utils/doctors';
import { getHomeServiceTeaserCategories } from './utils/homeServiceTeaser';
import {
  getEducationProgramSlugFromPathname,
  resolveEducationProgramId,
} from './utils/educationProgramRoutes';
import { resolveClinicEquipment } from './utils/clinicEquipmentRoutes';
import { doctorRouteKey, findDoctorByRouteParam } from './utils/doctorSlug';
import { findVideoByRouteParam, getVideoKeyFromPathname } from './utils/videoMeta';

// Route pages load on demand — the first paint only needs the shell + home page.
const PromoServicePage = lazyPage(() => import('./components/PromoServicePage'));
const About = lazyPage(() => import('./components/About'));
const Services = lazyPage(() => import('./components/Services'));
const ServiceCategoryPage = lazyPage(() => import('./components/ServiceCategoryPage'));
const DermatologyConditionPage = lazyPage(() => import('./components/DermatologyConditionPage'));
const ServiceSubPage = lazyPage(() => import('./components/ServiceSubPage'));
const ClinicEquipmentPage = lazyPage(() => import('./components/ClinicEquipmentPage'));
const Doctors = lazyPage(() => import('./components/Doctors'));
const DoctorPage = lazyPage(() => import('./components/DoctorPage'));
const VideosPage = lazyPage(() => import('./components/VideosPage'));
const VideoWatchPage = lazyPage(() => import('./components/VideoWatchPage'));
const BranchesPage = lazyPage(() => import('./components/BranchesPage'));
const TechnologiesPage = lazyPage(() => import('./components/TechnologiesPage'));
const DaavlinFotoKabinalariPage = lazyPage(() => import('./components/DaavlinFotoKabinalariPage'));
const DaavlinModelPage = lazyPage(() => import('./components/DaavlinModelPage'));
const DermoScanPage = lazyPage(() => import('./components/DermoScanPage'));
const SciencePage = lazyPage(() => import('./components/SciencePage'));
const ObrazovaniyaPage = lazyPage(() => import('./components/ObrazovaniyaPage'));
const EducationProgramPage = lazyPage(() => import('./components/EducationProgramPage'));
const MalakaOshirishPage = lazyPage(() => import('./components/MalakaOshirishPage'));
const TeleDermatologyPage = lazyPage(() => import('./components/TeleDermatologyPage'));
const SkinPathologyCenterPage = lazyPage(() => import('./components/SkinPathologyCenterPage'));
const JournalPage = lazyPage(() => import('./components/JournalPage'));
const FerganaLifeStylePage = lazyPage(() => import('./components/FerganaLifeStylePage'));
const ConferencePage = lazyPage(() => import('./components/ConferencePage'));
const BrandPage = lazyPage(() => import('./components/BrandPage'));
const ResultsPage = lazyPage(() => import('./components/ResultsPage'));
const Prices = lazyPage(() => import('./components/Prices'));
const Articles = lazyPage(() => import('./components/Articles'));
const ArticlePage = lazyPage(() => import('./components/ArticlePage'));
const AdminPanel = lazyPage(() => import('./components/AdminPanel'));
const LegalPage = lazyPage(() => import('./components/LegalPage'));
const QrFeedbackPage = lazyPage(() => import('./components/QrFeedbackPage'));
const KokandLandingPage = lazyPage(() => import('./components/KokandLandingPage'));
const NotFoundPage = lazyPage(() => import('./components/NotFoundPage'));
const FerganaLandingPage = lazyPage(() => import('./components/FerganaLandingPage'));
const LocalCommercialLandingPage = lazyPage(() => import('./components/LocalCommercialLandingPage'));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <RouteAnalytics />
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/rus/*" element={<LocaleAliasRedirect locale="ru" />} />
        <Route path="/eng/*" element={<LocaleAliasRedirect locale="en" />} />
        <Route path="/fikr" element={<Navigate to="/uz/fikr" replace />} />
        <Route path="/admin" element={<ClinicShell forcePage="admin" />} />
        <Route path="/:locale/*" element={<ClinicShell />} />
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </>
  );
}

/** Page views for the analytics providers (single-page app: one per route change). */
function RouteAnalytics() {
  const location = useLocation();
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);
  return null;
}

interface ClinicShellProps {
  forcePage?: 'admin';
}

function ClinicShell({ forcePage }: ClinicShellProps) {
  const { locale: localeParam } = useParams();
  const location = useLocation();
  const parsedLocale = normalizeLocaleParam(localeParam);
  const [adminLocale, setAdminLocale] = useState<Locale>(() => getPreferredLocale());
  const locale = parsedLocale ?? (forcePage === 'admin' ? adminLocale : getPreferredLocale());
  const currentPage: PageId = forcePage ?? getPageFromPathname(location.pathname);
  const articleId = getArticleIdFromPathname(location.pathname);
  const doctorId = getDoctorIdFromPathname(location.pathname);
  const serviceCategoryId = getServiceCategoryIdFromPathname(location.pathname);
  const serviceSubId = getServiceSubIdFromPathname(location.pathname);
  const promoSlug = getPromoSlugFromPathname(location.pathname);
  const conditionSlug = getConditionSlugFromPathname(location.pathname);
  const daavlinSection = getDaavlinSectionFromPathname(location.pathname);
  const daavlinModelId = getDaavlinModelIdFromPathname(location.pathname);
  const educationProgramSlug = getEducationProgramSlugFromPathname(location.pathname);
  const activeEducationProgramId = resolveEducationProgramId(educationProgramSlug);
  const localCommercialRoute = getLocalCommercialFromPathname(location.pathname);
  const activeLocalCommercial = localCommercialRoute
    ? getLocalCommercialLanding(localCommercialRoute.city, localCommercialRoute.slug) ?? null
    : null;
  const invalidCityCommercialSlug =
    isCityCommercialPathAttempt(location.pathname) && !activeLocalCommercial;
  const legacyDaavlinModelRedirect = getLegacyDaavlinModelRedirectPath(location.pathname);
  const clinicLaserModelRedirect = getClinicLaserModelRedirectPath(location.pathname);
  const activePromoSlide = promoSlug ? findPromoSlideBySlug(promoSlug) : null;
  const { goToPage, goToArticle, goToDoctor, goToServiceCategory, goToServiceSub, changeLocale: navigateLocale } = useAppNavigation(locale);
  const invalidLocale = Boolean(localeParam && !parsedLocale && !forcePage);
  const changeLocale = (nextLocale: Locale) => {
    saveLocale(nextLocale);
    if (forcePage === 'admin') {
      setAdminLocale(nextLocale);
      return;
    }
    navigateLocale(nextLocale);
  };

  const {
    doctors: dynamicDoctors,
    serviceCategories: dynamicServiceCategories,
    prices: dynamicPrices,
    pricesLoading,
    articles: dynamicArticles,
    loading: dataLoading,
    error: dataError,
    refetch: refetchClinicData,
    updateArticleViews,
    dictionaryOverrides,
  } = useClinicData({ live: forcePage === 'admin' });

  const {
    partners: cmsPartners,
    reviews: cmsReviews,
    branches: cmsBranches,
    treatmentResults: cmsTreatmentResults,
    videos: cmsVideos,
    clinicRatings: cmsClinicRatings,
    loading: cmsLoading,
    error: cmsError,
    clientCount: cmsClientCount,
    refetch: refetchCms,
  } = useCmsData({ live: forcePage === 'admin' });

  const activeServiceCategory = serviceCategoryId
    ? dynamicServiceCategories.find((category) => category.id === serviceCategoryId) ?? null
    : null;

  const activeEquipment =
    activeServiceCategory && serviceSubId ? resolveClinicEquipment(serviceSubId) : null;

  const activeServiceSub =
    activeServiceCategory && serviceSubId && !activeEquipment
      ? findSubServiceByRouteParam(serviceSubId, activeServiceCategory.subServices) ?? null
      : null;

  const activeDoctorPreview = doctorId
    ? findDoctorByRouteParam(doctorId, dynamicDoctors) ?? null
    : null;
  const videoKey = currentPage === 'videos' ? getVideoKeyFromPathname(location.pathname) : null;
  const activeVideo = videoKey ? findVideoByRouteParam(videoKey, cmsVideos) ?? null : null;
  // Old UUID / legacy links → the readable slug URL.
  const doctorCanonicalKey = activeDoctorPreview ? doctorRouteKey(activeDoctorPreview) : null;

  // DICTIONARY + clinic texts the admin edited (stored in the CMS, so every visitor sees them).
  const fullDictionary = useMemo(() => {
    const merged = { ...DICTIONARY } as typeof DICTIONARY;
    for (const lang of ['uz', 'ru', 'en'] as const) {
      merged[lang] = { ...DICTIONARY[lang], ...(dictionaryOverrides[lang] ?? {}) };
    }
    return merged;
  }, [dictionaryOverrides]);

  const d = fullDictionary[locale];

  // Inline Consultation / Be Beautiful form states
  const [inlinePhone, setInlinePhone] = useState('');
  const [inlineSubmitted, setInlineSubmitted] = useState(false);
  const [inlineLoading, setInlineLoading] = useState(false);

  // Clinic texts are saved to the CMS by the admin panel itself; nothing is kept locally anymore.
  const handleSaveLocalData = (_type: string, _data: unknown) => {};

  const handleResetLocalData = () => {
    void clearAllLocalMedia();
    void refetchClinicData();
    void refetchCms();
  };

  // One-off cleanup of the old browser-only copy of the clinic texts.
  useEffect(() => {
    try {
      localStorage.removeItem('radeski_dictionary_v1');
    } catch {
      // ignore
    }
  }, []);

  // <head> (title, meta, canonical, hreflang, JSON-LD) for this URL. The same resolver feeds
  // the build-time prerender, so crawlers without JavaScript see identical tags.
  // Loaded on demand: the prerendered HTML already carries the right <head> for the first
  // page, so the resolver (and the catalogs it reads) stays out of the startup bundle.
  useEffect(() => {
    let cancelled = false;
    // Device pages: their FAQ (JSON-LD) lives in the per-device text chunk — wait for it.
    const [, section, categoryId, subId] = location.pathname.split('/').filter(Boolean);
    const deviceDetails =
      section === 'services' && categoryId === 'apparatnaya-kosmetologiya' && subId
        ? import('./data/equipment/equipmentDetails').then((mod) => mod.loadEquipmentDetails(subId))
        : null;
    void Promise.all([import('./seo/resolveRouteHead'), deviceDetails]).then(([{ applyRouteHead, resolveRouteHead }]) => {
      if (cancelled) return;
      applyRouteHead(
        resolveRouteHead({
          pathname: location.pathname,
          locale,
          origin: window.location.origin,
          forcePage,
          serviceCategories: dynamicServiceCategories,
          articles: dynamicArticles,
          doctors: dynamicDoctors,
          clinicRatings: cmsClinicRatings,
          dataLoading,
          videos: cmsVideos,
          prices: dynamicPrices,
        }),
      );
    });
    return () => {
      cancelled = true;
    };
  }, [location.pathname, locale, forcePage, dynamicServiceCategories, dynamicArticles, dynamicDoctors, cmsClinicRatings, dataLoading, cmsVideos, dynamicPrices]);

  // Barcha "Qabulga yozilish" tugmalari tanlov oynasini ochadi (onlayn sahifa yoki Telegram bot)
  const handleOpenAppointmentWithService = (_catId?: string) => {
    openAppointmentBooking();
  };

  const [inlineError, setInlineError] = useState('');
  const handleInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlinePhone.trim()) return;
    if (!isPlausiblePhone(inlinePhone)) {
      setInlineError(invalidPhoneMessage(locale));
      return;
    }
    setInlineError('');

    setInlineLoading(true);
    try {
      await createAppointment({ phone_number: inlinePhone.trim() });
      setInlineSubmitted(true);
      // Conversion: the home-page "leave your number" form (no personal data in the event).
      trackEvent('appointment_submit', { form: 'home_inline', page_path: window.location.pathname });
      setInlinePhone('');
      void fetchClientCountFromApi();
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : locale === 'uz'
            ? 'Arizani yuborishda xatolik yuz berdi'
            : locale === 'ru'
              ? 'Ошибка при отправке заявки'
              : 'Failed to submit request';
      trackEvent('form_error', { form: 'home_inline', page_path: window.location.pathname });
      alert(message);
    } finally {
      setInlineLoading(false);
    }
  };

  useEffect(() => {
    if (parsedLocale) saveLocale(parsedLocale);
  }, [parsedLocale]);

  const homeDoctorsCarousel = useMemo(
    () => sortDoctorsFeaturedFirst(dynamicDoctors),
    [dynamicDoctors],
  );

  const homeServiceTeaserCategories = useMemo(
    () => getHomeServiceTeaserCategories(dynamicServiceCategories),
    [dynamicServiceCategories],
  );

  const clinicAiContext = useMemo(
    () =>
      buildClinicAiContext(locale, {
        serviceCategories: dynamicServiceCategories,
        doctors: dynamicDoctors,
        articles: dynamicArticles,
      }),
    [locale, dynamicServiceCategories, dynamicDoctors, dynamicArticles],
  );

  const isQrFeedbackPage = currentPage === 'fikr';

  // Redirects run after every hook so the hook order never changes between renders.
  if (doctorId && doctorCanonicalKey && doctorId !== doctorCanonicalKey && parsedLocale) {
    return <Navigate to={doctorPath(parsedLocale, doctorCanonicalKey)} replace />;
  }

  // Old UUID / legacy sub-service links → the readable URL.
  if (parsedLocale && activeServiceCategory && activeServiceSub && serviceSubId !== subServiceRouteKey(activeServiceSub)) {
    return (
      <Navigate to={serviceSubPath(parsedLocale, activeServiceCategory.id, subServiceRouteKey(activeServiceSub))} replace />
    );
  }

  // Sub-services folded into their category page (nginx sends the same 301 to crawlers).
  const mergedSub =
    parsedLocale && serviceCategoryId && serviceSubId
      ? MERGED_SUB_SERVICES.find(
          (merged) => merged.categoryId === serviceCategoryId && (merged.slug === serviceSubId || merged.id === serviceSubId),
        )
      : undefined;
  if (parsedLocale && mergedSub) {
    return <Navigate to={serviceCategoryPath(parsedLocale, mergedSub.categoryId)} replace />;
  }

  const legacyContactsRedirect =
    !forcePage && location.pathname.split('/').filter(Boolean)[1] === 'contacts';

  if (legacyContactsRedirect && parsedLocale) {
    return <Navigate to={pagePath(parsedLocale, 'branches')} replace />;
  }

  const clinicEquipmentLegacy =
    !forcePage && location.pathname.split('/').filter(Boolean)[1] === 'clinic-equipment';

  if (clinicEquipmentLegacy && parsedLocale) {
    return <Navigate to={daavlinSectionPath(parsedLocale, 'contacts')} replace />;
  }

  if (invalidLocale) {
    return (
      <Navigate
        to={switchLocaleInPath(location.pathname, getPreferredLocale())}
        replace
      />
    );
  }

  return (
    <div
      className={`bg-brand-white min-h-screen overflow-x-clip text-brand-text-primary antialiased selection:bg-brand-gold selection:text-white ${
        isQrFeedbackPage ? 'pt-0' : 'app-header-offset'
      }`}
    >

      {(dataError || cmsError) && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
          <div className="site-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2 text-sm text-amber-900">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{dataError || cmsError}</span>
            </div>
            <button
              onClick={() => { void refetchClinicData(); void refetchCms(); }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold rounded-lg cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {locale === 'uz' ? 'Qayta yuklash' : locale === 'ru' ? 'Повторить' : 'Retry'}
            </button>
          </div>
        </div>
      )}

      {dataLoading && currentPage !== 'admin' && !isQrFeedbackPage && (
        // Static content is already on screen — show a slim, non-blocking bar under the header
        // instead of veiling the whole page while the API refreshes it.
        <div
          className="fixed inset-x-0 top-(--app-header-live-h) z-30 h-0.5 overflow-hidden pointer-events-none"
          role="progressbar"
          aria-label={locale === 'uz' ? "Ma'lumotlar yuklanmoqda" : locale === 'ru' ? 'Загрузка данных' : 'Loading data'}
        >
          <div className="app-loading-bar__fill h-full w-1/3 bg-brand-gold" />
        </div>
      )}

      {/* 1. Header Navigation */}
      {!isQrFeedbackPage && (
        <Header
          currentPage={currentPage}
          locale={locale}
          dictionary={d}
          onNavigate={goToPage}
          onChangeLocale={changeLocale}
          onOpenAppointment={() => handleOpenAppointmentWithService()}
          serviceCategories={dynamicServiceCategories}
          articles={dynamicArticles}
          doctors={dynamicDoctors}
          prices={dynamicPrices}
          videos={cmsVideos}
          treatmentResults={cmsTreatmentResults}
          branches={cmsBranches}
          onOpenServiceCategory={goToServiceCategory}
        />
      )}

      {/* 2. Main Page Renderings based on current routing Tab */}
      {/* initial={false}: the first page shows at once (on a server-rendered page its HTML is
          already on screen); later navigations fade in. Also applies to the page's own
          entrance animations on that first page. */}
      <AnimatePresence mode="wait" initial={false}>
        <m.main
          // At least one screen tall, so the footer stays below the fold while the page's code and
          // data load (otherwise it renders mid-screen and jumps down: layout shift).
          className="min-h-screen"
          key={`${currentPage}-${articleId ?? ''}-${doctorId ?? ''}-${serviceCategoryId ?? ''}-${serviceSubId ?? ''}-${promoSlug ?? ''}-${conditionSlug ?? ''}-${localCommercialRoute?.slug ?? ''}-${daavlinSection}-${daavlinModelId ?? ''}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <Suspense fallback={<PageLoadingFallback />}>
          {activeLocalCommercial && (
            <LocalCommercialLandingPage
              locale={locale}
              landing={activeLocalCommercial}
              appointmentLabel={d.appointmentBtn}
              prices={dynamicPrices}
              articles={dynamicArticles}
              doctors={dynamicDoctors}
              results={cmsTreatmentResults}
              reviews={cmsReviews}
            />
          )}

          {invalidCityCommercialSlug && (
            <section className="py-20 px-4 text-center min-h-[50vh]">
              <h1 className="text-2xl font-extrabold text-brand-text-primary mb-3">
                {locale === 'uz' ? 'Sahifa topilmadi' : locale === 'ru' ? 'Страница не найдена' : 'Page not found'}
              </h1>
              <p className="text-brand-text-muted mb-6 max-w-md mx-auto">
                {locale === 'uz'
                  ? "So'ralgan sahifa mavjud emas yoki o'chirilgan. Bosh sahifa yoki shahar bo'limiga qayting."
                  : locale === 'ru'
                    ? 'Запрошенная страница не существует или была удалена. Вернитесь на главную или в раздел города.'
                    : 'The requested page does not exist or was removed. Return to home or the city hub.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => goToPage('home')} className="px-5 py-2.5 bg-brand-gold text-white font-bold text-xs rounded-xl cursor-pointer">
                  {locale === 'uz' ? 'Bosh sahifa' : locale === 'ru' ? 'Главная' : 'Home'}
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(location.pathname.includes('/fargona/') ? 'fargona' : 'qoqon')}
                  className="px-5 py-2.5 border border-brand-sectiongray bg-brand-white text-brand-text-primary font-semibold text-xs rounded-xl cursor-pointer"
                >
                  {location.pathname.includes('/fargona/')
                    ? locale === 'uz'
                      ? 'Farg\'ona bo\'limi'
                      : locale === 'ru'
                        ? 'Раздел Фергана'
                        : 'Fergana hub'
                    : locale === 'uz'
                      ? 'Qo\'qon bo\'limi'
                      : locale === 'ru'
                        ? 'Раздел Коканд'
                        : 'Kokand hub'}
                </button>
              </div>
            </section>
          )}

          {!activeLocalCommercial && promoSlug && activePromoSlide && (
            <PromoServicePage
              locale={locale}
              slide={activePromoSlide}
              appointmentLabel={d.appointmentBtn}
            />
          )}

          {!activeLocalCommercial && promoSlug && !activePromoSlide && (
            <section className="py-20 text-center min-h-[50vh]">
              <p className="text-brand-text-muted">
                {locale === 'uz' ? 'Sahifa topilmadi' : locale === 'ru' ? 'Страница не найдена' : 'Page not found'}
              </p>
              <button type="button" onClick={() => goToPage('home')} className="mt-4 text-brand-gold font-semibold cursor-pointer">
                {locale === 'uz' ? 'Bosh sahifa' : locale === 'ru' ? 'Главная' : 'Home'}
              </button>
            </section>
          )}

          {!activeLocalCommercial && conditionSlug && isDermatologyConditionSlug(conditionSlug) && (
            <DermatologyConditionPage
              locale={locale}
              slug={conditionSlug}
              category={
                activeServiceCategory ??
                dynamicServiceCategories.find((c) => c.id === 'dermatologiya') ?? {
                  id: 'dermatologiya',
                  title: { uz: 'Dermatologiya', ru: 'Дерматология', en: 'Dermatology' },
                  description: { uz: '', ru: '', en: '' },
                  icon: 'ScanFace',
                  subServices: [],
                }
              }
            />
          )}

          {!activeLocalCommercial && conditionSlug && !isDermatologyConditionSlug(conditionSlug) && (
            <section className="py-20 text-center min-h-[50vh]">
              <p className="text-brand-text-muted">
                {locale === 'uz' ? 'Sahifa topilmadi' : locale === 'ru' ? 'Страница не найдена' : 'Page not found'}
              </p>
            </section>
          )}

          {!promoSlug && !conditionSlug && !activeLocalCommercial && currentPage === 'home' && (
            <div id="home-dashboard">
              {/* Hero Slider banner */}
              <Hero
                locale={locale}
                onOpenAppointment={() => handleOpenAppointmentWithService()}
                onNavigate={goToPage}
                clientCount={cmsClientCount}
                doctorsCount={dynamicDoctors.length > 0 ? dynamicDoctors.length : undefined}
              />

              {/* 12 Departments - Services Carousel teaser */}
              <section id="services-teaser" className="py-16 bg-brand-offwhite">
                <div className="site-container">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 lg:mb-10">
                    <div>
                      <span className="text-xs font-bold text-brand-gold tracking-wider uppercase">{d.navServices}</span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-text-primary mt-1 tracking-tight">
                        {locale === 'uz' ? "Biz davolaydigan asosiy sohalar" : locale === 'ru' ? "Ключевые области лечения" : "Primary Clinical Expertise"}
                      </h3>
                    </div>
                    <button
                      onClick={() => goToPage('services')}
                      className="text-xs font-bold text-brand-gold hover:text-brand-gold-dark flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <span>{locale === 'uz' ? "Barcha 13 ta xizmatni ko'rish" : locale === 'ru' ? "Посмотреть все 13 направлений" : "Explore all 13 services"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5 xl:gap-6">
                    {homeServiceTeaserCategories.map((category) => (
                      <ServiceTeaserCard
                        key={category.id}
                        category={category}
                        locale={locale}
                        viewDetailsLabel={d.viewDetails}
                        onOpen={goToServiceCategory}
                      />
                    ))}
                  </div>
                </div>
              </section>

              {/* Professional Clincal Doctors Carousel teaser */}
              <section id="doctors-teaser" className="py-16 bg-brand-white border-y border-brand-sectiongray">
                <div className="site-container">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
                    <div>
                      <span className="text-xs font-bold text-brand-gold tracking-wider uppercase">{d.navDoctors}</span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-text-primary mt-1 tracking-tight">
                        {locale === 'uz' ? "Malakali mutaxassislarimiz" : locale === 'ru' ? "Наши квалифицированные врачи" : "Meet Our Certified Physicians"}
                      </h3>
                    </div>
                    <button
                      onClick={() => goToPage('doctors')}
                      className="text-xs font-bold text-brand-gold hover:text-brand-gold-dark flex items-center gap-1 cursor-pointer"
                    >
                      <span>{locale === 'uz' ? "Barcha shifokorlar profili" : locale === 'ru' ? "Посмотреть анкеты всех врачей" : "Meet entire clinical team"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <DoctorsHomeMarquee
                    doctors={homeDoctorsCarousel}
                    locale={locale}
                    educationLabel={d.education}
                    viewProfileLabel={d.viewProfile}
                    onDoctorClick={goToDoctor}
                    ariaLabel={
                      locale === 'uz'
                        ? 'Shifokorlar karuseli'
                        : locale === 'ru'
                          ? 'Карусель врачей'
                          : 'Doctors carousel'
                    }
                  />
                </div>
              </section>

              {/* Be Beautiful - Inline CTA consultation form */}
              <section id="be-beautiful-cta" className="py-20 bg-gradient-to-tr from-brand-dark-navy via-brand-dark-navy to-brand-deep-blue relative overflow-hidden">
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-gold/15 rounded-full blur-3xl" />
                <div className="site-container text-center relative z-10">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-brand-white tracking-tight">
                    {d.beBeautiful}
                  </h3>
                  <p className="text-slate-300 mt-4 max-w-xl mx-auto text-sm sm:text-base font-light">
                    {d.beBeautifulDesc}
                  </p>

                  {!inlineSubmitted ? (
                    <>
                    <form onSubmit={handleInlineSubmit} className="mt-8 max-w-md mx-auto w-full px-1 flex flex-col sm:flex-row gap-3">
                      <input
                        id="inline-phone-input"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={inlinePhone}
                        onChange={(e) => setInlinePhone(e.target.value)}
                        placeholder="+998 (__) ___-__-__"
                        className="w-full flex-1 px-4 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 focus:bg-white font-medium focus:border-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/25 text-white focus:text-brand-text-primary transition-all text-base sm:text-sm placeholder-slate-400 min-h-[48px]"
                      />
                      <button
                        id="inline-submit-btn"
                        type="submit"
                        disabled={inlineLoading}
                        className="w-full sm:w-auto px-6 py-3.5 bg-brand-gold hover:bg-brand-gold-dark text-white font-extrabold text-sm rounded-xl transition-all cursor-pointer shadow-lg shadow-brand-gold/10 min-h-[48px]"
                      >
                        {inlineLoading ? (locale === 'uz' ? "Yuborilmoqda..." : locale === 'ru' ? "Отправка..." : "Sending...") : d.submitBtn}
                      </button>
                    </form>
                    {inlineError ? (
                      <p role="alert" className="mt-3 text-sm font-semibold text-red-300">{inlineError}</p>
                    ) : null}
                    <p className="mt-3 text-xs text-slate-400">{phoneUseNote(locale)}</p>
                    </>
                  ) : (
                    <div className="mt-8 p-6 bg-brand-gold/10 border border-brand-gold-dark/30 rounded-2xl max-w-md mx-auto text-brand-gold-light text-sm font-medium leading-relaxed">
                      {locale === 'uz' ? "Arizangiz qabul qilindi! Operatorlarimiz tez orada sizga qo'ng'iroq qilishadi." : 
                       locale === 'ru' ? "Заявка успешно принята! Наши операторы скоро свяжутся с вами." : 
                                         "Your request has been filed! Our desk operators will call you shortly."}
                    </div>
                  )}
                </div>
              </section>

              {/* Trust Ratings & Gallery and Clinical Quality Indicators */}
              <section id="trust-reviews" className="py-16 bg-brand-sectiongray">
                <div className="site-container text-center">
                  <span className="text-xs font-bold text-brand-gold tracking-wider uppercase">{locale === 'uz' ? "Ko'rsatkichlar & Fikrlar" : locale === 'ru' ? "Рейтинги и Отзывы" : "Endorsements"}</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-text-primary tracking-tight mt-1 mb-4">
                    {locale === 'uz' ? "Insonlar nega aynan bizni tanlashadi?" : locale === 'ru' ? "Почему пациенты доверяют именно нам?" : "What supports our clinical trust?"}
                  </h3>
                  <p className="text-sm sm:text-base text-brand-text-muted max-w-2xl mx-auto leading-relaxed mb-10">
                    {d.trustSectionDesc}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cmsClinicRatings.map((plat) => {
                      const reviewUrl = resolveClinicRatingUrl(plat.platform, plat.url);
                      const platformSummary = getClinicRatingSummary(
                        plat.platform,
                        locale,
                        plat.summary,
                      );
                      const cardClassName =
                        'bg-brand-white rounded-2xl p-6 border border-brand-sectiongray text-left flex flex-col shadow-xs transition-all h-full';
                      const cardContent = (
                        <>
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-brand-gold-light/10 rounded-xl flex items-center justify-center text-xl shadow-xs shrink-0">
                              {getPlatformLogo(plat.platform)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="font-extrabold text-brand-text-primary text-lg leading-none">{plat.platform}</h4>
                                {reviewUrl ? (
                                  <ExternalLink className="w-4 h-4 text-brand-gold shrink-0 opacity-70" aria-hidden="true" />
                                ) : null}
                              </div>
                              {plat.rating ? (
                                <span className="text-xl font-black text-brand-gold block mt-2">{plat.rating} / 5.0</span>
                              ) : null}
                              {ratingCountLabel(plat, locale) ? (
                                <p className="text-xs text-brand-text-muted mt-1">{ratingCountLabel(plat, locale)}</p>
                              ) : null}
                            </div>
                          </div>

                          {platformSummary ? (
                            <div className="mt-5 pt-4 border-t border-brand-sectiongray flex-1">
                              <p className="text-[11px] font-bold text-brand-gold uppercase tracking-wide">
                                {d.trustCardSummaryLabel}
                              </p>
                              <p className="text-xs sm:text-sm text-brand-text-primary font-medium mt-2 leading-relaxed">
                                {platformSummary}
                              </p>
                            </div>
                          ) : null}

                          {reviewUrl ? (
                            <p className="text-[11px] font-semibold text-brand-gold mt-4">
                              {locale === 'uz'
                                ? "Sharhlarni ko'rish"
                                : locale === 'ru'
                                  ? 'Читать отзывы'
                                  : 'View reviews'}
                            </p>
                          ) : null}
                        </>
                      );

                      return reviewUrl ? (
                        <a
                          key={plat.id}
                          href={reviewUrl}
                          target={APPOINTMENT_LINK_TARGET}
                          rel={APPOINTMENT_LINK_REL}
                          className={`${cardClassName} hover:border-brand-gold/35 hover:shadow-md hover:-translate-y-0.5 cursor-pointer group`}
                        >
                          {cardContent}
                        </a>
                      ) : (
                        <div key={plat.id} className={cardClassName}>
                          {cardContent}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Latest News / Blog preview teaser */}
              <section id="articles-teaser" className="py-16 bg-brand-white border-t border-brand-sectiongray">
                <div className="site-container">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
                    <div>
                      <span className="text-xs font-bold text-brand-gold tracking-wider uppercase">{d.navArticles}</span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-text-primary mt-1 tracking-tight">
                        {locale === 'uz' ? "Teri sog'lig'i haqida so'nggi tavsiyalar" : locale === 'ru' ? "Полезная дерматологическая база знаний" : "Expert Clinical Knowledgebase"}
                      </h3>
                    </div>
                    <button
                      onClick={() => goToPage('articles')}
                      className="text-xs font-bold text-brand-gold hover:text-brand-gold-dark flex items-center gap-1 cursor-pointer"
                    >
                      <span>{locale === 'uz' ? "Barcha maqolalarni o'qish" : locale === 'ru' ? "Посмотреть все статьи" : "Read all articles"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="px-1 sm:px-10">
                    <HomeCarousel
                      items={filterPublicArticles(dynamicArticles)}
                      visibleCount={3}
                      autoPlayMs={5000}
                      arrowsInside
                      getKey={(art) => art.id}
                      gridClassName="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      ariaLabel={
                        locale === 'uz'
                          ? 'Maqolalar karuseli'
                          : locale === 'ru'
                            ? 'Карусель статей'
                            : 'Articles carousel'
                      }
                      renderItem={(art) => (
                        <Link
                          to={articlePath(locale, resolveArticleRouteKey(art))}
                          className="bg-brand-white rounded-xl border border-brand-sectiongray overflow-hidden shadow-xs hover:shadow-sm transition-all flex flex-col justify-between group cursor-pointer h-full"
                        >
                          <div className="h-48 overflow-hidden bg-brand-offwhite relative">
                            {(() => {
                              const artImage = getLocalizedImage(art.images, locale) ?? art.image;
                              return artImage ? (
                                <MediaImage src={artImage} alt={art.title[locale]} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-brand-text-muted text-xs">—</div>
                              );
                            })()}
                          </div>
                          <div className="p-5">
                            <span className="text-[10px] text-brand-text-muted font-light font-mono mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                              <span>{art.date}</span>
                              <ArticleViewsBadge views={art.views} locale={locale} className="text-[10px]" />
                            </span>
                            <Suspense fallback={null}>
                              <ArticleHashtagList
                                article={art}
                                locale={locale}
                                limit={5}
                                className="flex flex-wrap gap-x-2 gap-y-1 mb-2"
                                itemClassName="text-[10px] font-semibold text-brand-gold/90"
                              />
                            </Suspense>
                            <h4 className="font-extrabold text-brand-text-primary text-sm sm:text-base leading-snug group-hover:text-brand-gold transition-colors line-clamp-2">
                              {art.title[locale]}
                            </h4>
                            <p className="text-xs text-brand-text-muted mt-2 line-clamp-2 leading-relaxed font-light">
                              {art.summary[locale]}
                            </p>
                            <span className="mt-4 inline-flex text-xs font-bold text-brand-gold items-center gap-0.5">
                              {d.readMore} <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </Link>
                      )}
                    />
                  </div>
                </div>
              </section>

              {/* Partners teaser */}
              {cmsPartners.length > 0 && (
                <section id="partners-teaser" className="py-20 bg-gradient-to-b from-brand-offwhite via-brand-white to-brand-offwhite border-t border-brand-sectiongray relative overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true">
                    <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-gold/10 blur-3xl" />
                    <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-brand-gold/5 blur-3xl" />
                  </div>

                  <div className="site-container relative">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                      <span className="text-xs font-bold text-brand-gold tracking-wider uppercase">
                        {locale === 'uz' ? 'Hamkorlar' : locale === 'ru' ? 'Партнеры' : 'Partners'}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-text-primary mt-1 tracking-tight">
                        {locale === 'uz'
                          ? 'Bizning ishonchli hamkorlarimiz'
                          : locale === 'ru'
                            ? 'Наши надежные партнеры'
                            : 'Our trusted partners'}
                      </h3>
                      <p className="text-brand-text-muted mt-4 text-sm sm:text-base leading-relaxed">
                        {locale === 'uz'
                          ? 'Radeski klinikasi dunyoning yetakchi tibbiy va kosmetologik brendlari bilan hamkorlik qiladi.'
                          : locale === 'ru'
                            ? 'Клиника Radeski сотрудничает с ведущими мировыми медицинскими и косметологическими брендами.'
                            : 'Radeski Clinic partners with leading global medical and aesthetic brands.'}
                      </p>
                    </div>

                    <PartnersCarousel
                      partners={cmsPartners}
                      locale={locale}
                      ariaLabel={
                        locale === 'uz'
                          ? 'Hamkorlar karuseli'
                          : locale === 'ru'
                            ? 'Карусель партнеров'
                            : 'Partners carousel'
                      }
                      badgeLabel={
                        locale === 'uz'
                          ? 'Rasmiy hamkor'
                          : locale === 'ru'
                            ? 'Официальный партнер'
                            : 'Official partner'
                      }
                    />
                  </div>
                </section>
              )}

              <CustomerReviewsSection
                locale={locale}
                reviews={cmsReviews}
                serviceCategories={dynamicServiceCategories}
                onSubmitReview={async (review) => {
                  await submitAndPublishCustomerReview(review);
                  clearPublicDataCache();
                  await refetchCms({ live: true });
                }}
              />

              {/* 10. Robust SEO block with coordinates and MAP integration */}
              <section id="seo-rich-block" className="py-20 bg-brand-offwhite border-t border-brand-sectiongray">
                <div className="site-container text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-text-primary tracking-tight">
                    {d.seoTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed max-w-3xl mx-auto mt-4 font-light">
                    {d.seoText}
                  </p>
                  
                  {/* Embedded Location and address details */}
                  <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-brand-text-secondary font-medium">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-white border border-brand-sectiongray rounded-lg shadow-2xs">
                      <MapPin className="w-4 h-4 text-brand-gold" />
                      Farg'ona, O'zbekiston Ovozi 1B
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-white border border-brand-sectiongray rounded-lg shadow-2xs">
                      <Phone className="w-4 h-4 text-brand-gold" />
                      +998 (73) 200-73-73 · +998 95 210 73 73
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-white border border-brand-sectiongray rounded-lg shadow-2xs">
                      <Clock className="w-4 h-4 text-brand-gold" />
                      {locale === 'uz' ? "Farg'ona: Du.-Sha. 08:00 - 18:00 · Qo'qon: har kuni 08:00 - 20:00" : locale === 'ru' ? "Фергана: Пн.-Сб. 08:00 - 18:00 · Коканд: ежедневно 08:00 - 20:00" : "Fergana: Mon.-Sat. 8AM - 6PM · Kokand: daily 8AM - 8PM"}
                    </span>
                  </div>

                  {/* The city pages own "dermatolog Farg'ona"-type searches: link them from the home page. */}
                  <div className="max-w-4xl mx-auto text-left">
                    <CityServiceLinks locale={locale} slugs={HOME_CITY_LANDING_SLUGS} />
                  </div>
                </div>
              </section>
            </div>
          )}

          {currentPage === 'fikr' && (
            <QrFeedbackPage
              locale={locale}
              serviceCategories={dynamicServiceCategories}
              onSubmitReview={async (review) => {
                await submitAndPublishCustomerReview(review);
                clearPublicDataCache();
                await refetchCms({ live: true });
              }}
            />
          )}

          {currentPage === 'about' && (
            <About 
              locale={locale} 
              onOpenAppointment={() => handleOpenAppointmentWithService()} 
              dictionary={d}
            />
          )}

          {currentPage === 'services' && activeServiceCategory && activeEquipment && (
            <ClinicEquipmentPage
              locale={locale}
              category={activeServiceCategory}
              equipment={activeEquipment}
              articles={dynamicArticles}
              dictionary={d}
              prices={dynamicPrices}
              videos={cmsVideos}
              results={cmsTreatmentResults}
            />
          )}

          {currentPage === 'services' && activeServiceCategory && activeServiceSub && (
            <ServiceSubPage
              locale={locale}
              category={activeServiceCategory}
              sub={activeServiceSub}
              articles={dynamicArticles}
              dictionary={d}
              prices={dynamicPrices}
              onBackToCategory={() => goToServiceCategory(activeServiceCategory.id)}
              onBackToList={() => goToPage('services')}
            />
          )}

          {currentPage === 'services' && activeServiceCategory && !activeServiceSub && !activeEquipment && !serviceSubId && (
            <ServiceCategoryPage
              locale={locale}
              category={activeServiceCategory}
              articles={dynamicArticles}
              dictionary={d}
              prices={dynamicPrices}
              doctors={dynamicDoctors}
              results={cmsTreatmentResults}
              reviews={cmsReviews}
              onOpenAppointment={handleOpenAppointmentWithService}
              onOpenSub={(subId) => goToServiceSub(activeServiceCategory.id, subId)}
              onBackToList={() => goToPage('services')}
            />
          )}

          {currentPage === 'services' &&
            serviceSubId &&
            activeServiceCategory &&
            !activeServiceSub &&
            !activeEquipment &&
            !dataLoading && (
              <Navigate to={serviceCategoryPath(locale, activeServiceCategory.id)} replace />
            )}

          {currentPage === 'services' && serviceCategoryId && !activeServiceCategory && !dataLoading && (
            <Navigate to={servicesListPath(locale)} replace />
          )}

          {currentPage === 'services' && !serviceCategoryId && (
            <Services 
              locale={locale} 
              onOpenAppointment={handleOpenAppointmentWithService} 
              serviceCategories={dynamicServiceCategories}
              dictionary={d}
            />
          )}

          {currentPage === 'doctors' && doctorId && (
            <DoctorPage
              locale={locale}
              doctorId={doctorId}
              doctors={dynamicDoctors}
              loading={dataLoading}
              dictionary={d}
              onBackToList={() => goToPage('doctors')}
              onOpenAppointment={() => handleOpenAppointmentWithService()}
              prices={dynamicPrices}
              reviews={cmsReviews}
              articles={dynamicArticles}
            />
          )}

          {currentPage === 'doctors' && !doctorId && (
            <Doctors
              locale={locale}
              onOpenAppointment={() => handleOpenAppointmentWithService()}
              onOpenDoctor={goToDoctor}
              doctors={dynamicDoctors}
              dictionary={d}
            />
          )}

          {currentPage === 'prices' && (
            <Prices 
              locale={locale} 
              onOpenAppointment={handleOpenAppointmentWithService} 
              prices={dynamicPrices}
              serviceCategories={dynamicServiceCategories}
              loading={pricesLoading}
              dictionary={d}
            />
          )}

          {currentPage === 'articles' && articleId && (
            <ArticlePage
              locale={locale}
              articleId={articleId}
              articles={dynamicArticles}
              serviceCategories={dynamicServiceCategories}
              doctors={dynamicDoctors}
              videos={cmsVideos}
              dictionary={d}
              onBackToList={() => goToPage('articles')}
              onOpenArticle={goToArticle}
              onViewsUpdate={updateArticleViews}
            />
          )}

          {currentPage === 'articles' && !articleId && (
            <Articles
              locale={locale}
              articles={dynamicArticles}
              dictionary={d}
            />
          )}

          {currentPage === 'admin' && (
            <AdminPanel
              locale={locale}
              dictionary={d}
              fullDictionary={fullDictionary}
              doctors={dynamicDoctors}
              serviceCategories={dynamicServiceCategories}
              prices={dynamicPrices}
              articles={dynamicArticles}
              clinicRatings={cmsClinicRatings}
              clinicVideos={cmsVideos}
              treatmentResults={cmsTreatmentResults}
              clinicPartners={cmsPartners}
              customerReviews={cmsReviews}
              onSaveLocalData={handleSaveLocalData}
              onResetLocalData={handleResetLocalData}
              onRefresh={() => {
                // The admin just changed content — drop this browser's cached copies so the
                // public pages (other tabs) show the edit immediately.
                clearPublicDataCache();
                return refetchClinicData();
              }}
              onRefreshCms={() => {
                clearPublicDataCache();
                return refetchCms();
              }}
              onClose={() => goToPage('home')}
            />
          )}

          {currentPage === 'terms' && (
            <LegalPage locale={locale} type="terms" />
          )}

          {currentPage === 'privacy' && (
            <LegalPage locale={locale} type="privacy" />
          )}

          {currentPage === 'videos' && !videoKey && (
            <VideosPage
              locale={locale}
              dictionary={d}
              videos={cmsVideos}
              loading={cmsLoading}
              serviceCategories={dynamicServiceCategories}
            />
          )}

          {currentPage === 'videos' && videoKey && (
            activeVideo ? (
              <VideoWatchPage video={activeVideo} videos={cmsVideos} articles={dynamicArticles} locale={locale} dictionary={d} />
            ) : cmsLoading || cmsVideos.length === 0 ? (
              <VideosPage locale={locale} dictionary={d} videos={[]} loading />
            ) : (
              <NotFoundPage locale={locale} />
            )
          )}

          {currentPage === 'branches' && (
            <BranchesPage
              locale={locale}
              dictionary={d}
              branches={cmsBranches}
              onOpenAppointment={() => handleOpenAppointmentWithService()}
            />
          )}

          {!activeLocalCommercial && !invalidCityCommercialSlug && currentPage === 'qoqon' && !localCommercialRoute && (
            <KokandLandingPage locale={locale} appointmentLabel={d.appointmentBtn} />
          )}

          {!activeLocalCommercial && !invalidCityCommercialSlug && currentPage === 'fargona' && !localCommercialRoute && (
            <FerganaLandingPage locale={locale} appointmentLabel={d.appointmentBtn} />
          )}

          {!activeLocalCommercial && currentPage === 'technologies' && (
            <TechnologiesPage locale={locale} />
          )}

          {currentPage === 'daavlin-foto-kabinalari' &&
            (legacyDaavlinModelRedirect ? (
              <Navigate to={legacyDaavlinModelRedirect} replace />
            ) : clinicLaserModelRedirect ? (
              <Navigate to={clinicLaserModelRedirect} replace />
            ) : daavlinModelId ? (
              <DaavlinModelPage locale={locale} modelId={daavlinModelId} />
            ) : daavlinSection !== 'about' && location.pathname.split('/').filter(Boolean)[2] !== 'models' ? (
              <Navigate to={pagePath(locale, 'daavlin-foto-kabinalari')} replace />
            ) : (
              <DaavlinFotoKabinalariPage locale={locale} />
            ))}
          {currentPage === 'dermoscan' && <DermoScanPage locale={locale} />}
          {currentPage === 'science' && <SciencePage locale={locale} />}
          {currentPage === 'obrazovaniya' && educationProgramSlug && !activeEducationProgramId && (
            <Navigate to={pagePath(locale, 'obrazovaniya')} replace />
          )}
          {currentPage === 'obrazovaniya' && activeEducationProgramId && (
            <EducationProgramPage locale={locale} programId={activeEducationProgramId} />
          )}
          {currentPage === 'obrazovaniya' && !educationProgramSlug && (
            <ObrazovaniyaPage locale={locale} />
          )}
          {currentPage === 'malaka-oshirish' && <MalakaOshirishPage locale={locale} />}
          {currentPage === 'tele-dermatology' && <TeleDermatologyPage locale={locale} />}
          {currentPage === 'skin-pathology-center' && <SkinPathologyCenterPage locale={locale} />}
          {currentPage === 'journal' && <JournalPage locale={locale} />}
          {currentPage === 'fergana-life-style' && <FerganaLifeStylePage locale={locale} />}
          {currentPage === 'konferensiya' && <ConferencePage locale={locale} />}
          {currentPage === 'brend' && <BrandPage locale={locale} />}
          {currentPage === 'not-found' && <NotFoundPage locale={locale} />}

          {currentPage === 'results' && (
            <ResultsPage
              locale={locale}
              dictionary={d}
              results={cmsTreatmentResults}
              loading={cmsLoading}
              onOpenAppointment={() => handleOpenAppointmentWithService()}
              serviceCategories={dynamicServiceCategories}
            />
          )}

          </Suspense>
        </m.main>
      </AnimatePresence>

      {/* 3. Global Footer block */}
      {!isQrFeedbackPage && (
        <Footer
          locale={locale}
          dictionary={d}
          onNavigate={goToPage}
          onOpenAppointment={() => handleOpenAppointmentWithService()}
          currentPage={currentPage}
        />
      )}

      <BookingChooser locale={locale} />
      {currentPage !== 'admin' && !isQrFeedbackPage && (
        <ClinicAiChat locale={locale} context={clinicAiContext} />
      )}

    </div>
  );
}

/** Shown for the split second a route's code chunk is downloading. */
function PageLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-start justify-center pt-24" aria-busy="true">
      <div className="h-1 w-40 overflow-hidden rounded-full bg-brand-sectiongray">
        <div className="app-loading-bar__fill h-full w-1/3 bg-brand-gold" />
      </div>
    </div>
  );
}
