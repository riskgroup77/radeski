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
 * Lipoma: a soft, mobile, painless lump of fat cells under the skin. What it is, where it grows,
 * how it differs from a cyst and a lymph node, the warning signs that need an ultrasound or a
 * biopsy (size over 5 cm, fast growth, hard or fixed, pain), why creams and "dissolving"
 * injections are not a reliable answer, and surgical removal with the capsule under local
 * anaesthesia, histology and aftercare. No prices.
 */

const COVER = {
  uz: '/articles/lipoma-cover-uz.jpg',
  ru: '/articles/lipoma-cover-ru.jpg',
  en: '/articles/lipoma-cover-en.jpg',
};

function uzBody(): string {
  return `Elka, yelka, bo‘yin yoki qo‘lda teri ostida yumshoq, og‘riqsiz, barmoq bilan bosganda siljiydigan shish paydo bo‘ldimi? Ko‘pincha bu **lipoma** — yog‘ hujayralaridan iborat xavfsiz (benign) o‘sma. Lipoma juda ko‘p uchraydi va odatda zararsiz, lekin uni boshqa shishlardan ajratish va kerak bo‘lsa to‘g‘ri olib tashlash muhim.

## Lipoma nima?

Lipoma — teri ostidagi yog‘ to‘qimasining yupqa kapsula ichida o‘sgan bo‘lagi. Xususiyatlari:

- **yumshoq yoki xamirsimon**, barmoq ostida siljiydi;
- odatda **og‘riqsiz**;
- **sekin o‘sadi**, ko‘pincha yillar davomida bir xil kattalikda;
- kattaligi bir necha millimetrdan 5–10 sm gacha;
- ko‘proq **elka, yelka, bo‘yin, qo‘l va son**da; ba’zan bir nechta bo‘ladi.

Lipoma yuqumli emas va saratonga aylanishi juda kam uchraydi.

## Lipomami yoki boshqa narsa?

Teri ostidagi shishlarning hammasi lipoma emas. Shifokor ajratadigan holatlar:

- **Ateroma (epidermal kista)** — terining o‘ziga yopishgan, ko‘pincha o‘rtasida qora nuqta bor, yallig‘lanib yiringlashi mumkin.
- **Limfa tuguni** — bo‘yin, qo‘ltiq ostida, chovda; shamollashdan keyin kattalashishi mumkin.
- **Chipqon yoki xo‘ppoz** — qizil, issiq, og‘riqli.
- **Chuqur o‘smalar** — qattiq, harakatsiz, tez o‘sadi; kam uchraydi, lekin o‘tkazib yubormaslik kerak.

Ko‘rikdan keyin kerak bo‘lsa **UZI (ultratovush)** buyuriladi — u shishning tuzilishi va chuqurligini ko‘rsatadi.

## Qaysi belgilar tekshiruvni talab qiladi?

Quyidagilardan biri bo‘lsa, shishni kechiktirmasdan ko‘rsating:

- kattaligi **5 sm dan katta**;
- **tez o‘syapti** — haftalar yoki oylar ichida;
- **qattiq**, siljimaydi yoki chuqurda joylashgan;
- **og‘riq** paydo bo‘ldi;
- olib tashlangandan keyin tez qaytdi.

Bunday hollarda UZI, ba’zan MRT va **biopsiya** qilinadi: [Teri biopsiyasi](/uz/articles/art-teri-biopsiyasi).

## Qanday olib tashlanadi?

Lipoma o‘z-o‘zidan yo‘qolmaydi. Malhamlar, kompresslar va “eritadigan” in’eksiyalar uni ishonchli yo‘qotmaydi — kapsula qoladi va shish qaytishi mumkin. Lipoma kichik va bezovta qilmasa, uni shunchaki kuzatish mumkin. Olib tashlashga ko‘rsatma:

- kattalashib borsa yoki og‘risa;
- kiyim bilan ishqalansa;
- kosmetik noqulaylik tug‘dirsa;
- tashxisga shubha bo‘lsa.

**Jarrohlik yo‘li bilan olib tashlash** — asosiy usul:

1. Mahalliy og‘riqsizlantirish ostida o‘tkaziladi, odatda statsionarsiz.
2. Lipoma **kapsulasi bilan birga** olinadi — bu qaytalanish xavfini kamaytiradi.
3. Kesik kosmetik choklar bilan yopiladi.
4. Olingan to‘qima **gistologik tekshiruvga** yuboriladi — bu tashxisni yakuniy tasdiqlaydi.

Muolajadan keyin bir necha kun choki toza va quruq saqlanadi, og‘ir jismoniy yuklamadan saqlanish kerak. Choklar odatda 7–14 kunda olinadi.

Xizmat haqida: [Dermatoxirurgiya](/uz/services/hirurgicheskaya-dermatologiya). Farg‘ona va Qo‘qonda: [O‘smalarni olib tashlash Farg‘onada](/uz/fargona/osma-olib-tashlash), [O‘smalarni olib tashlash Qo‘qonda](/uz/qoqon/osma-olib-tashlash).

## Qachon shifokorga?

- teri ostida yangi shish paydo bo‘lsa va 2–3 haftada yo‘qolmasa;
- shish tez o‘ssa, qattiq bo‘lsa yoki og‘risa;
- ustidagi teri qizarsa, issiq bo‘lsa;
- shish 5 sm dan katta bo‘lsa.

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `На спине, плече, шее или руке под кожей появилась мягкая, безболезненная шишка, которая смещается под пальцами? Чаще всего это **липома** — доброкачественная опухоль из жировых клеток. Липомы встречаются очень часто и обычно безвредны, но важно отличить её от других образований и при необходимости правильно удалить.

## Что такое липома?

Липома — разросшийся участок подкожной жировой ткани в тонкой капсуле. Особенности:

- **мягкая или тестоватая**, смещается под пальцами;
- обычно **безболезненная**;
- **растёт медленно**, часто годами остаётся того же размера;
- размер от нескольких миллиметров до 5–10 см;
- чаще на **спине, плечах, шее, руках и бёдрах**; иногда их несколько.

Липома не заразна, а перерождение в злокачественную опухоль встречается очень редко.

## Липома или что-то другое?

Не каждая шишка под кожей — липома. Врач различает:

- **Атерома (эпидермальная киста)** — спаяна с кожей, часто с чёрной точкой в центре, может воспаляться и нагнаиваться.
- **Лимфатический узел** — на шее, в подмышке, в паху; может увеличиваться после простуды.
- **Фурункул или абсцесс** — красный, горячий, болезненный.
- **Глубокие опухоли** — плотные, неподвижные, быстро растут; встречаются редко, но их нельзя пропустить.

После осмотра при необходимости назначают **УЗИ** — оно показывает структуру и глубину образования.

## Какие признаки требуют обследования?

Покажите шишку врачу без промедления, если:

- размер **больше 5 см**;
- она **быстро растёт** — за недели или месяцы;
- она **плотная**, не смещается или лежит глубоко;
- появилась **боль**;
- после удаления она быстро вернулась.

В таких случаях проводят УЗИ, иногда МРТ и **биопсию**: [Биопсия кожи](/ru/articles/art-teri-biopsiyasi).

## Как удаляют липому?

Сама липома не исчезает. Мази, компрессы и «рассасывающие» уколы не удаляют её надёжно — капсула остаётся, и образование может вернуться. Если липома маленькая и не беспокоит, её можно просто наблюдать. Показания к удалению:

- растёт или болит;
- натирается одеждой;
- доставляет косметический дискомфорт;
- есть сомнения в диагнозе.

**Хирургическое удаление** — основной метод:

1. Проводится под местной анестезией, обычно амбулаторно.
2. Липому удаляют **вместе с капсулой** — это снижает риск рецидива.
3. Разрез закрывают косметическими швами.
4. Удалённую ткань отправляют на **гистологическое исследование** — оно окончательно подтверждает диагноз.

После процедуры несколько дней шов держат чистым и сухим, избегают тяжёлых нагрузок. Швы обычно снимают через 7–14 дней.

Об услуге: [Дерматохирургия](/ru/services/hirurgicheskaya-dermatologiya). В Фергане и Коканде: [Удаление образований в Фергане](/ru/fargona/osma-olib-tashlash), [Удаление образований в Коканде](/ru/qoqon/osma-olib-tashlash).

## Когда к врачу?

- появилась новая шишка под кожей и не исчезла за 2–3 недели;
- шишка быстро растёт, плотная или болит;
- кожа над ней покраснела, горячая;
- размер больше 5 см.

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Have you noticed a soft, painless lump under the skin of your back, shoulder, neck or arm that moves when you press it? Most often this is a **lipoma**, a benign growth of fat cells. Lipomas are very common and usually harmless, but it is important to tell them from other lumps and, when needed, to remove them properly.

## What is a lipoma?

A lipoma is an overgrown piece of the fat under the skin, inside a thin capsule. Typical features:

- **soft or doughy**, moving under the fingers;
- usually **painless**;
- **slow-growing**, often the same size for years;
- from a few millimetres to 5–10 cm;
- most often on the **back, shoulders, neck, arms and thighs**; sometimes there are several.

A lipoma is not contagious, and turning into cancer is very rare.

## Lipoma or something else?

Not every lump under the skin is a lipoma. A doctor tells apart:

- an **epidermoid cyst (atheroma)**: attached to the skin, often with a dark dot in the middle, and can become inflamed;
- a **lymph node**: in the neck, armpit or groin, and can swell after a cold;
- a **boil or abscess**: red, hot and painful;
- **deep tumours**: hard, fixed and fast-growing; rare, but they must not be missed.

After the examination an **ultrasound** may be ordered to show the structure and depth of the lump.

## Warning signs that need tests

Show the lump to a doctor without delay if:

- it is **larger than 5 cm**;
- it is **growing fast**, over weeks or months;
- it is **hard**, does not move or lies deep;
- it has become **painful**;
- it came back quickly after removal.

In these cases an ultrasound, sometimes an MRI, and a **biopsy** are done: [Skin biopsy](/en/articles/art-teri-biopsiyasi).

## How is a lipoma removed?

A lipoma does not go away by itself. Creams, compresses and “dissolving” injections do not remove it reliably: the capsule remains and the lump can return. If a lipoma is small and causes no trouble, it can simply be watched. Reasons to remove it:

- it is growing or painful;
- clothing rubs on it;
- it bothers you cosmetically;
- the diagnosis is uncertain.

**Surgical removal** is the main method:

1. It is done under local anaesthesia, usually as an outpatient.
2. The lipoma is taken out **with its capsule**, which lowers the chance of recurrence.
3. The incision is closed with cosmetic stitches.
4. The tissue is sent for **histology**, which confirms the diagnosis.

For a few days afterwards, keep the wound clean and dry and avoid heavy exertion. Stitches usually come out after 7–14 days.

About the service: [Dermatologic surgery](/en/services/hirurgicheskaya-dermatologiya). In Fergana and Kokand: [Growth removal in Fergana](/en/fargona/osma-olib-tashlash), [Growth removal in Kokand](/en/qoqon/osma-olib-tashlash).

## When to see a doctor

- a new lump under the skin has not gone away in 2–3 weeks;
- the lump grows fast, is hard or hurts;
- the skin over it is red or hot;
- it is larger than 5 cm.

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const LIPOMA_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Lipoma — teri ostidagi yumshoq, og‘riqsiz shish: u nima, ateroma va limfa tugunidan farqi, qaysi belgilar UZI yoki biopsiyani talab qiladi va kapsula bilan jarrohlik yo‘li bilan olib tashlash.',
    body: uzBody(),
    keyTakeaways: [
      'Lipoma — yog‘ hujayralaridan iborat xavfsiz o‘sma, odatda yumshoq va siljiydi',
      '5 sm dan katta, tez o‘sadigan, qattiq yoki og‘riqli shish tekshiruvni talab qiladi',
      'Malham va “eritadigan” ukollar lipomani ishonchli yo‘qotmaydi',
      'Jarrohlik yo‘li bilan kapsulasi bilan olib tashlash qaytalanish xavfini kamaytiradi',
      'Olingan to‘qima doim gistologiyaga yuboriladi',
    ],
    tags: ['Lipoma', 'Teri ostida shish', 'O‘smani olib tashlash', 'Dermatoxirurgiya', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Yangi shish 2–3 haftada yo‘qolmasa',
      'Shish tez o‘ssa, qattiq bo‘lsa yoki og‘risa',
      'Ustidagi teri qizarsa yoki issiq bo‘lsa',
      'Kattaligi 5 sm dan oshsa',
    ],
    faq: [
      {
        question: 'Lipoma saratonga aylanadimi?',
        answer:
          'Juda kam hollarda. Lekin tez o‘sadigan, qattiq yoki 5 sm dan katta shish boshqa o‘sma bo‘lishi mumkin, shuning uchun uni tekshirish kerak. Olib tashlangan lipoma doim gistologiyaga yuboriladi.',
      },
      {
        question: 'Lipomani olib tashlash og‘riqlimi?',
        answer:
          'Muolaja mahalliy og‘riqsizlantirish ostida o‘tadi, shuning uchun jarayonda og‘riq sezilmaydi. Keyingi kunlarda yengil og‘riq bo‘lishi mumkin, u odatda oddiy og‘riq qoldiruvchi bilan o‘tadi.',
      },
      {
        question: 'Olib tashlangandan keyin qaytadimi?',
        answer:
          'Kapsula bilan to‘liq olinsa, xuddi shu joyda qaytish kam uchraydi. Lekin boshqa joyda yangi lipoma paydo bo‘lishi mumkin — bu qaytalanish emas.',
      },
    ],
  },
  ru: {
    summary:
      'Липома — мягкая безболезненная шишка под кожей: что это, чем отличается от атеромы и лимфоузла, какие признаки требуют УЗИ или биопсии и как её удаляют хирургически вместе с капсулой.',
    body: ruBody(),
    keyTakeaways: [
      'Липома — доброкачественная опухоль из жировых клеток, обычно мягкая и подвижная',
      'Шишка больше 5 см, быстро растущая, плотная или болезненная требует обследования',
      'Мази и «рассасывающие» уколы не удаляют липому надёжно',
      'Хирургическое удаление с капсулой снижает риск рецидива',
      'Удалённую ткань всегда отправляют на гистологию',
    ],
    tags: ['Липома', 'Шишка под кожей', 'Удаление образований', 'Дерматохирургия', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Новая шишка не исчезла за 2–3 недели',
      'Шишка быстро растёт, плотная или болит',
      'Кожа над ней покраснела или горячая',
      'Размер больше 5 см',
    ],
    faq: [
      {
        question: 'Может ли липома переродиться в рак?',
        answer:
          'Очень редко. Но быстро растущее, плотное или больше 5 см образование может оказаться другой опухолью, поэтому его нужно обследовать. Удалённую липому всегда отправляют на гистологию.',
      },
      {
        question: 'Больно ли удалять липому?',
        answer:
          'Процедура проходит под местной анестезией, поэтому во время неё боли нет. В следующие дни возможна лёгкая болезненность, обычно она проходит после обычного обезболивающего.',
      },
      {
        question: 'Вернётся ли липома после удаления?',
        answer:
          'Если её удалили полностью с капсулой, на том же месте она возвращается редко. Но в другом месте может появиться новая липома — это не рецидив.',
      },
    ],
  },
  en: {
    summary:
      'A lipoma is a soft, painless lump under the skin: what it is, how it differs from a cyst and a lymph node, which signs need an ultrasound or biopsy, and surgical removal with its capsule.',
    body: enBody(),
    keyTakeaways: [
      'A lipoma is a benign growth of fat cells, usually soft and mobile',
      'A lump over 5 cm, fast-growing, hard or painful needs tests',
      'Creams and “dissolving” injections do not reliably remove a lipoma',
      'Surgical removal with the capsule lowers the chance of recurrence',
      'The removed tissue is always sent for histology',
    ],
    tags: ['Lipoma', 'Lump under the skin', 'Growth removal', 'Dermatologic surgery', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'A new lump has not gone in 2–3 weeks',
      'The lump grows fast, is hard or hurts',
      'The skin over it is red or hot',
      'It is larger than 5 cm',
    ],
    faq: [
      {
        question: 'Can a lipoma turn into cancer?',
        answer:
          'Very rarely. But a fast-growing, hard lump or one over 5 cm may be a different tumour, so it needs checking. A removed lipoma is always sent for histology.',
      },
      {
        question: 'Does lipoma removal hurt?',
        answer:
          'It is done under local anaesthesia, so you feel no pain during it. Mild soreness for a few days afterwards usually settles with an ordinary painkiller.',
      },
      {
        question: 'Will it come back after removal?',
        answer:
          'If it is removed completely with its capsule, it rarely returns in the same place. A new lipoma can appear elsewhere, but that is not a recurrence.',
      },
    ],
  },
};

export const LIPOMA_ARTICLE: Article = {
  id: 'art-lipoma',
  slug: 'lipoma',
  title: {
    uz: 'Lipoma: teri ostidagi yumshoq shish va uni olib tashlash',
    ru: 'Липома: мягкая шишка под кожей и её удаление',
    en: 'Lipoma: A Soft Lump Under the Skin and Its Removal',
  },
  summary: {
    uz: LIPOMA_ARTICLE_CATALOG.uz.summary,
    ru: LIPOMA_ARTICLE_CATALOG.ru.summary,
    en: LIPOMA_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: LIPOMA_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: LIPOMA_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: LIPOMA_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: "Yo'qubov Farrux Farhodjonovich",
    ru: 'Якубов Фаррух Фарходжонович',
    en: 'Dr. Farrukh Farhodjonovich Yoqubov',
  },
  date: '2026-12-11',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
