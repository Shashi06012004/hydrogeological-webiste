export function cleanDigits(phoneOrWhatsapp) {
  if (!phoneOrWhatsapp) return "";
  if (phoneOrWhatsapp.includes("[")) return "";
  return phoneOrWhatsapp.replace(/[^\d]/g, "");
}

export function isConfiguredValue(val) {
  if (!val) return false;
  const trimmed = String(val).trim();
  return trimmed.length > 0 && !trimmed.startsWith("[");
}

export function normalizeWhatsAppDigits(whatsappValue) {
  const digits = cleanDigits(whatsappValue);
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildWhatsAppUrl(
  whatsappValue,
  prefillMessage = "Namaste, I need bore point survey. Please share visit details."
) {
  const digits = normalizeWhatsAppDigits(whatsappValue);
  if (digits.length < 7) return null;
  const encoded = encodeURIComponent(prefillMessage);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildSurveyWhatsAppMessage({
  village = "",
  mandal = "",
  district = "",
  landType = "",
}) {
  const v = village.trim() || "___";
  const m = mandal.trim() || "___";
  const d = district.trim() || "___";
  const lt = landType.trim() || "___";
  return `Namaste, I need bore point survey. My village is ${v}, mandal ${m}, district ${d}, land type ${lt}.`;
}

export function buildTelUrl(phoneValue) {
  if (!phoneValue || !isConfiguredValue(phoneValue)) return null;
  const cleaned = phoneValue.replace(/[^\d+]/g, "");
  return cleaned.length >= 6 ? `tel:${cleaned}` : null;
}

export function formatPhoneDisplay(phoneValue) {
  if (!isConfiguredValue(phoneValue)) return "";
  const trimmed = String(phoneValue).trim();
  if (/^\d{10}$/.test(trimmed)) {
    return `${trimmed.slice(0, 5)} ${trimmed.slice(5)}`;
  }
  return trimmed;
}
