import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';
export const submitContact = createServerFn({ method: 'POST' })
 .inputValidator((input: unknown) => contactSchema.parse(input))
 .handler(async ({ data }) => {
  if (data.trap) return { ok: false, error: 'Unable to submit this message. Please email me directly.' };
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { notifyOwner } = await import('@lovable.dev/email-js');
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from('contact_submissions').insert({ id, name: data.name, email: data.email, company: data.company, opportunity: data.opportunity, message: data.message });
  if (error) return { ok: false, error: 'Your message could not be saved. Please try again or email me directly.' };
  const result = await notifyOwner({ subject: 'New portfolio opportunity', text: `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || 'Not provided'}\nOpportunity: ${data.opportunity}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `contact-${id}` });
  console.log('owner notification', JSON.stringify(result));
  return { ok: true, error: '' };
 });
