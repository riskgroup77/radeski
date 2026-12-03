import type { Doctor, Locale } from '../types';

type L = Record<Locale, string>;

export type DoctorNavGroup = {
  id: string;
  label: L;
  doctors: Doctor[];
};

/**
 * Specialties of the header "Doctors" menu. A doctor goes into every specialty their role
 * (the CMS "role" field, all three languages) mentions, so a new doctor or a changed role
 * shows up in the menu without code changes. Groups with no doctor are left out.
 */
const SPECIALTIES: { id: string; label: L; match: RegExp }[] = [
  {
    id: 'dermatologiya',
    label: { uz: 'Dermatologiya', ru: 'Дерматология', en: 'Dermatology' },
    // Not "onkodermatolog" / "oncodermatologist": those go to dermato-oncology only.
    match: /(^|[^a-zа-яё])(dermatolog|dermatovenerolog|дерматолог|дерматовенеролог)/,
  },
  {
    id: 'dermatoonkologiya',
    label: { uz: 'Dermatoonkologiya', ru: 'Дерматоонкология', en: 'Dermato-oncology' },
    match: /onkolog|oncolog|онколог|onkoderm|oncoderm|онкодерм/,
  },
  {
    id: 'dermatoxirurgiya',
    label: { uz: 'Dermatoxirurgiya', ru: 'Дерматохирургия', en: 'Dermatologic surgery' },
    match: /xirurg|хирург|surg/,
  },
  {
    id: 'kosmetologiya',
    label: { uz: 'Kosmetologiya', ru: 'Косметология', en: 'Cosmetology' },
    match: /kosmetolog|cosmetolog|косметолог/,
  },
  {
    id: 'trixologiya',
    label: { uz: 'Trixologiya', ru: 'Трихология', en: 'Trichology' },
    match: /trixolog|tricholog|трихолог/,
  },
  {
    id: 'podologiya',
    label: { uz: 'Podologiya', ru: 'Подология', en: 'Podiatry' },
    match: /podolog|podiatr|подолог/,
  },
];

function roleText(doctor: Doctor): string {
  return [doctor.role?.uz, doctor.role?.ru, doctor.role?.en].filter(Boolean).join(' | ').toLowerCase();
}

export function buildDoctorNavGroups(doctors: Doctor[]): DoctorNavGroup[] {
  return SPECIALTIES.map((specialty) => ({
    id: specialty.id,
    label: specialty.label,
    doctors: doctors.filter((doctor) => specialty.match.test(roleText(doctor))),
  })).filter((group) => group.doctors.length > 0);
}

/**
 * First name and surname for the menu, without patronymic. Uzbek and Russian names are
 * stored "Surname Name Patronymic"; English ones "Dr. Name Patronymic Surname".
 */
export function doctorNavName(doctor: Doctor, locale: Locale): string {
  const full = (doctor.name[locale] || doctor.name.uz || '').trim();
  const words = full.replace(/^dr\.?\s+/i, '').split(/\s+/).filter(Boolean);
  if (words.length <= 2) return words.join(' ');
  if (locale === 'en') return `${words[0]} ${words[words.length - 1]}`;
  return `${words[0]} ${words[1]}`;
}
