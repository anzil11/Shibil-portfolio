import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
const valid = { name: 'Recruiter', email: 'recruiter@example.com', opportunity: 'PHP Laravel Developer', message: 'I would like to discuss an opportunity.' };
describe('professional enquiry validation', () => {
 it('accepts an opportunity without an optional company', () => { expect(contactSchema.parse(valid).company).toBe(''); });
 it('rejects invalid email addresses', () => { expect(contactSchema.safeParse({...valid,email:'invalid'}).success).toBe(false); });
 it('requires a name, opportunity, and message', () => { for (const key of ['name','opportunity','message']) expect(contactSchema.safeParse({...valid,[key]:'  '}).success).toBe(false); });
 it('rejects overlong messages', () => { expect(contactSchema.safeParse({...valid,message:'x'.repeat(3001)}).success).toBe(false); });
});
