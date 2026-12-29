// WhatsApp click-to-chat utility with prefilled enquiry context

export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `234${digits.slice(1)}` : digits;
  const base = `https://wa.me/${normalized}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT_NUMBER = '2347083777336';
