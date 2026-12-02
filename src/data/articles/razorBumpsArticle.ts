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
 * Razor bumps: pseudofolliculitis (ingrown hairs, mostly curly/coarse hair, neck and beard line),
 * razor burn and bacterial folliculitis — how to tell them apart, a shaving routine that actually
 * reduces bumps (prepare, sharp single blade, with the grain, no stretching, leave a little
 * stubble), why not to dig hairs out, when a doctor is needed (pustules, boils, dark marks,
 * keloid-prone skin), and laser hair removal as the long-term fix for people who keep getting
 * them. Links to the clinic's laser hair removal pages in both cities.
 */

const COVER = {
  uz: '/articles/soqoldan-keyingi-toshma-cover-uz.jpg',
  ru: '/articles/soqoldan-keyingi-toshma-cover-ru.jpg',
  en: '/articles/soqoldan-keyingi-toshma-cover-en.jpg',
};

function uzBody(): string {
  return `Soqol olgandan keyin bo‘yinda va jag‘ ostida qizil do‘mboqchalar, achishish, ba’zan yiringli nuqtalar — ko‘p erkaklar va tuk olib tashlaydigan ayollar duch keladigan muammo. Ko‘pincha bu **ichga o‘sgan tuklar** (psevdofollikulit). U xavfli emas, lekin qora dog‘ va chandiq qoldirishi mumkin. Yaxshi xabar: to‘g‘ri soqol olish usuli va kerak bo‘lsa lazer epilyatsiya bu muammoni sezilarli kamaytiradi.

## Uch xil holat

| Holat | Qanday ko‘rinadi | Sababi |
|---|---|---|
| Ustara “kuyishi” | Soqoldan so‘ng darhol qizarish, achishish | Teri ishqalanishi va ta’sirlanishi |
| Ichga o‘sgan tuklar | 1–2 kundan keyin tuk atrofida qattiq qizil do‘mboqcha, ichida tuk ko‘rinishi mumkin | O‘tkir kesilgan jingalak tuk teriga qayta kiradi |
| Bakterial follikulit | Tuk atrofida yiringli nuqtalar, og‘riq, tarqalishi mumkin | Follikulaga bakteriya tushadi |

Ichga o‘sgan tuklar ko‘proq **qattiq, jingalak tukli** odamlarda, bo‘yin va jag‘ chizig‘ida uchraydi.

## Soqolni qanday to‘g‘ri olish kerak?

1. **Terini tayyorlang** — iliq suv bilan yuving yoki dushdan keyin oling, tuk yumshasin.
2. **Soqol olish geli yoki kremi** — quruq teriga ustara yurgizmang.
3. **O‘tkir ustara** — bir tig‘li ustara ko‘p tig‘lilarga nisbatan tukni teri ostidan kamroq kesadi. Ustara xiralashsa, almashtiring.
4. **Tuk o‘sishi yo‘nalishida** oling, terini tortmang va bir joydan ko‘p marta o‘tmang.
5. **Biroz tuk qoldiring** — juda “toza” soqol ichga o‘sishni kuchaytiradi. Elektr soqol mashinasi yoki trimmer ko‘pincha yaxshiroq.
6. Keyin **sovuq suv** bilan yuving va spirtsiz tinchlantiruvchi vosita surting.

Muammo ko‘p bo‘lsa, soqolni 3–4 hafta qo‘yib yuborish ichga o‘sgan tuklarni o‘z-o‘zidan chiqarishga imkon beradi.

## Qilmang

- tuklarni **igna yoki pinset bilan kovlamang**, do‘mboqchalarni siqmang — infeksiya, qora dog‘ va chandiq xavfi bor;
- spirtli losyon bilan yallig‘langan terini “kuydirmang”;
- o‘zingizcha antibiotikli yoki gormonli krem surtmang.

## Qachon shifokorga?

- **yiringli** do‘mboqchalar ko‘p yoki tarqalayotgan bo‘lsa;
- og‘riqli katta tugunlar — **chipqon** paydo bo‘lsa;
- do‘mboqchalar o‘rnida **qora dog‘lar** yoki qattiq chandiqlar qolayotgan bo‘lsa;
- **keloid**ga moyillik bo‘lsa — har bir tirnalish qalin chandiq qoldirishi mumkin;
- to‘g‘ri soqol olish usuliga qaramay muammo yo‘qolmasa.

Dermatolog follikulit bo‘lsa davolaydi, yallig‘lanishni tinchlantiradi va qora dog‘lar bo‘yicha maslahat beradi. Batafsil: [Chipqon va follikulit](/uz/articles/art-chipqon-follikulit), [Keloid chandiq](/uz/articles/art-keloid-chandiq).

## Uzoq muddatli yechim: lazer epilyatsiya

Ichga o‘sgan tuklar qayta-qayta bo‘lsa, **lazer epilyatsiya** tuklar sonini va qalinligini kamaytiradi — shu bilan birga ichga o‘sish ham kamayadi. Erkaklarda ko‘pincha bo‘yin sohasi, ayollarda — iyak, bikini va oyoqlar. Kurs bir necha seansdan iborat. Muolajadan oldin kosmetolog teri va tuk turini baholaydi.

Batafsil: [Lazer epilyatsiyasi: samara va xatolar](/uz/articles/art-lazer-epilyatsiya-samara-xatolar).

Lazer epilyatsiya: [Farg‘onada](/uz/fargona/lazer-epilyatsiya), [Qo‘qonda](/uz/qoqon/lazer-epilyatsiya). Dermatolog qabuli: [Farg‘onada](/uz/fargona/dermatolog), [Qo‘qonda](/uz/qoqon/dermatolog).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `После бритья на шее и под челюстью красные бугорки, жжение, иногда гнойные точки — с этим сталкиваются многие мужчины и женщины, которые удаляют волосы. Чаще всего это **вросшие волосы** (псевдофолликулит). Это не опасно, но может оставлять тёмные пятна и рубцы. Хорошая новость: правильная техника бритья, а при необходимости лазерная эпиляция, заметно уменьшают проблему.

## Три разных состояния

| Состояние | Как выглядит | Причина |
|---|---|---|
| Раздражение от бритвы | Сразу после бритья покраснение и жжение | Трение и раздражение кожи |
| Вросшие волосы | Через 1–2 дня плотный красный бугорок вокруг волоса, внутри может быть виден волос | Остро срезанный вьющийся волос снова входит в кожу |
| Бактериальный фолликулит | Гнойнички вокруг волос, боль, может распространяться | В фолликул попадают бактерии |

Вросшие волосы чаще бывают у людей с **жёсткими вьющимися волосами**, на шее и по линии челюсти.

## Как правильно бриться?

1. **Подготовьте кожу** — умойтесь тёплой водой или брейтесь после душа, чтобы волос размягчился.
2. **Гель или крем для бритья** — не брейте сухую кожу.
3. **Острая бритва** — бритва с одним лезвием реже срезает волос ниже уровня кожи, чем многолезвийные. Затупилась — меняйте.
4. **Брейте по росту волос**, не натягивайте кожу и не проходите много раз по одному месту.
5. **Оставляйте немного щетины** — «гладкое» бритьё усиливает врастание. Электробритва или триммер часто лучше.
6. Затем умойтесь **прохладной водой** и нанесите успокаивающее средство без спирта.

Если проблема выраженная, можно отпустить бороду на 3–4 недели — вросшие волосы выйдут сами.

## Не делайте

- **не выковыривайте волосы иглой или пинцетом**, не выдавливайте бугорки — риск инфекции, тёмных пятен и рубцов;
- не «прижигайте» воспалённую кожу спиртовым лосьоном;
- не мажьте самостоятельно кремы с антибиотиками или гормонами.

## Когда к врачу?

- **гнойничков** много или они распространяются;
- появились болезненные крупные узлы — **фурункулы**;
- на месте бугорков остаются **тёмные пятна** или плотные рубцы;
- есть склонность к **келоидам** — каждый расчёс может оставить толстый рубец;
- несмотря на правильное бритьё, проблема не уходит.

Дерматолог вылечит фолликулит, снимет воспаление и подскажет, что делать с тёмными пятнами. Подробнее: [Фурункул и фолликулит](/ru/articles/art-chipqon-follikulit), [Келоидный рубец](/ru/articles/art-keloid-chandiq).

## Долгосрочное решение: лазерная эпиляция

Если вросшие волосы появляются снова и снова, **лазерная эпиляция** уменьшает количество и толщину волос — а вместе с этим и врастание. У мужчин чаще всего это зона шеи, у женщин — подбородок, бикини и ноги. Курс состоит из нескольких сеансов. Перед процедурой косметолог оценивает тип кожи и волос.

Подробнее: [Лазерная эпиляция: результат и ошибки](/ru/articles/art-lazer-epilyatsiya-samara-xatolar).

Лазерная эпиляция: [в Фергане](/ru/fargona/lazer-epilyatsiya), [в Коканде](/ru/qoqon/lazer-epilyatsiya). Приём дерматолога: [в Фергане](/ru/fargona/dermatolog), [в Коканде](/ru/qoqon/dermatolog).

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Red bumps on the neck and under the jaw after shaving, stinging, sometimes pus spots: a problem many men, and women who remove hair, know well. Most often these are **ingrown hairs** (pseudofolliculitis). They are not dangerous, but they can leave dark marks and scars. The good news: the right shaving technique and, where needed, laser hair removal reduce the problem a lot.

## Three different conditions

| Condition | What it looks like | Cause |
|---|---|---|
| Razor burn | Redness and stinging straight after shaving | Friction and skin irritation |
| Ingrown hairs | After 1–2 days, a firm red bump around a hair; the hair may be visible inside | A sharply cut curly hair re-enters the skin |
| Bacterial folliculitis | Pus spots around hairs, pain, may spread | Bacteria get into the follicle |

Ingrown hairs are more common in people with **coarse, curly hair**, on the neck and along the jawline.

## How to shave properly

1. **Prepare the skin**: wash with warm water or shave after a shower so the hair softens.
2. **Shaving gel or cream**: never shave dry skin.
3. **A sharp razor**: a single blade cuts the hair below the skin surface less often than multi-blade razors. Replace it when it gets dull.
4. **Shave with the grain**, do not stretch the skin and do not go over the same spot many times.
5. **Leave a little stubble**: a very close shave increases ingrowing. An electric shaver or trimmer is often better.
6. Rinse with **cool water** and apply an alcohol-free soothing product.

If the problem is marked, growing a beard for 3–4 weeks lets ingrown hairs come out on their own.

## Do not

- **dig hairs out with a needle or tweezers** or squeeze the bumps: infection, dark marks and scars can follow;
- “burn” inflamed skin with an alcohol aftershave;
- use antibiotic or steroid creams on your own.

## When to see a doctor

- there are many **pus spots** or they are spreading;
- painful large lumps (**boils**) appear;
- the bumps leave **dark marks** or firm scars;
- you are prone to **keloids**, where every scratch can leave a thick scar;
- the problem persists despite good shaving technique.

A dermatologist treats folliculitis, settles the inflammation and advises on dark marks. More: [Boils and folliculitis](/en/articles/art-chipqon-follikulit), [Keloid scars](/en/articles/art-keloid-chandiq).

## The long-term fix: laser hair removal

If ingrown hairs keep coming back, **laser hair removal** reduces the number and thickness of hairs, and with them the ingrowing. For men it is most often the neck; for women the chin, bikini line and legs. A course takes several sessions. Before treatment the cosmetologist assesses your skin and hair type.

More: [Laser hair removal: results and mistakes](/en/articles/art-lazer-epilyatsiya-samara-xatolar).

Laser hair removal: [in Fergana](/en/fargona/lazer-epilyatsiya), [in Kokand](/en/qoqon/lazer-epilyatsiya). Book a dermatologist: [in Fergana](/en/fargona/dermatolog), [in Kokand](/en/qoqon/dermatolog).

*This article is for general information. Only a doctor can diagnose and prescribe treatment.*`;
}

export const RAZOR_BUMPS_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Soqoldan keyingi toshma va ichga o‘sgan tuklar: ustara kuyishi, psevdofollikulit va follikulit farqi, to‘g‘ri soqol olish usuli, nima uchun tuklarni kovlash mumkin emas va lazer epilyatsiya uzoq muddatli yechim sifatida.',
    body: uzBody(),
    keyTakeaways: [
      'Ko‘pincha bu ichga o‘sgan tuklar — jingalak, qattiq tukda ko‘p uchraydi',
      'Tuk o‘sishi yo‘nalishida, o‘tkir ustara bilan, terini tortmasdan oling',
      'Juda “toza” soqol ichga o‘sishni kuchaytiradi',
      'Tuklarni igna bilan kovlash qora dog‘ va chandiq qoldiradi',
      'Qayta-qayta bo‘lsa, lazer epilyatsiya muammoni kamaytiradi',
    ],
    tags: ['Ichga o‘sgan tuk', 'Soqoldan keyingi toshma', 'Psevdofollikulit', 'Lazer epilyatsiya', 'Dermatolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Yiringli do‘mboqchalar ko‘p yoki tarqalayotgan bo‘lsa',
      'Og‘riqli katta tugun (chipqon) paydo bo‘lsa',
      'Qora dog‘ yoki chandiq qolayotgan bo‘lsa',
      'Keloidga moyillik bo‘lsa',
    ],
    faq: [
      {
        question: 'Ichga o‘sgan tukni chiqarib olsa bo‘ladimi?',
        answer:
          'Igna yoki pinset bilan kovlash tavsiya qilinmaydi: infeksiya, qora dog‘ va chandiq xavfi bor. Ko‘pincha soqol olishni bir muddat to‘xtatish tuk o‘z-o‘zidan chiqishiga yetadi.',
      },
      {
        question: 'Qaysi ustara yaxshiroq?',
        answer:
          'Ichga o‘sgan tuklarda o‘tkir bir tig‘li ustara yoki elektr soqol mashinasi, trimmer ko‘pincha yaxshiroq. Ko‘p tig‘li ustara tukni teri ostidan kesib, ichga o‘sishni kuchaytirishi mumkin.',
      },
      {
        question: 'Lazer epilyatsiya ichga o‘sgan tuklarga yordam beradimi?',
        answer:
          'Ha, tuklar soni va qalinligi kamaygani sari ichga o‘sish ham kamayadi. Kurs bir necha seansdan iborat, teri va tuk turini kosmetolog oldindan baholaydi.',
      },
      {
        question: 'Do‘mboqchalardan qora dog‘ qoldi, o‘tib ketadimi?',
        answer:
          'Yallig‘lanishdan keyingi dog‘lar ko‘pincha bir necha oyda och tusga kiradi. Quyoshdan himoya qilish va yangi yallig‘lanishning oldini olish muhim. Uzoq qolsa, dermatolog davo usullarini tavsiya qiladi.',
      },
    ],
  },
  ru: {
    summary:
      'Раздражение после бритья и вросшие волосы: раздражение от бритвы, псевдофолликулит и фолликулит, правильная техника бритья, почему нельзя выковыривать волосы и лазерная эпиляция как долгосрочное решение.',
    body: ruBody(),
    keyTakeaways: [
      'Чаще всего это вросшие волосы — особенно при жёстких вьющихся волосах',
      'Брейтесь по росту волос острой бритвой, не натягивая кожу',
      'Слишком гладкое бритьё усиливает врастание',
      'Выковыривание волос иглой оставляет тёмные пятна и рубцы',
      'При постоянных вросших волосах помогает лазерная эпиляция',
    ],
    tags: ['Вросшие волосы', 'Раздражение после бритья', 'Псевдофолликулит', 'Лазерная эпиляция', 'Дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Гнойничков много или они распространяются',
      'Появился болезненный крупный узел (фурункул)',
      'Остаются тёмные пятна или рубцы',
      'Есть склонность к келоидам',
    ],
    faq: [
      {
        question: 'Можно ли вытащить вросший волос?',
        answer:
          'Выковыривать иглой или пинцетом не рекомендуется: риск инфекции, тёмных пятен и рубцов. Часто достаточно на время перестать бриться, и волос выйдет сам.',
      },
      {
        question: 'Какая бритва лучше?',
        answer:
          'При вросших волосах часто лучше острая бритва с одним лезвием, электробритва или триммер. Многолезвийная бритва может срезать волос ниже кожи и усилить врастание.',
      },
      {
        question: 'Помогает ли лазерная эпиляция от вросших волос?',
        answer:
          'Да, по мере уменьшения количества и толщины волос уменьшается и врастание. Курс — несколько сеансов, тип кожи и волос косметолог оценивает заранее.',
      },
      {
        question: 'После бугорков остались тёмные пятна — пройдут?',
        answer:
          'Пятна после воспаления часто светлеют за несколько месяцев. Важно защищать кожу от солнца и не допускать нового воспаления. Если держатся долго, дерматолог подскажет методы лечения.',
      },
    ],
  },
  en: {
    summary:
      'Shaving rash and ingrown hairs: razor burn, pseudofolliculitis and folliculitis, a shaving routine that helps, why not to dig hairs out, and laser hair removal as the long-term fix.',
    body: enBody(),
    keyTakeaways: [
      'Most often these are ingrown hairs, especially with coarse curly hair',
      'Shave with the grain using a sharp razor, without stretching the skin',
      'A very close shave increases ingrowing',
      'Digging hairs out with a needle leaves dark marks and scars',
      'If they keep returning, laser hair removal helps',
    ],
    tags: ['Ingrown hairs', 'Shaving rash', 'Pseudofolliculitis', 'Laser hair removal', 'Dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Pus spots are numerous or spreading',
      'A painful large lump (boil) appears',
      'Dark marks or scars are left behind',
      'You are prone to keloids',
    ],
    faq: [
      {
        question: 'Can I pull out an ingrown hair?',
        answer:
          'Digging it out with a needle or tweezers is not recommended: infection, dark marks and scars can follow. Often stopping shaving for a while is enough for the hair to come out on its own.',
      },
      {
        question: 'Which razor is better?',
        answer:
          'With ingrown hairs, a sharp single-blade razor, an electric shaver or a trimmer is often better. A multi-blade razor can cut the hair below the skin and make ingrowing worse.',
      },
      {
        question: 'Does laser hair removal help ingrown hairs?',
        answer:
          'Yes: as the number and thickness of hairs fall, so does ingrowing. A course is several sessions, and the cosmetologist assesses skin and hair type first.',
      },
      {
        question: 'The bumps left dark marks. Will they fade?',
        answer:
          'Marks after inflammation often lighten over a few months. Sun protection and preventing new inflammation matter. If they last, a dermatologist can suggest treatments.',
      },
    ],
  },
};

export const RAZOR_BUMPS_ARTICLE: Article = {
  id: 'art-soqoldan-keyingi-toshma',
  slug: 'soqoldan-keyingi-toshma',
  title: {
    uz: 'Soqoldan keyingi toshma va ichga o‘sgan tuklar: sabablari va yechim',
    ru: 'Раздражение после бритья и вросшие волосы: причины и решение',
    en: 'Shaving Rash and Ingrown Hairs: Causes and Solutions',
  },
  summary: {
    uz: RAZOR_BUMPS_ARTICLE_CATALOG.uz.summary,
    ru: RAZOR_BUMPS_ARTICLE_CATALOG.ru.summary,
    en: RAZOR_BUMPS_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: RAZOR_BUMPS_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: RAZOR_BUMPS_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: RAZOR_BUMPS_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Kodirova Dilafruzxon',
    ru: 'Кодирова Дилафрузхон',
    en: 'Dr. Dilafruzkhon Kodirova',
  },
  date: '2027-01-02',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
