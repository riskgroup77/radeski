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
 * Contact dermatitis: irritant (detergents, water, friction) vs allergic (nickel, hair dye PPD,
 * "black henna", fragrance, preservatives, rubber, topical medicines). Why the rash sits where
 * the substance touched, why an allergy can start after years of use, how the cause is found
 * (history, patch testing where available — not claimed as a clinic service), treatment, and the
 * honest point that avoidance is the cure. Links to eczema, hand dermatitis and urticaria.
 */

const COVER = {
  uz: '/articles/kontakt-dermatit-cover-uz.jpg',
  ru: '/articles/kontakt-dermatit-cover-ru.jpg',
  en: '/articles/kontakt-dermatit-cover-en.jpg',
};

function uzBody(): string {
  return `Yangi soat tasmasi, kamar to‘qasi, soch bo‘yog‘i yoki yangi krem — va bir necha kundan keyin terida qizarish, qichishish, mayda pufakchalar paydo bo‘ladi. Bu ko‘pincha **kontakt dermatit**: teriga tegib turgan modda chaqirgan yallig‘lanish. U eng ko‘p uchraydigan teri kasalliklaridan biri va sababi topilsa, yaxshi davolanadi.

## Ikki turi bor

| Belgi | Ta’sirlovchi (irritant) | Allergik |
|---|---|---|
| Sababi | Moddaning o‘zi terini shikastlaydi: yuvish vositalari, tez-tez qo‘l yuvish, sement, ishqalanish | Organizm moddaga allergiya hosil qiladi: nikel, soch bo‘yog‘i, atir, konservantlar, rezina |
| Kimda | Har kimda, modda yetarlicha ko‘p va uzoq tegsa | Faqat sezgir odamda, juda oz miqdorga ham |
| Qachon chiqadi | Tez — bir necha soat yoki kunda | Odatda 1–3 kundan keyin |
| Belgilari | Quruqlik, qizarish, yoriqlar, achishish | Qattiq qichishish, qizarish, shish, pufakchalar |

## Allergiyaning eng ko‘p sabablari

- **Nikel** — kamar to‘qasi, shim tugmasi, soat, arzon taqinchoqlar, telefon. Toshma aynan metall tekkan joyda chiqadi.
- **Soch bo‘yog‘i (PPD)** — bosh terisi, peshona, quloq orqasi qichiydi va shishadi. Og‘ir holatda yuz shishib ketadi.
- **“Qora xina”** — vaqtinchalik tatuirovka uchun ishlatiladigan qora xinaga PPD qo‘shiladi. U kuchli allergiya va keyinchalik soch bo‘yog‘iga ham allergiya qoldirishi mumkin. Tabiiy xina odatda jigarrang-to‘q sariq bo‘ladi.
- **Atir va konservantlar** — kremlar, nam salfetkalar, shampunlar.
- **Rezina** — qo‘lqoplar, poyabzal.
- **Malhamlarning o‘zi** — ba’zi antibiotikli yoki og‘riq qoldiruvchi kremlar.

**Muhim:** allergiya yangi narsaga emas, yillar davomida ishlatib kelgan narsaga ham boshlanishi mumkin.

## Ta’sirlovchi dermatit — ko‘proq qo‘llarda

Qishda tez-tez qo‘l yuvish, idish yuvish vositalari, issiq suv va quruq havo qo‘l terisini yemiradi. Bu sartaroshlar, oshpazlar, tibbiyot xodimlari va uy bekalarida ko‘p uchraydi. Batafsil: [Qishda qo‘l terisi yorilishi](/uz/articles/art-qol-terisi-yorilishi).

## Sababni qanday topiladi?

- **Joylashuvi** ko‘p narsani aytadi: qorindagi dumaloq dog‘ — kamar to‘qasi, quloq bo‘lagi — sirg‘a, qovoqlar — tirnoq loki yoki ko‘z kremi.
- Shifokor nima ishlatganingizni, ishingizni va toshma qachon kuchayishini so‘raydi.
- Sabab aniq bo‘lmasa, **patch-test** (applikatsion allergotest) kerak bo‘lishi mumkin: teriga allergenlar 48 soat yopishtirib qo‘yiladi va reaksiya baholanadi. Uni qayerda o‘tkazish mumkinligini shifokor aytadi.

Qon tahlili kontakt allergiyani aniqlamaydi.

## Davolash

- **Asosiysi — sababni topib, undan qochish.** Busiz har qanday davo vaqtinchalik.
- Shifokor yallig‘lanishni pasaytiradigan mahalliy dori (kerakli kuch va muddatda) belgilaydi.
- Teri to‘sig‘ini tiklovchi namlovchi kremlar muntazam surtiladi.
- Ish paytida himoya qo‘lqoplari (rezinaga allergiya bo‘lsa — rezinasiz), nikelli tugmalar ustiga yopishqoq plastir yoki lak.
- Keng tarqalgan yoki yuzdagi shish, pufakli toshmada shifokor ichish uchun dori ham belgilashi mumkin.

**O‘zingizcha kuchli gormonli kremni uzoq surtmang** — u terini yupqalashtiradi, ba’zan esa kremning o‘zi yangi allergiya chaqiradi.

## Boshqa kasalliklardan farqi

- **Eshakemi** — qavarchiqlar bir necha soatda joyini o‘zgartiradi, iz qoldirmaydi: [Eshakemi](/uz/articles/art-eshakemi-teri-allergiyasi).
- **Ekzema (atopik dermatit)** — bolalikdan boshlanadi, burmalarda bo‘ladi: [Ekzema](/uz/articles/art-ekzema).
- **Zamburug‘** — chetlari aniq, ichi tozalanadigan halqa: [Teri zamburug‘i](/uz/articles/art-teri-zamburugi).

Dermatolog qabuli: [Dermatolog Farg‘onada](/uz/fargona/dermatolog), [Dermatolog Qo‘qonda](/uz/qoqon/dermatolog).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi. Yuz, lab yoki tomoq shishsa, nafas qisilsa — tez yordam chaqiring (103).*`;
}

function ruBody(): string {
  return `Новый ремешок часов, пряжка ремня, краска для волос или новый крем — и через несколько дней на коже краснота, зуд, мелкие пузырьки. Чаще всего это **контактный дерматит**: воспаление от вещества, которое касалось кожи. Это одна из самых частых болезней кожи, и если найти причину, она хорошо лечится.

## Два вида

| Признак | Простой (ирритантный) | Аллергический |
|---|---|---|
| Причина | Вещество само повреждает кожу: моющие средства, частое мытьё рук, цемент, трение | Организм вырабатывает аллергию на вещество: никель, краска для волос, отдушки, консерванты, резина |
| У кого | У любого, если вещество действует достаточно долго и много | Только у чувствительных людей, даже на малое количество |
| Когда появляется | Быстро — за часы или дни | Обычно через 1–3 дня |
| Признаки | Сухость, покраснение, трещины, жжение | Сильный зуд, покраснение, отёк, пузырьки |

## Самые частые причины аллергии

- **Никель** — пряжка ремня, пуговица джинсов, часы, дешёвая бижутерия, телефон. Сыпь появляется ровно там, где касался металл.
- **Краска для волос (PPD)** — зуд и отёк кожи головы, лба, за ушами. В тяжёлых случаях отекает лицо.
- **«Чёрная хна»** — в чёрную хну для временных татуировок добавляют PPD. Она даёт сильную аллергию и может оставить аллергию на краску для волос на всю жизнь. Натуральная хна обычно рыже-коричневая.
- **Отдушки и консерванты** — кремы, влажные салфетки, шампуни.
- **Резина** — перчатки, обувь.
- **Сами мази** — некоторые кремы с антибиотиками или обезболивающими.

**Важно:** аллергия может начаться не только на новое, но и на то, чем человек пользовался годами.

## Простой дерматит — чаще на руках

Зимой частое мытьё рук, средства для посуды, горячая вода и сухой воздух разрушают кожу рук. Это часто бывает у парикмахеров, поваров, медиков и домохозяек. Подробнее: [Трещины на руках зимой](/ru/articles/art-qol-terisi-yorilishi).

## Как найти причину?

- **Расположение** многое подсказывает: круглое пятно на животе — пряжка ремня, мочки ушей — серьги, веки — лак для ногтей или крем для глаз.
- Врач расспросит, чем вы пользуетесь, где работаете и когда сыпь усиливается.
- Если причина неясна, может понадобиться **патч-тест** (аппликационная аллергопроба): аллергены наклеивают на кожу на 48 часов и оценивают реакцию. Где его можно пройти, подскажет врач.

Анализ крови контактную аллергию не выявляет.

## Лечение

- **Главное — найти причину и избегать её.** Без этого любое лечение временное.
- Врач назначит местное противовоспалительное средство нужной силы и на нужный срок.
- Регулярно наносятся кремы, восстанавливающие барьер кожи.
- На работе — защитные перчатки (при аллергии на резину — без резины), на никелевые пуговицы — пластырь или лак.
- При распространённой сыпи, отёке лица, пузырях врач может назначить и таблетки.

**Не мажьте долго сильный гормональный крем самостоятельно** — он истончает кожу, а иногда сам крем вызывает новую аллергию.

## Чем отличается от других болезней

- **Крапивница** — волдыри за несколько часов меняют место и не оставляют следов: [Крапивница](/ru/articles/art-eshakemi-teri-allergiyasi).
- **Экзема (атопический дерматит)** — начинается с детства, в складках: [Экзема](/ru/articles/art-ekzema).
- **Грибок** — кольцо с чёткими краями и светлеющим центром: [Грибок кожи](/ru/articles/art-teri-zamburugi).

Приём дерматолога: [Дерматолог в Фергане](/ru/fargona/dermatolog), [Дерматолог в Коканде](/ru/qoqon/dermatolog).

*Статья носит информационный характер. Диагноз и лечение назначает только врач. Если отекают лицо, губы или горло, трудно дышать — вызывайте скорую (103).*`;
}

function enBody(): string {
  return `A new watch strap, a belt buckle, hair dye or a new cream, and a few days later the skin is red, itchy and covered in tiny blisters. Most often this is **contact dermatitis**: inflammation from something that touched the skin. It is one of the most common skin conditions, and once the cause is found it treats well.

## There are two types

| Feature | Irritant | Allergic |
|---|---|---|
| Cause | The substance itself damages the skin: detergents, frequent hand washing, cement, friction | The body develops an allergy to the substance: nickel, hair dye, fragrance, preservatives, rubber |
| Who gets it | Anyone, with enough exposure for long enough | Only sensitised people, even to tiny amounts |
| When it appears | Quickly, within hours or days | Usually after 1–3 days |
| Signs | Dryness, redness, cracks, stinging | Intense itch, redness, swelling, small blisters |

## The most common causes of allergy

- **Nickel**: belt buckles, jeans buttons, watches, cheap jewellery, phones. The rash appears exactly where the metal touched.
- **Hair dye (PPD)**: itching and swelling of the scalp, forehead and behind the ears. In severe cases the face swells.
- **“Black henna”**: PPD is added to black henna for temporary tattoos. It causes strong allergy and can leave a lifelong allergy to hair dye. Natural henna is usually orange-brown.
- **Fragrance and preservatives**: creams, wet wipes, shampoos.
- **Rubber**: gloves, shoes.
- **Ointments themselves**: some antibiotic or painkiller creams.

**Important:** an allergy can start not only to something new but also to a product used for years.

## Irritant dermatitis: mostly on the hands

In winter, frequent hand washing, dish detergents, hot water and dry air wear down the skin of the hands. It is common in hairdressers, cooks, health workers and people who do the housework. More: [Cracked hands in winter](/en/articles/art-qol-terisi-yorilishi).

## How is the cause found?

- **Location** says a lot: a round patch on the belly is a belt buckle, earlobes are earrings, eyelids are nail polish or eye cream.
- The doctor asks what you use, what your job is and when the rash gets worse.
- If the cause is unclear, a **patch test** may be needed: allergens are taped to the skin for 48 hours and the reaction is read. The doctor will tell you where it can be done.

A blood test does not detect contact allergy.

## Treatment

- **The key is to find the cause and avoid it.** Without that, any treatment is temporary.
- The doctor prescribes a topical anti-inflammatory of the right strength for the right length of time.
- Moisturisers that repair the skin barrier are used regularly.
- Protective gloves at work (rubber-free if you are allergic to rubber); tape or clear varnish over nickel buttons.
- For a widespread rash, facial swelling or blisters, the doctor may also prescribe tablets.

**Do not use a strong steroid cream on your own for long**: it thins the skin, and sometimes the cream itself causes a new allergy.

## How it differs from other conditions

- **Hives**: welts move within hours and leave no marks: [Hives](/en/articles/art-eshakemi-teri-allergiyasi).
- **Eczema (atopic dermatitis)**: starts in childhood, in skin folds: [Eczema](/en/articles/art-ekzema).
- **Fungus**: a ring with a sharp edge and clearing centre: [Skin fungus](/en/articles/art-teri-zamburugi).

Book a dermatologist: [Dermatologist in Fergana](/en/fargona/dermatolog), [Dermatologist in Kokand](/en/qoqon/dermatolog).

*This article is for general information. Only a doctor can diagnose and prescribe treatment. If your face, lips or throat swell or you struggle to breathe, call an ambulance (103).*`;
}

export const CONTACT_DERMATITIS_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Kontakt dermatit: ta’sirlovchi va allergik turlari, nikel, soch bo‘yog‘i, “qora xina”, atir va rezina, sababni qanday topish, patch-test va nima uchun davoning asosi — sababdan qochish.',
    body: uzBody(),
    keyTakeaways: [
      'Toshma modda tekkan joyda chiqadi — joylashuvi sababni ko‘rsatadi',
      'Allergiya yillar davomida ishlatilgan narsaga ham boshlanishi mumkin',
      '“Qora xina” soch bo‘yog‘iga umrbod allergiya qoldirishi mumkin',
      'Qon tahlili kontakt allergiyani aniqlamaydi, kerak bo‘lsa patch-test qilinadi',
      'Sababdan qochmasa, har qanday davo vaqtinchalik',
    ],
    tags: ['Kontakt dermatit', 'Teri allergiyasi', 'Nikel allergiyasi', 'Soch bo‘yog‘i allergiyasi', 'Dermatolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Toshma bir haftada o‘tmasa yoki qaytaversa',
      'Pufakli, ho‘llanadigan yoki keng tarqalgan toshma bo‘lsa',
      'Soch bo‘yog‘idan keyin bosh yoki yuz shishsa',
      'Toshma ish bilan bog‘liq bo‘lsa',
    ],
    faq: [
      {
        question: 'Nega toshma faqat kamar to‘qasi tekkan joyda chiqadi?',
        answer:
          'Bu nikelga allergik kontakt dermatitning tipik ko‘rinishi. Toshma metall tekkan joyda chiqadi. To‘qa ustiga yopishqoq plastir yoki lak surtish, nikelsiz buyumlar tanlash yordam beradi.',
      },
      {
        question: 'Yillar davomida ishlatgan kremimga allergiya bo‘lishi mumkinmi?',
        answer:
          'Ha. Kontakt allergiya istalgan vaqtda, uzoq ishlatilgan moddaga ham boshlanishi mumkin. Shuning uchun shifokor barcha ishlatadigan vositalaringizni so‘raydi.',
      },
      {
        question: 'Allergiyani qon tahlili bilan aniqlasa bo‘ladimi?',
        answer:
          'Kontakt allergiyani — yo‘q. Uni patch-test (applikatsion allergotest) aniqlaydi: allergenlar teriga 48 soatga yopishtiriladi va reaksiya baholanadi.',
      },
      {
        question: 'Qora xina xavflimi?',
        answer:
          'Ha, unga ko‘pincha PPD qo‘shiladi. U kuchli allergik reaksiya, ba’zan iz qoldirishi va keyinchalik soch bo‘yog‘iga allergiya chaqirishi mumkin. Tabiiy xina jigarrang-to‘q sariq rang beradi.',
      },
    ],
  },
  ru: {
    summary:
      'Контактный дерматит: простой и аллергический, никель, краска для волос, «чёрная хна», отдушки и резина, как найти причину, патч-тест и почему основа лечения — избегать причины.',
    body: ruBody(),
    keyTakeaways: [
      'Сыпь появляется там, где касалось вещество — расположение подсказывает причину',
      'Аллергия может начаться и на то, чем пользовались годами',
      '«Чёрная хна» может оставить пожизненную аллергию на краску для волос',
      'Анализ крови не выявляет контактную аллергию, при необходимости делают патч-тест',
      'Без устранения причины любое лечение временное',
    ],
    tags: ['Контактный дерматит', 'Аллергия кожи', 'Аллергия на никель', 'Аллергия на краску для волос', 'Дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Сыпь не проходит за неделю или возвращается',
      'Сыпь с пузырями, мокнущая или распространённая',
      'После окрашивания отекли голова или лицо',
      'Сыпь связана с работой',
    ],
    faq: [
      {
        question: 'Почему сыпь только там, где касается пряжка ремня?',
        answer:
          'Это типичная картина аллергического контактного дерматита на никель. Сыпь появляется там, где касался металл. Помогает заклеить пряжку пластырем или покрыть лаком, выбирать вещи без никеля.',
      },
      {
        question: 'Может ли быть аллергия на крем, которым пользуюсь годами?',
        answer:
          'Да. Контактная аллергия может начаться в любой момент, в том числе на давно используемое средство. Поэтому врач расспрашивает обо всех средствах, которые вы применяете.',
      },
      {
        question: 'Можно ли определить аллергию анализом крови?',
        answer:
          'Контактную — нет. Её выявляет патч-тест (аппликационная аллергопроба): аллергены наклеивают на кожу на 48 часов и оценивают реакцию.',
      },
      {
        question: 'Опасна ли чёрная хна?',
        answer:
          'Да, в неё часто добавляют PPD. Она может вызвать сильную аллергическую реакцию, иногда со следами, и аллергию на краску для волос в будущем. Натуральная хна даёт рыже-коричневый цвет.',
      },
    ],
  },
  en: {
    summary:
      'Contact dermatitis: irritant and allergic types, nickel, hair dye, “black henna”, fragrance and rubber, how the cause is found, patch testing and why avoiding the cause is the real treatment.',
    body: enBody(),
    keyTakeaways: [
      'The rash appears where the substance touched; the location points to the cause',
      'An allergy can start to a product used for years',
      '“Black henna” can leave a lifelong allergy to hair dye',
      'A blood test does not detect contact allergy; a patch test does',
      'Without avoiding the cause, any treatment is temporary',
    ],
    tags: ['Contact dermatitis', 'Skin allergy', 'Nickel allergy', 'Hair dye allergy', 'Dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'The rash does not clear in a week or keeps coming back',
      'It blisters, weeps or spreads widely',
      'Your scalp or face swells after hair dye',
      'The rash is linked to your job',
    ],
    faq: [
      {
        question: 'Why is the rash only where my belt buckle touches?',
        answer:
          'That is the typical picture of allergic contact dermatitis to nickel. The rash appears where the metal touched. Covering the buckle with tape or clear varnish and choosing nickel-free items helps.',
      },
      {
        question: 'Can I become allergic to a cream I have used for years?',
        answer:
          'Yes. Contact allergy can start at any time, including to a long-used product. That is why the doctor asks about everything you use.',
      },
      {
        question: 'Can a blood test show the allergy?',
        answer:
          'Not contact allergy. A patch test finds it: allergens are taped to the skin for 48 hours and the reaction is read.',
      },
      {
        question: 'Is black henna dangerous?',
        answer:
          'Yes, PPD is often added to it. It can cause a strong allergic reaction, sometimes with marks, and a later allergy to hair dye. Natural henna gives an orange-brown colour.',
      },
    ],
  },
};

export const CONTACT_DERMATITIS_ARTICLE: Article = {
  id: 'art-kontakt-dermatit',
  slug: 'kontakt-dermatit',
  title: {
    uz: 'Kontakt dermatit: nikel, soch bo‘yog‘i va kremlarga allergiya',
    ru: 'Контактный дерматит: аллергия на никель, краску для волос и кремы',
    en: 'Contact Dermatitis: Allergy to Nickel, Hair Dye and Creams',
  },
  summary: {
    uz: CONTACT_DERMATITIS_ARTICLE_CATALOG.uz.summary,
    ru: CONTACT_DERMATITIS_ARTICLE_CATALOG.ru.summary,
    en: CONTACT_DERMATITIS_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: CONTACT_DERMATITIS_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: CONTACT_DERMATITIS_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: CONTACT_DERMATITIS_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: "Murodov Muhammadsolih Azamat o'g'li",
    ru: 'Муродов Мухаммадсолих Азамат угли',
    en: 'Muhammadsolih Azamat ugli Murodov',
  },
  date: '2026-12-07',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
