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
 * Xanthelasma: soft yellow plaques on the eyelids (cholesterol-laden cells). Not cancer and not
 * dangerous in itself, but a reason to check the lipid profile (about half of people have raised
 * lipids). Removal options a dermatosurgeon chooses between: CO2 laser, radiowave, surgical
 * excision; honest note that recurrence is common and that creams/home remedies do not work and
 * acids near the eye are dangerous. Device links point to the clinic's CO2 and Surgitron pages.
 */

const COVER = {
  uz: '/articles/ksantelazma-cover-uz.jpg',
  ru: '/articles/ksantelazma-cover-ru.jpg',
  en: '/articles/ksantelazma-cover-en.jpg',
};

function uzBody(): string {
  return `Qovoqlarda, ko‘pincha ko‘zning ichki burchagi yonida paydo bo‘lgan **yumshoq, yassi, sariq dog‘lar** — bu ksantelazma. Ular og‘rimaydi, qichimaydi, lekin sekin kattalashadi va ko‘pincha ikkala ko‘zda bo‘ladi. Ksantelazma saraton emas va o‘zi xavfli emas. Lekin u organizmdagi yog‘ almashinuvi haqida signal berishi mumkin.

## Ksantelazma nima?

Bu teri ostida **xolesteringa to‘lgan hujayralar** to‘planishi. Ko‘proq 35–55 yoshda, ayollarda biroz ko‘proq uchraydi.

## Nega qon tahlili kerak?

Ksantelazmasi bor odamlarning taxminan yarmida qonda xolesterin yoki boshqa yog‘lar (lipidlar) oshgan bo‘ladi. Yuqori xolesterin esa yurak va qon tomir kasalliklari xavfini oshiradi. Shuning uchun ksantelazma paydo bo‘lsa:

- **lipid profil** tahlilini topshiring: umumiy xolesterin, LDL, HDL, triglitseridlar;
- ko‘rsatkichlar yuqori bo‘lsa, **terapevt yoki kardiolog** bilan davolashni hal qiling;
- qandli diabet, qalqonsimon bez va jigar kasalliklari ham tekshirilishi mumkin.

Lipidlar normal bo‘lsa ham ksantelazma bo‘lishi mumkin — bu ham uchraydi.

**Muhim:** xolesterinni tushirish yangi dog‘lar paydo bo‘lishini kamaytirishi mumkin, lekin mavjud ksantelazmani odatda yo‘qotmaydi.

## Qanday olib tashlanadi?

Usulni dermatoxirurg dog‘ning o‘lchami, chuqurligi va joylashuviga qarab tanlaydi:

| Usul | Qachon mos | Xususiyati |
|---|---|---|
| **CO2 lazer** | Yassi va o‘rtacha dog‘lar | Qatlamma-qatlam aniq bug‘latadi, ko‘pincha 1–2 seans |
| **Radioto‘lqin** | Kichik dog‘lar | Aniq kesish va qon tomirlarni bir vaqtda “payvandlash” |
| **Jarrohlik yo‘li bilan kesish** | Katta yoki qalin dog‘lar | Choklar qo‘yiladi; qovoq terisining zaxirasi hisobga olinadi |

Muolaja mahalliy og‘riqsizlantirish ostida o‘tkaziladi. Keyin bir necha kun qizarish va po‘stloq bo‘ladi, ularni yulmaslik kerak. Bir necha hafta quyoshdan himoya qilish pigment dog‘ qolishi xavfini kamaytiradi.

Klinikamizdagi apparatlar: [DEKA CO2 lazer](/uz/services/apparatnaya-kosmetologiya/deka-co2-laser), [Surgitron radioto‘lqin](/uz/services/apparatnaya-kosmetologiya/surgitron-radiofrequency).

## Ochiq gapiramiz: qaytishi mumkin

Ksantelazma olib tashlangandan keyin ko‘pincha **qayta paydo bo‘ladi** — ayniqsa lipidlar yuqori bo‘lsa yoki dog‘lar ko‘p bo‘lsa. Bu muolaja yomon qilinganini anglatmaydi: sabab — moyillik. Yangi kichik dog‘ni erta olib tashlash kattasini olib tashlashdan oson.

## Nima qilmaslik kerak?

- **kislota, sarimsoq, kuydiruvchi “bo‘yoqlar”** va xalq usullarini ko‘zga yaqin surtmang — ko‘z va qovoq kuyishi, chandiq va qovoq qiyshayishi xavfi bor;
- kremlar ksantelazmani eritmaydi;
- kosmetik salonda tashxissiz “kuydirtirmang” — avval bu aynan ksantelazma ekanini shifokor tasdiqlashi kerak.

## Qachon shifokorga?

- qovoqda yangi sariq dog‘ paydo bo‘lsa — lipid tahlili uchun ham;
- dog‘ qattiq, yaralangan, qonagan yoki tez o‘sayotgan bo‘lsa — boshqa o‘sma emasligini tekshirish kerak;
- dog‘lar ko‘rish maydonini to‘sa boshlasa yoki kosmetik bezovta qilsa.

Teri o‘smalari haqida: [Xol tekshiruvi va dermatoskopiya](/uz/articles/art-xol-tekshiruvi-dermatoskopiya), [Seboreyali keratoz](/uz/articles/art-seboreyali-keratoz).

Dermatolog qabuli: [Dermatolog Farg‘onada](/uz/fargona/dermatolog), [Dermatolog Qo‘qonda](/uz/qoqon/dermatolog).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va olib tashlash usulini faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `**Мягкие плоские жёлтые бляшки** на веках, чаще у внутреннего угла глаза, — это ксантелазмы. Они не болят и не чешутся, но медленно растут и часто бывают на обоих глазах. Ксантелазма — не рак и сама по себе не опасна. Но она может быть сигналом о нарушении жирового обмена.

## Что такое ксантелазма?

Это скопление под кожей **клеток, наполненных холестерином**. Чаще встречается в 35–55 лет, у женщин немного чаще.

## Зачем анализ крови?

Примерно у половины людей с ксантелазмами повышен холестерин или другие жиры (липиды) в крови. А высокий холестерин увеличивает риск болезней сердца и сосудов. Поэтому при появлении ксантелазмы:

- сдайте **липидный профиль**: общий холестерин, ЛПНП, ЛПВП, триглицериды;
- если показатели повышены, решите вопрос лечения с **терапевтом или кардиологом**;
- могут также проверить сахарный диабет, щитовидную железу и печень.

Ксантелазмы бывают и при нормальных липидах — это тоже встречается.

**Важно:** снижение холестерина может уменьшить появление новых бляшек, но существующие ксантелазмы обычно не убирает.

## Как удаляют?

Метод выбирает дерматохирург по размеру, глубине и расположению бляшки:

| Метод | Когда подходит | Особенности |
|---|---|---|
| **CO2-лазер** | Плоские и средние бляшки | Точное послойное испарение, чаще 1–2 сеанса |
| **Радиоволна** | Небольшие бляшки | Точный разрез с одновременной «запайкой» сосудов |
| **Хирургическое иссечение** | Крупные или толстые бляшки | Накладываются швы; учитывается запас кожи века |

Процедура проводится под местным обезболиванием. Затем несколько дней держатся покраснение и корочки, их нельзя срывать. Защита от солнца в течение нескольких недель снижает риск пигментного пятна.

Аппараты нашей клиники: [CO2-лазер DEKA](/ru/services/apparatnaya-kosmetologiya/deka-co2-laser), [радиоволна Surgitron](/ru/services/apparatnaya-kosmetologiya/surgitron-radiofrequency).

## Честно: может вернуться

После удаления ксантелазмы часто **появляются снова** — особенно при высоких липидах или множественных бляшках. Это не значит, что процедура сделана плохо: причина в склонности. Маленькую новую бляшку легче убрать рано, чем большую.

## Чего не делать?

- **не мажьте кислоты, чеснок, прижигающие «краски»** и народные средства рядом с глазом — есть риск ожога глаза и века, рубца и выворота века;
- кремы ксантелазмы не растворяют;
- не «прижигайте» в салоне без диагноза — сначала врач должен подтвердить, что это именно ксантелазма.

## Когда к врачу?

- на веке появилась новая жёлтая бляшка — в том числе ради анализа липидов;
- образование плотное, изъязвляется, кровоточит или быстро растёт — нужно исключить другую опухоль;
- бляшки начинают мешать обзору или беспокоят косметически.

Об образованиях кожи: [Проверка родинок и дерматоскопия](/ru/articles/art-xol-tekshiruvi-dermatoskopiya), [Себорейный кератоз](/ru/articles/art-seboreyali-keratoz).

Приём дерматолога: [Дерматолог в Фергане](/ru/fargona/dermatolog), [Дерматолог в Коканде](/ru/qoqon/dermatolog).

*Статья носит информационный характер. Диагноз и метод удаления определяет только врач.*`;
}

function enBody(): string {
  return `**Soft, flat, yellow patches** on the eyelids, usually near the inner corner of the eye, are xanthelasma. They do not hurt or itch, but they grow slowly and often appear on both eyes. Xanthelasma is not cancer and is not dangerous in itself. But it can be a signal about how the body handles fats.

## What is xanthelasma?

It is a collection of **cholesterol-filled cells** under the skin. It is most common between 35 and 55 and slightly more common in women.

## Why a blood test?

About half of people with xanthelasma have raised cholesterol or other blood fats (lipids). High cholesterol increases the risk of heart and blood vessel disease. So when xanthelasma appears:

- have a **lipid profile**: total cholesterol, LDL, HDL, triglycerides;
- if the results are high, discuss treatment with a **GP or cardiologist**;
- diabetes, thyroid and liver function may also be checked.

Xanthelasma can also occur with normal lipids; that happens too.

**Important:** lowering cholesterol may reduce new patches, but it usually does not remove existing ones.

## How is it removed?

A dermatosurgeon chooses the method by the size, depth and position of the patch:

| Method | Best for | Notes |
|---|---|---|
| **CO2 laser** | Flat and medium patches | Precise layer-by-layer vaporisation, usually 1–2 sessions |
| **Radiowave** | Small patches | Precise cutting that seals small vessels at the same time |
| **Surgical excision** | Large or thick patches | Stitches are placed; the spare eyelid skin is taken into account |

The procedure is done under local anaesthetic. Redness and crusts follow for a few days and should not be picked. Sun protection for a few weeks lowers the risk of a pigment mark.

Our clinic’s devices: [DEKA CO2 laser](/en/services/apparatnaya-kosmetologiya/deka-co2-laser), [Surgitron radiowave](/en/services/apparatnaya-kosmetologiya/surgitron-radiofrequency).

## Honestly: it can come back

Xanthelasma often **returns** after removal, especially with high lipids or many patches. That does not mean the procedure was done badly: the cause is a tendency. A small new patch is easier to remove early than a large one.

## What not to do

- **do not apply acids, garlic, caustic “paints”** or home remedies near the eye: there is a risk of burning the eye and eyelid, scarring and an out-turned eyelid;
- creams do not dissolve xanthelasma;
- do not have it “burned off” in a beauty salon without a diagnosis: a doctor must first confirm that it is xanthelasma.

## When to see a doctor

- a new yellow patch appears on the eyelid, not least for a lipid test;
- the lump is firm, ulcerates, bleeds or grows quickly: another growth needs to be ruled out;
- the patches start to get in the way of your vision or bother you cosmetically.

About skin growths: [Mole check and dermatoscopy](/en/articles/art-xol-tekshiruvi-dermatoskopiya), [Seborrhoeic keratosis](/en/articles/art-seboreyali-keratoz).

Book a dermatologist: [Dermatologist in Fergana](/en/fargona/dermatolog), [Dermatologist in Kokand](/en/qoqon/dermatolog).

*This article is for general information. Only a doctor can diagnose and choose the removal method.*`;
}

export const XANTHELASMA_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Ksantelazma — qovoqdagi sariq dog‘lar: nima u, nega xolesterin tahlili kerak, CO2 lazer, radioto‘lqin va jarrohlik bilan olib tashlash, qaytish ehtimoli va nima uchun xalq usullari xavfli.',
    body: uzBody(),
    keyTakeaways: [
      'Ksantelazma saraton emas va o‘zi xavfli emas',
      'Taxminan yarmida qonda xolesterin yoki lipidlar oshgan bo‘ladi',
      'Lipid profil tahlilini topshirish tavsiya qilinadi',
      'CO2 lazer, radioto‘lqin yoki jarrohlik yo‘li bilan olib tashlanadi',
      'Olib tashlangandan keyin qaytishi mumkin — bu moyillik bilan bog‘liq',
    ],
    tags: ['Ksantelazma', 'Qovoqdagi sariq dog‘', 'Xolesterin', 'CO2 lazer', 'Dermatoxirurg', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Qovoqda yangi sariq dog‘ paydo bo‘lsa',
      'Dog‘ qattiq, yaralangan yoki qonayotgan bo‘lsa',
      'Dog‘ tez kattalashsa',
      'Dog‘lar ko‘rishga xalaqit bera boshlasa',
    ],
    faq: [
      {
        question: 'Ksantelazma xavflimi?',
        answer:
          'Dog‘ning o‘zi xavfli emas va saraton emas. Lekin u yuqori xolesterin belgisi bo‘lishi mumkin, shuning uchun lipid profil tahlilini topshirish kerak.',
      },
      {
        question: 'Xolesterinni tushirsam, ksantelazma o‘tib ketadimi?',
        answer:
          'Odatda yo‘q. Xolesterinni tushirish yurak-tomirlar uchun muhim va yangi dog‘lar paydo bo‘lishini kamaytirishi mumkin, lekin mavjud dog‘larni olib tashlash kerak.',
      },
      {
        question: 'Lazer bilan olib tashlansa, qaytmaydimi?',
        answer:
          'Qaytishi mumkin — bu ksantelazmaning xususiyati, muolaja bilan bog‘liq emas. Yangi kichik dog‘ni erta olib tashlash oson va iz qoldirish ehtimoli kam.',
      },
      {
        question: 'Uyda sarimsoq yoki kislota bilan ketkazsa bo‘ladimi?',
        answer:
          'Yo‘q. Ko‘zga yaqin joyda bu ko‘z va qovoq kuyishi, chandiq va qovoq qiyshayishiga olib kelishi mumkin. Kremlar ham ksantelazmani eritmaydi.',
      },
    ],
  },
  ru: {
    summary:
      'Ксантелазма — жёлтые бляшки на веках: что это, зачем анализ на холестерин, удаление CO2-лазером, радиоволной и хирургически, вероятность рецидива и чем опасны народные средства.',
    body: ruBody(),
    keyTakeaways: [
      'Ксантелазма — не рак и сама по себе не опасна',
      'Примерно у половины повышен холестерин или липиды крови',
      'Рекомендуется сдать липидный профиль',
      'Удаляют CO2-лазером, радиоволной или хирургически',
      'После удаления может вернуться — это связано со склонностью',
    ],
    tags: ['Ксантелазма', 'Жёлтые бляшки на веках', 'Холестерин', 'CO2-лазер', 'Дерматохирург', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'На веке появилась новая жёлтая бляшка',
      'Образование плотное, изъязвляется или кровоточит',
      'Бляшка быстро растёт',
      'Бляшки начинают мешать обзору',
    ],
    faq: [
      {
        question: 'Опасна ли ксантелазма?',
        answer:
          'Сама бляшка не опасна и не является раком. Но она может быть признаком высокого холестерина, поэтому нужно сдать липидный профиль.',
      },
      {
        question: 'Если снизить холестерин, ксантелазма пройдёт?',
        answer:
          'Обычно нет. Снижение холестерина важно для сердца и сосудов и может уменьшить появление новых бляшек, но существующие нужно удалять.',
      },
      {
        question: 'После лазерного удаления не вернётся?',
        answer:
          'Может вернуться — это особенность ксантелазмы, а не процедуры. Маленькую новую бляшку легко удалить рано, и риск следа меньше.',
      },
      {
        question: 'Можно ли вывести дома чесноком или кислотой?',
        answer:
          'Нет. Рядом с глазом это может привести к ожогу глаза и века, рубцу и вывороту века. Кремы ксантелазму тоже не растворяют.',
      },
    ],
  },
  en: {
    summary:
      'Xanthelasma, yellow patches on the eyelids: what it is, why a cholesterol test matters, removal by CO2 laser, radiowave or surgery, the chance of recurrence and why home remedies are dangerous.',
    body: enBody(),
    keyTakeaways: [
      'Xanthelasma is not cancer and is not dangerous in itself',
      'About half of people have raised cholesterol or blood lipids',
      'A lipid profile test is recommended',
      'It is removed by CO2 laser, radiowave or surgery',
      'It can come back after removal, because of an underlying tendency',
    ],
    tags: ['Xanthelasma', 'Yellow eyelid patches', 'Cholesterol', 'CO2 laser', 'Dermatosurgeon', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'A new yellow patch appears on the eyelid',
      'The lump is firm, ulcerated or bleeding',
      'It grows quickly',
      'The patches start to block your vision',
    ],
    faq: [
      {
        question: 'Is xanthelasma dangerous?',
        answer:
          'The patch itself is not dangerous and is not cancer. But it can be a sign of high cholesterol, so a lipid profile test is advised.',
      },
      {
        question: 'Will xanthelasma go away if I lower my cholesterol?',
        answer:
          'Usually not. Lowering cholesterol matters for the heart and vessels and may reduce new patches, but existing ones need to be removed.',
      },
      {
        question: 'Will it come back after laser removal?',
        answer:
          'It can. That is a feature of xanthelasma, not of the procedure. A small new patch is easy to remove early with less risk of a mark.',
      },
      {
        question: 'Can I remove it at home with garlic or acid?',
        answer:
          'No. Near the eye this can burn the eye and eyelid and cause scarring or an out-turned eyelid. Creams do not dissolve xanthelasma either.',
      },
    ],
  },
};

export const XANTHELASMA_ARTICLE: Article = {
  id: 'art-ksantelazma',
  slug: 'ksantelazma',
  title: {
    uz: 'Ksantelazma: qovoqdagi sariq dog‘lar, xolesterin va olib tashlash',
    ru: 'Ксантелазма: жёлтые бляшки на веках, холестерин и удаление',
    en: 'Xanthelasma: Yellow Eyelid Patches, Cholesterol and Removal',
  },
  summary: {
    uz: XANTHELASMA_ARTICLE_CATALOG.uz.summary,
    ru: XANTHELASMA_ARTICLE_CATALOG.ru.summary,
    en: XANTHELASMA_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: XANTHELASMA_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: XANTHELASMA_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: XANTHELASMA_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: "Yo'qubov Farrux Farhodjonovich",
    ru: 'Якубов Фаррух Фарходжонович',
    en: 'Dr. Farrukh Farhodjonovich Yoqubov',
  },
  date: '2026-12-30',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
