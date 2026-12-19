import type { L3 } from './journalTypes';

/*
 * Editorial services of the journal, one page each at /{locale}/journal/services/{id}.
 * Prices and turnaround are not published yet: the page says they are agreed with the editorial
 * office. The writing services help authors with their own research; authorship stays with them.
 */

export type JournalServiceId = 'antiplagiat' | 'article-writing' | 'monograph';
export type JournalServiceIcon = 'shield' | 'pen' | 'book';

export interface JournalService {
  id: JournalServiceId;
  icon: JournalServiceIcon;
  /** Button and card label. */
  short: L3;
  title: L3;
  lead: L3;
  /** Page <title> and meta description. */
  seoTitle: L3;
  seoDescription: L3;
  forWhom: L3[];
  includes: L3[];
  /** What the author sends to start. */
  needed: L3[];
  /** Line shown above the contact buttons (ethics, authorship). */
  note: L3;
  /** Subject of the e-mail the "Send a request" button opens. */
  mailSubject: L3;
}

const L = (uz: string, ru: string, en: string): L3 => ({ uz, ru, en });

export const JOURNAL_SERVICES: JournalService[] = [
  {
    id: 'antiplagiat',
    icon: 'shield',
    short: L('Antiplagiat tekshiruvi', 'Проверка на антиплагиат', 'Plagiarism check'),
    title: L('Antiplagiat tekshiruvi', 'Проверка текста на антиплагиат', 'Plagiarism check'),
    lead: L(
      "Maqola, dissertatsiya, monografiya yoki boshqa ilmiy matnning o'ziga xosligi tekshiriladi. Natijada o'ziga xoslik foizi va mos kelgan manbalar ko'rsatilgan hisobot beriladi.",
      'Проверяем оригинальность статьи, диссертации, монографии или другого научного текста. По итогам вы получаете отчёт с процентом оригинальности и списком совпавших источников.',
      'We check the originality of a paper, thesis, monograph or other scientific text. You receive a report with the originality score and the matching sources.',
    ),
    seoTitle: L('Antiplagiat tekshiruvi | JDOP', 'Проверка на антиплагиат | JDOP', 'Plagiarism check | JDOP'),
    seoDescription: L(
      "Ilmiy maqola, dissertatsiya va monografiyani antiplagiatga tekshirish: o'ziga xoslik foizi, mos kelgan manbalar va matnni tuzatish bo'yicha tavsiyalar. Journal of Dermatooncopathology tahririyati.",
      'Проверка научной статьи, диссертации и монографии на антиплагиат: процент оригинальности, совпавшие источники и рекомендации по доработке. Редакция Journal of Dermatooncopathology.',
      'Plagiarism check for papers, theses and monographs: originality score, matching sources and advice on revising the text. Editorial office of the Journal of Dermatooncopathology.',
    ),
    forWhom: [
      L("Jurnalga maqola yuborishdan oldin tekshirmoqchi bo'lgan mualliflar", 'Авторам перед подачей статьи в журнал', 'Authors before submitting a paper to a journal'),
      L('Dissertatsiya va avtoreferat tayyorlayotgan izlanuvchilar', 'Соискателям, готовящим диссертацию и автореферат', 'Researchers preparing a thesis and its summary'),
      L("Monografiya, qo'llanma va darslik mualliflari", 'Авторам монографий, пособий и учебников', 'Authors of monographs, manuals and textbooks'),
    ],
    includes: [
      L("Matnning o'ziga xoslik foizini aniqlash", 'Определение процента оригинальности текста', 'Originality score of the text'),
      L("Mos kelgan manbalar ro'yxati va har bir mos kelgan qism", 'Список совпавших источников и совпавшие фрагменты', 'List of matching sources and the matching passages'),
      L("To'g'ri rasmiylashtirilmagan iqtiboslarni ko'rsatish", 'Указание на неправильно оформленные цитаты', 'Quotations that are not properly referenced'),
      L("O'ziga xoslikni oshirish bo'yicha tavsiyalar: qayta ishlash va manbaga havola", 'Рекомендации по повышению оригинальности: переработка и ссылки на источники', 'Advice on raising originality: rewording and citing sources'),
      L("Natija bo'yicha hisobot", 'Отчёт о проверке', 'Check report'),
    ],
    needed: [
      L('Matn fayli: DOC, DOCX yoki PDF', 'Файл текста: DOC, DOCX или PDF', 'The text file: DOC, DOCX or PDF'),
      L('Matn turi: maqola, dissertatsiya yoki monografiya', 'Тип текста: статья, диссертация или монография', 'Type of text: paper, thesis or monograph'),
      L("Kerakli o'ziga xoslik foizi (agar talab qilingan bo'lsa)", 'Требуемый процент оригинальности (если он задан)', 'Required originality score, if there is one'),
    ],
    note: L(
      'Matningiz faqat tekshiruv uchun ishlatiladi va uchinchi shaxslarga berilmaydi.',
      'Ваш текст используется только для проверки и не передаётся третьим лицам.',
      'Your text is used only for the check and is not passed on to anyone else.',
    ),
    mailSubject: L('Antiplagiat tekshiruvi', 'Проверка на антиплагиат', 'Plagiarism check'),
  },
  {
    id: 'article-writing',
    icon: 'pen',
    short: L('Maqola yozish', 'Написание статьи', 'Article writing'),
    title: L('Ilmiy maqola yozishda yordam', 'Помощь в написании научной статьи', 'Help with writing a scientific paper'),
    lead: L(
      "Tadqiqotingiz natijalari asosida maqolani tuzish, tahrir qilish va jurnal talablariga moslab nashrga tayyorlashda yordam beramiz: tuzilmadan tortib adabiyotlar ro'yxati va uch tildagi annotatsiyagacha.",
      'Помогаем построить, отредактировать и подготовить к публикации статью по результатам вашего исследования по требованиям журнала: от структуры до списка литературы и аннотации на трёх языках.',
      'We help you structure, edit and prepare a paper based on your research for publication to the journal’s requirements: from the outline to the reference list and the abstract in three languages.',
    ),
    seoTitle: L('Ilmiy maqola yozishda yordam | JDOP', 'Помощь в написании научной статьи | JDOP', 'Help with writing a scientific paper | JDOP'),
    seoDescription: L(
      "Ilmiy maqolani tuzish, tahrir qilish va nashrga tayyorlash: IMRAD tuzilmasi, adabiyotlar ro'yxati, uch tildagi annotatsiya va kalit so'zlar. Journal of Dermatooncopathology tahririyati.",
      'Подготовка научной статьи к публикации: структура IMRAD, редактура, список литературы, аннотация и ключевые слова на трёх языках. Редакция Journal of Dermatooncopathology.',
      'Preparing a scientific paper for publication: IMRAD structure, editing, reference list, abstract and keywords in three languages. Editorial office of the Journal of Dermatooncopathology.',
    ),
    forWhom: [
      L('Birinchi maqolasini tayyorlayotgan yosh tadqiqotchilar', 'Молодым исследователям, готовящим первую статью', 'Early-career researchers preparing their first paper'),
      L('Klinik holat yoki tadqiqot natijalarini chop etmoqchi bo‘lgan shifokorlar', 'Врачам, которые хотят опубликовать клинический случай или результаты исследования', 'Doctors who want to publish a case report or research results'),
      L('Doktorantlar va magistrantlar', 'Докторантам и магистрантам', 'Doctoral and master’s students'),
    ],
    includes: [
      L("Maqola tuzilmasi: kirish, maqsad, material va usullar, natijalar, xulosa (IMRAD)", 'Структура статьи: введение, цель, материалы и методы, результаты, выводы (IMRAD)', 'Paper structure: introduction, aim, materials and methods, results, conclusions (IMRAD)'),
      L("Adabiyotlar sharhi va ro'yxati (DOI yoki PMID bilan)", 'Обзор литературы и список литературы (с DOI или PMID)', 'Literature review and reference list (with DOI or PMID)'),
      L("Annotatsiya va kalit so'zlar: o'zbek, rus va ingliz tillarida", 'Аннотация и ключевые слова на русском, узбекском и английском', 'Abstract and keywords in Russian, Uzbek and English'),
      L('Ilmiy tahrir va korrektura', 'Научная редактура и корректура', 'Scientific editing and proofreading'),
      L('Jadval va rasmlarni tartibga solish', 'Оформление таблиц и рисунков', 'Tables and figures'),
      L("Tanlangan jurnal talablari bo'yicha rasmiylashtirish", 'Оформление по требованиям выбранного журнала', 'Formatting to the chosen journal’s requirements'),
    ],
    needed: [
      L("Tadqiqot ma'lumotlari, natijalar yoki klinik holat tavsifi", 'Данные исследования, результаты или описание клинического случая', 'Your research data, results or the case description'),
      L("Mavzu va maqola turi: ilmiy maqola, sharh yoki klinik holat", 'Тема и тип статьи: оригинальная, обзор или клинический случай', 'Topic and type of paper: original, review or case report'),
      L("Mualliflar ro'yxati, muassasa va ORCID", 'Список авторов, учреждение и ORCID', 'Authors, affiliation and ORCID iDs'),
      L('Maqola yuboriladigan jurnal (agar tanlangan bo‘lsa)', 'Журнал, в который планируется подача (если выбран)', 'The target journal, if chosen'),
    ],
    note: L(
      "Tadqiqot ma'lumotlari va mualliflik sizda qoladi: biz matnni tuzish, tahrir va rasmiylashtirishda yordam beramiz. Ma'lumotlar o'ylab topilmaydi.",
      'Данные исследования и авторство остаются за вами: мы помогаем со структурой, редактурой и оформлением текста. Данные не придумываются.',
      'Your research data and authorship stay yours: we help with structure, editing and formatting. No data is made up.',
    ),
    mailSubject: L('Maqola yozishda yordam', 'Помощь в написании статьи', 'Help with a paper'),
  },
  {
    id: 'monograph',
    icon: 'book',
    short: L('Monografiya yozish', 'Написание монографии', 'Monograph writing'),
    title: L('Monografiya yozish va nashrga tayyorlash', 'Подготовка и издание монографии', 'Monograph writing and publication'),
    lead: L(
      "Ilmiy ishingiz yoki dissertatsiyangiz asosida monografiyani rejalashtirish, boblarni tahrir qilish, adabiyotlar ro'yxatini tayyorlash va kitobni nashrga tayyorlashda yordam beramiz.",
      'Помогаем спланировать монографию по вашей научной работе или диссертации, отредактировать главы, подготовить список литературы и подготовить книгу к изданию.',
      'We help you plan a monograph based on your research or thesis, edit the chapters, prepare the reference list and get the book ready for publication.',
    ),
    seoTitle: L('Monografiya yozish va nashrga tayyorlash | JDOP', 'Подготовка и издание монографии | JDOP', 'Monograph writing and publication | JDOP'),
    seoDescription: L(
      "Monografiyani rejalashtirish, boblarni tahrir qilish, adabiyotlar ro'yxati, sahifalash va nashrga tayyorlash. Journal of Dermatooncopathology tahririyati.",
      'Подготовка монографии: план и структура, редактура глав, список литературы, вёрстка и подготовка к изданию. Редакция Journal of Dermatooncopathology.',
      'Monograph preparation: plan and structure, chapter editing, reference list, layout and preparation for publication. Editorial office of the Journal of Dermatooncopathology.',
    ),
    forWhom: [
      L('Dissertatsiyasini monografiya sifatida chop etmoqchi bo‘lgan olimlar', 'Учёным, которые хотят издать диссертацию как монографию', 'Scientists who want to publish their thesis as a monograph'),
      L('Kafedra va ilmiy jamoalar', 'Кафедрам и научным коллективам', 'Departments and research teams'),
      L("O'quv qo'llanma va uslubiy tavsiyalar mualliflari", 'Авторам учебных пособий и методических рекомендаций', 'Authors of manuals and guidelines'),
    ],
    includes: [
      L('Monografiya rejasi va boblar tuzilmasi', 'План монографии и структура глав', 'Monograph plan and chapter structure'),
      L('Boblar matnini ilmiy tahrir qilish va korrektura', 'Научная редактура и корректура глав', 'Scientific editing and proofreading of the chapters'),
      L("Adabiyotlar ro'yxati va havolalarni bir xil tartibga keltirish", 'Единое оформление списка литературы и ссылок', 'Consistent reference list and citations'),
      L('Jadval, rasm va sxemalarni tayyorlash', 'Подготовка таблиц, рисунков и схем', 'Tables, figures and diagrams'),
      L('Sahifalash (maket) va muqova', 'Вёрстка (макет) и обложка', 'Layout and cover'),
      L('Nashrga tayyorlash', 'Подготовка к изданию', 'Preparation for printing'),
    ],
    needed: [
      L("Ilmiy ish, dissertatsiya yoki tayyor qo'lyozma", 'Научная работа, диссертация или готовая рукопись', 'Your research, thesis or manuscript'),
      L('Mavzu va taxminiy hajm', 'Тема и примерный объём', 'Topic and approximate length'),
      L("Mualliflar va taqrizchilar ro'yxati", 'Список авторов и рецензентов', 'Authors and reviewers'),
    ],
    note: L(
      "Ilmiy mazmun va mualliflik sizda qoladi: biz tuzilma, tahrir, sahifalash va nashrga tayyorlashda yordam beramiz.",
      'Научное содержание и авторство остаются за вами: мы помогаем со структурой, редактурой, вёрсткой и подготовкой к изданию.',
      'The scientific content and authorship stay yours: we help with structure, editing, layout and preparation for printing.',
    ),
    mailSubject: L('Monografiya tayyorlash', 'Подготовка монографии', 'Monograph preparation'),
  },
];

export function findJournalService(id: string | null | undefined): JournalService | null {
  return JOURNAL_SERVICES.find((service) => service.id === id) ?? null;
}

/** How a request goes, the same for every service. */
export const JOURNAL_SERVICE_STEPS: { title: L3; text: L3 }[] = [
  {
    title: L("So'rov yuboring", 'Отправьте заявку', 'Send a request'),
    text: L(
      "Tahririyatga email yozing yoki qo'ng'iroq qiling va qaysi xizmat kerakligini ayting.",
      'Напишите в редакцию или позвоните и укажите, какая услуга нужна.',
      'E-mail or call the editorial office and say which service you need.',
    ),
  },
  {
    title: L('Materialni yuboring', 'Пришлите материалы', 'Send your materials'),
    text: L(
      "Matn yoki ma'lumotlarni yuboring, vazifani birga aniqlaymiz.",
      'Пришлите текст или данные, вместе уточним задачу.',
      'Send the text or data and we agree on the task together.',
    ),
  },
  {
    title: L('Narx va muddatni kelishamiz', 'Согласуем стоимость и сроки', 'Agree on price and time'),
    text: L(
      'Narx va muddat matn hajmi va ish turiga qarab kelishiladi.',
      'Стоимость и сроки зависят от объёма текста и вида работы.',
      'Price and time depend on the length of the text and the kind of work.',
    ),
  },
  {
    title: L('Natijani olasiz', 'Получите результат', 'Get the result'),
    text: L(
      "Tayyor ish yoki hisobotni olasiz, kerak bo'lsa tuzatishlar kiritiladi.",
      'Вы получаете готовую работу или отчёт, при необходимости вносим правки.',
      'You receive the finished work or report, with corrections if needed.',
    ),
  },
];
