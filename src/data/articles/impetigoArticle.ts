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
 * Impetigo in children: a contagious superficial bacterial skin infection (staph, strep) with
 * honey-coloured crusts around the nose and mouth, common after a runny nose in winter. How it
 * looks (crusted and bullous), how it differs from cold sores, eczema and ringworm, how it
 * spreads, treatment (cleaning crusts, prescription antibiotic ointment, tablets when it is
 * widespread), when the child can return to kindergarten, and when to go urgently. No
 * self-prescribed antibiotics, no prices.
 */

const COVER = {
  uz: '/articles/impetigo-bolalarda-cover-uz.jpg',
  ru: '/articles/impetigo-bolalarda-cover-ru.jpg',
  en: '/articles/impetigo-bolalarda-cover-en.jpg',
};

function uzBody(): string {
  return `Bolaning burni yoki og‘zi atrofida qizil dog‘lar paydo bo‘lib, tez orada ustida **asalrang sariq qobiqlar** hosil bo‘ldimi? Bu ko‘pincha **impetigo** — terining yuzaki bakterial infeksiyasi. U bolalarda, ayniqsa qishda tumov va yo‘taldan keyin tez-tez uchraydi. Impetigo **yuqumli**, lekin to‘g‘ri davo bilan tez o‘tadi.

## Impetigo nima va qanday yuqadi?

Impetigoni **stafilokokk** yoki **streptokokk** bakteriyalari chaqiradi. Ular teridagi mayda shikastlarga kiradi: tirnalish, hasharot chaqishi, ekzema yoki tumovda burun ostidagi ta’sirlangan teri.

Yuqish yo‘llari:

- qo‘l bilan — bola o‘choqni qashlab, boshqa joylarga va boshqa bolalarga olib o‘tadi;
- umumiy sochiq, yostiq, o‘yinchoqlar orqali;
- bog‘cha va maktabda yaqin muloqotda.

## Qanday ko‘rinadi?

- **Qobiqli shakl** (eng ko‘p uchraydi): qizil dog‘ → mayda pufakcha → tez yoriladi → ustida **asalrang sariq qobiq**. Ko‘pincha burun va og‘iz atrofida, keyin yuz, qo‘llarga tarqaladi.
- **Pufakli shakl**: kattaroq, ichida tiniq yoki loyqa suyuqlik bo‘lgan bo‘shashgan pufaklar, ko‘proq chaqaloqlarda, tana va taglik sohasida.

Odatda qichishish yengil, umumiy holat buzilmaydi. Isitma kam uchraydi.

## Impetigomi yoki boshqa narsa?

- **Gerpes (uchuq)** — lab chegarasida guruh bo‘lib joylashgan mayda pufakchalar, achishish bilan; qobig‘i asalrang emas: [Gerpes](/uz/articles/art-gerpes).
- **Ekzema yoki atopik dermatit** — quruq, qichiydigan dog‘lar; lekin ekzema ustiga impetigo ham qo‘shilishi mumkin: [Bolalarda atopik dermatit](/uz/articles/art-bolalarda-atopik-dermatit).
- **Teri zamburug‘i (temiratki)** — halqa shaklidagi dog‘, chetida po‘st: [Teri zamburug‘i](/uz/articles/art-teri-zamburugi).

Bolalardagi boshqa toshmalar haqida: [Bolalarda teri toshmalari](/uz/articles/art-bolalarda-teri-toshmalari).

## Qanday davolanadi?

Davoni shifokor belgilaydi. Odatda:

1. Qobiqlar iliq suv yoki antiseptik bilan **yumshatilib, ehtiyotkorlik bilan** olinadi.
2. O‘choqlarga **antibiotikli malham** surtiladi — retsept bo‘yicha, odatda 5–7 kun.
3. O‘choqlar ko‘p bo‘lsa, tarqalayotgan bo‘lsa yoki malham yordam bermasa — **tabletka yoki sirop antibiotik**.

O‘zboshimchalik bilan antibiotik bermang va uydagi tasodifiy malhamlarni surtmang: noto‘g‘ri vosita infeksiyani to‘xtatmaydi, gormonal kremlar esa uni kuchaytirishi mumkin.

## Tarqalishning oldini olish

- bolaning **tirnoqlarini qisqa** kesing, o‘choqni qashlamasligiga harakat qiling;
- alohida **sochiq** va yostiq jildi; ularni issiq suvda yuving;
- malham surtgandan keyin va oldin **qo‘lni yuving**;
- bola odatda davo boshlangandan **48 soat** o‘tgach yoki qobiqlar quriganida bog‘chaga qaytishi mumkin — aniq muddatni shifokor aytadi.

## Qachon shifokorga, qachon zudlik bilan?

Impetigoga shubha bo‘lsa, shifokorga ko‘rsating — tashxis va to‘g‘ri malham kerak. **Zudlik bilan** murojaat qiling, agar:

- bola **chaqaloq** bo‘lsa;
- **isitma** chiqsa, bola holsiz bo‘lsa;
- qizarish tez kengaysa, teri shishsa va og‘risa;
- siydik rangi o‘zgarsa yoki yuz shishsa (bir necha hafta o‘tib bo‘lsa ham);
- 3–4 kunlik davodan keyin yaxshilanish bo‘lmasa.

Bolalar dermatologi: [Bolalar dermatologi Farg‘onada](/uz/fargona/bolalar-dermatologi), [Bolalar dermatologi Qo‘qonda](/uz/qoqon/bolalar-dermatologi).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `У ребёнка вокруг носа или рта появились красные пятна, а вскоре на них образовались **медово-жёлтые корочки**? Чаще всего это **импетиго** — поверхностная бактериальная инфекция кожи. Оно часто бывает у детей, особенно зимой после насморка и кашля. Импетиго **заразно**, но при правильном лечении быстро проходит.

## Что такое импетиго и как оно передаётся?

Импетиго вызывают бактерии **стафилококк** или **стрептококк**. Они проникают через мелкие повреждения кожи: расчёсы, укусы насекомых, экзему или раздражённую кожу под носом при насморке.

Пути передачи:

- руками — ребёнок расчёсывает очаг и переносит инфекцию на другие участки и другим детям;
- через общее полотенце, подушку, игрушки;
- при близком общении в детском саду и школе.

## Как выглядит?

- **Корковая форма** (самая частая): красное пятно → маленький пузырёк → быстро лопается → **медово-жёлтая корочка**. Чаще вокруг носа и рта, затем распространяется на лицо и руки.
- **Буллёзная форма**: более крупные вялые пузыри с прозрачным или мутным содержимым, чаще у младенцев, на туловище и в области подгузника.

Обычно зуд небольшой, общее состояние не страдает. Температура бывает редко.

## Импетиго или что-то другое?

- **Герпес** — группа мелких пузырьков на границе губы с жжением; корочка не медовая: [Герпес](/ru/articles/art-gerpes).
- **Экзема или атопический дерматит** — сухие зудящие пятна; но на экзему тоже может присоединиться импетиго: [Атопический дерматит у детей](/ru/articles/art-bolalarda-atopik-dermatit).
- **Грибковый лишай** — пятно в виде кольца с шелушением по краю: [Грибок кожи](/ru/articles/art-teri-zamburugi).

О других высыпаниях у детей: [Сыпь у детей](/ru/articles/art-bolalarda-teri-toshmalari).

## Как лечат?

Лечение назначает врач. Обычно:

1. Корочки **размягчают** тёплой водой или антисептиком и **аккуратно** удаляют.
2. На очаги наносят **мазь с антибиотиком** — по рецепту, обычно 5–7 дней.
3. Если очагов много, они распространяются или мазь не помогает, — **антибиотик в таблетках или сиропе**.

Не давайте антибиотики самостоятельно и не мажьте случайными мазями из домашней аптечки: неподходящее средство не остановит инфекцию, а гормональные кремы могут её усилить.

## Как не допустить распространения

- **коротко стригите ногти** ребёнку, старайтесь, чтобы он не расчёсывал очаги;
- отдельное **полотенце** и наволочка; стирайте их в горячей воде;
- **мойте руки** до и после нанесения мази;
- в детский сад ребёнок обычно может вернуться через **48 часов** от начала лечения или когда корочки подсохнут — точный срок скажет врач.

## Когда к врачу и когда срочно?

При подозрении на импетиго покажите ребёнка врачу — нужны диагноз и правильная мазь. **Срочно** обращайтесь, если:

- ребёнок — **младенец**;
- поднялась **температура**, ребёнок вялый;
- покраснение быстро расширяется, кожа отекает и болит;
- изменился цвет мочи или отекло лицо (даже через несколько недель);
- за 3–4 дня лечения нет улучшения.

Детский дерматолог: [Детский дерматолог в Фергане](/ru/fargona/bolalar-dermatologi), [Детский дерматолог в Коканде](/ru/qoqon/bolalar-dermatologi).

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Have red spots appeared around your child’s nose or mouth and soon formed **honey-coloured crusts**? Most often this is **impetigo**, a superficial bacterial skin infection. It is common in children, especially in winter after a runny nose or cough. Impetigo is **contagious**, but with the right treatment it clears quickly.

## What is impetigo and how does it spread?

Impetigo is caused by **staphylococcus** or **streptococcus** bacteria. They enter through small breaks in the skin: scratches, insect bites, eczema, or irritated skin under the nose during a cold.

It spreads:

- by hand: the child scratches a patch and carries it to other areas and other children;
- through shared towels, pillows and toys;
- through close contact at kindergarten and school.

## What does it look like?

- **Crusted impetigo** (the most common): red spot → small blister → bursts quickly → **honey-coloured crust**. Usually around the nose and mouth, then spreading to the face and hands.
- **Bullous impetigo**: larger, floppy blisters with clear or cloudy fluid, more often in babies, on the trunk and the nappy area.

Itching is usually mild and the child is otherwise well. Fever is uncommon.

## Impetigo or something else?

- **Cold sores (herpes)**: a cluster of small blisters on the lip border with burning; the crust is not honey-coloured: [Herpes](/en/articles/art-gerpes).
- **Eczema or atopic dermatitis**: dry, itchy patches, though impetigo can also develop on top of eczema: [Atopic dermatitis in children](/en/articles/art-bolalarda-atopik-dermatit).
- **Ringworm**: a ring-shaped patch with scaling at the edge: [Skin fungus](/en/articles/art-teri-zamburugi).

About other rashes in children: [Skin rashes in children](/en/articles/art-bolalarda-teri-toshmalari).

## How is it treated?

A doctor decides on treatment. Usually:

1. The crusts are **softened** with warm water or an antiseptic and **gently** removed.
2. An **antibiotic ointment** is applied to the patches, on prescription, usually for 5–7 days.
3. If there are many patches, they are spreading or the ointment is not working: **antibiotic tablets or syrup**.

Don’t give antibiotics on your own, and don’t use random creams from the medicine cabinet: the wrong product will not stop the infection, and steroid creams can make it worse.

## Stopping it from spreading

- keep the child’s **nails short** and try to stop them scratching;
- a separate **towel** and pillowcase, washed in hot water;
- **wash hands** before and after applying the ointment;
- a child can usually return to kindergarten **48 hours** after starting treatment or once the crusts have dried; the doctor will confirm.

## When to see a doctor, and when urgently

If you suspect impetigo, show your child to a doctor: you need a diagnosis and the right ointment. Go **urgently** if:

- the child is a **baby**;
- there is a **fever** or the child is listless;
- redness spreads fast and the skin becomes swollen and painful;
- the urine changes colour or the face swells (even weeks later);
- there is no improvement after 3–4 days of treatment.

Paediatric dermatologist: [Paediatric dermatologist in Fergana](/en/fargona/bolalar-dermatologi), [Paediatric dermatologist in Kokand](/en/qoqon/bolalar-dermatologi).

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const IMPETIGO_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Bolalarda impetigo: burun va og‘iz atrofidagi asalrang qobiqlar, qanday yuqadi, gerpes va ekzemadan farqi, malham va antibiotik bilan davolash, bog‘chaga qachon qaytish va qachon zudlik bilan shifokorga.',
    body: uzBody(),
    keyTakeaways: [
      'Asalrang sariq qobiqlar — impetigoning eng tipik belgisi',
      'Impetigo yuqumli: qo‘l, sochiq va o‘yinchoqlar orqali tarqaladi',
      'Davo — retsept bo‘yicha antibiotikli malham, kerak bo‘lsa tabletka',
      'Davo boshlangandan 48 soat o‘tib bola odatda bog‘chaga qaytishi mumkin',
      'Chaqaloq, isitma yoki tez tarqalish — zudlik bilan shifokorga',
    ],
    tags: ['Impetigo', 'Bolalarda toshma', 'Teri infeksiyasi', 'Bolalar dermatologi', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Impetigoga shubha bo‘lsa',
      'Bola chaqaloq bo‘lsa yoki isitma chiqsa',
      'Qizarish tez kengaysa va og‘risa',
      '3–4 kunlik davodan keyin yaxshilanmasa',
    ],
    faq: [
      {
        question: 'Impetigo kattalarga yuqadimi?',
        answer:
          'Ha, kattalarga ham yuqishi mumkin, ayniqsa terida tirnalish yoki ekzema bo‘lsa. Bola bilan muloqotdan keyin qo‘lni yuvish va alohida sochiq ishlatish yuqish xavfini kamaytiradi.',
      },
      {
        question: 'Impetigo o‘z-o‘zidan o‘tadimi?',
        answer:
          'Yengil holatlarda ba’zan o‘tadi, lekin bu vaqtda bola boshqalarga yuqtiradi va o‘choqlar tarqaladi. To‘g‘ri malham bilan kasallik tezroq o‘tadi va asoratlar xavfi kamayadi.',
      },
      {
        question: 'Impetigodan keyin iz qoladimi?',
        answer:
          'Odatda yo‘q — infeksiya yuzaki bo‘lgani uchun teri izsiz bitadi. Vaqtincha pushti dog‘ qolishi mumkin, u asta-sekin yo‘qoladi. Qobiqlarni kuch bilan ko‘chirmaslik muhim.',
      },
    ],
  },
  ru: {
    summary:
      'Импетиго у детей: медовые корочки вокруг носа и рта, как передаётся, чем отличается от герпеса и экземы, лечение мазью и антибиотиком, когда можно в детский сад и когда срочно к врачу.',
    body: ruBody(),
    keyTakeaways: [
      'Медово-жёлтые корочки — самый типичный признак импетиго',
      'Импетиго заразно: передаётся через руки, полотенца и игрушки',
      'Лечение — мазь с антибиотиком по рецепту, при необходимости таблетки',
      'В детский сад обычно можно через 48 часов от начала лечения',
      'Младенец, температура или быстрое распространение — срочно к врачу',
    ],
    tags: ['Импетиго', 'Сыпь у ребёнка', 'Инфекция кожи', 'Детский дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Есть подозрение на импетиго',
      'Ребёнок — младенец или есть температура',
      'Покраснение быстро расширяется и болит',
      'За 3–4 дня лечения нет улучшения',
    ],
    faq: [
      {
        question: 'Передаётся ли импетиго взрослым?',
        answer:
          'Да, взрослые тоже могут заразиться, особенно при расчёсах или экземе. Мытьё рук после контакта с ребёнком и отдельное полотенце снижают риск.',
      },
      {
        question: 'Может ли импетиго пройти само?',
        answer:
          'В лёгких случаях иногда проходит, но всё это время ребёнок заразен, а очаги распространяются. С правильной мазью болезнь проходит быстрее, и риск осложнений меньше.',
      },
      {
        question: 'Остаются ли следы после импетиго?',
        answer:
          'Обычно нет — инфекция поверхностная, и кожа заживает без следа. Временно может остаться розовое пятно, оно постепенно исчезает. Важно не сдирать корочки силой.',
      },
    ],
  },
  en: {
    summary:
      'Impetigo in children: honey-coloured crusts around the nose and mouth, how it spreads, how it differs from cold sores and eczema, treatment with ointment and antibiotics, return to kindergarten and when to go urgently.',
    body: enBody(),
    keyTakeaways: [
      'Honey-coloured crusts are the classic sign of impetigo',
      'Impetigo is contagious: it spreads by hands, towels and toys',
      'Treatment is a prescription antibiotic ointment, tablets if needed',
      'A child can usually return to kindergarten 48 hours after starting treatment',
      'A baby, fever or fast spread means seeing a doctor urgently',
    ],
    tags: ['Impetigo', 'Child rash', 'Skin infection', 'Paediatric dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'You suspect impetigo',
      'The child is a baby or has a fever',
      'Redness spreads fast and hurts',
      'No improvement after 3–4 days of treatment',
    ],
    faq: [
      {
        question: 'Can adults catch impetigo?',
        answer:
          'Yes, adults can catch it too, especially with scratches or eczema. Washing hands after contact with the child and using separate towels lower the risk.',
      },
      {
        question: 'Does impetigo go away on its own?',
        answer:
          'Mild cases sometimes do, but meanwhile the child stays contagious and the patches spread. With the right ointment it clears faster and the risk of complications is lower.',
      },
      {
        question: 'Does impetigo leave marks?',
        answer:
          'Usually not: the infection is superficial and the skin heals without scarring. A pink mark may remain for a while and fades gradually. Don’t pull the crusts off by force.',
      },
    ],
  },
};

export const IMPETIGO_ARTICLE: Article = {
  id: 'art-impetigo-bolalarda',
  slug: 'impetigo-bolalarda',
  title: {
    uz: 'Bolalarda impetigo: asalrang qobiqlar, yuqish va davolash',
    ru: 'Импетиго у детей: медовые корочки, заразность и лечение',
    en: 'Impetigo in Children: Crusts, Contagion and Treatment',
  },
  summary: {
    uz: IMPETIGO_ARTICLE_CATALOG.uz.summary,
    ru: IMPETIGO_ARTICLE_CATALOG.ru.summary,
    en: IMPETIGO_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: IMPETIGO_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: IMPETIGO_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: IMPETIGO_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Usmanova Mohinabonu Anvarovna',
    ru: 'Усманова Мохинабону Анваровна',
    en: 'Mohinabonu Anvarovna Usmanova',
  },
  date: '2026-12-15',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
