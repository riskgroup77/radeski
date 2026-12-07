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
 * Telogen effluvium: diffuse shedding 2–4 months after a trigger (high fever/flu/COVID, birth,
 * crash diet, surgery, severe stress, stopping the pill, some medicines, iron/thyroid problems).
 * Why the delay, what is normal (up to ~100 hairs/day), the honest prognosis (regrows in 6–12
 * months once the trigger is gone, does not cause baldness on its own), which tests a
 * trichologist orders, and when it is chronic or masks androgenetic alopecia. No miracle claims.
 */

const COVER = {
  uz: '/articles/telogen-effluviy-cover-uz.jpg',
  ru: '/articles/telogen-effluviy-cover-ru.jpg',
  en: '/articles/telogen-effluviy-cover-en.jpg',
};

function uzBody(): string {
  return `Gripp, yuqori isitma yoki tug‘ruqdan bir necha oy o‘tib, taroqda, yostiqda va dushda soch to‘dalab qola boshlaydi. Ko‘pchilik qo‘rqib ketadi: “kal bo‘lib qolamanmi?” Ko‘pincha bu **telogen effluviy** — organizm boshidan kechirgan zarbaga sochning kechikkan javobi. Uning eng muhim xususiyati: sabab o‘tib ketgach, soch qayta o‘sadi.

## Nega soch kechikib to‘kiladi?

Har bir soch o‘sish (anagen), dam olish (telogen) va to‘kilish bosqichlarini o‘taydi. Odatda sochlarning 10–15 foizi dam olish bosqichida bo‘ladi. Organizm kuchli zarba olganda ko‘p sochlar birdaniga o‘sishni to‘xtatib, dam olish bosqichiga o‘tadi. Ular **2–4 oydan keyin** to‘kiladi. Shuning uchun odam sababni ko‘pincha bog‘lay olmaydi: kasallik allaqachon o‘tib ketgan.

## Eng ko‘p sabablar

- **yuqori isitmali kasallik** — gripp, COVID-19, pnevmoniya;
- **tug‘ruq** — tug‘ruqdan 2–4 oy keyin, bu juda keng tarqalgan;
- **keskin ozish**, qat’iy parhez, oqsil yetishmasligi;
- **operatsiya**, og‘ir jarohat, qon yo‘qotish;
- **kuchli ruhiy stress**;
- **gormonal kontratseptivlarni to‘xtatish**;
- ba’zi dorilar — dozasini yoki dorini o‘zgartirishni faqat shifokor hal qiladi;
- **temir tanqisligi** va **qalqonsimon bez** kasalliklari — bular to‘kilishni uzoq davom ettirishi mumkin.

## Qanday ko‘rinadi?

- soch **butun bosh bo‘ylab bir xil** siyraklashadi, kal o‘choq bo‘lmaydi;
- to‘kilgan soch uchida kichik oq “piyozcha” bor — bu dam olish bosqichidagi sochning normal ildizi, “soch ildizi bilan chiqyapti” degani xavfli emas;
- ko‘pincha chakka sohalari biroz siyraklashadi;
- bosh terisi og‘rimaydi, po‘st tashlamaydi.

Kuniga **100 tagacha** soch to‘kilishi normal hisoblanadi. Telogen effluviyda bu bir necha barobar ko‘p bo‘lishi mumkin.

## Nima kutish kerak?

**Ochiq gapiramiz:** sabab bartaraf bo‘lgach, to‘kilish odatda 3–6 oyda kamayadi, soch 6–12 oyda tiklanadi. Telogen effluviy **o‘z-o‘zidan kallikka olib kelmaydi**, chunki follikula nobud bo‘lmaydi.

Lekin trixologga ko‘rinish kerak, chunki:

- sabab hali davom etayotgan bo‘lishi mumkin — temir tanqisligi yoki qalqonsimon bez muammosi;
- to‘kilish **6 oydan ortiq** davom etsa, bu surunkali shakl bo‘lishi mumkin;
- telogen effluviy ostida **androgenetik alopetsiya** yashiringan bo‘lishi mumkin — u esa o‘z-o‘zidan o‘tmaydi va erta davolash muhim.

## Trixolog nima qiladi?

- shikoyat va oxirgi 3–6 oydagi voqealarni so‘raydi;
- **trixoskopiya** qiladi — soch va follikulalarni kattalashtirib ko‘radi;
- kerakli tahlillarni belgilaydi: umumiy qon tahlili, ferritin, qalqonsimon bez gormonlari, D vitamini va boshqalar. Batafsil: [Soch to‘kilishida tahlillar](/uz/articles/art-soch-tokilishi-tahlillar-radeski).

Topilgan tanqislik to‘ldiriladi. Ba’zi hollarda trixolog soch o‘sishini qo‘llab-quvvatlovchi muolajalarni tavsiya qilishi mumkin, lekin asosiy davo — sababni bartaraf etish.

## Nima qilmaslik kerak?

- “soch to‘kilishiga qarshi” vitamin komplekslarini tahlilsiz ko‘p miqdorda ichmang — ortiqcha A vitamini va selen to‘kilishni kuchaytirishi mumkin;
- sochni qisqa qirqib tashlash to‘kilishni to‘xtatmaydi;
- sochni kam yuvish yordam bermaydi — yuvishda to‘kiladigan sochlar baribir to‘kilishi kerak bo‘lganlar.

Boshqa turlari haqida: [Ayollarda soch to‘kilishi](/uz/articles/art-ayollarda-soch-tokilishi), [Erkaklarda soch to‘kilishi](/uz/articles/art-erkaklarda-soch-tokilishi), [Trixolog va trixoskopiya](/uz/articles/art-trixolog-trixoskopiya).

Trixolog qabuli: [Soch to‘kilishi davolash Farg‘onada](/uz/fargona/soch-tokilish), [Qo‘qonda](/uz/qoqon/soch-tokilish).

*Ushbu maqola umumiy ma’lumot uchun. Tahlil va davolashni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `Через несколько месяцев после гриппа, высокой температуры или родов волосы начинают оставаться прядями на расчёске, подушке и в душе. Многие пугаются: «Я облысею?» Чаще всего это **телогеновое выпадение (телогеновая алопеция)** — запоздалый ответ волос на встряску, которую пережил организм. Главное его свойство: когда причина позади, волосы отрастают.

## Почему волосы выпадают с опозданием?

Каждый волос проходит фазы роста (анаген), покоя (телоген) и выпадения. Обычно в фазе покоя 10–15% волос. При сильной встряске многие волосы разом останавливают рост и переходят в покой. Выпадают они **через 2–4 месяца**. Поэтому человек часто не связывает выпадение с причиной: болезнь уже позади.

## Самые частые причины

- **болезнь с высокой температурой** — грипп, COVID-19, пневмония;
- **роды** — через 2–4 месяца после родов, это очень частая ситуация;
- **резкое похудение**, жёсткие диеты, нехватка белка;
- **операция**, тяжёлая травма, кровопотеря;
- **сильный стресс**;
- **отмена гормональных контрацептивов**;
- некоторые лекарства — менять дозу или препарат решает только врач;
- **дефицит железа** и **болезни щитовидной железы** — они могут затягивать выпадение.

## Как это выглядит?

- волосы редеют **равномерно по всей голове**, очагов облысения нет;
- на конце выпавшего волоса — маленькая белая «луковица», это нормальный корень волоса в фазе покоя; то, что «волос выпадает с корнем», не опасно;
- часто немного редеют виски;
- кожа головы не болит и не шелушится.

Нормой считается выпадение **до 100** волос в день. При телогеновом выпадении их может быть в несколько раз больше.

## Чего ожидать?

**Честно:** когда причина устранена, выпадение обычно уменьшается за 3–6 месяцев, а волосы восстанавливаются за 6–12 месяцев. Телогеновое выпадение **само по себе не приводит к облысению** — фолликулы не погибают.

Но к трихологу стоит обратиться, потому что:

- причина может ещё действовать — дефицит железа или проблема щитовидной железы;
- если выпадение длится **больше 6 месяцев**, это может быть хроническая форма;
- под телогеновым выпадением может скрываться **андрогенетическая алопеция** — она сама не проходит, и важно начать лечение рано.

## Что делает трихолог?

- расспрашивает о жалобах и событиях последних 3–6 месяцев;
- проводит **трихоскопию** — осматривает волосы и фолликулы под увеличением;
- назначает анализы: общий анализ крови, ферритин, гормоны щитовидной железы, витамин D и другие. Подробнее: [Анализы при выпадении волос](/ru/articles/art-soch-tokilishi-tahlillar-radeski).

Найденный дефицит восполняют. Иногда трихолог может порекомендовать процедуры для поддержки роста волос, но основное лечение — устранить причину.

## Чего не делать?

- не пейте без анализов большие дозы витаминных комплексов «от выпадения» — избыток витамина A и селена сам усиливает выпадение;
- короткая стрижка не останавливает выпадение;
- реже мыть голову бесполезно — волосы, выпадающие при мытье, всё равно должны были выпасть.

О других видах: [Выпадение волос у женщин](/ru/articles/art-ayollarda-soch-tokilishi), [Выпадение волос у мужчин](/ru/articles/art-erkaklarda-soch-tokilishi), [Трихолог и трихоскопия](/ru/articles/art-trixolog-trixoskopiya).

Приём трихолога: [Лечение выпадения волос в Фергане](/ru/fargona/soch-tokilish), [в Коканде](/ru/qoqon/soch-tokilish).

*Статья носит информационный характер. Анализы и лечение назначает только врач.*`;
}

function enBody(): string {
  return `A few months after flu, a high fever or giving birth, hair starts coming out in clumps on the brush, the pillow and in the shower. Many people panic: “Am I going bald?” Most often this is **telogen effluvium**, the hair’s delayed response to a shock the body went through. Its most important feature: once the cause has passed, the hair grows back.

## Why does hair fall out late?

Every hair goes through a growth phase (anagen), a resting phase (telogen) and shedding. Normally 10–15% of hairs are resting. After a strong shock, many hairs stop growing at once and switch to rest. They fall out **2–4 months later**. That is why people often do not connect the shedding with its cause: the illness is already over.

## The most common causes

- **illness with high fever**: flu, COVID-19, pneumonia;
- **childbirth**: 2–4 months after delivery, which is very common;
- **rapid weight loss**, strict diets, too little protein;
- **surgery**, serious injury, blood loss;
- **severe emotional stress**;
- **stopping hormonal contraceptives**;
- some medicines: only a doctor should change a dose or a drug;
- **iron deficiency** and **thyroid disease**, which can keep the shedding going.

## What does it look like?

- hair thins **evenly over the whole head**, with no bald patches;
- the shed hair has a small white “bulb” at the end; this is the normal root of a resting hair, and hair “coming out with the root” is not dangerous;
- the temples often thin a little;
- the scalp does not hurt or flake.

Losing **up to about 100** hairs a day is normal. In telogen effluvium it can be several times more.

## What to expect

**Honestly:** once the cause is gone, shedding usually eases in 3–6 months and the hair recovers in 6–12 months. Telogen effluvium **does not cause baldness on its own**, because the follicles do not die.

But it is worth seeing a trichologist, because:

- the cause may still be active, such as iron deficiency or a thyroid problem;
- shedding lasting **more than 6 months** may be the chronic form;
- **androgenetic alopecia** can hide underneath it, and that does not go away on its own, so early treatment matters.

## What does the trichologist do?

- asks about your symptoms and what happened in the last 3–6 months;
- performs **trichoscopy**, a magnified look at the hair and follicles;
- orders tests: full blood count, ferritin, thyroid hormones, vitamin D and others. More: [Tests for hair loss](/en/articles/art-soch-tokilishi-tahlillar-radeski).

Any deficiency found is corrected. Sometimes the trichologist may suggest treatments that support hair growth, but the main treatment is removing the cause.

## What not to do

- do not take large doses of “anti hair loss” vitamin complexes without tests: too much vitamin A or selenium can itself cause shedding;
- cutting your hair short does not stop shedding;
- washing less does not help: hairs that fall out in the shower were going to fall out anyway.

Other types: [Hair loss in women](/en/articles/art-ayollarda-soch-tokilishi), [Hair loss in men](/en/articles/art-erkaklarda-soch-tokilishi), [Trichologist and trichoscopy](/en/articles/art-trixolog-trixoskopiya).

Book a trichologist: [Hair loss treatment in Fergana](/en/fargona/soch-tokilish), [in Kokand](/en/qoqon/soch-tokilish).

*This article is for general information. Only a doctor can order tests and prescribe treatment.*`;
}

export const TELOGEN_EFFLUVIUM_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Telogen effluviy: gripp, isitma, tug‘ruq, parhez yoki stressdan 2–4 oy keyin soch to‘kilishi. Nega kechikadi, qachon o‘tadi, qaysi tahlillar kerak va qachon bu boshqa turdagi to‘kilish bo‘lishi mumkin.',
    body: uzBody(),
    keyTakeaways: [
      'Soch sababdan 2–4 oy keyin to‘kiladi',
      'Butun bosh bo‘ylab bir xil siyraklashadi, kal o‘choq bo‘lmaydi',
      'Sabab bartaraf bo‘lsa, soch 6–12 oyda tiklanadi',
      'Temir tanqisligi va qalqonsimon bez muammosi to‘kilishni uzaytiradi',
      '6 oydan ortiq davom etsa, trixolog boshqa sabablarni tekshiradi',
    ],
    tags: ['Telogen effluviy', 'Soch to‘kilishi', 'Tug‘ruqdan keyin soch to‘kilishi', 'Trixolog', 'Trixoskopiya', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Soch 3 oydan ortiq kuchli to‘kilsa',
      'Kal o‘choqlar paydo bo‘lsa',
      'Charchoq, bosh aylanishi yoki vazn o‘zgarishi ham bo‘lsa',
      'Bosh terisi qichisa, og‘risa yoki po‘st tashlasa',
    ],
    faq: [
      {
        question: 'Tug‘ruqdan keyin soch to‘kilishi o‘tib ketadimi?',
        answer:
          'Ha, ko‘pincha bu telogen effluviy va soch 6–12 oyda tiklanadi. Lekin emizish davrida temir tanqisligi va qalqonsimon bez muammolari ko‘p uchraydi, shuning uchun tahlil topshirish foydali.',
      },
      {
        question: 'Koviddan keyin soch to‘kilyapti, kal bo‘lib qolamanmi?',
        answer:
          'Telogen effluviy o‘z-o‘zidan kallikka olib kelmaydi — follikulalar saqlanadi. Isitmali kasallikdan 2–4 oy keyingi to‘kilish odatda bir necha oyda kamayadi.',
      },
      {
        question: 'Sochim ildizi bilan to‘kilyapti, bu xavflimi?',
        answer:
          'Yo‘q. To‘kilgan soch uchidagi oq “piyozcha” — dam olish bosqichidagi sochning normal ildizi. Follikula terida qoladi va yangi soch o‘stiradi.',
      },
      {
        question: 'Qaysi vitaminni ichsam soch to‘kilishi to‘xtaydi?',
        answer:
          'Tahlilsiz vitamin ichish tavsiya qilinmaydi. Tanqislik topilsa, aynan uni to‘ldirish yordam beradi. Ortiqcha A vitamini va selen esa to‘kilishni kuchaytirishi mumkin.',
      },
    ],
  },
  ru: {
    summary:
      'Телогеновое выпадение: волосы выпадают через 2–4 месяца после гриппа, температуры, родов, диеты или стресса. Почему с задержкой, когда проходит, какие анализы нужны и когда это может быть другой вид выпадения.',
    body: ruBody(),
    keyTakeaways: [
      'Волосы выпадают через 2–4 месяца после причины',
      'Редеют равномерно по всей голове, без очагов облысения',
      'Когда причина устранена, волосы восстанавливаются за 6–12 месяцев',
      'Дефицит железа и проблемы щитовидной железы затягивают выпадение',
      'Если длится больше 6 месяцев, трихолог проверит другие причины',
    ],
    tags: ['Телогеновое выпадение', 'Выпадение волос', 'Выпадение волос после родов', 'Трихолог', 'Трихоскопия', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Сильное выпадение дольше 3 месяцев',
      'Появились очаги облысения',
      'Есть усталость, головокружение или изменение веса',
      'Кожа головы зудит, болит или шелушится',
    ],
    faq: [
      {
        question: 'Пройдёт ли выпадение волос после родов?',
        answer:
          'Да, чаще всего это телогеновое выпадение, и волосы восстанавливаются за 6–12 месяцев. Но при кормлении грудью часто бывают дефицит железа и проблемы щитовидной железы, поэтому анализы полезны.',
      },
      {
        question: 'После ковида выпадают волосы — я облысею?',
        answer:
          'Телогеновое выпадение само по себе не приводит к облысению — фолликулы сохраняются. Выпадение через 2–4 месяца после болезни с температурой обычно уменьшается за несколько месяцев.',
      },
      {
        question: 'Волосы выпадают с корнем — это опасно?',
        answer:
          'Нет. Белая «луковица» на конце выпавшего волоса — нормальный корень волоса в фазе покоя. Фолликул остаётся в коже и выращивает новый волос.',
      },
      {
        question: 'Какие витамины пить, чтобы остановить выпадение?',
        answer:
          'Пить витамины без анализов не рекомендуется. Если найден дефицит, помогает восполнение именно его. А избыток витамина A и селена может усилить выпадение.',
      },
    ],
  },
  en: {
    summary:
      'Telogen effluvium: hair shedding 2–4 months after flu, fever, childbirth, dieting or stress. Why it is delayed, when it settles, which tests help and when it may be a different type of hair loss.',
    body: enBody(),
    keyTakeaways: [
      'Hair falls out 2–4 months after the trigger',
      'It thins evenly over the whole head, with no bald patches',
      'Once the cause is gone, hair recovers in 6–12 months',
      'Iron deficiency and thyroid problems can prolong shedding',
      'If it lasts over 6 months, a trichologist checks for other causes',
    ],
    tags: ['Telogen effluvium', 'Hair loss', 'Postpartum hair loss', 'Trichologist', 'Trichoscopy', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Heavy shedding for more than 3 months',
      'Bald patches appear',
      'You also have tiredness, dizziness or weight changes',
      'The scalp itches, hurts or flakes',
    ],
    faq: [
      {
        question: 'Will hair loss after childbirth stop?',
        answer:
          'Yes, it is usually telogen effluvium and the hair recovers in 6–12 months. But iron deficiency and thyroid problems are common while breastfeeding, so tests are worthwhile.',
      },
      {
        question: 'My hair is falling out after COVID. Will I go bald?',
        answer:
          'Telogen effluvium does not cause baldness on its own: the follicles survive. Shedding 2–4 months after a feverish illness usually eases within a few months.',
      },
      {
        question: 'My hair is coming out with the root. Is that dangerous?',
        answer:
          'No. The white “bulb” at the end of a shed hair is the normal root of a resting hair. The follicle stays in the skin and grows a new hair.',
      },
      {
        question: 'Which vitamins will stop the shedding?',
        answer:
          'Taking vitamins without tests is not recommended. If a deficiency is found, correcting that one helps. Too much vitamin A or selenium can make shedding worse.',
      },
    ],
  },
};

export const TELOGEN_EFFLUVIUM_ARTICLE: Article = {
  id: 'art-telogen-effluviy',
  slug: 'telogen-effluviy',
  title: {
    uz: 'Kasallik, stress yoki tug‘ruqdan keyin soch to‘kilishi: telogen effluviy',
    ru: 'Выпадение волос после болезни, стресса или родов: телогеновая алопеция',
    en: 'Hair Shedding After Illness, Stress or Childbirth: Telogen Effluvium',
  },
  summary: {
    uz: TELOGEN_EFFLUVIUM_ARTICLE_CATALOG.uz.summary,
    ru: TELOGEN_EFFLUVIUM_ARTICLE_CATALOG.ru.summary,
    en: TELOGEN_EFFLUVIUM_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: TELOGEN_EFFLUVIUM_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: TELOGEN_EFFLUVIUM_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: TELOGEN_EFFLUVIUM_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: "Turg'unov Shohruz Ilxomjon o'g'li",
    ru: 'Тургунов Шохруз Илхомжон угли',
    en: 'Shohruz Ilxomjon ugli Turgunov',
  },
  date: '2026-12-07',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
