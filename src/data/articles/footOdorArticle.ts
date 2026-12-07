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
 * Sweaty, smelly feet (plantar hyperhidrosis + bromodosis): why winter boots make it worse, what
 * the smell is (bacteria breaking down sweat), conditions behind it a podiatrist/dermatologist
 * can find (pitted keratolysis, athlete's foot, nail fungus), a daily routine that works (wash
 * and dry between toes, cotton/wool socks changed daily, rotating shoes, insoles), aluminium
 * chloride antiperspirant for feet, and clinic options for real hyperhidrosis: Daavlin Aquex tap
 * water iontophoresis (a clinic device) and botulinum toxin (in the price list). No cure claims.
 */

const COVER = {
  uz: '/articles/oyoq-terlashi-hidi-cover-uz.jpg',
  ru: '/articles/oyoq-terlashi-hidi-cover-ru.jpg',
  en: '/articles/oyoq-terlashi-hidi-cover-en.jpg',
};

function uzBody(): string {
  return `Qishda kun bo‘yi issiq poyabzal ichida yurgan oyoq terlaydi, kechqurun esa poyabzal yechilganda noqulay hid paydo bo‘ladi. Bu ko‘pchilikni uyaltiradigan, lekin juda ko‘p uchraydigan muammo. Yaxshi xabar: ko‘p hollarda to‘g‘ri parvarish yordam beradi, haqiqiy ko‘p terlashda esa samarali muolajalar bor.

## Hid qayerdan keladi?

Terning o‘zi deyarli hidsiz. Hidni **teri bakteriyalari** chiqaradi: ular ter va terining o‘lik hujayralarini parchalaydi. Issiq, nam, havo kirmaydigan poyabzal — bakteriyalar uchun ideal muhit. Shuning uchun qishki botinkalar, sintetik paypoq va kun bo‘yi bir xil poyabzalda yurish hidni kuchaytiradi.

## Hid ortida turishi mumkin bo‘lgan muammolar

- **Oyoq kafti giperhidrozi** — oyoq sovuqda ham, tinch holatda ham ho‘l. Ko‘pincha kaftlar ham terlaydi, yoshlikdan boshlanadi. Batafsil: [Giperhidroz](/uz/articles/art-giperhidroz).
- **Chuqurchali keratoliz** — tovon va oyoq kaftida mayda chuqurchalar, ho‘l bo‘lganda oqaradi, hid kuchli. Bu bakterial infeksiya, maxsus davo bilan yaxshi o‘tadi.
- **Oyoq zamburug‘i** — barmoqlar orasida qichishish, po‘st tashlash, yoriqlar. Batafsil: [Teri zamburug‘i](/uz/articles/art-teri-zamburugi).
- **Tirnoq zamburug‘i** — tirnoqlar qalinlashadi, sarg‘ayadi: [Tirnoq zamburug‘i](/uz/articles/art-tirnoq-zamburugi).

Bu holatlarni podolog yoki dermatolog ko‘rikda ajratadi va kerak bo‘lsa zamburug‘ tahlilini oladi.

## Kundalik parvarish

1. Oyoqni kuniga 1–2 marta sovun bilan yuving va **barmoqlar orasini yaxshilab quriting**.
2. **Paxta yoki jun paypoq** kiying va har kuni almashtiring; ko‘p terlasangiz — kuniga ikki marta.
3. **Poyabzalni almashtirib turing** — har juftga 24 soat qurishga vaqt bering.
4. Olinadigan, yuviladigan **ichki taglik**; poyabzalni ichidan quritish.
5. Uyda imkon qadar yalangoyoq yoki ochiq shippakda yuring.
6. Oyoq uchun **alyuminiy xloridli antiperspirant** — kechqurun quruq teriga surtiladi. Terini ta’sirlasa, kamroq ishlating.

## Klinikada nima qilish mumkin?

Agar parvarishga qaramay oyoq doim ho‘l bo‘lsa, bu **giperhidroz** bo‘lishi mumkin. Uni davolash usullari:

- **Ionoforez** — oyoq kaftlari va qo‘l kaftlari suvli vannaga qo‘yiladi, undan kuchsiz tok o‘tkaziladi. Bu ter bezlari faolligini vaqtincha pasaytiradi. Kurs boshida muolajalar tez-tez, keyin — qo‘llab-quvvatlovchi. Klinikada **Daavlin Aquex** apparati ishlatiladi: [Daavlin Aquex ionoforez](/uz/services/apparatnaya-kosmetologiya/daavlin-aquex).
- **Botulinoterapiya** — ter bezlarini bir necha oyga “o‘chiradi”. Oyoq kaftida kamroq qo‘llaniladi, chunki in’eksiyalar sezgirroq; usulni shifokor tanlaydi.
- **Chuqurchali keratoliz yoki zamburug‘** topilsa — ularning davosi.

## Qachon mutaxassisga?

- parvarishga qaramay hid va terlash **2–3 haftada kamaymasa**;
- tovonda mayda **chuqurchalar**, barmoqlar orasida yoriq, qichishish bo‘lsa;
- tirnoqlar qalinlashsa yoki rangi o‘zgarsa;
- terlash to‘satdan boshlansa, butun tanada bo‘lsa yoki kechasi ham kuchli bo‘lsa — bu boshqa kasallik belgisi bo‘lishi mumkin;
- **qandli diabet** bo‘lsa — oyoqdagi har qanday yoriq va infeksiya jiddiy: [Diabetda oyoq parvarishi](/uz/articles/art-diabetda-oyoq-parvarishi).

Podolog qabuli: [Podolog Farg‘onada](/uz/fargona/podolog), [Podolog Qo‘qonda](/uz/qoqon/podolog). Batafsil: [Podolog kim va qachon kerak](/uz/articles/art-podolog-kim).

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `Зимой в тёплой обуви ноги весь день потеют, а вечером, когда снимаешь обувь, появляется неприятный запах. Многих это смущает, но проблема очень частая. Хорошая новость: в большинстве случаев помогает правильный уход, а при настоящей повышенной потливости есть эффективные процедуры.

## Откуда запах?

Пот сам по себе почти не пахнет. Запах дают **бактерии кожи**: они разлагают пот и отмершие клетки кожи. Тёплая, влажная, плохо проветриваемая обувь — идеальная среда для них. Поэтому зимние ботинки, синтетические носки и одна и та же обувь весь день усиливают запах.

## Что может стоять за запахом

- **Гипергидроз стоп** — ноги мокрые даже в холоде и в покое. Часто потеют и ладони, начинается с юности. Подробнее: [Гипергидроз](/ru/articles/art-giperhidroz).
- **Ямчатый кератолиз** — мелкие ямки на пятке и подошве, белеют во влажном состоянии, сильный запах. Это бактериальная инфекция, хорошо лечится специальными средствами.
- **Грибок стоп** — зуд, шелушение, трещины между пальцами. Подробнее: [Грибок кожи](/ru/articles/art-teri-zamburugi).
- **Грибок ногтей** — ногти утолщаются, желтеют: [Грибок ногтей](/ru/articles/art-tirnoq-zamburugi).

Эти состояния подолог или дерматолог различает на осмотре и при необходимости берёт анализ на грибок.

## Ежедневный уход

1. Мойте ноги с мылом 1–2 раза в день и **тщательно высушивайте между пальцами**.
2. Носите **хлопковые или шерстяные носки** и меняйте их каждый день; при сильной потливости — дважды в день.
3. **Чередуйте обувь** — давайте каждой паре 24 часа на просушку.
4. Съёмные, стирающиеся **стельки**; сушка обуви изнутри.
5. Дома по возможности ходите босиком или в открытых тапочках.
6. **Антиперспирант для ног с хлоридом алюминия** — вечером на сухую кожу. Если раздражает кожу, наносите реже.

## Что можно сделать в клинике?

Если несмотря на уход ноги постоянно мокрые, это может быть **гипергидроз**. Способы лечения:

- **Ионофорез** — стопы и ладони помещают в ванночки с водой, через которую пропускают слабый ток. Это временно снижает активность потовых желёз. В начале курса процедуры частые, затем поддерживающие. В клинике используется аппарат **Daavlin Aquex**: [Ионофорез Daavlin Aquex](/ru/services/apparatnaya-kosmetologiya/daavlin-aquex).
- **Ботулинотерапия** — «выключает» потовые железы на несколько месяцев. На стопах применяется реже, так как уколы чувствительнее; метод выбирает врач.
- Если найдены **ямчатый кератолиз или грибок** — их лечение.

## Когда к специалисту?

- несмотря на уход, запах и потливость **не уменьшаются за 2–3 недели**;
- на пятке мелкие **ямки**, между пальцами трещины, зуд;
- ногти утолщаются или меняют цвет;
- потливость началась внезапно, по всему телу или сильная ночью — это может быть признаком другой болезни;
- есть **сахарный диабет** — любая трещина и инфекция на стопе серьёзны: [Уход за стопами при диабете](/ru/articles/art-diabetda-oyoq-parvarishi).

Приём подолога: [Подолог в Фергане](/ru/fargona/podolog), [Подолог в Коканде](/ru/qoqon/podolog). Подробнее: [Кто такой подолог и когда он нужен](/ru/articles/art-podolog-kim).

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `In winter, feet sweat all day in warm boots, and in the evening, when the shoes come off, there is an unpleasant smell. Many people are embarrassed by it, but it is a very common problem. The good news: in most cases the right routine helps, and for genuine excessive sweating there are effective treatments.

## Where does the smell come from?

Sweat itself hardly smells. The odour comes from **skin bacteria** breaking down sweat and dead skin cells. Warm, damp, poorly ventilated shoes are ideal for them. That is why winter boots, synthetic socks and wearing the same shoes all day make the smell worse.

## Problems that can be behind the smell

- **Plantar hyperhidrosis**: the feet are wet even in the cold and at rest. The palms often sweat too, and it starts in youth. More: [Hyperhidrosis](/en/articles/art-giperhidroz).
- **Pitted keratolysis**: small pits on the heel and sole that turn white when wet, with a strong smell. It is a bacterial infection that responds well to specific treatment.
- **Athlete’s foot**: itching, peeling and cracks between the toes. More: [Skin fungus](/en/articles/art-teri-zamburugi).
- **Nail fungus**: nails thicken and yellow: [Nail fungus](/en/articles/art-tirnoq-zamburugi).

A podiatrist or dermatologist tells these apart at an examination and takes a fungal test if needed.

## Daily routine

1. Wash your feet with soap once or twice a day and **dry carefully between the toes**.
2. Wear **cotton or wool socks** and change them daily; twice a day if you sweat a lot.
3. **Rotate your shoes**, giving each pair 24 hours to dry.
4. Removable, washable **insoles**; dry shoes from the inside.
5. At home, go barefoot or wear open slippers when you can.
6. A **foot antiperspirant with aluminium chloride**, applied in the evening to dry skin. If it irritates, use it less often.

## What can be done at the clinic?

If your feet stay wet despite good care, it may be **hyperhidrosis**. Treatment options:

- **Iontophoresis**: the soles and palms are placed in trays of water through which a weak current is passed. This temporarily reduces sweat gland activity. Sessions are frequent at the start of a course, then for maintenance. The clinic uses a **Daavlin Aquex** device: [Daavlin Aquex iontophoresis](/en/services/apparatnaya-kosmetologiya/daavlin-aquex).
- **Botulinum toxin**: “switches off” sweat glands for several months. It is used less on the soles because the injections are more sensitive there; the doctor chooses the method.
- If **pitted keratolysis or fungus** is found, it is treated.

## When to see a specialist

- smell and sweating **do not ease in 2–3 weeks** despite good care;
- there are small **pits** on the heel, cracks between the toes or itching;
- nails thicken or change colour;
- sweating started suddenly, affects the whole body or is heavy at night, which can signal another illness;
- you have **diabetes**: any crack or infection on the foot is serious: [Foot care in diabetes](/en/articles/art-diabetda-oyoq-parvarishi).

Book a podiatrist: [Podiatrist in Fergana](/en/fargona/podolog), [Podiatrist in Kokand](/en/qoqon/podolog). More: [Who is a podiatrist and when you need one](/en/articles/art-podolog-kim).

*This article is for general information. Only a doctor can diagnose and prescribe treatment.*`;
}

export const FOOT_ODOR_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Oyoq terlashi va hidi: hid qayerdan keladi, giperhidroz, chuqurchali keratoliz va zamburug‘, kundalik parvarish, oyoq antiperspiranti hamda klinikada Daavlin Aquex ionoforez va botulinoterapiya.',
    body: uzBody(),
    keyTakeaways: [
      'Hidni ter emas, uni parchalaydigan bakteriyalar chiqaradi',
      'Barmoqlar orasini quritish, paxta yoki jun paypoq va poyabzalni almashtirish asosiy yordam',
      'Tovondagi mayda chuqurchalar — davolanadigan bakterial infeksiya',
      'Haqiqiy giperhidrozda ionoforez va botulinoterapiya yordam beradi',
      'Diabetda oyoqdagi har qanday yoriq shifokor nazoratini talab qiladi',
    ],
    tags: ['Oyoq terlashi', 'Oyoq hidi', 'Giperhidroz', 'Ionoforez', 'Podolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Parvarishga qaramay 2–3 haftada yaxshilanmasa',
      'Tovonda chuqurchalar yoki barmoqlar orasida yoriq bo‘lsa',
      'Tirnoqlar qalinlashsa yoki rangi o‘zgarsa',
      'Qandli diabet bo‘lsa',
    ],
    faq: [
      {
        question: 'Oyoq hidi nega qishda kuchayadi?',
        answer:
          'Issiq, havo kirmaydigan qishki poyabzalda oyoq ko‘p terlaydi va bakteriyalar tez ko‘payadi. Paxta yoki jun paypoq, poyabzalni almashtirish va quritish yordam beradi.',
      },
      {
        question: 'Oyoq terlashini butunlay to‘xtatsa bo‘ladimi?',
        answer:
          'Giperhidrozni butunlay davolab bo‘lmaydi, lekin ionoforez yoki botulinoterapiya terlashni sezilarli va uzoq vaqtga kamaytiradi. Natijani qo‘llab-quvvatlovchi muolajalar bilan saqlash mumkin.',
      },
      {
        question: 'Ionoforez og‘riqlimi?',
        answer:
          'Odatda yo‘q — yengil chimchilash yoki uvishish seziladi. Terida yangi yara yoki tirnalish bo‘lsa, bu joylar himoyalanadi. Qarshi ko‘rsatmalarni shifokor oldindan tekshiradi.',
      },
      {
        question: 'Tovonda mayda chuqurchalar bor, bu nima?',
        answer:
          'Bu ko‘pincha chuqurchali keratoliz — kuchli hid beradigan bakterial infeksiya. U maxsus vositalar bilan yaxshi davolanadi, tashxisni podolog yoki dermatolog qo‘yadi.',
      },
    ],
  },
  ru: {
    summary:
      'Потливость и запах ног: откуда запах, гипергидроз, ямчатый кератолиз и грибок, ежедневный уход, антиперспирант для ног, а в клинике — ионофорез Daavlin Aquex и ботулинотерапия.',
    body: ruBody(),
    keyTakeaways: [
      'Пахнет не пот, а бактерии, которые его разлагают',
      'Главное — сушить между пальцами, хлопковые или шерстяные носки и чередовать обувь',
      'Мелкие ямки на пятке — излечимая бактериальная инфекция',
      'При настоящем гипергидрозе помогают ионофорез и ботулинотерапия',
      'При диабете любая трещина на стопе требует контроля врача',
    ],
    tags: ['Потливость ног', 'Запах ног', 'Гипергидроз', 'Ионофорез', 'Подолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Нет улучшения за 2–3 недели ухода',
      'Ямки на пятке или трещины между пальцами',
      'Ногти утолщаются или меняют цвет',
      'Есть сахарный диабет',
    ],
    faq: [
      {
        question: 'Почему запах ног усиливается зимой?',
        answer:
          'В тёплой, плохо проветриваемой зимней обуви ноги сильно потеют, и бактерии быстро размножаются. Помогают хлопковые или шерстяные носки, чередование и просушка обуви.',
      },
      {
        question: 'Можно ли совсем избавиться от потливости ног?',
        answer:
          'Гипергидроз нельзя вылечить навсегда, но ионофорез или ботулинотерапия заметно и надолго уменьшают потливость. Результат поддерживают повторными процедурами.',
      },
      {
        question: 'Ионофорез — это больно?',
        answer:
          'Обычно нет — ощущается лёгкое покалывание или онемение. Свежие ранки и царапины на коже защищают. Противопоказания врач проверяет заранее.',
      },
      {
        question: 'На пятке мелкие ямки — что это?',
        answer:
          'Чаще всего это ямчатый кератолиз — бактериальная инфекция с сильным запахом. Хорошо лечится специальными средствами, диагноз ставит подолог или дерматолог.',
      },
    ],
  },
  en: {
    summary:
      'Sweaty, smelly feet: where the smell comes from, hyperhidrosis, pitted keratolysis and fungus, a daily routine, foot antiperspirant, and at the clinic Daavlin Aquex iontophoresis and botulinum toxin.',
    body: enBody(),
    keyTakeaways: [
      'The smell comes from bacteria breaking down sweat, not sweat itself',
      'Drying between the toes, cotton or wool socks and rotating shoes are key',
      'Small pits on the heel are a treatable bacterial infection',
      'For genuine hyperhidrosis, iontophoresis and botulinum toxin help',
      'With diabetes, any crack on the foot needs a doctor’s attention',
    ],
    tags: ['Sweaty feet', 'Foot odour', 'Hyperhidrosis', 'Iontophoresis', 'Podiatrist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'No improvement after 2–3 weeks of care',
      'Pits on the heel or cracks between the toes',
      'Nails thicken or change colour',
      'You have diabetes',
    ],
    faq: [
      {
        question: 'Why is foot odour worse in winter?',
        answer:
          'In warm, poorly ventilated winter shoes, feet sweat more and bacteria multiply fast. Cotton or wool socks and rotating and drying shoes help.',
      },
      {
        question: 'Can foot sweating be stopped for good?',
        answer:
          'Hyperhidrosis cannot be cured permanently, but iontophoresis or botulinum toxin reduce sweating markedly and for a long time. Maintenance sessions keep the result.',
      },
      {
        question: 'Does iontophoresis hurt?',
        answer:
          'Usually not: you feel mild tingling or numbness. Fresh cuts and scratches are protected. The doctor checks for contraindications first.',
      },
      {
        question: 'I have small pits on my heels. What are they?',
        answer:
          'Most often pitted keratolysis, a bacterial infection with a strong smell. It responds well to specific treatment; a podiatrist or dermatologist makes the diagnosis.',
      },
    ],
  },
};

export const FOOT_ODOR_ARTICLE: Article = {
  id: 'art-oyoq-terlashi-hidi',
  slug: 'oyoq-terlashi-hidi',
  title: {
    uz: 'Oyoq terlashi va hidi: sabablari, parvarish va davolash',
    ru: 'Потливость и запах ног: причины, уход и лечение',
    en: 'Sweaty, Smelly Feet: Causes, Care and Treatment',
  },
  summary: {
    uz: FOOT_ODOR_ARTICLE_CATALOG.uz.summary,
    ru: FOOT_ODOR_ARTICLE_CATALOG.ru.summary,
    en: FOOT_ODOR_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: FOOT_ODOR_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: FOOT_ODOR_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: FOOT_ODOR_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Karimova Iroda',
    ru: 'Каримова Ирода',
    en: 'Iroda Karimova',
  },
  date: '2026-12-07',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
