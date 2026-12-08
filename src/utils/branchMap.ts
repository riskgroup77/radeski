import type { ClinicBranch } from '../data/sitePagesContent';
import { CLINIC_MAP_EMBED_URL, getClinicMapOpenUrl } from '../config/links';

/** Map embed, map link and tel: link of a branch (Branches page and the header Branches menu). */
export function resolveBranchMapEmbed(branch: ClinicBranch): string {
  const embed = branch.mapEmbed?.trim();
  if (!embed || embed.includes('0x38bb83461413146b')) return CLINIC_MAP_EMBED_URL;
  return embed;
}

export function resolveBranchMapOpenUrl(branch: ClinicBranch): string {
  if (branch.mapUrl?.trim()) return branch.mapUrl.trim();
  const address = branch.address.uz || branch.address.en || '';
  if (address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }
  return getClinicMapOpenUrl();
}

export function resolveBranchTelHref(branch: ClinicBranch): string {
  if (branch.phoneTel?.trim()) return `tel:${branch.phoneTel.trim()}`;
  const digits = branch.phone.replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : '#';
}
