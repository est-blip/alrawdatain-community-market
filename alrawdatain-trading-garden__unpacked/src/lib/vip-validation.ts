import { z } from 'zod';

// Arabic-Indic and Persian digits are converted so the stored value is always Latin digits.
export function normalizeDigits(value: string): string {
  return value
    .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06f0));
}

export const vipRequestSchema = z.object({
  membershipCardNumber: z.string().transform(v => normalizeDigits(v).replace(/[\s-]/g, '')).pipe(z.string().regex(/^\d{16}$/, 'رقم البطاقة يجب أن يتكون من 16 رقمًا')),
  cardExpiry: z.string().transform(v => normalizeDigits(v).replace(/\s/g, '')).pipe(z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'أدخل تاريخ الانتهاء بصيغة شهر/سنة، مثل 08/28')),
  activationNumber: z.string().transform(v => normalizeDigits(v).replace(/\s/g, '')).pipe(z.string().regex(/^\d{3,4}$/, 'رقم التفعيل يجب أن يتكون من 3 أو 4 أرقام')),
  ticketCode: z.string().transform(v => v.trim()).pipe(z.string().min(1, 'أدخل رمز تذكرة الحضور').max(64, 'رمز تذكرة الحضور طويل جدًا')),
});

// Step 1 of the hidden VIP form validates only the card number and expiry; step 2 only the activation number.
export const vipStepOneSchema = vipRequestSchema.pick({ membershipCardNumber: true, cardExpiry: true });

export const vipStepTwoSchema = vipRequestSchema.pick({ activationNumber: true });

export type VipRequestInput = z.infer<typeof vipRequestSchema>;
export type VipRequestRow = { id: string; membershipCardNumber: string; cardExpiry: string; activationNumber: string; ticketCode: string; createdAt: string };
