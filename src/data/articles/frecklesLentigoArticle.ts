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
 * Freckles (ephelides) and sun spots (solar lentigines): what each is, why freckles fade in
 * winter and lentigines do not, how they differ from melasma and from a mole that needs a check
 * (lentigo maligna), why winter is the best season to treat, and the options: Hollywood Spectra
 * Q-switched laser, IPL (Lumecca/InMode), peels, daily SPF. Dermoscopy before any laser. No
 * prices, no promise that freckles never return.
 */

const COVER = {
  uz: '/articles/sepkil-lentigo-cover-uz.jpg',
  ru: '/articles/sepkil-lentigo-cover-ru.jpg',
  en: '/articles/sepkil-lentigo-cover-en.jpg',
};

function uzBody(): string {
  return `Yuz, burun, yelka va qo‘llarning orqa tomonidagi mayda jigarrang dog‘lar ikki xil bo‘ladi: **sepkil** va **lentigo** (quyosh dog‘lari). Ular bir-biriga o‘xshasa ham, kelib chiqishi va davosi turlicha. Qish — ularni davolash uchun eng qulay fasl.

## Sepkil nima?

Sepkil (efelidlar) — **irsiy** xususiyat. U ko‘pincha och teri va malla yoki sariq sochli odamlarda, **bolalikdan** paydo bo‘ladi:

- mayda, 1–3 mm, och jigarrang dog‘lar;
- **yozda quyuqlashadi, qishda oqaradi**;
- quyosh tushadigan joylarda — yuz, burun, yelka.

Sepkil kasallik emas va xavfli emas. Ular shunchaki quyoshga terining sezgirligini ko‘rsatadi.

## Lentigo (quyosh dog‘lari) nima?

Lentigo — yillar davomida quyosh ta’sirida to‘plangan pigment. U ko‘pincha **30–40 yoshdan keyin** paydo bo‘ladi:

- sepkildan kattaroq — 3 mm dan 2 sm gacha;
- rangi bir tekis jigarrang, chegarasi aniq;
- **qishda ham oqarmaydi**;
- yuz, qo‘llarning orqa tomoni, yelka va dekolteda.

Lentigo ham xavfsiz, lekin u terining quyoshdan ko‘p zarar ko‘rganini bildiradi.

## Bu melazma yoki xol emasmi?

- **Melazma** — yonoq, peshona, yuqori labda katta, notekis dog‘lar; gormonlar va quyosh bilan bog‘liq, davosi boshqacha: [Melazma](/uz/articles/art-melazma).
- **Pigmentli xol** — bo‘rtib turishi mumkin, rangi quyuqroq.
- **Xavfli lentigo (lentigo maligna)** — keksa yoshda yuzdagi, sekin kattalashadigan, rangi notekis (jigarrang, qora, kulrang) dog‘. Bu melanomaning erta shakli bo‘lishi mumkin.

Shuning uchun har qanday lazer yoki pilingdan oldin shifokor dog‘larni **dermatoskop** bilan ko‘radi: [Xol tekshiruvi va dermatoskopiya](/uz/articles/art-xol-tekshiruvi-dermatoskopiya).

## Nega qishda davolash yaxshi?

Pigment muolajalaridan keyin teri bir necha hafta **quyoshga sezgir** bo‘ladi. Qishda quyosh kuchsiz, ochiq yurish kam — shuning uchun yangi pigment paydo bo‘lish xavfi past, natija esa bahorgacha mustahkamlanadi.

## Qanday usullar bor?

- **Pigment lazeri** — lazer nuri faqat pigmentni maydalaydi, keyin organizm uni olib chiqadi. Klinikada **Lutronic Hollywood Spectra** ishlatiladi: [Hollywood Spectra](/uz/services/apparatnaya-kosmetologiya/hollywood-spectra-lutronic). Lentigo ko‘pincha **1–2 seansda** yo‘qoladi; dog‘ bir necha kun qorayib, mayda qobiq bo‘lib tushadi.
- **IPL fototerapiya** — keng spektrli yorug‘lik; ko‘p mayda dog‘lar va bir vaqtda qizarish bo‘lsa qulay: [IPL fototerapiya](/uz/services/apparatnaya-kosmetologiya/ipl-inmode). Odatda 2–4 seans.
- **Kimyoviy piling** — yengil, yuzaki pigment uchun yordamchi usul: [Kimyoviy piling](/uz/articles/art-kimyoviy-piling).

Sepkil irsiy bo‘lgani uchun, quyoshdan himoyalanmasa, yozda yana paydo bo‘lishi mumkin. Lentigo yo‘qotilgach, yangi dog‘larning oldini olishning asosiy usuli — **har kungi SPF**, qishda ham: [Qishda quyosh kremi kerakmi?](/uz/articles/art-qishda-quyoshdan-himoya).

Farg‘ona va Qo‘qonda: [Pigmentatsiyani davolash Farg‘onada](/uz/fargona/pigmentatsiya), [Pigmentatsiyani davolash Qo‘qonda](/uz/qoqon/pigmentatsiya).

## Qachon shifokorga?

- dog‘ **o‘zgarsa** — kattalashsa, rangi notekis bo‘lsa, chegarasi “yirtiq” bo‘lsa;
- yangi dog‘ boshqalardan keskin farq qilsa;
- dog‘ qichisa, qonasa yoki ustida yara bo‘lsa;
- lazer yoki pilingni rejalashtirsangiz — oldindan ko‘rik shart.

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `Мелкие коричневые пятна на лице, носу, плечах и тыльной стороне кистей бывают двух видов: **веснушки** и **лентиго** (солнечные пятна). Они похожи, но происхождение и лечение у них разные. Зима — самое удобное время, чтобы ими заняться.

## Что такое веснушки?

Веснушки (эфелиды) — **наследственная** особенность. Чаще они бывают у людей со светлой кожей и рыжими или светлыми волосами и появляются **с детства**:

- мелкие, 1–3 мм, светло-коричневые пятнышки;
- **летом темнеют, зимой бледнеют**;
- на открытых солнцу местах — лицо, нос, плечи.

Веснушки — не болезнь и не опасны. Они просто показывают, что кожа чувствительна к солнцу.

## Что такое лентиго (солнечные пятна)?

Лентиго — пигмент, накопившийся за годы под действием солнца. Обычно появляется **после 30–40 лет**:

- крупнее веснушек — от 3 мм до 2 см;
- равномерно коричневые, с чёткими границами;
- **не бледнеют зимой**;
- на лице, тыльной стороне кистей, плечах и в зоне декольте.

Лентиго тоже безопасны, но говорят о том, что кожа получила много солнца.

## Это не мелазма и не родинка?

- **Мелазма** — крупные неровные пятна на скулах, лбу, над верхней губой; связана с гормонами и солнцем, лечится иначе: [Мелазма](/ru/articles/art-melazma).
- **Пигментная родинка** — может выступать над кожей, цвет темнее.
- **Злокачественное лентиго (lentigo maligna)** — у пожилых на лице медленно увеличивающееся пятно неравномерного цвета (коричневый, чёрный, серый). Это может быть ранней формой меланомы.

Поэтому перед любым лазером или пилингом врач осматривает пятна через **дерматоскоп**: [Проверка родинок и дерматоскопия](/ru/articles/art-xol-tekshiruvi-dermatoskopiya).

## Почему лечить лучше зимой?

После процедур на пигмент кожа несколько недель **чувствительна к солнцу**. Зимой солнце слабое и открытой кожи меньше — риск нового пигмента низкий, а результат успевает закрепиться до весны.

## Какие есть методы?

- **Пигментный лазер** — луч дробит только пигмент, затем организм его выводит. В клинике используется **Lutronic Hollywood Spectra**: [Hollywood Spectra](/ru/services/apparatnaya-kosmetologiya/hollywood-spectra-lutronic). Лентиго часто уходит за **1–2 сеанса**; пятно на несколько дней темнеет и отходит мелкой корочкой.
- **IPL-фототерапия** — широкополосный свет; удобна, если пятен много и одновременно есть покраснение: [IPL-фототерапия](/ru/services/apparatnaya-kosmetologiya/ipl-inmode). Обычно 2–4 сеанса.
- **Химический пилинг** — вспомогательный метод при лёгком поверхностном пигменте: [Химический пилинг](/ru/articles/art-kimyoviy-piling).

Поскольку веснушки наследственные, без защиты от солнца летом они могут появиться снова. После удаления лентиго главная профилактика новых пятен — **ежедневный SPF**, и зимой тоже: [Нужен ли SPF зимой?](/ru/articles/art-qishda-quyoshdan-himoya).

В Фергане и Коканде: [Лечение пигментации в Фергане](/ru/fargona/pigmentatsiya), [Лечение пигментации в Коканде](/ru/qoqon/pigmentatsiya).

## Когда к врачу?

- пятно **меняется** — растёт, цвет становится неравномерным, края «рваные»;
- новое пятно резко отличается от остальных;
- пятно чешется, кровит или на нём появилась ранка;
- вы планируете лазер или пилинг — осмотр перед ними обязателен.

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Small brown spots on the face, nose, shoulders and backs of the hands come in two kinds: **freckles** and **lentigines** (sun spots). They look alike, but they have different causes and treatments. Winter is the best season to deal with them.

## What are freckles?

Freckles (ephelides) are **inherited**. They are most common in people with fair skin and red or blond hair and appear **in childhood**:

- small, 1–3 mm, light brown spots;
- **darker in summer, fainter in winter**;
- on sun-exposed areas: face, nose, shoulders.

Freckles are not a disease and are not dangerous. They simply show that the skin is sensitive to the sun.

## What are lentigines (sun spots)?

A lentigo is pigment built up over years of sun exposure. It usually appears **after 30–40**:

- larger than freckles, from 3 mm to 2 cm;
- evenly brown with a clear edge;
- **does not fade in winter**;
- on the face, backs of the hands, shoulders and chest.

Lentigines are harmless too, but they show the skin has had a lot of sun.

## Could it be melasma or a mole?

- **Melasma**: larger, irregular patches on the cheeks, forehead and upper lip, linked to hormones and sun, and treated differently: [Melasma](/en/articles/art-melazma).
- **Pigmented mole**: may be raised and is darker.
- **Lentigo maligna**: in older people, a slowly enlarging patch on the face with uneven colour (brown, black, grey). It can be an early form of melanoma.

That is why a doctor looks at the spots through a **dermatoscope** before any laser or peel: [Mole check and dermoscopy](/en/articles/art-xol-tekshiruvi-dermatoskopiya).

## Why treat in winter?

After pigment treatments the skin stays **sun-sensitive** for several weeks. In winter the sun is weak and less skin is exposed, so the risk of new pigment is low and the result has time to settle before spring.

## What are the options?

- **Pigment laser**: the beam breaks up only the pigment, and the body then clears it. The clinic uses the **Lutronic Hollywood Spectra**: [Hollywood Spectra](/en/services/apparatnaya-kosmetologiya/hollywood-spectra-lutronic). A lentigo often clears in **1–2 sessions**; the spot darkens for a few days and comes off as a fine crust.
- **IPL phototherapy**: broad-spectrum light, handy when there are many spots and some redness as well: [IPL phototherapy](/en/services/apparatnaya-kosmetologiya/ipl-inmode). Usually 2–4 sessions.
- **Chemical peel**: an add-on for light, superficial pigment: [Chemical peel](/en/articles/art-kimyoviy-piling).

Because freckles are inherited, they can come back in summer without sun protection. After lentigines are removed, the main way to prevent new ones is **daily SPF**, in winter too: [Do you need sunscreen in winter?](/en/articles/art-qishda-quyoshdan-himoya).

In Fergana and Kokand: [Pigmentation treatment in Fergana](/en/fargona/pigmentatsiya), [Pigmentation treatment in Kokand](/en/qoqon/pigmentatsiya).

## When to see a doctor

- a spot **changes**: grows, becomes unevenly coloured or gets a ragged edge;
- a new spot looks very different from the others;
- a spot itches, bleeds or has a sore on it;
- you are planning a laser or peel: an examination beforehand is a must.

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const FRECKLES_LENTIGO_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Sepkil va lentigo (quyosh dog‘lari): farqi nimada, melazma va xavfli dog‘dan qanday ajratiladi, nega qishda davolash qulay va Hollywood Spectra lazeri, IPL, piling hamda har kungi SPF.',
    body: uzBody(),
    keyTakeaways: [
      'Sepkil irsiy va qishda oqaradi, lentigo esa quyoshdan va qishda ham qoladi',
      'Har qanday lazerdan oldin dog‘lar dermatoskop bilan tekshiriladi',
      'Qish — pigment muolajalari uchun eng xavfsiz fasl',
      'Lentigo ko‘pincha pigment lazeri bilan 1–2 seansda yo‘qoladi',
      'Har kungi SPF yangi dog‘larning oldini oladi',
    ],
    tags: ['Sepkil', 'Lentigo', 'Pigment dog‘lari', 'Hollywood Spectra', 'Kosmetolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Dog‘ kattalashsa yoki rangi notekis bo‘lsa',
      'Yangi dog‘ boshqalardan keskin farq qilsa',
      'Dog‘ qichisa, qonasa yoki ustida yara bo‘lsa',
      'Lazer yoki pilingdan oldin',
    ],
    faq: [
      {
        question: 'Sepkilni butunlay yo‘qotsa bo‘ladimi?',
        answer:
          'Lazer yoki IPL sepkilni sezilarli oqartiradi, lekin sepkil irsiy bo‘lgani uchun quyoshdan himoyalanmasa, yozda yana paydo bo‘lishi mumkin. Har kungi SPF natijani saqlashga yordam beradi.',
      },
      {
        question: 'Lazerdan keyin dog‘ nega qorayadi?',
        answer:
          'Bu kutilgan jarayon: maydalangan pigment yuzaga chiqadi va bir necha kun ichida mayda qobiq bo‘lib tushadi. Qobiqni ko‘chirmaslik va quyoshdan himoyalanish kerak.',
      },
      {
        question: 'Uyda oqartiruvchi krem yordam beradimi?',
        answer:
          'Ba’zi kremlar yuzaki pigmentni biroz oqartirishi mumkin, lekin lentigoni odatda yo‘qotmaydi. Kuchli oqartiruvchi vositalarni shifokor maslahatisiz ishlatmang — ular terini ta’sirlashi mumkin.',
      },
    ],
  },
  ru: {
    summary:
      'Веснушки и лентиго (солнечные пятна): в чём разница, как отличить от мелазмы и опасного пятна, почему лечить удобнее зимой, лазер Hollywood Spectra, IPL, пилинг и ежедневный SPF.',
    body: ruBody(),
    keyTakeaways: [
      'Веснушки наследственные и бледнеют зимой, лентиго — от солнца и остаются зимой',
      'Перед любым лазером пятна осматривают через дерматоскоп',
      'Зима — самый безопасный сезон для процедур на пигмент',
      'Лентиго часто уходит после 1–2 сеансов пигментного лазера',
      'Ежедневный SPF предотвращает новые пятна',
    ],
    tags: ['Веснушки', 'Лентиго', 'Пигментные пятна', 'Hollywood Spectra', 'Косметолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Пятно растёт или цвет неравномерный',
      'Новое пятно резко отличается от остальных',
      'Пятно чешется, кровит или на нём ранка',
      'Перед лазером или пилингом',
    ],
    faq: [
      {
        question: 'Можно ли полностью избавиться от веснушек?',
        answer:
          'Лазер или IPL заметно осветляют веснушки, но так как они наследственные, без защиты от солнца летом могут появиться снова. Ежедневный SPF помогает сохранить результат.',
      },
      {
        question: 'Почему пятно темнеет после лазера?',
        answer:
          'Это ожидаемо: раздробленный пигмент выходит на поверхность и за несколько дней отходит мелкой корочкой. Корочку нельзя срывать, место нужно защищать от солнца.',
      },
      {
        question: 'Помогут ли отбеливающие кремы дома?',
        answer:
          'Некоторые кремы могут немного осветлить поверхностный пигмент, но лентиго обычно не убирают. Сильные отбеливающие средства без совета врача не используйте — они могут раздражать кожу.',
      },
    ],
  },
  en: {
    summary:
      'Freckles and lentigines (sun spots): the difference, how to tell them from melasma and a worrying spot, why winter is the time to treat, and the Hollywood Spectra laser, IPL, peels and daily SPF.',
    body: enBody(),
    keyTakeaways: [
      'Freckles are inherited and fade in winter; lentigines come from sun and stay',
      'Spots are checked with a dermatoscope before any laser',
      'Winter is the safest season for pigment treatments',
      'A lentigo often clears after 1–2 pigment laser sessions',
      'Daily SPF prevents new spots',
    ],
    tags: ['Freckles', 'Lentigo', 'Sun spots', 'Hollywood Spectra', 'Cosmetologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'A spot grows or its colour is uneven',
      'A new spot looks very different from the others',
      'A spot itches, bleeds or has a sore on it',
      'Before a laser or peel',
    ],
    faq: [
      {
        question: 'Can freckles be removed for good?',
        answer:
          'Laser or IPL lightens freckles markedly, but because they are inherited they can return in summer without sun protection. Daily SPF helps keep the result.',
      },
      {
        question: 'Why does the spot darken after laser?',
        answer:
          'That is expected: the broken-up pigment comes to the surface and falls off as a fine crust within a few days. Don’t pick the crust, and keep the area out of the sun.',
      },
      {
        question: 'Will a lightening cream at home help?',
        answer:
          'Some creams can lighten superficial pigment a little, but they usually do not remove a lentigo. Don’t use strong lightening products without a doctor’s advice, as they can irritate the skin.',
      },
    ],
  },
};

export const FRECKLES_LENTIGO_ARTICLE: Article = {
  id: 'art-sepkil-lentigo',
  slug: 'sepkil-lentigo',
  title: {
    uz: 'Sepkil va lentigo: farqi va lazer bilan davolash',
    ru: 'Веснушки и лентиго: разница и лечение лазером',
    en: 'Freckles and Sun Spots: The Difference and Laser Treatment',
  },
  summary: {
    uz: FRECKLES_LENTIGO_ARTICLE_CATALOG.uz.summary,
    ru: FRECKLES_LENTIGO_ARTICLE_CATALOG.ru.summary,
    en: FRECKLES_LENTIGO_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: FRECKLES_LENTIGO_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: FRECKLES_LENTIGO_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: FRECKLES_LENTIGO_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Kodirova Dilafruzxon',
    ru: 'Кодирова Дилафрузхон',
    en: 'Dr. Dilafruzkhon Kodirova',
  },
  date: '2026-12-14',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
