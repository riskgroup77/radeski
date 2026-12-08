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
 * Excess hair in women (hirsutism): dark, coarse hair on the chin, upper lip, chest, abdomen or
 * back. Most often polycystic ovary syndrome or idiopathic; rarer adrenal and pituitary causes;
 * sudden onset with a deepening voice is urgent. Hormone tests before cosmetic work, treatment of
 * the cause with an endocrinologist or gynaecologist, and hair removal: laser (with more sessions
 * and maintenance when hormones drive the growth), electrolysis for light hair. Busts the
 * "shaving makes it thicker" myth. No prices, no promise of permanent removal.
 */

const COVER = {
  uz: '/articles/hirsutizm-cover-uz.jpg',
  ru: '/articles/hirsutizm-cover-ru.jpg',
  en: '/articles/hirsutizm-cover-en.jpg',
};

function uzBody(): string {
  return `Iyak, yuqori lab, ko‘krak, qorin yoki belda **qora va qattiq tuklar** o‘syaptimi? Bu ko‘p ayollarni noqulay ahvolga soladi va ular odatda faqat ustara yoki ip bilan kurashadi. Lekin ayollarda erkaklarga xos joylarda tuk o‘sishi — **girsutizm** — ko‘pincha gormonal sababga ega. Avval sababni topish, keyin tukni olib tashlash to‘g‘ri yo‘l.

## Girsutizm nima?

Girsutizm — ayolda **erkaklarga xos joylarda** (iyak, yuqori lab, ko‘krak, qorinning o‘rta chizig‘i, bel, son ichi) qalin, qora tuklar o‘sishi. Uni boshqa holatlardan ajratish kerak:

- **Gipertrixoz** — butun tanada ingichka, mayin tuklar ko‘payishi; ko‘pincha irsiy yoki dori ta’sirida, gormonlar bilan bog‘liq emas.
- **Irsiy xususiyat** — ba’zi oilalarda tuklar tabiatan qoraroq va ko‘proq bo‘ladi, gormonlar esa normal.

## Sabablari

- **Polikistoz tuxumdon sindromi (PKTS)** — eng ko‘p sabab: hayz sikli buzilishi, akne, vazn ortishi, sochning yupqalashishi bilan birga kelishi mumkin.
- **Idiopatik girsutizm** — gormonlar va hayz normal, lekin teri tuklari androgenlarga sezgir.
- **Buyrak usti bezlari kasalliklari**, **prolaktin** ortishi va boshqa endokrin sabablar.
- **Ba’zi dorilar**.
- **Kam uchraydigan, lekin jiddiy** — gormon ishlab chiqaradigan o‘smalar. Ularga **tuklar to‘satdan va tez** ko‘payishi, **ovoz qo‘pollashishi**, mushaklar kattalashishi xos — bunday holatda **zudlik bilan** shifokorga.

## Qanday tekshiriladi?

Tukni olib tashlashdan oldin gormonal sababni aniqlash kerak, aks holda natija qisqa bo‘ladi. Odatda shifokor quyidagilarni buyuradi:

- **testosteron** (umumiy va erkin), **DGEA-S**, **17-OH progesteron**;
- **LG, FSG, prolaktin**, qalqonsimon bez gormonlari;
- kichik chanoq a’zolari **UZI**si.

Tahlillar hayz siklining ma’lum kunlarida topshiriladi — muddatni shifokor aytadi. Gormonal tahlillarni klinika laboratoriyasida ham topshirish mumkin: [Narxlar](/uz/prices). Sabab topilsa, **endokrinolog yoki ginekolog** bilan birga davolanadi: ba’zan gormonal tabletkalar, PKTSda esa vaznni kamaytirish ham tuk o‘sishini sekinlashtiradi.

## Tukni qanday olib tashlash kerak?

- **Lazer epilyatsiya** — qora va qattiq tuklar uchun eng samarali usul. Lazer nuri tuk follikulidagi pigmentga ta’sir qiladi. Gormonal girsutizmda **seanslar ko‘proq** kerak va keyin **qo‘llab-quvvatlovchi seanslar** zarur bo‘ladi, chunki gormonlar yangi follikullarni “uyg‘otadi”. Batafsil: [Lazer epilyatsiya](/uz/services/lazernaya-epilyaciya), [Lazer epilyatsiya: natija va xatolar](/uz/articles/art-lazer-epilyatsiya-samara-xatolar).
- **Elektroepilyatsiya** — oq yoki och tuklar uchun, lazer ularga ta’sir qilmaydi.
- **Ustara, krem, ip, mum** — vaqtinchalik. Ustara tukni **qalinlashtirmaydi** — bu afsona; tukning kesilgan uchi shunchaki qattiqroq seziladi. Lekin ustara va mum ichga o‘sgan tuk va toshmaga olib kelishi mumkin: [Soqoldan keyingi toshma va ichga o‘sgan tuklar](/uz/articles/art-soqoldan-keyingi-toshma).

Lazer epilyatsiya Farg‘ona va Qo‘qonda: [Lazer epilyatsiya Farg‘onada](/uz/fargona/lazer-epilyatsiya), [Lazer epilyatsiya Qo‘qonda](/uz/qoqon/lazer-epilyatsiya). Qabulda kosmetolog teri va tuk turini baholaydi, kerak bo‘lsa tahlillarga yo‘naltiradi: [Kosmetolog Farg‘onada](/uz/fargona/kosmetolog), [Kosmetolog Qo‘qonda](/uz/qoqon/kosmetolog).

## Qachon shifokorga?

- tuklar **to‘satdan va tez** ko‘paysa, ovoz o‘zgarsa — zudlik bilan;
- tuk o‘sishi bilan birga **hayz sikli buzilgan** bo‘lsa;
- akne, vazn ortishi yoki soch to‘kilishi ham bo‘lsa;
- lazer epilyatsiyani rejalashtirsangiz — avval ko‘rik.

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `На подбородке, над верхней губой, на груди, животе или пояснице растут **тёмные жёсткие волосы**? Многих женщин это смущает, и обычно они борются с ними только бритвой или нитью. Но рост волос у женщины в «мужских» зонах — **гирсутизм** — часто имеет гормональную причину. Правильный путь — сначала найти причину, а потом удалять волосы.

## Что такое гирсутизм?

Гирсутизм — рост у женщины густых тёмных волос **в зонах, типичных для мужчин** (подбородок, верхняя губа, грудь, средняя линия живота, поясница, внутренняя сторона бёдер). Его нужно отличать от:

- **Гипертрихоза** — избыток тонких пушковых волос по всему телу; чаще наследственный или от лекарств, с гормонами не связан.
- **Наследственной особенности** — в некоторых семьях волосы от природы темнее и гуще, а гормоны в норме.

## Причины

- **Синдром поликистозных яичников (СПКЯ)** — самая частая причина; может сочетаться с нарушением цикла, акне, набором веса, поредением волос на голове.
- **Идиопатический гирсутизм** — гормоны и цикл в норме, но волосяные фолликулы чувствительны к андрогенам.
- **Болезни надпочечников**, повышение **пролактина** и другие эндокринные причины.
- **Некоторые лекарства**.
- **Редко, но серьёзно** — опухоли, вырабатывающие гормоны. Для них характерны **внезапный и быстрый** рост волос, **огрубение голоса**, увеличение мышц — в этом случае **срочно** к врачу.

## Как обследуют?

Перед удалением волос нужно выяснить гормональную причину, иначе результат будет недолгим. Обычно врач назначает:

- **тестостерон** (общий и свободный), **ДГЭА-С**, **17-ОН-прогестерон**;
- **ЛГ, ФСГ, пролактин**, гормоны щитовидной железы;
- **УЗИ** органов малого таза.

Анализы сдают в определённые дни цикла — срок подскажет врач. Гормональные анализы можно сдать и в лаборатории клиники: [Цены](/ru/prices). Если причина найдена, лечение проводят вместе с **эндокринологом или гинекологом**: иногда это гормональные таблетки, а при СПКЯ рост волос замедляет и снижение веса.

## Как удалять волосы?

- **Лазерная эпиляция** — самый эффективный метод для тёмных жёстких волос. Луч действует на пигмент в волосяном фолликуле. При гормональном гирсутизме нужно **больше сеансов** и затем **поддерживающие процедуры**, потому что гормоны «пробуждают» новые фолликулы. Подробнее: [Лазерная эпиляция](/ru/services/lazernaya-epilyaciya), [Лазерная эпиляция: результат и ошибки](/ru/articles/art-lazer-epilyatsiya-samara-xatolar).
- **Электроэпиляция** — для седых и светлых волос, на которые лазер не действует.
- **Бритва, крем, нить, воск** — временно. Бритьё **не делает волосы гуще** — это миф; срезанный кончик просто ощущается жёстче. Но бритва и воск могут вызывать вросшие волосы и раздражение: [Раздражение после бритья и вросшие волосы](/ru/articles/art-soqoldan-keyingi-toshma).

Лазерная эпиляция в Фергане и Коканде: [Лазерная эпиляция в Фергане](/ru/fargona/lazer-epilyatsiya), [Лазерная эпиляция в Коканде](/ru/qoqon/lazer-epilyatsiya). На приёме косметолог оценит тип кожи и волос и при необходимости направит на анализы: [Косметолог в Фергане](/ru/fargona/kosmetolog), [Косметолог в Коканде](/ru/qoqon/kosmetolog).

## Когда к врачу?

- волосы стали расти **внезапно и быстро**, изменился голос — срочно;
- вместе с ростом волос **нарушен менструальный цикл**;
- есть также акне, набор веса или выпадение волос на голове;
- вы планируете лазерную эпиляцию — сначала осмотр.

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Are **dark, coarse hairs** growing on your chin, upper lip, chest, abdomen or lower back? Many women find this distressing and usually fight it with a razor or threading alone. But hair growth in a “male” pattern in a woman, called **hirsutism**, often has a hormonal cause. The right approach is to find the cause first and then remove the hair.

## What is hirsutism?

Hirsutism is the growth of thick, dark hair in a woman **in areas typical for men**: chin, upper lip, chest, the midline of the abdomen, lower back and inner thighs. It should be told apart from:

- **Hypertrichosis**: extra fine, soft hair all over the body, often inherited or caused by medicines, and not hormone-related.
- **A family trait**: in some families hair is naturally darker and thicker, while hormones are normal.

## Causes

- **Polycystic ovary syndrome (PCOS)**: the most common cause, often with irregular periods, acne, weight gain or thinning scalp hair.
- **Idiopathic hirsutism**: hormones and periods are normal, but the hair follicles are sensitive to androgens.
- **Adrenal disorders**, raised **prolactin** and other endocrine causes.
- **Some medicines**.
- **Rare but serious**: hormone-producing tumours. Typical signs are **sudden, rapid** hair growth, a **deepening voice** and increased muscle bulk. In that case, see a doctor **urgently**.

## How is it investigated?

Before hair removal, a hormonal cause should be found, or the results will not last. A doctor usually orders:

- **testosterone** (total and free), **DHEA-S**, **17-OH progesterone**;
- **LH, FSH, prolactin** and thyroid hormones;
- a pelvic **ultrasound**.

Tests are taken on specific days of the cycle, which the doctor will advise. Hormone tests can also be done at the clinic laboratory: [Prices](/en/prices). If a cause is found, it is treated with an **endocrinologist or gynaecologist**: sometimes hormonal tablets, and in PCOS weight loss also slows hair growth.

## How should the hair be removed?

- **Laser hair removal** is the most effective method for dark, coarse hair. The beam acts on the pigment in the hair follicle. With hormonal hirsutism you need **more sessions** and then **maintenance sessions**, because hormones “wake up” new follicles. More: [Laser hair removal](/en/services/lazernaya-epilyaciya), [Laser hair removal: results and mistakes](/en/articles/art-lazer-epilyatsiya-samara-xatolar).
- **Electrolysis** works for white or light hair, which lasers do not affect.
- **Razor, creams, threading, wax** are temporary. Shaving **does not make hair thicker**; that is a myth, and the cut tip just feels coarser. But razors and wax can cause ingrown hairs and irritation: [Shaving rash and ingrown hairs](/en/articles/art-soqoldan-keyingi-toshma).

Laser hair removal in Fergana and Kokand: [Laser hair removal in Fergana](/en/fargona/lazer-epilyatsiya), [Laser hair removal in Kokand](/en/qoqon/lazer-epilyatsiya). At the visit, a cosmetologist assesses your skin and hair type and refers you for tests if needed: [Cosmetologist in Fergana](/en/fargona/kosmetolog), [Cosmetologist in Kokand](/en/qoqon/kosmetolog).

## When to see a doctor

- hair starts growing **suddenly and fast**, or your voice changes: urgently;
- hair growth comes with **irregular periods**;
- you also have acne, weight gain or scalp hair loss;
- you are planning laser hair removal: have an examination first.

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const HIRSUTISM_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Ayollarda iyak, lab, ko‘krak va qorinda ortiqcha tuk o‘sishi (girsutizm): sabablari, polikistoz tuxumdon sindromi, qaysi gormonal tahlillar kerak va lazer epilyatsiya qanday yordam beradi.',
    body: uzBody(),
    keyTakeaways: [
      'Erkaklarga xos joylarda qora tuk o‘sishi ko‘pincha gormonal sababga ega',
      'Eng ko‘p sabab — polikistoz tuxumdon sindromi',
      'To‘satdan tez tuk o‘sishi va ovoz o‘zgarishi — zudlik bilan shifokorga',
      'Tukni olib tashlashdan oldin gormonal tahlillar natijani uzoqroq qiladi',
      'Qora tuklar uchun lazer eng samarali, gormonal holatda qo‘llab-quvvatlovchi seanslar kerak',
    ],
    tags: ['Girsutizm', 'Ortiqcha tuk', 'Lazer epilyatsiya', 'Polikistoz tuxumdon', 'Kosmetolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Tuklar to‘satdan va tez ko‘paysa',
      'Hayz sikli buzilgan bo‘lsa',
      'Akne, vazn ortishi yoki soch to‘kilishi ham bo‘lsa',
      'Lazer epilyatsiyadan oldin',
    ],
    faq: [
      {
        question: 'Ustara bilan qirish tukni qalinlashtiradimi?',
        answer:
          'Yo‘q, bu afsona. Ustara follikulga ta’sir qilmaydi, faqat tukning kesilgan uchi qattiqroq seziladi. Lekin ustara ichga o‘sgan tuk va ta’sirlanishga olib kelishi mumkin.',
      },
      {
        question: 'Lazer epilyatsiya girsutizmda bir umrga yordam beradimi?',
        answer:
          'Lazer tuklarni sezilarli va uzoq muddatga kamaytiradi. Gormonal sabab bo‘lsa, yangi tuklar paydo bo‘lishi mumkin, shuning uchun sababni davolash va vaqti-vaqti bilan qo‘llab-quvvatlovchi seanslar tavsiya etiladi.',
      },
      {
        question: 'Qaysi shifokorga borish kerak?',
        answer:
          'Kosmetolog yoki dermatolog tuk va teri turini baholaydi va tahlillarga yo‘naltiradi. Gormonal sabab topilsa, endokrinolog yoki ginekolog bilan birga davolanadi.',
      },
    ],
  },
  ru: {
    summary:
      'Избыточный рост волос у женщин на подбородке, над губой, на груди и животе (гирсутизм): причины, синдром поликистозных яичников, какие гормональные анализы нужны и как помогает лазерная эпиляция.',
    body: ruBody(),
    keyTakeaways: [
      'Тёмные волосы в «мужских» зонах часто имеют гормональную причину',
      'Самая частая причина — синдром поликистозных яичников',
      'Внезапный быстрый рост волос и изменение голоса — срочно к врачу',
      'Гормональные анализы до удаления волос делают результат дольше',
      'Для тёмных волос лазер эффективнее всего, при гормональной причине нужны поддерживающие сеансы',
    ],
    tags: ['Гирсутизм', 'Лишние волосы', 'Лазерная эпиляция', 'Поликистоз яичников', 'Косметолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Волосы стали расти внезапно и быстро',
      'Нарушен менструальный цикл',
      'Есть акне, набор веса или выпадение волос',
      'Перед лазерной эпиляцией',
    ],
    faq: [
      {
        question: 'Бритьё делает волосы гуще?',
        answer:
          'Нет, это миф. Бритва не влияет на фолликул, просто срезанный кончик волоса ощущается жёстче. Но бритьё может вызывать вросшие волосы и раздражение.',
      },
      {
        question: 'Поможет ли лазерная эпиляция при гирсутизме навсегда?',
        answer:
          'Лазер заметно и надолго уменьшает количество волос. При гормональной причине могут появляться новые волосы, поэтому рекомендуют лечить причину и периодически проводить поддерживающие сеансы.',
      },
      {
        question: 'К какому врачу идти?',
        answer:
          'Косметолог или дерматолог оценит тип волос и кожи и направит на анализы. Если найдена гормональная причина, лечение проводят вместе с эндокринологом или гинекологом.',
      },
    ],
  },
  en: {
    summary:
      'Excess hair in women on the chin, upper lip, chest and abdomen (hirsutism): causes, polycystic ovary syndrome, which hormone tests are needed and how laser hair removal helps.',
    body: enBody(),
    keyTakeaways: [
      'Dark hair in male-pattern areas often has a hormonal cause',
      'The most common cause is polycystic ovary syndrome',
      'Sudden rapid hair growth and a voice change need a doctor urgently',
      'Hormone tests before hair removal make the results last longer',
      'Laser works best for dark hair; hormonal cases need maintenance sessions',
    ],
    tags: ['Hirsutism', 'Excess hair', 'Laser hair removal', 'PCOS', 'Cosmetologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Hair starts growing suddenly and fast',
      'Your periods are irregular',
      'You also have acne, weight gain or hair loss',
      'Before laser hair removal',
    ],
    faq: [
      {
        question: 'Does shaving make hair thicker?',
        answer:
          'No, that is a myth. A razor does not affect the follicle; the cut tip simply feels coarser. Shaving can, however, cause ingrown hairs and irritation.',
      },
      {
        question: 'Will laser hair removal fix hirsutism for good?',
        answer:
          'Laser reduces hair markedly and for a long time. With a hormonal cause new hairs can appear, so treating the cause and occasional maintenance sessions are recommended.',
      },
      {
        question: 'Which doctor should I see?',
        answer:
          'A cosmetologist or dermatologist assesses your hair and skin type and refers you for tests. If a hormonal cause is found, it is treated together with an endocrinologist or gynaecologist.',
      },
    ],
  },
};

export const HIRSUTISM_ARTICLE: Article = {
  id: 'art-hirsutizm',
  slug: 'hirsutizm',
  title: {
    uz: 'Ayollarda ortiqcha tuk o‘sishi (girsutizm): sabab va davo',
    ru: 'Избыточный рост волос у женщин (гирсутизм): причины и лечение',
    en: 'Excess Hair Growth in Women (Hirsutism): Causes and Treatment',
  },
  summary: {
    uz: HIRSUTISM_ARTICLE_CATALOG.uz.summary,
    ru: HIRSUTISM_ARTICLE_CATALOG.ru.summary,
    en: HIRSUTISM_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: HIRSUTISM_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: HIRSUTISM_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: HIRSUTISM_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Kamolova Barno',
    ru: 'Камолова Барно',
    en: 'Barno Kamolova',
  },
  date: '2026-12-17',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
