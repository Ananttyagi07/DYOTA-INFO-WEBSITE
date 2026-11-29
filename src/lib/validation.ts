import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);
export const leadSchema = z.object({
  type: z.enum(["contact", "support", "partner", "training", "estimate"]),
  name: text(120).min(2, "Please enter your name"),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(200),
  phone: text(40).optional().or(z.literal("")),
  company: text(160).optional().or(z.literal("")),
  message: text(4000).optional().or(z.literal("")),
  data: z.record(z.string().max(60), z.union([z.string().max(1000), z.number(), z.boolean(), z.array(z.string().max(100)).max(30)])).optional(),
  website: z.string().max(0).optional(), // honeypot: real people leave this empty
});
export type LeadInput = z.infer<typeof leadSchema>;

export const checkoutSchema = z.object({ courseId: z.number().int().positive() });
export const verifySchema = z.object({
  razorpay_order_id: z.string().min(5).max(100),
  razorpay_payment_id: z.string().min(5).max(100),
  razorpay_signature: z.string().min(10).max(200),
});
export const progressSchema = z.object({ lessonId: z.number().int().positive(), done: z.boolean() });
