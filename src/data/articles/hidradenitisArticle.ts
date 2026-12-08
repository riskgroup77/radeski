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
 * Hidradenitis suppurativa: recurring painful lumps in the armpits, groin, under the breasts and
 * on the buttocks. A chronic inflammatory disease of the hair follicle, not an infection and not
 * poor hygiene. How it differs from ordinary boils, why early diagnosis matters (tunnels and
 * scars), risk factors (smoking, weight, family), what a dermatologist offers by stage: topical
 * and oral treatment, biologic therapy, surgery for tunnels, laser hair removal as an add-on, and
 * self-care. No cure claims, no prices.
 */

const COVER = {
  uz: '/articles/gidradenit-cover-uz.jpg',
  ru: '/articles/gidradenit-cover-ru.jpg',
  en: '/articles/gidradenit-cover-en.jpg',
};

function uzBody(): string {
  return `Qo‘ltiq ostida, chovda yoki ko‘krak ostida yil davomida qayta-qayta og‘riqli “chipqonlar” chiqadimi? Ular yorilib, yiring chiqaradi, bitadi, keyin yana o‘sha joyda paydo bo‘ladi. Bu ko‘pincha oddiy chipqon emas, balki **gidradenit** (yiringli gidradenit) — surunkali teri kasalligi. Uni erta aniqlash muhim, chunki vaqt o‘tishi bilan teri ostida yo‘llar va chandiqlar paydo bo‘ladi.

## Gidradenit nima?

Gidradenit — soch follikulining surunkali yallig‘lanishi. Follikul tiqilib, yoriladi, atrofida chuqur yallig‘lanish rivojlanadi. Muhim faktlar:

- bu **infeksiya emas** va **yuqumli emas**;
- **gigiyena yetishmasligidan emas** — ko‘p bemorlar o‘zini noto‘g‘ri ayblaydi;
- ko‘pincha **o‘smirlik yoki 20–30 yoshda** boshlanadi, ayollarda ko‘proq;
- xavfni oshiradi: **chekish**, ortiqcha vazn, oilada shunday kasallik bo‘lishi, ishqalanish va ter.

## Qayerda va qanday ko‘rinadi?

Teri burmalari: **qo‘ltiq osti, chov, ko‘krak osti, dumba va oraliq**. Belgilari:

- teri ostida og‘riqli, chuqur tugunlar;
- yiringli o‘choqlar, ular yorilib, hidli suyuqlik chiqaradi;
- bir joyda takrorlanish;
- vaqt o‘tishi bilan — teri ostidagi **yo‘llar (fistulalar)**, ikki uchli “qora nuqtalar” va arqonsimon chandiqlar.

## Oddiy chipqondan farqi

Oddiy chipqon tasodifiy joyda bir marta chiqadi va davodan keyin izsiz o‘tadi: [Chipqon va follikulit](/uz/articles/art-chipqon-follikulit). Gidradenitga shubha quyidagilarda tug‘iladi:

- yilda **2 martadan ko‘p** takrorlansa;
- doim **bir xil joylarda** — qo‘ltiq, chov, ko‘krak osti;
- antibiotik kursidan keyin yana qaytsa.

Teri burmalaridagi oddiy qizarish va bichilish boshqa holat: [Teri burmalaridagi bichilish](/uz/articles/art-teri-burmalari-bichilish).

## Qanday davolanadi?

Davo bosqichga qarab dermatolog tomonidan tanlanadi. Maqsad — yangi o‘choqlarni kamaytirish, og‘riqni yengillatish va yo‘llar paydo bo‘lishining oldini olish:

- **Yengil bosqich** — antiseptik yuvish vositalari, mahalliy antibiotik yoki boshqa malhamlar, ba’zan qisqa tabletka kursi.
- **O‘rta bosqich** — uzoqroq tabletka kurslari, kerak bo‘lsa gormonal yoki boshqa tizimli davo.
- **Og‘ir bosqich** — **biologik (immunobiologik) terapiya** — yallig‘lanishning o‘zini nishonga oladigan zamonaviy dorilar: [Immunobiologik terapiya](/uz/services/dermatologiya/immunobiologik-terapiya).
- **Jarrohlik** — og‘riqli o‘choqni ochish, teri ostidagi yo‘llarni ochish yoki olib tashlash: [Dermatoxirurgiya](/uz/services/hirurgicheskaya-dermatologiya).
- **Lazer epilyatsiya** — yengil bosqichda qo‘shimcha usul sifatida yangi o‘choqlarni kamaytirishi mumkin: [Lazer epilyatsiya](/uz/services/lazernaya-epilyaciya).

Gidradenitni butunlay davolab bo‘lmaydi, lekin to‘g‘ri davo bilan ko‘pchilik bemorlarda kasallik sezilarli darajada tinchlanadi.

## O‘zingiz nima qila olasiz?

1. **Chekishni tashlang** — bu kasallik kechishiga eng kuchli ta’sir qiladigan omillardan biri.
2. Ortiqcha vazn bo‘lsa — hatto biroz ozish ham o‘choqlarni kamaytiradi.
3. **Keng, paxta kiyim**; qattiq choklar va tor ichki kiyimdan saqlaning.
4. Qo‘ltiq ostini **ustara bilan qirmang** — ta’sirlanish kuchayadi.
5. O‘choqlarni **siqmang va o‘zingiz teshmang**.
6. Og‘riqli o‘choqqa iliq kompress vaqtincha yengillik beradi.

## Qachon shifokorga?

- bir xil joyda chipqonlar **qayta-qayta** chiqsa;
- o‘choq juda og‘riqli, kattalashib borsa yoki isitma bo‘lsa;
- teri ostida yo‘llar, doimiy suyuqlik ajralishi yoki chandiqlar paydo bo‘lsa;
- kasallik ish, sport yoki kayfiyatga ta’sir qilsa.

Dermatolog qabuli: [Dermatolog Farg‘onada](/uz/fargona/dermatolog), [Dermatolog Qo‘qonda](/uz/qoqon/dermatolog). Xizmat haqida: [Dermatologiya](/uz/services/dermatologiya).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `В подмышках, в паху или под грудью снова и снова появляются болезненные «фурункулы»? Они вскрываются, выделяют гной, заживают и потом возникают на том же месте. Чаще всего это не обычный фурункул, а **гидраденит** (гнойный гидраденит, акне инверса) — хроническое заболевание кожи. Важно распознать его рано: со временем под кожей образуются ходы и рубцы.

## Что такое гидраденит?

Гидраденит — хроническое воспаление волосяного фолликула. Фолликул закупоривается и разрывается, вокруг развивается глубокое воспаление. Важно знать:

- это **не инфекция** и **не заразно**;
- это **не от плохой гигиены** — многие пациенты напрасно винят себя;
- часто начинается **в подростковом возрасте или в 20–30 лет**, у женщин чаще;
- риск повышают: **курение**, лишний вес, такое же заболевание у родственников, трение и пот.

## Где и как проявляется?

Складки кожи: **подмышки, пах, под грудью, ягодицы и промежность**. Признаки:

- болезненные глубокие узлы под кожей;
- гнойные очаги, которые вскрываются с неприятно пахнущим отделяемым;
- повторение на одном и том же месте;
- со временем — **ходы (свищи)** под кожей, двойные «чёрные точки» и тяжистые рубцы.

## Чем отличается от обычного фурункула

Обычный фурункул появляется однократно в случайном месте и после лечения проходит без следа: [Фурункул и фолликулит](/ru/articles/art-chipqon-follikulit). Гидраденит заподозрить стоит, если:

- очаги появляются **чаще 2 раз в год**;
- всегда **в одних и тех же местах** — подмышки, пах, под грудью;
- возвращаются после курса антибиотиков.

Простое покраснение и опрелость в складках — другое состояние: [Опрелость в складках кожи](/ru/articles/art-teri-burmalari-bichilish).

## Как лечат?

Лечение подбирает дерматолог в зависимости от стадии. Цель — уменьшить число новых очагов, облегчить боль и не допустить образования ходов:

- **Лёгкая стадия** — антисептические средства для мытья, местный антибиотик или другие мази, иногда короткий курс таблеток.
- **Средняя стадия** — более длительные курсы таблеток, при необходимости гормональная или другая системная терапия.
- **Тяжёлая стадия** — **биологическая (иммунобиологическая) терапия** — современные препараты, действующие на само воспаление: [Иммунобиологическая терапия](/ru/services/dermatologiya/immunobiologik-terapiya).
- **Хирургия** — вскрытие болезненного очага, вскрытие или удаление ходов под кожей: [Дерматохирургия](/ru/services/hirurgicheskaya-dermatologiya).
- **Лазерная эпиляция** — на лёгкой стадии как дополнительный метод может уменьшить число новых очагов: [Лазерная эпиляция](/ru/services/lazernaya-epilyaciya).

Вылечить гидраденит навсегда нельзя, но при правильном лечении у большинства пациентов болезнь заметно затихает.

## Что можно сделать самому?

1. **Бросить курить** — один из самых сильных факторов, влияющих на течение болезни.
2. При лишнем весе даже небольшое похудение уменьшает число очагов.
3. **Свободная хлопковая одежда**; избегайте грубых швов и тесного белья.
4. **Не брейте подмышки станком** — раздражение усиливается.
5. **Не выдавливайте и не вскрывайте** очаги сами.
6. Тёплый компресс на болезненный очаг временно облегчает состояние.

## Когда к врачу?

- фурункулы на одном месте появляются **снова и снова**;
- очаг очень болезненный, растёт или есть температура;
- появились ходы под кожей, постоянное отделяемое или рубцы;
- болезнь мешает работе, спорту или влияет на настроение.

Приём дерматолога: [Дерматолог в Фергане](/ru/fargona/dermatolog), [Дерматолог в Коканде](/ru/qoqon/dermatolog). Об услуге: [Дерматология](/ru/services/dermatologiya).

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Do painful “boils” keep coming back in your armpits, groin or under the breasts? They burst, drain pus, heal, and then appear again in the same place. Most often this is not an ordinary boil but **hidradenitis suppurativa**, a chronic skin disease. Recognising it early matters, because over time tunnels and scars form under the skin.

## What is hidradenitis suppurativa?

It is a chronic inflammation of the hair follicle. The follicle becomes blocked and ruptures, and deep inflammation develops around it. Key facts:

- it is **not an infection** and **not contagious**;
- it is **not caused by poor hygiene**; many patients wrongly blame themselves;
- it often starts **in the teens or at 20–30**, and is more common in women;
- the risk is raised by **smoking**, excess weight, a family history, friction and sweat.

## Where does it appear and what does it look like?

In skin folds: **armpits, groin, under the breasts, buttocks and perineum**. Signs:

- painful, deep lumps under the skin;
- abscesses that burst with a foul-smelling discharge;
- recurrence in the same spots;
- over time, **tunnels (sinus tracts)** under the skin, double “blackheads” and rope-like scars.

## How it differs from an ordinary boil

An ordinary boil appears once in a random spot and clears without a trace after treatment: [Boils and folliculitis](/en/articles/art-chipqon-follikulit). Suspect hidradenitis if:

- lumps appear **more than twice a year**;
- always in **the same places**: armpits, groin, under the breasts;
- they come back after a course of antibiotics.

Simple redness and chafing in the folds is a different condition: [Intertrigo](/en/articles/art-teri-burmalari-bichilish).

## How is it treated?

A dermatologist chooses treatment by stage. The aims are fewer new lumps, less pain and preventing tunnels:

- **Mild**: antiseptic washes, a topical antibiotic or other creams, sometimes a short course of tablets.
- **Moderate**: longer courses of tablets and, if needed, hormonal or other systemic treatment.
- **Severe**: **biologic therapy**, modern medicines that target the inflammation itself: [Immunobiologic therapy](/en/services/dermatologiya/immunobiologik-terapiya).
- **Surgery**: draining a painful abscess, opening or removing the tunnels under the skin: [Dermatologic surgery](/en/services/hirurgicheskaya-dermatologiya).
- **Laser hair removal**: in mild disease, as an add-on, it may reduce new lumps: [Laser hair removal](/en/services/lazernaya-epilyaciya).

Hidradenitis cannot be cured for good, but with the right treatment it settles markedly in most patients.

## What you can do yourself

1. **Stop smoking**: one of the strongest influences on how the disease behaves.
2. If you are overweight, even modest weight loss means fewer lumps.
3. **Loose cotton clothing**; avoid rough seams and tight underwear.
4. **Don’t shave your armpits with a razor**: it adds irritation.
5. **Don’t squeeze or lance** lumps yourself.
6. A warm compress on a painful lump gives temporary relief.

## When to see a doctor

- boils keep coming back **in the same place**;
- a lump is very painful, growing, or you have a fever;
- tunnels under the skin, constant discharge or scars appear;
- the disease affects your work, sport or mood.

Dermatologist visits: [Dermatologist in Fergana](/en/fargona/dermatolog), [Dermatologist in Kokand](/en/qoqon/dermatolog). About the service: [Dermatology](/en/services/dermatologiya).

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const HIDRADENITIS_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Qo‘ltiq osti, chov va ko‘krak ostida takrorlanadigan og‘riqli chipqonlar: gidradenit nima, oddiy chipqondan farqi, bosqichlar bo‘yicha davo, jarrohlik va biologik terapiya hamda o‘zingiz nima qila olasiz.',
    body: uzBody(),
    keyTakeaways: [
      'Bir joyda qayta-qayta chiqadigan chipqonlar gidradenit bo‘lishi mumkin',
      'Bu infeksiya ham, gigiyena muammosi ham emas — surunkali yallig‘lanish',
      'Erta davo teri ostidagi yo‘llar va chandiqlarning oldini oladi',
      'Davo bosqichga qarab: malham va tabletkadan biologik terapiya va jarrohlikkacha',
      'Chekishni tashlash va ishqalanishni kamaytirish kasallikni tinchlantiradi',
    ],
    tags: ['Gidradenit', 'Qo‘ltiq ostida chipqon', 'Teri yallig‘lanishi', 'Dermatoxirurgiya', 'Dermatolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Chipqonlar bir joyda qayta-qayta chiqsa',
      'O‘choq juda og‘riqli yoki isitma bo‘lsa',
      'Teri ostida yo‘llar yoki chandiqlar paydo bo‘lsa',
      'Kasallik hayot sifatiga ta’sir qilsa',
    ],
    faq: [
      {
        question: 'Gidradenit yuqadimi?',
        answer:
          'Yo‘q. Gidradenit infeksiya emas, u soch follikulining surunkali yallig‘lanishi. Oila a’zolariga yoki sherigingizga yuqmaydi.',
      },
      {
        question: 'Antibiotik ichganda o‘tadi, keyin qaytadi. Nega?',
        answer:
          'Antibiotik yallig‘lanishni vaqtincha kamaytiradi, lekin kasallikning o‘zi surunkali. Shuning uchun dermatolog uzoq muddatli reja tuzadi: qo‘llab-quvvatlovchi davo, kerak bo‘lsa biologik terapiya yoki jarrohlik.',
      },
      {
        question: 'Qo‘ltiq ostini qirish mumkinmi?',
        answer:
          'Ustara bilan qirish terini ta’sirlaydi va yangi o‘choqlarga sabab bo‘lishi mumkin. Lazer epilyatsiya yengil bosqichda qo‘shimcha usul sifatida yaxshiroq tanlov bo‘lishi mumkin — buni shifokor bilan kelishing.',
      },
    ],
  },
  ru: {
    summary:
      'Повторяющиеся болезненные фурункулы в подмышках, паху и под грудью: что такое гидраденит, чем он отличается от обычного фурункула, лечение по стадиям, хирургия и биологическая терапия и что можно сделать самому.',
    body: ruBody(),
    keyTakeaways: [
      'Фурункулы, которые снова и снова появляются на одном месте, могут быть гидраденитом',
      'Это не инфекция и не проблема гигиены, а хроническое воспаление',
      'Раннее лечение предотвращает ходы под кожей и рубцы',
      'Лечение по стадиям: от мазей и таблеток до биологической терапии и хирургии',
      'Отказ от курения и меньше трения помогают болезни затихнуть',
    ],
    tags: ['Гидраденит', 'Фурункул в подмышке', 'Воспаление кожи', 'Дерматохирургия', 'Дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Фурункулы снова и снова на одном месте',
      'Очаг очень болезненный или есть температура',
      'Появились ходы под кожей или рубцы',
      'Болезнь влияет на качество жизни',
    ],
    faq: [
      {
        question: 'Гидраденит заразен?',
        answer:
          'Нет. Гидраденит — не инфекция, а хроническое воспаление волосяного фолликула. Членам семьи и партнёру он не передаётся.',
      },
      {
        question: 'На антибиотиках проходит, потом возвращается. Почему?',
        answer:
          'Антибиотик временно уменьшает воспаление, но сама болезнь хроническая. Поэтому дерматолог составляет долгосрочный план: поддерживающее лечение, при необходимости биологическая терапия или хирургия.',
      },
      {
        question: 'Можно ли брить подмышки?',
        answer:
          'Бритьё станком раздражает кожу и может провоцировать новые очаги. Лазерная эпиляция на лёгкой стадии как дополнительный метод может быть лучшим выбором — обсудите это с врачом.',
      },
    ],
  },
  en: {
    summary:
      'Recurring painful boils in the armpits, groin and under the breasts: what hidradenitis suppurativa is, how it differs from an ordinary boil, treatment by stage including surgery and biologics, and what you can do yourself.',
    body: enBody(),
    keyTakeaways: [
      'Boils that keep returning in the same place may be hidradenitis suppurativa',
      'It is not an infection or a hygiene problem but chronic inflammation',
      'Early treatment prevents tunnels under the skin and scarring',
      'Treatment by stage: from creams and tablets to biologics and surgery',
      'Stopping smoking and reducing friction help the disease settle',
    ],
    tags: ['Hidradenitis suppurativa', 'Armpit boils', 'Skin inflammation', 'Dermatologic surgery', 'Dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Boils keep returning in the same place',
      'A lump is very painful or you have a fever',
      'Tunnels under the skin or scars appear',
      'The disease affects your quality of life',
    ],
    faq: [
      {
        question: 'Is hidradenitis contagious?',
        answer:
          'No. Hidradenitis is not an infection but a chronic inflammation of the hair follicle. It does not pass to family members or a partner.',
      },
      {
        question: 'It clears on antibiotics and then returns. Why?',
        answer:
          'Antibiotics calm the inflammation for a while, but the disease itself is chronic. A dermatologist therefore makes a long-term plan: maintenance treatment and, if needed, biologics or surgery.',
      },
      {
        question: 'Can I shave my armpits?',
        answer:
          'Razor shaving irritates the skin and can trigger new lumps. In mild disease, laser hair removal as an add-on may be a better option; discuss it with your doctor.',
      },
    ],
  },
};

export const HIDRADENITIS_ARTICLE: Article = {
  id: 'art-gidradenit',
  slug: 'gidradenit',
  title: {
    uz: 'Gidradenit: qo‘ltiq ostida takrorlanadigan chipqonlar',
    ru: 'Гидраденит: повторяющиеся фурункулы в подмышках и паху',
    en: 'Hidradenitis Suppurativa: Recurring Armpit and Groin Boils',
  },
  summary: {
    uz: HIDRADENITIS_ARTICLE_CATALOG.uz.summary,
    ru: HIDRADENITIS_ARTICLE_CATALOG.ru.summary,
    en: HIDRADENITIS_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: HIDRADENITIS_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: HIDRADENITIS_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: HIDRADENITIS_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Baxriddinov Zuxriddin Muxiddinovich',
    ru: 'Бахриддинов Зухриддин Мухиддинович',
    en: 'Zuxriddin Muxiddinovich Baxriddinov',
  },
  date: '2026-12-10',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
