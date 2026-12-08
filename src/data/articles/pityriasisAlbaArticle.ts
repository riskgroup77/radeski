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
 * Pale patches on a child's face (pityriasis alba): pale, slightly scaly, poorly defined patches
 * on the cheeks of children with dry or atopic skin, more visible in winter and after a tan.
 * Harmless and slow to fade. The parents' real worry is vitiligo, so the article sets out the
 * differences (milky white, sharp edge, no scale, Wood's lamp) and other causes (pityriasis
 * versicolor, after eczema). Addresses the common belief that white patches mean worms. Care:
 * emollients, gentle washing, SPF; short prescribed creams only from a doctor. No prices.
 */

const COVER = {
  uz: '/articles/bolalarda-oq-doglar-cover-uz.jpg',
  ru: '/articles/bolalarda-oq-doglar-cover-ru.jpg',
  en: '/articles/bolalarda-oq-doglar-cover-en.jpg',
};

function uzBody(): string {
  return `Bolaning yonoqlarida yoki peshonasida oqish, biroz po‘st tashlaydigan dog‘lar paydo bo‘ldimi? Ko‘p ota-onalar birinchi navbatda vitiligo yoki gijja haqida o‘ylab qo‘rqadi. Aslida bunday dog‘larning eng ko‘p sababi — **oq temiratki** (pitiriaz alba): xavfsiz, yuqmaydigan va vaqt o‘tishi bilan o‘zi o‘tadigan holat. Lekin uni vitiligodan ajratish muhim.

## Oq temiratki qanday ko‘rinadi?

- **3–16 yoshli** bolalarda ko‘proq;
- yonoq, peshona, iyak, ba’zan yelka va qo‘llarda;
- dog‘lar **oqish, lekin to‘liq oq emas**, chegarasi xira;
- ustida mayda **quruq po‘st**, ba’zan boshida biroz pushti;
- odatda qichimaydi yoki biroz qichiydi;
- **qishda** (quruq teri) va **yozda** (atrofdagi teri qorayganda) ko‘proq ko‘zga tashlanadi.

Bu holat ko‘pincha **quruq yoki atopik terili** bolalarda uchraydi: [Bolalarda atopik dermatit](/uz/articles/art-bolalarda-atopik-dermatit). Teri yengil yallig‘lanadi va bu joyda pigment vaqtincha kamroq ishlab chiqariladi.

## Vitiligodan qanday farqi bor?

Bu ota-onalarni eng ko‘p tashvishlantiradigan savol:

- **Vitiligo** — dog‘lar **sutdek oppoq**, chegarasi **aniq**, **po‘st yo‘q**; ko‘pincha ko‘z, og‘iz atrofi, qo‘llarda; vaqt o‘tishi bilan kattalashishi mumkin. Batafsil: [Vitiligo belgilari](/uz/articles/art-vitiligo-belgilari).
- **Oq temiratki** — oqish, xira chegarali, mayda po‘stli; asosan yuzda; kattalashib bormaydi.

Shifokor ko‘rikda **Vud chirog‘i** (ultrabinafsha lampa) bilan qaraydi: vitiligo ostida dog‘ yorqin oq bo‘lib porlaydi, oq temiratkida esa bunday emas.

## Boshqa sabablar

- **Rang-barang temiratki** — ko‘proq o‘smirlarda, ko‘krak va yelkada, zamburug‘dan: [Rang-barang temiratki](/uz/articles/art-rang-barang-temiratki).
- **Yallig‘lanishdan keyingi oqarish** — ekzema yoki toshma bitgandan keyin qolgan och dog‘lar.
- **Tug‘ma oq dog‘** — tug‘ilgandan bor, o‘zgarmaydi.

## Gijja sababmi?

Oq dog‘larni gijja bilan bog‘lash xalq orasida keng tarqalgan. Lekin oq temiratki va gijja o‘rtasidagi bog‘liqlik **ilmiy tasdiqlanmagan**. Gijjaga qarshi dorini tahlilsiz berish dog‘larni yo‘qotmaydi. Agar bolada qorin og‘rig‘i, ishtaha yo‘qligi yoki orqa chiqaruv yo‘li qichishi bo‘lsa — bu pediatr bilan alohida hal qilinadigan masala.

## Qanday parvarish qilinadi?

Oq temiratki odatda bir necha oy ichida, ba’zan 1–2 yilda o‘zi o‘tadi. Parvarish teri quruqligini kamaytirishga qaratiladi:

1. Yuzni **yumshoq**, sovunsiz vosita bilan yuving, juda issiq suv ishlatmang.
2. Kuniga 1–2 marta **namlantiruvchi (emolent) krem** surting, ayniqsa yuvingandan keyin.
3. Ochiq havoda **SPF 30–50** — atrofdagi teri qoraymasa, dog‘lar kamroq ko‘rinadi.
4. Qizarish va qichishish bo‘lsa, shifokor qisqa muddatga yengil davolovchi krem buyurishi mumkin.

Gormonal kremlarni bolaga o‘zboshimchalik bilan surtmang. Qishki parvarish haqida: [Qishda teri parvarishi](/uz/articles/art-qishda-teri-parvarishi).

## Qachon shifokorga?

- dog‘lar **sutdek oq** va chegarasi aniq bo‘lsa;
- dog‘lar **kattalashsa** yoki yangilari tez paydo bo‘lsa;
- ko‘z, og‘iz atrofi, qo‘l yoki jinsiy a’zolarda oq dog‘ paydo bo‘lsa;
- dog‘lar kuchli qichisa yoki 2–3 oy parvarishdan keyin ham o‘zgarmasa.

Bolalar dermatologi: [Bolalar dermatologi Farg‘onada](/uz/fargona/bolalar-dermatologi), [Bolalar dermatologi Qo‘qonda](/uz/qoqon/bolalar-dermatologi). Vitiligo tasdiqlansa: [Vitiligoni davolash Farg‘onada](/uz/fargona/vitiligo-davolash), [Vitiligoni davolash Qo‘qonda](/uz/qoqon/vitiligo-davolash).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `У ребёнка на щеках или лбу появились беловатые, слегка шелушащиеся пятна? Многие родители сразу пугаются витилиго или глистов. На самом деле самая частая причина таких пятен — **белый лишай** (питириаз альба): безобидное, незаразное состояние, которое со временем проходит само. Но его важно отличить от витилиго.

## Как выглядит белый лишай?

- чаще у детей **3–16 лет**;
- на щеках, лбу, подбородке, иногда на плечах и руках;
- пятна **беловатые, но не совсем белые**, границы размытые;
- на поверхности мелкое **сухое шелушение**, иногда в начале слегка розовые;
- обычно не чешутся или чешутся слегка;
- заметнее **зимой** (сухая кожа) и **летом** (когда кожа вокруг загорает).

Чаще всего так бывает у детей с **сухой или атопической кожей**: [Атопический дерматит у детей](/ru/articles/art-bolalarda-atopik-dermatit). Кожа слегка воспаляется, и пигмента в этом месте временно вырабатывается меньше.

## Чем отличается от витилиго?

Это вопрос, который больше всего волнует родителей:

- **Витилиго** — пятна **молочно-белые**, границы **чёткие**, **шелушения нет**; часто вокруг глаз, рта, на руках; со временем могут увеличиваться. Подробнее: [Признаки витилиго](/ru/articles/art-vitiligo-belgilari).
- **Белый лишай** — беловатые, с размытыми границами и мелким шелушением; в основном на лице; не разрастаются.

На осмотре врач смотрит кожу под **лампой Вуда** (ультрафиолетовая лампа): при витилиго пятно ярко светится белым, при белом лишае — нет.

## Другие причины

- **Разноцветный лишай** — чаще у подростков, на груди и спине, вызывается грибком: [Разноцветный лишай](/ru/articles/art-rang-barang-temiratki).
- **Посвоспалительное посветление** — светлые пятна после экземы или сыпи.
- **Врождённое белое пятно** — есть с рождения и не меняется.

## Виноваты ли глисты?

Связывать белые пятна с глистами принято в народе. Но связь белого лишая с глистами **научно не подтверждена**. Противоглистные препараты без анализов пятна не уберут. Если у ребёнка есть боли в животе, плохой аппетит или зуд в области ануса — это отдельный вопрос к педиатру.

## Как ухаживать?

Белый лишай обычно проходит сам за несколько месяцев, иногда за 1–2 года. Уход направлен на борьбу с сухостью кожи:

1. Умывайте лицо **мягким** средством без мыла, не используйте очень горячую воду.
2. 1–2 раза в день наносите **увлажняющий крем (эмолент)**, особенно после умывания.
3. На улице — **SPF 30–50**: если кожа вокруг не загорает, пятна менее заметны.
4. При покраснении и зуде врач может назначить мягкий лечебный крем коротким курсом.

Не мажьте ребёнку гормональные кремы самостоятельно. О зимнем уходе: [Уход за кожей зимой](/ru/articles/art-qishda-teri-parvarishi).

## Когда к врачу?

- пятна **молочно-белые** с чёткими границами;
- пятна **увеличиваются** или быстро появляются новые;
- белые пятна появились вокруг глаз, рта, на руках или половых органах;
- пятна сильно чешутся или не меняются после 2–3 месяцев ухода.

Детский дерматолог: [Детский дерматолог в Фергане](/ru/fargona/bolalar-dermatologi), [Детский дерматолог в Коканде](/ru/qoqon/bolalar-dermatologi). Если подтвердится витилиго: [Лечение витилиго в Фергане](/ru/fargona/vitiligo-davolash), [Лечение витилиго в Коканде](/ru/qoqon/vitiligo-davolash).

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Has your child developed pale, slightly flaky patches on the cheeks or forehead? Many parents immediately fear vitiligo or worms. In fact the most common cause of such patches is **pityriasis alba**: a harmless, non-contagious condition that fades by itself over time. It is still important to tell it apart from vitiligo.

## What does pityriasis alba look like?

- most common in children aged **3–16**;
- on the cheeks, forehead and chin, sometimes the shoulders and arms;
- patches are **paler, but not fully white**, with blurred edges;
- fine **dry scale** on the surface, sometimes slightly pink at first;
- usually not itchy, or only mildly;
- more noticeable in **winter** (dry skin) and **summer** (when the skin around tans).

It most often affects children with **dry or atopic skin**: [Atopic dermatitis in children](/en/articles/art-bolalarda-atopik-dermatit). The skin is mildly inflamed and makes less pigment in that spot for a while.

## How is it different from vitiligo?

This is what worries parents most:

- **Vitiligo**: patches are **milk-white** with **sharp edges** and **no scale**, often around the eyes, mouth and on the hands, and they may grow. More: [Signs of vitiligo](/en/articles/art-vitiligo-belgilari).
- **Pityriasis alba**: paler patches with blurred edges and fine scale, mainly on the face, and they do not spread.

At the examination the doctor looks at the skin under a **Wood’s lamp** (an ultraviolet lamp): vitiligo glows bright white, pityriasis alba does not.

## Other causes

- **Pityriasis versicolor**: more common in teenagers, on the chest and back, caused by a yeast: [Pityriasis versicolor](/en/articles/art-rang-barang-temiratki).
- **Post-inflammatory lightening**: pale marks left after eczema or a rash.
- **Birthmark**: present from birth and unchanged.

## Are worms to blame?

Linking white patches to worms is a common folk belief. But no link between pityriasis alba and worms has been **scientifically shown**. Giving worm medicine without tests will not clear the patches. If a child has tummy pain, poor appetite or an itchy bottom, that is a separate question for the paediatrician.

## How to care for it

Pityriasis alba usually fades by itself within months, sometimes 1–2 years. Care focuses on dryness:

1. Wash the face with a **gentle**, soap-free cleanser, not very hot water.
2. Apply a **moisturiser (emollient)** once or twice a day, especially after washing.
3. Outdoors, **SPF 30–50**: if the surrounding skin doesn’t tan, the patches show less.
4. If there is redness and itching, a doctor may prescribe a mild cream for a short course.

Don’t put steroid creams on a child’s skin without a doctor’s advice. On winter care: [Winter skin care](/en/articles/art-qishda-teri-parvarishi).

## When to see a doctor

- patches are **milk-white** with sharp edges;
- patches are **growing** or new ones appear quickly;
- white patches appear around the eyes, mouth, on the hands or genitals;
- patches itch badly or have not changed after 2–3 months of care.

Paediatric dermatologist: [Paediatric dermatologist in Fergana](/en/fargona/bolalar-dermatologi), [Paediatric dermatologist in Kokand](/en/qoqon/bolalar-dermatologi). If vitiligo is confirmed: [Vitiligo treatment in Fergana](/en/fargona/vitiligo-davolash), [Vitiligo treatment in Kokand](/en/qoqon/vitiligo-davolash).

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const PITYRIASIS_ALBA_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Bola yuzidagi oq dog‘lar: ko‘pincha bu xavfsiz oq temiratki (pitiriaz alba). Vitiligodan qanday farqlanadi, Vud chirog‘i, gijja haqidagi afsona, namlantiruvchi parvarish va qachon bolalar dermatologiga borish.',
    body: uzBody(),
    keyTakeaways: [
      'Bola yuzidagi xira chegarali, po‘stli oqish dog‘lar ko‘pincha oq temiratki',
      'Vitiligoda dog‘lar sutdek oq, chegarasi aniq va po‘st yo‘q',
      'Vud chirog‘i bilan ko‘rik tashxisni aniqlashtiradi',
      'Gijja bilan bog‘liqligi ilmiy tasdiqlanmagan',
      'Namlantiruvchi krem va SPF — asosiy parvarish; dog‘lar vaqt o‘tib o‘tadi',
    ],
    tags: ['Oq dog‘lar', 'Pitiriaz alba', 'Vitiligo', 'Bolalar terisi', 'Bolalar dermatologi', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Dog‘lar sutdek oq va chegarasi aniq bo‘lsa',
      'Dog‘lar kattalashsa yoki ko‘paysa',
      'Ko‘z, og‘iz atrofi yoki qo‘llarda oq dog‘ bo‘lsa',
      '2–3 oy parvarishdan keyin ham o‘zgarmasa',
    ],
    faq: [
      {
        question: 'Oq temiratki yuqadimi?',
        answer:
          'Yo‘q. Oq temiratki infeksiya emas, u quruq va sezgir terining xususiyati. Bola bog‘cha va maktabga bemalol borishi mumkin.',
      },
      {
        question: 'Dog‘lar qachon yo‘qoladi?',
        answer:
          'Odatda bir necha oyda, ba’zan 1–2 yilda, ko‘pincha o‘smirlik yoshiga kelib butunlay o‘tadi. Namlantiruvchi krem va quyoshdan himoya bu jarayonni tezlashtiradi va dog‘larni kamroq ko‘rinadigan qiladi.',
      },
      {
        question: 'Vitiligo emasligini qanday bilsa bo‘ladi?',
        answer:
          'Vitiligoda dog‘lar sutdek oppoq, chegarasi aniq va po‘st tashlamaydi. Aniq javobni dermatolog ko‘rik va Vud chirog‘i yordamida beradi — bu tez va og‘riqsiz tekshiruv.',
      },
    ],
  },
  ru: {
    summary:
      'Белые пятна на лице у ребёнка: чаще всего это безобидный белый лишай (питириаз альба). Как отличить от витилиго, лампа Вуда, миф о глистах, увлажняющий уход и когда идти к детскому дерматологу.',
    body: ruBody(),
    keyTakeaways: [
      'Беловатые шелушащиеся пятна с размытыми краями на лице у ребёнка — чаще белый лишай',
      'При витилиго пятна молочно-белые, с чёткими краями и без шелушения',
      'Осмотр под лампой Вуда уточняет диагноз',
      'Связь с глистами научно не подтверждена',
      'Увлажняющий крем и SPF — основа ухода; со временем пятна проходят',
    ],
    tags: ['Белые пятна', 'Питириаз альба', 'Витилиго', 'Детская кожа', 'Детский дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Пятна молочно-белые с чёткими краями',
      'Пятна увеличиваются или их становится больше',
      'Белые пятна вокруг глаз, рта или на руках',
      'Нет изменений после 2–3 месяцев ухода',
    ],
    faq: [
      {
        question: 'Белый лишай заразен?',
        answer:
          'Нет. Белый лишай — не инфекция, а особенность сухой и чувствительной кожи. Ребёнок может спокойно ходить в детский сад и школу.',
      },
      {
        question: 'Когда пятна пройдут?',
        answer:
          'Обычно за несколько месяцев, иногда за 1–2 года, часто полностью к подростковому возрасту. Увлажняющий крем и защита от солнца ускоряют процесс и делают пятна менее заметными.',
      },
      {
        question: 'Как понять, что это не витилиго?',
        answer:
          'При витилиго пятна молочно-белые, с чёткими границами и не шелушатся. Точный ответ даст дерматолог при осмотре с лампой Вуда — это быстрое и безболезненное обследование.',
      },
    ],
  },
  en: {
    summary:
      'White patches on a child’s face are most often harmless pityriasis alba. How to tell it from vitiligo, the Wood’s lamp, the worms myth, moisturising care and when to see a paediatric dermatologist.',
    body: enBody(),
    keyTakeaways: [
      'Pale, flaky, blurred patches on a child’s face are usually pityriasis alba',
      'In vitiligo the patches are milk-white, sharp-edged and not flaky',
      'A Wood’s lamp examination clarifies the diagnosis',
      'No link with worms has been scientifically shown',
      'Moisturiser and SPF are the core of care; the patches fade with time',
    ],
    tags: ['White patches', 'Pityriasis alba', 'Vitiligo', 'Child skin', 'Paediatric dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Patches are milk-white with sharp edges',
      'Patches grow or multiply',
      'White patches around the eyes, mouth or on the hands',
      'No change after 2–3 months of care',
    ],
    faq: [
      {
        question: 'Is pityriasis alba contagious?',
        answer:
          'No. It is not an infection but a feature of dry, sensitive skin. Your child can go to kindergarten and school as usual.',
      },
      {
        question: 'When will the patches go?',
        answer:
          'Usually within months, sometimes 1–2 years, and often completely by the teenage years. Moisturiser and sun protection speed this up and make the patches less visible.',
      },
      {
        question: 'How can I tell it isn’t vitiligo?',
        answer:
          'Vitiligo patches are milk-white, sharp-edged and not flaky. A dermatologist gives a clear answer with an examination and a Wood’s lamp, which is quick and painless.',
      },
    ],
  },
};

export const PITYRIASIS_ALBA_ARTICLE: Article = {
  id: 'art-bolalarda-oq-doglar',
  slug: 'bolalarda-oq-doglar',
  title: {
    uz: 'Bola yuzidagi oq dog‘lar: oq temiratki yoki vitiligo?',
    ru: 'Белые пятна на лице у ребёнка: белый лишай или витилиго?',
    en: 'White Patches on a Child’s Face: Pityriasis Alba or Vitiligo?',
  },
  summary: {
    uz: PITYRIASIS_ALBA_ARTICLE_CATALOG.uz.summary,
    ru: PITYRIASIS_ALBA_ARTICLE_CATALOG.ru.summary,
    en: PITYRIASIS_ALBA_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: PITYRIASIS_ALBA_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: PITYRIASIS_ALBA_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: PITYRIASIS_ALBA_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: "Murodov Muhammadsolih Azamat o'g'li",
    ru: 'Муродов Мухаммадсолих Азамат угли',
    en: 'Muhammadsolih Azamat ugli Murodov',
  },
  date: '2026-12-16',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
