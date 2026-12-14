/*
 * Journal of Dermatooncopathology (JDOP): facts printed on the issue's title page and editorial
 * pages, the issues on the site and the editorial board. Article metadata: jdop2026n2Articles.ts.
 */
import type { JournalBoardMember, JournalIssue, L3 } from './journalTypes';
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

const TGMU = L(
  'Toshkent davlat tibbiyot universiteti',
  'Ташкентский государственный медицинский университет',
  'Tashkent State Medical University',
);
const RSNPMC = L(
  'Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya ilmiy-amaliy tibbiyot markazi',
  'ГУ «Республиканский специализированный научно-практический медицинский центр дерматовенерологии и косметологии» МЗ РУз',
  'Republican Specialized Scientific and Practical Medical Centre of Dermatovenereology and Cosmetology',
);
const at = (inst: L3, uz: string, ru: string, en: string): L3 => L(`${uz}, ${inst.uz}`, `${ru}, ${inst.ru}`, `${en}, ${inst.en}`);

export const JOURNAL_BOARD: JournalBoardMember[] = [
  {
    id: 'sidikov',
    photo: '/journal/board/sidikov.webp',
    name: L('Sidikov Akmal Abdikaxarovich', 'Сидиков Акмаль Абдикахарович', 'Akmal Sidikov'),
    role: 'editor-in-chief',
    country: 'UZ',
    position: L(
      "t.f.d., professor, Farg'ona jamoat salomatligi tibbiyot instituti rektori",
      'д.м.н., профессор, ректор Ферганского медицинского института общественного здоровья',
      'DSc (Med), Professor, Rector of the Fergana Medical Institute of Public Health',
    ),
  },
  {
    id: 'pyagay',
    photo: '/journal/board/pyagay.webp',
    name: L('Pyagay Grigoriy Borisovich', 'Пягай Григорий Борисович', 'Grigoriy Pyagay'),
    role: 'deputy',
    country: 'UZ',
    position: at(
      TGMU,
      't.f.d., dermatovenerologiya va kosmetologiya №2 kafedrasi professori',
      'д.м.н., профессор кафедры дерматовенерологии и косметологии №2',
      'DSc (Med), Professor, Department of Dermatovenereology and Cosmetology No. 2',
    ),
  },
  {
    id: 'abidova',
    photo: '/journal/board/abidova.webp',
    name: L('Abidova Zura Muratxodjayevna', 'Абидова Зура Муратходжаевна', 'Zura Abidova'),
    role: 'member',
    country: 'UZ',
    position: L(
      "t.f.d., Akfa Medline universitet klinikasi dermatokosmetologiya bo'limi rahbari",
      'д.м.н., руководитель отделения дерматокосметологии Университетской клиники Акфа МЕДЛАЙН',
      'DSc (Med), Head of Dermatocosmetology, Akfa Medline University Clinic',
    ),
  },
  {
    id: 'azizov',
    photo: '/journal/board/azizov.webp',
    name: L('Azizov Baxodir Sadikovich', 'Азизов Баходир Садикович', 'Bakhodir Azizov'),
    role: 'member',
    country: 'UZ',
    position: at(
      TGMU,
      't.f.d., professor, dermatovenerologiya va kosmetologiya №2 kafedrasi mudiri',
      'д.м.н., профессор, заведующий кафедрой дерматовенерологии и косметологии №2',
      'DSc (Med), Professor, Head of the Department of Dermatovenereology and Cosmetology No. 2',
    ),
  },
  {
    id: 'baltabaev',
    photo: '/journal/board/baltabaev.webp',
    name: L('Baltabayev Mir-Ali Kurban-Aliyevich', 'Балтабаев Мир-Али Курбан-Алиевич', 'Mir-Ali Baltabaev'),
    role: 'member',
    country: 'KG',
    position: L(
      "t.f.d., professor, Qirg'iz-Rossiya Slavyan universiteti dermatovenerologiya va ftiziatriya kafedrasi mudiri",
      'д.м.н., профессор, заведующий кафедрой дерматовенерологии и фтизиатрии Кыргызско-Российского Славянского университета',
      'DSc (Med), Professor, Head of Dermatovenereology and Phthisiology, Kyrgyz-Russian Slavic University',
    ),
  },
  {
    id: 'barinova',
    photo: '/journal/board/barinova.webp',
    name: L('Barinova Anna Nikolayevna', 'Баринова Анна Николаевна', 'Anna Barinova'),
    role: 'member',
    country: 'RU',
    position: L(
      "t.f.d., I. I. Mechnikov nomidagi Shimoli-G'arbiy davlat tibbiyot universiteti jamoat salomatligi va sog'liqni saqlashni boshqarish kafedrasi professori",
      'д.м.н., профессор кафедры общественного здоровья, экспертизы временной нетрудоспособности, качества медицинской помощи и управления здравоохранением СЗГМУ им. И. И. Мечникова',
      'DSc (Med), Professor of Public Health and Healthcare Management, North-Western State Medical University named after I. I. Mechnikov',
    ),
  },
  {
    id: 'batpenova',
    photo: '/journal/board/batpenova.webp',
    name: L('Batpenova Gulnar Riskeldiyevna', 'Батпенова Гульнар Рыскельдыевна', 'Gulnar Batpenova'),
    role: 'member',
    country: 'KZ',
    position: L(
      "t.f.d., professor, «Astana tibbiyot universiteti» dermatovenerologiya va dermatokosmetologiya kafedrasi mudiri",
      'д.м.н., профессор, заведующая кафедрой дерматовенерологии и дерматокосметологии НАО «Медицинский университет Астана»',
      'DSc (Med), Professor, Head of Dermatovenereology and Dermatocosmetology, Astana Medical University',
    ),
  },
  {
    id: 'vaisov',
    photo: '/journal/board/vaisov.webp',
    name: L('Vaisov Adxamjon Shavkatovich', 'Ваисов Адхамжон Шавкатович', 'Adkhamjon Vaisov'),
    role: 'member',
    country: 'UZ',
    position: at(
      TGMU,
      't.f.d., professor, dermatovenerologiya va kosmetologiya №1 kafedrasi professori',
      'д.м.н., профессор кафедры дерматовенерологии и косметологии №1',
      'DSc (Med), Professor, Department of Dermatovenereology and Cosmetology No. 1',
    ),
  },
  {
    id: 'zaslavsky',
    photo: '/journal/board/zaslavsky.webp',
    name: L('Zaslavskiy Denis Vladimirovich', 'Заславский Денис Владимирович', 'Denis Zaslavsky'),
    role: 'member',
    country: 'RU',
    position: L(
      't.f.d., professor, Sankt-Peterburg davlat pediatriya tibbiyot universiteti dermatovenerologiya kafedrasi mudiri',
      'д.м.н., профессор, заведующий кафедрой дерматовенерологии Санкт-Петербургского государственного педиатрического медицинского университета',
      'DSc (Med), Professor, Head of Dermatovenereology, Saint Petersburg State Paediatric Medical University',
    ),
  },
  {
    id: 'ibragimova',
    photo: '/journal/board/ibragimova.webp',
    name: L('Ibragimova Nargiza Sayfutdinovna', 'Ибрагимова Наргиза Сайфутдиновна', 'Nargiza Ibragimova'),
    role: 'member',
    country: 'UZ',
    position: at(
      TGMU,
      't.f.n., dermatovenerologiya va kosmetologiya №2 kafedrasi dotsenti',
      'к.м.н., доцент кафедры дерматовенерологии и косметологии №2',
      'PhD (Med), Associate Professor, Department of Dermatovenereology and Cosmetology No. 2',
    ),
  },
  {
    id: 'inoyatov',
    photo: '/journal/board/inoyatov.webp',
    name: L('Inoyatov Avaz Shavkatovich', 'Иноятов Аваз Шавкатович', 'Avaz Inoyatov'),
    role: 'member',
    country: 'UZ',
    position: at(
      RSNPMC,
      "t.f.d., direktorning davolash ishlari bo'yicha o'rinbosari",
      'д.м.н., заместитель директора по лечебной работе',
      'DSc (Med), Deputy Director for Clinical Work',
    ),
  },
  {
    id: 'lukyanov',
    photo: '/journal/board/lukyanov.webp',
    name: L('Lukyanov Aleksandr Mixaylovich', 'Лукьянов Александр Михайлович', 'Aleksandr Lukyanov'),
    role: 'member',
    country: 'BY',
    position: L(
      "t.f.d., professor, «NIRA» tibbiyot markazi (Minsk), «Dermatovenerologiya. Kosmetologiya» jurnali bosh muharriri",
      'д.м.н., профессор, профессор медицинского центра «НИРА» (Минск), главный редактор журнала «Дерматовенерология. Косметология»',
      'DSc (Med), Professor, NIRA Medical Centre (Minsk), Editor-in-Chief of "Dermatovenereology. Cosmetology"',
    ),
  },
  {
    id: 'mavlyanova',
    photo: '/journal/board/mavlyanova.webp',
    name: L('Mavlyanova Shaxnoza Zakirovna', 'Мавлянова Шахноза Закировна', 'Shakhnoza Mavlyanova'),
    role: 'member',
    country: 'UZ',
    position: at(
      RSNPMC,
      "t.f.d., professor, dermatozlar muammolarini o'rganish ilmiy laboratoriyasi mudiri",
      'д.м.н., профессор, заведующая научной лабораторией по изучению проблем дерматозов',
      'DSc (Med), Professor, Head of the Research Laboratory of Dermatoses',
    ),
  },
  {
    id: 'mukhamedov',
    photo: '/journal/board/mukhamedov.webp',
    name: L('Muxamedov Baxrambek Ilamanovich', 'Мухамедов Бахрамбек Иламанович', 'Bakhrambek Mukhamedov'),
    role: 'member',
    country: 'UZ',
    position: at(
      TGMU,
      't.f.d., dermatovenerologiya va kosmetologiya №2 kafedrasi dotsenti',
      'д.м.н., доцент кафедры дерматовенерологии и косметологии №2',
      'DSc (Med), Associate Professor, Department of Dermatovenereology and Cosmetology No. 2',
    ),
  },
  {
    id: 'olisova',
    photo: '/journal/board/olisova.webp',
    name: L('Olisova Olga Yuryevna', 'Олисова Ольга Юрьевна', 'Olga Olisova'),
    role: 'member',
    country: 'RU',
    position: L(
      "t.f.d., professor, I. M. Sechenov nomidagi Birinchi Moskva davlat tibbiyot universiteti teri va tanosil kasalliklari kafedrasi mudiri",
      'д.м.н., профессор, заведующая кафедрой кожных и венерических болезней лечебного факультета Первого МГМУ им. И. М. Сеченова',
      'DSc (Med), Professor, Head of Skin and Venereal Diseases, I. M. Sechenov First Moscow State Medical University',
    ),
  },
  {
    id: 'okhlopkov',
    photo: '/journal/board/okhlopkov.webp',
    name: L('Oxlopkov Vitaliy Aleksandrovich', 'Охлопков Виталий Александрович', 'Vitaliy Okhlopkov'),
    role: 'member',
    country: 'RU',
    position: L(
      "t.f.d., professor, Reanimatologiya va reabilitologiya federal ilmiy-klinik markazi Oliy va qo'shimcha kasbiy ta'lim instituti rektori; «MEDSI PREMIUM» markazi dermatovenerolog-maslahatchisi",
      'д.м.н., профессор, ректор Института высшего и дополнительного профессионального образования ФНКЦ реаниматологии и реабилитологии; врач-консультант по дерматовенерологии Центра персонифицированной медицины «МЕДСИ PREMIUM»',
      'DSc (Med), Professor, Rector of the Institute of Higher and Continuing Professional Education, Federal Research and Clinical Centre of Intensive Care Medicine and Rehabilitology; consultant dermatovenereologist, MEDSI PREMIUM',
    ),
  },
  {
    id: 'pakirdinov',
    photo: '/journal/board/pakirdinov.webp',
    name: L('Pakirdinov Adxamjon Begishevich', 'Пакирдинов Адхамжон Бегишевич', 'Adkhamjon Pakirdinov'),
    role: 'member',
    country: 'UZ',
    position: L(
      "t.f.d., professor, Andijon davlat tibbiyot instituti dermatovenerologiya kafedrasi mudiri",
      'д.м.н., профессор, заведующий кафедрой дерматовенерологии Андижанского государственного медицинского института',
      'DSc (Med), Professor, Head of Dermatovenereology, Andijan State Medical Institute',
    ),
  },
  {
    id: 'sabirov',
    photo: '/journal/board/sabirov.webp',
    name: L('Sabirov Ulugbek Yusupxanovich', 'Сабиров Улугбек Юсупханович', 'Ulugbek Sabirov'),
    role: 'member',
    country: 'UZ',
    position: L(
      "t.f.d., professor, Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya ilmiy-amaliy tibbiyot markazi direktori, O'zbekiston dermatovenerologlari assotsiatsiyasi raisi",
      'д.м.н., профессор, директор ГУ «РСНПМЦДВиК», председатель Ассоциации дерматовенерологов Узбекистана',
      'DSc (Med), Professor, Director of the Republican Specialized Centre of Dermatovenereology and Cosmetology, Chairman of the Association of Dermatovenereologists of Uzbekistan',
    ),
  },
  {
    id: 'tashkenbaeva',
    photo: '/journal/board/tashkenbaeva.webp',
    name: L('Tashkenbayeva Umida Alisherovna', 'Ташкенбаева Умида Алишеровна', 'Umida Tashkenbaeva'),
    role: 'member',
    country: 'UZ',
    position: at(
      TGMU,
      't.f.d., professor, dermatovenerologiya va kosmetologiya №1 kafedrasi mudiri',
      'д.м.н., профессор, заведующая кафедрой дерматовенерологии и косметологии №1',
      'DSc (Med), Professor, Head of the Department of Dermatovenereology and Cosmetology No. 1',
    ),
  },
  {
    id: 'khaitov',
    photo: '/journal/board/khaitov.webp',
    name: L('Xaitov Qahramon Najmitdinovich', 'Хаитов Кахрамон Нажмитдинович', 'Kakhramon Khaitov'),
    role: 'member',
    country: 'UZ',
    position: at(
      TGMU,
      "t.f.d., professor, o'quv ishlari bo'yicha prorektor, bolalar dermatovenerologiyasi kafedrasi mudiri",
      'д.м.н., профессор, проректор по учебной работе, заведующий кафедрой детской дерматовенерологии',
      'DSc (Med), Professor, Vice-Rector for Academic Affairs, Head of Paediatric Dermatovenereology',
    ),
  },
  {
    id: 'shlivko',
    photo: '/journal/board/shlivko.webp',
    name: L('Shlivko Irena Leonidovna', 'Шливко Ирена Леонидовна', 'Irena Shlivko'),
    role: 'member',
    country: 'RU',
    position: L(
      "t.f.d., professor, Privoljye tadqiqot tibbiyot universiteti teri va tanosil kasalliklari kafedrasi mudiri",
      'д.м.н., профессор, заведующая кафедрой кожных и венерических болезней Приволжского исследовательского медицинского университета',
      'DSc (Med), Professor, Head of Skin and Venereal Diseases, Privolzhsky Research Medical University',
    ),
  },
  {
    id: 'yuldashev',
    photo: '/journal/board/yuldashev.webp',
    name: L('Yuldashev Muzaffar Akramovich', 'Юлдашев Музаффар Акрамович', 'Muzaffar Yuldashev'),
    role: 'member',
    country: 'UZ',
    position: at(
      TGMU,
      "t.f.d., professor, dermatovenerologiya, bolalar dermatovenerologiyasi va OITS kafedrasi professori",
      'д.м.н., профессор кафедры дерматовенерологии, детской дерматовенерологии и СПИДа',
      'DSc (Med), Professor, Department of Dermatovenereology, Paediatric Dermatovenereology and AIDS',
    ),
  },
];

export const JOURNAL_COUNTRY_NAMES: Record<JournalBoardMember['country'], L3> = {
  UZ: L("O'zbekiston", 'Узбекистан', 'Uzbekistan'),
  RU: L('Rossiya', 'Россия', 'Russia'),
  KZ: L("Qozog'iston", 'Казахстан', 'Kazakhstan'),
  KG: L("Qirg'iziston", 'Кыргызстан', 'Kyrgyzstan'),
  BY: L('Belarus', 'Беларусь', 'Belarus'),
};
