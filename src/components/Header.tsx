import { Fragment, useState, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Phone, MapPin, ChevronDown, ChevronRight, Clock } from 'lucide-react';
import { Locale, ServiceCategory, type Article, type Doctor, type PriceItem } from '../types';
import { DICTIONARY, SERVICE_CATEGORIES } from '../data';
import {
  BRAND_NAV_OVERVIEW,
  BRAND_NAV_TITLE,
} from '../data/brandContent';
import { DAAVLIN_MODELS_NAV_ALL, DAAVLIN_MODELS_NAV_TITLE, DAAVLIN_NAV_MODELS } from '../data/daavlinNav';
import SiteLogo from './SiteLogo';
import NavSideFlyout from './NavSideFlyout';
import NavDropdownPanel from './NavDropdownPanel';
import AppointmentBookingLink from './AppointmentBookingLink';
import {
  getInstitutionalNavSection,
  institutionalTopicHref,
  type InstitutionalNavId,
  type InstitutionalNavSection,
} from '../data/institutionalNavContent';
import {
  PageId,
  pagePath,
  serviceCategoryPath,
  servicesListPath,
  articlesListPath,
  articlePath,
  doctorPath,
  doctorsListPath,
  getDoctorIdFromPathname,
  brandPath,
  daavlinModelPath,
  daavlinSectionPath,
  getServiceCategoryIdFromPathname,
  getServiceSubIdFromPathname,
  getConditionSlugFromPathname,
  getArticleIdFromPathname,
  getDaavlinModelIdFromPathname,
  type DaavlinModelId,
} from '../routing/paths';
import {
  categoryHasServiceNavFlyout,
  getServiceNavFlyoutContent,
  isServiceNavFlyoutItemActive,
  type ServiceNavFlyoutItem,
} from '../utils/serviceNavFlyout';
import { buildArticleNavGroups } from '../utils/articleNavGroups';
import { buildDoctorNavGroups, doctorNavName, type DoctorNavGroup } from '../utils/doctorNavGroups';
import { doctorRouteKey } from '../utils/doctorSlug';
import {
  buildPriceNavGroups,
  formatPriceFrom,
  priceAreaHash,
  priceSectionHash,
  type PriceNavGroup,
} from '../utils/priceNavGroups';
import { resolveArticleRouteKey } from '../utils/articles';
import { getHeaderTopBarContacts } from '../config/clinicContacts';
import { getClinicMapOpenUrl, KOKAND_BRANCH_MAP_OPEN_URL } from '../config/links';
import { handleHomeLogoClick } from '../utils/scrollToTop';
import {
  NAV_SIDE_FLYOUT_SELECTOR,
  useNavDropdownHoverZone,
  useNavSideFlyoutController,
} from '../utils/navDropdownHover';
import { usePriorityNav } from '../hooks/usePriorityNav';
import { MobileNavMediaMenu, NavMediaMenu } from './NavMediaMenu';
import { branchNavGroups, resultAreaGroups, videoAreaGroups, type NavMediaGroup } from '../utils/mediaNavGroups';
import { CLINIC_BRANCHES, type ClinicBranch, type ClinicVideo, type TreatmentResult } from '../data/sitePagesContent';

interface HeaderProps {
  currentPage: PageId;
  locale: Locale;
  onNavigate: (page: PageId) => void;
  onChangeLocale: (locale: Locale) => void;
  onOpenAppointment: () => void;
  serviceCategories?: ServiceCategory[];
  articles?: Article[];
  /** CMS doctors: the Doctors menu groups them by specialty. */
  doctors?: Doctor[];
  /** CMS price list: the Prices menu shows its sections, grouped, with the lowest price. */
  prices?: PriceItem[];
  /** CMS videos and treatment results: their menus list them by Services area. */
  videos?: ClinicVideo[];
  treatmentResults?: TreatmentResult[];
  /** CMS branches: the Branches menu lists each with its address, phone and hours. */
  branches?: ClinicBranch[];
  onOpenServiceCategory?: (categoryId: string) => void;
  /** DICTIONARY merged with admin-edited clinic texts (working hours…). */
  dictionary?: Record<string, string>;
}

/** Scroll distance after which the contact rows collapse and the header turns compact. */
const SCROLL_COLLAPSE_PX = 24;

/** Two-line nav labels (brand subtitles) only on very wide screens; elsewhere single line. */
const NAV_SUBTITLE_CLASS = 'hidden min-[1800px]:block';

function DaavlinNavLabel({
  locale,
  size = 'nav',
}: {
  locale: Locale;
  size?: 'nav' | 'mobile';
}) {
  const d = DICTIONARY[locale];

  if (size === 'mobile') {
    return (
      <span className="inline-flex flex-col items-start text-left leading-[1.15]">
        <span className="font-semibold">{d.navDaavlinShort}</span>
        <span className="text-xs font-medium leading-snug">{d.navDaavlinSubtitle}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col items-start text-left leading-[1.12] min-[1800px]:max-w-[7rem]">
      <span className="whitespace-nowrap">{d.navDaavlinShort}</span>
      <span className={`${NAV_SUBTITLE_CLASS} text-[10px] font-medium leading-snug whitespace-normal`}>
        {d.navDaavlinSubtitle}
      </span>
    </span>
  );
}

function getCompactAppointmentLabel(locale: Locale): string {
  if (locale === 'uz') return 'Qabul';
  if (locale === 'ru') return 'Запись';
  return 'Book';
}

function getMoreLabel(locale: Locale): string {
  if (locale === 'uz') return 'Yana';
  if (locale === 'ru') return 'Ещё';
  return 'More';
}

function getCityLabels(locale: Locale) {
  if (locale === 'ru') return { fergana: 'Фергана', kokand: 'Коканд' };
  if (locale === 'en') return { fergana: 'Fergana', kokand: 'Kokand' };
  return { fergana: "Farg'ona", kokand: "Qo'qon" };
}

const INSTITUTIONAL_NAV_ORDER: InstitutionalNavId[] = [
  'skin-pathology-center',
  'obrazovaniya',
  'malaka-oshirish',
  'science',
  'tele-dermatology',
  'journal',
  'fergana-life-style',
  'konferensiya',
];

/** Sections that always sit in the "More" menu on desktop, however wide the screen. */
const MORE_MENU_ONLY = new Set<InstitutionalNavId>(['journal', 'fergana-life-style', 'konferensiya']);

/** Page nav items whose desktop trigger opens a dropdown (and shows a chevron). */
const DROPDOWN_PAGE_IDS = new Set<PageId>([
  'about',
  'services',
  'daavlin-foto-kabinalari',
  'doctors',
  'prices',
  'articles',
  'videos',
  'branches',
  'results',
]);

/** Page menus built from NavMediaMenu (groups with a side panel of items). */
type MediaMenuId = 'videos' | 'branches' | 'results';
const MEDIA_MENU_IDS = new Set<PageId>(['videos', 'branches', 'results']);

type DesktopNavEntry =
  | { key: string; kind: 'page'; item: { id: PageId; label: string } }
  | { key: string; kind: 'institutional'; sectionId: InstitutionalNavId };

/**
 * A section in the "More" menu that has its own topics (e.g. Education programs): the row
 * opens the section, hovering it lists the topics in a side panel, like the Services menu.
 */
function MoreMenuSectionRow({
  title,
  subtitle,
  href,
  active,
  flyoutTitle,
  topics,
  overview,
  isFlyoutOpen,
  onRowEnter,
  onRowLeave,
  onNavigate,
}: {
  title: string;
  subtitle?: string;
  href: string;
  active: boolean;
  flyoutTitle: string;
  topics: { id: string; label: string; href: string; active: boolean }[];
  overview: { label: string; href: string };
  isFlyoutOpen: boolean;
  onRowEnter: () => void;
  onRowLeave: (event: React.MouseEvent) => void;
  onNavigate: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={rowRef} className="relative overflow-visible" onMouseEnter={onRowEnter} onMouseLeave={onRowLeave}>
      <Link
        to={href}
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={isFlyoutOpen}
        onClick={onNavigate}
        className={`flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-brand-offwhite ${
          active || isFlyoutOpen ? 'bg-brand-gold-light/10' : ''
        }`}
      >
        <span className="min-w-0">
          <span
            className={`block text-[13px] font-semibold leading-snug ${
              active ? 'text-brand-gold-dark' : 'text-brand-text-primary'
            }`}
          >
            {title}
          </span>
          {subtitle && (
            <span className="block text-[11px] font-medium leading-snug text-brand-text-muted mt-0.5">{subtitle}</span>
          )}
        </span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-brand-gold/80" />
      </Link>
      <NavSideFlyout
        isOpen={isFlyoutOpen}
        anchorRef={rowRef}
        title={flyoutTitle}
        onMouseEnter={onRowEnter}
        onMouseLeave={onRowLeave}
      >
        {topics.map((topic) => (
          <Link
            key={topic.id}
            to={topic.href}
            role="menuitem"
            onClick={onNavigate}
            className={`block px-4 py-2 text-[12px] font-medium leading-snug break-words transition-colors hover:bg-brand-offwhite ${
              topic.active
                ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
                : 'text-brand-text-secondary hover:text-brand-text-primary'
            }`}
          >
            {topic.label}
          </Link>
        ))}
        <Link
          to={overview.href}
          role="menuitem"
          onClick={onNavigate}
          className="block border-t border-brand-sectiongray/60 mt-1 px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
        >
          {overview.label}
        </Link>
      </NavSideFlyout>
    </div>
  );
}

function InstitutionalNavLabel({
  section,
  locale,
  size = 'nav',
}: {
  section: InstitutionalNavSection;
  locale: Locale;
  size?: 'nav' | 'mobile';
}) {
  const title = section.navShort?.[locale] ?? section.label[locale];
  const subtitle = section.navSubtitle?.[locale];

  if (!subtitle) {
    return <span className={size === 'nav' ? 'whitespace-nowrap' : ''}>{title}</span>;
  }

  if (size === 'mobile') {
    return (
      <span className="inline-flex flex-col items-start text-left leading-[1.15]">
        <span className="font-semibold">{title}</span>
        <span className="text-xs font-medium leading-snug">{subtitle}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col items-start text-left leading-[1.12] min-[1800px]:max-w-[7.25rem]">
      <span className="whitespace-nowrap">{title}</span>
      <span className={`${NAV_SUBTITLE_CLASS} text-[10px] font-medium leading-snug whitespace-normal`}>
        {subtitle}
      </span>
    </span>
  );
}

function ServiceCategoryDropdownRow({
  locale,
  category,
  isFlyoutOpen,
  onRowEnter,
  onRowLeave,
  onNavigateCategory,
  onNavigateFlyoutItem,
  itemClass,
  flyoutItemClass,
  onKeepParentOpen,
}: {
  locale: Locale;
  category: ServiceCategory;
  isFlyoutOpen: boolean;
  onRowEnter: () => void;
  onRowLeave: (event: React.MouseEvent) => void;
  onNavigateCategory: () => void;
  onNavigateFlyoutItem: () => void;
  itemClass: string;
  flyoutItemClass: (item: ServiceNavFlyoutItem) => string;
  onKeepParentOpen?: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const flyoutContent = getServiceNavFlyoutContent(category, locale);

  const handleRowEnter = () => {
    onKeepParentOpen?.();
    onRowEnter();
  };

  if (!flyoutContent) {
    return (
      <Link
        to={serviceCategoryPath(locale, category.id)}
        role="menuitem"
        onClick={onNavigateCategory}
        className={itemClass}
      >
        {category.title[locale] || category.title.uz}
      </Link>
    );
  }

  return (
    <div
      ref={rowRef}
      data-nav-service-row={category.id}
      className="relative overflow-visible"
      onMouseEnter={handleRowEnter}
      onMouseLeave={onRowLeave}
    >
      <Link
        to={serviceCategoryPath(locale, category.id)}
        role="menuitem"
        onClick={onNavigateCategory}
        className={`${itemClass} flex items-center justify-between gap-2`}
      >
        <span className="min-w-0 break-words">{category.title[locale] || category.title.uz}</span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-brand-gold/80" />
      </Link>

      <NavSideFlyout
        isOpen={isFlyoutOpen}
        anchorRef={rowRef}
        title={flyoutContent.title}
        onMouseEnter={handleRowEnter}
        onMouseLeave={onRowLeave}
      >
        {flyoutContent.items.map((item) => (
          <Link
            key={item.key}
            to={item.href}
            role="menuitem"
            onClick={onNavigateFlyoutItem}
            className={flyoutItemClass(item)}
          >
            {item.label}
          </Link>
        ))}
      </NavSideFlyout>
    </div>
  );
}

function DoctorGroupDropdownRow({
  locale,
  group,
  isFlyoutOpen,
  onRowEnter,
  onRowLeave,
  onNavigate,
  itemClass,
  doctorItemClass,
  flyoutTitle,
  onKeepParentOpen,
}: {
  locale: Locale;
  group: DoctorNavGroup;
  isFlyoutOpen: boolean;
  onRowEnter: () => void;
  onRowLeave: (event: React.MouseEvent) => void;
  onNavigate: () => void;
  itemClass: string;
  doctorItemClass: (routeKey: string) => string;
  flyoutTitle: string;
  onKeepParentOpen?: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleRowEnter = () => {
    onKeepParentOpen?.();
    onRowEnter();
  };

  return (
    <div
      ref={rowRef}
      data-nav-doctor-row={group.id}
      className="relative overflow-visible"
      onMouseEnter={handleRowEnter}
      onMouseLeave={onRowLeave}
    >
      <Link
        to={doctorsListPath(locale)}
        role="menuitem"
        onClick={onNavigate}
        className={`${itemClass} flex items-center justify-between gap-2`}
      >
        <span className="min-w-0 break-words">{group.label[locale]}</span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-brand-gold/80" />
      </Link>

      <NavSideFlyout
        isOpen={isFlyoutOpen}
        anchorRef={rowRef}
        title={flyoutTitle}
        onMouseEnter={handleRowEnter}
        onMouseLeave={onRowLeave}
      >
        {group.doctors.map((doctor) => {
          const routeKey = doctorRouteKey(doctor);
          return (
            <Link
              key={doctor.id}
              to={doctorPath(locale, routeKey)}
              role="menuitem"
              onClick={onNavigate}
              className={doctorItemClass(routeKey)}
            >
              {doctorNavName(doctor, locale)}
            </Link>
          );
        })}
      </NavSideFlyout>
    </div>
  );
}

function PriceGroupDropdownRow({
  locale,
  group,
  isFlyoutOpen,
  onRowEnter,
  onRowLeave,
  onNavigate,
  itemClass,
  sectionItemClass,
  onKeepParentOpen,
}: {
  locale: Locale;
  group: PriceNavGroup;
  isFlyoutOpen: boolean;
  onRowEnter: () => void;
  onRowLeave: (event: React.MouseEvent) => void;
  onNavigate: () => void;
  itemClass: string;
  sectionItemClass: (categoryId: string) => string;
  onKeepParentOpen?: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const pricesHref = pagePath(locale, 'prices');

  const handleRowEnter = () => {
    onKeepParentOpen?.();
    onRowEnter();
  };

  if (group.categories.length === 0) {
    return (
      <Link to={pricesHref} role="menuitem" onClick={onNavigate} className={itemClass}>
        {group.label[locale]}
      </Link>
    );
  }

  return (
    <div
      ref={rowRef}
      data-nav-price-row={group.id}
      className="relative overflow-visible"
      onMouseEnter={handleRowEnter}
      onMouseLeave={onRowLeave}
    >
      <Link
        to={`${pricesHref}${priceAreaHash(group.id)}`}
        role="menuitem"
        onClick={onNavigate}
        className={`${itemClass} flex items-center justify-between gap-2`}
      >
        <span className="min-w-0 break-words">{group.label[locale]}</span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-brand-gold/80" />
      </Link>

      <NavSideFlyout
        isOpen={isFlyoutOpen}
        anchorRef={rowRef}
        title={group.label[locale]}
        onMouseEnter={handleRowEnter}
        onMouseLeave={onRowLeave}
      >
        {group.categories.map((category) => (
          <Link
            key={category.id}
            to={`${pricesHref}${priceSectionHash(category.id)}`}
            role="menuitem"
            onClick={onNavigate}
            className={sectionItemClass(category.id)}
          >
            <span className="block">{category.label}</span>
            {category.minPrice !== null && (
              <span className="block mt-0.5 text-[11px] font-semibold text-brand-gold-dark whitespace-nowrap">
                {formatPriceFrom(category.minPrice, locale)}
              </span>
            )}
          </Link>
        ))}
      </NavSideFlyout>
    </div>
  );
}

function ArticleCategoryDropdownRow({
  locale,
  group,
  isFlyoutOpen,
  onRowEnter,
  onRowLeave,
  onNavigateCategory,
  onNavigateArticle,
  itemClass,
  articleItemClass,
  flyoutTitle,
  onKeepParentOpen,
}: {
  locale: Locale;
  group: ReturnType<typeof buildArticleNavGroups>[number];
  isFlyoutOpen: boolean;
  onRowEnter: () => void;
  onRowLeave: (event: React.MouseEvent) => void;
  onNavigateCategory: () => void;
  onNavigateArticle: () => void;
  itemClass: string;
  articleItemClass: (routeKey: string) => string;
  flyoutTitle: string;
  onKeepParentOpen?: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { category, articles: categoryArticles } = group;

  const handleRowEnter = () => {
    onKeepParentOpen?.();
    onRowEnter();
  };

  return (
    <div
      ref={rowRef}
      data-nav-article-row={category.id}
      className="relative overflow-visible"
      onMouseEnter={handleRowEnter}
      onMouseLeave={onRowLeave}
    >
      <Link
        to={serviceCategoryPath(locale, category.id)}
        role="menuitem"
        onClick={onNavigateCategory}
        className={`${itemClass} flex items-center justify-between gap-2`}
      >
        <span className="min-w-0 break-words">{category.title[locale] || category.title.uz}</span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-brand-gold/80" />
      </Link>

      <NavSideFlyout
        isOpen={isFlyoutOpen}
        anchorRef={rowRef}
        title={flyoutTitle}
        onMouseEnter={handleRowEnter}
        onMouseLeave={onRowLeave}
      >
        {categoryArticles.map((article) => {
          const routeKey = resolveArticleRouteKey(article);
          return (
            <Link
              key={article.id}
              to={articlePath(locale, routeKey)}
              role="menuitem"
              onClick={onNavigateArticle}
              className={articleItemClass(routeKey)}
              title={article.title[locale] || article.title.uz}
            >
              {article.title[locale] || article.title.uz}
            </Link>
          );
        })}
      </NavSideFlyout>
    </div>
  );
}

export default function Header({
  currentPage,
  locale,
  onNavigate,
  onChangeLocale,
  serviceCategories = [],
  articles = [],
  doctors = [],
  prices = [],
  videos = [],
  treatmentResults = [],
  branches = [],
  onOpenServiceCategory,
  dictionary,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isArticlesDropdownOpen, setIsArticlesDropdownOpen] = useState(false);
  const [isDoctorsDropdownOpen, setIsDoctorsDropdownOpen] = useState(false);
  const [isPricesDropdownOpen, setIsPricesDropdownOpen] = useState(false);
  const [openMediaMenu, setOpenMediaMenu] = useState<MediaMenuId | null>(null);
  const [activePriceGroupFlyout, setActivePriceGroupFlyout] = useState<string | null>(null);
  const [isMobilePricesOpen, setIsMobilePricesOpen] = useState(false);
  const [isMobilePriceGroupOpen, setIsMobilePriceGroupOpen] = useState<string | null>(null);
  const [activeDoctorGroupFlyout, setActiveDoctorGroupFlyout] = useState<string | null>(null);
  const [isMobileDoctorsOpen, setIsMobileDoctorsOpen] = useState(false);
  const [isMobileDoctorGroupOpen, setIsMobileDoctorGroupOpen] = useState<string | null>(null);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isDaavlinDropdownOpen, setIsDaavlinDropdownOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isMobileArticlesOpen, setIsMobileArticlesOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [isMobileDaavlinOpen, setIsMobileDaavlinOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<InstitutionalNavId | null>(null);
  const [isMobileInstitutionalOpen, setIsMobileInstitutionalOpen] = useState<InstitutionalNavId | null>(
    null,
  );
  const [activeServiceCategoryFlyout, setActiveServiceCategoryFlyout] = useState<string | null>(null);
  const [activeArticleCategoryFlyout, setActiveArticleCategoryFlyout] = useState<string | null>(null);
  const [isMobileServiceFlyoutOpen, setIsMobileServiceFlyoutOpen] = useState<string | null>(null);
  const [isMobileArticleCategoryOpen, setIsMobileArticleCategoryOpen] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mainRowRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const moreCloseTimerRef = useRef<number | null>(null);
  const [moreFlyoutId, setMoreFlyoutId] = useState<string | null>(null);
  const moreFlyout = useNavSideFlyoutController(moreMenuRef, setMoreFlyoutId, 300);
  const articlesMenuRef = useRef<HTMLDivElement>(null);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const doctorsMenuRef = useRef<HTMLDivElement>(null);
  const pricesMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const d = { ...DICTIONARY[locale], ...dictionary };
  const topBar = getHeaderTopBarContacts(locale);
  const cityLabels = getCityLabels(locale);
  const ferganaMapUrl = topBar.ferganaMapUrl || getClinicMapOpenUrl();
  const kokandMapUrl = topBar.kokandMapUrl || KOKAND_BRANCH_MAP_OPEN_URL;
  const mapOpenLabel =
    locale === 'ru' ? 'Открыть на карте' : locale === 'en' ? 'Open in map' : 'Xaritada ochish';
  const callLabel = locale === 'ru' ? 'Позвонить' : locale === 'en' ? 'Call' : 'Telefon';
  const activeServiceCategoryId = getServiceCategoryIdFromPathname(location.pathname);
  const activeServiceSubId = getServiceSubIdFromPathname(location.pathname);
  const activeConditionSlug = getConditionSlugFromPathname(location.pathname);
  const activeArticleRouteKey = getArticleIdFromPathname(location.pathname);
  const activeDoctorRouteKey = getDoctorIdFromPathname(location.pathname);
  const activeDaavlinModelId = getDaavlinModelIdFromPathname(location.pathname);
  const daavlinModels = DAAVLIN_NAV_MODELS;

  const branchContacts = [
    {
      key: 'fergana',
      city: cityLabels.fergana,
      address: topBar.ferganaAddress,
      mapUrl: ferganaMapUrl,
      phone: topBar.primaryPhone,
    },
    {
      key: 'kokand',
      city: cityLabels.kokand,
      address: topBar.kokandAddress,
      mapUrl: kokandMapUrl,
      phone: topBar.kokandPhone,
    },
  ];

  const navServiceCategories = useMemo(
    () => (serviceCategories.length > 0 ? serviceCategories : SERVICE_CATEGORIES),
    [serviceCategories],
  );


  const articleNavGroups = useMemo(
    () => buildArticleNavGroups(articles, navServiceCategories),
    [articles, navServiceCategories],
  );

  const doctorNavGroups = useMemo(() => buildDoctorNavGroups(doctors), [doctors]);

  const doctorGroupFlyout = useNavSideFlyoutController(
    doctorsMenuRef,
    setActiveDoctorGroupFlyout,
    300,
  );

  const closeDoctorsMenu = () => {
    doctorGroupFlyout.cancelClose();
    setIsDoctorsDropdownOpen(false);
    setActiveDoctorGroupFlyout(null);
  };

  const doctorsMenuHover = useNavDropdownHoverZone(
    () => {
      setIsDoctorsDropdownOpen(true);
      setIsPricesDropdownOpen(false);
      setIsServicesDropdownOpen(false);
      setIsArticlesDropdownOpen(false);
      setActiveMegaMenu(null);
      setIsMoreDropdownOpen(false);
    },
    closeDoctorsMenu,
    doctorsMenuRef,
    isDoctorsDropdownOpen,
    560,
  );

  const priceNavGroups = useMemo(
    () => buildPriceNavGroups(prices, locale, navServiceCategories),
    [prices, locale, navServiceCategories],
  );
  const mediaNavGroups = useMemo<Record<MediaMenuId, NavMediaGroup[]>>(
    () => ({
      videos: videoAreaGroups(videos, locale, navServiceCategories),
      results: resultAreaGroups(treatmentResults, locale, navServiceCategories),
      branches: branchNavGroups(branches.length > 0 ? branches : CLINIC_BRANCHES, locale),
    }),
    [videos, treatmentResults, branches, locale, navServiceCategories],
  );

  // Another menu opened: the Videos / Branches / Results menu closes.
  useEffect(() => {
    if (
      isServicesDropdownOpen ||
      isDoctorsDropdownOpen ||
      isPricesDropdownOpen ||
      isArticlesDropdownOpen ||
      isAboutDropdownOpen ||
      isDaavlinDropdownOpen ||
      isMoreDropdownOpen ||
      activeMegaMenu
    ) {
      setOpenMediaMenu(null);
    }
  }, [
    isServicesDropdownOpen,
    isDoctorsDropdownOpen,
    isPricesDropdownOpen,
    isArticlesDropdownOpen,
    isAboutDropdownOpen,
    isDaavlinDropdownOpen,
    isMoreDropdownOpen,
    activeMegaMenu,
  ]);

  const openMediaMenuById = (id: MediaMenuId) => {
    setIsServicesDropdownOpen(false);
    setIsDoctorsDropdownOpen(false);
    setIsPricesDropdownOpen(false);
    setIsArticlesDropdownOpen(false);
    setIsAboutDropdownOpen(false);
    setIsDaavlinDropdownOpen(false);
    setIsMoreDropdownOpen(false);
    setActiveMegaMenu(null);
    setOpenMediaMenu(id);
  };

  const activePriceSection =
    currentPage === 'prices' ? decodeURIComponent(location.hash.replace(/^#/, '')).trim() : '';

  const priceGroupFlyout = useNavSideFlyoutController(
    pricesMenuRef,
    setActivePriceGroupFlyout,
    300,
  );

  const closePricesMenu = () => {
    priceGroupFlyout.cancelClose();
    setIsPricesDropdownOpen(false);
    setActivePriceGroupFlyout(null);
  };

  const pricesMenuHover = useNavDropdownHoverZone(
    () => {
      setIsPricesDropdownOpen(true);
      setIsDoctorsDropdownOpen(false);
      setIsServicesDropdownOpen(false);
      setIsArticlesDropdownOpen(false);
      setActiveMegaMenu(null);
      setIsMoreDropdownOpen(false);
    },
    closePricesMenu,
    pricesMenuRef,
    isPricesDropdownOpen,
    560,
  );

  const articleCategoryFlyout = useNavSideFlyoutController(
    articlesMenuRef,
    setActiveArticleCategoryFlyout,
    300,
  );

  const closeArticlesMenu = () => {
    articleCategoryFlyout.cancelClose();
    setIsArticlesDropdownOpen(false);
    setActiveArticleCategoryFlyout(null);
  };

  const serviceCategoryFlyout = useNavSideFlyoutController(
    servicesMenuRef,
    setActiveServiceCategoryFlyout,
    300,
  );

  const closeServicesMenu = () => {
    serviceCategoryFlyout.cancelClose();
    setIsServicesDropdownOpen(false);
    setActiveServiceCategoryFlyout(null);
  };

  const servicesMenuHover = useNavDropdownHoverZone(
    () => {
      setIsServicesDropdownOpen(true);
      setIsArticlesDropdownOpen(false);
      setIsDoctorsDropdownOpen(false);
      setIsPricesDropdownOpen(false);
      setActiveMegaMenu(null);
      setIsMoreDropdownOpen(false);
    },
    closeServicesMenu,
    servicesMenuRef,
    isServicesDropdownOpen,
    560,
  );

  const articlesMenuHover = useNavDropdownHoverZone(
    () => {
      setIsArticlesDropdownOpen(true);
      setIsDoctorsDropdownOpen(false);
      setIsPricesDropdownOpen(false);
      setActiveMegaMenu(null);
      setIsMoreDropdownOpen(false);
    },
    closeArticlesMenu,
    articlesMenuRef,
    isArticlesDropdownOpen,
    560,
  );

  const servicesDropdownTitle =
    locale === 'uz' ? 'Asosiy sohalar' : locale === 'ru' ? 'Основные направления' : 'Main areas';

  const allServicesLabel =
    locale === 'uz' ? "Barcha xizmatlar ro'yxati" : locale === 'ru' ? 'Все услуги' : 'All services';

  const articlesDropdownTitle =
    locale === 'uz'
      ? "Maqola yo'nalishlari"
      : locale === 'ru'
        ? 'Направления статей'
        : 'Article topics';

  const allArticlesLabel =
    locale === 'uz' ? "Barcha maqolalar ro'yxati" : locale === 'ru' ? 'Все статьи' : 'All articles';

  const doctorsDropdownTitle =
    locale === 'uz'
      ? "Shifokorlar yo'nalishlari"
      : locale === 'ru'
        ? 'Врачи по направлениям'
        : 'Doctors by specialty';

  const allDoctorsLabel =
    locale === 'uz' ? "Barcha shifokorlar ro'yxati" : locale === 'ru' ? 'Все врачи' : 'All doctors';

  const pricesDropdownTitle =
    locale === 'uz' ? "Yo'nalishlar bo'yicha narxlar" : locale === 'ru' ? 'Прейскурант по направлениям' : 'Price list by area';

  const priceAreaAllLabel =
    locale === 'uz' ? "Barcha bo'limlar narxlari" : locale === 'ru' ? 'Все разделы направления' : 'All sections of this area';

  const pricesExtraTitle =
    locale === 'uz' ? "Boshqa bo'limlar" : locale === 'ru' ? 'Другие разделы' : 'Other sections';

  const allPricesLabel =
    locale === 'uz' ? "To'liq narxlar ro'yxati" : locale === 'ru' ? 'Весь прейскурант' : 'Full price list';

  const doctorsInGroupTitle = locale === 'uz' ? 'Shifokorlar' : locale === 'ru' ? 'Врачи' : 'Doctors';

  const articlesInCategoryTitle =
    locale === 'uz' ? 'Maqolalar' : locale === 'ru' ? 'Статьи' : 'Articles';

  const closeAllDesktopMenus = () => {
    closeServicesMenu();
    closeDoctorsMenu();
    closePricesMenu();
    closeArticlesMenu();
    setIsAboutDropdownOpen(false);
    setIsDaavlinDropdownOpen(false);
    setIsMoreDropdownOpen(false);
    setActiveMegaMenu(null);
    setIsLangDropdownOpen(false);
  };

  // Compact header after scrolling (rAF-throttled, passive).
  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setIsScrolled(window.scrollY > SCROLL_COLLAPSE_PX);
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // The contact bar holding the desktop language menu folds away on scroll: close the menu with it.
  useEffect(() => {
    if (isScrolled) setIsLangDropdownOpen(false);
  }, [isScrolled]);

  // Publish real header heights as CSS variables so page offsets, sticky elements and
  // anchor scrolling follow the header on every device instead of hard-coded pixels.
  //   --app-header-h          expanded height (page top padding) — measured at the top only
  //   --app-header-live-h     current height (mobile menu panel)
  //   --app-header-compact-h  main row only (sticky offsets / scroll padding while scrolled)
  useLayoutEffect(() => {
    const header = headerRef.current;
    const mainRow = mainRowRef.current;
    if (!header || !mainRow) return;

    const root = document.documentElement;
    // Writing a variable on <html> restyles the whole page, so only write real changes.
    const written = new Map<string, string>();
    const setVar = (name: string, value: string) => {
      if (written.get(name) === value) return;
      written.set(name, value);
      root.style.setProperty(name, value);
    };
    // Heights come from the ResizeObserver entries (measured by the browser after layout),
    // never from getBoundingClientRect, which forced a full-page layout on every call. The
    // first notification arrives before the first paint, so there is no visible jump.
    const heights = new Map<Element, number>();
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        heights.set(entry.target, entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height);
      }
      const liveHeight = Math.ceil(heights.get(header) ?? 0);
      const compactHeight = Math.ceil(heights.get(mainRow) ?? 0);
      if (liveHeight) setVar('--app-header-live-h', `${liveHeight}px`);
      if (compactHeight) setVar('--app-header-compact-h', `${compactHeight}px`);
      if (liveHeight && window.scrollY <= SCROLL_COLLAPSE_PX) {
        setVar('--app-header-h', `${liveHeight}px`);
      }
    });
    observer.observe(header);
    observer.observe(mainRow);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isArticlesDropdownOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (articlesMenuRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest(NAV_SIDE_FLYOUT_SELECTOR)) return;
      closeArticlesMenu();
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isArticlesDropdownOpen]);

  useEffect(() => {
    if (!isPricesDropdownOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (pricesMenuRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest(NAV_SIDE_FLYOUT_SELECTOR)) return;
      closePricesMenu();
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isPricesDropdownOpen]);

  useEffect(() => {
    if (!isDoctorsDropdownOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (doctorsMenuRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest(NAV_SIDE_FLYOUT_SELECTOR)) return;
      closeDoctorsMenu();
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isDoctorsDropdownOpen]);

  useEffect(() => {
    if (!isServicesDropdownOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (servicesMenuRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest(NAV_SIDE_FLYOUT_SELECTOR)) return;
      closeServicesMenu();
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isServicesDropdownOpen]);

  useEffect(() => {
    if (!isMoreDropdownOpen) setMoreFlyoutId(null);
  }, [isMoreDropdownOpen]);

  useEffect(() => {
    if (!isMoreDropdownOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && moreMenuRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest(NAV_SIDE_FLYOUT_SELECTOR)) return;
      setIsMoreDropdownOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isMoreDropdownOpen]);

  // Escape closes every open menu.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      closeAllDesktopMenus();
      setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  });

  // Lock page scroll behind the open mobile menu.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    // Floating widgets (AI chat) hide themselves while the drawer is open.
    root.setAttribute('data-mobile-nav-open', '');
    return () => {
      root.style.overflow = previous;
      root.removeAttribute('data-mobile-nav-open');
    };
  }, [isMobileMenuOpen]);

  // The desktop nav is hidden below lg — make sure the drawer never stays open after rotating
  // a tablet or resizing a window up to desktop width.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (query.matches) setIsMobileMenuOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
    setIsMobileAboutOpen(false);
    setIsMobileDaavlinOpen(false);
    setIsMobileInstitutionalOpen(null);
    setIsMobileArticlesOpen(false);
    setIsMobileDoctorsOpen(false);
    setIsMobileDoctorGroupOpen(null);
    setIsMobilePricesOpen(false);
    setIsMobilePriceGroupOpen(null);
    setIsPricesDropdownOpen(false);
    setActivePriceGroupFlyout(null);
    setIsServicesDropdownOpen(false);
    setIsArticlesDropdownOpen(false);
    setIsDoctorsDropdownOpen(false);
    setActiveDoctorGroupFlyout(null);
    setActiveServiceCategoryFlyout(null);
    setActiveArticleCategoryFlyout(null);
    setIsMobileServiceFlyoutOpen(null);
    setIsMobileArticleCategoryOpen(null);
    setIsAboutDropdownOpen(false);
    setIsDaavlinDropdownOpen(false);
    setIsMoreDropdownOpen(false);
    setActiveMegaMenu(null);
  }, [location.pathname]);

  const navItems = useMemo<{ id: PageId; label: string }[]>(
    () => [
      { id: 'home', label: d.navHome },
      { id: 'about', label: d.navAbout },
      { id: 'services', label: d.navServices },
      { id: 'daavlin-foto-kabinalari', label: d.navDaavlinFotoKabinalari },
      { id: 'doctors', label: d.navDoctors },
      { id: 'prices', label: d.navPrices },
      { id: 'articles', label: d.navArticles },
      { id: 'videos', label: d.navVideos },
      { id: 'branches', label: d.navBranches },
      { id: 'results', label: d.navResults },
      { id: 'dermoscan', label: d.navDermoScan },
    ],
    [d],
  );

  const desktopNavEntries = useMemo<DesktopNavEntry[]>(
    () => [
      ...navItems.map((item) => ({ key: item.id, kind: 'page' as const, item })),
      ...INSTITUTIONAL_NAV_ORDER.filter((sectionId) => !MORE_MENU_ONLY.has(sectionId)).map((sectionId) => ({
        key: sectionId,
        kind: 'institutional' as const,
        sectionId,
      })),
    ],
    [navItems],
  );

  const priorityNav = usePriorityNav(desktopNavEntries.length, MORE_MENU_ONLY.size > 0);
  const visibleDesktopEntries = desktopNavEntries.slice(0, priorityNav.visibleCount);
  const overflowDesktopEntries = [
    ...desktopNavEntries.slice(priorityNav.visibleCount),
    ...INSTITUTIONAL_NAV_ORDER.filter((sectionId) => MORE_MENU_ONLY.has(sectionId)).map((sectionId) => ({
      key: sectionId,
      kind: 'institutional' as const,
      sectionId,
    })),
  ];

  const getLanguageLabel = (l: Locale) => {
    switch (l) {
      case 'uz':
        return "O'zbekcha";
      case 'ru':
        return 'Русский';
      case 'en':
        return 'English';
    }
  };

  const renderLanguageSwitcher = (variant: 'topbar' | 'main' = 'main') => {
    const buttonClass =
      variant === 'topbar'
        ? 'flex items-center gap-1 px-2 py-1 rounded-md bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer'
        : 'flex items-center justify-center gap-1 h-10 px-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-sm font-bold text-slate-700 transition-colors cursor-pointer';

    return (
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
          className={buttonClass}
          aria-expanded={isLangDropdownOpen}
          aria-haspopup="menu"
          aria-label={`${locale.toUpperCase()} — ${getLanguageLabel(locale)}`}
        >
          <Globe className={variant === 'topbar' ? 'w-3.5 h-3.5 text-slate-500' : 'w-4 h-4 text-slate-500'} />
          <span>{locale.toUpperCase()}</span>
        </button>

        {isLangDropdownOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsLangDropdownOpen(false)} />
            <div className="absolute right-0 mt-2 w-36 bg-white border border-slate-150 rounded-xl shadow-xl z-20 py-1 overflow-hidden">
              {(['uz', 'ru', 'en'] as Locale[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    onChangeLocale(lang);
                    setIsLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors hover:bg-brand-offwhite flex items-center gap-2 cursor-pointer ${
                    locale === lang
                      ? 'text-brand-gold-dark font-bold bg-brand-gold-light/10'
                      : 'text-brand-text-secondary'
                  }`}
                >
                  <span className="w-5 text-center text-[10px] leading-none px-1 py-0.5 rounded bg-slate-100 text-slate-500 uppercase font-mono font-bold">
                    {lang}
                  </span>
                  {getLanguageLabel(lang)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  const isPageActive = (page: PageId) =>
    currentPage === page || (page === 'about' && currentPage === 'brend');

  const isDesktopEntryActive = (entry: DesktopNavEntry) =>
    entry.kind === 'page'
      ? isPageActive(entry.item.id)
      : currentPage === getInstitutionalNavSection(entry.sectionId).pageId;

  // Active/open states only change colour — never weight or padding — so the measured
  // widths used by the priority+ nav stay exact.
  const navTriggerClass = (highlighted: boolean) =>
    `inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium leading-tight whitespace-nowrap transition-colors cursor-pointer ${
      highlighted
        ? 'bg-brand-gold-light/15 text-brand-gold-dark'
        : 'text-brand-text-secondary hover:text-brand-text-primary hover:bg-brand-offwhite'
    }`;

  const mobileNavClass = (highlighted: boolean) =>
    `rounded-lg font-medium transition-colors ${
      highlighted
        ? 'bg-brand-gold-light/15 text-brand-gold-dark font-semibold'
        : 'text-brand-text-secondary hover:text-brand-text-primary hover:bg-brand-offwhite'
    }`;

  const navChevron = (isOpen: boolean) => (
    <ChevronDown
      className={`w-3 h-3 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
      aria-hidden="true"
    />
  );

  const renderDesktopTriggerContent = (entry: DesktopNavEntry, isOpen = false) => {
    if (entry.kind === 'institutional') {
      const section = getInstitutionalNavSection(entry.sectionId);
      return (
        <>
          <InstitutionalNavLabel section={section} locale={locale} />
          {navChevron(isOpen)}
        </>
      );
    }

    const { id, label } = entry.item;
    if (id === 'daavlin-foto-kabinalari') {
      return (
        <>
          <DaavlinNavLabel locale={locale} />
          {navChevron(isOpen)}
        </>
      );
    }
    if (DROPDOWN_PAGE_IDS.has(id)) {
      return (
        <>
          {label}
          {navChevron(isOpen)}
        </>
      );
    }
    return label;
  };

  const serviceDropdownItemClass = (categoryId: string) =>
    `block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite ${
      activeServiceCategoryId === categoryId
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const serviceFlyoutItemClass = (categoryId: string, item: ServiceNavFlyoutItem) =>
    `block px-4 py-2 text-[12px] font-medium leading-snug break-words transition-colors hover:bg-brand-offwhite ${
      isServiceNavFlyoutItemActive(
        item,
        categoryId,
        activeServiceCategoryId,
        activeConditionSlug,
        activeServiceSubId,
        location.hash,
      )
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const articleDropdownItemClass = (routeKey: string) =>
    `block px-4 py-2 text-[12px] font-medium leading-snug break-words transition-colors hover:bg-brand-offwhite ${
      activeArticleRouteKey === routeKey
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const navDropdownShellClass =
    'w-max min-w-[260px] max-w-[min(340px,calc(100vw-1.5rem))] overflow-visible bg-white border border-slate-150 rounded-xl shadow-2xl py-2';

  const navDropdownScrollClass =
    'max-h-[min(calc(100dvh-var(--app-header-live-h)-7rem),520px)] overflow-y-auto overscroll-contain';

  const articleCategoryDropdownItemClass = (categoryId: string) =>
    `block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite ${
      activeServiceCategoryId === categoryId && currentPage === 'services'
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const doctorGroupItemClass = (group: DoctorNavGroup) =>
    `block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite ${
      activeDoctorRouteKey && group.doctors.some((doctor) => doctorRouteKey(doctor) === activeDoctorRouteKey)
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const doctorDropdownItemClass = (routeKey: string) =>
    `block px-4 py-2 text-[12px] font-medium leading-snug break-words transition-colors hover:bg-brand-offwhite ${
      activeDoctorRouteKey === routeKey
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const renderDoctorDropdownItem = (group: DoctorNavGroup) => (
    <DoctorGroupDropdownRow
      key={group.id}
      locale={locale}
      group={group}
      isFlyoutOpen={activeDoctorGroupFlyout === group.id}
      onRowEnter={() => {
        doctorsMenuHover.keepOpen();
        doctorGroupFlyout.enter(group.id);
      }}
      onRowLeave={(event) => doctorGroupFlyout.leave(group.id, event)}
      onNavigate={closeDoctorsMenu}
      itemClass={doctorGroupItemClass(group)}
      doctorItemClass={doctorDropdownItemClass}
      flyoutTitle={group.label[locale]}
      onKeepParentOpen={doctorsMenuHover.keepOpen}
    />
  );

  const priceGroupItemClass = (group: PriceNavGroup) =>
    `block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite ${
      activePriceSection &&
      (activePriceSection === `soha-${group.id}` ||
        group.categories.some((category) => category.id === activePriceSection))
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const priceSectionItemClass = (categoryId: string) =>
    `block px-4 py-2 text-[12px] font-medium leading-snug break-words transition-colors hover:bg-brand-offwhite ${
      activePriceSection === categoryId
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const renderPriceDropdownItem = (group: PriceNavGroup) => (
    <PriceGroupDropdownRow
      key={group.id}
      locale={locale}
      group={group}
      isFlyoutOpen={activePriceGroupFlyout === group.id}
      onRowEnter={() => {
        pricesMenuHover.keepOpen();
        priceGroupFlyout.enter(group.id);
      }}
      onRowLeave={(event) => priceGroupFlyout.leave(group.id, event)}
      onNavigate={closePricesMenu}
      itemClass={priceGroupItemClass(group)}
      sectionItemClass={priceSectionItemClass}
      onKeepParentOpen={pricesMenuHover.keepOpen}
    />
  );

  const closeMobilePrices = () => {
    setIsMobilePriceGroupOpen(null);
    setIsMobilePricesOpen(false);
    setIsMobileMenuOpen(false);
  };

  const renderMobilePriceGroupItem = (group: PriceNavGroup) => {
    const isOpen = isMobilePriceGroupOpen === group.id;

    if (group.categories.length === 0) {
      return (
        <Link
          key={group.id}
          to={pagePath(locale, 'prices')}
          onClick={closeMobilePrices}
          className={`px-3 py-2.5 min-h-[44px] rounded-lg text-sm leading-snug break-words transition-colors touch-manipulation ${priceGroupItemClass(group)}`}
        >
          {group.label[locale]}
        </Link>
      );
    }

    return (
      <div key={group.id} className="rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => setIsMobilePriceGroupOpen((current) => (current === group.id ? null : group.id))}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 min-h-[44px] rounded-lg text-sm text-left leading-snug transition-colors touch-manipulation ${priceGroupItemClass(group)}`}
          aria-expanded={isOpen}
        >
          <span className="min-w-0 break-words">{group.label[locale]}</span>
          <ChevronDown
            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {isOpen && (
          <div className="ml-3 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1">
            <Link
              to={`${pagePath(locale, 'prices')}${priceAreaHash(group.id)}`}
              onClick={closeMobilePrices}
              className={`px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold leading-snug break-words transition-colors touch-manipulation ${priceSectionItemClass(`soha-${group.id}`)}`}
            >
              {priceAreaAllLabel}
            </Link>
            {group.categories.map((category) => (
              <Link
                key={category.id}
                to={`${pagePath(locale, 'prices')}${priceSectionHash(category.id)}`}
                onClick={closeMobilePrices}
                className={`px-3 py-2.5 min-h-[44px] rounded-lg text-sm leading-snug break-words transition-colors touch-manipulation ${priceSectionItemClass(category.id)}`}
              >
                <span className="block">{category.label}</span>
                {category.minPrice !== null && (
                  <span className="block mt-0.5 text-xs font-semibold text-brand-gold-dark">
                    {formatPriceFrom(category.minPrice, locale)}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  const closeMobileDoctors = () => {
    setIsMobileDoctorGroupOpen(null);
    setIsMobileDoctorsOpen(false);
    setIsMobileMenuOpen(false);
  };

  const renderMobileDoctorGroupItem = (group: DoctorNavGroup) => {
    const isOpen = isMobileDoctorGroupOpen === group.id;

    return (
      <div key={group.id} className="rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => setIsMobileDoctorGroupOpen((current) => (current === group.id ? null : group.id))}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 min-h-[44px] rounded-lg text-sm text-left leading-snug transition-colors touch-manipulation ${doctorGroupItemClass(group)}`}
          aria-expanded={isOpen}
          aria-label={`${doctorsInGroupTitle}: ${group.label[locale]}`}
        >
          <span className="min-w-0 break-words">{group.label[locale]}</span>
          <ChevronDown
            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {isOpen && (
          <div className="ml-3 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1">
            {group.doctors.map((doctor) => {
              const routeKey = doctorRouteKey(doctor);
              return (
                <Link
                  key={doctor.id}
                  to={doctorPath(locale, routeKey)}
                  onClick={closeMobileDoctors}
                  className={`px-3 py-2.5 min-h-[44px] rounded-lg text-sm leading-snug break-words transition-colors touch-manipulation ${doctorDropdownItemClass(routeKey)}`}
                >
                  {doctorNavName(doctor, locale)}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderServiceDropdownItem = (category: ServiceCategory) => {
    const hasFlyout = categoryHasServiceNavFlyout(category, locale);
    const isFlyoutOpen = activeServiceCategoryFlyout === category.id;

    if (!hasFlyout) {
      return (
        <Link
          key={category.id}
          to={serviceCategoryPath(locale, category.id)}
          role="menuitem"
          onClick={() => {
            onOpenServiceCategory?.(category.id);
            setIsServicesDropdownOpen(false);
          }}
          className={serviceDropdownItemClass(category.id)}
        >
          {category.title[locale] || category.title.uz}
        </Link>
      );
    }

    return (
      <ServiceCategoryDropdownRow
        key={category.id}
        locale={locale}
        category={category}
        isFlyoutOpen={isFlyoutOpen}
        onRowEnter={() => {
          servicesMenuHover.keepOpen();
          serviceCategoryFlyout.enter(category.id);
        }}
        onRowLeave={(event) => serviceCategoryFlyout.leave(category.id, event)}
        onNavigateCategory={() => {
          onOpenServiceCategory?.(category.id);
          setIsServicesDropdownOpen(false);
          setActiveServiceCategoryFlyout(null);
        }}
        onNavigateFlyoutItem={() => {
          setIsServicesDropdownOpen(false);
          setActiveServiceCategoryFlyout(null);
        }}
        itemClass={serviceDropdownItemClass(category.id)}
        flyoutItemClass={(item) => serviceFlyoutItemClass(category.id, item)}
        onKeepParentOpen={servicesMenuHover.keepOpen}
      />
    );
  };

  const renderArticleDropdownItem = (group: ReturnType<typeof buildArticleNavGroups>[number]) => {
    const { category } = group;
    const isFlyoutOpen = activeArticleCategoryFlyout === category.id;

    return (
      <ArticleCategoryDropdownRow
        key={category.id}
        locale={locale}
        group={group}
        isFlyoutOpen={isFlyoutOpen}
        onRowEnter={() => {
          articlesMenuHover.keepOpen();
          articleCategoryFlyout.enter(category.id);
        }}
        onRowLeave={(event) => articleCategoryFlyout.leave(category.id, event)}
        onNavigateCategory={() => {
          onOpenServiceCategory?.(category.id);
          setIsArticlesDropdownOpen(false);
          setActiveArticleCategoryFlyout(null);
        }}
        onNavigateArticle={() => {
          setIsArticlesDropdownOpen(false);
          setActiveArticleCategoryFlyout(null);
        }}
        itemClass={articleCategoryDropdownItemClass(category.id)}
        articleItemClass={articleDropdownItemClass}
        flyoutTitle={articlesInCategoryTitle}
        onKeepParentOpen={articlesMenuHover.keepOpen}
      />
    );
  };

  const renderMobileArticleCategoryItem = (group: ReturnType<typeof buildArticleNavGroups>[number]) => {
    const { category, articles: categoryArticles } = group;
    const isOpen = isMobileArticleCategoryOpen === category.id;

    return (
      <div key={category.id} className="rounded-lg overflow-hidden">
        <div className="flex items-stretch min-h-[44px]">
          <Link
            to={serviceCategoryPath(locale, category.id)}
            onClick={() => {
              onOpenServiceCategory?.(category.id);
              setIsMobileArticlesOpen(false);
              setIsMobileArticleCategoryOpen(null);
              setIsMobileMenuOpen(false);
            }}
            className={`flex-1 min-w-0 px-3 py-2.5 rounded-lg text-sm leading-snug break-words transition-colors touch-manipulation ${articleCategoryDropdownItemClass(category.id)}`}
          >
            {category.title[locale] || category.title.uz}
          </Link>
          <button
            type="button"
            onClick={() =>
              setIsMobileArticleCategoryOpen((current) =>
                current === category.id ? null : category.id,
              )
            }
            className="mr-1 shrink-0 rounded-lg px-3 py-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-brand-text-secondary hover:bg-brand-offwhite touch-manipulation"
            aria-expanded={isOpen}
            aria-label={`${articlesInCategoryTitle}: ${category.title[locale] || category.title.uz}`}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {isOpen && (
          <div className="ml-3 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1 max-h-[min(45vh,360px)] overflow-y-auto overscroll-contain">
            {categoryArticles.map((article) => {
              const routeKey = resolveArticleRouteKey(article);
              const title = article.title[locale] || article.title.uz;
              return (
                <Link
                  key={article.id}
                  to={articlePath(locale, routeKey)}
                  onClick={() => {
                    setIsMobileArticleCategoryOpen(null);
                    setIsMobileArticlesOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs leading-snug break-words transition-colors touch-manipulation ${articleDropdownItemClass(routeKey)}`}
                  title={title}
                >
                  {title}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderMobileServiceCategoryItem = (category: ServiceCategory) => {
    const flyoutContent = getServiceNavFlyoutContent(category, locale);

    if (!flyoutContent) {
      return (
        <Link
          key={category.id}
          to={serviceCategoryPath(locale, category.id)}
          onClick={() => {
            onOpenServiceCategory?.(category.id);
            setIsMobileServicesOpen(false);
            setIsMobileMenuOpen(false);
          }}
          className={`px-3 py-2.5 min-h-[44px] rounded-lg text-sm transition-colors ${serviceDropdownItemClass(category.id)}`}
        >
          {category.title[locale] || category.title.uz}
        </Link>
      );
    }

    const isOpen = isMobileServiceFlyoutOpen === category.id;

    return (
      <div key={category.id} className="rounded-lg overflow-hidden">
        <div className="flex items-stretch min-h-[44px]">
          <Link
            to={serviceCategoryPath(locale, category.id)}
            onClick={() => {
              onOpenServiceCategory?.(category.id);
              setIsMobileServicesOpen(false);
              setIsMobileServiceFlyoutOpen(null);
              setIsMobileMenuOpen(false);
            }}
            className={`flex-1 min-w-0 px-3 py-2.5 rounded-lg text-sm leading-snug break-words transition-colors touch-manipulation ${serviceDropdownItemClass(category.id)}`}
          >
            {category.title[locale] || category.title.uz}
          </Link>
          <button
            type="button"
            onClick={() =>
              setIsMobileServiceFlyoutOpen((current) =>
                current === category.id ? null : category.id,
              )
            }
            className="mr-1 shrink-0 rounded-lg px-3 py-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-brand-text-secondary hover:bg-brand-offwhite touch-manipulation"
            aria-expanded={isOpen}
            aria-label={`${flyoutContent.title}: ${category.title[locale] || category.title.uz}`}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {isOpen && (
          <div className="ml-3 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1 max-h-[min(45vh,360px)] overflow-y-auto overscroll-contain">
            {flyoutContent.items.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                onClick={() => {
                  setIsMobileServiceFlyoutOpen(null);
                  setIsMobileServicesOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs leading-snug break-words transition-colors touch-manipulation ${serviceFlyoutItemClass(category.id, item)}`}
                title={item.label}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  const daavlinModelItemClass = (modelId: string) =>
    `block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite ${
      activeDaavlinModelId === modelId
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary'
    }`;

  const institutionalDropdownItemClass = () =>
    `block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite text-brand-text-secondary hover:text-brand-text-primary`;

  const institutionalOverviewLabel =
    locale === 'uz' ? "Bo'lim haqida" : locale === 'ru' ? 'О разделе' : 'Section overview';

  const renderInstitutionalDesktopNav = (entry: Extract<DesktopNavEntry, { kind: 'institutional' }>) => {
    const { sectionId } = entry;
    const section = getInstitutionalNavSection(sectionId);
    const isOpen = activeMegaMenu === sectionId;

    return (
      <div
        key={sectionId}
        className="relative shrink-0"
        onMouseEnter={() => {
          setActiveMegaMenu(sectionId);
          setIsServicesDropdownOpen(false);
          setIsArticlesDropdownOpen(false);
          setIsAboutDropdownOpen(false);
          setIsDaavlinDropdownOpen(false);
          setIsMoreDropdownOpen(false);
        }}
        onMouseLeave={() => setActiveMegaMenu(null)}
      >
        <button
          type="button"
          onClick={() => onNavigate(section.pageId)}
          className={navTriggerClass(isDesktopEntryActive(entry) || isOpen)}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          title={section.label[locale]}
        >
          {renderDesktopTriggerContent(entry, isOpen)}
        </button>

        {isOpen && (
          <NavDropdownPanel align="right">
            <div
              className="w-max min-w-[260px] max-w-[320px] bg-white border border-slate-150 rounded-xl shadow-2xl py-2"
              role="menu"
            >
              <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-b border-brand-sectiongray/60 mb-1">
                {section.dropdownTitle[locale]}
              </p>

              <div className={navDropdownScrollClass}>
                {section.topics.length > 0 ? (
                  section.topics.map((topic) => (
                    <Link
                      key={topic.id}
                      to={institutionalTopicHref(locale, section, topic)}
                      role="menuitem"
                      onClick={() => setActiveMegaMenu(null)}
                      className={institutionalDropdownItemClass()}
                    >
                      {topic.label[locale]}
                    </Link>
                  ))
                ) : (
                  <p className="px-4 py-2.5 text-[12px] font-light leading-relaxed text-brand-text-secondary">
                    {section.dropdownHint[locale]}
                  </p>
                )}
              </div>

              <div className="border-t border-brand-sectiongray/60 mt-1 pt-1">
                <Link
                  to={pagePath(locale, section.pageId)}
                  role="menuitem"
                  onClick={() => setActiveMegaMenu(null)}
                  className="block px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
                >
                  {institutionalOverviewLabel}
                </Link>
              </div>
            </div>
          </NavDropdownPanel>
        )}
      </div>
    );
  };

  const renderInstitutionalMobileNav = (sectionId: InstitutionalNavId) => {
    const section = getInstitutionalNavSection(sectionId);
    const isOpen = isMobileInstitutionalOpen === sectionId;
    const highlighted = currentPage === section.pageId;

    return (
      <div key={sectionId} className="rounded-lg overflow-hidden">
        <div className="flex items-center">
          <Link
            to={pagePath(locale, section.pageId)}
            className={`flex-1 min-w-0 text-left px-4 py-3 text-base ${mobileNavClass(highlighted)}`}
          >
            <InstitutionalNavLabel section={section} locale={locale} size="mobile" />
          </Link>
          <button
            type="button"
            onClick={() =>
              setIsMobileInstitutionalOpen((current) => (current === sectionId ? null : sectionId))
            }
            className={`mr-1 shrink-0 p-3 min-w-[44px] min-h-[44px] inline-flex items-center justify-center ${mobileNavClass(highlighted)}`}
            aria-expanded={isOpen}
            aria-label={section.dropdownTitle[locale]}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {isOpen && (
          <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5">
            <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
              {section.dropdownTitle[locale]}
            </p>
            <p className="px-3 pb-1 text-xs font-light leading-relaxed text-brand-text-secondary">
              {section.dropdownHint[locale]}
            </p>
            {section.topics.length > 0 ? (
              section.topics.map((topic) => (
                <Link
                  key={topic.id}
                  to={institutionalTopicHref(locale, section, topic)}
                  onClick={() => {
                    setIsMobileInstitutionalOpen(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm text-brand-text-secondary hover:bg-brand-offwhite"
                >
                  {topic.label[locale]}
                </Link>
              ))
            ) : (
              <p className="px-3 py-2 text-xs font-light text-brand-text-secondary">
                {locale === 'uz'
                  ? "Mavzular tez orada qo'shiladi."
                  : locale === 'ru'
                    ? 'Темы будут добавлены в ближайшее время.'
                    : 'Topics will be added soon.'}
              </p>
            )}
            <Link
              to={pagePath(locale, section.pageId)}
              onClick={() => {
                setIsMobileInstitutionalOpen(null);
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-brand-gold hover:bg-brand-gold-light/10"
            >
              {institutionalOverviewLabel}
            </Link>
          </div>
        )}
      </div>
    );
  };

  const mediaMenuText: Record<
    MediaMenuId,
    { title: string; allLabel: string; groupAllLabel: string; extraTitle?: string }
  > = {
    videos: {
      title: locale === 'uz' ? "Yo'nalishlar bo'yicha videolar" : locale === 'ru' ? 'Видео по направлениям' : 'Videos by area',
      allLabel: locale === 'uz' ? 'Barcha videolar' : locale === 'ru' ? 'Все видео' : 'All videos',
      groupAllLabel:
        locale === 'uz' ? "Shu yo'nalishdagi barcha videolar" : locale === 'ru' ? 'Все видео направления' : 'All videos in this area',
      extraTitle: locale === 'uz' ? 'Boshqa' : locale === 'ru' ? 'Другое' : 'Other',
    },
    results: {
      title:
        locale === 'uz' ? "Yo'nalishlar bo'yicha natijalar" : locale === 'ru' ? 'Результаты по направлениям' : 'Results by area',
      allLabel: locale === 'uz' ? 'Barcha natijalar' : locale === 'ru' ? 'Все результаты' : 'All results',
      groupAllLabel:
        locale === 'uz'
          ? "Shu yo'nalishdagi barcha natijalar"
          : locale === 'ru'
            ? 'Все результаты направления'
            : 'All results in this area',
      extraTitle: locale === 'uz' ? 'Boshqa' : locale === 'ru' ? 'Другое' : 'Other',
    },
    branches: {
      title: locale === 'uz' ? 'Filiallarimiz' : locale === 'ru' ? 'Наши филиалы' : 'Our branches',
      allLabel: locale === 'uz' ? 'Barcha filiallar' : locale === 'ru' ? 'Все филиалы' : 'All branches',
      groupAllLabel: locale === 'uz' ? 'Filial haqida batafsil' : locale === 'ru' ? 'Подробнее о филиале' : 'Branch details',
    },
  };

  const renderDesktopPageNav = (entry: Extract<DesktopNavEntry, { kind: 'page' }>) => {
    const { item } = entry;
    const highlighted = isDesktopEntryActive(entry);

    if (MEDIA_MENU_IDS.has(item.id) && mediaNavGroups[item.id as MediaMenuId].length > 0) {
      const menuId = item.id as MediaMenuId;
      const isOpen = openMediaMenu === menuId;
      return (
        <NavMediaMenu
          key={item.id}
          groups={mediaNavGroups[menuId]}
          trigger={renderDesktopTriggerContent(entry, isOpen)}
          triggerClass={navTriggerClass(highlighted || isOpen)}
          onTriggerClick={() => onNavigate(item.id)}
          title={mediaMenuText[menuId].title}
          extraTitle={mediaMenuText[menuId].extraTitle}
          allLabel={mediaMenuText[menuId].allLabel}
          allHref={pagePath(locale, item.id)}
          isOpen={isOpen}
          onOpen={() => openMediaMenuById(menuId)}
          onClose={() => setOpenMediaMenu((current) => (current === menuId ? null : current))}
        />
      );
    }

    if (item.id === 'about') {
      return (
        <div
          key={item.id}
          className="relative shrink-0"
          onMouseEnter={() => {
            setIsAboutDropdownOpen(true);
            setActiveMegaMenu(null);
            setIsArticlesDropdownOpen(false);
            setIsMoreDropdownOpen(false);
          }}
          onMouseLeave={() => setIsAboutDropdownOpen(false)}
        >
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={navTriggerClass(highlighted || isAboutDropdownOpen)}
            aria-haspopup="menu"
            aria-expanded={isAboutDropdownOpen}
          >
            {renderDesktopTriggerContent(entry, isAboutDropdownOpen)}
          </button>

          {isAboutDropdownOpen && (
            <NavDropdownPanel>
              <div
                className="w-max min-w-[260px] max-w-[340px] bg-white border border-slate-150 rounded-xl shadow-2xl py-2"
                role="menu"
              >
                <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-b border-brand-sectiongray/60 mb-1">
                  {BRAND_NAV_TITLE[locale]}
                </p>
                <Link
                  to={brandPath(locale)}
                  role="menuitem"
                  onClick={() => setIsAboutDropdownOpen(false)}
                  className={`block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite ${
                    currentPage === 'brend'
                      ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
                      : 'text-brand-text-secondary hover:text-brand-text-primary'
                  }`}
                >
                  {BRAND_NAV_OVERVIEW[locale]}
                </Link>
              </div>
            </NavDropdownPanel>
          )}
        </div>
      );
    }

    if (item.id === 'daavlin-foto-kabinalari') {
      return (
        <div
          key={item.id}
          className="relative shrink-0"
          onMouseEnter={() => {
            setIsDaavlinDropdownOpen(true);
            setActiveMegaMenu(null);
            setIsArticlesDropdownOpen(false);
            setIsMoreDropdownOpen(false);
          }}
          onMouseLeave={() => setIsDaavlinDropdownOpen(false)}
        >
          <button
            type="button"
            onClick={() => onNavigate('daavlin-foto-kabinalari')}
            className={navTriggerClass(highlighted || isDaavlinDropdownOpen)}
            aria-haspopup="menu"
            aria-expanded={isDaavlinDropdownOpen}
            title={d.navDaavlinFotoKabinalari}
          >
            {renderDesktopTriggerContent(entry, isDaavlinDropdownOpen)}
          </button>

          {isDaavlinDropdownOpen && (
            <NavDropdownPanel>
              <div
                className="w-max min-w-[260px] max-w-[360px] bg-white border border-slate-150 rounded-xl shadow-2xl py-2"
                role="menu"
              >
                <p className="px-4 py-2 text-[10px] font-semibold leading-snug text-brand-gold border-b border-brand-sectiongray/60 mb-1">
                  {d.navDaavlinFotoKabinalari}
                </p>
                <p className="px-4 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold/80">
                  {DAAVLIN_MODELS_NAV_TITLE[locale]}
                </p>
                <div className={navDropdownScrollClass}>
                  {daavlinModels.map((model) => (
                    <Link
                      key={model.id}
                      to={daavlinModelPath(locale, model.id as DaavlinModelId)}
                      role="menuitem"
                      onClick={() => setIsDaavlinDropdownOpen(false)}
                      className={daavlinModelItemClass(model.id)}
                    >
                      {model.name}
                    </Link>
                  ))}
                </div>
                <div className="border-t border-brand-sectiongray/60 mt-1 pt-1">
                  <Link
                    to={daavlinSectionPath(locale, 'cabins')}
                    onClick={() => setIsDaavlinDropdownOpen(false)}
                    className="block px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
                  >
                    {DAAVLIN_MODELS_NAV_ALL[locale]}
                  </Link>
                </div>
              </div>
            </NavDropdownPanel>
          )}
        </div>
      );
    }

    if (item.id === 'articles') {
      return (
        <div
          key={item.id}
          ref={articlesMenuRef}
          className="relative shrink-0"
          onMouseEnter={articlesMenuHover.keepOpen}
          onMouseLeave={(event) => articlesMenuHover.scheduleClose(event)}
        >
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className={navTriggerClass(highlighted || isArticlesDropdownOpen)}
            aria-haspopup="menu"
            aria-expanded={isArticlesDropdownOpen}
          >
            {renderDesktopTriggerContent(entry, isArticlesDropdownOpen)}
          </button>

          {isArticlesDropdownOpen && articleNavGroups.length > 0 && (
            <NavDropdownPanel className="-mt-1 pt-1">
              <div className={navDropdownShellClass} role="menu">
                <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-b border-brand-sectiongray/60 mb-1 bg-white">
                  {articlesDropdownTitle}
                </p>
                <div className={navDropdownScrollClass}>
                  {articleNavGroups.map((group) => renderArticleDropdownItem(group))}
                </div>
                <div className="border-t border-brand-sectiongray/60 mt-1 pt-1 bg-white">
                  <Link
                    to={articlesListPath(locale)}
                    onClick={() => setIsArticlesDropdownOpen(false)}
                    className="block px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
                  >
                    {allArticlesLabel}
                  </Link>
                </div>
              </div>
            </NavDropdownPanel>
          )}
        </div>
      );
    }

    if (item.id === 'prices' && priceNavGroups.length > 0) {
      return (
        <div
          key={item.id}
          ref={pricesMenuRef}
          className="relative shrink-0"
          onMouseEnter={pricesMenuHover.keepOpen}
          onMouseLeave={(event) => pricesMenuHover.scheduleClose(event)}
        >
          <button
            type="button"
            onClick={() => onNavigate('prices')}
            className={navTriggerClass(highlighted || isPricesDropdownOpen)}
            aria-haspopup="menu"
            aria-expanded={isPricesDropdownOpen}
          >
            {renderDesktopTriggerContent(entry, isPricesDropdownOpen)}
          </button>

          {isPricesDropdownOpen && (
            <NavDropdownPanel className="-mt-1 pt-1">
              <div className={navDropdownShellClass} role="menu">
                <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-b border-brand-sectiongray/60 mb-1 bg-white">
                  {pricesDropdownTitle}
                </p>
                <div className={navDropdownScrollClass}>
                  {priceNavGroups.map((group, index) => (
                    <Fragment key={group.id}>
                      {group.kind === 'extra' && priceNavGroups[index - 1]?.kind === 'direction' && (
                        <p className="px-4 pt-3 pb-1.5 mt-1 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-t border-brand-sectiongray/60">
                          {pricesExtraTitle}
                        </p>
                      )}
                      {renderPriceDropdownItem(group)}
                    </Fragment>
                  ))}
                </div>
                <div className="border-t border-brand-sectiongray/60 mt-1 pt-1 bg-white">
                  <Link
                    to={pagePath(locale, 'prices')}
                    onClick={closePricesMenu}
                    className="block px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
                  >
                    {allPricesLabel}
                  </Link>
                </div>
              </div>
            </NavDropdownPanel>
          )}
        </div>
      );
    }

    if (item.id === 'doctors' && doctorNavGroups.length > 0) {
      return (
        <div
          key={item.id}
          ref={doctorsMenuRef}
          className="relative shrink-0"
          onMouseEnter={doctorsMenuHover.keepOpen}
          onMouseLeave={(event) => doctorsMenuHover.scheduleClose(event)}
        >
          <button
            type="button"
            onClick={() => onNavigate('doctors')}
            className={navTriggerClass(highlighted || isDoctorsDropdownOpen)}
            aria-haspopup="menu"
            aria-expanded={isDoctorsDropdownOpen}
          >
            {renderDesktopTriggerContent(entry, isDoctorsDropdownOpen)}
          </button>

          {isDoctorsDropdownOpen && (
            <NavDropdownPanel className="-mt-1 pt-1">
              <div className={navDropdownShellClass} role="menu">
                <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-b border-brand-sectiongray/60 mb-1 bg-white">
                  {doctorsDropdownTitle}
                </p>
                <div className={navDropdownScrollClass}>
                  {doctorNavGroups.map((group) => renderDoctorDropdownItem(group))}
                </div>
                <div className="border-t border-brand-sectiongray/60 mt-1 pt-1 bg-white">
                  <Link
                    to={doctorsListPath(locale)}
                    onClick={closeDoctorsMenu}
                    className="block px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
                  >
                    {allDoctorsLabel}
                  </Link>
                </div>
              </div>
            </NavDropdownPanel>
          )}
        </div>
      );
    }

    if (item.id === 'services') {
      return (
        <div
          key={item.id}
          ref={servicesMenuRef}
          className="relative shrink-0"
          onMouseEnter={servicesMenuHover.keepOpen}
          onMouseLeave={(event) => servicesMenuHover.scheduleClose(event)}
        >
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className={navTriggerClass(highlighted || isServicesDropdownOpen)}
            aria-haspopup="menu"
            aria-expanded={isServicesDropdownOpen}
          >
            {renderDesktopTriggerContent(entry, isServicesDropdownOpen)}
          </button>

          {isServicesDropdownOpen && (
            <NavDropdownPanel className="-mt-1 pt-1">
              <div className={navDropdownShellClass} role="menu">
                <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-b border-brand-sectiongray/60 mb-1 bg-white">
                  {servicesDropdownTitle}
                </p>
                <div className={navDropdownScrollClass}>
                  {navServiceCategories.map((category) => renderServiceDropdownItem(category))}
                </div>
                <div className="border-t border-brand-sectiongray/60 mt-1 pt-1 bg-white">
                  <Link
                    to={servicesListPath(locale)}
                    onClick={() => setIsServicesDropdownOpen(false)}
                    className="block px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
                  >
                    {allServicesLabel}
                  </Link>
                </div>
              </div>
            </NavDropdownPanel>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.id}
        to={pagePath(locale, item.id)}
        className={`${navTriggerClass(highlighted)} shrink-0`}
        onMouseEnter={() => setActiveMegaMenu(null)}
        onClick={
          item.id === 'home' ? (event) => handleHomeLogoClick(event, currentPage === 'home') : undefined
        }
      >
        {item.label}
      </Link>
    );
  };

  const renderDesktopNavEntry = (entry: DesktopNavEntry) =>
    entry.kind === 'page' ? renderDesktopPageNav(entry) : renderInstitutionalDesktopNav(entry);

  const openMoreMenu = () => {
    if (moreCloseTimerRef.current) window.clearTimeout(moreCloseTimerRef.current);
    moreCloseTimerRef.current = null;
    setIsMoreDropdownOpen(true);
    setIsServicesDropdownOpen(false);
    setIsDoctorsDropdownOpen(false);
    setIsPricesDropdownOpen(false);
    setIsArticlesDropdownOpen(false);
    setIsAboutDropdownOpen(false);
    setIsDaavlinDropdownOpen(false);
    setActiveMegaMenu(null);
  };

  const scheduleMoreMenuClose = () => {
    if (moreCloseTimerRef.current) window.clearTimeout(moreCloseTimerRef.current);
    moreCloseTimerRef.current = window.setTimeout(() => {
      setIsMoreDropdownOpen(false);
      setMoreFlyoutId(null);
    }, 220);
  };

  const getDesktopEntryLink = (entry: DesktopNavEntry) => {
    if (entry.kind === 'institutional') {
      const section = getInstitutionalNavSection(entry.sectionId);
      return {
        href: pagePath(locale, section.pageId),
        title: section.navShort?.[locale] ?? section.label[locale],
        subtitle: section.navSubtitle?.[locale],
      };
    }
    if (entry.item.id === 'daavlin-foto-kabinalari') {
      return {
        href: pagePath(locale, entry.item.id),
        title: d.navDaavlinShort,
        subtitle: d.navDaavlinSubtitle,
      };
    }
    return { href: pagePath(locale, entry.item.id), title: entry.item.label, subtitle: undefined };
  };

  const moreHighlighted = overflowDesktopEntries.some(isDesktopEntryActive) || isMoreDropdownOpen;

  const renderMoreMenu = () => (
    <div
      ref={moreMenuRef}
      className="relative shrink-0"
      onMouseEnter={openMoreMenu}
      onMouseLeave={scheduleMoreMenuClose}
    >
      <button
        type="button"
        onClick={() => (isMoreDropdownOpen ? setIsMoreDropdownOpen(false) : openMoreMenu())}
        className={navTriggerClass(moreHighlighted)}
        aria-haspopup="menu"
        aria-expanded={isMoreDropdownOpen}
      >
        {getMoreLabel(locale)}
        {navChevron(isMoreDropdownOpen)}
      </button>

      {isMoreDropdownOpen && (
        <NavDropdownPanel align="right">
          <div
            className="w-max min-w-[240px] max-w-[min(320px,calc(100vw-1.5rem))] bg-white border border-slate-150 rounded-xl shadow-2xl py-2"
            role="menu"
          >
            <div className={navDropdownScrollClass}>
              {overflowDesktopEntries.map((entry) => {
                const link = getDesktopEntryLink(entry);
                const active = isDesktopEntryActive(entry);
                const section = entry.kind === 'institutional' ? getInstitutionalNavSection(entry.sectionId) : null;
                if (section && section.topics.length > 0) {
                  return (
                    <MoreMenuSectionRow
                      key={entry.key}
                      title={link.title}
                      subtitle={link.subtitle}
                      href={link.href}
                      active={active}
                      flyoutTitle={section.dropdownTitle[locale]}
                      topics={section.topics.map((topic) => {
                        const href = institutionalTopicHref(locale, section, topic);
                        const [path, fragment] = href.split('#');
                        return {
                          id: topic.id,
                          label: topic.label[locale],
                          href,
                          active:
                            path === location.pathname &&
                            (!fragment || decodeURIComponent(location.hash.replace(/^#/, '')) === fragment),
                        };
                      })}
                      overview={{ label: institutionalOverviewLabel, href: pagePath(locale, section.pageId) }}
                      isFlyoutOpen={moreFlyoutId === entry.key}
                      onRowEnter={() => {
                        openMoreMenu();
                        moreFlyout.enter(entry.key);
                      }}
                      onRowLeave={(event) => moreFlyout.leave(entry.key, event)}
                      onNavigate={() => {
                        moreFlyout.cancelClose();
                        setMoreFlyoutId(null);
                        setIsMoreDropdownOpen(false);
                      }}
                    />
                  );
                }
                return (
                  <Link
                    key={entry.key}
                    to={link.href}
                    role="menuitem"
                    onClick={() => setIsMoreDropdownOpen(false)}
                    className={`block px-4 py-2.5 transition-colors hover:bg-brand-offwhite ${
                      active ? 'bg-brand-gold-light/10' : ''
                    }`}
                  >
                    <span
                      className={`block text-[13px] font-semibold leading-snug ${
                        active ? 'text-brand-gold-dark' : 'text-brand-text-primary'
                      }`}
                    >
                      {link.title}
                    </span>
                    {link.subtitle && (
                      <span className="block text-[11px] font-medium leading-snug text-brand-text-muted mt-0.5">
                        {link.subtitle}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </NavDropdownPanel>
      )}
    </div>
  );

  const renderMobileNavItem = (item: { id: PageId; label: string }) => {
    const highlighted = isPageActive(item.id);

    if (MEDIA_MENU_IDS.has(item.id) && mediaNavGroups[item.id as MediaMenuId].length > 0) {
      const menuId = item.id as MediaMenuId;
      return (
        <MobileNavMediaMenu
          key={item.id}
          groups={mediaNavGroups[menuId]}
          label={item.label}
          href={pagePath(locale, item.id)}
          rowClass={mobileNavClass(highlighted)}
          title={mediaMenuText[menuId].title}
          extraTitle={mediaMenuText[menuId].extraTitle}
          allLabel={mediaMenuText[menuId].allLabel}
          groupAllLabel={mediaMenuText[menuId].groupAllLabel}
          onNavigate={() => setIsMobileMenuOpen(false)}
        />
      );
    }

    if (item.id === 'about') {
      return (
        <div key={item.id} className="rounded-lg overflow-hidden">
          <div className="flex items-center">
            <Link
              to={pagePath(locale, 'about')}
              className={`flex-1 min-w-0 text-left px-4 py-3 text-base ${mobileNavClass(highlighted)}`}
            >
              {item.label}
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileAboutOpen((open) => !open)}
              className={`mr-1 shrink-0 p-3 min-w-[44px] min-h-[44px] inline-flex items-center justify-center ${mobileNavClass(highlighted)}`}
              aria-expanded={isMobileAboutOpen}
              aria-label={BRAND_NAV_TITLE[locale]}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isMobileAboutOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
          {isMobileAboutOpen && (
            <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5">
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                {BRAND_NAV_TITLE[locale]}
              </p>
              <Link
                to={brandPath(locale)}
                onClick={() => {
                  setIsMobileAboutOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm text-brand-text-secondary hover:bg-brand-offwhite"
              >
                {BRAND_NAV_OVERVIEW[locale]}
              </Link>
            </div>
          )}
        </div>
      );
    }

    if (item.id === 'daavlin-foto-kabinalari') {
      return (
        <div key={item.id} className="rounded-lg overflow-hidden">
          <div className="flex items-center">
            <Link
              to={pagePath(locale, 'daavlin-foto-kabinalari')}
              className={`flex-1 min-w-0 text-left px-4 py-3 text-base ${mobileNavClass(highlighted)}`}
            >
              <DaavlinNavLabel locale={locale} size="mobile" />
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileDaavlinOpen((open) => !open)}
              className={`mr-1 shrink-0 p-3 min-w-[44px] min-h-[44px] inline-flex items-center justify-center ${mobileNavClass(highlighted)}`}
              aria-expanded={isMobileDaavlinOpen}
              aria-label={DAAVLIN_MODELS_NAV_TITLE[locale]}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isMobileDaavlinOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
          {isMobileDaavlinOpen && (
            <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5">
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                {DAAVLIN_MODELS_NAV_TITLE[locale]}
              </p>
              {daavlinModels.map((model) => (
                <Link
                  key={model.id}
                  to={daavlinModelPath(locale, model.id as DaavlinModelId)}
                  onClick={() => {
                    setIsMobileDaavlinOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2.5 min-h-[44px] rounded-lg text-sm hover:bg-brand-offwhite ${
                    activeDaavlinModelId === model.id
                      ? 'font-semibold text-brand-gold-dark bg-brand-gold-light/10'
                      : 'text-brand-text-secondary'
                  }`}
                >
                  {model.name}
                </Link>
              ))}
              <Link
                to={daavlinSectionPath(locale, 'cabins')}
                onClick={() => {
                  setIsMobileDaavlinOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-brand-gold hover:bg-brand-gold-light/10"
              >
                {DAAVLIN_MODELS_NAV_ALL[locale]}
              </Link>
            </div>
          )}
        </div>
      );
    }

    if (item.id === 'prices' && priceNavGroups.length > 0) {
      return (
        <div key={item.id} className="rounded-lg overflow-hidden">
          <div className="flex items-stretch min-h-[48px]">
            <Link
              to={pagePath(locale, 'prices')}
              className={`flex-1 min-w-0 text-left px-4 py-3 text-base touch-manipulation ${mobileNavClass(highlighted)}`}
            >
              {item.label}
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMobilePricesOpen((open) => !open);
                if (isMobilePricesOpen) setIsMobilePriceGroupOpen(null);
              }}
              className={`mr-1 shrink-0 px-3 py-3 min-w-[48px] min-h-[48px] inline-flex items-center justify-center touch-manipulation ${mobileNavClass(highlighted)}`}
              aria-expanded={isMobilePricesOpen}
              aria-label={pricesDropdownTitle}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${isMobilePricesOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {isMobilePricesOpen && (
            <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1">
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                {pricesDropdownTitle}
              </p>
              {priceNavGroups.map((group, index) => (
                <Fragment key={group.id}>
                  {group.kind === 'extra' && priceNavGroups[index - 1]?.kind === 'direction' && (
                    <p className="px-3 pt-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                      {pricesExtraTitle}
                    </p>
                  )}
                  {renderMobilePriceGroupItem(group)}
                </Fragment>
              ))}
              <Link
                to={pagePath(locale, 'prices')}
                onClick={closeMobilePrices}
                className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-brand-gold hover:bg-brand-gold-light/10 touch-manipulation"
              >
                {allPricesLabel}
              </Link>
            </div>
          )}
        </div>
      );
    }

    if (item.id === 'doctors' && doctorNavGroups.length > 0) {
      return (
        <div key={item.id} className="rounded-lg overflow-hidden">
          <div className="flex items-stretch min-h-[48px]">
            <Link
              to={doctorsListPath(locale)}
              className={`flex-1 min-w-0 text-left px-4 py-3 text-base touch-manipulation ${mobileNavClass(highlighted)}`}
            >
              {item.label}
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMobileDoctorsOpen((open) => !open);
                if (isMobileDoctorsOpen) setIsMobileDoctorGroupOpen(null);
              }}
              className={`mr-1 shrink-0 px-3 py-3 min-w-[48px] min-h-[48px] inline-flex items-center justify-center touch-manipulation ${mobileNavClass(highlighted)}`}
              aria-expanded={isMobileDoctorsOpen}
              aria-label={doctorsDropdownTitle}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${isMobileDoctorsOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {isMobileDoctorsOpen && (
            <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1">
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                {doctorsDropdownTitle}
              </p>
              {doctorNavGroups.map((group) => renderMobileDoctorGroupItem(group))}
              <Link
                to={doctorsListPath(locale)}
                onClick={closeMobileDoctors}
                className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-brand-gold hover:bg-brand-gold-light/10 touch-manipulation"
              >
                {allDoctorsLabel}
              </Link>
            </div>
          )}
        </div>
      );
    }

    if (item.id !== 'services' && item.id !== 'articles') {
      return (
        <Link
          key={item.id}
          to={pagePath(locale, item.id)}
          className={`w-full text-left px-4 py-3 text-base ${mobileNavClass(highlighted)}`}
        >
          {item.label}
        </Link>
      );
    }

    if (item.id === 'articles') {
      return (
        <div key={item.id} className="rounded-lg overflow-hidden">
          <div className="flex items-stretch min-h-[48px]">
            <Link
              to={articlesListPath(locale)}
              className={`flex-1 min-w-0 text-left px-4 py-3 text-base touch-manipulation ${mobileNavClass(highlighted)}`}
            >
              {item.label}
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMobileArticlesOpen((open) => !open);
                if (isMobileArticlesOpen) {
                  setIsMobileArticleCategoryOpen(null);
                }
              }}
              className={`mr-1 shrink-0 px-3 py-3 min-w-[48px] min-h-[48px] inline-flex items-center justify-center touch-manipulation ${mobileNavClass(highlighted)}`}
              aria-expanded={isMobileArticlesOpen}
              aria-label={articlesDropdownTitle}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isMobileArticlesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {isMobileArticlesOpen && (
            <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1">
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                {articlesDropdownTitle}
              </p>
              {articleNavGroups.map((group) => renderMobileArticleCategoryItem(group))}
              <Link
                to={articlesListPath(locale)}
                onClick={() => {
                  setIsMobileArticlesOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-brand-gold hover:bg-brand-gold-light/10 touch-manipulation"
              >
                {allArticlesLabel}
              </Link>
            </div>
          )}
        </div>
      );
    }

    return (
      <div key={item.id} className="rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => setIsMobileServicesOpen((open) => !open)}
          className={`w-full text-left px-4 py-3 text-base inline-flex items-center justify-between ${mobileNavClass(highlighted)}`}
          aria-expanded={isMobileServicesOpen}
        >
          <span>{item.label}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isMobileServicesOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isMobileServicesOpen && (
          <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5">
            <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
              {servicesDropdownTitle}
            </p>
            {navServiceCategories.map((category) => renderMobileServiceCategoryItem(category))}
            <Link
              to={servicesListPath(locale)}
              onClick={() => {
                setIsMobileServicesOpen(false);
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-brand-gold hover:bg-brand-gold-light/10"
            >
              {allServicesLabel}
            </Link>
          </div>
        )}
      </div>
    );
  };

  const renderPhoneLink = (phone: { display: string; tel: string }, className = '') => (
    <a
      href={`tel:${phone.tel}`}
      className={`phone-call-link shrink-0 cursor-pointer ${className}`}
      aria-label={`${callLabel}: ${phone.display}`}
    >
      <span className="phone-call-link__wrap">
        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="phone-call-link__number phone-call-link__number--topbar whitespace-nowrap">
          {phone.display}
        </span>
      </span>
    </a>
  );

  return (
    <header
      id="main-app-header"
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-40 bg-white transition-shadow duration-300 ${
        isScrolled ? 'shadow-md' : 'border-b border-slate-100'
      }`}
    >
      {/* Tablet & desktop contact bar — collapses once the page is scrolled. */}
      <div
        className={`header-collapse hidden md:grid ${isScrolled ? 'is-collapsed' : ''} ${
          isLangDropdownOpen && !isScrolled ? 'is-menu-open' : ''
        }`}
        aria-hidden={isScrolled}
      >
        <div className="header-collapse__inner">
          <div className="site-container flex items-center gap-4 xl:gap-6 py-2 border-b border-slate-100 header-topbar">
            {branchContacts.map((branch) => (
              <div key={branch.key} className="flex items-center gap-2 xl:gap-3 min-w-0">
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${branch.address} — ${mapOpenLabel}`}
                  className="header-address-link min-w-0 text-slate-600 font-medium"
                  tabIndex={isScrolled ? -1 : undefined}
                >
                  <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" aria-hidden="true" />
                  <span className="shrink-0 font-semibold text-slate-700 xl:hidden">{branch.city}</span>
                  <span className="hidden xl:block min-w-0 truncate">{branch.address}</span>
                </a>
                {renderPhoneLink(branch.phone)}
              </div>
            ))}

            <div className="ml-auto shrink-0 flex items-center gap-3">
              <span className="hidden lg:inline-flex items-center gap-1.5 text-brand-gold font-semibold whitespace-nowrap">
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="2xl:hidden">{d.workingHoursShort ?? d.workingHoursValue}</span>
                <span className="hidden 2xl:inline">{d.workingHoursValue}</span>
              </span>
              {renderLanguageSwitcher('topbar')}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={mainRowRef}
        className="site-container flex items-center gap-1.5 min-[360px]:gap-2 lg:gap-3 h-[60px] lg:h-[68px]"
      >
        <Link
          to={pagePath(locale, 'home')}
          onClick={(event) => {
            if (currentPage === 'home') {
              handleHomeLogoClick(event, true);
            } else {
              onNavigate('home');
            }
          }}
          onMouseEnter={() => setActiveMegaMenu(null)}
          className="relative flex items-center cursor-pointer group shrink-0"
          aria-label="Radeski Skin Clinic"
        >
          <SiteLogo variant="header" className="group-hover:opacity-90 transition-opacity" />
        </Link>

        <nav
          ref={priorityNav.containerRef}
          className="relative hidden lg:flex flex-1 min-w-0 items-center justify-center"
          aria-label={locale === 'ru' ? 'Основное меню' : locale === 'en' ? 'Main menu' : 'Asosiy menyu'}
        >
          <div className="flex items-center gap-0.5 xl:gap-1">
            {visibleDesktopEntries.map(renderDesktopNavEntry)}
            {overflowDesktopEntries.length > 0 && renderMoreMenu()}
          </div>

          {/* Invisible measuring row for the priority+ nav (same markup and classes as the triggers). */}
          <div className="absolute inset-0 overflow-hidden invisible pointer-events-none" aria-hidden="true">
            <div ref={priorityNav.measureRef} className="flex w-max items-center gap-0.5 xl:gap-1">
              {desktopNavEntries.map((entry) => (
                <span key={entry.key} className={`${navTriggerClass(isDesktopEntryActive(entry))} shrink-0`}>
                  {renderDesktopTriggerContent(entry)}
                </span>
              ))}
              <span data-nav-more="" className={`${navTriggerClass(false)} shrink-0`}>
                {getMoreLabel(locale)}
                {navChevron(false)}
              </span>
            </div>
          </div>
        </nav>

        <div
          className="ml-auto lg:ml-0 flex items-center gap-1.5 min-[360px]:gap-2 shrink-0"
          onMouseEnter={() => setActiveMegaMenu(null)}
        >
          <div className="hidden min-[360px]:block md:hidden">{renderLanguageSwitcher('main')}</div>

          <AppointmentBookingLink className="sm:hidden header-appointment-btn header-appointment-btn--compact bg-brand-gold hover:bg-brand-gold-dark text-white rounded-lg active:scale-[0.98] transition-colors cursor-pointer no-underline">
            {getCompactAppointmentLabel(locale)}
          </AppointmentBookingLink>

          {/* Wrapper owns visibility: .cta-pulse-ring sets display and would override `hidden`. */}
          <div className="hidden sm:block">
            <AppointmentBookingLink className="cta-pulse-ring cta-pulse-ring--button header-appointment-btn header-appointment-btn--nav bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl active:scale-[0.98] transition-colors cursor-pointer no-underline">
              {d.appointmentBtn}
            </AppointmentBookingLink>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-panel"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Phone contact strip — one compact row, collapses once the page is scrolled. */}
      <div
        className={`header-collapse grid md:hidden ${isScrolled || isMobileMenuOpen ? 'is-collapsed' : ''}`}
        aria-hidden={isScrolled}
      >
        <div className="header-collapse__inner">
          <div className="site-container grid grid-cols-2 gap-2 pb-2">
            {branchContacts.map((branch) => (
              <a
                key={branch.key}
                href={`tel:${branch.phone.tel}`}
                className="flex flex-col items-center justify-center min-w-0 rounded-lg border border-brand-gold/20 bg-brand-gold-light/5 px-1 py-1.5 leading-tight no-underline"
                aria-label={`${callLabel} ${branch.city}: ${branch.phone.display}`}
                tabIndex={isScrolled ? -1 : undefined}
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  <Phone className="w-3 h-3 text-brand-gold" aria-hidden="true" />
                  {branch.city}
                </span>
                <span className="phone-call-link__number text-[11px] min-[380px]:text-[12px] tracking-normal whitespace-nowrap">
                  {branch.phone.display}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-x-0 bottom-0 top-(--app-header-live-h) bg-slate-900/30"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-panel"
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl max-h-[calc(100dvh-var(--app-header-live-h))] overflow-y-auto overscroll-contain header-mobile-nav-panel"
          >
            <div className="site-container py-4">
              <div className="flex items-center justify-between gap-3 mb-3 min-[360px]:hidden">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Globe className="inline w-3.5 h-3.5 mr-1 -mt-0.5" aria-hidden="true" />
                  {getLanguageLabel(locale)}
                </span>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                  {(['uz', 'ru', 'en'] as Locale[]).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => onChangeLocale(lang)}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase ${
                        lang === locale ? 'bg-white text-brand-gold-dark shadow-sm' : 'text-slate-600'
                      }`}
                      aria-pressed={lang === locale}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <nav className="flex flex-col gap-1 mb-4">
                {navItems.map((item) => renderMobileNavItem(item))}
                {INSTITUTIONAL_NAV_ORDER.map((sectionId) => renderInstitutionalMobileNav(sectionId))}
              </nav>

              <div className="border-t border-brand-sectiongray pt-4 flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {branchContacts.map((branch) => (
                    <div
                      key={branch.key}
                      className="rounded-xl border border-brand-gold/25 bg-brand-gold-light/5 p-3 flex flex-col gap-2 min-w-0"
                    >
                      <a
                        href={branch.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="header-address-link items-start text-[13px] text-slate-700 leading-snug"
                        title={mapOpenLabel}
                      >
                        <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="min-w-0 break-words">{branch.address}</span>
                      </a>
                      {renderPhoneLink(branch.phone, 'self-start')}
                    </div>
                  ))}
                </div>
                <p className="flex items-start gap-1.5 text-xs text-slate-600 leading-snug">
                  <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{d.workingHoursValue}</span>
                </p>
                <AppointmentBookingLink
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="cta-pulse-ring cta-pulse-ring--button header-appointment-btn header-appointment-btn--mobile w-full bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-center transition-colors no-underline"
                >
                  {d.appointmentBtn}
                </AppointmentBookingLink>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
