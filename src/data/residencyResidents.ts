import type { Locale } from '../types';

type L = Record<Locale, string>;

const L = (uz: string, ru: string, en: string): L => ({ uz, ru, en });

/** One line of a resident's timeline (education or work). */
export type ResidentTimelineItem = {
  period: string;
  text: L;
};

/**
 * A doctor currently in the clinic's dermatovenereology residency.
 * Photos and texts were provided by the clinic management (December 2026).
 */
export type ResidencyResident = {
  id: string;
  name: L;
  photo: string;
  /** Calendar year the residency started (September intake). */
  startYear: number;
  bio: L;
  focus: L[];
  education: ResidentTimelineItem[];
  experience: ResidentTimelineItem[];
  languages?: L;
};

const FERGANA_INSTITUTE = L(
  'Farg‘ona jamoat salomatligi tibbiyot instituti',
  'Ферганский медицинский институт общественного здоровья',
  'Fergana Medical Institute of Public Health',
);

const ANDIJAN_INSTITUTE = L(
  'Andijon davlat tibbiyot instituti',
  'Андижанский государственный медицинский институт',
  'Andijan State Medical Institute',
);

const RESIDENCY_ITEM = L(
  'Radeski Skin Clinic — dermatovenerologiya bo‘yicha klinik ordinatura',
  'Radeski Skin Clinic — клиническая ординатура по дерматовенерологии',
  'Radeski Skin Clinic — clinical residency in dermatovenereology',
);

const withField = (institute: L, field: L): L => ({
  uz: `${institute.uz}, ${field.uz}`,
  ru: `${institute.ru}, ${field.ru}`,
  en: `${institute.en}, ${field.en}`,
});

const GENERAL_MEDICINE = L('«Davolash ishi»', '«Лечебное дело»', 'General Medicine');
const PEDIATRICS = L('«Pediatriya ishi»', '«Педиатрическое дело»', 'Pediatrics');

export const RESIDENCY_RESIDENTS: ResidencyResident[] = [
  {
    id: 'yuldasheva-nigina',
    name: L('Yuldasheva Nigina Ma’rufovna', 'Юлдашева Нигина Маъруфовна', 'Nigina Yuldasheva'),
    photo: '/obrazovaniya/residents/yuldasheva-nigina.webp',
    startYear: 2026,
    bio: L(
      'Farg‘ona jamoat salomatligi tibbiyot institutini tamomlagach, Radeski klinikasi bazasida dermatovenerologiya bo‘yicha klinik ordinaturaga kirdi. Klinikada amaliy tayyorgarlikdan o‘tib, dermatovenerologiya va estetik tibbiyot bo‘yicha bilim va ko‘nikmalarini oshirmoqda. Estetik kosmetologik muolajalar va bazaviy in’eksion usullarni bajarish ko‘nikmalariga ega.',
      'После окончания Ферганского медицинского института общественного здоровья поступила в клиническую ординатуру по дерматовенерологии на базе клиники «Радески». Проходит практическую подготовку в клинике, совершенствуя знания и навыки в дерматовенерологии и эстетической медицине. Владеет навыками эстетических косметологических процедур и базовых инъекционных методик.',
      'After graduating from the Fergana Medical Institute of Public Health, she began a clinical residency in dermatovenereology at Radeski clinic. She trains hands-on at the clinic, building her knowledge and skills in dermatovenereology and aesthetic medicine, and performs aesthetic cosmetology procedures and basic injection techniques.',
    ),
    focus: [
      L('Dermatovenerologiya', 'Дерматовенерология', 'Dermatovenereology'),
      L('Estetik kosmetologiya', 'Эстетическая косметология', 'Aesthetic cosmetology'),
      L('Bazaviy in’eksion muolajalar', 'Базовые инъекционные процедуры', 'Basic injection procedures'),
      L('Teri parvarishi va tiklash', 'Уход и восстановление кожи', 'Skin care and restoration'),
    ],
    education: [
      { period: '2020–2026', text: withField(FERGANA_INSTITUTE, GENERAL_MEDICINE) },
      { period: '2026 —', text: RESIDENCY_ITEM },
    ],
    experience: [],
  },
  {
    id: 'yuldashev-atabek',
    name: L('Yuldashev Atabek Rustamovich', 'Юлдашев Атабек Рустамович', 'Atabek Yuldashev'),
    photo: '/obrazovaniya/residents/yuldashev-atabek.webp',
    startYear: 2026,
    bio: L(
      '2026-yilda Farg‘ona jamoat salomatligi tibbiyot institutini tamomlab, Radeski klinikasi bazasida dermatovenerologiya bo‘yicha klinik ordinaturaga kirdi. Asosiy qiziqishlari — teri va soch kasalliklari hamda jinsiy yo‘l bilan yuqadigan infeksiyalarni tashxislash, davolash va oldini olish. Dalillarga asoslangan tibbiyot tamoyillariga tayanadi va har bir bemorga individual yondashadi.',
      'В 2026 году окончил Ферганский медицинский институт общественного здоровья и поступил в клиническую ординатуру по дерматовенерологии на базе клиники Radeski. Основные интересы — диагностика, лечение и профилактика заболеваний кожи и волос, а также инфекций, передающихся половым путём. Опирается на принципы доказательной медицины и индивидуальный подход к каждому пациенту.',
      'He graduated from the Fergana Medical Institute of Public Health in 2026 and began a clinical residency in dermatovenereology at Radeski clinic. His main interests are the diagnosis, treatment, and prevention of skin and hair diseases and sexually transmitted infections. He follows the principles of evidence-based medicine and an individual approach to every patient.',
    ),
    focus: [
      L('Teri kasalliklari', 'Заболевания кожи', 'Skin diseases'),
      L('Soch kasalliklari', 'Заболевания волос', 'Hair disorders'),
      L('JYYI tashxisi va davosi', 'Диагностика и лечение ИППП', 'STI diagnosis and treatment'),
    ],
    education: [
      { period: '2020–2026', text: FERGANA_INSTITUTE },
      { period: '2026 —', text: RESIDENCY_ITEM },
    ],
    experience: [],
    languages: L(
      'Rus tili — erkin; o‘zbek va ingliz tillarini tushunadi',
      'Русский — свободно; понимает узбекский и английский',
      'Russian — fluent; understands Uzbek and English',
    ),
  },
  {
    id: 'gilkarova-mariya',
    name: L('Gilkarova Mariya Romanovna', 'Гилькарова Мария Романовна', 'Maria Gilkarova'),
    photo: '/obrazovaniya/residents/gilkarova-mariya.webp',
    startYear: 2026,
    bio: L(
      'Farg‘ona jamoat salomatligi tibbiyot institutini 2026-yilda tamomlagan. 2025-yilda kosmetolog-estetist va in’eksion kosmetologiya bo‘yicha kasbiy o‘qishdan o‘tgan. Qo‘qon shahridagi oilaviy poliklinikada umumiy amaliyot shifokori bo‘lib ishlagach, Radeski Skin Clinic bazasida dermatovenerologiya bo‘yicha klinik ordinaturaga kirdi. Ishida muolajalar xavfsizligi, individual yondashuv va tabiiy go‘zallikni saqlashga alohida e’tibor beradi.',
      'В 2026 году окончила Ферганский медицинский институт общественного здоровья. В 2025 году прошла профессиональное обучение по направлениям косметолога-эстетиста и инъекционной косметологии. После работы врачом общей практики в семейной поликлинике Коканда поступила в клиническую ординатуру по дерматовенерологии на базе Radeski Skin Clinic. В работе уделяет особое внимание безопасности процедур, индивидуальному подходу и сохранению естественной красоты.',
      'She graduated from the Fergana Medical Institute of Public Health in 2026 and completed professional training in aesthetic and injection cosmetology in 2025. After working as a general practitioner at a family polyclinic in Kokand, she began a clinical residency in dermatovenereology at Radeski Skin Clinic. In her work she puts particular weight on procedure safety, an individual approach, and preserving natural beauty.',
    ),
    focus: [
      L('Dermatovenerologiya', 'Дерматовенерология', 'Dermatovenereology'),
      L('Estetik kosmetologiya', 'Эстетическая косметология', 'Aesthetic cosmetology'),
      L('In’eksion usullar', 'Инъекционные методики', 'Injection techniques'),
      L('Teri salomatligi texnologiyalari', 'Технологии здоровья кожи', 'Skin health technologies'),
    ],
    education: [
      { period: '2020–2026', text: withField(FERGANA_INSTITUTE, GENERAL_MEDICINE) },
      {
        period: '2025',
        text: L(
          'Kosmetolog-estetist va in’eksion kosmetologiya bo‘yicha kasbiy o‘qish',
          'Профессиональное обучение: косметолог-эстетист и инъекционная косметология',
          'Professional training in aesthetic and injection cosmetology',
        ),
      },
      { period: '2026 —', text: RESIDENCY_ITEM },
    ],
    experience: [
      {
        period: '2026',
        text: L(
          'Qo‘qon shahar oilaviy poliklinikasi — umumiy amaliyot shifokori',
          'Семейная поликлиника г. Коканда — врач общей практики',
          'Family polyclinic, Kokand — general practitioner',
        ),
      },
    ],
  },
  {
    id: 'qurbonov-ruzimuhammad',
    name: L(
      'Qurbonov Ro‘zimuhammad Kamoliddin o‘g‘li',
      'Курбонов Рузимухаммад Камолиддин угли',
      'Ruzimuhammad Kurbonov',
    ),
    photo: '/obrazovaniya/residents/qurbonov-ruzimuhammad.webp',
    startYear: 2025,
    bio: L(
      'Andijon davlat tibbiyot institutining «Pediatriya ishi» yo‘nalishini 2025-yilda tamomlagan. Oilaviy shifokor va tez tibbiy yordam chaqiruv brigadasi shifokori sifatida amaliy tajriba orttirgan. 2025-yildan Radeski Skin Clinic’da dermatovenerologiya bo‘yicha klinik ordinaturada tahsil olmoqda.',
      'В 2025 году окончил Андижанский государственный медицинский институт по специальности «Педиатрическое дело». Получил практический опыт как семейный врач и врач выездной бригады скорой медицинской помощи. С 2025 года проходит клиническую ординатуру по дерматовенерологии в Radeski Skin Clinic.',
      'He graduated in pediatrics from Andijan State Medical Institute in 2025 and gained hands-on experience as a family doctor and an emergency ambulance doctor. Since 2025 he has been a clinical resident in dermatovenereology at Radeski Skin Clinic.',
    ),
    focus: [
      L('Dermatovenerologiya', 'Дерматовенерология', 'Dermatovenereology'),
      L('Shoshilinch tibbiy yordam tajribasi', 'Опыт неотложной помощи', 'Emergency care experience'),
    ],
    education: [
      { period: '2019–2025', text: withField(ANDIJAN_INSTITUTE, PEDIATRICS) },
      { period: '2025 —', text: RESIDENCY_ITEM },
    ],
    experience: [
      {
        period: '2024–2025',
        text: L(
          'Toshloq tumani 93-son oilaviy poliklinikasi — oilaviy shifokor',
          'Семейная поликлиника № 93 Ташлакского района — семейный врач',
          'Family polyclinic No. 93, Tashlak district — family doctor',
        ),
      },
      {
        period: '2025 —',
        text: L(
          'Respublika shoshilinch tibbiy yordam ilmiy markazi Farg‘ona filiali, Toshloq tumani bo‘limi — chaqiruv brigadasi shifokori',
          'Ферганский филиал Республиканского научного центра экстренной медицинской помощи, Ташлакское отделение — врач выездной бригады',
          'Republican Research Centre of Emergency Medicine, Fergana branch, Tashlak unit — ambulance team doctor',
        ),
      },
    ],
    languages: L(
      'O‘zbek tili — ona tili; ingliz tili — B2; nemis tili — A2',
      'Узбекский — родной; английский — B2; немецкий — A2',
      'Uzbek — native; English — B2; German — A2',
    ),
  },
  {
    id: 'xakimov-muxammad',
    name: L('Xakimov Muxammad G‘ofurjon o‘g‘li', 'Хакимов Мухаммад Гофуржон угли', 'Mukhammad Khakimov'),
    photo: '/obrazovaniya/residents/xakimov-muxammad.webp',
    startYear: 2026,
    bio: L(
      'Andijon davlat tibbiyot institutining «Davolash ishi» yo‘nalishini 2025-yilda tamomlagan. Oilaviy shifokor, tuman tibbiyot birlashmasi rahbariyati va oilaviy poliklinika bosh shifokori lavozimlarida ishlagan. 2026-yildan Radeski Skin Clinic’da dermatovenerologiya bo‘yicha klinik ordinaturada tahsil olmoqda.',
      'В 2025 году окончил Андижанский государственный медицинский институт по специальности «Лечебное дело». Работал семейным врачом, в руководстве районного медицинского объединения и главным врачом семейной поликлиники. С 2026 года проходит клиническую ординатуру по дерматовенерологии в Radeski Skin Clinic.',
      'He graduated in general medicine from Andijan State Medical Institute in 2025 and has worked as a family doctor, in the management of a district medical association, and as chief physician of a family polyclinic. Since 2026 he has been a clinical resident in dermatovenereology at Radeski Skin Clinic.',
    ),
    focus: [
      L('Dermatovenerologiya', 'Дерматовенерология', 'Dermatovenereology'),
      L('Sog‘liqni saqlashni boshqarish tajribasi', 'Опыт управления здравоохранением', 'Healthcare management experience'),
    ],
    education: [
      { period: '2019–2025', text: withField(ANDIJAN_INSTITUTE, GENERAL_MEDICINE) },
      { period: '2026 —', text: RESIDENCY_ITEM },
    ],
    experience: [
      {
        period: '2024–2025',
        text: L(
          'Chortoq tumani 52-son oilaviy poliklinikasi — oilaviy shifokor',
          'Семейная поликлиника № 52 Чартакского района — семейный врач',
          'Family polyclinic No. 52, Chartak district — family doctor',
        ),
      },
      {
        period: '2025–2026',
        text: L(
          'Yangi Namangan tumani tibbiyot birlashmasi — davolash ishlari bo‘yicha birinchi o‘rinbosar',
          'Медицинское объединение Янгинаманганского района — первый заместитель по лечебной работе',
          'Yangi Namangan district medical association — first deputy for clinical affairs',
        ),
      },
      {
        period: '2026',
        text: L(
          'Chortoq tumani 20-son oilaviy poliklinikasi — bosh shifokor',
          'Семейная поликлиника № 20 Чартакского района — главный врач',
          'Family polyclinic No. 20, Chartak district — chief physician',
        ),
      },
      {
        period: '2026 —',
        text: L(
          'Respublika shoshilinch tibbiy yordam ilmiy markazi Namangan filiali, Yangi Namangan tumani bo‘limi — chaqiruv brigadasi shifokori',
          'Наманганский филиал Республиканского научного центра экстренной медицинской помощи, Янгинаманганское отделение — врач выездной бригады',
          'Republican Research Centre of Emergency Medicine, Namangan branch, Yangi Namangan unit — ambulance team doctor',
        ),
      },
    ],
    languages: L(
      'O‘zbek tili — ona tili; ingliz tili — B2; nemis tili — B2',
      'Узбекский — родной; английский — B2; немецкий — B2',
      'Uzbek — native; English — B2; German — B2',
    ),
  },
];

/** Residency year (1st, 2nd) in the academic year that runs September–August. */
export function residentYear(startYear: number, now: Date = new Date()): number {
  const academicYearStart = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  return Math.min(2, Math.max(1, academicYearStart - startYear + 1));
}

export const RESIDENTS_TEXT = {
  title: L('Bizning ordinatorlar', 'Наши ординаторы', 'Our residents'),
  intro: L(
    'Hozir Radeski Skin Clinic’da dermatovenerologiya bo‘yicha {count} nafar ordinator tahsil olmoqda. Ular klinikaning shifokorlari nazoratida bemorlar qabulida, muolajalarda va klinik holatlar tahlilida qatnashadi.',
    'Сейчас в Radeski Skin Clinic проходят клиническую ординатуру по дерматовенерологии {count} ординаторов. Они участвуют в приёме пациентов, процедурах и разборе клинических случаев под контролем врачей клиники.',
    'There are currently {count} residents in dermatovenereology at Radeski Skin Clinic. They take part in patient consultations, procedures, and clinical case reviews under the supervision of the clinic’s doctors.',
  ),
  role: L('Ordinator', 'Ординатор', 'Resident'),
  year: L('{n}-kurs', '{n}-й год', 'Year {n}'),
  specialty: L('Dermatovenerologiya', 'Дерматовенерология', 'Dermatovenereology'),
  more: L('Batafsil', 'Подробнее', 'More'),
  education: L('Ta’lim', 'Образование', 'Education'),
  experience: L('Ish tajribasi', 'Опыт работы', 'Work experience'),
  languages: L('Tillar', 'Языки', 'Languages'),
};
