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
 * Epidermoid cyst, called "atheroma" by most patients in Uzbekistan and Russia: a sac under the
 * skin filled with keratin, often with a dark pore on top. How it differs from a lipoma, why
 * squeezing it is a bad idea, what to do when it is inflamed (calm it first, drain if needed),
 * and why planned removal takes out the whole wall to stop it coming back. Histology, aftercare.
 * No prices. Links back to the lipoma article published a day earlier.
 */

const COVER = {
  uz: '/articles/ateroma-kista-cover-uz.jpg',
  ru: '/articles/ateroma-kista-cover-ru.jpg',
  en: '/articles/ateroma-kista-cover-en.jpg',
};

function uzBody(): string {
  return `Yuz, quloq orqasi, bo‘yin, elka yoki bosh terisida dumaloq shish paydo bo‘ldimi, ustida mayda qora nuqta bor va bosganda yoqimsiz hidli oq massa chiqadimi? Ko‘pincha bu **ateroma** — shifokorlar uni **epidermal kista** deb atashadi. Bu xavfsiz holat, lekin u o‘z-o‘zidan yo‘qolmaydi va vaqti-vaqti bilan yallig‘lanishi mumkin.

## Ateroma nima?

Ateroma — teri ostidagi xaltacha. Uning devori teri hujayralaridan iborat bo‘lib, ichida **keratin** (shox modda) to‘planadi. Xususiyatlari:

- dumaloq, chegarasi aniq, **teriga yopishgan**;
- ustida ko‘pincha **qora nuqta** — xaltachaning teshigi;
- sekin kattalashadi, bir necha millimetrdan bir necha santimetrgacha;
- odatda og‘riqsiz, yallig‘langanda esa qizarib og‘riydi.

Ateroma yuqumli emas va saratonga aylanishi juda kam uchraydi.

## Lipomadan farqi

Ikkalasi ham teri ostidagi shish, lekin ular har xil:

- **Lipoma** — yog‘ to‘qimasi, yumshoq, terining ostida erkin siljiydi, teshigi yo‘q: [Lipoma](/uz/articles/art-lipoma).
- **Ateroma** — teriga yopishgan, ustida teshik bo‘lishi mumkin, ichida hidli massa.

Yuzdagi mayda oq donachalar esa boshqa holat — milium: [Milium](/uz/articles/art-milium).

## Nega siqish mumkin emas?

Ateromani siqqanda ichidagi massaning bir qismi chiqadi, lekin **xaltacha devori qoladi** va u yana to‘ladi. Bundan tashqari:

- devor yorilib, keratin to‘qimaga tushadi va kuchli **yallig‘lanish** boshlanadi;
- infeksiya kirib, **yiringlash** (xo‘ppoz) rivojlanishi mumkin;
- keyin chandiq qoladi va rejali olib tashlash qiyinlashadi.

## Ateroma yallig‘lansa

Belgilari: qizarish, shish, og‘riq, issiqlik, ba’zan yiring. Bu holatda:

1. **Siqmang va teshmang.**
2. Shifokorga ko‘rining — kerak bo‘lsa antibiotik buyuriladi yoki xo‘ppoz ochilib tozalanadi.
3. Yallig‘lanish tinchigach (odatda **4–6 hafta**), kista rejali olib tashlanadi.

Yallig‘lanish paytida to‘liq olib tashlash qiyin, chunki devor chegarasi ko‘rinmaydi. Oddiy chipqondan farqlash uchun: [Chipqon va follikulit](/uz/articles/art-chipqon-follikulit).

## Rejali olib tashlash

Ateroma faqat jarrohlik yo‘li bilan yo‘qotiladi. Asosiy shart — **xaltachani devori bilan birga** olib tashlash, aks holda u qaytadi.

1. Mahalliy og‘riqsizlantirish ostida, odatda statsionarsiz.
2. Kichik kistalar kichik kesik orqali olinadi; kattaroqlari — teshik atrofidagi teri bilan birga.
3. Kesik kosmetik choklar bilan yopiladi.
4. Olingan to‘qima **gistologiyaga** yuboriladi.

Muolajadan keyin choklar quruq saqlanadi, odatda 7–14 kunda olinadi. Xizmat haqida: [Dermatoxirurgiya](/uz/services/hirurgicheskaya-dermatologiya). Farg‘ona va Qo‘qonda: [O‘smalarni olib tashlash Farg‘onada](/uz/fargona/osma-olib-tashlash), [O‘smalarni olib tashlash Qo‘qonda](/uz/qoqon/osma-olib-tashlash).

## Qachon shifokorga?

- shish qizarib, og‘riq va issiqlik paydo bo‘lsa;
- tez kattalashsa yoki qayta-qayta yallig‘lansa;
- yuz yoki ko‘zga yaqin joyda bo‘lsa;
- tashxisga ishonchingiz komil bo‘lmasa — har qanday yangi shishni ko‘rsatish yaxshi.

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `На лице, за ухом, на шее, спине или коже головы появилась округлая шишка с маленькой тёмной точкой сверху, а при надавливании выходит белая масса с неприятным запахом? Чаще всего это **атерома** — врачи называют её **эпидермальной кистой**. Это доброкачественное образование, но само оно не проходит и время от времени может воспаляться.

## Что такое атерома?

Атерома — мешочек под кожей. Его стенка состоит из клеток кожи, а внутри накапливается **кератин** (роговое вещество). Особенности:

- округлая, с чёткими границами, **спаяна с кожей**;
- сверху часто видна **тёмная точка** — выводное отверстие;
- медленно увеличивается, от нескольких миллиметров до нескольких сантиметров;
- обычно безболезненна, а при воспалении краснеет и болит.

Атерома не заразна, а перерождение в злокачественную опухоль встречается очень редко.

## Чем отличается от липомы

Обе — шишки под кожей, но разные:

- **Липома** — жировая ткань, мягкая, свободно смещается под кожей, отверстия нет: [Липома](/ru/articles/art-lipoma).
- **Атерома** — спаяна с кожей, может иметь отверстие, внутри масса с запахом.

Мелкие белые зёрнышки на лице — другое состояние, милиумы: [Милиумы](/ru/articles/art-milium).

## Почему нельзя выдавливать?

При выдавливании выходит часть содержимого, но **стенка мешочка остаётся**, и он наполняется снова. Кроме того:

- стенка разрывается, кератин попадает в ткани и начинается сильное **воспаление**;
- может присоединиться инфекция и развиться **нагноение** (абсцесс);
- потом остаётся рубец, и плановое удаление становится сложнее.

## Если атерома воспалилась

Признаки: покраснение, отёк, боль, жар, иногда гной. В этом случае:

1. **Не выдавливайте и не прокалывайте.**
2. Покажитесь врачу — при необходимости назначат антибиотик или вскроют и очистят абсцесс.
3. Когда воспаление стихнет (обычно через **4–6 недель**), кисту удаляют планово.

Во время воспаления удалить её полностью трудно, потому что границы стенки не видны. Чтобы отличить от обычного фурункула: [Фурункул и фолликулит](/ru/articles/art-chipqon-follikulit).

## Плановое удаление

Атерому убирают только хирургически. Главное условие — удалить **мешочек вместе со стенкой**, иначе она вернётся.

1. Под местной анестезией, обычно амбулаторно.
2. Небольшие кисты удаляют через маленький разрез, более крупные — вместе с участком кожи вокруг отверстия.
3. Разрез закрывают косметическими швами.
4. Удалённую ткань отправляют на **гистологию**.

После процедуры швы держат сухими, снимают обычно через 7–14 дней. Об услуге: [Дерматохирургия](/ru/services/hirurgicheskaya-dermatologiya). В Фергане и Коканде: [Удаление образований в Фергане](/ru/fargona/osma-olib-tashlash), [Удаление образований в Коканде](/ru/qoqon/osma-olib-tashlash).

## Когда к врачу?

- шишка покраснела, появились боль и жар;
- быстро растёт или воспаляется снова и снова;
- находится на лице или рядом с глазом;
- вы не уверены в диагнозе — любую новую шишку лучше показать врачу.

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Do you have a round lump on your face, behind the ear, on the neck, back or scalp, with a small dark dot on top, and pressing it brings out a white, smelly material? Most often this is an **epidermoid cyst**, which many people call an “atheroma”. It is harmless, but it does not go away by itself and can become inflamed from time to time.

## What is an epidermoid cyst?

It is a small sac under the skin. Its wall is made of skin cells, and **keratin** builds up inside it. Typical features:

- round, well-defined and **attached to the skin**;
- often a **dark dot** on top, which is the opening of the sac;
- grows slowly, from a few millimetres to a few centimetres;
- usually painless, but red and sore when inflamed.

It is not contagious, and turning into cancer is very rare.

## How it differs from a lipoma

Both are lumps under the skin, but they are different:

- a **lipoma** is fatty tissue: soft, it moves freely under the skin and has no opening: [Lipoma](/en/articles/art-lipoma);
- an **epidermoid cyst** is attached to the skin, may have an opening and contains smelly material.

Tiny white bumps on the face are something else, milia: [Milia](/en/articles/art-milium).

## Why you should not squeeze it

Squeezing pushes out some of the contents, but **the wall of the sac stays** and it fills up again. Also:

- the wall can burst, keratin leaks into the tissue and strong **inflammation** follows;
- infection can set in and form an **abscess**;
- a scar is left, and planned removal becomes harder.

## If the cyst becomes inflamed

Signs: redness, swelling, pain, warmth and sometimes pus. In that case:

1. **Don’t squeeze or pierce it.**
2. See a doctor. If needed, antibiotics are prescribed or the abscess is opened and cleaned.
3. Once the inflammation settles (usually after **4–6 weeks**), the cyst is removed as a planned procedure.

During inflammation it is hard to remove it completely, because the edges of the wall cannot be seen. To tell it from an ordinary boil: [Boils and folliculitis](/en/articles/art-chipqon-follikulit).

## Planned removal

An epidermoid cyst can only be removed surgically. The key is to take out **the sac together with its wall**, otherwise it comes back.

1. Under local anaesthesia, usually as an outpatient.
2. Small cysts come out through a small incision; larger ones together with the skin around the opening.
3. The incision is closed with cosmetic stitches.
4. The tissue is sent for **histology**.

Afterwards, keep the stitches dry; they usually come out after 7–14 days. About the service: [Dermatologic surgery](/en/services/hirurgicheskaya-dermatologiya). In Fergana and Kokand: [Growth removal in Fergana](/en/fargona/osma-olib-tashlash), [Growth removal in Kokand](/en/qoqon/osma-olib-tashlash).

## When to see a doctor

- the lump has become red, painful and warm;
- it grows fast or keeps getting inflamed;
- it is on the face or near the eye;
- you are not sure what it is: any new lump is worth showing to a doctor.

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const EPIDERMOID_CYST_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Ateroma (epidermal kista): teri ostidagi qora nuqtali shish nima, lipomadan farqi, nega uni siqish mumkin emas, yallig‘langanda nima qilish va devori bilan rejali olib tashlash.',
    body: uzBody(),
    keyTakeaways: [
      'Ateroma — keratin bilan to‘lgan teri osti xaltachasi, ustida ko‘pincha qora nuqta',
      'Siqish yallig‘lanish va yiringlashga olib keladi, devor esa qoladi',
      'Yallig‘langan kista avval tinchlantiriladi, keyin rejali olinadi',
      'Faqat devori bilan to‘liq olib tashlash qaytalanishning oldini oladi',
      'Olingan to‘qima gistologiyaga yuboriladi',
    ],
    tags: ['Ateroma', 'Epidermal kista', 'Teri ostida shish', 'Dermatoxirurgiya', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Shish qizarib, og‘riq va issiqlik bo‘lsa',
      'Tez kattalashsa yoki qayta-qayta yallig‘lansa',
      'Yuzda yoki ko‘z yaqinida bo‘lsa',
      'Tashxisga ishonch bo‘lmasa',
    ],
    faq: [
      {
        question: 'Ateroma o‘z-o‘zidan yo‘qoladimi?',
        answer:
          'Yo‘q. Ichidagi massa chiqib ketsa ham, xaltacha devori qoladi va u yana to‘ladi. Ateromani faqat devori bilan birga jarrohlik yo‘li bilan olib tashlash mumkin.',
      },
      {
        question: 'Yallig‘langan ateromani darhol olib tashlasa bo‘ladimi?',
        answer:
          'Odatda avval yallig‘lanish tinchlantiriladi: kerak bo‘lsa xo‘ppoz ochiladi yoki antibiotik beriladi. To‘liq olib tashlash 4–6 haftadan keyin, devor chegarasi aniq bo‘lganda qilinadi.',
      },
      {
        question: 'Olib tashlangandan keyin chandiq qoladimi?',
        answer:
          'Kesik kosmetik choklar bilan yopiladi va vaqt o‘tishi bilan ingichka chiziqqa aylanadi. Kista qancha kichik va yallig‘lanmagan holda olinsa, chandiq shuncha kichik bo‘ladi.',
      },
    ],
  },
  ru: {
    summary:
      'Атерома (эпидермальная киста): что за шишка с тёмной точкой под кожей, чем она отличается от липомы, почему её нельзя выдавливать, что делать при воспалении и как её удаляют вместе со стенкой.',
    body: ruBody(),
    keyTakeaways: [
      'Атерома — мешочек под кожей с кератином, часто с тёмной точкой сверху',
      'Выдавливание ведёт к воспалению и нагноению, а стенка остаётся',
      'Воспалённую кисту сначала успокаивают, потом удаляют планово',
      'Только полное удаление вместе со стенкой предотвращает рецидив',
      'Удалённую ткань отправляют на гистологию',
    ],
    tags: ['Атерома', 'Эпидермальная киста', 'Шишка под кожей', 'Дерматохирургия', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Шишка покраснела, болит и горячая',
      'Быстро растёт или воспаляется снова и снова',
      'Находится на лице или рядом с глазом',
      'Нет уверенности в диагнозе',
    ],
    faq: [
      {
        question: 'Может ли атерома пройти сама?',
        answer:
          'Нет. Даже если содержимое вышло, стенка мешочка остаётся, и он наполняется снова. Атерому можно убрать только хирургически вместе со стенкой.',
      },
      {
        question: 'Можно ли удалить воспалённую атерому сразу?',
        answer:
          'Обычно сначала снимают воспаление: при необходимости вскрывают абсцесс или назначают антибиотик. Полное удаление делают через 4–6 недель, когда границы стенки чётко видны.',
      },
      {
        question: 'Останется ли рубец?',
        answer:
          'Разрез закрывают косметическими швами, со временем он превращается в тонкую линию. Чем меньше киста и чем спокойнее она в момент удаления, тем меньше рубец.',
      },
    ],
  },
  en: {
    summary:
      'Epidermoid cyst (atheroma): what the lump with a dark dot under the skin is, how it differs from a lipoma, why not to squeeze it, what to do when it is inflamed and how it is removed with its wall.',
    body: enBody(),
    keyTakeaways: [
      'An epidermoid cyst is a keratin-filled sac under the skin, often with a dark dot on top',
      'Squeezing leads to inflammation and abscess, and the wall stays behind',
      'An inflamed cyst is calmed first and removed later as a planned procedure',
      'Only complete removal with the wall prevents recurrence',
      'The removed tissue is sent for histology',
    ],
    tags: ['Epidermoid cyst', 'Atheroma', 'Lump under the skin', 'Dermatologic surgery', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'The lump is red, painful and warm',
      'It grows fast or keeps getting inflamed',
      'It is on the face or near the eye',
      'You are unsure what it is',
    ],
    faq: [
      {
        question: 'Can an epidermoid cyst go away on its own?',
        answer:
          'No. Even if the contents come out, the wall of the sac stays and fills up again. It can only be removed surgically together with its wall.',
      },
      {
        question: 'Can an inflamed cyst be removed straight away?',
        answer:
          'Usually the inflammation is treated first: an abscess is drained or antibiotics are given. Full removal is done 4–6 weeks later, when the edges of the wall are clear.',
      },
      {
        question: 'Will there be a scar?',
        answer:
          'The incision is closed with cosmetic stitches and fades to a thin line over time. The smaller and calmer the cyst when removed, the smaller the scar.',
      },
    ],
  },
};

export const EPIDERMOID_CYST_ARTICLE: Article = {
  id: 'art-ateroma-kista',
  slug: 'ateroma-kista',
  title: {
    uz: 'Ateroma (teri kistasi): sabablari va olib tashlash',
    ru: 'Атерома (киста кожи): причины и удаление',
    en: 'Epidermoid Cyst (Atheroma): Causes and Removal',
  },
  summary: {
    uz: EPIDERMOID_CYST_ARTICLE_CATALOG.uz.summary,
    ru: EPIDERMOID_CYST_ARTICLE_CATALOG.ru.summary,
    en: EPIDERMOID_CYST_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: EPIDERMOID_CYST_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: EPIDERMOID_CYST_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: EPIDERMOID_CYST_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Ashurov Dilshod Davlatovich',
    ru: 'Ашуров Дильшод Давлатович',
    en: 'Dr. Dilshod Davlatovich Ashurov',
  },
  date: '2026-12-12',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
