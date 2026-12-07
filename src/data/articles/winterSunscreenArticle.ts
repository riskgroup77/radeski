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
 * Sunscreen in winter: UVB drops, UVA (ageing, pigment) much less and passes clouds and glass;
 * snow reflects UV; the Fergana Valley has many clear winter days. Who needs it most (melasma,
 * post-inflammatory pigment, after peels/laser, retinoids/acids, outdoor workers, mountains),
 * how to choose (broad spectrum, SPF 30+, texture for dry winter skin), how much and how often,
 * and the vitamin D question answered honestly. No product endorsements.
 */

const COVER = {
  uz: '/articles/qishda-quyoshdan-himoya-cover-uz.jpg',
  ru: '/articles/qishda-quyoshdan-himoya-cover-ru.jpg',
  en: '/articles/qishda-quyoshdan-himoya-cover-en.jpg',
};

function uzBody(): string {
  return `“Qishda quyosh kremi kerakmi?” — kosmetolog qabulida eng ko‘p beriladigan savollardan biri. Qisqa javob: **ko‘pchilik uchun — ha**, ayniqsa pigment dog‘lari, melazma bo‘lsa yoki piling, lazer muolajalaridan keyin. Quyida nega shunday ekanini va qishda himoya vositasini qanday to‘g‘ri tanlash va surtishni tushuntiramiz.

## Qishda quyosh nurlari qayerga yo‘qoladi?

Quyosh nurlarining ikki turi teri uchun muhim:

- **UVB** — teri kuyishiga sabab bo‘ladi. Qishda u ancha kamayadi.
- **UVA** — terini qaritadi, pigment dog‘larini qoraytiradi. U qishda ham deyarli shunchalik ko‘p, **bulut va oyna orqali o‘tadi**.

Bundan tashqari:

- **qor** quyosh nurini 80 foizgacha qaytaradi — tog‘da, chang‘ida nur ikki tomondan tushadi;
- Farg‘ona vodiysida qishda ham **ochiq, quyoshli kunlar** ko‘p;
- deraza yonida ishlash, avtomobilda yurish — UVA ta’siri davom etadi.

## Kimga qishda himoya ayniqsa kerak?

- **melazma** va boshqa pigment dog‘lari bor odamlarga — ular qishda ham nurdan qorayadi;
- **akne izlari** va yallig‘lanishdan keyingi qora dog‘lari borlarga;
- **piling, lazer, IPL** muolajalaridan keyin — qish bu muolajalar uchun eng qulay mavsum, lekin himoyasiz natija buziladi;
- **retinoidlar** va kislotali vositalar ishlatadiganlarga — teri nurga sezgir bo‘ladi;
- tashqarida ko‘p ishlaydiganlarga, tog‘ va chang‘iga boradiganlarga.

Batafsil: [Melazma](/uz/articles/art-melazma), [Qishda pigment dog‘lari](/uz/articles/art-pigment-doglari-qishda), [Kimyoviy piling](/uz/articles/art-kimyoviy-piling).

## Qanday tanlash kerak?

- **keng spektrli** (broad spectrum) — UVA va UVB dan himoya;
- **SPF 30 yoki undan yuqori**; pigment muammosida va muolajalardan keyin — SPF 50;
- qishki quruq teri uchun **krem yoki namlovchi tekstura**; yog‘li va akneli teri uchun — yengil flyuid yoki gel;
- melazmada **tonlashtiruvchi** (rangli) vositalar ko‘rinadigan nurdan ham himoya qiladi;
- bolalar uchun — bolalarga mo‘ljallangan vositalar.

## Qanday surtish kerak?

- yuzga taxminan **yarim choy qoshiq** — ko‘pchilik kerakli miqdorning yarmini ham surtmaydi;
- **namlovchi kremdan keyin**, pardozdan oldin, ko‘chaga chiqishdan 15 daqiqa oldin;
- quloq, bo‘yin va qo‘l orqasini unutmang;
- tashqarida uzoq bo‘lsangiz — **har 2 soatda** qayta surting; tog‘da va qorda albatta;
- lablar uchun SPF li gigienik pomada.

## D vitamini-chi?

Himoya kremi D vitamini hosil bo‘lishini to‘liq to‘xtatmaydi: odatdagi surtishda teri baribir bir oz nur oladi. Qishda esa O‘zbekistonda D vitamini quyoshdan baribir kam hosil bo‘ladi. Agar tanqislikdan xavotir bo‘lsa, **tahlil topshirib**, shifokor bilan qo‘shimcha qabul qilishni hal qiling — terini quyoshga “ochib qo‘yish” emas.

## Faqat krem emas

- tog‘da va qorda — quyosh ko‘zoynagi va bosh kiyim;
- qishki parvarish: yumshoq tozalash va to‘siqni tiklovchi namlovchi — [Qishda teri parvarishi](/uz/articles/art-qishda-teri-parvarishi).

Pigment dog‘lari va muolajalar bo‘yicha kosmetolog qabuli: [Pigmentatsiya davolash Farg‘onada](/uz/fargona/pigmentatsiya), [Qo‘qonda](/uz/qoqon/pigmentatsiya), [Kosmetolog Farg‘onada](/uz/fargona/kosmetolog), [Kosmetolog Qo‘qonda](/uz/qoqon/kosmetolog).

*Ushbu maqola umumiy ma’lumot uchun. Teringizga mos vositani dermatolog yoki kosmetolog tanlashga yordam beradi.*`;
}

function ruBody(): string {
  return `«Нужен ли солнцезащитный крем зимой?» — один из самых частых вопросов на приёме у косметолога. Короткий ответ: **для большинства — да**, особенно при пигментных пятнах, мелазме или после пилингов и лазерных процедур. Объясняем, почему, и как зимой правильно выбрать и наносить защиту.

## Куда зимой девается солнце?

Для кожи важны два вида лучей:

- **UVB** — вызывают солнечный ожог. Зимой их заметно меньше.
- **UVA** — старят кожу и усиливают пигментные пятна. Зимой их почти столько же, и они **проходят через облака и стекло**.

Кроме того:

- **снег** отражает до 80% ультрафиолета — в горах и на лыжах лучи идут с двух сторон;
- в Ферганской долине и зимой много **ясных солнечных дней**;
- работа у окна, поездки в машине — воздействие UVA продолжается.

## Кому зимой защита особенно нужна?

- при **мелазме** и других пигментных пятнах — они темнеют от солнца и зимой;
- при **постакне** и тёмных пятнах после воспаления;
- после **пилингов, лазера, IPL** — зима лучший сезон для этих процедур, но без защиты результат портится;
- при использовании **ретиноидов** и средств с кислотами — кожа становится чувствительной к солнцу;
- тем, кто много работает на улице, ездит в горы и на лыжах.

Подробнее: [Мелазма](/ru/articles/art-melazma), [Пигментные пятна зимой](/ru/articles/art-pigment-doglari-qishda), [Химический пилинг](/ru/articles/art-kimyoviy-piling).

## Как выбрать?

- **широкий спектр** (broad spectrum) — защита от UVA и UVB;
- **SPF 30 и выше**; при пигментации и после процедур — SPF 50;
- для сухой зимней кожи — **крем или увлажняющая текстура**; для жирной и склонной к акне — лёгкий флюид или гель;
- при мелазме **тонирующие** средства защищают и от видимого света;
- детям — средства, предназначенные для детей.

## Как наносить?

- на лицо примерно **половина чайной ложки** — большинство наносят меньше половины нужного количества;
- **после увлажняющего крема**, перед макияжем, за 15 минут до выхода на улицу;
- не забывайте уши, шею и тыльную сторону кистей;
- если долго на улице — **обновляйте каждые 2 часа**; в горах и на снегу обязательно;
- для губ — гигиеническая помада с SPF.

## А витамин D?

Солнцезащитный крем не останавливает выработку витамина D полностью: при обычном нанесении кожа всё равно получает немного лучей. А зимой в Узбекистане витамин D от солнца и так вырабатывается мало. Если беспокоит дефицит, **сдайте анализ** и решите вопрос о приёме с врачом — а не «подставляйте» кожу солнцу.

## Не только крем

- в горах и на снегу — солнцезащитные очки и головной убор;
- зимний уход: мягкое очищение и увлажняющий крем, восстанавливающий барьер — [Уход за кожей зимой](/ru/articles/art-qishda-teri-parvarishi).

Приём косметолога по пигментации и процедурам: [Лечение пигментации в Фергане](/ru/fargona/pigmentatsiya), [в Коканде](/ru/qoqon/pigmentatsiya), [Косметолог в Фергане](/ru/fargona/kosmetolog), [Косметолог в Коканде](/ru/qoqon/kosmetolog).

*Статья носит информационный характер. Подобрать средство для вашей кожи поможет дерматолог или косметолог.*`;
}

function enBody(): string {
  return `“Do I need sunscreen in winter?” is one of the most common questions at a cosmetologist visit. The short answer: **for most people, yes**, especially with pigment spots, melasma or after peels and laser treatments. Here is why, and how to choose and apply protection properly in winter.

## Where does the sun go in winter?

Two types of rays matter for the skin:

- **UVB** causes sunburn. In winter there is much less of it.
- **UVA** ages the skin and darkens pigment spots. In winter there is almost as much, and it **passes through clouds and glass**.

On top of that:

- **snow** reflects up to 80% of UV, so in the mountains and on the slopes rays come from two directions;
- the Fergana Valley has many **clear, sunny winter days**;
- working by a window or driving keeps up UVA exposure.

## Who needs winter protection most?

- people with **melasma** and other pigment spots, which darken in the sun even in winter;
- people with **acne marks** and dark spots after inflammation;
- after **peels, laser or IPL**: winter is the best season for these, but without protection the result suffers;
- people using **retinoids** or acid products, which make the skin sun-sensitive;
- outdoor workers, and anyone heading to the mountains or skiing.

More: [Melasma](/en/articles/art-melazma), [Pigment spots in winter](/en/articles/art-pigment-doglari-qishda), [Chemical peel](/en/articles/art-kimyoviy-piling).

## How to choose

- **broad spectrum**: protection against UVA and UVB;
- **SPF 30 or higher**; SPF 50 with pigment problems and after treatments;
- for dry winter skin, a **cream or moisturising texture**; for oily or acne-prone skin, a light fluid or gel;
- with melasma, **tinted** products also protect against visible light;
- for children, products made for children.

## How to apply it

- about **half a teaspoon** for the face; most people apply less than half the amount needed;
- **after moisturiser**, before make-up, 15 minutes before going out;
- do not forget the ears, neck and backs of the hands;
- if you are outdoors for long, **reapply every 2 hours**; always in the mountains and on snow;
- an SPF lip balm for the lips.

## What about vitamin D?

Sunscreen does not completely stop vitamin D production: with normal use the skin still gets some rays. And in winter in Uzbekistan the skin makes little vitamin D from the sun anyway. If you are worried about a deficiency, **get tested** and decide on supplements with a doctor rather than exposing your skin to the sun.

## Not just cream

- in the mountains and on snow: sunglasses and a hat;
- winter care: gentle cleansing and a barrier-repairing moisturiser: [Winter skin care](/en/articles/art-qishda-teri-parvarishi).

Cosmetologist visits for pigmentation and treatments: [Pigmentation treatment in Fergana](/en/fargona/pigmentatsiya), [in Kokand](/en/qoqon/pigmentatsiya), [Cosmetologist in Fergana](/en/fargona/kosmetolog), [Cosmetologist in Kokand](/en/qoqon/kosmetolog).

*This article is for general information. A dermatologist or cosmetologist can help you choose a product for your skin.*`;
}

export const WINTER_SUNSCREEN_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Qishda quyosh kremi kerakmi: UVA bulut va oynadan o‘tadi, qor nurni qaytaradi. Kimga ayniqsa kerak (melazma, piling va lazerdan keyin), qanday tanlash, qancha va qanchada surtish, D vitamini haqida.',
    body: uzBody(),
    keyTakeaways: [
      'Qishda UVB kamayadi, lekin pigment va qarishga sabab UVA qoladi',
      'Qor quyosh nurini 80 foizgacha qaytaradi',
      'Melazma, piling va lazerdan keyin qishda ham himoya shart',
      'Keng spektrli, SPF 30+; yuzga yarim choy qoshiq',
      'D vitamini tanqisligini tahlil bilan aniqlang, quyoshga ochilish bilan emas',
    ],
    tags: ['Qishda quyosh kremi', 'SPF', 'Pigment dog‘lari', 'Melazma', 'Kosmetolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Pigment dog‘lari qishda ham qorayib borsa',
      'Muolajadan keyin terida qora dog‘ paydo bo‘lsa',
      'Himoya kremidan keyin toshma yoki qichishish bo‘lsa',
      'Yangi yoki o‘zgarayotgan xol bo‘lsa',
    ],
    faq: [
      {
        question: 'Bulutli qish kunida quyosh kremi kerakmi?',
        answer:
          'Pigment dog‘lari bo‘lsa yoki muolajadan keyin — ha. Terini qaritadigan va dog‘larni qoraytiradigan UVA nurlari bulut va oynadan o‘tadi.',
      },
      {
        question: 'Qishda qaysi SPF yetarli?',
        answer:
          'Ko‘pchilik uchun keng spektrli SPF 30. Melazma, pigment dog‘lari, piling yoki lazerdan keyin va tog‘da — SPF 50.',
      },
      {
        question: 'Quyosh kremi D vitamini tanqisligiga olib keladimi?',
        answer:
          'Odatdagi surtishda deyarli yo‘q. Qishda D vitamini quyoshdan baribir kam hosil bo‘ladi. Tanqislikdan xavotir bo‘lsa, tahlil topshirib, shifokor bilan hal qiling.',
      },
      {
        question: 'Pardoz ustidan qayta surtish mumkinmi?',
        answer:
          'Mumkin — buning uchun SPF li sprey yoki kukun shaklidagi vositalar bor. Lekin asosiy qatlam ertalab yetarli miqdorda surtilishi kerak.',
      },
    ],
  },
  ru: {
    summary:
      'Нужен ли солнцезащитный крем зимой: UVA проходит через облака и стекло, снег отражает лучи. Кому особенно нужен (мелазма, после пилинга и лазера), как выбрать, сколько и как часто наносить, и про витамин D.',
    body: ruBody(),
    keyTakeaways: [
      'Зимой UVB меньше, но UVA, вызывающие пигмент и старение, остаются',
      'Снег отражает до 80% ультрафиолета',
      'При мелазме, после пилинга и лазера защита нужна и зимой',
      'Широкий спектр, SPF 30+; на лицо — половина чайной ложки',
      'Дефицит витамина D определяйте анализом, а не загаром',
    ],
    tags: ['Солнцезащитный крем зимой', 'SPF', 'Пигментные пятна', 'Мелазма', 'Косметолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Пигментные пятна темнеют и зимой',
      'После процедуры появилось тёмное пятно',
      'После солнцезащитного крема сыпь или зуд',
      'Новая или меняющаяся родинка',
    ],
    faq: [
      {
        question: 'Нужен ли SPF в пасмурный зимний день?',
        answer:
          'При пигментных пятнах или после процедур — да. Лучи UVA, которые старят кожу и усиливают пятна, проходят через облака и стекло.',
      },
      {
        question: 'Какой SPF достаточен зимой?',
        answer:
          'Для большинства — SPF 30 широкого спектра. При мелазме, пигментных пятнах, после пилинга или лазера и в горах — SPF 50.',
      },
      {
        question: 'Вызывает ли солнцезащитный крем дефицит витамина D?',
        answer:
          'При обычном нанесении практически нет. Зимой витамин D от солнца и так вырабатывается мало. Если беспокоит дефицит, сдайте анализ и решите вопрос с врачом.',
      },
      {
        question: 'Можно ли обновлять защиту поверх макияжа?',
        answer:
          'Можно — для этого есть спреи и пудры с SPF. Но основной слой утром нужно нанести в достаточном количестве.',
      },
    ],
  },
  en: {
    summary:
      'Do you need sunscreen in winter? UVA passes through clouds and glass and snow reflects UV. Who needs it most (melasma, after peels and laser), how to choose, how much and how often to apply, and vitamin D.',
    body: enBody(),
    keyTakeaways: [
      'In winter UVB drops, but UVA, which causes pigment and ageing, remains',
      'Snow reflects up to 80% of UV',
      'With melasma and after peels or laser, protection is needed in winter too',
      'Broad spectrum, SPF 30+; half a teaspoon for the face',
      'Check vitamin D with a blood test, not with sun exposure',
    ],
    tags: ['Winter sunscreen', 'SPF', 'Pigment spots', 'Melasma', 'Cosmetologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Pigment spots keep darkening in winter',
      'A dark spot appears after a treatment',
      'Sunscreen causes a rash or itching',
      'A mole is new or changing',
    ],
    faq: [
      {
        question: 'Do I need SPF on a cloudy winter day?',
        answer:
          'With pigment spots or after treatments, yes. UVA rays, which age the skin and darken spots, pass through clouds and glass.',
      },
      {
        question: 'Which SPF is enough in winter?',
        answer:
          'For most people, broad-spectrum SPF 30. With melasma, pigment spots, after a peel or laser and in the mountains, SPF 50.',
      },
      {
        question: 'Does sunscreen cause vitamin D deficiency?',
        answer:
          'With normal use, hardly at all. In winter the skin makes little vitamin D from the sun anyway. If you are worried, get tested and decide with a doctor.',
      },
      {
        question: 'Can I reapply over make-up?',
        answer:
          'Yes, there are SPF sprays and powders for that. But the main layer in the morning should be applied in a sufficient amount.',
      },
    ],
  },
};

export const WINTER_SUNSCREEN_ARTICLE: Article = {
  id: 'art-qishda-quyoshdan-himoya',
  slug: 'qishda-quyoshdan-himoya',
  title: {
    uz: 'Qishda quyosh kremi kerakmi? SPF tanlash va to‘g‘ri surtish',
    ru: 'Нужен ли солнцезащитный крем зимой? Выбор SPF и нанесение',
    en: 'Do You Need Sunscreen in Winter? Choosing and Applying SPF',
  },
  summary: {
    uz: WINTER_SUNSCREEN_ARTICLE_CATALOG.uz.summary,
    ru: WINTER_SUNSCREEN_ARTICLE_CATALOG.ru.summary,
    en: WINTER_SUNSCREEN_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: WINTER_SUNSCREEN_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: WINTER_SUNSCREEN_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: WINTER_SUNSCREEN_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Kamolova Barno',
    ru: 'Камолова Барно',
    en: 'Barno Kamolova',
  },
  date: '2026-12-07',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
