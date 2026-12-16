// EmailJS is used only when all three keys are set (see .env.example).
// Without them the form falls back to opening a pre-filled email.
export function emailjsConfig(env) {
  const serviceId = env?.VITE_EMAILJS_SERVICE_ID?.trim() || '';
  const templateId = env?.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
  const publicKey = env?.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';
  if (!serviceId || !templateId || !publicKey) return null;
  return { serviceId, templateId, publicKey };
}

export function buildMailto(to, { name, email, message }) {
  const subject = `Portfolio message from ${name.trim() || 'a visitor'}`;
  const body = `${message.trim()}\n\n${name.trim()}${email.trim() ? ` <${email.trim()}>` : ''}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns a map of field -> message; empty object means valid.
export function validateContact({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please add your name.';
  if (!EMAIL_RE.test(email.trim())) errors.email = 'Please add a valid email.';
  if (message.trim().length < 10) errors.message = 'A few more words, please.';
  return errors;
}
