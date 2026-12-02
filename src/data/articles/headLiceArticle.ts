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
 * Head lice in children: not a sign of poor hygiene, spread by head-to-head contact, itch and
 * nits behind the ears/nape, nits vs dandruff, treatment with a pharmacy pediculicide (dimeticone
 * or permethrin — product and age limits per the leaflet/doctor) plus wet combing, the second
 * treatment after 7–10 days, checking the whole family, what does not work or is dangerous
 * (kerosene, vinegar, dog shampoos, shaving), and when a dermatologist is needed (scratched skin
 * infected, under 2 years, pregnancy, treatment failure, eyelashes).
 */

const COVER = {
  uz: '/articles/bosh-biti-cover-uz.jpg',
  ru: '/articles/bosh-biti-cover-ru.jpg',
  en: '/articles/bosh-biti-cover-en.jpg',
};

function uzBody(): string {
  return `Bola boshini tez-tez qashlay boshladi, ayniqsa quloq orqasi va ensasini — ota-onalar ko‘pincha avval qazg‘oq yoki allergiya deb o‘ylashadi. Ba’zan sabab **bosh biti** (pedikulyoz) bo‘ladi. Bu uyalish kerak bo‘lgan narsa emas: bit toza sochni ham “tanlaydi”, u bog‘cha va maktabda boshdan-boshga o‘tadi. Muhimi — to‘g‘ri va oxirigacha davolash.

## Qanday yuqadi?

- asosan **bosh bilan bosh tegishi** orqali — o‘yin, quchoqlashish, birga selfi;
- kamroq — umumiy taroq, shapka, sharf, yostiq orqali;
- bit sakramaydi va uchmaydi, uy hayvonlaridan yuqmaydi.

## Belgilari

- **qichishish**, ayniqsa quloq orqasi va ensada; birinchi marta yuqqanda u 4–6 hafta keyin boshlanishi mumkin;
- sochda, ildizga yaqin joyda **sirka** (bit tuxumlari) — 1 mm atrofidagi kulrang-oq yoki sarg‘ish tomchilar, sochga mahkam yopishgan;
- tirik bitlar — kunjut urug‘idek, tez qochadi, shuning uchun kam ko‘rinadi;
- qashlangan joylarda tirnalishlar, ba’zan yiringlash va bo‘yindagi limfa tugunlari kattalashishi.

**Sirka va qazg‘oq farqi:** qazg‘oq puflaganda yoki silkitganda tushib ketadi. Sirka esa sochga yopishgan, uni barmoq bilan soch bo‘ylab sidirib tushirish kerak bo‘ladi.

## Qanday tekshirish kerak?

Sochni namlab, konditsioner surting va **zich tishli maxsus taroq** bilan ildizdan uchigacha bo‘lak-bo‘lak tarang. Har tarashdan keyin taroqni oq salfetkaga arting. Tirik bit topilsa — bu tasdiq.

## Davolash

1. **Dorixonadagi bitga qarshi vosita** — dimetikon yoki permetrin asosidagilar keng ishlatiladi. Qaysi vosita va qaysi yoshdan mumkinligi yo‘riqnomada yozilgan; shubha bo‘lsa, shifokor yoki farmatsevt bilan maslahatlashing.
2. Vositani yo‘riqnomadagi vaqt davomida qoldiring, so‘ng yuving.
3. **Nam sochni zich taroq bilan** yaxshilab tarang — o‘lik bitlar va sirkalarni olib tashlash uchun.
4. **7–10 kundan keyin qayta ishlov bering** — birinchi safar tuxumlardan chiqqan yangi bitlarni yo‘qotish uchun. Bu qadamni o‘tkazib yuborish — davo “ishlamagan”ining eng ko‘p sababi.
5. Bir necha hafta davomida har 3–4 kunda nam sochni tarab tekshiring.

**Butun oilani tekshiring** va bit topilganlarni bir vaqtda davolang. Bog‘cha yoki maktabga xabar bering — bu boshqa bolalarni qayta yuqtirishning oldini oladi.

## Uyda nima qilish kerak?

- oxirgi 2 kunda ishlatilgan yostiq jildi, shapka, sharfni **60 °C da yuving** yoki 2 hafta yopiq paketda saqlang;
- taroq va soch to‘g‘nog‘ichlarini issiq suvda yuving;
- butun uyni dori sepib tozalash shart emas — bit odam boshidan tashqarida 1–2 kunda o‘ladi.

## Qilmang

- **kerosin, benzin, sirka, it shampuni**, hasharotlarga qarshi uy aerozollarini ishlatmang — kuyish, zaharlanish va yong‘in xavfi bor;
- bolaning sochini qirqish yoki qirib tashlash shart emas;
- vositani yo‘riqnomadan tez-tez yoki ko‘p ishlatmang — bosh terisi ta’sirlanadi.

## Qachon dermatologga?

- bola **2 yoshdan kichik** bo‘lsa, homiladorlik yoki emizish davrida;
- bosh terisida **yiringlash**, yaralar, isitma yoki kattalashgan limfa tugunlari bo‘lsa;
- ikki marta to‘g‘ri davolangandan keyin ham tirik bit topilsa;
- bit yoki sirka **kipriklarda** bo‘lsa;
- davodan keyin uzoq qichishish va toshma qolsa — bu boshqa sabab bo‘lishi mumkin.

Bosh terisi va bolalar teri muammolari haqida: [Bosh terisi qichishi](/uz/articles/art-bosh-terisi-qichishi), [Bolalarda bosh temiratkisi](/uz/articles/art-bolalarda-bosh-temiratkisi), [Qo‘tir](/uz/articles/art-qotir).

Bolalar dermatologi: [Farg‘onada](/uz/fargona/bolalar-dermatologi), [Qo‘qonda](/uz/qoqon/bolalar-dermatologi).

*Ushbu maqola umumiy ma’lumot uchun. Bolaga dori tanlashda yo‘riqnomaga amal qiling va shubha bo‘lsa shifokor bilan maslahatlashing.*`;
}

function ruBody(): string {
  return `Ребёнок стал часто чесать голову, особенно за ушами и на затылке — родители обычно сначала думают о перхоти или аллергии. Иногда причина — **головные вши** (педикулёз). Стыдиться тут нечего: вши «выбирают» и чистые волосы, они передаются от головы к голове в садике и школе. Главное — лечить правильно и до конца.

## Как передаётся?

- в основном при **соприкосновении головами** — игры, объятия, совместные селфи;
- реже — через общие расчёски, шапки, шарфы, подушки;
- вши не прыгают и не летают, от домашних животных не передаются.

## Признаки

- **зуд**, особенно за ушами и на затылке; при первом заражении он может начаться через 4–6 недель;
- в волосах у корней — **гниды** (яйца вшей): серо-белые или желтоватые капельки около 1 мм, плотно приклеенные к волосу;
- живые вши — размером с кунжутное семечко, быстро убегают, поэтому их видно редко;
- расчёсы на коже, иногда гнойнички и увеличенные лимфоузлы на шее.

**Гниды и перхоть:** перхоть сдувается или стряхивается. Гнида приклеена к волосу, её приходится стягивать пальцами вдоль волоса.

## Как проверить?

Смочите волосы, нанесите кондиционер и прочешите **специальным частым гребнем** по прядям от корней до кончиков. После каждого прохода вытирайте гребень о белую салфетку. Найденная живая вошь — подтверждение.

## Лечение

1. **Аптечное средство от вшей** — широко применяются средства на основе диметикона или перметрина. Какое средство и с какого возраста можно, указано в инструкции; при сомнении посоветуйтесь с врачом или фармацевтом.
2. Оставьте средство на время, указанное в инструкции, затем смойте.
3. **Тщательно вычешите влажные волосы частым гребнем**, чтобы убрать мёртвых вшей и гниды.
4. **Повторите обработку через 7–10 дней** — чтобы уничтожить вшей, вылупившихся из яиц после первой. Пропуск этого шага — самая частая причина того, что лечение «не сработало».
5. Несколько недель каждые 3–4 дня проверяйте влажные волосы гребнем.

**Проверьте всю семью** и лечите всех заражённых одновременно. Сообщите в садик или школу — это убережёт от повторного заражения.

## Что сделать дома?

- наволочки, шапки, шарфы, которыми пользовались последние 2 дня, **постирайте при 60 °C** или уберите на 2 недели в закрытый пакет;
- расчёски и заколки вымойте в горячей воде;
- обрабатывать весь дом средствами не нужно — вне головы человека вошь погибает за 1–2 дня.

## Не делайте

- **не используйте керосин, бензин, уксус, шампуни для собак**, бытовые аэрозоли от насекомых — риск ожога, отравления и пожара;
- стричь или брить ребёнка налысо не обязательно;
- не применяйте средство чаще или больше, чем написано в инструкции, — раздражается кожа головы.

## Когда к дерматологу?

- ребёнку **меньше 2 лет**, при беременности или кормлении грудью;
- на коже головы **гнойнички**, ранки, температура или увеличенные лимфоузлы;
- после двух правильных обработок всё ещё находите живых вшей;
- вши или гниды на **ресницах**;
- после лечения долго сохраняются зуд и сыпь — возможна другая причина.

О коже головы и детских кожных проблемах: [Зуд кожи головы](/ru/articles/art-bosh-terisi-qichishi), [Стригущий лишай у детей](/ru/articles/art-bolalarda-bosh-temiratkisi), [Чесотка](/ru/articles/art-qotir).

Детский дерматолог: [в Фергане](/ru/fargona/bolalar-dermatologi), [в Коканде](/ru/qoqon/bolalar-dermatologi).

*Статья носит информационный характер. Выбирая средство для ребёнка, следуйте инструкции, а при сомнении посоветуйтесь с врачом.*`;
}

function enBody(): string {
  return `A child keeps scratching their head, especially behind the ears and at the nape, and parents usually think of dandruff or allergy first. Sometimes the cause is **head lice** (pediculosis). There is nothing to be ashamed of: lice are happy on clean hair too, and they pass from head to head at nursery and school. What matters is treating them properly and finishing the job.

## How do lice spread?

- mostly through **head-to-head contact**: play, hugs, group selfies;
- less often through shared combs, hats, scarves and pillows;
- lice do not jump or fly and do not come from pets.

## Signs

- **itching**, especially behind the ears and at the nape; with a first infestation it can start 4–6 weeks later;
- **nits** (lice eggs) near the roots: grey-white or yellowish droplets about 1 mm long, firmly glued to the hair;
- live lice, the size of a sesame seed, which run away fast and so are rarely seen;
- scratch marks, sometimes pustules and swollen glands in the neck.

**Nits vs dandruff:** dandruff blows or shakes off. A nit is glued to the hair and has to be slid off along the hair shaft with your fingers.

## How to check

Wet the hair, apply conditioner and comb it section by section from roots to tips with a **fine-toothed lice comb**. Wipe the comb on a white tissue after each stroke. Finding a live louse confirms it.

## Treatment

1. **A pharmacy head-lice product**: products based on dimeticone or permethrin are widely used. The leaflet says which product can be used and from what age; if in doubt, ask a doctor or pharmacist.
2. Leave it on for the time stated in the leaflet, then wash it out.
3. **Comb the wet hair thoroughly with the fine-toothed comb** to remove dead lice and nits.
4. **Repeat the treatment after 7–10 days** to kill lice that hatched after the first one. Skipping this step is the most common reason treatment “did not work”.
5. For a few weeks, check the wet hair with the comb every 3–4 days.

**Check the whole family** and treat everyone who has lice at the same time. Let the nursery or school know; it prevents reinfection.

## What to do at home

- **wash at 60 °C** the pillowcases, hats and scarves used in the last 2 days, or seal them in a bag for 2 weeks;
- wash combs and hair clips in hot water;
- there is no need to treat the whole house: off the head, lice die within 1–2 days.

## Do not

- **use kerosene, petrol, vinegar, dog shampoo** or household insect sprays: they risk burns, poisoning and fire;
- cut or shave the child’s hair; it is not necessary;
- use the product more often or in larger amounts than the leaflet says: it irritates the scalp.

## When to see a dermatologist

- the child is **under 2**, or you are pregnant or breastfeeding;
- the scalp has **pustules**, sores, fever or swollen glands;
- live lice are still found after two correct treatments;
- lice or nits are on the **eyelashes**;
- itching and a rash persist long after treatment, which may have another cause.

Scalp and children’s skin problems: [Itchy scalp](/en/articles/art-bosh-terisi-qichishi), [Scalp ringworm in children](/en/articles/art-bolalarda-bosh-temiratkisi), [Scabies](/en/articles/art-qotir).

Paediatric dermatologist: [in Fergana](/en/fargona/bolalar-dermatologi), [in Kokand](/en/qoqon/bolalar-dermatologi).

*This article is for general information. When choosing a product for a child, follow the leaflet and ask a doctor if in doubt.*`;
}

export const HEAD_LICE_ARTICLE_CATALOG: LocalizedArticleCatalog = {
  uz: {
    summary:
      'Bolalarda bosh biti: qanday yuqadi, sirka va qazg‘oq farqi, nam sochni taroq bilan tekshirish, dorixona vositasi va 7–10 kundan keyin qayta ishlov, oilani tekshirish va xavfli xalq usullari.',
    body: uzBody(),
    keyTakeaways: [
      'Bit toza sochda ham bo‘ladi, asosan bosh bilan bosh tegishidan yuqadi',
      'Sirka sochga yopishgan, qazg‘oq esa silkitganda tushadi',
      'Dorixona vositasi + nam sochni zich taroq bilan tarash',
      '7–10 kundan keyin qayta ishlov berish shart',
      'Kerosin, sirka va it shampuni xavfli — ishlatmang',
    ],
    tags: ['Bosh biti', 'Pedikulyoz', 'Bolalar terisi', 'Sirka', 'Bolalar dermatologi', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Bola 2 yoshdan kichik bo‘lsa',
      'Bosh terisida yiringlash yoki isitma bo‘lsa',
      'Ikki marta davolangandan keyin ham bit topilsa',
      'Bit yoki sirka kipriklarda bo‘lsa',
    ],
    faq: [
      {
        question: 'Bit iflos sochdan bo‘ladimi?',
        answer:
          'Yo‘q. Bit gigiyena bilan bog‘liq emas, u toza sochda ham yashaydi. Asosan bog‘cha va maktabda bosh bilan bosh tegishidan yuqadi.',
      },
      {
        question: 'Nega davodan keyin bit yana paydo bo‘ldi?',
        answer:
          'Ko‘pincha ikkinchi ishlov o‘tkazilmagan: birinchi ishlovdan keyin tuxumlardan yangi bitlar chiqadi. 7–10 kundan keyin qayta ishlov va tarash shart. Oiladagi boshqa odamlardan qayta yuqishi ham mumkin.',
      },
      {
        question: 'Bolaning sochini qirqish kerakmi?',
        answer:
          'Shart emas. Dorixona vositasi va nam sochni zich taroq bilan muntazam tarash yetarli.',
      },
      {
        question: 'Butun uyni dezinfeksiya qilish kerakmi?',
        answer:
          'Yo‘q. Bit odam boshidan tashqarida 1–2 kunda o‘ladi. Oxirgi kunlarda ishlatilgan yostiq jildi, shapka va sharfni 60 °C da yuvish yetarli.',
      },
    ],
  },
  ru: {
    summary:
      'Вши у детей: как передаются, гниды и перхоть, проверка влажных волос гребнем, аптечное средство и повторная обработка через 7–10 дней, проверка семьи и опасные народные методы.',
    body: ruBody(),
    keyTakeaways: [
      'Вши бывают и на чистых волосах, передаются в основном при контакте головами',
      'Гнида приклеена к волосу, перхоть стряхивается',
      'Аптечное средство + вычёсывание влажных волос частым гребнем',
      'Повторная обработка через 7–10 дней обязательна',
      'Керосин, уксус и шампуни для собак опасны — не используйте',
    ],
    tags: ['Вши', 'Педикулёз', 'Кожа детей', 'Гниды', 'Детский дерматолог', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'Ребёнку меньше 2 лет',
      'На коже головы гнойнички или температура',
      'После двух обработок всё ещё есть вши',
      'Вши или гниды на ресницах',
    ],
    faq: [
      {
        question: 'Вши бывают от грязных волос?',
        answer:
          'Нет. Вши не связаны с гигиеной, они живут и на чистых волосах. Передаются в основном в садике и школе при соприкосновении головами.',
      },
      {
        question: 'Почему после лечения вши появились снова?',
        answer:
          'Чаще всего не сделали вторую обработку: после первой из яиц вылупляются новые вши. Повторная обработка и вычёсывание через 7–10 дней обязательны. Возможно и повторное заражение от членов семьи.',
      },
      {
        question: 'Нужно ли стричь ребёнка?',
        answer:
          'Не обязательно. Достаточно аптечного средства и регулярного вычёсывания влажных волос частым гребнем.',
      },
      {
        question: 'Нужно ли дезинфицировать весь дом?',
        answer:
          'Нет. Вне головы человека вошь погибает за 1–2 дня. Достаточно постирать при 60 °C наволочки, шапки и шарфы, которыми пользовались в последние дни.',
      },
    ],
  },
  en: {
    summary:
      'Head lice in children: how they spread, nits vs dandruff, wet combing to check, a pharmacy product with a second treatment after 7–10 days, checking the family and dangerous home remedies.',
    body: enBody(),
    keyTakeaways: [
      'Lice live on clean hair too and spread mostly by head-to-head contact',
      'Nits are glued to the hair; dandruff shakes off',
      'A pharmacy product plus fine-tooth combing of wet hair',
      'A second treatment after 7–10 days is essential',
      'Kerosene, vinegar and dog shampoo are dangerous: do not use them',
    ],
    tags: ['Head lice', 'Pediculosis', 'Children’s skin', 'Nits', 'Paediatric dermatologist', 'Radeski Skin Clinic'],
    whenToSeeDoctor: [
      'The child is under 2',
      'The scalp has pustules or there is a fever',
      'Lice remain after two treatments',
      'Lice or nits are on the eyelashes',
    ],
    faq: [
      {
        question: 'Do lice come from dirty hair?',
        answer:
          'No. Lice have nothing to do with hygiene and live on clean hair too. They spread mostly at nursery and school through head-to-head contact.',
      },
      {
        question: 'Why did lice come back after treatment?',
        answer:
          'Usually the second treatment was missed: new lice hatch from eggs after the first one. Repeat treatment and combing after 7–10 days are essential. Reinfection from family members is also possible.',
      },
      {
        question: 'Should I cut my child’s hair?',
        answer:
          'It is not necessary. A pharmacy product and regular combing of wet hair with a fine-toothed comb are enough.',
      },
      {
        question: 'Do I need to disinfect the whole house?',
        answer:
          'No. Off the head, lice die within 1–2 days. Washing pillowcases, hats and scarves used in the last few days at 60 °C is enough.',
      },
    ],
  },
};

export const HEAD_LICE_ARTICLE: Article = {
  id: 'art-bosh-biti',
  slug: 'bosh-biti',
  title: {
    uz: 'Bolalarda bosh biti: belgilari, davolash va qayta yuqmasligi uchun',
    ru: 'Вши у ребёнка: признаки, лечение и как не заразиться снова',
    en: 'Head Lice in Children: Signs, Treatment and Preventing Reinfection',
  },
  summary: {
    uz: HEAD_LICE_ARTICLE_CATALOG.uz.summary,
    ru: HEAD_LICE_ARTICLE_CATALOG.ru.summary,
    en: HEAD_LICE_ARTICLE_CATALOG.en.summary,
  },
  content: {
    uz: HEAD_LICE_ARTICLE_CATALOG.uz.body.slice(0, 500),
    ru: HEAD_LICE_ARTICLE_CATALOG.ru.body.slice(0, 500),
    en: HEAD_LICE_ARTICLE_CATALOG.en.body.slice(0, 500),
  },
  author: {
    uz: 'Mangasaryan Lorena Georgievna',
    ru: 'Мангасарян Лорена Георгиевна',
    en: 'Dr. Lorena Georgievna Mangasaryan',
  },
  date: '2027-01-01',
  image: COVER.uz,
  images: COVER,
  views: 0,
};
