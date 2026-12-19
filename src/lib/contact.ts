export const businessPhone = {
  e164: "+995568838795",
  display: "+995 568 838 795",
} as const;

export const businessMessaging = {
  whatsapp: `https://wa.me/${businessPhone.e164.slice(1)}`,
  telegram: `https://t.me/${businessPhone.e164}`,
} as const;
