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
 * Diaper dermatitis in babies: why it happens (moisture, urine/stool, friction), the simple
 * routine that clears most cases (frequent changes, air time, zinc barrier, no powder, no
 * scented wipes), and the signs that it is something else — candida (bright red with satellite
 * spots in the folds), bacterial infection, seborrhoeic dermatitis, allergy. Warns against
 * strong steroid creams and home remedies. Paediatric dermatologist links in both branches.
 */

const COVER = {
  uz: '/articles/taglik-dermatiti-cover-uz.jpg',
  ru: '/articles/taglik-dermatiti-cover-ru.jpg',
  en: '/articles/taglik-dermatiti-cover-en.jpg',
};

function uzBody(): string {
  return `Chaqaloqning dumba va chov sohasidagi qizarish — ota-onalar eng ko‘p duch keladigan teri muammolaridan biri. Uni ko‘pincha “bichilish” deyishadi. Aksariyat holatda to‘g‘ri parvarish bilan 2–3 kunda o‘tadi. Lekin ba’zan qizarish zamburug‘ yoki infeksiya bo‘lib chiqadi va boshqa davo talab qiladi.

## Nega paydo bo‘ladi?

Taglik ichida teri doim nam va issiq bo‘ladi. Siydik va najas terini ta’sirlaydi, taglik ishqalaydi — natijada himoya qatlami buziladi. Ko‘proq quyidagi hollarda kuchayadi:

- taglik kam almashtirilsa;
- ich ketishi bo‘lsa yoki tish chiqarayotgan davrda;
- yangi ovqat (qo‘shimcha ovqat) boshlanganda;
- antibiotik ichilganda — zamburug‘ ko‘payishi osonlashadi.

## Oddiy taglik dermatiti qanday ko‘rinadi?

- taglik tegib turgan joylarda — dumba, son, qorin pastida — **qizarish**;
- **burmalar ichi ko‘pincha toza** qoladi, chunki u yerga siydik kam tegadi;
- chaqaloq taglik almashtirishda yoki siyganda bezovtalanishi mumkin.

## Uyda nima qilish kerak?

1. **Taglikni tez-tez almashtiring** — ho‘l bo‘lishi bilan, najasdan keyin darhol.
2. **Iliq suv bilan yuving** yoki atirsiz, spirtsiz salfetka ishlating. Ishqalamang, yumshoq bosib quriting.
3. **Havo vannasi** — har kuni bir necha marta 10–15 daqiqa tagliksiz qoldiring.
4. **Himoya krem** — rux oksidli yoki dekspantenolli kremni har almashtirishda yupqa qatlam qilib surting. Kremni har safar to‘liq artib tashlash shart emas.
5. Taglikni juda qattiq bog‘lamang, o‘lchamini to‘g‘ri tanlang.

**Qilmang:**

- **talk va kraxmal sepmang** — ular namlikda yopishib, terini ko‘proq ishqalaydi, chang esa nafas yo‘liga tushishi mumkin;
- atirli salfetka, sovun va ko‘pikni tez-tez ishlatmang;
- o‘simlik moylari, xalq usullari va **kattalar uchun kremlarni** surtmang;
- **kuchli gormonli kremni o‘zingizcha surtmang** — chaqaloq terisi yupqa, dori oson so‘riladi.

## Qachon bu oddiy bichilish emas?

| Belgi | Nima bo‘lishi mumkin |
|---|---|
| Yorqin qizil, **burmalar ichida ham**, atrofida mayda qizil nuqtalar | Kandida (zamburug‘) — maxsus zamburug‘ga qarshi krem kerak |
| Sariq po‘stloq, yiringli pufakchalar, isitma | Bakterial infeksiya |
| Sarg‘ish-yog‘li po‘st, boshida ham “qazg‘oq” | Seboreyali dermatit |
| Qizarish taglikdan tashqarida ham — yuz, tirsak, tizza burmalari | Atopik dermatit |
| Yara, qonash yoki uzoq o‘tmaydigan toshma | Shifokor ko‘rigi zarur |

## Qachon shifokorga?

- to‘g‘ri parvarishga qaramay **3 kunda yaxshilanmasa**;
- burmalar ichida yorqin qizarish va atrofida mayda nuqtalar bo‘lsa;
- pufak, yiring, yara yoki qonash bo‘lsa;
- chaqaloqda **isitma** bo‘lsa, yaxshi emmayotgan yoki juda bezovta bo‘lsa;
- toshma tez-tez qaytsa.

Bolalar dermatologi toshmani ko‘rib, kerak bo‘lsa zamburug‘ tahlilini oladi va chaqaloqqa mos davo belgilaydi.

Bolalardagi boshqa toshmalar haqida: [Bolalarda teri toshmalari](/uz/articles/art-bolalarda-teri-toshmalari), [Bolalarda atopik dermatit](/uz/articles/art-bolalarda-atopik-dermatit).

Bolalar dermatologi: [Farg‘onada](/uz/fargona/bolalar-dermatologi), [Qo‘qonda](/uz/qoqon/bolalar-dermatologi).

*Ushbu maqola umumiy ma’lumot uchun. Chaqaloqqa dori faqat shifokor belgilaydi. Isitma va holsizlik bo‘lsa, pediatrga murojaat qiling.*`;
}

function ruBody(): string {
  return `Покраснение на попе и в паху у малыша — одна из самых частых проблем, с которыми сталкиваются родители. Чаще всего это **пелёночный дерматит**, в народе — «опрелость». В большинстве случаев при правильном уходе он проходит за 2–3 дня. Но иногда покраснение оказывается грибком или инфекцией и требует другого лечения.

## Почему появляется?

Под подгузником кожа постоянно влажная и тёплая. Моча и кал раздражают кожу, подгузник натирает — защитный слой нарушается. Чаще обостряется, когда:

- подгузник меняют редко;
- есть понос или режутся зубы;
- начинается прикорм;
- ребёнок принимает антибиотики — грибку легче размножаться.

## Как выглядит обычный пелёночный дерматит?

- **покраснение** там, где прилегает подгузник: ягодицы, бёдра, низ живота;
- **глубина складок часто чистая** — туда меньше попадает моча;
- малыш может беспокоиться при смене подгузника или мочеиспускании.

## Что делать дома?

1. **Меняйте подгузник часто** — как только намок, после стула сразу.
2. **Подмывайте тёплой водой** или используйте салфетки без отдушек и спирта. Не трите, промакивайте мягко.
3. **Воздушные ванны** — несколько раз в день оставляйте без подгузника на 10–15 минут.
4. **Защитный крем** — с оксидом цинка или декспантенолом тонким слоем при каждой смене. Полностью стирать крем каждый раз не обязательно.
5. Не затягивайте подгузник слишком туго, подбирайте правильный размер.

**Не делайте:**

- **не используйте тальк и крахмал** — во влаге они комкуются и сильнее натирают, а пыль может попасть в дыхательные пути;
- не пользуйтесь часто ароматизированными салфетками, мылом и пенками;
- не мажьте растительными маслами, народными средствами и **кремами для взрослых**;
- **не мажьте сильный гормональный крем самостоятельно** — кожа малыша тонкая, препарат легко всасывается.

## Когда это не просто опрелость?

| Признак | Что может быть |
|---|---|
| Ярко-красное, **в глубине складок тоже**, вокруг мелкие красные точки | Кандида (грибок) — нужен специальный противогрибковый крем |
| Жёлтые корочки, гнойнички, температура | Бактериальная инфекция |
| Желтоватые жирные чешуйки, «корочки» и на голове | Себорейный дерматит |
| Покраснение и вне подгузника — лицо, локтевые и подколенные складки | Атопический дерматит |
| Язвочки, кровоточивость или долго не проходящая сыпь | Нужен осмотр врача |

## Когда к врачу?

- несмотря на правильный уход, **нет улучшения за 3 дня**;
- яркое покраснение в глубине складок и мелкие точки вокруг;
- пузыри, гной, язвочки или кровоточивость;
- у малыша **температура**, он плохо ест или сильно беспокоится;
- сыпь часто возвращается.

Детский дерматолог осмотрит сыпь, при необходимости возьмёт анализ на грибок и назначит подходящее ребёнку лечение.

О других высыпаниях у детей: [Сыпь у детей](/ru/articles/art-bolalarda-teri-toshmalari), [Атопический дерматит у детей](/ru/articles/art-bolalarda-atopik-dermatit).

Детский дерматолог: [в Фергане](/ru/fargona/bolalar-dermatologi), [в Коканде](/ru/qoqon/bolalar-dermatologi).

*Статья носит информационный характер. Лекарства ребёнку назначает только врач. При температуре и вялости обратитесь к педиатру.*`;
}

function enBody(): string {
  return `Redness on a baby’s bottom and groin is one of the most common problems parents meet. Most often it is **diaper (nappy) dermatitis**. In most cases it clears in 2–3 days with the right care. But sometimes the redness turns out to be a yeast or bacterial infection that needs different treatment.

## Why does it happen?

Under a diaper the skin is constantly damp and warm. Urine and stool irritate it and the diaper rubs, so the protective layer breaks down. It tends to flare when:

- diapers are changed infrequently;
- the baby has diarrhoea or is teething;
- solid food is started;
- the baby is on antibiotics, which makes it easier for yeast to grow.

## What does ordinary diaper dermatitis look like?

- **redness** where the diaper touches: buttocks, thighs, lower belly;
- **the depths of the skin folds are often spared**, because less urine reaches them;
- the baby may fuss during changes or when passing urine.

## What to do at home

1. **Change the diaper often**: as soon as it is wet, and straight after a stool.
2. **Clean with warm water** or wipes without fragrance or alcohol. Do not rub; pat dry gently.
3. **Air time**: several times a day, leave the baby without a diaper for 10–15 minutes.
4. **Barrier cream**: zinc oxide or dexpanthenol, a thin layer at every change. You do not need to wipe it all off each time.
5. Do not fasten the diaper too tightly, and choose the right size.

**Do not:**

- **use talc or starch powder**: they clump when wet and rub more, and the dust can be breathed in;
- use scented wipes, soap or bubble bath often;
- apply plant oils, home remedies or **adult creams**;
- **apply a strong steroid cream on your own**: a baby’s skin is thin and absorbs medicine easily.

## When is it not ordinary diaper rash?

| Sign | What it may be |
|---|---|
| Bright red, **inside the folds too**, with small red dots around it | Candida (yeast): needs a specific antifungal cream |
| Yellow crusts, pustules, fever | Bacterial infection |
| Yellowish greasy scales, with “cradle cap” on the head too | Seborrhoeic dermatitis |
| Redness outside the diaper area too: face, elbow and knee creases | Atopic dermatitis |
| Sores, bleeding or a rash that will not clear | A doctor needs to see it |

## When to see a doctor

- **no improvement in 3 days** despite good care;
- bright redness deep in the folds with small dots around it;
- blisters, pus, sores or bleeding;
- the baby has a **fever**, is feeding poorly or is very unsettled;
- the rash keeps coming back.

A paediatric dermatologist examines the rash, takes a fungal test if needed and prescribes treatment suitable for a baby.

Other rashes in children: [Skin rashes in children](/en/articles/art-bolalarda-teri-toshmalari), [Atopic dermatitis in children](/en/articles/art-bolalarda-atopik-dermatit).

Paediatric dermatologist: [in Fergana](/en/fargona/bolalar-dermatologi), [in Kokand](/en/qoqon/bolalar-dermatologi).

*This article is for general information. Only a doctor should prescribe medicine for a baby. If there is fever or lethargy, contact a paediatrician.*`;
}

export const DIAPER_DERMATITIS_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Chaqaloqlarda taglik dermatiti: nega paydo bo‘ladi, uyda to‘g‘ri parvarish (tez almashtirish, havo vannasi, rux kremi), talk va gormonli krem nega mumkin emas, zamburug‘ va infeksiyani qanday farqlash.',
    body: uzBody(),
    keyTakeaways: [
      'Ko‘p holatda to‘g‘ri parvarish bilan 2–3 kunda o‘tadi',
      'Tez-tez almashtirish, havo vannasi va rux oksidli krem — asosiy davo',
      'Talk, atirli salfetka va kattalar kremlari terini yomonlashtiradi',
      'Burmalar ichidagi yorqin qizarish va mayda nuqtalar — zamburug‘ belgisi',
      'Chaqaloqqa gormonli kremni faqat shifokor belgilaydi',
    ],
    tags: ['Taglik dermatiti', 'Chaqaloq terisi', 'Bichilish', 'Bolalar dermatologi', 'Kandida', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Parvarishga qaramay 3 kunda yaxshilanmasa',
      'Burmalar ichida yorqin qizarish va mayda nuqtalar bo‘lsa',
      'Pufak, yiring, yara yoki qonash bo‘lsa',
      'Isitma bo‘lsa yoki chaqaloq yaxshi emmasa',
    ],
    faq: [
      {
        question: 'Taglik dermatitiga talk sepsa bo‘ladimi?',
        answer:
          'Tavsiya qilinmaydi. Talk namlikda yopishib, terini ko‘proq ishqalaydi, changi esa chaqaloqning nafas yo‘liga tushishi mumkin. Rux oksidli himoya krem yaxshiroq.',
      },
      {
        question: 'Bichilish qancha vaqtda o‘tadi?',
        answer:
          'Oddiy taglik dermatiti to‘g‘ri parvarish bilan odatda 2–3 kunda yaxshilanadi. 3 kunda o‘tmasa, zamburug‘ yoki boshqa sabab bo‘lishi mumkin — shifokorga ko‘rsating.',
      },
      {
        question: 'Zamburug‘ni oddiy bichilishdan qanday farqlasa bo‘ladi?',
        answer:
          'Kandidada qizarish yorqin, burmalar ichida ham bo‘ladi va atrofida mayda qizil nuqtalar chiqadi. Bunda oddiy krem yordam bermaydi, zamburug‘ga qarshi davo kerak.',
      },
      {
        question: 'Gormonli krem surtsam tezroq o‘tadimi?',
        answer:
          'O‘zingizcha surtmang. Chaqaloq terisi yupqa, dori oson so‘riladi, zamburug‘ bo‘lsa esa gormon uni kuchaytiradi. Kerak bo‘lsa, shifokor yengil vositani qisqa muddatga belgilaydi.',
      },
    ],
  },
  ru: {
    summary:
      'Пелёночный дерматит у малышей: почему появляется, правильный уход дома (частая смена, воздушные ванны, цинковый крем), почему нельзя тальк и гормональные кремы, как отличить грибок и инфекцию.',
    body: ruBody(),
    keyTakeaways: [
      'В большинстве случаев проходит за 2–3 дня при правильном уходе',
      'Частая смена, воздушные ванны и крем с оксидом цинка — основа лечения',
      'Тальк, ароматизированные салфетки и взрослые кремы ухудшают кожу',
      'Яркое покраснение в складках с мелкими точками — признак грибка',
      'Гормональный крем малышу назначает только врач',
    ],
    tags: ['Пелёночный дерматит', 'Кожа младенца', 'Опрелости', 'Детский дерматолог', 'Кандида', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Нет улучшения за 3 дня, несмотря на уход',
      'Яркое покраснение в складках и мелкие точки вокруг',
      'Пузыри, гной, язвочки или кровоточивость',
      'Температура или малыш плохо ест',
    ],
    faq: [
      {
        question: 'Можно ли присыпать пелёночный дерматит тальком?',
        answer:
          'Не рекомендуется. Тальк во влаге комкуется и сильнее натирает кожу, а пыль может попасть в дыхательные пути малыша. Лучше защитный крем с оксидом цинка.',
      },
      {
        question: 'Сколько проходит опрелость?',
        answer:
          'Обычный пелёночный дерматит при правильном уходе улучшается за 2–3 дня. Если за 3 дня не прошёл, возможен грибок или другая причина — покажите врачу.',
      },
      {
        question: 'Как отличить грибок от обычной опрелости?',
        answer:
          'При кандиде покраснение яркое, есть и в глубине складок, вокруг появляются мелкие красные точки. Обычный крем тут не помогает, нужно противогрибковое лечение.',
      },
      {
        question: 'Быстрее пройдёт, если намазать гормональным кремом?',
        answer:
          'Не мажьте самостоятельно. Кожа малыша тонкая, препарат легко всасывается, а при грибке гормон его усиливает. При необходимости врач назначит мягкое средство коротким курсом.',
      },
    ],
  },
  en: {
    summary:
      'Diaper dermatitis in babies: why it happens, good home care (frequent changes, air time, zinc cream), why talc and steroid creams are a bad idea, and how to tell yeast or infection apart.',
    body: enBody(),
    keyTakeaways: [
      'Most cases clear in 2–3 days with the right care',
      'Frequent changes, air time and zinc oxide cream are the basis of treatment',
      'Talc, scented wipes and adult creams make the skin worse',
      'Bright redness inside the folds with small dots suggests yeast',
      'Only a doctor should prescribe a steroid cream for a baby',
    ],
    tags: ['Diaper dermatitis', 'Baby skin', 'Nappy rash', 'Paediatric dermatologist', 'Candida', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'No improvement in 3 days despite good care',
      'Bright redness in the folds with small dots around it',
      'Blisters, pus, sores or bleeding',
      'Fever, or the baby is not feeding well',
    ],
    faq: [
      {
        question: 'Can I use talc on diaper rash?',
        answer:
          'It is not recommended. Talc clumps when wet and rubs the skin more, and the dust can be breathed in by the baby. A zinc oxide barrier cream is better.',
      },
      {
        question: 'How long does diaper rash take to clear?',
        answer:
          'Ordinary diaper dermatitis usually improves in 2–3 days with good care. If it has not cleared in 3 days, it may be yeast or another cause: show it to a doctor.',
      },
      {
        question: 'How do I tell yeast from ordinary diaper rash?',
        answer:
          'With candida the redness is bright, reaches deep into the folds and has small red dots around it. An ordinary cream will not help; antifungal treatment is needed.',
      },
      {
        question: 'Will a steroid cream clear it faster?',
        answer:
          'Do not use one on your own. A baby’s skin is thin and absorbs medicine easily, and steroids make yeast worse. If needed, a doctor will prescribe a mild product for a short course.',
      },
    ],
  },
};

export const DIAPER_DERMATITIS_ARTICLE: Article = {
  id: 'art-taglik-dermatiti',
  slug: 'taglik-dermatiti',
  title: {
    uz: 'Chaqaloqlarda taglik dermatiti: parvarish va qachon shifokorga',
    ru: 'Пелёночный дерматит у малышей: уход и когда к врачу',
    en: 'Diaper Dermatitis in Babies: Care and When to See a Doctor',
  },
  summary: {
    uz: DIAPER_DERMATITIS_ARTICLE_CATALOG.uz.summary,
    ru: DIAPER_DERMATITIS_ARTICLE_CATALOG.ru.summary,
    en: DIAPER_DERMATITIS_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: DIAPER_DERMATITIS_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: DIAPER_DERMATITIS_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: DIAPER_DERMATITIS_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Usmanova Mohinabonu Anvarovna',
    ru: 'Усманова Мохинабону Анваровна',
    en: 'Mohinabonu Anvarovna Usmanova',
  },
  date: '2026-12-07',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
