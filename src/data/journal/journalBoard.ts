/*
 * Editorial board of the Journal of Dermatooncopathology: names and positions as printed in the
 * issue. Used by the page heads too, so it stays light; the profiles are in journalBoardProfiles.ts.
 */
import type { JournalBoardMember, L3 } from './journalTypes';

const L = (uz: string, ru: string, en: string): L3 => ({ uz, ru, en });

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
    orcid: '0000-0002-0909-7588',
    photo: '/journal/board/sidikov-2026.webp',
    name: L('Sidikov Akmal Abdikaxarovich', 'Сыдиков Акмал Абдикахарович', 'Akmal Sydikov'),
    role: 'editor-in-chief',
    country: 'UZ',
    position: L(
      "t.f.d., professor, Farg'ona jamoat salomatligi tibbiyot instituti rektori, ADOPDC Uzbekistan assotsiatsiyasi prezidenti",
      'д.м.н., профессор, ректор Ферганского медицинского института общественного здоровья, президент ассоциации ADOPDC Uzbekistan',
      'MD, DSc, Professor, Rector of the Fergana Medical Institute of Public Health, President of ADOPDC Uzbekistan',
    ),
  },
  {
    id: 'pyagay',
    orcid: '0000-0002-6456-6594',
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
    orcid: '0000-0003-3320-7406',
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
    orcid: '0000-0002-8180-9340',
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
    orcid: '0000-0001-6079-2044',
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
    orcid: '0000-0001-5936-6232',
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
    orcid: '0000-0002-9715-9901',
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
    orcid: '0000-0003-2256-5283',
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
    orcid: '0000-0002-7230-5183',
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
    orcid: '0000-0002-5605-1195',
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
    orcid: '0000-0001-8658-6337',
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
    orcid: '0000-0002-2011-1256',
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
    orcid: '0000-0001-7253-7091',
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
    orcid: '0000-0001-8018-5209',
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

export function findJournalBoardMember(id: string | null | undefined): JournalBoardMember | null {
  return JOURNAL_BOARD.find((member) => member.id === id) ?? null;
}
