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
 * Keratosis pilaris ("chicken skin"): rough bumps on the backs of the upper arms, thighs and, in
 * children, the cheeks, from keratin plugs in the hair follicles. Inherited, common with dry or
 * atopic skin, worse in winter and usually milder with age. How it differs from folliculitis,
 * acne and eczema; why scrubbing and picking make it worse; a routine with urea, lactic or
 * salicylic acid creams; prescription options and light-based help for the red form. No cure
 * claims, no prices.
 */

const COVER = {
  uz: '/articles/keratoz-pilyaris-cover-uz.jpg',
  ru: '/articles/keratoz-pilyaris-cover-ru.jpg',
  en: '/articles/keratoz-pilyaris-cover-en.jpg',
};

function uzBody(): string {
  return `Yelkaning orqa tomoni, son yoki dumbada mayda, qattiq **“g‘oz terisi”ga o‘xshash** do‘mboqchalar bormi? Qo‘l bilan silaganda teri qum qog‘ozdek g‘adir-budur seziladimi? Bu ko‘pincha **follikulyar keratoz** (keratoz pilyaris) — juda ko‘p uchraydigan va xavfsiz holat. U qishda kuchayadi, yozda esa yengillashadi.

## Follikulyar keratoz nima?

Teri hujayralaridagi oqsil — **keratin** — soch follikulining og‘zida to‘planib, mayda “tiqin” hosil qiladi. Natijada:

- 1–2 mm li **qattiq do‘mboqchalar**, rangi teri rangida, qizg‘ish yoki jigarrang;
- ko‘pincha **yelkaning orqa-tashqi tomoni, son, dumba**; bolalarda **yonoqlarda** ham;
- odatda og‘rimaydi, ba’zan biroz qichiydi;
- **qishda** quruq havoda kuchayadi.

Bu holat **irsiy**: ko‘pincha ota-ona yoki aka-ukalarda ham bo‘ladi. **Quruq teri**, atopik dermatit va ixtiozda ko‘proq uchraydi: [Bolalarda atopik dermatit](/uz/articles/art-bolalarda-atopik-dermatit). Ko‘pincha bolalik va o‘smirlikda boshlanadi va yosh bilan yengillashadi. Yuqumli emas.

## Bu boshqa narsa emasmi?

- **Follikulit** — follikul atrofida yiringli, og‘riqli pufakchalar; bakteriya yoki zamburug‘dan: [Chipqon va follikulit](/uz/articles/art-chipqon-follikulit).
- **Akne** — asosan yuz, ko‘krak, yelkada; qora nuqtalar va yallig‘langan toshmalar bilan: [Akne](/uz/articles/art-akne).
- **Ekzema** — qichiydigan, qizil, po‘st tashlaydigan dog‘lar.

Shubha bo‘lsa, dermatolog ko‘rikda tashxisni tez qo‘yadi.

## Nima qilmaslik kerak?

- **Qattiq skrab, mochalka bilan ishqalash** — teri ta’sirlanadi, qizarish kuchayadi;
- do‘mboqchalarni **siqish va tirnash** — dog‘ va chandiq qolishi mumkin;
- juda issiq, uzoq dush va qattiq sovun — terini yanada quritadi.

## Kundalik parvarish

1. Iliq suvda qisqa dush, **sovunsiz yumshoq** yuvish vositasi.
2. Dushdan keyin nam teriga **namlantiruvchi krem** surting.
3. Do‘mboqchali joylarga **keratolitik krem**: **mochevina (urea) 10–20%**, **sut kislotasi** yoki **salitsil kislotasi**. Ular tiqinlarni yumshatadi. Kuniga 1–2 marta, natija 4–8 haftada ko‘rinadi.
4. Bolalarda — past konsentratsiyali, yumshoq vositalar; tanlashni shifokor bilan kelishing.
5. Xonada havo juda quruq bo‘lsa — namlagich.

Parvarish to‘xtatilsa, do‘mboqchalar odatda qaytadi, shuning uchun uni **muntazam** davom ettirish kerak. Qishki parvarish haqida: [Qishda teri parvarishi](/uz/articles/art-qishda-teri-parvarishi).

## Klinikada nima qilish mumkin?

Uy parvarishi yetarli bo‘lmasa, dermatolog quyidagilarni taklif qilishi mumkin:

- **retseptli kremlar** — masalan, retinoidlar yoki kuchliroq keratolitiklar;
- yallig‘lanish va qichishish bo‘lsa — qisqa muddatli davolovchi kremlar;
- **yengil kimyoviy piling** — teri yuzasini tekislaydi: [Kimyoviy piling](/uz/articles/art-kimyoviy-piling);
- **qizil shakl**da (do‘mboqchalar atrofida doimiy qizarish) — tomir lazeri yoki IPL qizarishni kamaytirishi mumkin.

Follikulyar keratozni butunlay davolab bo‘lmaydi, lekin to‘g‘ri parvarish bilan teri sezilarli silliqlashadi.

Dermatolog qabuli: [Dermatolog Farg‘onada](/uz/fargona/dermatolog), [Dermatolog Qo‘qonda](/uz/qoqon/dermatolog). Xizmat haqida: [Dermatologiya](/uz/services/dermatologiya).

## Qachon shifokorga?

- 2 oy muntazam parvarishdan keyin ham yaxshilanmasa;
- do‘mboqchalar qizarib, og‘rib, yiringlasa;
- kuchli qichishish yoki keng tarqalgan quruqlik bo‘lsa;
- bolada yuzda qizarish va do‘mboqchalar bo‘lsa — tashxisni aniqlash uchun.

*Ushbu maqola umumiy ma’lumot uchun. Tashxis va davoni faqat shifokor belgilaydi.*`;
}

function ruBody(): string {
  return `На задней поверхности плеч, бёдрах или ягодицах мелкие жёсткие бугорки, **как «гусиная кожа»**? Кожа на ощупь шершавая, как наждачная бумага? Чаще всего это **фолликулярный кератоз** (keratosis pilaris) — очень частое и безобидное состояние. Зимой оно усиливается, а летом становится мягче.

## Что такое фолликулярный кератоз?

Белок клеток кожи — **кератин** — скапливается в устье волосяного фолликула и образует маленькую «пробку». В результате:

- **жёсткие бугорки** 1–2 мм цвета кожи, красноватые или коричневатые;
- чаще на **задне-наружной поверхности плеч, бёдрах, ягодицах**; у детей — и **на щеках**;
- обычно не болят, иногда слегка чешутся;
- **зимой** при сухом воздухе усиливаются.

Состояние **наследственное**: часто оно есть у родителей или братьев и сестёр. Чаще встречается при **сухой коже**, атопическом дерматите и ихтиозе: [Атопический дерматит у детей](/ru/articles/art-bolalarda-atopik-dermatit). Обычно начинается в детстве и подростковом возрасте и с годами смягчается. Не заразно.

## Это не что-то другое?

- **Фолликулит** — гнойные болезненные пузырьки вокруг фолликула; от бактерий или грибка: [Фурункул и фолликулит](/ru/articles/art-chipqon-follikulit).
- **Акне** — в основном на лице, груди, спине; с чёрными точками и воспалёнными высыпаниями: [Акне](/ru/articles/art-akne).
- **Экзема** — зудящие красные шелушащиеся пятна.

При сомнениях дерматолог быстро поставит диагноз на осмотре.

## Чего не делать?

- **жёсткий скраб, растирание мочалкой** — кожа раздражается, покраснение усиливается;
- **выдавливать и расчёсывать** бугорки — могут остаться пятна и рубцы;
- очень горячий долгий душ и жёсткое мыло — ещё сильнее сушат кожу.

## Ежедневный уход

1. Короткий тёплый душ, **мягкое средство без мыла**.
2. После душа на влажную кожу — **увлажняющий крем**.
3. На зоны с бугорками — **кератолитический крем**: **мочевина 10–20%**, **молочная** или **салициловая кислота**. Они размягчают пробки. 1–2 раза в день, результат заметен через 4–8 недель.
4. Детям — средства пониженной концентрации, мягкие; выбор согласуйте с врачом.
5. Если воздух в комнате очень сухой — увлажнитель.

Если уход прекратить, бугорки обычно возвращаются, поэтому его нужно продолжать **регулярно**. О зимнем уходе: [Уход за кожей зимой](/ru/articles/art-qishda-teri-parvarishi).

## Что можно сделать в клинике?

Если домашнего ухода недостаточно, дерматолог может предложить:

- **рецептурные кремы** — например, ретиноиды или более сильные кератолитики;
- при воспалении и зуде — лечебные кремы коротким курсом;
- **лёгкий химический пилинг** — выравнивает поверхность кожи: [Химический пилинг](/ru/articles/art-kimyoviy-piling);
- при **красной форме** (стойкое покраснение вокруг бугорков) — сосудистый лазер или IPL могут уменьшить покраснение.

Вылечить фолликулярный кератоз полностью нельзя, но при правильном уходе кожа становится заметно глаже.

Приём дерматолога: [Дерматолог в Фергане](/ru/fargona/dermatolog), [Дерматолог в Коканде](/ru/qoqon/dermatolog). Об услуге: [Дерматология](/ru/services/dermatologiya).

## Когда к врачу?

- нет улучшения после 2 месяцев регулярного ухода;
- бугорки покраснели, болят, нагнаиваются;
- сильный зуд или распространённая сухость;
- у ребёнка покраснение и бугорки на лице — чтобы уточнить диагноз.

*Статья носит информационный характер. Диагноз и лечение назначает только врач.*`;
}

function enBody(): string {
  return `Do you have small, hard bumps like **“goose bumps”** on the backs of your upper arms, thighs or buttocks? Does the skin feel rough like sandpaper? Most often this is **keratosis pilaris**, a very common and harmless condition. It gets worse in winter and milder in summer.

## What is keratosis pilaris?

**Keratin**, a protein in skin cells, builds up at the opening of the hair follicle and forms a small plug. The result:

- **hard bumps** of 1–2 mm, skin-coloured, reddish or brownish;
- most often on the **backs and outer sides of the upper arms, thighs and buttocks**, and in children **on the cheeks** too;
- usually painless, sometimes slightly itchy;
- worse in **winter** when the air is dry.

It is **inherited** and often runs in families. It is more common with **dry skin**, atopic dermatitis and ichthyosis: [Atopic dermatitis in children](/en/articles/art-bolalarda-atopik-dermatit). It usually starts in childhood or the teens and eases with age. It is not contagious.

## Could it be something else?

- **Folliculitis**: painful pus spots around the follicle, from bacteria or yeast: [Boils and folliculitis](/en/articles/art-chipqon-follikulit).
- **Acne**: mainly on the face, chest and back, with blackheads and inflamed spots: [Acne](/en/articles/art-akne).
- **Eczema**: itchy, red, scaly patches.

If in doubt, a dermatologist can make the diagnosis quickly at an examination.

## What not to do

- **harsh scrubs or rubbing with a loofah**: the skin gets irritated and redder;
- **squeezing and picking** the bumps: marks and scars can follow;
- very hot, long showers and harsh soap, which dry the skin further.

## Daily routine

1. A short, warm shower with a **gentle soap-free** cleanser.
2. After showering, apply a **moisturiser** to damp skin.
3. On the bumpy areas, a **keratolytic cream**: **urea 10–20%**, **lactic acid** or **salicylic acid**. They soften the plugs. Use once or twice a day; results show in 4–8 weeks.
4. For children, use gentler, lower-strength products, chosen with a doctor.
5. If the air at home is very dry, use a humidifier.

If you stop, the bumps usually return, so the routine needs to be **regular**. On winter care: [Winter skin care](/en/articles/art-qishda-teri-parvarishi).

## What can the clinic do?

If home care is not enough, a dermatologist may offer:

- **prescription creams**, such as retinoids or stronger keratolytics;
- short courses of treatment creams for inflammation and itching;
- a **light chemical peel** to smooth the skin surface: [Chemical peel](/en/articles/art-kimyoviy-piling);
- for the **red form** (persistent redness around the bumps), a vascular laser or IPL may reduce the redness.

Keratosis pilaris cannot be cured completely, but with the right care the skin becomes noticeably smoother.

Dermatologist visits: [Dermatologist in Fergana](/en/fargona/dermatolog), [Dermatologist in Kokand](/en/qoqon/dermatolog). About the service: [Dermatology](/en/services/dermatologiya).

## When to see a doctor

- no improvement after 2 months of regular care;
- bumps become red, painful or fill with pus;
- strong itching or widespread dryness;
- a child has redness and bumps on the face, to confirm the diagnosis.

*This article is for general information. Only a doctor can make a diagnosis and prescribe treatment.*`;
}

export const KERATOSIS_PILARIS_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Follikulyar keratoz (“tovuq terisi”): yelka va sondagi g‘adir-budur do‘mboqchalar nima, nega qishda kuchayadi, follikulit va aknedan farqi, mochevina va kislotali kremlar bilan parvarish hamda klinikadagi usullar.',
    body: uzBody(),
    keyTakeaways: [
      'Yelka va sondagi g‘adir-budur do‘mboqchalar — ko‘pincha xavfsiz follikulyar keratoz',
      'Irsiy holat, quruq terida va qishda kuchayadi, yuqumli emas',
      'Qattiq skrab va siqish holatni yomonlashtiradi',
      'Mochevina, sut yoki salitsil kislotali kremlar 4–8 haftada terini silliqlaydi',
      'Parvarish muntazam bo‘lishi kerak, aks holda do‘mboqchalar qaytadi',
    ],
    tags: ['Follikulyar keratoz', 'Tovuq terisi', 'Quruq teri', 'Qishki parvarish', 'Dermatolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      '2 oy parvarishdan keyin yaxshilanmasa',
      'Do‘mboqchalar qizarib, og‘rib yoki yiringlasa',
      'Kuchli qichishish yoki keng quruqlik bo‘lsa',
      'Bolada yuzda qizarish va do‘mboqchalar bo‘lsa',
    ],
    faq: [
      {
        question: 'Follikulyar keratoz o‘tib ketadimi?',
        answer:
          'Ko‘pchilikda yosh bilan, ayniqsa 20–30 yoshdan keyin sezilarli yengillashadi. Butunlay davolab bo‘lmaydi, lekin muntazam parvarish terini silliq saqlaydi.',
      },
      {
        question: 'Skrab ishlatish mumkinmi?',
        answer:
          'Qattiq skrab va mochalka terini ta’sirlab, qizarishni kuchaytiradi. Mexanik ishqalash o‘rniga mochevina yoki kislotali kremlar tiqinlarni yumshoqroq va samaraliroq eritadi.',
      },
      {
        question: 'Bolaga qanday krem surtish mumkin?',
        answer:
          'Bolalarga odatda yumshoq namlantiruvchi va past konsentratsiyali mochevinali kremlar mos keladi. Kislotali va retseptli vositalarni faqat shifokor tavsiyasi bilan ishlating.',
      },
    ],
  },
  ru: {
    summary:
      'Фолликулярный кератоз («гусиная кожа»): что за шершавые бугорки на плечах и бёдрах, почему усиливается зимой, чем отличается от фолликулита и акне, уход с мочевиной и кислотами и методы в клинике.',
    body: ruBody(),
    keyTakeaways: [
      'Шершавые бугорки на плечах и бёдрах — чаще безобидный фолликулярный кератоз',
      'Наследственное состояние, усиливается на сухой коже и зимой, не заразно',
      'Жёсткий скраб и выдавливание ухудшают состояние',
      'Кремы с мочевиной, молочной или салициловой кислотой разглаживают кожу за 4–8 недель',
      'Уход должен быть регулярным, иначе бугорки возвращаются',
    ],
    tags: ['Фолликулярный кератоз', 'Гусиная кожа', 'Сухая кожа', 'Зимний уход', 'Дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Нет улучшения после 2 месяцев ухода',
      'Бугорки покраснели, болят или гноятся',
      'Сильный зуд или распространённая сухость',
      'У ребёнка покраснение и бугорки на лице',
    ],
    faq: [
      {
        question: 'Проходит ли фолликулярный кератоз?',
        answer:
          'У большинства с возрастом, особенно после 20–30 лет, он заметно смягчается. Вылечить полностью нельзя, но регулярный уход сохраняет кожу гладкой.',
      },
      {
        question: 'Можно ли пользоваться скрабом?',
        answer:
          'Жёсткий скраб и мочалка раздражают кожу и усиливают покраснение. Вместо механического трения кремы с мочевиной или кислотами мягче и эффективнее растворяют пробки.',
      },
      {
        question: 'Каким кремом мазать ребёнка?',
        answer:
          'Детям обычно подходят мягкие увлажняющие кремы и кремы с невысокой концентрацией мочевины. Средства с кислотами и рецептурные препараты используйте только по совету врача.',
      },
    ],
  },
  en: {
    summary:
      'Keratosis pilaris (“chicken skin”): what the rough bumps on the arms and thighs are, why they flare in winter, how they differ from folliculitis and acne, a routine with urea and acids, and clinic options.',
    body: enBody(),
    keyTakeaways: [
      'Rough bumps on the arms and thighs are usually harmless keratosis pilaris',
      'It is inherited, worse with dry skin and in winter, and not contagious',
      'Harsh scrubs and picking make it worse',
      'Urea, lactic or salicylic acid creams smooth the skin in 4–8 weeks',
      'Care must be regular, or the bumps come back',
    ],
    tags: ['Keratosis pilaris', 'Chicken skin', 'Dry skin', 'Winter skin care', 'Dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'No improvement after 2 months of care',
      'Bumps become red, painful or fill with pus',
      'Strong itching or widespread dryness',
      'A child has redness and bumps on the face',
    ],
    faq: [
      {
        question: 'Does keratosis pilaris go away?',
        answer:
          'In most people it eases markedly with age, especially after 20–30. It cannot be cured completely, but regular care keeps the skin smooth.',
      },
      {
        question: 'Can I use a scrub?',
        answer:
          'Harsh scrubs and loofahs irritate the skin and increase redness. Instead of rubbing, urea or acid creams dissolve the plugs more gently and effectively.',
      },
      {
        question: 'What cream can I use on my child?',
        answer:
          'Children usually do well with gentle moisturisers and low-strength urea creams. Use acid-based and prescription products only on a doctor’s advice.',
      },
    ],
  },
};

export const KERATOSIS_PILARIS_ARTICLE: Article = {
  id: 'art-keratoz-pilyaris',
  slug: 'keratoz-pilyaris',
  title: {
    uz: 'Follikulyar keratoz (“tovuq terisi”): sabablari va parvarish',
    ru: 'Фолликулярный кератоз («гусиная кожа»): причины и уход',
    en: 'Keratosis Pilaris (“Chicken Skin”): Causes and Care',
  },
  summary: {
    uz: KERATOSIS_PILARIS_ARTICLE_CATALOG.uz.summary,
    ru: KERATOSIS_PILARIS_ARTICLE_CATALOG.ru.summary,
    en: KERATOSIS_PILARIS_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: KERATOSIS_PILARIS_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: KERATOSIS_PILARIS_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: KERATOSIS_PILARIS_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Karimova Iroda',
    ru: 'Каримова Ирода',
    en: 'Iroda Karimova',
  },
  date: '2026-12-18',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
