import type { Locale } from '../types';

const ORIGIN = 'https://radeski.uz';

const HREFLANG: Record<Locale, string> = {
  uz: 'uz-UZ',
  ru: 'ru-RU',
  en: 'en-US',
};

type ArticleSitemapGroup = {
  routeKey: string;
  locales: Locale[];
  priority: Partial<Record<Locale, number>>;
};

/** Public article URLs for sitemap.xml (excludes redirected/superseded pages). */
export const SITEMAP_ARTICLE_GROUPS: ArticleSitemapGroup[] = [
  { routeKey: 'art-ipl-terapiya', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.8, en: 0.7 } },
  { routeKey: 'art-akne', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.8, en: 0.7 } },
  { routeKey: 'art-pryshchi-u-vzroslykh', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.8, en: 0.7 } },
  { routeKey: 'art-akne-u-vzroslykh', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-seboreyali-dermatit', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-ekzema', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-teri-qichishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-eshakemi-teri-allergiyasi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-tirnoq-zamburugi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-xol-tekshiruvi-dermatoskopiya', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-papilloma-olib-tashlash', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-melazma', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-qishda-teri-parvarishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-demodekoz', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-gerpes', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-teri-zamburugi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-qotir', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-seboreyali-keratoz', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-bolalarda-teri-toshmalari', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-pushti-temiratki', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-striya', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-ayollarda-soch-tokilishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-perioral-dermatit', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-qadoq-va-kesak', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-erkaklarda-soch-tokilishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-tovon-yoriqlari', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-lazer-epilyatsiya-kuz-qish', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-milium', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-diabetda-oyoq-parvarishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-karbon-piling', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-teri-biopsiyasi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-ichga-osgan-tirnoq', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-giperhidroz', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-tirnoq-rangi-ozgarishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-lablar-yorilishi-xeylit', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-pigment-doglari-qishda', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-qizil-yassi-temiratki', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-melanoma', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-orab-oluvchi-temiratki', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-sovuq-allergiyasi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-vitiligo-belgilari', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-oyoqdagi-tomir-tori', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-bosh-terisi-psoriazi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-kimyoviy-piling', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-plantar-sogal', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-chipqon-follikulit', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-aktinik-keratoz', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-bolalarda-atopik-dermatit', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-mort-tirnoqlar', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-koz-osti-qorayishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-yangi-yil-yuz-parvarishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-soch-ekish-fue-dhi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-soch-ekishdan-keyin', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-soqol-ekish', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-botoks-yoki-filler', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-mezoterapiya', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-apparatli-kosmetologiya', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-dermatolog-qabuliga-tayyorgarlik', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-podolog-kim', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-kuperoz', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-yuz-tozalash-turlari', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-bosh-terisi-qichishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-til-yarasi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-soch-ekish-asoratlari', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-qol-terisi-yorilishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-tatuirovka-olib-tashlash', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-keloid-chandiq', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-rang-barang-temiratki', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-gemangioma-bolalarda', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-tirnoq-psoriazi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-xol-olib-tashlash', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-bolalarda-bosh-temiratkisi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-tirnoq-osti-sogal', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-sochning-erta-oqarishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-sovuq-urishi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-kontakt-dermatit', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-taglik-dermatiti', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-telogen-effluviy', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-ksantelazma', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-qishda-quyoshdan-himoya', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-bosh-biti', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-soqoldan-keyingi-toshma', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-teri-burmalari-bichilish', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-oyoq-terlashi-hidi', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-kepak-perxot', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-gidradenit', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-lipoma', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-ateroma-kista', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-qizil-xollar-angioma', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-sepkil-lentigo', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-impetigo-bolalarda', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-bolalarda-oq-doglar', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-hirsutizm', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-keratoz-pilyaris', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.85, en: 0.7 } },
  { routeKey: 'art-postakne', locales: ['uz', 'ru', 'en'], priority: { uz: 0.8, ru: 0.75, en: 0.7 } },
  { routeKey: 'art-vitiligo-daavlin', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.8, en: 0.7 } },
  { routeKey: 'art-psoriasis-daavlin-kokand', locales: ['uz', 'ru', 'en'], priority: { uz: 0.85, ru: 0.8, en: 0.7 } },
  { routeKey: 'art-bolalarda-sogal-co2-deka', locales: ['uz', 'ru', 'en'], priority: { uz: 0.8, ru: 0.75, en: 0.7 } },
  {
    routeKey: 'art-deka-moveo-epilyatsiya-tayyorgarlik',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.8, ru: 0.75, en: 0.7 },
  },
  {
    routeKey: 'art-deka-moveo-fergana-faq',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-lazer-epilyatsiya-samara-xatolar',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.88, ru: 0.83, en: 0.78 },
  },
  { routeKey: 'art-plazmotorapiya-soch-prp', locales: ['uz', 'ru', 'en'], priority: { uz: 0.8, ru: 0.75, en: 0.7 } },
  { routeKey: 'art-plazmaferez-teri-kasalliklari', locales: ['uz', 'ru', 'en'], priority: { uz: 0.75, ru: 0.7, en: 0.7 } },
  {
    routeKey: 'art-hair-transplant-contraindications',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.75, ru: 0.7, en: 0.7 },
  },
  { routeKey: 'art-co2-lazer-deka', locales: ['uz', 'ru', 'en'], priority: { uz: 0.8, ru: 0.75, en: 0.7 } },
  {
    routeKey: 'art-akne-dermatolog-kosmetolog',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-rozatseya-davolash-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-ipl-fototerapiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-fizioterapiya-dermatovenereologiya',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-biorevitalizatsiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-botulinoterapiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-dermatopatologiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-photofinder-diagnostika-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-dnevnoj-stacionar-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-immunobiologiya-terapiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-konturnaya-guby-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-soch-profilaktika-inyeksii-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-psoriaz-klinik-keys-bahridinov-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.88, ru: 0.83, en: 0.78 },
  },
  {
    routeKey: 'art-klinika-patologii-nogtej-stopy-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-klinicheskoe-issledovanie-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-kontur-plastika-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-lazer-biorevitalizatsiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-soch-tokilishi-normal-patologiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.88, ru: 0.85, en: 0.8 },
  },
  {
    routeKey: 'art-psoriaz-tashxis-davolash-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.88, ru: 0.85, en: 0.8 },
  },
  {
    routeKey: 'art-soch-tokilishi-tahlillar-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.88, ru: 0.85, en: 0.8 },
  },
  {
    routeKey: 'art-kontagioz-mollyusk-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-bolalarda-sogal-lazer-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-pigmentaciya-hollywood-spectra-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-sosudistaya-setochka-derma-v-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-tatuaj-brovey-hollywood-spectra-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-lasemd-ultra-kokand',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-thulium-laser-hair-kokand',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-lazernaya-shlifovka-rubcov',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-prp-terapiya-oldidan-tahlillar',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.8, ru: 0.75, en: 0.7 },
  },
  {
    routeKey: 'art-trixolog-trixoskopiya',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-alopecia-areata-klinik-holat',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.88, ru: 0.83, en: 0.78 },
  },
  {
    routeKey: 'art-bazalioma-teri-raki',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-atopic-dermatitis',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-onixokriptoz-klinik-holat',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-ipl-lumecca-pigmentatsiya-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-derma-v-qizarish-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-tetra-pro-yuz-tortish-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-hollywood-spectra-poralar-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-morpheus8-rf-lifting-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-deka-co2-chandiqlar-radeski',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.85, ru: 0.8, en: 0.75 },
  },
  {
    routeKey: 'art-jinsiy-azo-yassi-hujayrali-rak',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.8, ru: 0.75, en: 0.7 },
  },
  {
    routeKey: 'art-til-yassi-hujayrali-rak',
    locales: ['uz', 'ru', 'en'],
    priority: { uz: 0.8, ru: 0.75, en: 0.7 },
  },
];

export function buildArticleSitemapXml(): string {
  const lines: string[] = ['  <!-- Articles (hreflang) -->'];

  for (const group of SITEMAP_ARTICLE_GROUPS) {
    const defaultLocale: Locale = group.locales.includes('uz') ? 'uz' : group.locales[0];

    for (const locale of group.locales) {
      const loc = `${ORIGIN}/${locale}/articles/${group.routeKey}`;
      lines.push('  <url>');
      lines.push(`    <loc>${loc}</loc>`);
      for (const altLocale of group.locales) {
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${HREFLANG[altLocale]}" href="${ORIGIN}/${altLocale}/articles/${group.routeKey}"/>`,
        );
      }
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/${defaultLocale}/articles/${group.routeKey}"/>`,
      );
      lines.push('    <changefreq>monthly</changefreq>');
      lines.push(`    <priority>${group.priority[locale] ?? 0.75}</priority>`);
      lines.push('  </url>');
    }
  }

  return lines.join('\n');
}
