/*
 * Profiles of the editorial board members, for /journal/board/{id}. Collected from open sources in
 * December 2026 (university and clinic pages, ORCID, Crossref, Wikipedia); every profile lists its
 * sources. Only professional facts: no family, health or contact details. What the sources do not
 * say is left out.
 */
import type { L3 } from './journalTypes';

export interface JournalProfileStep {
  /** Year or years, e.g. "2014", "2021–2025", "2021–" (to this day), or "" when the sources give none. */
  years: string;
  text: L3;
}

export interface JournalProfilePublication {
  year: number;
  title: string;
  source: string;
  doi?: string;
}

export interface JournalBoardProfile {
  about: L3[];
  /** Figures stated by the sources ("130+" scientific works). */
  figures?: { value: string; label: L3 }[];
  interests?: L3[];
  career?: JournalProfileStep[];
  education?: JournalProfileStep[];
  memberships?: L3[];
  awards?: L3[];
  publications?: JournalProfilePublication[];
  /** Article numbers in issue 2026-2 written by this member. */
  papers?: number[];
  /** The text was supplied or corrected by the member (not only open sources). */
  fromMember?: boolean;
  sources: string[];
}

const L = (uz: string, ru: string, en: string): L3 => ({ uz, ru, en });
const step = (years: string, uz: string, ru: string, en: string): JournalProfileStep => ({ years, text: L(uz, ru, en) });
const pub = (year: number, title: string, source: string, doi?: string): JournalProfilePublication => ({ year, title, source, doi });
const orcidUrl = (id: string) => `https://orcid.org/${id}`;

const WORKS = L('ilmiy ish', 'научных работ', 'scientific works');
const MONOGRAPHS = L('monografiya', 'монографий', 'monographs');
const PATENTS = L('ixtiro va patent', 'изобретений и патентов', 'inventions and patents');
const SUPERVISED = L("himoya qilgan shogird", 'защитившихся учеников', 'theses supervised');
const YEARS = L('yillik tajriba', 'лет стажа', 'years in practice');

const EADV = L('Yevropa dermatologiya va venerologiya akademiyasi (EADV)', 'Европейская академия дерматологии и венерологии (EADV)', 'European Academy of Dermatology and Venereology (EADV)');
const ISD = L('Xalqaro dermatologlar jamiyati (ISD)', 'Международное общество дерматологов (ISD)', 'International Society of Dermatology (ISD)');
const TASHKENT_SOC = L('Toshkent shahri va Toshkent viloyati dermatovenerologlar jamiyati', 'Общество дерматовенерологов Ташкента и Ташкентской области', 'Society of Dermatovenereologists of Tashkent and Tashkent Region');
const UZ_ONCO = L("O'zbekiston dermatoonkopatologlar, dermatoskopistlar va kosmetologlar assotsiatsiyasi", 'Ассоциация дерматоонкопатологов, дерматоскопистов и косметологов Узбекистана', 'Association of Dermatooncopathologists, Dermoscopists and Cosmetologists of Uzbekistan');

const PSORIASIS = L('Psoriaz', 'Псориаз', 'Psoriasis');
const ATOPIC = L('Atopik dermatit', 'Атопический дерматит', 'Atopic dermatitis');
const VITILIGO = L('Vitiligo', 'Витилиго', 'Vitiligo');
const PAEDIATRIC = L('Bolalar dermatologiyasi', 'Детская дерматология', 'Paediatric dermatology');
const LYMPHOMA = L('Teri limfomalari', 'Лимфомы кожи', 'Cutaneous lymphomas');
const AK = L('Aktinik keratoz', 'Актинический кератоз', 'Actinic keratosis');
const ACNE = L('Akne va rozatsea', 'Акне и розацеа', 'Acne and rosacea');
const DERMOSCOPY = L('Dermatoskopiya', 'Дерматоскопия', 'Dermoscopy');
const SYPHILIS = L("Sifilis va jinsiy yo'l bilan yuqadigan infeksiyalar", 'Сифилис и инфекции, передаваемые половым путём', 'Syphilis and sexually transmitted infections');
const MYCOLOGY = L('Dermatomikologiya', 'Дерматомикология', 'Dermatomycology');
const PATHOLOGY = L('Dermatopatologiya va immunogistokimyo', 'Дерматопатология и иммуногистохимия', 'Dermatopathology and immunohistochemistry');
const PHOTO = L('Fototerapiya', 'Фототерапия', 'Phototherapy');
const COSMETOLOGY = L('Dermatokosmetologiya', 'Дерматокосметология', 'Cosmetic dermatology');

const P_LSC = pub(2026, 'The Role of Immunohistochemical Markers in the Differential Diagnosis of Lichen Simplex Chronicus', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv717256');
const P_STEROID = pub(2026, 'Steroid-induced dermatitis: features of pathogenesis and treatment challenges', 'Russian Journal of Clinical Dermatology and Venereology', '10.17116/klinderma202625031508');
const P_AK_HISTO = pub(2025, 'Histopathological changes in the skin in various subtypes of actinic keratosis', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv684084');
const P_AK_VIEWS = pub(2023, 'Current views on the pathogenesis and early diagnosis of actinic keratosis', 'Avicenna Bulletin', '10.25005/2074-0581-2023-25-4-541-552');
const P_CD30 = pub(2022, 'Primary anaplastic large CD30+ T-cell skin lymphoma: a case of successful treatment with imiquimod and interferon-α', 'Klinicheskaya Dermatologiya i Venerologiya', '10.17116/klinderma202221061860');
const P_MORPHEA = pub(2021, 'A new principle for the diagnosis morphea in the onset of the disease', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv72328');
const P_IL2 = pub(2026, 'Association of IL-2 (-330 T/G) and JAK2 Val612Phe polymorphisms with the risk and severity of atopic dermatitis', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv707621');
const P_PSO_UZ = pub(2022, 'Clinical and epidemiological features of psoriasis in the Republic of Uzbekistan', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv108631');
const P_CYCLO = pub(1997, 'Cyclosporin (Sandimmun) and PUVA in the treatment of psoriasis', 'Journal of the European Academy of Dermatology and Venereology', '10.1016/s0926-9959(97)89357-9');
const P_WATER = pub(2026, 'Balneotherapy using activated silicon water in the treatment of patients with psoriasis and atopic dermatitis', 'Terapevt (General Physician)', '10.33920/MED-12-2605-03');
const P_FILAGGRIN = pub(2023, 'Influence of the cream with filaggrin activity modulator for dry and sensitive skin in children with mild to moderate severity atopic dermatitis', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv122220');
const P_MICROBIOME = pub(2025, 'Modern tendencies of influence on skin microbiome by means of dermatocosmetics: practical aspects of probiotic bacteria application', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv642248');

export const JOURNAL_BOARD_PROFILES: Record<string, JournalBoardProfile> = {
  sidikov: {
    about: [
      L(
        "Akmal Sidikov — tibbiyot fanlari doktori, professor, dermatovenerolog va patologoanatom. 2021-yil apreldan Farg'ona jamoat salomatligi tibbiyot instituti rektori, O'zbekiston dermatoonkologlar, dermatologlar va dermatoskopistlar assotsiatsiyasi (ADOPDC Uzbekistan) prezidenti. Rossiya Fanlar akademiyasi Sibir bo'limining faxriy doktori, Oliy tibbiyot maktabining (Qirg'iziston) faxriy professori, Rossiya Tabiiy fanlar akademiyasining (RAEN) muxbir a'zosi.",
        'Акмал Сыдиков — доктор медицинских наук, профессор, дерматовенеролог и патологоанатом. С апреля 2021 года ректор Ферганского медицинского института общественного здоровья, президент Ассоциации дерматоонкологов, дерматологов и дерматоскопистов Узбекистана (ADOPDC Uzbekistan). Почётный доктор Сибирского отделения РАН (Россия), почётный профессор Высшей школы медицины (Киргизия), член-корреспондент РАЕН (Россия).',
        'Akmal Sydikov, MD, DSc, is a Professor, dermatovenereologist and pathologist. He has been Rector of the Fergana Medical Institute of Public Health since April 2021 and is President of the Association of Dermato-Oncologists, Dermatologists and Dermoscopists of Uzbekistan (ADOPDC Uzbekistan). He is an Honorary Doctor of the Siberian Branch of the Russian Academy of Sciences, Honorary Professor of the Higher School of Medicine (Kyrgyzstan) and Corresponding Member of the Russian Academy of Natural Sciences (RAEN).',
      ),
      L(
        "160 dan ortiq ilmiy nashr muallifi va hammuallifi. Ular orasida dermatologiya sohasidagi 10 ta ixtiro, 20 ta o'quv-uslubiy qo'llanma, federal klinik tavsiyalar, neyrotarmoq asosidagi innovatsion elektron darslik, 10 ta monografiya va shifokorlar uchun 11 ta amaliy qo'llanma bor. Tadqiqot natijalari Rossiya va Yevropaning yetakchi taqriz qilinadigan ilmiy jurnallarida chop etilgan.",
        'Автор и соавтор более 160 научных публикаций, включая 10 изобретений в области дерматологии, 20 учебно-методических пособий, федеральные клинические рекомендации, инновационный электронный учебник на основе нейросети, 10 монографий и 11 руководств для врачей. Результаты исследований опубликованы в ведущих рецензируемых научных изданиях России и Европы.',
        'He is the author and co-author of more than 160 scientific publications, including 10 inventions in dermatology, 20 teaching manuals, a federal clinical guideline, an innovative electronic textbook based on a neural network, 10 monographs and 11 practical guides for healthcare professionals. His findings have appeared in leading peer-reviewed journals in Russia and Europe.',
      ),
      L(
        "Sankt-Peterburg davlat pediatriya tibbiyot universitetini tamomlagan, dermatovenerologiya, patologik anatomiya va onkologiya bo'yicha tayyorgarlikdan o'tgan. 2020-yilda uning tashabbusi bilan Toshkent davlat stomatologiya institutida Dermatoonkopatologiya kafedrasi ochilgan va rektor etib tayinlangunga qadar u shu kafedrani boshqargan. Doktorlik dissertatsiyasi eritrodermiyaning klinik-morfologik, molekulyar-genetik va differensial-diagnostik xususiyatlariga bag'ishlangan.",
        'Окончил Санкт-Петербургский государственный педиатрический медицинский университет, прошёл подготовку по дерматовенерологии, патологической анатомии и онкологии. В 2020 году по его инициативе в Ташкентском государственном стоматологическом институте открыта кафедра дерматоонкопатологии, которой он заведовал до назначения ректором. Докторская диссертация посвящена клинико-морфологическим, молекулярно-генетическим и дифференциально-диагностическим особенностям эритродермии.',
        'He graduated from Saint Petersburg State Paediatric Medical University and trained in dermatovenereology, anatomical pathology and oncology. In 2020 a Department of Dermatooncopathology was opened on his initiative at the Tashkent State Dental Institute, and he headed it until his appointment as Rector. His doctoral thesis covers the clinical, morphological, molecular genetic and differential diagnostic features of erythroderma.',
      ),
    ],
    figures: [
      { value: '160+', label: L('ilmiy nashr', 'научных публикаций', 'scientific publications') },
      { value: '10', label: L('ixtiro', 'изобретений', 'inventions') },
      { value: '10', label: MONOGRAPHS },
      { value: '20', label: L("o'quv-uslubiy qo'llanma", 'учебно-методических пособий', 'teaching manuals') },
      { value: '11', label: L("amaliy qo'llanma", 'руководств для врачей', 'practical guides') },
    ],
    interests: [PATHOLOGY, L('Eritrodermiya', 'Эритродермия', 'Erythroderma'), AK, LYMPHOMA, L('Parapsoriaz', 'Парапсориаз', 'Parapsoriasis')],
    career: [
      step('2021–', "Farg'ona jamoat salomatligi tibbiyot instituti rektori", 'Ректор Ферганского медицинского института общественного здоровья', 'Rector, Fergana Medical Institute of Public Health'),
      step('', "O'zbekiston dermatoonkologlar, dermatologlar va dermatoskopistlar assotsiatsiyasi (ADOPDC Uzbekistan) prezidenti", 'Президент Ассоциации дерматоонкологов, дерматологов и дерматоскопистов Узбекистана (ADOPDC Uzbekistan)', 'President, Association of Dermato-Oncologists, Dermatologists and Dermoscopists of Uzbekistan (ADOPDC Uzbekistan)'),
      step('2020–2021', "O'zbekiston Sog'liqni saqlash vazirligida boshqarma boshlig'i; Toshkent davlat stomatologiya instituti Dermatoonkopatologiya kafedrasi mudiri", 'Начальник управления в Министерстве здравоохранения Узбекистана; заведующий кафедрой дерматоонкопатологии Ташкентского государственного стоматологического института', 'Head of directorate, Ministry of Health of Uzbekistan; Head of the Department of Dermatooncopathology, Tashkent State Dental Institute'),
      step('2015', "Plzen shahridagi universitet klinikasi (Chexiya): dermatopatologiya va dermatoonkologiya bo'yicha malaka oshirish", 'Университетская клиника в Пльзене (Чехия): стажировка по дерматопатологии и дерматоонкологии', 'University clinic in Plzeň (Czech Republic): training in dermatopathology and dermato-oncology'),
      step('2014', "Bonn universiteti klinikasi: dermatologiya va dermatopatologiya bo'yicha malaka oshirish", 'Клиника Боннского университета: стажировка по дерматологии и дерматопатологии', 'University of Bonn clinic: training in dermatology and dermatopathology'),
      step('2013', "Edinburg universiteti klinikasi: dermatologiya va dermatoonkologiya bo'yicha malaka oshirish", 'Клиника Эдинбургского университета: стажировка по дерматологии и дерматоонкологии', 'University of Edinburgh clinic: training in dermatology and dermato-oncology'),
    ],
    education: [
      step('', "Moskva SKOLKOVO boshqaruv maktabi: «Sog'liqni saqlashni boshqarish» dasturi", 'Московская школа управления СКОЛКОВО: программа «Управление здравоохранением»', 'Moscow School of Management SKOLKOVO: executive education in Healthcare Management'),
      step('2019', "S. M. Kirov nomidagi Harbiy-tibbiyot akademiyasida doktorlik dissertatsiyasi: eritrodermiya", 'Докторская диссертация в Военно-медицинской академии им. С. М. Кирова: эритродермия', 'Doctoral thesis at the S. M. Kirov Military Medical Academy: erythroderma'),
      step('2014–2015', "Onkologiya bo'yicha internatura, Sankt-Peterburg davlat pediatriya tibbiyot universiteti", 'Интернатура по онкологии, Санкт-Петербургский государственный педиатрический медицинский университет', 'Internship in oncology, Saint Petersburg State Paediatric Medical University'),
      step('2013', "Nomzodlik dissertatsiyasi: yirik va mayda pilakchali parapsoriazning klinik-morfologik tavsifi", 'Кандидатская диссертация: клинико-морфологическая характеристика крупнобляшечного и мелкобляшечного парапсориаза', 'Candidate thesis: clinical and morphological features of large- and small-plaque parapsoriasis'),
      step('2010–2012', "Dermatovenerologiya bo'yicha klinik ordinatura, patologik anatomiya bo'yicha internatura", 'Клиническая ординатура по дерматовенерологии, интернатура по патологической анатомии', 'Residency in dermatovenereology, internship in anatomical pathology'),
      step('2009', "Sankt-Peterburg davlat pediatriya tibbiyot universiteti (hozirgi nomi)", 'Санкт-Петербургский государственный педиатрический медицинский университет (современное название)', 'Saint Petersburg State Paediatric Medical University (current name)'),
    ],
    memberships: [
      EADV,
      L('Yevropa dermatologik tadqiqotlar jamiyati (ESDR)', 'Европейское общество дерматологических исследований (ESDR)', 'European Society for Dermatological Research (ESDR)'),
      L("Rossiya Tabiiy fanlar akademiyasi (RAEN) — muxbir a'zo", 'Российская академия естественных наук (РАЕН) — член-корреспондент', 'Russian Academy of Natural Sciences (RAEN) — Corresponding Member'),
    ],
    awards: [
      L("«Mehr-saxovat» — O'zbekiston Respublikasi Prezidentining ko'krak nishoni", 'Нагрудный знак Президента Республики Узбекистан «Меҳр-саховат» («Милосердие и щедрость»)', '"Mehr-Sakhovat" ("Mercy and Generosity") Badge of Honor of the President of the Republic of Uzbekistan'),
      L("«O'zbekiston Respublikasi mustaqilligining 30 yilligi» esdalik nishoni", 'Памятный знак «30 лет независимости Республики Узбекистан»', 'Commemorative badge "30 Years of Independence of the Republic of Uzbekistan"'),
      L("Rossiya Fanlar akademiyasi Sibir bo'limining faxriy doktori", 'Почётный доктор Сибирского отделения РАН (Россия)', 'Honorary Doctor of the Siberian Branch of the Russian Academy of Sciences'),
      L("Oliy tibbiyot maktabining faxriy professori (Qirg'iziston)", 'Почётный профессор Высшей школы медицины (Киргизия)', 'Honorary Professor of the Higher School of Medicine (Kyrgyzstan)'),
      L("2018 — yosh olimlar uchun fan va innovatsiyalar sohasidagi Rossiya Federatsiyasi Prezidenti mukofotiga nomzod", '2018 — номинант на Премию Президента Российской Федерации в области науки и инноваций для молодых учёных', '2018 — nominee, President of the Russian Federation Prize in Science and Innovation for Young Scientists'),
      L("2015 — Yevropa dermatologiya va venerologiya akademiyasining (EADV) Michael Hornstein mukofoti laureati", '2015 — лауреат премии Michael Hornstein Европейской академии дерматологии и венерологии (EADV)', '2015 — Michael Hornstein Memorial Award of the European Academy of Dermatology and Venereology (EADV)'),
      L("2014 — Sankt-Peterburg oliy o'quv yurtlari va akademik institutlarining yosh olimlari va yosh fan nomzodlari mukofoti laureati", '2014 — лауреат Премии молодым учёным и молодым кандидатам наук высших учебных заведений и академических институтов Санкт-Петербурга', '2014 — St. Petersburg Award for Young Scientists and Young Candidates of Sciences of Higher Educational and Academic Institutions'),
    ],
    publications: [
      P_LSC,
      P_STEROID,
      P_AK_HISTO,
      pub(2025, 'Clinical and epidemiological aspects of syphilitic visceropathy and the relevance of early detection of liver lesions', 'Avicenna Bulletin', '10.25005/2074-0581-2025-27-2-428-440'),
      pub(2019, 'Current possibilities of the differential diagnosis of plaque parapsoriasis and the early stages of mycosis fungoides', 'Arkhiv Patologii', '10.17116/patol2019810119'),
      pub(2016, 'Interleukin-36γ (IL-1F9) Identifies Psoriasis Among Patients with Erythroderma', 'Acta Dermato-Venereologica', '10.2340/00015555-2265'),
    ],
    papers: [7, 9, 12],
    fromMember: true,
    sources: ['https://www.fjsti.uz/leader/35/rektor', orcidUrl('0000-0002-0909-7588'), 'https://kun.uz/news/2021/04/29/fargona-jamoat-salomatligi-tibbiyot-institutiga-rektor-tayinlandi', 'https://search.rsl.ru/ru/record/01005097736'],
  },

  pyagay: {
    about: [
      L(
        "Grigoriy Pyagay — dermatovenerolog, tibbiyot fanlari doktori, 2025-yildan Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi professori. U ko'p yil amaliy shifokorlikni ilmiy ish bilan birga olib borgan: 2005–2020-yillarda Toshkent shahrining Bektemir tumanida dermatovenerolog bo'lib ishlagan.",
        'Григорий Пягай — дерматовенеролог, доктор медицинских наук, с 2025 года профессор кафедры дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета. Много лет совмещал практику с научной работой: в 2005–2020 годах был дерматовенерологом Бектемирского района Ташкента.',
        'Grigoriy Pyagay is a dermatovenereologist, Doctor of Medical Sciences, and since 2025 Professor at the Department of Dermatovenereology and Cosmetology No. 2, Tashkent State Medical University. For many years he combined practice with research, working as a dermatovenereologist in the Bektemir district of Tashkent in 2005–2020.',
      ),
      L(
        "Ilmiy ishlari aktinik keratoz, teri limfomalari, morfea va steroidli dermatitning erta tashxisi hamda immunogistokimyoviy markerlarga bag'ishlangan. U «ACTA CAMU» ilmiy jurnali tahririyatining ham a'zosi.",
        'Научные работы посвящены ранней диагностике актинического кератоза, лимфом кожи, морфеа и стероидного дерматита, а также иммуногистохимическим маркерам. Входит также в редакцию научного журнала «ACTA CAMU».',
        'His research covers early diagnosis of actinic keratosis, cutaneous lymphoma, morphea and steroid-induced dermatitis, and immunohistochemical markers. He also serves on the editorial board of the journal ACTA CAMU.',
      ),
    ],
    figures: [{ value: '130', label: L('ga yaqin ilmiy ish', 'научных работ (около)', 'scientific works (approx.)') }],
    interests: [AK, LYMPHOMA, PATHOLOGY, L('Morfea', 'Морфеа', 'Morphea'), L('Steroidli dermatit', 'Стероидный дерматит', 'Steroid-induced dermatitis')],
    career: [
      step('2025–', "Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi professori", 'Профессор кафедры дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета', 'Professor, Department of Dermatovenereology and Cosmetology No. 2, Tashkent State Medical University'),
      step('2020–2025', "Toshkent davlat stomatologiya instituti, kafedra dotsenti", 'Доцент кафедры, Ташкентский государственный стоматологический институт', 'Associate Professor, Tashkent State Dental Institute'),
      step('2005–2020', "Dermatovenerolog, Toshkent shahri Bektemir tumani", 'Дерматовенеролог, Бектемирский район Ташкента', 'Dermatovenereologist, Bektemir district, Tashkent'),
      step('2005–2008', "Ilmiy xodim, Dermatologiya va venerologiya ilmiy-tekshirish instituti", 'Научный сотрудник, НИИ дерматологии и венерологии', 'Research fellow, Research Institute of Dermatology and Venereology'),
    ],
    education: [
      step('2024', "Tibbiyot fanlari doktori (DSc) dissertatsiyasi", 'Защита докторской диссертации (DSc)', 'Doctor of Medical Sciences (DSc) thesis'),
      step('2023', "Dermatovenerologiya bo'yicha dotsent unvoni", 'Учёное звание доцента по дерматовенерологии', 'Academic title of Associate Professor in dermatovenereology'),
      step('2007', "Nomzodlik dissertatsiyasi", 'Защита кандидатской диссертации', 'Candidate of Medical Sciences thesis'),
      step('2002', "Toshkent pediatriya tibbiyot institutining Nukus filiali, imtiyozli diplom", 'Нукусский филиал Ташкентского педиатрического медицинского института, диплом с отличием', 'Nukus branch of the Tashkent Paediatric Medical Institute, diploma with honours'),
    ],
    memberships: [TASHKENT_SOC, UZ_ONCO, ISD],
    publications: [P_LSC, P_STEROID, P_AK_VIEWS, P_CD30, P_MORPHEA],
    papers: [7, 10, 12],
    sources: ['https://dcsites.tashmed.uz/dermatovenereology-cosmetology-2/kafedra-jamoasi/pyagay-grigoriy-borisovich/', orcidUrl('0000-0002-6456-6594')],
  },

  abidova: {
    about: [
      L(
        "Zura Abidova — oliy toifali dermatovenerolog, tibbiyot fanlari doktori, dermatovenerologiyada 40 yildan ortiq tajribaga ega. Akfa Medline universitet klinikasida dermatokosmetologiya bo'limini boshqaradi.",
        'Зура Абидова — дерматовенеролог высшей категории, доктор медицинских наук, более 40 лет в дерматовенерологии. Руководит отделением дерматокосметологии Университетской клиники Акфа Медлайн.',
        'Zura Abidova is a dermatovenereologist of the highest category and Doctor of Medical Sciences with more than 40 years in the specialty. She heads the dermatocosmetology department of the Akfa Medline University Clinic.',
      ),
      L(
        "Uzoq yillar Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya markazida ishlagan, dermatomikologiya bo'limini boshqargan va dermatovenerologiya bo'yicha ilmiy grantga rahbarlik qilgan. Chop etilgan ishlari oyoq kafti mikozi, psoriaz va soch to'kilishiga oid.",
        'Долгие годы работала в Республиканском специализированном центре дерматовенерологии и косметологии, заведовала отделом дерматомикологии и руководила научным грантом по дерматовенерологии. Опубликованные работы посвящены микозу стоп, псориазу и алопеции.',
        'For many years she worked at the Republican Specialized Centre of Dermatovenereology and Cosmetology, where she headed the dermatomycology department and led a research grant. Her published work covers tinea pedis, psoriasis and alopecia.',
      ),
    ],
    figures: [{ value: '40+', label: YEARS }],
    interests: [MYCOLOGY, PSORIASIS, L('Alopetsiya', 'Алопеция', 'Alopecia'), COSMETOLOGY],
    career: [
      step('', "Akfa Medline universitet klinikasi dermatokosmetologiya bo'limi rahbari", 'Руководитель отделения дерматокосметологии Университетской клиники Акфа Медлайн', 'Head of Dermatocosmetology, Akfa Medline University Clinic'),
      step('', "Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya markazi: dermatomikologiya bo'limi mudiri", 'Республиканский специализированный центр дерматовенерологии и косметологии: заведующая отделом дерматомикологии', 'Republican Specialized Centre of Dermatovenereology and Cosmetology: Head of Dermatomycology'),
    ],
    education: [
      step('2019', "Toshkent vrachlar malakasini oshirish instituti: teri kasalliklarini ambulatoriya sharoitida tashxislash va davolash kursi", 'Ташкентский институт усовершенствования врачей: курс по диагностике и фармакотерапии кожных заболеваний в амбулаторных условиях', 'Tashkent Institute of Advanced Medical Education: course on diagnosis and drug treatment of skin diseases in outpatient care'),
      step('', "Toshkent davlat tibbiyot instituti", 'Ташкентский государственный медицинский институт', 'Tashkent State Medical Institute'),
    ],
    publications: [
      P_CYCLO,
      pub(1997, 'Lamisil and griseofulvin in the treatment of tinea pedis', 'Journal of the European Academy of Dermatology and Venereology', '10.1016/s0926-9959(97)89823-6'),
      pub(1997, 'The liver monoxygenase system in patients with alopecia', 'Journal of the European Academy of Dermatology and Venereology', '10.1016/s0926-9959(97)89374-9'),
    ],
    sources: ['https://www.klinika.uz/doktor/zura-abidova-dermatovenerolog', 'https://med24.uz/doctor/abidova-zura-muratxodzhaevna', 'https://doi.org/10.1016/s0926-9959(97)89823-6'],
  },

  azizov: {
    about: [
      L(
        "Baxodir Azizov — tibbiyot fanlari doktori, professor, Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi mudiri. 2014-yildan beri kafedra boshqaradi.",
        'Баходир Азизов — доктор медицинских наук, профессор, заведующий кафедрой дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета. Руководит кафедрой с 2014 года.',
        'Bakhodir Azizov is a Doctor of Medical Sciences and Professor, Head of the Department of Dermatovenereology and Cosmetology No. 2 at Tashkent State Medical University. He has led a department since 2014.',
      ),
      L(
        "Ilmiy qiziqishlari rozatsea va akne genetikasi, bolalardagi atopik dermatit, aktinik keratozning klinik-morfologik jihatlari, teri chandiqlarini trombotsitlarga boy plazma bilan davolash va OIV bilan yashovchi bemorlar terisi mikroflorasini qamraydi.",
        'Научные интересы: генетика розацеа и акне, атопический дерматит у детей, клинико-морфологические аспекты актинического кератоза, лечение рубцов кожи плазмой, обогащённой тромбоцитами, и микрофлора кожи у пациентов с ВИЧ.',
        'His research covers the genetics of rosacea and acne, atopic dermatitis in children, clinical and morphological aspects of actinic keratosis, platelet-rich plasma for skin scars, and skin microflora in patients with HIV.',
      ),
    ],
    interests: [ACNE, ATOPIC, AK, L('Teri chandiqlari va PRP', 'Рубцы кожи и PRP-терапия', 'Skin scars and PRP'), L('OIVda teri kasalliklari', 'Кожные болезни при ВИЧ', 'Skin disease in HIV')],
    career: [
      step('2025–', "Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi mudiri", 'Заведующий кафедрой дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета', 'Head of the Department of Dermatovenereology and Cosmetology No. 2, Tashkent State Medical University'),
      step('2023–2025', "Toshkent davlat stomatologiya instituti dermatovenerologiya va kosmetologiya kafedrasi mudiri", 'Заведующий кафедрой дерматовенерологии и косметологии Ташкентского государственного стоматологического института', 'Head of Dermatovenereology and Cosmetology, Tashkent State Dental Institute'),
      step('2014–2023', "Toshkent davlat stomatologiya instituti 1-son terapevtik yo'nalishlar kafedrasi mudiri", 'Заведующий кафедрой терапевтических направлений №1 Ташкентского государственного стоматологического института', 'Head of the Department of Therapeutic Disciplines No. 1, Tashkent State Dental Institute'),
      step('2005–2014', "Toshkent tibbiyot akademiyasi teri-tanosil kasalliklari kafedrasi dotsenti", 'Доцент кафедры кожных и венерических болезней Ташкентской медицинской академии', 'Associate Professor of Skin and Venereal Diseases, Tashkent Medical Academy'),
    ],
    education: [
      step('2016', "Tibbiyot fanlari doktori dissertatsiyasi", 'Защита докторской диссертации', 'Doctor of Medical Sciences thesis'),
      step('2002', "Nomzodlik dissertatsiyasi", 'Защита кандидатской диссертации', 'Candidate of Medical Sciences thesis'),
      step('1998', "1-Toshkent davlat tibbiyot instituti teri-tanosil kasalliklari kafedrasida aspirantura", 'Аспирантура на кафедре кожных и венерических болезней 1-го Ташкентского государственного медицинского института', 'Postgraduate study, Department of Skin and Venereal Diseases, First Tashkent State Medical Institute'),
      step('1996', "Toshkent pediatriya tibbiyot instituti", 'Ташкентский педиатрический медицинский институт', 'Tashkent Paediatric Medical Institute'),
    ],
    publications: [
      pub(2026, 'Clinical monitoring of therapeutic efficacy in children with atopic dermatitis', 'Likarska sprava', '10.31640/LS-2026-4-02'),
      pub(2024, 'Analysis of genes polymorphisms of hemostatic system and folate metabolism in rosacea patients', 'Klinicheskaya Dermatologiya i Venerologiya', '10.17116/klinderma20242301194'),
      pub(2022, 'Клинико-морфологические и иммуногистохимические аспекты актинического кератоза', 'Likarska sprava', '10.31640/2706-8803-2022-(3-4)-02'),
      pub(2021, 'Opportunities of platelet rich plasma application in the treatment of skin scars', 'Archiv EuroMedica', '10.35630/2199-885X/2021/11/6.27'),
      pub(2010, 'Sensitivity of skin microflora to antibacterial medications administered to patients with different status of HIV', "Likars'ka sprava"),
    ],
    papers: [6],
    sources: ['https://dcsites.tashmed.uz/dermatovenereology-cosmetology-2/kafedra-jamoasi/azizov-baxadir-sadikovich/', orcidUrl('0000-0003-3320-7406')],
  },

  baltabaev: {
    about: [
      L(
        "Mir-Ali Baltabayev — tibbiyot fanlari doktori, professor, Qirg'iz-Rossiya Slavyan universiteti dermatovenerologiya va ftiziatriya kafedrasi mudiri, Qirg'iziston dermatovenerologlar va kosmetologlar assotsiatsiyasi vitse-prezidenti.",
        'Мир-Али Балтабаев — доктор медицинских наук, профессор, заведующий кафедрой дерматовенерологии и фтизиатрии Кыргызско-Российского Славянского университета, вице-президент Ассоциации дерматовенерологов и косметологов Кыргызстана.',
        'Mir-Ali Baltabaev is a Doctor of Medical Sciences and Professor, Head of Dermatovenereology and Phthisiology at the Kyrgyz-Russian Slavic University, and Vice-President of the Association of Dermatovenereologists and Cosmetologists of Kyrgyzstan.',
      ),
      L(
        "Universitetda 2004-yildan ishlaydi; 2005–2015-yillarda bir vaqtning o'zida ikki oliygohning dermatovenerologiya kafedralarini boshqargan. So'nggi yillardagi ishlari o'choqli alopetsiya tashxisi va unga hamroh kasalliklarga bag'ishlangan.",
        'В университете работает с 2004 года; в 2005–2015 годах одновременно руководил кафедрами дерматовенерологии двух вузов. Работы последних лет посвящены диагностике гнёздной алопеции и сопутствующим заболеваниям.',
        'He has worked at the university since 2004 and in 2005–2015 headed the dermatovenereology departments of two universities at the same time. His recent work covers the diagnosis of alopecia areata and its comorbidities.',
      ),
    ],
    figures: [{ value: '10', label: L("himoya qilgan shogird (2 fan doktori, 8 fan nomzodi)", 'защитившихся учеников (2 доктора, 8 кандидатов наук)', 'theses supervised (2 doctoral, 8 candidate)') }],
    interests: [L("O'choqli alopetsiya", 'Гнёздная алопеция', 'Alopecia areata'), L("Soch kasalliklari", 'Болезни волос', 'Hair disorders'), L('Noyob dermatozlar', 'Редкие дерматозы', 'Rare dermatoses')],
    career: [
      step('2004–', "Qirg'iz-Rossiya Slavyan universiteti, Bishkek; dermatovenerologiya va ftiziatriya kafedrasi mudiri", 'Кыргызско-Российский Славянский университет, Бишкек; заведующий кафедрой дерматовенерологии и фтизиатрии', 'Kyrgyz-Russian Slavic University, Bishkek; Head of Dermatovenereology and Phthisiology'),
      step('2005–2015', "Bir vaqtda Qirg'iziston davlat tibbiyot akademiyasidagi kafedrani ham boshqargan", 'Одновременно заведовал кафедрой в Кыргызской государственной медицинской академии', 'Also headed the department at the Kyrgyz State Medical Academy'),
    ],
    education: [
      step('', "Doktorlik dissertatsiyasi — O'zbekistonda", 'Докторская диссертация — в Узбекистане', 'Doctoral thesis in Uzbekistan'),
      step('', "Ordinatura, aspirantura va nomzodlik dissertatsiyasi — Moskvada", 'Ординатура, аспирантура и кандидатская диссертация — в Москве', 'Residency, postgraduate study and candidate thesis in Moscow'),
      step('', "Andijon davlat tibbiyot instituti", 'Андижанский государственный медицинский институт', 'Andijan State Medical Institute'),
    ],
    memberships: [L("Qirg'iziston dermatovenerologlar va kosmetologlar assotsiatsiyasi — vitse-prezident", 'Ассоциация дерматовенерологов и косметологов Кыргызстана — вице-президент', 'Association of Dermatovenereologists and Cosmetologists of Kyrgyzstan — Vice-President')],
    awards: [
      L("V. I. Blinnikov nomidagi «Ixtirochilikka qo'shgan hissasi uchun» oltin medali", 'Золотая медаль имени В. И. Блинникова «За вклад в изобретательское дело»', 'V. I. Blinnikov gold medal "For contribution to invention"'),
      L("«Sog'liqni saqlash a'lochisi»", '«Отличник здравоохранения»', 'Excellence in Healthcare badge'),
    ],
    publications: [
      pub(2025, 'Clinical case of nevoid hyperkeratosis of the nipple-areola complex', 'Russian Journal of Clinical Dermatology and Venereology', '10.17116/klinderma202524041537'),
      pub(2020, 'Comorbidity in patients with alopecia areata', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv56385'),
      pub(2016, 'Differential diagnostic criteria of alopecia areata', 'Russian Journal of Skin and Venereal Diseases', '10.18821/1560-9588-2016-19-6-359-364'),
    ],
    sources: ['https://kaktus.media/doc/425422_dermatovenerolog_polychil_zolotyu_medal_za_vklad_v_izobretatelskyu_deiatelnost._intervu.html', 'https://derm.krsu.edu.kg', 'https://doi.org/10.17816/dv56385'],
  },

  barinova: {
    about: [
      L(
        "Anna Barinova — oliy toifali dermatovenerolog, tibbiyot fanlari doktori, I. I. Mechnikov nomidagi Shimoli-G'arbiy davlat tibbiyot universiteti professori. Ilmiy ishida dermatovenerologiyani jamoat salomatligi bilan bog'laydi: teri o'smalari skriningi va ijtimoiy ahamiyatga ega infeksiyalar profilaktikasini tashkil etish.",
        'Анна Баринова — дерматовенеролог высшей категории, доктор медицинских наук, профессор СЗГМУ им. И. И. Мечникова. В научной работе соединяет дерматовенерологию с общественным здоровьем: организация скрининга новообразований кожи и профилактики социально значимых инфекций.',
        'Anna Barinova is a dermatovenereologist of the highest category, Doctor of Medical Sciences and Professor at the North-Western State Medical University named after I. I. Mechnikov. Her research links dermatovenereology with public health: organising screening for skin tumours and prevention of socially significant infections.',
      ),
      L(
        "Amaliyotda yuz terisi kasalliklari (akne, rozatsea, seboreyali dermatit), atopik dermatit, ekzema va tirnoq kasalliklari bilan shug'ullanadi. Onixomikozni davolash usuliga patent olgan.",
        'В практике занимается дерматозами лица (акне, розацеа, себорейный дерматит), атопическим дерматитом, экземой и болезнями ногтей. Автор патента на способ лечения онихомикозов.',
        'In practice she treats facial dermatoses (acne, rosacea, seborrhoeic dermatitis), atopic dermatitis, eczema and nail disease. She holds a patent for a method of treating onychomycosis.',
      ),
    ],
    figures: [
      { value: '174', label: WORKS },
      { value: '8', label: MONOGRAPHS },
      { value: '16', label: L('Xirsh indeksi', 'индекс Хирша', 'h-index') },
    ],
    interests: [L("Teri o'smalari skriningi", 'Скрининг новообразований кожи', 'Skin tumour screening'), ATOPIC, ACNE, L('Onixomikoz', 'Онихомикоз', 'Onychomycosis'), L('OIV va JYBYI profilaktikasi', 'Профилактика ВИЧ и ИППП', 'HIV and STI prevention')],
    career: [
      step('', "I. I. Mechnikov nomidagi Shimoli-G'arbiy davlat tibbiyot universiteti, jamoat salomatligi va sog'liqni saqlashni boshqarish kafedrasi professori", 'Профессор кафедры общественного здоровья и управления здравоохранением СЗГМУ им. И. И. Мечникова', 'Professor of Public Health and Healthcare Management, North-Western State Medical University named after I. I. Mechnikov'),
      step('', "Rossiya Fanlar akademiyasining Sankt-Peterburg klinik shifoxonasi, dermatovenerolog", 'Врач-дерматовенеролог, Санкт-Петербургская клиническая больница РАН', 'Dermatovenereologist, Saint Petersburg Clinical Hospital of the Russian Academy of Sciences'),
    ],
    education: [
      step('2016', "Doktorlik dissertatsiyasi: ijtimoiy ahamiyatga ega kasalliklar profilaktikasining tashkiliy modeli", 'Докторская диссертация: организационная модель профилактики социально значимых заболеваний', 'Doctoral thesis: an organisational model for preventing socially significant diseases'),
      step('2003', "Nomzodlik dissertatsiyasi: akne patogenezida vegetativ asab tizimi va immun holatning o'rni", 'Кандидатская диссертация: патогенез акне в зависимости от состояния вегетативной нервной системы и иммунного статуса', 'Candidate thesis: acne pathogenesis in relation to the autonomic nervous system and immune status'),
      step('2000', "Dermatovenerologiya bo'yicha ordinatura, Sankt-Peterburg tibbiyot oliy ta'limdan keyingi ta'lim akademiyasi", 'Ординатура по дерматовенерологии, СПб МАПО', 'Residency in dermatovenereology, Saint Petersburg Medical Academy of Postgraduate Education'),
      step('1997', "I. P. Pavlov nomidagi Sankt-Peterburg davlat tibbiyot universiteti, imtiyozli diplom", 'Санкт-Петербургский государственный медицинский университет им. акад. И. П. Павлова, диплом с отличием', 'Pavlov Saint Petersburg State Medical University, diploma with honours'),
    ],
    memberships: [EADV, L('V. M. Tarnovskiy nomidagi dermatovenerologlar ilmiy jamiyati', 'Научное общество дерматовенерологов им. В. М. Тарновского', 'V. M. Tarnovsky Scientific Society of Dermatovenereologists')],
    publications: [
      pub(2025, 'Management of older patients with atopic dermatitis', 'Russian Family Doctor', '10.17816/RFD680182'),
      P_FILAGGRIN,
      pub(2022, 'Organizational aspects of optimization of screening for skin neoplasms on the basis of the risk scale', 'Preventive and Clinical Medicine', '10.47843/2074-9120_2022_4_64'),
      pub(2022, 'Novel topical therapies of onychomycosis: an analysis of multicenter study results', 'Klinicheskaya Dermatologiya i Venerologiya', '10.17116/klinderma202221031369'),
      pub(2021, 'Necessity of organizational model improvement of skin neoplasms screening within COVID-19 pandemic restrictions', 'Preventive and Clinical Medicine', '10.47843/2074-9120_2021_3_21'),
    ],
    sources: ['https://spbkbran.ru/ru/doctors/view/387/', 'https://1med.tv/speakers/barinova-anna-nikolaevna/', orcidUrl('0000-0002-8180-9340')],
  },

  batpenova: {
    about: [
      L(
        "Gulnar Batpenova — oliy toifali dermatovenerolog va dermatokosmetolog, tibbiyot fanlari doktori, professor. 1994-yildan «Astana tibbiyot universiteti» dermatovenerologiya va dermatokosmetologiya kafedrasini boshqaradi, 2012-yildan Qozog'iston dermatovenerologlar va dermatokosmetologlar assotsiatsiyasi (KADD) prezidenti.",
        'Гульнар Батпенова — врач-дерматовенеролог и дерматокосметолог высшей категории, доктор медицинских наук, профессор. С 1994 года заведует кафедрой дерматовенерологии и дерматокосметологии Медицинского университета Астана, с 2012 года — президент Казахстанской ассоциации дерматовенерологов и дерматокосметологов (КАДД).',
        'Gulnar Batpenova is a dermatovenereologist and dermatocosmetologist of the highest category, Doctor of Medical Sciences and Professor. She has headed the Department of Dermatovenereology and Dermatocosmetology at Astana Medical University since 1994 and has been President of the Kazakhstan Association of Dermatovenereologists and Dermatocosmetologists (KADD) since 2012.',
      ),
      L(
        "Astana shahar Sog'liqni saqlash boshqarmasining bosh shtatdan tashqari dermatovenerologi. So'nggi ishlari dermatofitlar va ularning dorilarga chidamliligi, psoriaz va melanomaga bag'ishlangan; «Melanoma» (2023) va «Psoriaz» (2025) o'quv qo'llanmalari hammuallifi.",
        'Главный внештатный дерматовенеролог Управления здравоохранения г. Астаны. Последние работы посвящены дерматофитам и их устойчивости к препаратам, псориазу и меланоме; соавтор учебных пособий «Меланома» (2023) и «Псориаз» (2025).',
        'She is the chief freelance dermatovenereologist of the Astana Health Department. Her recent work covers dermatophytes and their drug resistance, psoriasis and melanoma; she co-authored the teaching guides "Melanoma" (2023) and "Psoriasis" (2025).',
      ),
    ],
    figures: [
      { value: '350+', label: WORKS },
      { value: '28', label: SUPERVISED },
      { value: '12', label: L("o'quv-uslubiy qo'llanma", 'учебно-методических пособий', 'teaching guides') },
    ],
    interests: [MYCOLOGY, PSORIASIS, L('Melanoma', 'Меланома', 'Melanoma'), ATOPIC, COSMETOLOGY],
    career: [
      step('1994–', "Astana tibbiyot universiteti dermatovenerologiya va dermatokosmetologiya kafedrasi mudiri", 'Заведующая кафедрой дерматовенерологии и дерматокосметологии Медицинского университета Астана', 'Head of Dermatovenereology and Dermatocosmetology, Astana Medical University'),
      step('2016–2021', "PhD dissertatsiyalarini himoya qilish kengashi raisi, Astana tibbiyot universiteti", 'Председатель диссертационного совета по защите PhD, Медицинский университет Астана', 'Chair of the PhD dissertation council, Astana Medical University'),
      step('1990–1994', "Selinograd davlat tibbiyot instituti: assistent, katta o'qituvchi", 'Целиноградский государственный медицинский институт: ассистент, старший преподаватель', 'Tselinograd State Medical Institute: assistant, senior lecturer'),
    ],
    education: [
      step('2005', "Tibbiyot fanlari doktori, Qozog'iston davlat tibbiyot akademiyasi", 'Доктор медицинских наук, Казахская государственная медицинская академия', 'Doctor of Medical Sciences, Kazakh State Medical Academy'),
      step('1994', "Nomzodlik dissertatsiyasi", 'Кандидатская диссертация', 'Candidate of Medical Sciences thesis'),
      step('1987–1989', "Dermatovenerologiya bo'yicha ordinatura", 'Ординатура по дерматовенерологии', 'Residency in dermatovenereology'),
      step('1982', "Selinograd davlat tibbiyot instituti, davolash fakulteti", 'Целиноградский государственный медицинский институт, лечебный факультет', 'Tselinograd State Medical Institute, Faculty of General Medicine'),
    ],
    memberships: [
      L("Qozog'iston dermatovenerologlar va dermatokosmetologlar assotsiatsiyasi (KADD) — prezident", 'Казахстанская ассоциация дерматовенерологов и дерматокосметологов (КАДД) — президент', 'Kazakhstan Association of Dermatovenereologists and Dermatocosmetologists (KADD) — President'),
      EADV,
      ISD,
      L('Xalqaro dermatoskopiya jamiyati (IDS)', 'Международное общество дерматоскопии (IDS)', 'International Dermoscopy Society (IDS)'),
      L("O'zbekiston dermatovenerologlar assotsiatsiyasi — faxriy a'zo", 'Ассоциация дерматовенерологов Узбекистана — почётный член', 'Association of Dermatovenereologists of Uzbekistan — honorary member'),
      L('MDH dermatovenerologlari muvofiqlashtiruvchi kengashi', 'Координационный совет дерматовенерологов стран СНГ', 'Coordinating Council of CIS Dermatovenereologists'),
    ],
    awards: [
      L("«Qurmet» ordeni (2023)", 'Орден «Құрмет» (2023)', 'Order of Kurmet (2023)'),
      L("«Qozog'istonda xizmat ko'rsatgan arbob» faxriy unvoni (2008)", 'Почётное звание «Қазақстанның еңбек сіңірген қайраткері» — заслуженный деятель Казахстана (2008)', 'Honoured Worker of Kazakhstan (2008)'),
      L("«Qozog'iston Respublikasi fanini rivojlantirishdagi xizmatlari uchun» nishoni (2010)", 'Знак «За заслуги в развитии науки Республики Казахстан» (2010)', 'Badge for merit in the development of science of Kazakhstan (2010)'),
      L("«Qozog'iston sog'liqni saqlash a'lochisi» nishoni (2003)", 'Знак «Отличник здравоохранения Республики Казахстан» (2003)', 'Excellence in Healthcare of Kazakhstan badge (2003)'),
    ],
    publications: [
      pub(2026, 'Dermatophyte Species Spectrum and Its Association with Clinical Forms of Dermatophytosis in Astana, Kazakhstan', 'Pathogens', '10.3390/pathogens15111140'),
      pub(2026, 'Sensitivity of Dermatophytes to Terbinafine: World Experience and Recent Findings from Kazakhstan', 'Antibiotics', '10.3390/antibiotics15030266'),
      pub(2025, 'Mycological Profile and Associated Factors Among Patients with Dermatophytosis in Astana, Kazakhstan', 'Journal of Fungi', '10.3390/jof11010065'),
      pub(2020, 'Biological Sex and IgE Sensitization Influence Severity of Depression and Cortisol Levels in Atopic Dermatitis', 'Dermatology', '10.1159/000504388'),
      pub(2019, 'Features of microbiota in psoriatic disease: from skin and gut perspectives (review)', 'Georgian Medical News'),
    ],
    sources: ['https://amu.edu.kz/ru/departments/195/', orcidUrl('0000-0001-6079-2044')],
  },

  vaisov: {
    about: [
      L(
        "Adxamjon Vaisov — tibbiyot fanlari doktori, professor, O'zbekistonda vitiligo bo'yicha ilmiy yo'nalishning yetakchi olimlaridan. Toshkent davlat tibbiyot universiteti 1-son dermatovenerologiya va kosmetologiya kafedrasi professori.",
        'Адхамжон Ваисов — доктор медицинских наук, профессор, один из ведущих исследователей витилиго в Узбекистане. Профессор кафедры дерматовенерологии и косметологии №1 Ташкентского государственного медицинского университета.',
        'Adkhamjon Vaisov is a Doctor of Medical Sciences and Professor, one of the leading vitiligo researchers in Uzbekistan. He is a professor at the Department of Dermatovenereology and Cosmetology No. 1, Tashkent State Medical University.',
      ),
      L(
        "Uning rahbarligida 1992–1995-yillarda «Vitiligo» milliy markazi tashkil etilgan. 1995–1999-yillarda Sog'liqni saqlash vazirligining Dermatologiya va venerologiya institutini boshqargan, 2009-yilda Toshkent tibbiyot akademiyasida lazer va fotodinamik terapiya laboratoriyasiga asos solgan.",
        'Под его руководством в 1992–1995 годах организован национальный центр «Витилиго». В 1995–1999 годах он возглавлял Институт дерматологии и венерологии Минздрава, в 2009 году основал при Ташкентской медицинской академии лабораторию лазерной и фотодинамической терапии.',
        'The national Vitiligo Centre was set up under his direction in 1992–1995. He led the Institute of Dermatology and Venereology of the Ministry of Health in 1995–1999 and founded a laser and photodynamic therapy laboratory at the Tashkent Medical Academy in 2009.',
      ),
    ],
    interests: [VITILIGO, L('Lazer va fotodinamik terapiya', 'Лазерная и фотодинамическая терапия', 'Laser and photodynamic therapy'), L('Teri leyshmaniozi', 'Кожный лейшманиоз', 'Cutaneous leishmaniasis'), L('Teri sili', 'Туберкулёз кожи', 'Skin tuberculosis'), PSORIASIS],
    career: [
      step('2006–2012', "Toshkent tibbiyot akademiyasi teri va tanosil kasalliklari kafedrasi mudiri", 'Заведующий кафедрой кожных и венерических болезней Ташкентской медицинской академии', 'Head of Skin and Venereal Diseases, Tashkent Medical Academy'),
      step('1995–1999', "Sog'liqni saqlash vazirligi Dermatologiya va venerologiya instituti direktori", 'Директор Института дерматологии и венерологии Министерства здравоохранения', 'Director, Institute of Dermatology and Venereology, Ministry of Health'),
      step('1992–1995', "«Vitiligo» milliy markazini tashkil etish; 1-Toshkent davlat tibbiyot institutida ixtisoslashgan kengash raisi", 'Организация национального центра «Витилиго»; председатель специализированного совета 1-го ТашГосМИ', 'Set up the national Vitiligo Centre; chair of the specialised dissertation council, First Tashkent State Medical Institute'),
      step('1991', "Toshkent davlat tibbiyot institutida kafedra mudiri", 'Заведующий кафедрой Ташкентского государственного медицинского института', 'Head of department, Tashkent State Medical Institute'),
    ],
    education: [
      step('1989', "Doktorlik dissertatsiyasi: vitiligo patogenezida gormonal buzilishlar va issiq iqlimda fotokimyoterapiya usuli", 'Докторская диссертация: роль гормональных нарушений в патогенезе витилиго и метод фотохимиотерапии в условиях жаркого климата', 'Doctoral thesis: hormonal imbalance in the pathogenesis of vitiligo and photochemotherapy in a hot climate'),
      step('1978', "Nomzodlik dissertatsiyasi: teri leyshmaniozini davolash, Moskva", 'Кандидатская диссертация: лечение кожного лейшманиоза, Москва', 'Candidate thesis: treatment of cutaneous leishmaniasis, Moscow'),
    ],
    memberships: [
      EADV,
      L("Nyu-York Fanlar akademiyasi (1996-yildan)", 'Нью-Йоркская академия наук (с 1996 года)', 'New York Academy of Sciences (since 1996)'),
      L("Rossiya Tibbiyot-texnika fanlari akademiyasi akademigi (2006)", 'Академик Академии медико-технических наук России (2006)', 'Academician, Academy of Medical and Technical Sciences of Russia (2006)'),
      L("«Dermatovenerologiya va reproduktiv salomatlik yangiliklari» jurnali — bosh muharrir (2003-yildan)", 'Журнал «Новости дерматовенерологии и репродуктивного здоровья» — главный редактор (с 2003 года)', 'Journal "News of Dermatovenereology and Reproductive Health" — Editor-in-Chief (since 2003)'),
    ],
    publications: [
      pub(2025, 'Modern Features of Epidemiology, Diagnosis and Clinical Course of Skin Tuberculosis', 'Dermatovenereology. Cosmetology', '10.34883/pi.2025.11.3.019'),
      P_CYCLO,
      pub(1997, 'Role of copper in the pathogenesis of vitiligo', 'Journal of the European Academy of Dermatology and Venereology', '10.1016/s0926-9959(97)89431-7'),
      pub(1996, 'Test program of morphometric and stereometric investigations of malignant skin lymphomas', 'Melanoma Research', '10.1097/00008390-199609001-00180'),
    ],
    sources: ['https://dermatology.tma.uz/about-us/people/vaisov-adham', 'https://dermatology.tma.uz/uz/article/2592', 'https://doi.org/10.34883/pi.2025.11.3.019'],
  },

  zaslavsky: {
    about: [
      L(
        "Denis Zaslavskiy — bolalar dermatologiyasi bo'yicha yetakchi mutaxassislardan, tibbiyot fanlari doktori, professor. 2025-yilda Sankt-Peterburg davlat pediatriya tibbiyot universiteti bolalar dermatovenerologiyasi kafedrasi mudiri etib saylangan. Rossiya Sog'liqni saqlash vazirligining Shimoli-G'arbiy federal okrugdagi bosh dermatovenerologi va kosmetologi.",
        'Денис Заславский — один из ведущих детских дерматологов, доктор медицинских наук, профессор. В 2025 году избран заведующим кафедрой детской дерматовенерологии Санкт-Петербургского государственного педиатрического медицинского университета. Главный специалист по дерматовенерологии и косметологии Минздрава России в Северо-Западном федеральном округе.',
        'Denis Zaslavsky is a leading paediatric dermatologist, Doctor of Medical Sciences and Professor. In 2025 he was elected Head of Paediatric Dermatovenereology at Saint Petersburg State Paediatric Medical University. He is the chief specialist in dermatovenereology and cosmetology of the Russian Ministry of Health for the North-Western Federal District.',
      ),
      L(
        "Uning ilmiy maktabi klinik dermatologiyaning alohida yo'nalishi — dermatoonkopatologiyani rivojlantiradi; shu mavzuda rus va ingliz tillarida qo'llanma chiqarilgan. Tadqiqotlari bolalar terisi fiziologiyasi, eritrodermiya patogenezi va bazal hujayrali rak tashxisiga qaratilgan.",
        'Его научная школа развивает отдельное направление клинической дерматологии — дерматоонкопатологию; по этой теме издано руководство на русском и английском языках. Исследования посвящены физиологии кожи у детей, патогенезу эритродермии и диагностике базальноклеточного рака.',
        'His research school develops dermatooncopathology as a distinct field of clinical dermatology and has published a guide on it in Russian and English. His research focuses on the physiology of children’s skin, the pathogenesis of erythroderma and the diagnosis of basal cell carcinoma.',
      ),
    ],
    figures: [
      { value: '550+', label: L('nashr', 'публикаций', 'publications') },
      { value: '31', label: L("darslik va qo'llanma", 'учебник и пособие', 'textbooks and guides') },
      { value: '14', label: SUPERVISED },
    ],
    interests: [PAEDIATRIC, ATOPIC, L('Eritrodermiya', 'Эритродермия', 'Erythroderma'), LYMPHOMA, PSORIASIS, L('Bazal hujayrali rak', 'Базальноклеточный рак', 'Basal cell carcinoma')],
    career: [
      step('2025–', "Bolalar dermatovenerologiyasi kafedrasi mudiri, Sankt-Peterburg davlat pediatriya tibbiyot universiteti", 'Заведующий кафедрой детской дерматовенерологии, Санкт-Петербургский государственный педиатрический медицинский университет', 'Head of Paediatric Dermatovenereology, Saint Petersburg State Paediatric Medical University'),
      step('2009–2025', "Dermatovenerologiya kafedrasi professori", 'Профессор кафедры дерматовенерологии', 'Professor of Dermatovenereology'),
      step('2002–2009', "Dermatovenerologiya kafedrasi dotsenti", 'Доцент кафедры дерматовенерологии', 'Associate Professor of Dermatovenereology'),
    ],
    education: [
      step('2008', "Doktorlik dissertatsiyasi, S. M. Kirov nomidagi Harbiy-tibbiyot akademiyasi", 'Докторская диссертация, Военно-медицинская академия им. С. М. Кирова', 'Doctoral thesis, S. M. Kirov Military Medical Academy'),
      step('1999', "Nomzodlik dissertatsiyasi: bolalardagi teri kasalliklari va ixtisoslashgan dermatologik xizmat", 'Кандидатская диссертация: заболевания кожи у детей и специализированная дерматологическая служба', 'Candidate thesis: skin diseases in children and specialised dermatology services'),
      step('1997', "Dermatovenerologiya bo'yicha klinik ordinatura", 'Клиническая ординатура по дерматовенерологии', 'Residency in dermatovenereology'),
      step('1995', "Sankt-Peterburg pediatriya tibbiyot instituti, imtiyozli diplom", 'Санкт-Петербургский (Ленинградский) педиатрический медицинский институт, диплом с отличием', 'Saint Petersburg (Leningrad) Paediatric Medical Institute, diploma with honours'),
    ],
    memberships: [
      L("EADV — Rossiyadan boshqaruv kengashi a'zosi", 'EADV — член совета от России', 'EADV — Board member from Russia'),
      L("Fransiya dermatologiya jamiyati — faxriy a'zo", 'Французское общество дерматологии — почётный член', 'French Society of Dermatology — honorary member'),
      L("O'zbekiston, Belarus, Qozog'iston va Armaniston dermatovenerologlar jamiyatlari — faxriy a'zo", 'Общества дерматовенерологов Узбекистана, Беларуси, Казахстана и Армении — почётный член', 'Societies of Dermatovenereologists of Uzbekistan, Belarus, Kazakhstan and Armenia — honorary member'),
      L("Boltiqbo'yi dermatovenerologlar assotsiatsiyasi (BADV) — faxriy a'zo", 'Балтийская ассоциация дерматовенерологов (BADV) — почётный член', 'Baltic Association of Dermatovenereologists (BADV) — honorary member'),
    ],
    awards: [L("Rossiya Federatsiyasida xizmat ko'rsatgan shifokor (2022)", 'Заслуженный врач Российской Федерации (2022)', 'Honoured Doctor of the Russian Federation (2022)')],
    publications: [
      pub(2026, 'Efficacy and Safety of Netakimab in Children and Adolescents with Moderate-to-Severe Plaque Psoriasis', 'Current Pediatrics', '10.15690/vsp.v25i3.3056'),
      pub(2026, 'On the evolution of the nosological concept of Devergie disease', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv702647'),
      pub(2025, 'Dermatoscopic methods for diagnosing radiation-induced skin reactions in patients with primary cutaneous lymphomas undergoing total skin electron beam therapy', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv678173'),
      pub(2024, 'Lymphomatoid papulosis. Case in pediatric dermatological clinical practice', 'Vestnik Dermatologii i Venerologii', '10.25208/vdv16752'),
      pub(2021, 'The clinical course of cutaneous mastocytosis in a prospective group of 163 children according to electronic parent survey', 'Russian Journal of Pediatric Hematology and Oncology', '10.21682/2311-1267-2021-8-2-13-25'),
    ],
    sources: [orcidUrl('0000-0001-5936-6232'), 'https://ru.wikipedia.org/wiki/Заславский,_Денис_Владимирович'],
  },

  ibragimova: {
    about: [
      L(
        "Nargiza Ibragimova — dermatovenerolog, tibbiyot fanlari nomzodi, Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi dotsenti. Abu Ali ibn Sino nomidagi davlat stipendiyasi sohibi.",
        'Наргиза Ибрагимова — дерматовенеролог, кандидат медицинских наук, доцент кафедры дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета. Обладатель государственной стипендии имени Абу Али ибн Сино.',
        'Nargiza Ibragimova is a dermatovenereologist, PhD, and Associate Professor at the Department of Dermatovenereology and Cosmetology No. 2, Tashkent State Medical University. She held the Abu Ali ibn Sina state scholarship.',
      ),
      L(
        "Dissertatsiyasi hamroh kasalliklar fonida teri qichishishining klinik-patogenetik xususiyatlari va davolanishiga bag'ishlangan. Keyingi ishlarida likenoid dori reaksiyasi va morfeaning yangi tashxis usullari, atopik dermatit genetikasi va teri limfomalari o'rganilgan.",
        'Диссертация посвящена клинико-патогенетическим особенностям и лечению кожного зуда на фоне сопутствующих заболеваний. В последующих работах изучены новые способы диагностики лихеноидной лекарственной реакции и морфеа, генетика атопического дерматита и лимфомы кожи.',
        'Her thesis covers the clinical and pathogenetic features and treatment of itch in patients with comorbidities. Later papers study new diagnostic tests for lichenoid drug eruption and morphea, the genetics of atopic dermatitis and cutaneous lymphoma.',
      ),
    ],
    figures: [{ value: '150+', label: WORKS }],
    interests: [L('Teri qichishishi', 'Кожный зуд', 'Itch'), ATOPIC, LYMPHOMA, L('Dori reaksiyalari', 'Лекарственные реакции кожи', 'Drug eruptions'), L('Morfea', 'Морфеа', 'Morphea')],
    career: [
      step('2025–', "Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi dotsenti", 'Доцент кафедры дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета', 'Associate Professor, Department of Dermatovenereology and Cosmetology No. 2, Tashkent State Medical University'),
    ],
    education: [
      step('2022', "Dotsent ilmiy unvoni", 'Учёное звание доцента', 'Academic title of Associate Professor'),
      step('2018', "Nomzodlik dissertatsiyasi: komorbid patologiyalarda teri qichishishi", 'Кандидатская диссертация: кожный зуд при коморбидной патологии', 'PhD thesis: itch in comorbid conditions'),
      step('2006', "Dermatovenerologiya magistraturasi, Toshkent tibbiyot akademiyasi, imtiyozli diplom", 'Магистратура по дерматовенерологии, Ташкентская медицинская академия, диплом с отличием', "Master's degree in dermatovenereology, Tashkent Medical Academy, with honours"),
      step('2003', "1-Toshkent davlat tibbiyot instituti, imtiyozli diplom", '1-й Ташкентский государственный медицинский институт, диплом с отличием', 'First Tashkent State Medical Institute, diploma with honours'),
    ],
    memberships: [TASHKENT_SOC, UZ_ONCO, ISD, EADV],
    awards: [L("Abu Ali ibn Sino nomidagi davlat stipendiyasi", 'Государственная стипендия имени Абу Али ибн Сино', 'Abu Ali ibn Sina state scholarship')],
    publications: [P_IL2, P_CD30, P_MORPHEA, pub(2020, 'The new differential diagnostic test for the lichenoid drug eruption', 'Dermatologic Therapy', '10.1111/dth.13784')],
    papers: [4, 8, 12],
    sources: ['https://dcsites.tashmed.uz/dermatovenereology-cosmetology-2/kafedra-jamoasi/ibragimova-nargiza-sayfutdinovna/', orcidUrl('0000-0002-9715-9901')],
  },

  inoyatov: {
    about: [
      L(
        "Avaz Inoyatov — oliy toifali dermatovenerolog, mikolog va fizioterapevt, tibbiyot fanlari doktori. Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya markazi direktorining davolash ishlari bo'yicha o'rinbosari, bosh shifokor.",
        'Аваз Иноятов — дерматовенеролог, миколог и физиотерапевт высшей категории, доктор медицинских наук. Заместитель директора по лечебной работе, главный врач Республиканского специализированного центра дерматовенерологии и косметологии.',
        'Avaz Inoyatov is a dermatovenereologist, mycologist and physiotherapist of the highest category, Doctor of Medical Sciences. He is Deputy Director for Clinical Work and Chief Physician of the Republican Specialized Centre of Dermatovenereology and Cosmetology.',
      ),
      L(
        "Vitiligo va psoriazni davolashning yangi usullari, lazer dermatologiyasi hamda apparat va inyeksion kosmetologiya bilan shug'ullanadi. Sog'liqni saqlash vazirligi dermatovenerologiya xizmatining bosh mutaxassisi, «Dermatovenerologiya va estetik tibbiyot» jurnali tahririyati a'zosi.",
        'Занимается новыми методами лечения витилиго и псориаза, лазерной дерматологией, аппаратной и инъекционной косметологией. Главный специалист дерматовенерологической службы Министерства здравоохранения, член редколлегии журнала «Дерматовенерология и эстетическая медицина».',
        'He works on new treatments for vitiligo and psoriasis, laser dermatology, and device-based and injectable cosmetology. He is the chief specialist of the dermatovenereology service of the Ministry of Health and an editorial board member of the journal "Dermatovenereology and Aesthetic Medicine".',
      ),
    ],
    figures: [
      { value: '100+', label: WORKS },
      { value: '3', label: MONOGRAPHS },
      { value: '28', label: YEARS },
    ],
    interests: [VITILIGO, PSORIASIS, L('Lazer dermatologiyasi', 'Лазерная дерматология', 'Laser dermatology'), MYCOLOGY, COSMETOLOGY],
    career: [
      step('', "Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya markazi: direktorning davolash ishlari bo'yicha o'rinbosari, bosh shifokor", 'Республиканский специализированный центр дерматовенерологии и косметологии: заместитель директора по лечебной работе, главный врач', 'Republican Specialized Centre of Dermatovenereology and Cosmetology: Deputy Director for Clinical Work, Chief Physician'),
    ],
    education: [
      step('1997–1999', "Dermatovenerologiya bo'yicha klinik ordinatura, Dermatologiya va venerologiya ilmiy-tekshirish instituti", 'Клиническая ординатура по дерматовенерологии, НИИ дерматологии и венерологии', 'Residency in dermatovenereology, Research Institute of Dermatology and Venereology'),
      step('1997', "2-Toshkent davlat tibbiyot instituti", '2-й Ташкентский государственный медицинский институт', 'Second Tashkent State Medical Institute'),
    ],
    memberships: [
      L("O'zbekiston dermatovenerologlar assotsiatsiyasi — prezident o'rinbosari", 'Ассоциация дерматовенерологов Узбекистана — заместитель президента', 'Association of Dermatovenereologists of Uzbekistan — Deputy President'),
      EADV,
      ISD,
    ],
    publications: [pub(2026, 'Modern approaches to the treatment of stable non-segmental vitiligo: the role of fluorouracil in combination therapy', 'Central Asian Dermatology', '10.67620/dermajournal.1730047')],
    sources: ['https://dermatology.uz/ru/Vrachi/inoyatov-avaz-shavkatovich/', 'https://dermatology.uz/ru/rukovodstvo-czentra/', 'https://doi.org/10.67620/dermajournal.1730047'],
  },

  lukyanov: {
    about: [
      L(
        "Aleksandr Lukyanov — belaruslik dermatovenerolog, kosmetolog va onkolog, tibbiyot fanlari doktori, professor. «Dermatovenerologiya. Kosmetologiya» jurnali bosh muharriri, 2009-yildan Belarus Sog'liqni saqlash vazirligining bosh shtatdan tashqari dermatovenerologi.",
        'Александр Лукьянов — белорусский дерматовенеролог, косметолог и онколог, доктор медицинских наук, профессор. Главный редактор журнала «Дерматовенерология. Косметология», с 2009 года главный внештатный дерматовенеролог Министерства здравоохранения Республики Беларусь.',
        'Aleksandr Lukyanov is a Belarusian dermatovenereologist, cosmetologist and oncologist, Doctor of Medical Sciences and Professor. He is Editor-in-Chief of the journal "Dermatovenereology. Cosmetology" and since 2009 the chief freelance dermatovenereologist of the Ministry of Health of Belarus.',
      ),
      L(
        "Ilmiy ishlari neyrosifilis, autoimmun teri kasalliklari, diskeratozlar, yog' bezlari kasalliklari va terining yoshga bog'liq o'zgarishlarini inyeksion tuzatishga bag'ishlangan. Psoriaz, atopik dermatit va neyrosifilis bo'yicha kitoblar muallifi.",
        'Научные работы посвящены нейросифилису, аутоиммунным болезням кожи, дискератозам, заболеваниям сальных желёз и инъекционной коррекции возрастных изменений кожи. Автор книг о псориазе, атопическом дерматите и нейросифилисе.',
        'His research covers neurosyphilis, autoimmune skin disease, dyskeratoses, sebaceous gland disorders and injectable correction of skin ageing. He has written books on psoriasis, atopic dermatitis and neurosyphilis.',
      ),
    ],
    figures: [
      { value: '150+', label: WORKS },
      { value: '3', label: MONOGRAPHS },
      { value: '12', label: L("o'quv-uslubiy qo'llanma", 'учебно-методических пособий', 'teaching guides') },
    ],
    interests: [SYPHILIS, L('Autoimmun dermatozlar', 'Аутоиммунные дерматозы', 'Autoimmune dermatoses'), PSORIASIS, ATOPIC, COSMETOLOGY],
    career: [
      step('2017–', "N. N. Aleksandrov nomidagi Onkologiya va tibbiy radiologiya markazi: rekonstruktiv jarrohlik va onkomammologiya laboratoriyasi bosh ilmiy xodimi", 'РНПЦ онкологии и медицинской радиологии им. Н. Н. Александрова: главный научный сотрудник лаборатории реконструктивной хирургии и онкомаммологии', 'N. N. Alexandrov National Cancer Centre: Chief Researcher, Laboratory of Reconstructive Surgery and Breast Oncology'),
      step('2012–2017', "Belarus davlat tibbiyot universiteti teri va tanosil kasalliklari kafedrasi mudiri", 'Заведующий кафедрой кожных и венерических болезней Белорусского государственного медицинского университета', 'Head of Skin and Venereal Diseases, Belarusian State Medical University'),
      step('1997–2012', "Shu kafedrada o'qituvchilik va ilmiy ish", 'Преподавательская и научная работа на той же кафедре', 'Teaching and research at the same department'),
    ],
    education: [
      step('2009', "Doktorlik dissertatsiyasi: Belarusda neyrosifilis klinikasi, tashxisi, davolash va reabilitatsiyasi", 'Докторская диссертация: клиника, диагностика, лечение и реабилитация больных нейросифилисом в Республике Беларусь', 'Doctoral thesis: clinical features, diagnosis, treatment and rehabilitation of neurosyphilis in Belarus'),
      step('2000', "Nomzodlik dissertatsiyasi: neyrosifilis va serorezistent sifilis", 'Кандидатская диссертация: нейросифилис и серорезистентный сифилис', 'Candidate thesis: neurosyphilis and serofast syphilis'),
      step('1997', "Klinik ordinatura", 'Клиническая ординатура', 'Residency'),
      step('1995', "Minsk davlat tibbiyot instituti, davolash ishi", 'Минский государственный медицинский институт, лечебное дело', 'Minsk State Medical Institute, General Medicine'),
    ],
    memberships: [
      EADV,
      L("Belarus dermatovenerologlar va kosmetologlar jamoat birlashmasi — rais o'rinbosari", 'Белорусская общественная организация дерматовенерологов и косметологов — заместитель председателя', 'Belarusian Association of Dermatovenereologists and Cosmetologists — Deputy Chair'),
    ],
    publications: [
      pub(2011, 'Псориаз: объективизация выбора рациональной терапии', 'Минск: ДокторДизайн, 191 с.'),
      pub(2011, 'Атопический дерматит: лечебная тактика с позиций доказательной медицины', 'Минск: В.И.З.А. Групп, 82 с.'),
      pub(2009, 'Нейросифилис: современные аспекты клиники, диагностики, терапии', 'Минск: Парадокс, 391 с.'),
    ],
    sources: ['https://nashi-lyudi.by/person/lukyanov-aleksandr-mihajlovich/', 'https://bioconcept.ru/about/authors-speakers/lukyanov-aleksandr-mikhaylovich/', 'https://medianorma.by/ru/lectors/lukyanov-aleksandr-mihajlovich'],
  },

  mavlyanova: {
    about: [
      L(
        "Shaxnoza Mavlyanova — oliy toifali dermatovenerolog, tibbiyot fanlari doktori, professor. 2000-yildan Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya markazining dermatologiya bo'limini boshqargan, hozir dermatozlar muammolarini o'rganish ilmiy laboratoriyasi mudiri.",
        'Шахноза Мавлянова — дерматовенеролог высшей категории, доктор медицинских наук, профессор. С 2000 года руководила отделом дерматологии Республиканского специализированного центра дерматовенерологии и косметологии, сейчас заведует научной лабораторией по изучению проблем дерматозов.',
        'Shakhnoza Mavlyanova is a dermatovenereologist of the highest category, Doctor of Medical Sciences and Professor. From 2000 she led the dermatology department of the Republican Specialized Centre of Dermatovenereology and Cosmetology and now heads its research laboratory of dermatoses.',
      ),
      L(
        "Allergik teri kasalliklari, vitiligo, psoriaz va pufakli dermatozlarni o'rganadi. 2022-yildan Oliy attestatsiya komissiyasining terapevtik fanlar bo'yicha ekspert kengashi raisi. Kremniyli suv bilan balneoterapiya va kremniy shimdirilgan davolovchi kiyimga oid tadqiqotlar hammuallifi.",
        'Изучает аллергические болезни кожи, витилиго, псориаз и пузырные дерматозы. С 2022 года — председатель экспертного совета ВАК по терапевтическим наукам. Соавтор исследований бальнеотерапии кремниевой водой и лечебного белья с кремниевой пропиткой.',
        'She studies allergic skin disease, vitiligo, psoriasis and blistering disorders. Since 2022 she has chaired the expert council on therapeutic sciences of the Higher Attestation Commission. She has co-authored research on silicon-water balneotherapy and silicon-impregnated therapeutic garments.',
      ),
    ],
    figures: [
      { value: '280+', label: WORKS },
      { value: '10', label: MONOGRAPHS },
      { value: '13', label: L('ixtiro', 'изобретений', 'inventions') },
      { value: '40', label: YEARS },
    ],
    interests: [ATOPIC, PSORIASIS, L('Pemfigus va pufakli dermatozlar', 'Пузырчатка и буллёзные дерматозы', 'Pemphigus and blistering disorders'), VITILIGO, L('Teri immunologiyasi', 'Иммунология кожи', 'Skin immunology')],
    career: [
      step('2022–', "Oliy attestatsiya komissiyasi terapevtik fanlar ekspert kengashi raisi", 'Председатель экспертного совета ВАК по терапевтическим наукам', 'Chair of the expert council on therapeutic sciences, Higher Attestation Commission'),
      step('2000–', "Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya markazi: dermatologiya bo'limi va ilmiy laboratoriya rahbari", 'Республиканский специализированный центр дерматовенерологии и косметологии: руководитель отдела дерматологии и научной лаборатории', 'Republican Specialized Centre of Dermatovenereology and Cosmetology: Head of Dermatology and the research laboratory'),
      step('1990', "Mikologiya bo'limida kichik ilmiy xodim", 'Младший научный сотрудник отделения микологии', 'Junior researcher, mycology department'),
      step('1986–1988', "Dermatovenerologiya ilmiy-tekshirish instituti, vrach-intern", 'Врач-интерн, НИИ дерматовенерологии', 'Intern, Research Institute of Dermatovenereology'),
    ],
    education: [
      step('2004', "Doktorlik dissertatsiyasi", 'Защита докторской диссертации', 'Doctor of Medical Sciences thesis'),
      step('1994', "Nomzodlik dissertatsiyasi: rang-barang temiratkining klinik-immunologik tavsifi", 'Кандидатская диссертация: клинико-иммунологическая характеристика разноцветного лишая', 'Candidate thesis: clinical and immunological features of pityriasis versicolor'),
      step('1986', "Toshkent davlat tibbiyot instituti", 'Ташкентский государственный медицинский институт', 'Tashkent State Medical Institute'),
    ],
    memberships: [EADV, L("«Dermatovenerologiya va estetik tibbiyot» jurnali — tahririyat a'zosi", 'Журнал «Дерматовенерология и эстетическая медицина» — член редколлегии', 'Journal "Dermatovenereology and Aesthetic Medicine" — editorial board member')],
    awards: [
      L("«Sog'liqni saqlash a'lochisi» ko'krak nishoni (2017)", 'Знак «Отличник здравоохранения» (2017)', 'Excellence in Healthcare badge (2017)'),
      L("Sog'liqni saqlash vazirining «A'lo ishi uchun» diplomi (2012)", 'Диплом министра здравоохранения «За отличную работу» (2012)', 'Minister of Health diploma "For excellent work" (2012)'),
    ],
    publications: [
      pub(2026, "Hoffmann's recalcitrant folliculitis: current approaches to diagnosis and treatment", 'Terapevt (General Physician)', '10.33920/MED-12-2609-05'),
      P_WATER,
      pub(2026, 'C-reactive protein and antimicrobial peptide LL-37 in patients with psoriasis', 'Terapevt (General Physician)', '10.33920/MED-12-2603-03'),
      pub(2023, 'Clinical and biochemical characteristics of endogenous intoxication in patients with acantholytic pemphigus', 'Terapevt (General Physician)', '10.33920/MED-12-2308-03'),
      pub(2022, 'Clinical characteristics of atopic dermatitis in children in the hot climate of Uzbekistan', 'Juvenis Scientia', '10.32415/jscientia_2022_8_3_22-30'),
    ],
    papers: [2],
    sources: ['https://dermatology.uz/ru/Vrachi/mavlyanova-shahnoza-zakirovna/', orcidUrl('0000-0003-2256-5283')],
  },

  mukhamedov: {
    about: [
      L(
        "Baxrambek Muxamedov — oliy toifali dermatovenerolog, tibbiyot fanlari doktori, Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi dotsenti. 1993-yildan dermatovenerologiyada; Respublika teri-tanosil klinik shifoxonasida statsionar bo'lim mudiri va bosh shifokor o'rinbosari bo'lib ishlagan.",
        'Бахрамбек Мухамедов — дерматовенеролог высшей категории, доктор медицинских наук, доцент кафедры дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета. В дерматовенерологии с 1993 года; заведовал стационарным отделением и был заместителем главного врача Республиканской кожно-венерологической клинической больницы.',
        'Bakhrambek Mukhamedov is a dermatovenereologist of the highest category, Doctor of Medical Sciences and Associate Professor at the Department of Dermatovenereology and Cosmetology No. 2, Tashkent State Medical University. In the specialty since 1993, he has headed the inpatient department and been Deputy Chief Physician of the Republican Clinical Hospital of Skin and Venereal Diseases.',
      ),
      L(
        "2025-yilda surunkali virusli B va C gepatitlarida teridagi o'zgarishlar epidemiologiyasi, klinikasi va profilaktikasi bo'yicha doktorlik dissertatsiyasini himoya qilgan. Jurnalning №2 sonida 6 ta maqola hammuallifi.",
        'В 2025 году защитил докторскую диссертацию об эпидемиологии, клинике и профилактике поражений кожи при хронических вирусных гепатитах B и C. В выпуске №2 журнала — соавтор 6 статей.',
        'In 2025 he defended a doctoral thesis on the epidemiology, clinical features and prevention of skin disease in chronic viral hepatitis B and C. He co-authored six papers in issue No. 2 of the journal.',
      ),
    ],
    figures: [{ value: '30+', label: YEARS }],
    interests: [L('Virusli gepatitlarda teri kasalliklari', 'Поражения кожи при вирусных гепатитах', 'Skin disease in viral hepatitis'), ATOPIC, ACNE, LYMPHOMA, SYPHILIS, L('Noyob dermatozlar', 'Редкие дерматозы', 'Rare dermatoses')],
    career: [
      step('2025–', "Toshkent davlat tibbiyot universiteti 2-son dermatovenerologiya va kosmetologiya kafedrasi dotsenti", 'Доцент кафедры дерматовенерологии и косметологии №2 Ташкентского государственного медицинского университета', 'Associate Professor, Department of Dermatovenereology and Cosmetology No. 2, Tashkent State Medical University'),
      step('2020–2025', "Toshkent davlat stomatologiya instituti terapevtik yo'nalishdagi fanlar №4 kafedrasi: dotsent, 2021-yildan mudir", 'Кафедра терапевтических дисциплин №4 Ташкентского государственного стоматологического института: доцент, с 2021 года заведующий', 'Department of Therapeutic Disciplines No. 4, Tashkent State Dental Institute: Associate Professor, Head from 2021'),
      step('2013–2021', "Respublika teri-tanosil klinik shifoxonasi: statsionar bo'lim mudiri, 2017-yildan davolash ishlari bo'yicha bosh shifokor o'rinbosari", 'Республиканская кожно-венерологическая клиническая больница: заведующий стационарным отделением, с 2017 года заместитель главного врача по лечебной работе', 'Republican Clinical Hospital of Skin and Venereal Diseases: Head of the inpatient department, Deputy Chief Physician for clinical work from 2017'),
      step('1995–2006', "2- va 1-Toshkent davlat tibbiyot institutlari teri va tanosil kasalliklari kafedralari: assistent, 2002-yildan dotsent", 'Кафедры кожных и венерических болезней 2-го и 1-го Ташкентских государственных медицинских институтов: ассистент, с 2002 года доцент', 'Departments of Skin and Venereal Diseases, Second and First Tashkent State Medical Institutes: assistant, Associate Professor from 2002'),
    ],
    education: [
      step('2025', "Doktorlik dissertatsiyasi (DSc): surunkali virusli B va C gepatitlarida dermatologik patologiya", 'Докторская диссертация (DSc): дерматологическая патология при хронических вирусных гепатитах B и C', 'DSc thesis: dermatological pathology in chronic viral hepatitis B and C'),
      step('1999', "Nomzodlik dissertatsiyasi: sifilisning erta shakllarini ambulator davolash", 'Кандидатская диссертация: амбулаторное лечение ранних форм сифилиса', 'Candidate thesis: outpatient treatment of early syphilis'),
      step('1993–1995', "Teri va tanosil kasalliklari bo'yicha klinik ordinatura", 'Клиническая ординатура по кожным и венерическим болезням', 'Residency in skin and venereal diseases'),
      step('1993', "2-Toshkent davlat tibbiyot instituti, davolash fakulteti", '2-й Ташкентский государственный медицинский институт, лечебный факультет', 'Second Tashkent State Medical Institute, General Medicine'),
    ],
    publications: [
      P_IL2,
      pub(2025, 'Development and application of a multicomponent film biocoating based on sodium carboxymethylcellulose', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv640799'),
      pub(2024, 'Urbach–Wiethe disease — life without fear (clinical case)', 'Klinicheskaya Dermatologiya i Venerologiya', '10.17116/klinderma202423021221'),
      pub(2022, "A clinical case of an immunosuppressive generalized form of Kaposi's sarcoma in a patient with pemphigus vulgaris", 'Journal of Clinical Medicine of Kazakhstan', '10.23950/jcmk/12695'),
      pub(2022, 'Comparison of methods for assessing acne severity', 'Vestnik Dermatologii i Venerologii', '10.25208/vdv1311'),
    ],
    papers: [1, 3, 5, 9, 10, 11],
    sources: ['https://dcsites.tashmed.uz/dermatovenereology-cosmetology-2/kafedra-jamoasi/muxamedov-baxrambek-ilamanovich/', 'https://dermatolog.uz/nashi-vrachi/mukhamedov-bakhrambek-ilamanovich/', orcidUrl('0000-0002-7230-5183')],
  },

  olisova: {
    about: [
      L(
        "Olga Olisova — rossiyalik dermatovenerolog olima, tibbiyot fanlari doktori, professor, 2022-yildan Rossiya Fanlar akademiyasining muxbir a'zosi. Ish faoliyati Sechenov universitetining V. A. Raxmanov nomidagi teri va tanosil kasalliklari kafedrasi bilan bog'liq.",
        'Ольга Олисова — российский учёный-дерматовенеролог, доктор медицинских наук, профессор, с 2022 года член-корреспондент РАН. Её работа связана с кафедрой кожных и венерических болезней имени В. А. Рахманова Сеченовского университета.',
        'Olga Olisova is a Russian dermatovenereologist and scientist, Doctor of Medical Sciences and Professor, and since 2022 a Corresponding Member of the Russian Academy of Sciences. Her career is linked to the V. A. Rakhmanov Department of Skin and Venereal Diseases at Sechenov University.',
      ),
      L(
        "Teri limfomalari va psevdolimfomalari, psoriaz va teri kasalliklarini fototerapiya bilan davolash bo'yicha taniqli mutaxassis; «Teri psevdolimfomalari» kitobi hammuallifi. «Rossiya teri va tanosil kasalliklari jurnali» tahririyat kengashini boshqaradi. 2022-yilda toshkentlik hamkasblari bilan O'zbekistonda psoriaz epidemiologiyasi bo'yicha maqola chop etgan.",
        'Известный специалист по лимфомам и псевдолимфомам кожи, псориазу и фототерапии кожных болезней; соавтор книги «Псевдолимфомы кожи». Руководит редколлегией «Российского журнала кожных и венерических болезней». В 2022 году вместе с ташкентскими коллегами опубликовала работу об эпидемиологии псориаза в Узбекистане.',
        'She is a recognised specialist in cutaneous lymphomas and pseudolymphomas, psoriasis and phototherapy, and co-author of the book "Pseudolymphomas of the Skin". She leads the editorial board of the Russian Journal of Skin and Venereal Diseases. In 2022, with colleagues from Tashkent, she published a study on the epidemiology of psoriasis in Uzbekistan.',
      ),
    ],
    figures: [
      { value: '260+', label: WORKS },
      { value: '12', label: SUPERVISED },
    ],
    interests: [LYMPHOMA, PSORIASIS, PHOTO, ACNE, L('Alopetsiya', 'Алопеция', 'Alopecia'), L("Og'ir va noyob dermatozlar", 'Тяжёлые и редкие дерматозы', 'Severe and rare dermatoses')],
    education: [
      step('2002', "Doktorlik dissertatsiyasi: teri psevdolimfomalari", 'Докторская диссертация: псевдолимфомы кожи', 'Doctoral thesis: pseudolymphomas of the skin'),
      step('1986', "Nomzodlik dissertatsiyasi: pilakchali parapsoriaz fototerapiyasi", 'Кандидатская диссертация: фототерапия больных бляшечным парапсориазом', 'Candidate thesis: phototherapy of plaque parapsoriasis'),
      step('', "I. M. Sechenov nomidagi 1-Moskva tibbiyot instituti, davolash fakulteti", '1-й Московский медицинский институт имени И. М. Сеченова, лечебный факультет', 'I. M. Sechenov First Moscow Medical Institute, General Medicine'),
    ],
    memberships: [
      L("Rossiya Fanlar akademiyasi — muxbir a'zo (2022)", 'Российская академия наук — член-корреспондент (2022)', 'Russian Academy of Sciences — Corresponding Member (2022)'),
      EADV,
      L("Butunrossiya dermatovenerologlar jamiyati — boshqaruv a'zosi", 'Всероссийское общество дерматовенерологов — член правления', 'All-Russian Society of Dermatovenereologists — board member'),
    ],
    awards: [L("Rossiya Federatsiyasida xizmat ko'rsatgan shifokor (2019)", 'Заслуженный врач Российской Федерации (2019)', 'Honoured Doctor of the Russian Federation (2019)')],
    publications: [
      pub(2026, 'Dimethyl fumarate in the systemic therapy of psoriasis: mechanisms of action, clinical effectiveness, safety, and future prospects', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv705368'),
      P_PSO_UZ,
      pub(2021, 'Skin lymphomas (photogallery)', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv75794'),
      pub(2020, 'Apremilast and NB-UVB combination therapy in moderate-to-severe plaque type psoriasis', "International Journal of Women's Dermatology", '10.1016/j.ijwd.2020.03.012'),
      pub(2019, 'Skin DNA methylation profile in atopic dermatitis patients: A case–control study', 'Experimental Dermatology', '10.1111/exd.14064'),
    ],
    sources: ['https://ru.wikipedia.org/wiki/Олисова,_Ольга_Юрьевна', 'https://doi.org/10.17816/dv108631'],
  },

  okhlopkov: {
    about: [
      L(
        "Vitaliy Oxlopkov — dermatovenerolog, tibbiyot fanlari doktori, professor. Reanimatologiya va reabilitologiya federal ilmiy-klinik markazi Oliy va qo'shimcha kasbiy ta'lim institutini 2020-yildan boshqaradi, «MEDSI PREMIUM» markazida dermatovenerologiya bo'yicha maslahat beradi.",
        'Виталий Охлопков — дерматовенеролог, доктор медицинских наук, профессор. С 2020 года ректор Института высшего и дополнительного профессионального образования ФНКЦ реаниматологии и реабилитологии, консультирует по дерматовенерологии в центре «МЕДСИ PREMIUM».',
        'Vitaliy Okhlopkov is a dermatovenereologist, Doctor of Medical Sciences and Professor. Since 2020 he has been Rector of the Institute of Higher and Continuing Professional Education of the Federal Research and Clinical Centre of Intensive Care Medicine and Rehabilitology, and he consults in dermatovenereology at MEDSI PREMIUM.',
      ),
      L(
        "Faoliyatining katta qismi Omsk davlat tibbiyot universitetida o'tgan: kafedra mudiri va birinchi prorektor bo'lgan. Asosiy ilmiy mavzusi — psoriaz: terapiya fonidagi morfologik o'zgarishlar, immun belgilar va fototerapiya samaradorligi.",
        'Большая часть карьеры связана с Омским медицинским университетом, где он заведовал кафедрой и был первым проректором. Основная научная тема — псориаз: морфологические изменения на фоне терапии, иммунные маркеры и эффективность фототерапии.',
        'Most of his career was at the medical university in Omsk, where he headed the department and was First Vice-Rector. His main research topic is psoriasis: morphological changes during treatment, immune markers and the effectiveness of phototherapy.',
      ),
    ],
    figures: [
      { value: '140', label: WORKS },
      { value: '4', label: L('ixtiro', 'изобретения', 'inventions') },
      { value: '11', label: L('uslubiy tavsiyanoma', 'методических рекомендаций', 'practice guidelines') },
    ],
    interests: [PSORIASIS, PHOTO, ACNE, L('Teri mikrobiomi', 'Микробиом кожи', 'Skin microbiome'), L("Melazma va quruq teri", 'Мелазма и ксероз кожи', 'Melasma and skin xerosis')],
    career: [
      step('2020–', "Oliy va qo'shimcha kasbiy ta'lim instituti rektori, Reanimatologiya va reabilitologiya federal ilmiy-klinik markazi", 'Ректор Института высшего и дополнительного профессионального образования ФНКЦ реаниматологии и реабилитологии', 'Rector, Institute of Higher and Continuing Professional Education, Federal Research and Clinical Centre of Intensive Care Medicine and Rehabilitology'),
      step('2019', "«Medsi» kompaniyalar guruhi: tibbiyot akademiyasi dermatovenerologiya va kosmetologiya kafedrasi mudiri, bosh dermatovenerolog", 'Группа компаний «Медси»: заведующий кафедрой дерматовенерологии и косметологии Медицинской академии, главный дерматовенеролог', 'Medsi Group: Head of Dermatovenereology and Cosmetology at the Medical Academy, chief dermatovenereologist'),
      step('2012', "Omsk davlat tibbiyot akademiyasi birinchi prorektori (1998-yildan prorektor)", 'Первый проректор Омской государственной медицинской академии (проректор с 1998 года)', 'First Vice-Rector, Omsk State Medical Academy (Vice-Rector from 1998)'),
      step('2011', "Omskda dermatovenerologiya va kosmetologiya kafedrasi mudiri", 'Заведующий кафедрой дерматовенерологии и косметологии в Омске', 'Head of Dermatovenereology and Cosmetology, Omsk'),
      step('1991–2011', "Shu kafedrada assistent, dotsent, 2005-yildan professor", 'Ассистент, доцент, с 2005 года профессор той же кафедры', 'Assistant, Associate Professor and from 2005 Professor at the same department'),
    ],
    education: [
      step('2004', "Doktorlik dissertatsiyasi: terapiya sharoitida psoriazning klinik-morfologik tavsifi", 'Докторская диссертация: клинико-морфологическая характеристика псориаза в условиях терапии', 'Doctoral thesis: clinical and morphological features of psoriasis under treatment'),
      step('2000, 2003', "Stajirovka: Vena universiteti (Avstriya) va AQSHdagi dermatologiya klinikasi", 'Стажировки: Венский университет (Австрия) и дерматологическая клиника в США', 'Training at the University of Vienna (Austria) and a dermatology hospital in the USA'),
      step('1991', "Dermatovenerologiya bo'yicha klinik ordinatura", 'Клиническая ординатура по дерматовенерологии', 'Residency in dermatovenereology'),
      step('1988', "Omsk davlat tibbiyot instituti", 'Омский государственный медицинский институт', 'Omsk State Medical Institute'),
    ],
    awards: [
      L("Rossiya Federatsiyasi oliy maktabida xizmat ko'rsatgan xodim", 'Заслуженный работник высшей школы Российской Федерации', 'Honoured Worker of Higher Education of the Russian Federation'),
      L("«Sog'liqni saqlash a'lochisi» ko'krak nishoni", 'Нагрудный знак «Отличник здравоохранения»', 'Excellence in Healthcare badge'),
    ],
    publications: [
      pub(2026, 'A clinical case of combined therapy of papulopustular rosacea', 'Russian Journal of Clinical Dermatology and Venereology', '10.17116/klinderma20262501136'),
      P_MICROBIOME,
      pub(2024, 'Melasma: current aspects of topical correction', 'Russian Journal of Clinical Dermatology and Venereology', '10.17116/klinderma202423041438'),
      pub(2020, 'Immunohistochemical analysis of FOXP3+ T-regulatory cells and its role in evaluating the effectiveness of psoriasis therapy', 'Klinicheskaya Dermatologiya i Venerologiya', '10.17116/klinderma20201901124'),
      pub(2018, 'Incidence of psoriasis depending on the region of the Russian Federation', 'Russian Journal of Skin and Venereal Diseases', '10.18821/1560-9588-2018-21-2-85-89'),
    ],
    sources: ['https://ru.wikipedia.org/wiki/Охлопков,_Виталий_Александрович', 'https://doi.org/10.17116/klinderma20262501136'],
  },

  pakirdinov: {
    about: [
      L(
        "Adxamjon Pakirdinov — tibbiyot fanlari doktori, professor, Andijon davlat tibbiyot instituti dermatovenerologiya kafedrasi mudiri. Farg'ona vodiysida dermatovenerologlar tayyorlaydigan kafedraga rahbarlik qiladi.",
        'Адхамжон Пакирдинов — доктор медицинских наук, профессор, заведующий кафедрой дерматовенерологии Андижанского государственного медицинского института — кафедрой, которая готовит дерматовенерологов в Ферганской долине.',
        'Adkhamjon Pakirdinov is a Doctor of Medical Sciences and Professor, Head of Dermatovenereology at the Andijan State Medical Institute, which trains dermatovenereologists in the Fergana Valley.',
      ),
      L(
        "Nomzodlik dissertatsiyasini 1991-yilda Moskvada og'ir kechadigan psoriaz, atopik dermatit va teri angiitlarini davolashda plazmaferez mavzusida himoya qilgan. So'nggi ishlari psoriazda lazer terapiyasi va o'simlik asosidagi vositalar, aktinik keratoz gistopatologiyasi va oddiy surunkali temiratkining immunogistokimyoviy tashxisiga oid.",
        'Кандидатскую диссертацию защитил в 1991 году в Москве — о плазмаферезе при тяжёлом псориазе, атопическом дерматите и ангиитах кожи. Последние работы посвящены лазерной терапии и растительным средствам при псориазе, гистопатологии актинического кератоза и иммуногистохимической диагностике простого хронического лишая.',
        'He defended his candidate thesis in Moscow in 1991 on plasmapheresis in severe psoriasis, atopic dermatitis and cutaneous vasculitis. His recent work covers laser therapy and plant-based treatment of psoriasis, the histopathology of actinic keratosis and the immunohistochemical diagnosis of lichen simplex chronicus.',
      ),
    ],
    interests: [PSORIASIS, AK, PATHOLOGY, L('Lazer terapiyasi', 'Лазерная терапия', 'Laser therapy'), L('Teri angiitlari', 'Ангииты кожи', 'Cutaneous vasculitis')],
    career: [
      step('', "Andijon davlat tibbiyot instituti dermatovenerologiya kafedrasi mudiri", 'Заведующий кафедрой дерматовенерологии Андижанского государственного медицинского института', 'Head of Dermatovenereology, Andijan State Medical Institute'),
    ],
    education: [
      step('1991', "Nomzodlik dissertatsiyasi, Moskva: teri kasalliklarini davolashda plazmaferez", 'Кандидатская диссертация, Москва: плазмаферез в лечении болезней кожи', 'Candidate thesis, Moscow: plasmapheresis in the treatment of skin disease'),
    ],
    publications: [P_LSC, P_AK_HISTO, pub(2024, '“Psoralin” is the preferred natural remedy in the treatment of psoriasis', 'Universum: Medicine & Pharmacology', '10.32743/unimed.2024.116.11.18538')],
    sources: ['https://7universum.com/ru/med/authors/item/pakirdinov-adkham-begishevich', 'https://disscat.com/content/plazmaferez-v-kompleksnom-lechenii-tyazhelo-protekayushchikh-form-avtoreferat', 'https://doi.org/10.17816/dv684084'],
  },

  sabirov: {
    about: [
      L(
        "Ulugbek Sabirov — oliy toifali dermatovenerolog va kosmetolog, tibbiyot fanlari doktori, professor. 2013-yildan Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya ilmiy-amaliy tibbiyot markazi direktori, O'zbekiston dermatovenerologlar assotsiatsiyasi raisi.",
        'Улугбек Сабиров — дерматовенеролог и косметолог высшей категории, доктор медицинских наук, профессор. С 2013 года директор Республиканского специализированного научно-практического медицинского центра дерматовенерологии и косметологии, председатель Ассоциации дерматовенерологов Узбекистана.',
        'Ulugbek Sabirov is a dermatovenereologist and cosmetologist of the highest category, Doctor of Medical Sciences and Professor. Since 2013 he has been Director of the Republican Specialized Scientific and Practical Medical Centre of Dermatovenereology and Cosmetology; he chairs the Association of Dermatovenereologists of Uzbekistan.',
      ),
      L(
        "Dermatovenerologiya va tibbiy kosmetologiya bo'yicha milliy klinik protokol hamda tashxislash va davolash standartlarini ishlab chiqishda qatnashgan. «Dermatovenerologiya va estetik tibbiyot» jurnali bosh muharriri, ilmiy darajalar beruvchi kengash raisi.",
        'Участвовал в разработке национального клинического протокола и стандартов диагностики и лечения по дерматовенерологии и медицинской косметологии. Главный редактор журнала «Дерматовенерология и эстетическая медицина», председатель научного совета по присуждению учёных степеней.',
        'He helped develop the national clinical protocol and the standards of diagnosis and treatment in dermatovenereology and medical cosmetology. He is Editor-in-Chief of the journal "Dermatovenereology and Aesthetic Medicine" and chairs the council awarding academic degrees.',
      ),
    ],
    figures: [
      { value: '350+', label: WORKS },
      { value: '7', label: MONOGRAPHS },
      { value: '11', label: SUPERVISED },
      { value: '48', label: L("uslubiy qo'llanma va tavsiyanoma", 'методических руководств и рекомендаций', 'guides and recommendations') },
    ],
    interests: [L('Terining fotoqarishi', 'Фотостарение кожи', 'Photoageing'), ACNE, L('Pemfigus', 'Пузырчатка', 'Pemphigus'), PSORIASIS, SYPHILIS],
    career: [
      step('2013–', "Respublika ixtisoslashtirilgan dermatovenerologiya va kosmetologiya ilmiy-amaliy tibbiyot markazi direktori", 'Директор Республиканского специализированного научно-практического медицинского центра дерматовенерологии и косметологии', 'Director, Republican Specialized Scientific and Practical Medical Centre of Dermatovenereology and Cosmetology'),
      step('2013', "Shu markaz direktorining ilmiy ishlar bo'yicha o'rinbosari", 'Заместитель директора центра по науке', 'Deputy Director for Research at the same centre'),
      step('2002–2012', "Dermatologiya va venerologiya ilmiy-tekshirish instituti katta ilmiy xodimi", 'Старший научный сотрудник НИИ дерматологии и венерологии', 'Senior researcher, Research Institute of Dermatology and Venereology'),
    ],
    education: [
      step('2009', "Doktorlik dissertatsiyasi", 'Защита докторской диссертации', 'Doctor of Medical Sciences thesis'),
      step('1999–2002', "Aspirantura, Dermatologiya va venerologiya ilmiy-tekshirish instituti", 'Аспирантура, НИИ дерматологии и венерологии', 'Postgraduate study, Research Institute of Dermatology and Venereology'),
      step('1997–1999', "Teri va tanosil kasalliklari bo'yicha klinik ordinatura", 'Клиническая ординатура по кожным и венерическим болезням', 'Residency in skin and venereal diseases'),
      step('1997', "2-Toshkent davlat tibbiyot instituti, davolash ishi", '2-й Ташкентский государственный медицинский институт, лечебное дело', 'Second Tashkent State Medical Institute, General Medicine'),
    ],
    memberships: [
      L("O'zbekiston dermatovenerologlar assotsiatsiyasi — rais", 'Ассоциация дерматовенерологов Узбекистана — председатель', 'Association of Dermatovenereologists of Uzbekistan — Chair'),
      L("Xalqaro dermatologlar jamiyati (ISD) — direktorlar kengashi a'zosi", 'Международное общество дерматологов (ISD) — член совета директоров', 'International Society of Dermatology (ISD) — member of the Board of Directors'),
      EADV,
      L('Amerika dermatologiya akademiyasi (AAD)', 'Американская академия дерматологии (AAD)', 'American Academy of Dermatology (AAD)'),
      L('MDH dermatovenerologlari muvofiqlashtiruvchi kengashi', 'Координационный совет дерматовенерологов стран СНГ', 'Coordinating Council of CIS Dermatovenereologists'),
      L("«Klinik dermatologiya va venerologiya» (Rossiya) va «Dermatovenerologiya. Kosmetologiya» (Belarus) jurnallari tahririyat kengashlari", 'Редакционные советы журналов «Клиническая дерматология и венерология» (Россия) и «Дерматовенерология. Косметология» (Беларусь)', 'Editorial councils of "Clinical Dermatology and Venereology" (Russia) and "Dermatovenereology. Cosmetology" (Belarus)'),
    ],
    publications: [
      pub(2026, 'Association of IgG and C3 deposit intensity with desmoglein 1 and 3 antibody concentrations in pemphigus patients', 'Medicina Clínica Práctica', '10.1016/j.mcpsp.2026.100555'),
      P_WATER,
      pub(2023, 'Incidence of comorbid diseases in rosacea', 'Russian Journal of Clinical Dermatology and Venereology', '10.17116/klinderma202322051648'),
      pub(2016, 'Современное состояние проблемы фотостарения', 'Дерматовенерология и эстетическая медицина'),
      pub(2015, 'Генетические полиморфизмы цитокинов при фотостарении', 'Дерматовенерология и эстетическая медицина'),
    ],
    sources: ['https://dermatology.uz/ru/rukovodstvo-czentra/', 'https://tipme.uz/ru/pages/structure/faculties/therapy/departments/department_of_dermatovenereology_and_cosmetology/today/', orcidUrl('0000-0001-8658-6337')],
  },

  tashkenbaeva: {
    about: [
      L(
        "Umida Tashkenbayeva — tibbiyot fanlari doktori, professor, Toshkent davlat tibbiyot universiteti 1-son dermatovenerologiya va kosmetologiya kafedrasi mudiri. Kafedrani 2015-yildan boshqaradi.",
        'Умида Ташкенбаева — доктор медицинских наук, профессор, заведующая кафедрой дерматовенерологии и косметологии №1 Ташкентского государственного медицинского университета. Руководит кафедрой с 2015 года.',
        'Umida Tashkenbaeva is a Doctor of Medical Sciences and Professor, Head of the Department of Dermatovenereology and Cosmetology No. 1 at Tashkent State Medical University. She has led the department since 2015.',
      ),
      L(
        "Tadqiqotlari O'zbekistonda psoriaz epidemiologiyasi va uning immunogistokimyoviy belgilari, ekzema va qizil yassi temiratki mikrobiologiyasi, bariatrik operatsiyadan keyingi alopetsiyaga bag'ishlangan. Uning rahbarligi va maslahati bilan 2019–2024-yillarda kamida to'qqizta PhD va DSc dissertatsiyasi himoya qilingan.",
        'Исследования посвящены эпидемиологии псориаза в Узбекистане и его иммуногистохимическим маркерам, микробиологии экземы и красного плоского лишая, алопеции после бариатрических операций. Под её руководством и при её консультировании в 2019–2024 годах защищено не менее девяти диссертаций PhD и DSc.',
        'Her research covers the epidemiology of psoriasis in Uzbekistan and its immunohistochemical markers, the microbiology of eczema and lichen planus, and alopecia after bariatric surgery. At least nine PhD and DSc theses were defended under her supervision or consultancy in 2019–2024.',
      ),
    ],
    interests: [PSORIASIS, L('Ekzema', 'Экзема', 'Eczema'), L('Qizil yassi temiratki', 'Красный плоский лишай', 'Lichen planus'), L('Alopetsiya', 'Алопеция', 'Alopecia'), L('Teri allergik vaskulitlari', 'Аллергические васкулиты кожи', 'Allergic cutaneous vasculitis')],
    career: [
      step('2015–', "Dermatovenerologiya va kosmetologiya kafedrasi mudiri, Toshkent tibbiyot akademiyasi (hozir Toshkent davlat tibbiyot universiteti)", 'Заведующая кафедрой дерматовенерологии и косметологии Ташкентской медицинской академии (ныне Ташкентский государственный медицинский университет)', 'Head of Dermatovenereology and Cosmetology, Tashkent Medical Academy (now Tashkent State Medical University)'),
      step('2005–2007', "Toshkent tibbiyot akademiyasi stomatologiya fakulteti dekani o'rinbosari", 'Заместитель декана стоматологического факультета Ташкентской медицинской академии', 'Deputy Dean, Faculty of Dentistry, Tashkent Medical Academy'),
      step('2002', "Teri va tanosil kasalliklari kafedrasi assistenti", 'Ассистент кафедры кожных и венерических болезней', 'Assistant, Department of Skin and Venereal Diseases'),
    ],
    education: [
      step('', "Doktorlik dissertatsiyasi: teri allergik vaskulitlarini kompleks davolashning patogenetik jihatlari", 'Докторская диссертация: патогенетические аспекты комплексного лечения аллергических васкулитов кожи', 'Doctoral thesis: pathogenetic aspects of the comprehensive treatment of allergic cutaneous vasculitis'),
      step('2002', "Nomzodlik dissertatsiyasi: sifilis tarqalishining klinik-epidemiologik qonuniyatlari va matematik prognozi", 'Кандидатская диссертация: клинико-эпидемиологические закономерности заболеваемости сифилисом и её математическое прогнозирование', 'Candidate thesis: clinical and epidemiological patterns of syphilis and mathematical forecasting'),
      step('1996–1998', "Teri va tanosil kasalliklari bo'yicha klinik ordinatura", 'Клиническая ординатура по кожным и венерическим болезням', 'Residency in skin and venereal diseases'),
      step('1996', "1-Toshkent davlat tibbiyot instituti", '1-й Ташкентский государственный медицинский институт', 'First Tashkent State Medical Institute'),
    ],
    publications: [
      pub(2025, 'Optimization of treatment and prevention of lichen planus (focus on microbiological aspects)', 'Universum: Chemistry & Biology', '10.32743/unichem.2025.132.6.20115'),
      pub(2023, 'Impact of combination therapy on Ki-67 and Bcl-2 expression in psoriasis', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv352496'),
      P_PSO_UZ,
    ],
    sources: ['https://dermatology.tma.uz/about-us/people/tashkenbaeva-umida', 'https://7universum.com/en/nature/authors/item/tashkenbayeva-umida-alisherovna', 'https://sindex.uz/genealogy/Ташкенбаева%20Умида%20Алишеровна', 'https://doi.org/10.17816/dv108631'],
  },

  khaitov: {
    about: [
      L(
        "Qahramon Xaitov — tibbiyot fanlari doktori, professor, Toshkent davlat tibbiyot universitetining o'quv ishlari bo'yicha birinchi prorektori. 2024-yildan dermatovenerologiya, bolalar dermatovenerologiyasi kafedrasini boshqaradi.",
        'Кахрамон Хаитов — доктор медицинских наук, профессор, первый проректор по учебной работе Ташкентского государственного медицинского университета. С 2024 года заведует кафедрой дерматовенерологии, детской дерматовенерологии.',
        'Kakhramon Khaitov is a Doctor of Medical Sciences and Professor, First Vice-Rector for Academic Affairs of Tashkent State Medical University. Since 2024 he has headed the Department of Dermatovenereology and Paediatric Dermatovenereology.',
      ),
      L(
        "Ilmiy ishining markazida — bolalar dermatologiyasi: psoriazga chalingan bolalardagi hamroh kasalliklar, vitiligoli bolalarning ruhiy holati, bir tuxumdan rivojlangan egizaklarda psoriaz kechishi. Dermatovenerologiya bo'yicha ko'plab dissertatsiyalarga rasmiy opponent bo'lgan.",
        'В центре научной работы — детская дерматология: сопутствующие заболевания у детей с псориазом, психическое состояние детей с витилиго, течение псориаза у однояйцевых близнецов. Был официальным оппонентом многих диссертаций по дерматовенерологии.',
        'His research centres on paediatric dermatology: comorbidities in children with psoriasis, the mental health of children with vitiligo, and psoriasis in monozygotic twins. He has been an official opponent for many dermatovenereology theses.',
      ),
    ],
    interests: [PAEDIATRIC, PSORIASIS, VITILIGO, L('Dermatologiyada ruhiy salomatlik', 'Психодерматология', 'Psychodermatology')],
    career: [
      step('2024–', "Dermatovenerologiya, bolalar dermatovenerologiyasi kafedrasi mudiri", 'Заведующий кафедрой дерматовенерологии, детской дерматовенерологии', 'Head of the Department of Dermatovenereology and Paediatric Dermatovenereology'),
      step('', "Toshkent davlat tibbiyot universitetining o'quv ishlari bo'yicha birinchi prorektori", 'Первый проректор по учебной работе Ташкентского государственного медицинского университета', 'First Vice-Rector for Academic Affairs, Tashkent State Medical University'),
    ],
    publications: [
      pub(2022, 'Diapason of concomitant diseases in children with psoriasis', 'Meditsinskiy Sovet', '10.21518/2079-701X-2022-16-3-56-62'),
      pub(2020, 'A study of mental health in children with vitiligo using projective method', 'Indian Journal of Forensic Medicine and Toxicology', '10.37506/ijfmt.v14i4.12798'),
      pub(2010, 'Specific clinical features of vulgar psoriasis in monozygotic twins', 'Klinicheskaya Dermatologiya i Venerologiya'),
    ],
    papers: [5],
    sources: ['https://tashmeduni.uz/ru/universitet-ru/rukovodstvo-universiteta/', 'https://pcsites.tashmed.uz/26-dermatology/kafedra-tarixi/', orcidUrl('0000-0002-2011-1256'), 'https://sindex.uz/genealogy/Хаитов%20Қахрамон%20Нажмитдинович'],
  },

  shlivko: {
    about: [
      L(
        "Irena Shlivko — oliy toifali dermatovenerolog va onkolog, tibbiyot fanlari doktori, professor, Privoljye tadqiqot tibbiyot universiteti (Nijniy Novgorod) teri va tanosil kasalliklari kafedrasi mudiri.",
        'Ирена Шливко — дерматовенеролог и онколог высшей категории, доктор медицинских наук, профессор, заведующая кафедрой кожных и венерических болезней Приволжского исследовательского медицинского университета (Нижний Новгород).',
        'Irena Shlivko is a dermatovenereologist and oncologist of the highest category, Doctor of Medical Sciences and Professor, Head of Skin and Venereal Diseases at Privolzhsky Research Medical University (Nizhny Novgorod).',
      ),
      L(
        "Teri o'smalarini noinvaziv tashxislash bo'yicha mutaxassis: dermatoskopiya, optik kogerent tomografiya va neyrotarmoqlar yordamida melanomani xavfsiz xollardan ajratish. Shuningdek, saraton kasalligini davolashda teridagi toksik reaksiyalar, jumladan bolalarda, profilaktikasi bilan shug'ullanadi.",
        'Специалист по неинвазивной диагностике опухолей кожи: дерматоскопия, оптическая когерентная томография и нейросети для отличия меланомы от доброкачественных невусов. Занимается также профилактикой токсических реакций кожи при противоопухолевом лечении, в том числе у детей.',
        'She specialises in non-invasive diagnosis of skin tumours: dermoscopy, optical coherence tomography and neural networks for telling melanoma from benign naevi. She also works on preventing skin toxicity during cancer treatment, including in children.',
      ),
    ],
    figures: [{ value: '30', label: YEARS }],
    interests: [L('Melanoma', 'Меланома', 'Melanoma'), DERMOSCOPY, L('Optik kogerent tomografiya', 'Оптическая когерентная томография', 'Optical coherence tomography'), L("Tashxisda sun'iy intellekt", 'Искусственный интеллект в диагностике', 'AI in diagnosis'), L("Onkologik davolashda teri reaksiyalari", 'Кожные реакции при противоопухолевой терапии', 'Skin toxicity of cancer therapy')],
    career: [
      step('', "Privoljye tadqiqot tibbiyot universiteti teri va tanosil kasalliklari kafedrasi mudiri", 'Заведующая кафедрой кожных и венерических болезней Приволжского исследовательского медицинского университета', 'Head of Skin and Venereal Diseases, Privolzhsky Research Medical University'),
      step('2015', "Shu kafedra professori", 'Профессор той же кафедры', 'Professor at the same department'),
      step('2006', "Kafedra dotsenti", 'Доцент кафедры', 'Associate Professor'),
      step('1999–2006', "Kafedra assistenti", 'Ассистент кафедры', 'Assistant'),
    ],
    education: [
      step('2016', "Onkologiya bo'yicha kasbiy qayta tayyorlash", 'Профессиональная переподготовка по онкологии', 'Professional retraining in oncology'),
      step('2014', "Doktorlik dissertatsiyasi: teri holatini optik kogerent tomografiya bilan baholash", 'Докторская диссертация: оценка состояния кожи методом оптической когерентной томографии', 'Doctoral thesis: assessing skin with optical coherence tomography'),
      step('2012', "Kosmetologiya bo'yicha kasbiy qayta tayyorlash", 'Профессиональная переподготовка по косметологии', 'Professional retraining in cosmetology'),
      step('2011', "Grats tibbiyot universiteti (Avstriya), xalqaro dermatoskopiya kursi", 'Медицинский университет Граца (Австрия), международный курс по дерматоскопии', 'Medical University of Graz (Austria), international short course on dermatoscopy'),
      step('2002', "Nomzodlik dissertatsiyasi: penitensiar muassasalarda sifilis", 'Кандидатская диссертация: сифилис в учреждениях пенитенциарной системы', 'Candidate thesis: syphilis in the penitentiary system'),
      step('1996', "Nijniy Novgorod davlat tibbiyot akademiyasi, davolash ishi", 'Нижегородская государственная медицинская академия, лечебное дело', 'Nizhny Novgorod State Medical Academy, General Medicine'),
    ],
    awards: [L("Nijniy Novgorod shahrining tibbiyot sohasidagi mukofoti (2010) — teri holatini tashxislashning yangi usuli uchun", 'Премия Нижнего Новгорода в области медицины (2010) — за новый метод диагностики состояния кожи', 'Nizhny Novgorod Prize in Medicine (2010) for a new method of diagnosing the condition of the skin')],
    publications: [
      pub(2025, 'Clinical and dermoscopic features of atypical melanoma', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv645376'),
      pub(2025, 'Stages of training neural networks for classification and detection of skin neoplasms', 'Russian Journal of Skin and Venereal Diseases', '10.17816/dv642028'),
      pub(2025, 'Identification of novel RNA biomarkers for the differential diagnosis of cutaneous melanoma and nevi', 'Journal of Clinical Oncology', '10.1200/jco.2025.43.16_suppl.9580'),
      pub(2021, 'In vivo multimodal optical imaging of dermoscopic equivocal melanocytic skin lesions', 'Scientific Reports', '10.1038/s41598-020-80744-w'),
    ],
    sources: ['https://pimunn.ru/kafedr/kvb/', 'https://medialnn.ru/?id=5703', orcidUrl('0000-0001-7253-7091')],
  },

  yuldashev: {
    about: [
      L(
        "Muzaffar Yuldashev — tibbiyot fanlari doktori, professor. Toshkent davlat tibbiyot universitetining dermatovenerologiya, bolalar dermatovenerologiyasi kafedrasida dars beradi va Respublika ixtisoslashtirilgan pediatriya ilmiy-amaliy tibbiyot markazida bolalarni dermatolog sifatida qabul qiladi.",
        'Музаффар Юлдашев — доктор медицинских наук, профессор. Преподаёт на кафедре дерматовенерологии, детской дерматовенерологии Ташкентского государственного медицинского университета и ведёт приём как дерматолог в Республиканском специализированном научно-практическом медицинском центре педиатрии.',
        'Muzaffar Yuldashev is a Doctor of Medical Sciences and Professor. He teaches at the Department of Dermatovenereology and Paediatric Dermatovenereology of Tashkent State Medical University and sees patients as a dermatologist at the Republican Specialized Scientific and Practical Medical Centre of Paediatrics.',
      ),
      L(
        "Ochiq manbalardagi ishlari atopik dermatitning kichik yoshdagi bolalar hayot sifatiga ta'siri, vitiligoda azot oksidining o'rni va bolalardagi virusli toshmalarni tashxislash muammolariga oid.",
        'Работы в открытых источниках посвящены влиянию атопического дерматита на качество жизни детей раннего возраста, роли оксида азота при витилиго и диагностике вирусных экзантем у детей.',
        'His work in open sources covers the effect of atopic dermatitis on the quality of life of young children, the role of nitric oxide in vitiligo and the diagnosis of viral exanthems in children.',
      ),
    ],
    interests: [PAEDIATRIC, ATOPIC, VITILIGO, L('Bolalardagi virusli toshmalar', 'Вирусные экзантемы у детей', 'Viral exanthems in children')],
    career: [
      step('', "Toshkent davlat tibbiyot universiteti dermatovenerologiya, bolalar dermatovenerologiyasi kafedrasi professori", 'Профессор кафедры дерматовенерологии, детской дерматовенерологии Ташкентского государственного медицинского университета', 'Professor, Department of Dermatovenereology and Paediatric Dermatovenereology, Tashkent State Medical University'),
      step('', "Respublika ixtisoslashtirilgan pediatriya ilmiy-amaliy tibbiyot markazi, dermatolog", 'Дерматолог, Республиканский специализированный научно-практический медицинский центр педиатрии', 'Dermatologist, Republican Specialized Scientific and Practical Medical Centre of Paediatrics'),
    ],
    publications: [
      pub(2024, 'Influence of atopic dermatitis on the quality of life of young children', 'Texas Journal of Medical Science', '10.62480/tjms.2024.vol34.pp15-18'),
      pub(2022, 'Assessment of the Role of Nitric Oxide in Patients with Vitiligo', 'sindex.uz'),
      pub(2016, 'Диагностические и терапевтические трудности у детей, больных вирусной экзантемой, в практической деятельности врачей общей практики', 'sindex.uz'),
    ],
    sources: ['https://pcsites.tashmed.uz/26-dermatology/ru/сотрудники-кафедры/', 'https://med24.uz/doctor/yuldashev-muzaffar-akramovich', 'https://sindex.uz/genealogy/Юлдашев%20Музаффар%20Акрамович'],
  },
};
