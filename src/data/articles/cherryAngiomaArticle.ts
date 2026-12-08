import type { Article, ArticleRichContent, Locale } from '../../types';

type LocalizedArticleCatalog = Record<
  Locale,
  {
    summary: string;
    body: string;
    keyTakeaways: string[];
    faq: ArticleRichContent['faq'];
    tags: string[];
    whenToSeeDoctor: string[];
  }
>;

/*
 * Cherry angiomas ("red moles"): small bright red dots of blood vessels that appear after 30 and
 * multiply with age. Harmless; how they differ from spider angiomas, petechiae (a red flag when
 * they do not blanch), pyogenic granuloma and pigmented moles; why dermoscopy settles doubt;
 * removal by vascular laser (Lutronic Derma V) or radiofrequency (Surgitron), healing and
 * aftercare. No prices, no claim that new ones will not appear.
 */

const COVER = {
  uz: '/articles/qizil-xollar-angioma-cover-uz.jpg',
  ru: '/articles/qizil-xollar-angioma-cover-ru.jpg',
  en: '/articles/qizil-xollar-angioma-cover-en.jpg',
};

function uzBody(): string {
  return `Ko‘krak, qorin, yelka yoki qo‘llarda mayda, yorqin qizil “xollar” paydo bo‘lyaptimi? Ko‘pincha bu **qizil angiomalar** (gilos angiomasi, keksalik angiomasi) — mayda qon tomirlarining xavfsiz to‘planishi. Ular 30 yoshdan keyin paydo bo‘ladi va yosh bilan ko‘payadi. Odatda zararsiz, lekin ularni boshqa dog‘lardan ajratish va kerak bo‘lsa olib tashlash mumkin.

## Qizil angioma qanday ko‘rinadi?

- **yorqin qizil yoki to‘q qizil** dumaloq nuqta yoki do‘mboqcha, 1–5 mm;
- yuzasi silliq, ba’zan biroz bo‘rtib turadi;
- ko‘pincha **tana, qo‘l va yelkada**;
- og‘riqsiz, lekin tirnalganda yoki kiyimga ilinganda **qon ketishi** mumkin.

Ularning paydo bo‘lishida irsiyat va yosh asosiy rol o‘ynaydi; homiladorlikda ham ko‘payishi mumkin. Qizil angioma yuqumli emas va saratonga aylanmaydi.

## Qizil angiomami yoki boshqa narsa?

Teridagi qizil dog‘larning hammasi angioma emas:

- **O‘rgimchaksimon angioma** — markazida nuqta va undan tarqalgan ingichka tomirlar, ko‘pincha yuz va bo‘yinda. Ko‘p bo‘lsa, jigar holatini tekshirish kerak bo‘lishi mumkin.
- **Mayda qon quyilishlar (petexiyalar)** — tekis qizil-binafsha nuqtalar, bosganda **oqarmaydi**. Ular to‘satdan ko‘p paydo bo‘lsa, ayniqsa isitma bilan, — **zudlik bilan shifokorga**.
- **Piogen granulyoma** — haftalar ichida tez o‘sadigan, oson qonaydigan qizil do‘mboqcha; olib tashlash va gistologiya talab qiladi.
- **Pigmentli xol** — jigarrang yoki qora; uning tekshiruvi alohida: [Xol tekshiruvi va dermatoskopiya](/uz/articles/art-xol-tekshiruvi-dermatoskopiya).
- Bolalardagi qizil dog‘lar — ko‘pincha gemangioma, ular boshqacha kuzatiladi: [Bolalarda gemangioma](/uz/articles/art-gemangioma-bolalarda).

Shubha bo‘lsa, dermatolog **dermatoskop** bilan qaraydi: angiomada qizil “bo‘lakchalar” aniq ko‘rinadi va tashxis bir daqiqada qo‘yiladi.

## Olib tashlash kerakmi?

Tibbiy jihatdan shart emas. Olib tashlashga sabablar:

- tez-tez **qonasa** yoki kiyimga ilinsa;
- **kosmetik** noqulaylik — ayniqsa yuz, bo‘yin va dekolteda;
- tashxisga shubha bo‘lsa.

## Qanday usullar bor?

- **Tomir lazeri** — lazer nuri tomirdagi qonga ta’sir qilib, uni yopadi, atrofdagi teri kam shikastlanadi. Klinikada **Lutronic Derma V** apparati ishlatiladi: [Derma V tomir lazeri](/uz/services/apparatnaya-kosmetologiya/derma-v-lutronic).
- **Radioto‘lqin usuli** — kattaroq yoki bo‘rtib turgan angiomalar uchun, mahalliy og‘riqsizlantirish bilan: [Surgitron radioto‘lqin](/uz/services/apparatnaya-kosmetologiya/surgitron-radiofrequency).

Ko‘pincha **1–2 seans** yetarli. Muolajadan keyin mayda qobiq paydo bo‘ladi va **7–10 kunda** tushadi. Bu vaqtda uni ko‘chirmang, quyoshdan himoyalang (SPF 50). Olib tashlangan angioma odatda qaytmaydi, lekin yosh bilan boshqa joylarda yangilari paydo bo‘lishi mumkin.

Farg‘ona va Qo‘qonda: [Lazer bilan tomirlarni davolash Farg‘onada](/uz/fargona/lazer-tomir), [Lazer bilan tomirlarni davolash Qo‘qonda](/uz/qoqon/lazer-tomir). Yuzdagi tomir to‘rlari haqida: [Kuperoz](/uz/articles/art-kuperoz).

## Qachon shifokorga?

- qizil do‘mboqcha **haftalar ichida tez o‘ssa** yoki tez-tez qonasa;
- bosganda oqarmaydigan ko‘p nuqtalar **to‘satdan** paydo bo‘lsa — zudlik bilan;
- dog‘ning rangi notekis, qora yoki jigarrang qismlari bo‘lsa;
- tashxisga ishonch bo‘lmasa.

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `На груди, животе, плечах или руках появляются маленькие ярко-красные «родинки»? Чаще всего это **вишнёвые ангиомы** (сенильные ангиомы) — безобидные скопления мелких кровеносных сосудов. Они появляются после 30 лет и с возрастом их становится больше. Обычно они безвредны, но их стоит отличать от других пятен и при желании можно удалить.

## Как выглядит вишнёвая ангиома?

- **ярко-красная или тёмно-красная** точка или бугорок, 1–5 мм;
- гладкая поверхность, иногда немного выступает;
- чаще на **туловище, руках и плечах**;
- безболезненная, но при расчёсывании или зацепе одеждой может **кровить**.

Главную роль в их появлении играют наследственность и возраст; число ангиом может расти и при беременности. Вишнёвая ангиома не заразна и в рак не перерождается.

## Ангиома или что-то другое?

Не все красные пятна на коже — ангиомы:

- **Паукообразная ангиома** — точка в центре и расходящиеся от неё тонкие сосуды, часто на лице и шее. Если их много, может понадобиться проверить печень.
- **Мелкие кровоизлияния (петехии)** — плоские красно-фиолетовые точки, которые **не бледнеют** при надавливании. Если их внезапно появилось много, особенно с температурой, — **срочно к врачу**.
- **Пиогенная гранулёма** — красный бугорок, который быстро растёт за недели и легко кровит; нужно удаление и гистология.
- **Пигментная родинка** — коричневая или чёрная; её проверяют отдельно: [Проверка родинок и дерматоскопия](/ru/articles/art-xol-tekshiruvi-dermatoskopiya).
- Красные пятна у детей — чаще гемангиомы, их наблюдают иначе: [Гемангиома у детей](/ru/articles/art-gemangioma-bolalarda).

При сомнениях дерматолог смотрит образование через **дерматоскоп**: у ангиомы чётко видны красные «лакуны», и диагноз ставится за минуту.

## Нужно ли удалять?

С медицинской точки зрения — не обязательно. Причины для удаления:

- часто **кровит** или цепляется за одежду;
- **косметический** дискомфорт — особенно на лице, шее и в зоне декольте;
- есть сомнения в диагнозе.

## Какие есть методы?

- **Сосудистый лазер** — луч действует на кровь в сосуде и закрывает его, окружающая кожа почти не травмируется. В клинике используется аппарат **Lutronic Derma V**: [Сосудистый лазер Derma V](/ru/services/apparatnaya-kosmetologiya/derma-v-lutronic).
- **Радиоволновой метод** — для более крупных или выпуклых ангиом, под местной анестезией: [Радиоволна Surgitron](/ru/services/apparatnaya-kosmetologiya/surgitron-radiofrequency).

Чаще всего хватает **1–2 сеансов**. После процедуры образуется маленькая корочка, которая отпадает за **7–10 дней**. Не срывайте её и защищайте место от солнца (SPF 50). Удалённая ангиома обычно не возвращается, но с возрастом в других местах могут появиться новые.

В Фергане и Коканде: [Лазерное лечение сосудов в Фергане](/ru/fargona/lazer-tomir), [Лазерное лечение сосудов в Коканде](/ru/qoqon/lazer-tomir). О сосудистых сеточках на лице: [Купероз](/ru/articles/art-kuperoz).

## Когда к врачу?

- красный бугорок **быстро растёт за недели** или часто кровит;
- **внезапно** появилось много точек, которые не бледнеют при надавливании, — срочно;
- цвет пятна неравномерный, есть чёрные или коричневые участки;
- нет уверенности в диагнозе.

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Are small, bright red “moles” appearing on your chest, abdomen, shoulders or arms? Most often these are **cherry angiomas**, harmless clusters of tiny blood vessels. They appear after the age of 30 and become more numerous with age. They are usually harmless, but it is worth telling them from other spots, and they can be removed if you wish.

## What does a cherry angioma look like?

- a **bright red or dark red** dot or bump, 1–5 mm;
- a smooth surface, sometimes slightly raised;
- most often on the **trunk, arms and shoulders**;
- painless, but it may **bleed** when scratched or caught on clothing.

Genes and age play the main role; they can also multiply in pregnancy. A cherry angioma is not contagious and does not turn into cancer.

## Cherry angioma or something else?

Not every red spot on the skin is an angioma:

- **Spider angioma**: a central dot with fine vessels spreading out, often on the face and neck. If there are many, a liver check may be needed.
- **Tiny bleeds (petechiae)**: flat red-purple dots that **do not fade** when pressed. If many appear suddenly, especially with a fever, **see a doctor urgently**.
- **Pyogenic granuloma**: a red bump that grows fast over weeks and bleeds easily; it needs removal and histology.
- **Pigmented mole**: brown or black, and checked separately: [Mole check and dermoscopy](/en/articles/art-xol-tekshiruvi-dermatoskopiya).
- Red marks in children are usually haemangiomas, which are followed differently: [Haemangioma in children](/en/articles/art-gemangioma-bolalarda).

When in doubt, a dermatologist looks through a **dermatoscope**: an angioma shows clear red “lagoons”, and the diagnosis takes a minute.

## Does it need removing?

Not for medical reasons. Reasons to remove one:

- it **bleeds** often or catches on clothing;
- it bothers you **cosmetically**, especially on the face, neck and chest;
- the diagnosis is uncertain.

## What are the methods?

- **Vascular laser**: the beam acts on the blood in the vessel and closes it, with little harm to the skin around it. The clinic uses the **Lutronic Derma V**: [Derma V vascular laser](/en/services/apparatnaya-kosmetologiya/derma-v-lutronic).
- **Radiofrequency**: for larger or raised angiomas, under local anaesthesia: [Surgitron radiofrequency](/en/services/apparatnaya-kosmetologiya/surgitron-radiofrequency).

**One or two sessions** are usually enough. A small crust forms afterwards and falls off in **7–10 days**. Don’t pick it, and protect the spot from the sun (SPF 50). A removed angioma usually does not come back, but new ones may appear elsewhere with age.

In Fergana and Kokand: [Laser vein treatment in Fergana](/en/fargona/lazer-tomir), [Laser vein treatment in Kokand](/en/qoqon/lazer-tomir). About thread veins on the face: [Couperose](/en/articles/art-kuperoz).

## When to see a doctor

- a red bump **grows fast over weeks** or bleeds often;
- many dots that do not fade when pressed appear **suddenly**: urgently;
- the spot is unevenly coloured, with black or brown areas;
- you are unsure what it is.

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const CHERRY_ANGIOMA_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Badandagi mayda qizil xollar — qizil angiomalar: ular nima, o‘rgimchaksimon angioma, petexiya va pigmentli xoldan farqi, qachon tashvishlanish kerak va Derma V lazeri yoki radioto‘lqin bilan olib tashlash.',
    body: uzBody(),
    keyTakeaways: [
      'Qizil angioma — mayda qon tomirlarining xavfsiz to‘plami, yosh bilan ko‘payadi',
      'Bosganda oqarmaydigan, to‘satdan ko‘p paydo bo‘lgan nuqtalar — zudlik bilan shifokorga',
      'Tez o‘sadigan va qonaydigan qizil do‘mboqcha tekshiruvni talab qiladi',
      'Dermatoskop bilan tashxis bir daqiqada qo‘yiladi',
      'Tomir lazeri yoki radioto‘lqin bilan odatda 1–2 seansda olib tashlanadi',
    ],
    tags: ['Qizil xol', 'Angioma', 'Tomir lazeri', 'Derma V', 'Kosmetolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Qizil do‘mboqcha tez o‘ssa yoki tez-tez qonasa',
      'Bosganda oqarmaydigan ko‘p nuqtalar to‘satdan paydo bo‘lsa',
      'Dog‘da qora yoki jigarrang qismlar bo‘lsa',
      'Tashxisga ishonch bo‘lmasa',
    ],
    faq: [
      {
        question: 'Qizil xollar xavflimi?',
        answer:
          'Qizil angiomalar xavfsiz va saratonga aylanmaydi. Faqat tez o‘sadigan, qonaydigan yoki rangi notekis dog‘lar, shuningdek to‘satdan paydo bo‘lgan ko‘p mayda nuqtalar shifokor ko‘rigini talab qiladi.',
      },
      {
        question: 'Nega ular ko‘payib boryapti?',
        answer:
          'Qizil angiomalar soni yosh bilan ortadi, bunga irsiyat katta ta’sir qiladi. Bu odatda kasallik belgisi emas. Lekin juda tez ko‘payish yoki boshqa belgilar bo‘lsa, dermatologga ko‘rining.',
      },
      {
        question: 'Lazer bilan olib tashlash iz qoldiradimi?',
        answer:
          'Odatda yo‘q: 7–10 kunda tushadigan mayda qobiq qoladi. Qobiqni ko‘chirmaslik va joyni quyoshdan himoyalash iz qolish xavfini kamaytiradi.',
      },
    ],
  },
  ru: {
    summary:
      'Маленькие красные родинки на теле — вишнёвые ангиомы: что это, чем отличаются от паукообразной ангиомы, петехий и пигментной родинки, когда стоит беспокоиться и как их удаляют лазером Derma V или радиоволной.',
    body: ruBody(),
    keyTakeaways: [
      'Вишнёвая ангиома — безобидное скопление мелких сосудов, с возрастом их больше',
      'Много внезапно появившихся точек, которые не бледнеют при надавливании, — срочно к врачу',
      'Быстро растущий и кровящий красный бугорок требует обследования',
      'Через дерматоскоп диагноз ставится за минуту',
      'Сосудистый лазер или радиоволна обычно удаляют ангиому за 1–2 сеанса',
    ],
    tags: ['Красная родинка', 'Ангиома', 'Сосудистый лазер', 'Derma V', 'Косметолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Красный бугорок быстро растёт или часто кровит',
      'Внезапно появилось много точек, не бледнеющих при надавливании',
      'В пятне есть чёрные или коричневые участки',
      'Нет уверенности в диагнозе',
    ],
    faq: [
      {
        question: 'Опасны ли красные родинки?',
        answer:
          'Вишнёвые ангиомы безопасны и в рак не перерождаются. Осмотра врача требуют только быстро растущие, кровящие или неравномерно окрашенные пятна, а также внезапно появившиеся множественные мелкие точки.',
      },
      {
        question: 'Почему их становится всё больше?',
        answer:
          'Число вишнёвых ангиом растёт с возрастом, большую роль играет наследственность. Обычно это не признак болезни. Но при очень быстром появлении или других симптомах покажитесь дерматологу.',
      },
      {
        question: 'Остаётся ли след после лазера?',
        answer:
          'Обычно нет: остаётся маленькая корочка, которая отпадает за 7–10 дней. Если её не срывать и защищать место от солнца, риск следа минимален.',
      },
    ],
  },
  en: {
    summary:
      'Small red moles on the body are cherry angiomas: what they are, how they differ from spider angiomas, petechiae and pigmented moles, when to worry, and removal with the Derma V laser or radiofrequency.',
    body: enBody(),
    keyTakeaways: [
      'A cherry angioma is a harmless cluster of tiny vessels; they multiply with age',
      'Many sudden dots that do not fade when pressed need a doctor urgently',
      'A red bump that grows fast and bleeds needs checking',
      'With a dermatoscope the diagnosis takes a minute',
      'A vascular laser or radiofrequency usually removes one in 1–2 sessions',
    ],
    tags: ['Red mole', 'Cherry angioma', 'Vascular laser', 'Derma V', 'Cosmetologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'A red bump grows fast or bleeds often',
      'Many dots that do not fade when pressed appear suddenly',
      'The spot has black or brown areas',
      'You are unsure what it is',
    ],
    faq: [
      {
        question: 'Are red moles dangerous?',
        answer:
          'Cherry angiomas are harmless and do not turn into cancer. Only fast-growing, bleeding or unevenly coloured spots, or many tiny dots appearing suddenly, need a doctor’s check.',
      },
      {
        question: 'Why am I getting more of them?',
        answer:
          'Cherry angiomas increase with age, and genes play a big part. It is usually not a sign of disease. If they appear very fast or with other symptoms, see a dermatologist.',
      },
      {
        question: 'Does laser removal leave a mark?',
        answer:
          'Usually not: a small crust falls off in 7–10 days. Not picking it and protecting the spot from the sun keep the risk of a mark low.',
      },
    ],
  },
};

export const CHERRY_ANGIOMA_ARTICLE: Article = {
  id: 'art-qizil-xollar-angioma',
  slug: 'qizil-xollar-angioma',
  title: {
    uz: 'Badandagi qizil xollar (angioma): xavflimi va olib tashlash',
    ru: 'Красные родинки на теле (ангиомы): опасны ли и удаление',
    en: 'Red Moles on the Body (Cherry Angiomas) and Their Removal',
  },
  summary: {
    uz: CHERRY_ANGIOMA_ARTICLE_CATALOG.uz.summary,
    ru: CHERRY_ANGIOMA_ARTICLE_CATALOG.ru.summary,
    en: CHERRY_ANGIOMA_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: CHERRY_ANGIOMA_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: CHERRY_ANGIOMA_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: CHERRY_ANGIOMA_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Mangasaryan Lorena Georgievna',
    ru: 'Мангасарян Лорена Георгиевна',
    en: 'Dr. Lorena Georgievna Mangasaryan',
  },
  date: '2026-12-13',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
