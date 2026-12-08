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
 * Dandruff (pityriasis capitis): flakes from a fast-renewing scalp fed by Malassezia yeast and
 * sebum; why it is worse in winter (dry air, hats, hot showers); how it differs from seborrhoeic
 * dermatitis, scalp psoriasis, ringworm in children and dry scalp; how to use medicated shampoos
 * (ketoconazole, zinc pyrithione, selenium sulphide, salicylic acid, tar) correctly; when a
 * trichologist and trichoscopy are worth it. No cure claims, no prices.
 */

const COVER = {
  uz: '/articles/kepak-perxot-cover-uz.jpg',
  ru: '/articles/kepak-perxot-cover-ru.jpg',
  en: '/articles/kepak-perxot-cover-en.jpg',
};

function uzBody(): string {
  return `Kepak (xalq tilida — perxot) — bosh terisidan mayda oq yoki sarg‘ish po‘stlarning ko‘chishi. Ular yelkaga, qora kiyimga tushadi, ba’zan qichishish bilan birga keladi. Kepak xavfli emas va yuqumli ham emas, lekin noqulay va qaytalanishga moyil. Qishda u ko‘pincha kuchayadi.

## Kepak qayerdan paydo bo‘ladi?

Bosh terisi doim yangilanib turadi, eski hujayralar sezilmay ko‘chadi. Kepakda bu jarayon tezlashadi va hujayralar ko‘zga ko‘rinadigan bo‘laklar bo‘lib ajraladi. Asosiy omillar:

- **Malassezia zamburug‘i** — har bir odam terisida yashaydigan achitqi. U teri yog‘ini parchalaydi, sezgir odamlarda bu ta’sirlanish va po‘st tashlashni kuchaytiradi.
- **Yog‘ ajralishi** — yog‘li bosh terisida kepak ko‘proq.
- **Qish** — quruq havo, issiq dush, uzoq vaqt bosh kiyim kiyish, stress va kam quyosh.

Kepak gigiyena yetishmasligidan emas: uni ko‘pincha sochni toza yuvadigan odamlarda ham ko‘ramiz.

## Kepakmi yoki boshqa kasallik?

Bosh terisida po‘st tashlashning bir nechta sababi bor, va ularning davosi turlicha:

- **Seboreyali dermatit** — kepakning kuchliroq shakli: qizarish, yog‘li sarg‘ish po‘stlar, ko‘pincha qosh, burun yonlari va quloq orqasida ham. Batafsil: [Seboreyali dermatit](/uz/articles/art-seboreyali-dermatit).
- **Bosh terisi psoriazi** — aniq chegarali, qalin kumushrang po‘stli pilakchalar, ko‘pincha soch chegarasidan chiqadi: [Bosh terisi psoriazi](/uz/articles/art-bosh-terisi-psoriazi).
- **Bolalarda temiratki** — dumaloq o‘choq, sochlar sinib qoladi. Bu zamburug‘li infeksiya, shampun bilan o‘tmaydi: [Bolalarda bosh temiratkisi](/uz/articles/art-bolalarda-bosh-temiratkisi).
- **Quruq bosh terisi** — mayda, quruq po‘stlar, qizarishsiz; ko‘pincha juda tez-tez yuvish yoki qattiq shampundan.
- **Kontakt dermatit** — soch bo‘yog‘i yoki yangi vositadan keyin qichishish va qizarish.

Agar qichishish asosiy shikoyat bo‘lsa, bu maqola ham foydali: [Bosh terisi qichishi](/uz/articles/art-bosh-terisi-qichishi).

## Davolovchi shampunni qanday ishlatish kerak?

Dorixonada kepakka qarshi shampunlar bir nechta faol modda bilan bo‘ladi: **ketokonazol** (zamburug‘ga qarshi), **rux piritioni**, **selen sulfidi**, **salitsil kislotasi** (po‘stlarni yumshatadi) va **qatron (degot)**. Ko‘pchilik xato qiladigan joy — ishlatish usuli:

1. Shampunni **bosh terisiga** surting, faqat sochga emas.
2. Ko‘pirtirib, **3–5 daqiqa** qoldiring, keyin yuving.
3. Boshida haftasiga **2–3 marta**, 3–4 hafta davomida ishlating.
4. Yaxshilangach — haftasiga 1 marta, qaytalanmasligi uchun.
5. Bir vosita 4 haftada yordam bermasa, boshqa faol moddali shampunga o‘ting yoki shifokorga murojaat qiling.

Qo‘shimcha maslahatlar: juda issiq suvda yuvmang, bosh kiyimni tez-tez yuving, sochga yog‘li moylarni bosh terisiga ko‘p surtmang — ular Malasseziyani “boqadi”.

## Trixolog nima qiladi?

Qabulda trixolog bosh terisini **trixoskop** bilan kattalashtirib ko‘radi: po‘stlarning turi, qizarish, tomirlar va soch ildizlarining holati kepakni psoriaz, dermatit yoki zamburug‘dan ajratishga yordam beradi. Kerak bo‘lsa zamburug‘ tahlili olinadi. Shundan keyin davo tanlanadi — maxsus shampun, losyon yoki qisqa kurs dori.

Trixologlar: [Trixolog Farg‘onada](/uz/fargona/trixolog), [Trixolog Qo‘qonda](/uz/qoqon/trixolog). Tekshiruv haqida: [Trixoskopiya Farg‘onada](/uz/fargona/trixoskopiya). Xizmat haqida: [Trixologiya markazi](/uz/services/trihologiya-centr-lechenie-volos).

## Qachon mutaxassisga?

- davolovchi shampun **4 hafta** ichida yordam bermasa;
- bosh terisi qizarib, og‘riq, yara yoki qobiqlar paydo bo‘lsa;
- po‘stlar qalin, aniq chegarali bo‘lsa yoki soch chegarasidan chiqsa;
- bolada dumaloq o‘choq va sinib qolgan sochlar bo‘lsa;
- kepak bilan birga soch sezilarli to‘kilsa.

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `Перхоть — это отшелушивание мелких белых или желтоватых чешуек с кожи головы. Они осыпаются на плечи и тёмную одежду, иногда сопровождаются зудом. Перхоть не опасна и не заразна, но неприятна и склонна возвращаться. Зимой она часто усиливается.

## Откуда берётся перхоть?

Кожа головы постоянно обновляется, старые клетки отходят незаметно. При перхоти этот процесс ускоряется, и клетки отделяются заметными хлопьями. Основные факторы:

- **Грибок Malassezia** — дрожжи, которые живут на коже у каждого человека. Они расщепляют кожное сало, и у чувствительных людей это усиливает раздражение и шелушение.
- **Выработка кожного сала** — на жирной коже головы перхоти больше.
- **Зима** — сухой воздух, горячий душ, долгое ношение шапки, стресс и мало солнца.

Перхоть возникает не от плохой гигиены: её часто видим у людей, которые регулярно моют голову.

## Перхоть или другое заболевание?

У шелушения кожи головы несколько причин, и лечатся они по-разному:

- **Себорейный дерматит** — более выраженная форма перхоти: покраснение, жирные желтоватые чешуйки, часто также на бровях, у крыльев носа и за ушами. Подробнее: [Себорейный дерматит](/ru/articles/art-seboreyali-dermatit).
- **Псориаз кожи головы** — чётко очерченные бляшки с плотными серебристыми чешуйками, часто заходят за линию роста волос: [Псориаз кожи головы](/ru/articles/art-bosh-terisi-psoriazi).
- **Стригущий лишай у детей** — округлый очаг, волосы обломаны. Это грибковая инфекция, шампунем не лечится: [Лишай волосистой части головы у детей](/ru/articles/art-bolalarda-bosh-temiratkisi).
- **Сухая кожа головы** — мелкие сухие чешуйки без покраснения; часто от слишком частого мытья или агрессивного шампуня.
- **Контактный дерматит** — зуд и покраснение после краски для волос или нового средства.

Если главная жалоба — зуд, полезна и эта статья: [Зуд кожи головы](/ru/articles/art-bosh-terisi-qichishi).

## Как правильно пользоваться лечебным шампунем?

Аптечные шампуни от перхоти содержат разные активные вещества: **кетоконазол** (против грибка), **пиритион цинка**, **сульфид селена**, **салициловую кислоту** (размягчает чешуйки) и **дёготь**. Главная ошибка — способ применения:

1. Наносите шампунь **на кожу головы**, а не только на волосы.
2. Вспеньте и оставьте на **3–5 минут**, затем смойте.
3. Сначала **2–3 раза в неделю** в течение 3–4 недель.
4. После улучшения — раз в неделю, чтобы не было рецидива.
5. Если средство не помогло за 4 недели, смените активное вещество или обратитесь к врачу.

Дополнительно: не мойте голову очень горячей водой, чаще стирайте шапку, не втирайте много жирных масел в кожу головы — они «подкармливают» Malassezia.

## Что делает трихолог?

На приёме трихолог осматривает кожу головы под увеличением с помощью **трихоскопа**: тип чешуек, покраснение, сосуды и состояние волосяных луковиц помогают отличить перхоть от псориаза, дерматита или грибка. При необходимости берётся анализ на грибок. После этого подбирается лечение — специальный шампунь, лосьон или короткий курс препаратов.

Трихологи: [Трихолог в Фергане](/ru/fargona/trixolog), [Трихолог в Коканде](/ru/qoqon/trixolog). Об исследовании: [Трихоскопия в Фергане](/ru/fargona/trixoskopiya). Об услуге: [Центр трихологии](/ru/services/trihologiya-centr-lechenie-volos).

## Когда к специалисту?

- лечебный шампунь не помог за **4 недели**;
- кожа головы покраснела, появились боль, ранки или корки;
- чешуйки плотные, с чёткими границами или выходят за линию роста волос;
- у ребёнка округлый очаг и обломанные волосы;
- вместе с перхотью заметно выпадают волосы.

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Dandruff is the shedding of small white or yellowish flakes from the scalp. They fall on the shoulders and on dark clothes, sometimes with itching. Dandruff is neither dangerous nor contagious, but it is annoying and tends to come back. In winter it often gets worse.

## Where does dandruff come from?

The scalp renews itself all the time, and old cells normally come off unnoticed. With dandruff the process speeds up and cells come away as visible flakes. The main factors:

- **Malassezia yeast**, which lives on everyone’s skin. It breaks down skin oil, and in sensitive people this increases irritation and flaking.
- **Oil production**: an oily scalp has more dandruff.
- **Winter**: dry air, hot showers, hats worn for hours, stress and little sunlight.

Dandruff is not caused by poor hygiene: we often see it in people who wash their hair regularly.

## Dandruff or something else?

Scalp flaking has several causes, and they are treated differently:

- **Seborrhoeic dermatitis**: a stronger form of dandruff, with redness and greasy yellowish scales, often also on the eyebrows, beside the nose and behind the ears. More: [Seborrhoeic dermatitis](/en/articles/art-seboreyali-dermatit).
- **Scalp psoriasis**: well-defined plaques with thick silvery scale, often running past the hairline: [Scalp psoriasis](/en/articles/art-bosh-terisi-psoriazi).
- **Ringworm in children**: a round patch with broken hairs. It is a fungal infection that shampoo will not clear: [Scalp ringworm in children](/en/articles/art-bolalarda-bosh-temiratkisi).
- **Dry scalp**: fine, dry flakes without redness, often from washing too often or a harsh shampoo.
- **Contact dermatitis**: itching and redness after hair dye or a new product.

If itching is the main complaint, this article helps too: [Itchy scalp](/en/articles/art-bosh-terisi-qichishi).

## How to use a medicated shampoo

Pharmacy anti-dandruff shampoos contain different active ingredients: **ketoconazole** (antifungal), **zinc pyrithione**, **selenium sulphide**, **salicylic acid** (softens scale) and **coal tar**. Most people go wrong in how they use them:

1. Apply the shampoo **to the scalp**, not only to the hair.
2. Lather and leave it on for **3–5 minutes**, then rinse.
3. Start with **2–3 times a week** for 3–4 weeks.
4. Once better, use it once a week to keep dandruff from returning.
5. If one product has not helped in 4 weeks, switch to a different active ingredient or see a doctor.

Also: don’t wash with very hot water, wash your hat often, and don’t rub lots of heavy oils into the scalp, since they “feed” Malassezia.

## What does a trichologist do?

At the visit the trichologist examines the scalp under magnification with a **trichoscope**. The type of scale, redness, vessels and the state of the hair roots help tell dandruff from psoriasis, dermatitis or fungus. A fungal test is taken if needed. Then treatment is chosen: a specific shampoo, a lotion or a short course of medicine.

Trichologists: [Trichologist in Fergana](/en/fargona/trixolog), [Trichologist in Kokand](/en/qoqon/trixolog). About the test: [Trichoscopy in Fergana](/en/fargona/trixoskopiya). About the service: [Trichology centre](/en/services/trihologiya-centr-lechenie-volos).

## When to see a specialist

- a medicated shampoo has not helped in **4 weeks**;
- the scalp is red, sore, or has sores or crusts;
- the scale is thick, well-defined or runs past the hairline;
- a child has a round patch with broken hairs;
- noticeable hair loss comes with the dandruff.

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const DANDRUFF_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Kepak (perxot): nega paydo bo‘ladi va qishda kuchayadi, uni seboreyali dermatit, psoriaz va temiratkidan qanday farqlash, davolovchi shampunni to‘g‘ri ishlatish va qachon trixologga borish.',
    body: uzBody(),
    keyTakeaways: [
      'Kepak yuqumli emas va gigiyena yetishmasligidan emas',
      'Asosiy sabab — Malassezia zamburug‘i, yog‘ ajralishi va qishki omillar',
      'Davolovchi shampun bosh terisiga surtiladi va 3–5 daqiqa qoldiriladi',
      '4 haftada yordam bermasa — boshqa faol modda yoki trixolog',
      'Qalin pilakchalar yoki bolada dumaloq o‘choq — kepak emas, shifokor kerak',
    ],
    tags: ['Kepak', 'Perxot', 'Bosh terisi', 'Seboreyali dermatit', 'Trixolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Shampun 4 hafta ichida yordam bermasa',
      'Qizarish, og‘riq, yara yoki qobiqlar bo‘lsa',
      'Bolada dumaloq o‘choq va sinib qolgan sochlar bo‘lsa',
      'Kepak bilan birga soch sezilarli to‘kilsa',
    ],
    faq: [
      {
        question: 'Kepak soch to‘kilishiga olib keladimi?',
        answer:
          'Oddiy kepak sochni to‘kmaydi. Lekin kuchli qichishish va yallig‘lanish, ayniqsa seboreyali dermatitda, soch to‘kilishini kuchaytirishi mumkin. Ikkalasi birga bo‘lsa, trixologga ko‘rining.',
      },
      {
        question: 'Kepakka qarshi shampunni doim ishlatish kerakmi?',
        answer:
          'Boshida haftasiga 2–3 marta, yaxshilangach haftasiga bir marta ishlatish odatda yetarli. Qolgan kunlarda yumshoq oddiy shampun ishlatsa bo‘ladi.',
      },
      {
        question: 'Bolada kepakka o‘xshash po‘stlar bor, nima qilish kerak?',
        answer:
          'Chaqaloqlarda bu ko‘pincha zararsiz “sut qobig‘i”. Kattaroq bolada dumaloq o‘choq yoki sinib qolgan sochlar bo‘lsa, bu temiratki bo‘lishi mumkin — bolalar dermatologiga ko‘rsating.',
      },
    ],
  },
  ru: {
    summary:
      'Перхоть: почему появляется и усиливается зимой, как отличить её от себорейного дерматита, псориаза и лишая, как правильно пользоваться лечебным шампунем и когда идти к трихологу.',
    body: ruBody(),
    keyTakeaways: [
      'Перхоть не заразна и возникает не от плохой гигиены',
      'Главные причины — грибок Malassezia, кожное сало и зимние факторы',
      'Лечебный шампунь наносят на кожу головы и держат 3–5 минут',
      'Не помог за 4 недели — другое активное вещество или трихолог',
      'Плотные бляшки или округлый очаг у ребёнка — это не перхоть, нужен врач',
    ],
    tags: ['Перхоть', 'Кожа головы', 'Себорейный дерматит', 'Шелушение', 'Трихолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Шампунь не помог за 4 недели',
      'Покраснение, боль, ранки или корки',
      'У ребёнка округлый очаг и обломанные волосы',
      'Вместе с перхотью заметно выпадают волосы',
    ],
    faq: [
      {
        question: 'Может ли перхоть вызвать выпадение волос?',
        answer:
          'Обычная перхоть не вызывает выпадения волос. Но сильный зуд и воспаление, особенно при себорейном дерматите, могут усилить выпадение. Если есть и то и другое, покажитесь трихологу.',
      },
      {
        question: 'Нужно ли пользоваться шампунем от перхоти постоянно?',
        answer:
          'Обычно достаточно 2–3 раз в неделю в начале, а после улучшения — раз в неделю. В остальные дни можно мыть голову мягким обычным шампунем.',
      },
      {
        question: 'У ребёнка чешуйки, похожие на перхоть. Что делать?',
        answer:
          'У младенцев это чаще безобидные «молочные корочки». Если у ребёнка постарше округлый очаг или обломанные волосы, это может быть лишай — покажите его детскому дерматологу.',
      },
    ],
  },
  en: {
    summary:
      'Dandruff: why it appears and worsens in winter, how to tell it from seborrhoeic dermatitis, psoriasis and ringworm, how to use a medicated shampoo properly and when to see a trichologist.',
    body: enBody(),
    keyTakeaways: [
      'Dandruff is not contagious and not caused by poor hygiene',
      'The main drivers are Malassezia yeast, skin oil and winter conditions',
      'Medicated shampoo goes on the scalp and stays for 3–5 minutes',
      'No help in 4 weeks: switch active ingredient or see a trichologist',
      'Thick plaques or a round patch in a child are not dandruff: see a doctor',
    ],
    tags: ['Dandruff', 'Flaky scalp', 'Seborrhoeic dermatitis', 'Scalp care', 'Trichologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'No improvement after 4 weeks of shampoo',
      'Redness, pain, sores or crusts',
      'A child has a round patch with broken hairs',
      'Noticeable hair loss comes with the dandruff',
    ],
    faq: [
      {
        question: 'Can dandruff cause hair loss?',
        answer:
          'Ordinary dandruff does not make hair fall out. But strong itching and inflammation, especially in seborrhoeic dermatitis, can increase shedding. If you have both, see a trichologist.',
      },
      {
        question: 'Do I have to use anti-dandruff shampoo forever?',
        answer:
          'Usually 2–3 times a week at first and once a week after it settles is enough. On other days a gentle ordinary shampoo is fine.',
      },
      {
        question: 'My child has dandruff-like flakes. What should I do?',
        answer:
          'In babies this is usually harmless cradle cap. In an older child, a round patch or broken hairs may be ringworm, so show it to a paediatric dermatologist.',
      },
    ],
  },
};

export const DANDRUFF_ARTICLE: Article = {
  id: 'art-kepak-perxot',
  slug: 'kepak-perxot',
  title: {
    uz: 'Kepak (perxot): sabablari, shampun tanlash va davolash',
    ru: 'Перхоть: причины, выбор шампуня и лечение',
    en: 'Dandruff: Causes, Shampoos and Treatment',
  },
  summary: {
    uz: DANDRUFF_ARTICLE_CATALOG.uz.summary,
    ru: DANDRUFF_ARTICLE_CATALOG.ru.summary,
    en: DANDRUFF_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: DANDRUFF_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: DANDRUFF_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: DANDRUFF_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Abdvaliyev Begali',
    ru: 'Абдвалиев Бегали',
    en: 'Dr. Begali Abdvaliyev',
  },
  date: '2026-12-09',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
