import type { Doctor } from '../types';
import { doctorRouteKey } from '../utils/doctorSlug';

/**
 * Doctors added in code, not (yet) entered in the admin panel. They join the CMS list
 * everywhere it is used (site, prerender, sitemap, menu). Once the same doctor is entered in
 * the CMS, that record wins and the entry here is ignored.
 * Long profile texts live in data/doctors/*, branches in data/doctorBranches.ts.
 */
const ADDED_DOCTORS: Doctor[] = [
  {
    id: 'ramazonov-bekzod',
    name: {
      uz: 'Ramazonov Bekzod Nuralievich',
      ru: 'Рамазонов Бекзод Нуралиевич',
      en: 'Dr. Bekzod Nuralievich Ramazonov',
    },
    role: {
      uz: 'Dermatovenerolog, Trixolog, Dermatoonkolog',
      ru: 'Дерматовенеролог, Трихолог, Дерматоонколог',
      en: 'Dermatovenerologist, Trichologist, Dermato-oncologist',
    },
    bio: {
      uz: "Teri, soch va tirnoq kasalliklarini tashxislash va davolash, teri o'smalarini erta aniqlash hamda jarrohlik yo'li bilan olib tashlashga ixtisoslashgan. 5 yillik amaliy tajribaga ega.",
      ru: 'Специализируется на диагностике и лечении заболеваний кожи, волос и ногтей, раннем выявлении новообразований кожи и их хирургическом удалении. Практический опыт — 5 лет.',
      en: 'Specializes in the diagnosis and treatment of skin, hair and nail conditions, early detection of skin tumours and their surgical removal. 5 years of practical experience.',
    },
    experience: { uz: '5', ru: '5', en: '5' },
    education: {
      uz: "Radeski Skin Clinic, Farg'ona",
      ru: 'Radeski Skin Clinic, Фергана',
      en: 'Radeski Skin Clinic, Fergana',
    },
    photo: '/team/ramazonov-bekzod.jpg',
    sortOrder: 16,
    isFeatured: false,
  },
];

/** "ramazonov-bekzod": surname and first name, so a CMS entry without the patronymic matches too. */
function surnameAndName(doctor: Doctor): string {
  return doctorRouteKey(doctor).split('-').slice(0, 2).join('-');
}

export function withAddedDoctors(doctors: Doctor[]): Doctor[] {
  const present = new Set(doctors.map(surnameAndName));
  return [...doctors, ...ADDED_DOCTORS.filter((doctor) => !present.has(surnameAndName(doctor)))];
}
