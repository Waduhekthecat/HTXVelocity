// src/lib/formatPhoneHref.js
export function formatPhoneHref(phone) {
  const digits = String(phone).replace(/[^\d]/g, "");
  if (!digits) return "tel:";
  const withCountry = digits.length === 10 ? `1${digits}` : digits;
  return `tel:+${withCountry}`;
}