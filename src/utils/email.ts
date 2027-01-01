import { roles, purposes } from '../data/portfolio';
const config = {
  service_id: import.meta.env.PUBLIC_EMAILJS_SERVICE_ID,
  template_id: import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID,
  user_id: import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY,
};
export const configured = Object.values(config).every(Boolean);
export async function sendEnquiry(data: FormData) {
  const read = (key: string) => String(data.get(key) ?? '').trim();
  const visitor_name = read('visitor_name');
  const visitor_role = read('visitor_role');
  const enquiry_purpose = read('enquiry_purpose');
  if (read('website') || !roles.includes(visitor_role) || !purposes.includes(enquiry_purpose))
    return 'invalid';
  const template_params = {
    visitor_name,
    name: visitor_name,
    visitor_role,
    enquiry_purpose,
    visitor_email: read('visitor_email'),
    organisation: read('organisation') || 'Not provided',
    message: read('message'),
    submitted_at: new Date().toISOString(),
  };
  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...config, template_params }),
      signal: AbortSignal.timeout(20000),
    });
    return response.ok ? 'accepted' : response.status === 429 ? 'rate_limit' : 'provider';
  } catch {
    return 'network';
  }
}
