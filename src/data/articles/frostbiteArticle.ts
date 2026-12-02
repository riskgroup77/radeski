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
 * Cold injury in winter: frostbite (frostnip → superficial → deep) and chilblains (pernio), the
 * difference from cold urticaria (separate article), first aid that is actually safe (slow warm
 * water 37–39 °C, no rubbing with snow, no fire/hot water bottle, no alcohol), when it is an
 * emergency, and why chilblains that keep coming back are worth a dermatologist visit (lupus,
 * circulation). No claims beyond general guidance.
 */

const COVER = {
  uz: '/articles/sovuq-urishi-cover-uz.jpg',
  ru: '/articles/sovuq-urishi-cover-ru.jpg',
  en: '/articles/sovuq-urishi-cover-en.jpg',
};

function uzBody(): string {
  return `Qishda sovuq teriga ikki xil zarar yetkazishi mumkin. Birinchisi — **sovuq urishi** (muzlash): qattiq sovuqda to‘qima muzlaydi. Ikkinchisi — **pernioz**: nolga yaqin, nam va shamolli havoda barmoqlar qizarib, shishib, qichiy boshlaydi. Ikkalasi ham Farg‘ona vodiysida qish oylarida uchraydi — ayniqsa uzoq tashqarida ishlaydiganlarda, bolalarda va qon aylanishi sust odamlarda.

## Sovuq urishi qanday bo‘ladi?

Ko‘pincha barmoqlar, oyoq barmoqlari, quloq, burun va yonoq zararlanadi.

| Daraja | Belgilari |
|---|---|
| Yengil (sovuq tishlashi) | Teri oqaradi, uvishadi, isitilgach qizaradi va achishadi; iz qolmaydi |
| Yuzaki | Teri qattiqlashadi, isitilgandan keyin 1–2 kun ichida shaffof suyuqlikli pufaklar chiqadi |
| Chuqur | Teri ko‘kimtir-kulrang yoki qora, sezgi yo‘q, pufaklar qonli; to‘qima nobud bo‘lishi mumkin |

**Muhim:** muzlagan teri og‘rimaydi, shuning uchun odam zararni kech sezadi. Isitilgandan keyingina og‘riq va shish paydo bo‘ladi.

## Birinchi yordam: nima qilish va nima qilmaslik

**Qiling:**

- issiq xonaga kiring, ho‘l kiyim, poyabzal, uzuklarni yeching;
- zararlangan joyni **iliq suvga (37–39 °C)** 15–30 daqiqa soling — suv qo‘lga yoqimli iliq bo‘lsin, issiq emas;
- isitilgach quruq, toza bint bilan yoping, barmoqlar orasiga ham bint qo‘ying;
- issiq choy iching.

**Qilmang:**

- **qor bilan ishqalamang** — teri shikastlanadi va infeksiya kiradi;
- olov, pech, isitgich yoki issiq grelka bilan isitmang — sezgisi yo‘q teri osongina kuyadi;
- pufaklarni yormang;
- spirtli ichimlik ichmang — u issiqlik yo‘qotishni kuchaytiradi;
- agar yana muzlash xavfi bo‘lsa (masalan, yo‘lda), isitishni boshlamang: qayta muzlash zararni og‘irlashtiradi.

## Qachon zudlik bilan shifokorga?

- pufaklar chiqsa, ayniqsa qonli bo‘lsa;
- teri isitilgandan keyin ham oq, ko‘kimtir yoki qora bo‘lib qolsa, sezgi qaytmasa;
- yuz, quloq yoki katta maydon zararlangan bo‘lsa;
- odam titrayotgan, holsiz, chalkash gapiryapti — bu **gipotermiya**, tez yordam chaqiring (103).

Chuqur sovuq urishi jarrohlik bo‘limida davolanadi. Yuzaki zararlanishdan keyingi teri parvarishi, pufaklar o‘rnidagi qizarish va pigment o‘zgarishlarini dermatolog kuzatishi mumkin.

## Pernioz: barmoqlar nega qizarib qichiydi?

Pernioz muzlash emas. Nam sovuqda mayda qon tomirlari torayib, keyin isiganda yallig‘lanadi. Natijada:

- barmoqlarda **qizil-ko‘kimtir shish**, ba’zan dog‘lar;
- **qichishish va achishish**, ayniqsa xonaga kirgandan keyin;
- og‘ir holatlarda pufak yoki yara.

Bu odatda 1–3 haftada o‘tadi, lekin har qishda qaytishi mumkin. Ko‘pincha yosh ayollarda, ozg‘in odamlarda va oyoq-qo‘li doim sovuq bo‘ladiganlarda uchraydi.

**Pernioz va sovuq allergiyasi farqi:** sovuq allergiyasida sovuqdan keyin bir necha daqiqada eshakemiga o‘xshash qavarchiqlar chiqadi va bir necha soatda yo‘qoladi. Batafsil: [Sovuq allergiyasi](/uz/articles/art-sovuq-allergiyasi).

## Pernioz bo‘lsa nima qilish kerak?

- qo‘l va oyoqni **quruq va iliq** saqlang: qo‘lqop, jun paypoq, suv o‘tkazmaydigan poyabzal;
- sovuqdan keyin to‘satdan issiq suvga solmang, sekin isiting;
- chekmang — tomirlarni toraytiradi;
- yaralar bo‘lsa, o‘zingiz davolamang.

**Dermatologga boring**, agar pernioz har qishda qaytsa, qishdan keyin ham o‘tmasa, yara chiqsa yoki bo‘g‘imlar og‘rig‘i, toshma, holsizlik ham bo‘lsa. Bunday hollarda ba’zan qizil yuguruk (lyupus) yoki qon aylanishi kasalliklarini istisno qilish kerak bo‘ladi. Shifokor tomirlarni kengaytiruvchi dori yoki mahalliy davo belgilashi mumkin.

Qishki teri parvarishi haqida: [Qishda teri parvarishi](/uz/articles/art-qishda-teri-parvarishi), [Qishda qo‘l terisi yorilishi](/uz/articles/art-qol-terisi-yorilishi).

Dermatolog qabuli: [Dermatolog Farg‘onada](/uz/fargona/dermatolog), [Dermatolog Qo‘qonda](/uz/qoqon/dermatolog).

*Ushbu maqola umumiy ma’lumot uchun. Chuqur sovuq urishi va gipotermiya — shoshilinch holat, tez yordam chaqiring (103).*`;
}

function ruBody(): string {
  return `Зимой холод может повредить кожу двумя способами. Первый — **отморожение**: на сильном морозе ткани замерзают. Второй — **ознобление (пернио)**: в сырую ветреную погоду около нуля пальцы краснеют, отекают и зудят. Оба состояния встречаются зимой в Ферганской долине — особенно у тех, кто подолгу работает на улице, у детей и у людей со слабым кровообращением.

## Как выглядит отморожение?

Чаще страдают пальцы рук и ног, уши, нос и щёки.

| Степень | Признаки |
|---|---|
| Лёгкая (поверхностное охлаждение) | Кожа бледнеет и немеет, после согревания краснеет и жжёт; следов не остаётся |
| Поверхностная | Кожа уплотнена, через 1–2 дня после согревания появляются пузыри с прозрачной жидкостью |
| Глубокая | Кожа синюшно-серая или чёрная, чувствительности нет, пузыри с кровью; ткани могут погибнуть |

**Важно:** замёрзшая кожа не болит, поэтому человек замечает повреждение поздно. Боль и отёк появляются только после согревания.

## Первая помощь: что делать и чего не делать

**Делайте:**

- зайдите в тёплое помещение, снимите мокрую одежду, обувь, кольца;
- погрузите поражённое место в **тёплую воду (37–39 °C)** на 15–30 минут — вода должна быть приятно тёплой для руки, не горячей;
- после согревания закройте сухой чистой повязкой, проложите бинт между пальцами;
- выпейте горячий чай.

**Не делайте:**

- **не растирайте снегом** — кожа травмируется, попадает инфекция;
- не грейте у огня, печки, обогревателя или горячей грелкой — нечувствительная кожа легко получает ожог;
- не вскрывайте пузыри;
- не пейте алкоголь — он усиливает потерю тепла;
- если есть риск снова замёрзнуть (например, в дороге), не начинайте согревать: повторное замерзание утяжеляет повреждение.

## Когда срочно к врачу?

- появились пузыри, особенно с кровью;
- после согревания кожа остаётся белой, синюшной или чёрной, чувствительность не вернулась;
- поражены лицо, уши или большая площадь;
- человек дрожит, вялый, говорит бессвязно — это **переохлаждение**, вызывайте скорую (103).

Глубокое отморожение лечат в хирургическом отделении. Уход за кожей после поверхностного поражения, покраснение и изменения пигмента на месте пузырей может наблюдать дерматолог.

## Ознобление: почему пальцы краснеют и зудят?

Ознобление — не замерзание. В сыром холоде мелкие сосуды сужаются, а при согревании воспаляются. В результате:

- на пальцах **красно-синюшный отёк**, иногда пятна;
- **зуд и жжение**, особенно после того, как зашли в тепло;
- в тяжёлых случаях — пузыри или язвочки.

Обычно это проходит за 1–3 недели, но может возвращаться каждую зиму. Чаще бывает у молодых женщин, худощавых людей и у тех, у кого руки и ноги всегда холодные.

**Ознобление и аллергия на холод — не одно и то же:** при холодовой крапивнице через несколько минут после холода появляются волдыри, как при крапивнице, и исчезают за несколько часов. Подробнее: [Аллергия на холод](/ru/articles/art-sovuq-allergiyasi).

## Что делать при озноблении?

- держите руки и ноги **сухими и в тепле**: перчатки, шерстяные носки, непромокаемая обувь;
- после холода не опускайте руки резко в горячую воду, согревайтесь постепенно;
- не курите — курение сужает сосуды;
- при язвочках не лечитесь самостоятельно.

**Обратитесь к дерматологу**, если ознобление повторяется каждую зиму, не проходит после зимы, появляются язвы, или есть боли в суставах, сыпь, слабость. Иногда нужно исключить красную волчанку или болезни кровообращения. Врач может назначить сосудорасширяющие препараты или местное лечение.

Об уходе за кожей зимой: [Уход за кожей зимой](/ru/articles/art-qishda-teri-parvarishi), [Трещины на руках зимой](/ru/articles/art-qol-terisi-yorilishi).

Приём дерматолога: [Дерматолог в Фергане](/ru/fargona/dermatolog), [Дерматолог в Коканде](/ru/qoqon/dermatolog).

*Статья носит информационный характер. Глубокое отморожение и переохлаждение — неотложные состояния, вызывайте скорую (103).*`;
}

function enBody(): string {
  return `In winter, cold can damage the skin in two ways. The first is **frostbite**: in hard frost the tissue freezes. The second is **chilblains (pernio)**: in damp, windy weather around zero, fingers turn red, swell and itch. Both are seen in the Fergana Valley in winter, especially in people who work outdoors for long hours, in children and in people with poor circulation.

## What does frostbite look like?

Fingers, toes, ears, nose and cheeks are affected most often.

| Degree | Signs |
|---|---|
| Mild (frostnip) | Skin turns pale and numb, then red and stinging after rewarming; no lasting marks |
| Superficial | Skin feels hard; 1–2 days after rewarming, blisters with clear fluid appear |
| Deep | Skin is bluish-grey or black with no feeling, blisters contain blood; tissue may die |

**Important:** frozen skin does not hurt, so people notice the damage late. Pain and swelling come only after rewarming.

## First aid: what to do and what not to do

**Do:**

- get into a warm room and remove wet clothes, shoes and rings;
- put the affected area in **warm water (37–39 °C)** for 15–30 minutes; it should feel pleasantly warm to the hand, not hot;
- after rewarming, cover with a dry, clean dressing and put gauze between the fingers;
- drink something hot.

**Do not:**

- **rub with snow**: it injures the skin and lets infection in;
- warm the area by a fire, stove, heater or hot-water bottle: numb skin burns easily;
- pop the blisters;
- drink alcohol: it increases heat loss;
- start rewarming if there is a risk of freezing again (for example, on the road): refreezing makes the damage worse.

## When to see a doctor urgently

- blisters appear, especially blood-filled ones;
- after rewarming the skin stays white, bluish or black and feeling does not return;
- the face, ears or a large area is affected;
- the person is shivering, drowsy or confused: this is **hypothermia**, call an ambulance (103).

Deep frostbite is treated in a surgical unit. A dermatologist can follow up skin care after superficial injury and redness or pigment changes where blisters were.

## Chilblains: why do fingers go red and itchy?

Chilblains are not freezing. In damp cold, small blood vessels narrow and then become inflamed when warmed up. The result:

- **red-purple swelling** on the fingers, sometimes with spots;
- **itching and burning**, especially after coming indoors;
- in severe cases, blisters or small sores.

They usually clear in 1–3 weeks but can come back every winter. They are more common in young women, slim people and people whose hands and feet are always cold.

**Chilblains are not cold allergy:** with cold urticaria, hive-like welts appear within minutes of cold exposure and fade within hours. More: [Cold allergy](/en/articles/art-sovuq-allergiyasi).

## What to do about chilblains

- keep hands and feet **dry and warm**: gloves, wool socks, waterproof shoes;
- after the cold, do not plunge your hands into hot water; warm up gradually;
- do not smoke: smoking narrows blood vessels;
- if sores appear, do not treat them yourself.

**See a dermatologist** if chilblains come back every winter, do not clear after winter, form sores, or come with joint pain, a rash or weakness. Sometimes lupus or a circulation disorder needs to be ruled out. The doctor may prescribe medicine that widens blood vessels or a topical treatment.

Winter skin care: [Winter skin care](/en/articles/art-qishda-teri-parvarishi), [Cracked hands in winter](/en/articles/art-qol-terisi-yorilishi).

Book a dermatologist: [Dermatologist in Fergana](/en/fargona/dermatolog), [Dermatologist in Kokand](/en/qoqon/dermatolog).

*This article is for general information. Deep frostbite and hypothermia are emergencies: call an ambulance (103).*`;
}

export const FROSTBITE_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Sovuq urishi va pernioz: darajalari va belgilari, to‘g‘ri birinchi yordam (iliq suv, qor bilan ishqalamaslik), qachon zudlik bilan shifokorga borish va qishda qaytadigan qizargan barmoqlar.',
    body: uzBody(),
    keyTakeaways: [
      'Muzlagan teri og‘rimaydi — zarar isitilgandan keyin bilinadi',
      'Iliq suvda (37–39 °C) isiting, qor bilan ishqalamang',
      'Olov, isitgich yoki issiq grelka bilan isitish teri kuyishiga olib keladi',
      'Pufak, qora teri yoki sezgi qaytmasa — shoshilinch yordam',
      'Har qishda qaytadigan pernioz dermatolog ko‘rigini talab qiladi',
    ],
    tags: ['Sovuq urishi', 'Pernioz', 'Qishda teri', 'Birinchi yordam', 'Dermatolog', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Isitilgandan keyin pufaklar chiqsa',
      'Teri oq, ko‘kimtir yoki qora bo‘lib qolsa, sezgi qaytmasa',
      'Barmoqlardagi qizarish va shish har qishda qaytsa',
      'Qizarish bilan birga yara, bo‘g‘im og‘rig‘i yoki toshma bo‘lsa',
    ],
    faq: [
      {
        question: 'Sovuq urgan qo‘lni qor bilan ishqalash mumkinmi?',
        answer:
          'Yo‘q. Qor terini shikastlaydi va infeksiya kirishiga yo‘l ochadi. Zararlangan joyni 37–39 °C li iliq suvda 15–30 daqiqa isiting.',
      },
      {
        question: 'Sovuq urishidan keyin pufak chiqdi, nima qilish kerak?',
        answer:
          'Pufaklarni yormang, quruq toza bint bilan yoping va shifokorga boring. Pufak — yuzaki yoki chuqur sovuq urishi belgisi, uni shifokor baholashi kerak.',
      },
      {
        question: 'Har qishda barmoqlarim qizarib qichiydi, bu nima?',
        answer:
          'Ko‘pincha bu pernioz — nam sovuqda mayda tomirlarning yallig‘lanishi. Qo‘l-oyoqni quruq va iliq saqlash yordam beradi. Har yili qaytsa yoki yara chiqsa, dermatologga ko‘rinish kerak.',
      },
      {
        question: 'Pernioz va sovuq allergiyasi bir xilmi?',
        answer:
          'Yo‘q. Sovuq allergiyasida sovuqdan keyin bir necha daqiqada qavarchiqlar chiqib, bir necha soatda yo‘qoladi. Pernioz esa qizil-ko‘kimtir shish bo‘lib, 1–3 hafta davom etadi.',
      },
    ],
  },
  ru: {
    summary:
      'Отморожение и ознобление: степени и признаки, правильная первая помощь (тёплая вода, не растирать снегом), когда срочно к врачу и почему пальцы краснеют и зудят каждую зиму.',
    body: ruBody(),
    keyTakeaways: [
      'Замёрзшая кожа не болит — повреждение видно только после согревания',
      'Согревайте в тёплой воде (37–39 °C), не растирайте снегом',
      'Огонь, обогреватель или горячая грелка приводят к ожогу',
      'Пузыри, чёрная кожа или потеря чувствительности — неотложная помощь',
      'Ознобление, повторяющееся каждую зиму, требует осмотра дерматолога',
    ],
    tags: ['Отморожение', 'Ознобление', 'Кожа зимой', 'Первая помощь', 'Дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'После согревания появились пузыри',
      'Кожа осталась белой, синюшной или чёрной, нет чувствительности',
      'Покраснение и отёк пальцев возвращаются каждую зиму',
      'Есть язвочки, боли в суставах или сыпь',
    ],
    faq: [
      {
        question: 'Можно ли растирать отмороженную руку снегом?',
        answer:
          'Нет. Снег травмирует кожу и открывает путь инфекции. Согревайте поражённое место в тёплой воде 37–39 °C 15–30 минут.',
      },
      {
        question: 'После отморожения появились пузыри — что делать?',
        answer:
          'Не вскрывайте их, закройте сухой чистой повязкой и обратитесь к врачу. Пузыри — признак поверхностного или глубокого отморожения, их должен оценить врач.',
      },
      {
        question: 'Каждую зиму пальцы краснеют и зудят — что это?',
        answer:
          'Чаще всего это ознобление — воспаление мелких сосудов в сыром холоде. Помогает держать руки и ноги сухими и в тепле. Если повторяется каждый год или появляются язвочки, покажитесь дерматологу.',
      },
      {
        question: 'Ознобление и аллергия на холод — одно и то же?',
        answer:
          'Нет. При аллергии на холод волдыри появляются через несколько минут и исчезают за несколько часов. Ознобление — красно-синюшный отёк, который держится 1–3 недели.',
      },
    ],
  },
  en: {
    summary:
      'Frostbite and chilblains: degrees and signs, safe first aid (warm water, no rubbing with snow), when to see a doctor urgently and why fingers go red and itchy every winter.',
    body: enBody(),
    keyTakeaways: [
      'Frozen skin does not hurt: the damage shows only after rewarming',
      'Rewarm in warm water (37–39 °C); never rub with snow',
      'A fire, heater or hot-water bottle can burn numb skin',
      'Blisters, black skin or no feeling need urgent care',
      'Chilblains that return every winter deserve a dermatologist visit',
    ],
    tags: ['Frostbite', 'Chilblains', 'Winter skin', 'First aid', 'Dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Blisters appear after rewarming',
      'Skin stays white, bluish or black with no feeling',
      'Red, swollen fingers come back every winter',
      'There are sores, joint pain or a rash',
    ],
    faq: [
      {
        question: 'Can I rub a frostbitten hand with snow?',
        answer:
          'No. Snow injures the skin and lets infection in. Rewarm the area in 37–39 °C water for 15–30 minutes.',
      },
      {
        question: 'Blisters appeared after frostbite. What should I do?',
        answer:
          'Do not pop them; cover with a dry, clean dressing and see a doctor. Blisters mean superficial or deep frostbite, which a doctor needs to assess.',
      },
      {
        question: 'My fingers go red and itchy every winter. What is it?',
        answer:
          'Most often chilblains, inflammation of small blood vessels in damp cold. Keeping hands and feet dry and warm helps. If it returns every year or sores appear, see a dermatologist.',
      },
      {
        question: 'Are chilblains the same as cold allergy?',
        answer:
          'No. With cold allergy, welts appear within minutes and fade within hours. Chilblains are red-purple swelling that lasts 1–3 weeks.',
      },
    ],
  },
};

export const FROSTBITE_ARTICLE: Article = {
  id: 'art-sovuq-urishi',
  slug: 'sovuq-urishi',
  title: {
    uz: 'Sovuq urishi va pernioz: birinchi yordam va qachon shifokorga',
    ru: 'Отморожение и ознобление: первая помощь и когда к врачу',
    en: 'Frostbite and Chilblains: First Aid and When to See a Doctor',
  },
  summary: {
    uz: FROSTBITE_ARTICLE_CATALOG.uz.summary,
    ru: FROSTBITE_ARTICLE_CATALOG.ru.summary,
    en: FROSTBITE_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: FROSTBITE_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: FROSTBITE_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: FROSTBITE_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Baxriddinov Zuxriddin Muxiddinovich',
    ru: 'Бахриддинов Зухриддин Мухиддинович',
    en: 'Zuxriddin Muxiddinovich Baxriddinov',
  },
  date: '2026-12-26',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
