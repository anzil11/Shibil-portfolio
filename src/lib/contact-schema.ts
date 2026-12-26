import { z } from 'zod';
export const contactSchema = z.object({
 name: z.string().trim().min(1,'Please enter your name.').max(100),
 email: z.string().trim().email('Please enter a valid email address.').max(255),
 company: z.string().trim().max(150).default(''),
 opportunity: z.string().trim().min(1,'Please describe the opportunity.').max(200),
 message: z.string().trim().min(1,'Please enter your message.').max(3000),
 trap: z.string().max(200).default(''),
});
