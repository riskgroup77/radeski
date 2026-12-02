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
 * Intertrigo in adults: redness and soreness in skin folds (under the breasts, groin, belly fold,
 * armpits, between the toes) from moisture, heat and friction — winter too, under warm layers.
 * Risk factors (excess weight, diabetes, sweating, incontinence, bedridden relatives). The
 * frequent complications (candida, bacteria, erythrasma, tinea) that need a test and a specific
 * treatment, daily care that works, what to avoid, and why recurrent fold rash is a reason to
 * check blood sugar. Elderly/bedridden care included.
 */

const COVER = {
  uz: '/articles/teri-burmalari-bichilish-cover-uz.jpg',
  ru: '/articles/teri-burmalari-bichilish-cover-ru.jpg',
  en: '/articles/teri-burmalari-bichilish-cover-en.jpg',
};

function uzBody(): string {
  return `Ko‘krak ostida, chovda, qorin burmasida yoki oyoq barmoqlari orasida qizarish, achishish va namlanish — bu **intertrigo**, ya’ni teri burmalaridagi bichilish. Ko‘pchilik uni yoz muammosi deb biladi, lekin qishda ham issiq, qalin kiyim ostida ter va ishqalanish uni qo‘zg‘atadi. Bichilish o‘zi og‘ir kasallik emas, lekin unga ko‘pincha **zamburug‘ yoki bakteriya** qo‘shiladi va shunda oddiy parvarish yetmaydi.

## Nega paydo bo‘ladi?

Burmada ikki teri yuzasi bir-biriga tegib turadi: issiqlik, namlik va ishqalanish terining himoya qatlamini buzadi. Xavf oshadi:

- **ortiqcha vazn**, katta ko‘krak, qorin burmasi;
- **qandli diabet** — infeksiya oson qo‘shiladi;
- **ko‘p terlash** (giperhidroz), sintetik va tor kiyim;
- siydikni tuta olmaslik, **yotib qolgan keksa odamlar** va chaqaloqlar;
- uzoq antibiotik yoki gormon qabul qilish.

## Belgilari

- burmaning ikki tomonida **simmetrik qizarish**, achishish, qichishish;
- teri ho‘l, “ho‘llanadigan”, ba’zan yoriqlar;
- og‘ir holatda — yoqimsiz hid, eroziyalar.

## Qachon unga infeksiya qo‘shilgan?

| Belgi | Nima bo‘lishi mumkin |
|---|---|
| Yorqin qizil, chetida **mayda qizil nuqta-pufakchalar** | Kandida (zamburug‘) |
| Chetlari aniq, ko‘tarilgan halqa, markazi och | Teri zamburug‘i (dermatofit) |
| Jigarrang-qizg‘ish, quruq, chegarasi aniq dog‘, kam qichiydi | Eritrazma (bakteriya) |
| Sariq po‘stloq, yiring, kuchli og‘riq, hid | Bakterial infeksiya |

Bularni ajratish uchun dermatolog ko‘rik o‘tkazadi va kerak bo‘lsa **zamburug‘ tahlili** oladi. Har biriga o‘z davosi kerak: zamburug‘ga qarshi vosita bakteriyaga ta’sir qilmaydi va aksincha. Batafsil: [Teri zamburug‘i](/uz/articles/art-teri-zamburugi).

## Kundalik parvarish

1. Burmani kuniga 1–2 marta **iliq suv va yumshoq vosita** bilan yuving.
2. **Yaxshilab quriting** — ishqalamasdan bosib; sovuq rejimdagi fen ham mumkin.
3. Burmalar orasiga **paxta mato** yoki maxsus tasma qo‘ying — terini teriga tegishdan saqlaydi va namlikni shimadi.
4. Shifokor tavsiya qilsa — **rux oksidli** himoya krem yoki maxsus kukun.
5. Paxta, keng kiyim; ko‘krak ostida — to‘g‘ri o‘lchamdagi paxta ichki kiyim.
6. Ortiqcha vaznni kamaytirish va diabetni nazorat qilish qaytalanishni kamaytiradi.

## Qilmang

- spirtli, atirli losyon va **qattiq sovun** ishlatmang;
- qalin, yog‘li kremlarni ho‘l burmaga surtmang — namlikni yopib qo‘yadi;
- **gormonli kremni o‘zingizcha** surtmang — zamburug‘ bo‘lsa, uni kuchaytiradi, burmadagi yupqa teri esa tez yupqalashadi;
- talkni ho‘l teriga sepmang.

## Qachon shifokorga?

- 1 hafta parvarishdan keyin **yaxshilanmasa**;
- chetida mayda nuqtalar, yiring, yoqimsiz hid, og‘riq bo‘lsa;
- **qayta-qayta** bo‘lsa — **qondagi qandni tekshirish** kerak bo‘lishi mumkin;
- qandli diabet, immunitet pasayishi bo‘lsa yoki keksa, yotib qolgan qarindoshda bo‘lsa;
- oyoq barmoqlari orasida yoriq va qizarish bo‘lsa — ayniqsa diabetda: [Diabetda oyoq parvarishi](/uz/articles/art-diabetda-oyoq-parvarishi).

Ko‘p terlash haqida: [Giperhidroz](/uz/articles/art-giperhidroz). Chaqaloqlardagi bichilish: [Taglik dermatiti](/uz/articles/art-taglik-dermatiti).

Dermatolog qabuli: [Dermatolog Farg‘onada](/uz/fargona/dermatolog), [Dermatolog Qo‘qonda](/uz/qoqon/dermatolog).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `Покраснение, жжение и мокнутие под грудью, в паху, в складке живота или между пальцами ног — это **интертриго**, или опрелость в кожных складках. Многие считают это летней проблемой, но и зимой под тёплой плотной одеждой пот и трение её провоцируют. Сама опрелость не тяжёлое заболевание, но к ней часто присоединяются **грибок или бактерии**, и тогда обычного ухода недостаточно.

## Почему появляется?

В складке две поверхности кожи соприкасаются: тепло, влага и трение нарушают защитный слой кожи. Риск выше при:

- **лишнем весе**, большой груди, складке живота;
- **сахарном диабете** — легко присоединяется инфекция;
- **повышенной потливости** (гипергидроз), синтетической и тесной одежде;
- недержании мочи, у **лежачих пожилых людей** и младенцев;
- длительном приёме антибиотиков или гормонов.

## Признаки

- **симметричное покраснение** по обе стороны складки, жжение, зуд;
- кожа влажная, «мокнет», иногда трещины;
- в тяжёлых случаях — неприятный запах, эрозии.

## Когда присоединилась инфекция?

| Признак | Что может быть |
|---|---|
| Ярко-красное, по краю **мелкие красные точки-пузырьки** | Кандида (грибок) |
| Чёткое приподнятое кольцо, центр светлее | Грибок кожи (дерматофит) |
| Коричнево-красноватое, сухое пятно с чёткой границей, мало зудит | Эритразма (бактерия) |
| Жёлтые корки, гной, сильная боль, запах | Бактериальная инфекция |

Чтобы их различить, дерматолог осмотрит кожу и при необходимости возьмёт **анализ на грибок**. Каждому нужно своё лечение: противогрибковое средство не действует на бактерии, и наоборот. Подробнее: [Грибок кожи](/ru/articles/art-teri-zamburugi).

## Ежедневный уход

1. Промывайте складку 1–2 раза в день **тёплой водой и мягким средством**.
2. **Тщательно высушивайте** — промакивая, без трения; можно феном в холодном режиме.
3. Прокладывайте между складками **хлопковую ткань** или специальную полоску — она разделяет кожу и впитывает влагу.
4. По рекомендации врача — защитный крем с **оксидом цинка** или специальная пудра.
5. Хлопковая свободная одежда; под грудью — хлопковое бельё правильного размера.
6. Снижение лишнего веса и контроль диабета уменьшают рецидивы.

## Не делайте

- не используйте спиртовые, ароматизированные лосьоны и **жёсткое мыло**;
- не мажьте густые жирные кремы на мокнущую складку — они запирают влагу;
- **не мажьте гормональный крем самостоятельно** — при грибке он его усиливает, а тонкая кожа складок быстро истончается;
- не присыпайте тальком влажную кожу.

## Когда к врачу?

- нет **улучшения** за неделю ухода;
- по краю мелкие точки, гной, неприятный запах, боль;
- опрелость **повторяется** — возможно, нужно **проверить сахар крови**;
- есть сахарный диабет, сниженный иммунитет, или речь о пожилом лежачем родственнике;
- трещины и покраснение между пальцами ног — особенно при диабете: [Уход за стопами при диабете](/ru/articles/art-diabetda-oyoq-parvarishi).

О повышенной потливости: [Гипергидроз](/ru/articles/art-giperhidroz). Опрелости у малышей: [Пелёночный дерматит](/ru/articles/art-taglik-dermatiti).

Приём дерматолога: [Дерматолог в Фергане](/ru/fargona/dermatolog), [Дерматолог в Коканде](/ru/qoqon/dermatolog).

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Redness, stinging and weeping under the breasts, in the groin, in a belly fold or between the toes is **intertrigo**, a rash in the skin folds. Many people think of it as a summer problem, but in winter too, sweat and friction under warm, thick clothes set it off. Intertrigo itself is not a serious disease, but **yeast or bacteria** often join in, and then ordinary care is not enough.

## Why does it happen?

In a fold, two skin surfaces touch: heat, moisture and friction break down the skin’s protective layer. The risk is higher with:

- **excess weight**, large breasts, a belly fold;
- **diabetes**, which makes infection easier;
- **heavy sweating** (hyperhidrosis), synthetic and tight clothing;
- incontinence, in **bedridden older people** and in babies;
- long courses of antibiotics or steroids.

## Signs

- **symmetrical redness** on both sides of the fold, stinging, itching;
- moist, “weeping” skin, sometimes with cracks;
- in severe cases, an unpleasant smell and raw areas.

## When has infection joined in?

| Sign | What it may be |
|---|---|
| Bright red with **small red dots or pustules** at the edge | Candida (yeast) |
| A sharp, raised ring with a paler centre | Skin fungus (dermatophyte) |
| A brownish-red, dry patch with a sharp border and little itch | Erythrasma (bacterial) |
| Yellow crusts, pus, severe pain, smell | Bacterial infection |

To tell these apart, a dermatologist examines the skin and takes a **fungal test** if needed. Each needs its own treatment: an antifungal does nothing for bacteria, and vice versa. More: [Skin fungus](/en/articles/art-teri-zamburugi).

## Daily care

1. Wash the fold once or twice a day with **warm water and a gentle cleanser**.
2. **Dry thoroughly** by patting, not rubbing; a hairdryer on a cool setting also works.
3. Put **cotton fabric** or a special wicking strip in the fold to keep skin off skin and absorb moisture.
4. If your doctor advises it, a **zinc oxide** barrier cream or a special powder.
5. Loose cotton clothing; under the breasts, a well-fitting cotton bra.
6. Losing excess weight and controlling diabetes reduce recurrences.

## Do not

- use alcohol-based or scented lotions or **harsh soap**;
- apply thick, greasy creams to a weeping fold: they trap moisture;
- **apply a steroid cream on your own**: it makes yeast worse, and the thin skin in folds thins quickly;
- dust talc onto damp skin.

## When to see a doctor

- **no improvement** after a week of care;
- small dots at the edge, pus, a bad smell or pain;
- the rash **keeps coming back**, which may mean **blood sugar should be checked**;
- you have diabetes or weakened immunity, or it is an elderly bedridden relative;
- cracks and redness between the toes, especially with diabetes: [Foot care in diabetes](/en/articles/art-diabetda-oyoq-parvarishi).

On heavy sweating: [Hyperhidrosis](/en/articles/art-giperhidroz). Rash in babies: [Diaper dermatitis](/en/articles/art-taglik-dermatiti).

Book a dermatologist: [Dermatologist in Fergana](/en/fargona/dermatolog), [Dermatologist in Kokand](/en/qoqon/dermatolog).

*This article is for general information. Only a doctor can diagnose and prescribe treatment.*`;
}

export const INTERTRIGO_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Teri burmalaridagi bichilish (intertrigo): ko‘krak osti, chov, qorin burmasi va barmoqlar orasi. Sabablari, zamburug‘ va bakteriya qo‘shilganini qanday bilish, kundalik parvarish va nega qayta-qayta bo‘lsa qandni tekshirish kerak.',
    body: uzBody(),
    keyTakeaways: [
      'Namlik, issiqlik va ishqalanish burmadagi terini shikastlaydi',
      'Ko‘pincha kandida, teri zamburug‘i yoki bakteriya qo‘shiladi',
      'Har bir infeksiyaga o‘z davosi kerak — tahlil muhim',
      'Yuvish, yaxshilab quritish va burmani paxta mato bilan ajratish yordam beradi',
      'Qayta-qayta bo‘lsa, qondagi qandni tekshirish kerak bo‘lishi mumkin',
    ],
    tags: ['Intertrigo', 'Bichilish', 'Teri burmalari', 'Kandida', 'Dermatolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Bir hafta parvarishdan keyin yaxshilanmasa',
      'Chetida mayda nuqtalar, yiring yoki hid bo‘lsa',
      'Bichilish qayta-qayta bo‘lsa',
      'Qandli diabet bo‘lsa yoki keksa yotib qolgan odamda bo‘lsa',
    ],
    faq: [
      {
        question: 'Ko‘krak ostidagi qizarish zamburug‘mi?',
        answer:
          'Ko‘pincha avval oddiy bichilish bo‘ladi, so‘ng unga kandida qo‘shiladi: qizarish yorqin bo‘lib, chetida mayda nuqtalar chiqadi. Aniq bilish uchun dermatolog ko‘rigi va zamburug‘ tahlili kerak.',
      },
      {
        question: 'Bichilishga qaysi krem surtsa bo‘ladi?',
        answer:
          'Infeksiyasiz bichilishda yuvish, quritish va rux oksidli himoya krem yordam beradi. Zamburug‘ yoki bakteriya qo‘shilgan bo‘lsa, aniq vositani shifokor belgilaydi.',
      },
      {
        question: 'Nega bichilish tez-tez qaytadi?',
        answer:
          'Ko‘pincha ortiqcha vazn, ko‘p terlash yoki qandli diabet sabab bo‘ladi. Qayta-qayta bo‘lsa, qondagi qandni tekshirish va sababni bartaraf etish kerak.',
      },
      {
        question: 'Yotib qolgan keksa odamda bichilishning oldini qanday olish mumkin?',
        answer:
          'Holatini muntazam o‘zgartirish, burmalarni toza va quruq saqlash, paxta mato bilan ajratish va siydik tutolmaslikda himoya krem ishlatish. Qizarish yoki yara paydo bo‘lsa, shifokorga ko‘rsating.',
      },
    ],
  },
  ru: {
    summary:
      'Опрелость в кожных складках (интертриго): под грудью, в паху, в складке живота и между пальцами. Причины, как понять, что присоединились грибок или бактерии, ежедневный уход и почему при рецидивах стоит проверить сахар.',
    body: ruBody(),
    keyTakeaways: [
      'Влага, тепло и трение повреждают кожу в складках',
      'Часто присоединяются кандида, грибок кожи или бактерии',
      'Каждой инфекции нужно своё лечение — анализ важен',
      'Помогают промывание, тщательное высушивание и хлопковая прокладка в складке',
      'При частых рецидивах стоит проверить сахар крови',
    ],
    tags: ['Интертриго', 'Опрелость', 'Кожные складки', 'Кандида', 'Дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Нет улучшения за неделю ухода',
      'По краю мелкие точки, гной или запах',
      'Опрелость повторяется',
      'Есть сахарный диабет или речь о лежачем пожилом человеке',
    ],
    faq: [
      {
        question: 'Покраснение под грудью — это грибок?',
        answer:
          'Часто сначала бывает обычная опрелость, затем присоединяется кандида: покраснение становится ярким, по краю появляются мелкие точки. Точно определить поможет осмотр дерматолога и анализ на грибок.',
      },
      {
        question: 'Каким кремом мазать опрелость?',
        answer:
          'При опрелости без инфекции помогают промывание, высушивание и защитный крем с оксидом цинка. Если присоединились грибок или бактерии, конкретное средство назначает врач.',
      },
      {
        question: 'Почему опрелость часто возвращается?',
        answer:
          'Чаще всего из-за лишнего веса, повышенной потливости или сахарного диабета. При частых рецидивах нужно проверить сахар крови и устранить причину.',
      },
      {
        question: 'Как предотвратить опрелости у лежачего пожилого человека?',
        answer:
          'Регулярно менять положение, держать складки чистыми и сухими, прокладывать хлопковую ткань и использовать защитный крем при недержании. При покраснении или ранках покажите врачу.',
      },
    ],
  },
  en: {
    summary:
      'Intertrigo, rash in skin folds: under the breasts, in the groin, belly fold and between the toes. Causes, how to tell when yeast or bacteria have joined in, daily care and why recurrences are a reason to check blood sugar.',
    body: enBody(),
    keyTakeaways: [
      'Moisture, heat and friction damage the skin in folds',
      'Candida, skin fungus or bacteria often join in',
      'Each infection needs its own treatment, so testing matters',
      'Washing, thorough drying and cotton in the fold help',
      'If it keeps coming back, blood sugar may need checking',
    ],
    tags: ['Intertrigo', 'Fold rash', 'Skin folds', 'Candida', 'Dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'No improvement after a week of care',
      'Small dots at the edge, pus or a smell',
      'The rash keeps coming back',
      'You have diabetes, or it is an elderly bedridden person',
    ],
    faq: [
      {
        question: 'Is the redness under my breasts a fungus?',
        answer:
          'Often it starts as plain intertrigo and then candida joins in: the redness turns bright and small dots appear at the edge. A dermatologist’s exam and a fungal test settle it.',
      },
      {
        question: 'Which cream should I use for fold rash?',
        answer:
          'Without infection, washing, drying and a zinc oxide barrier cream help. If yeast or bacteria have joined in, the doctor prescribes the specific product.',
      },
      {
        question: 'Why does it keep coming back?',
        answer:
          'Most often because of excess weight, heavy sweating or diabetes. With frequent recurrences, blood sugar should be checked and the cause addressed.',
      },
      {
        question: 'How do I prevent fold rash in a bedridden older relative?',
        answer:
          'Change their position regularly, keep folds clean and dry, separate them with cotton fabric and use a barrier cream with incontinence. Show any redness or sores to a doctor.',
      },
    ],
  },
};

export const INTERTRIGO_ARTICLE: Article = {
  id: 'art-teri-burmalari-bichilish',
  slug: 'teri-burmalari-bichilish',
  title: {
    uz: 'Teri burmalaridagi bichilish (intertrigo): sabablari va parvarish',
    ru: 'Опрелость в складках кожи (интертриго): причины и уход',
    en: 'Intertrigo: Rash in Skin Folds, Causes and Care',
  },
  summary: {
    uz: INTERTRIGO_ARTICLE_CATALOG.uz.summary,
    ru: INTERTRIGO_ARTICLE_CATALOG.ru.summary,
    en: INTERTRIGO_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: INTERTRIGO_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: INTERTRIGO_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: INTERTRIGO_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Ashurov Dilshod Davlatovich',
    ru: 'Ашуров Дильшод Давлатович',
    en: 'Dr. Dilshod Davlatovich Ashurov',
  },
  date: '2027-01-03',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
