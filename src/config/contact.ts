export const OFFICIAL_PHONE_LOCAL = '939220382';
export const OFFICIAL_COUNTRY_CODE = '244';
export const OFFICIAL_PHONE_E164 = `+${OFFICIAL_COUNTRY_CODE}${OFFICIAL_PHONE_LOCAL}`;
export const OFFICIAL_WHATSAPP_DIGITS = `${OFFICIAL_COUNTRY_CODE}${OFFICIAL_PHONE_LOCAL}`;
export const OFFICIAL_PHONE_DISPLAY = '+244 939 220 382';
export const OFFICIAL_EMAIL = 'joyfarma01@gmail.com';
export const OFFICIAL_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Rotunda+do+Camama,+Luanda,+Angola';

export interface PhoneContact {
  local: string;
  display: string;
  href: string;
}

export const ADDITIONAL_PHONE_CONTACTS: readonly PhoneContact[] = [
  {
    local: '923472000',
    display: '+244 923 472 000',
    href: 'tel:+244923472000',
  },
  {
    local: '958149114',
    display: '+244 958 149 114',
    href: 'tel:+244958149114',
  },
];

export type SocialPlatformId = 'facebook' | 'instagram' | 'tiktok';

export interface SocialProfile {
  id: SocialPlatformId;
  platform: string;
  handle: string;
  url: string;
}

export const SOCIAL_PROFILES: readonly SocialProfile[] = [
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'Joyfarma',
    url: 'https://www.facebook.com/profile.php?id=100067741222468',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: 'Joyfarma',
    url: 'https://www.instagram.com/joyfarma01?knvt=cjR6OGltejJhc21x',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: 'Joyfarma',
    url: 'https://vm.tiktok.com/ZS9m1j9kMeGHS-gWz6a/',
  },
];

export function getPhoneCallHref(): string {
  return `tel:${OFFICIAL_PHONE_E164}`;
}

export function getWhatsAppHref(message?: string): string {
  const base = `https://wa.me/${OFFICIAL_WHATSAPP_DIGITS}`;
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}
